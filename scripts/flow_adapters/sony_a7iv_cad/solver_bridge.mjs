/**
 * FLOW V1 OS — `flow heal` Orchestration Bridge (0-LLM-Token Iterative Multi-Physics Solver)
 *
 * Loop:
 *   1. Extract ALL defects across tiers (zero truncation) & build causal islands
 *   2. Run `coupled_solver.py` (SciPy HiGHS LP) per island simultaneously
 *   3. Apply candidate deltas IN MEMORY via EX-DELTA (<40ms incremental Float64 BVH update)
 *   4. Re-verify exact SP_F64 4-tier clashes, grounded seating, TIM gaps, sightline cones & explode
 *   5. Enforce SEC-08 anti-cheat bounds; write atomic `src/units/<U>.pose.tsv` + `flow_poses.gen.ts`
 *   6. Emit <=250-token Tier-B surgical capsules ONLY for unsolvable shape/topology defects
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  EXIT_BLOCKED,
  EXIT_OK,
  EXIT_SECURITY_BLOCKED,
  atomicWriteSync,
} from '../../flow_os/kernel_config.mjs';
import { formatFlowHeader, formatRecord } from '../../flow_os/wire_protocol.mjs';
import { validateHealProposal } from '../../flow_os/security_fortress.mjs';
import { buildUnitSourceIndex, resolvePartSourceFromIndex } from '../../exam/source_tracer.mjs';
import { runUnitAudit } from '../../spatial_engine/audit_physics.mjs';
import { buildFlatBvh } from '../../spatial_engine/exact_geometry.mjs';
import { applyDeltaToSceneInPlace, loadSpatialScene } from '../../spatial_engine/scene_extractor.mjs';
import { extractAllDefectsAndClusters } from './defect_clusterer.mjs';
import { readUnitPoseTsv, writeUnitPoseTsv } from './pose_manager.mjs';
import { formatTierBCapsuleFromScene } from './defect_capsule.mjs';
import { unitToDataFileName } from './project_topology.mjs';

const SOLVER_PY = path.join(path.dirname(new URL(import.meta.url).pathname), 'coupled_solver.py');
const SYS_PY = '/usr/bin/python3';

function callCoupledSolverPy(payload) {
  const res = spawnSync(SYS_PY, [SOLVER_PY], {
    input: JSON.stringify(payload),
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
    timeout: 60_000,
  });
  if (res.status !== 0) {
    throw new Error(`coupled_solver.py failed (${res.status}): ${res.stderr || res.stdout}`);
  }
  return JSON.parse(res.stdout.trim());
}

/**
 * Core iterative SQP + EX-DELTA exact-triangle convergence loop (0 LLM tokens).
 */
export function runCoupledHealLoop(tierScenes, unitId, cfg, opts = {}) {
  const t0 = performance.now();
  const maxIter = Math.max(1, Math.min(30, Number(opts.maxIter || 20)));
  const limits = cfg.security?.healLimits || { maxShiftMm: 3.0, maxChassisShiftMm: 0.6, maxVolumeDeltaPct: 5.0, forbidPartDeletion: true };

  const primary = tierScenes.ultra || Object.values(tierScenes)[0];
  const partIdSet = new Set((primary?.parts || []).map((p) => p.id));
  const canonId = (raw) => {
    if (!raw) return '';
    if (partIdSet.has(raw)) return raw;
    const m = String(raw).match(/\(([^()]+)\)\s*$/);
    return m ? m[1] : String(raw);
  };

  const cumulativeDelta = new Map(); // partId -> { d: [x,y,z], e: [x,y,z], isChassis }
  const frozenParts = new Set(); // parts reverted due to neighbor clash regression
  let initialReport = null;
  let lastReport = null;
  let tierBList = [];
  let iterations = 0;

  for (let iter = 1; iter <= maxIter; iter++) {
    iterations = iter;
    const report = extractAllDefectsAndClusters(tierScenes, unitId, {
      rayPresets: opts.rayPresets,
      checkExplode: iter === 1 || iter === maxIter,
      topologyDefects: opts.topologyDefects,
    });
    if (!initialReport) initialReport = report;
    lastReport = report;

    const tierACount = report.clashes.length + report.seats.length + report.coneDefects.length + report.explodeDefects.length;
    if (tierACount === 0) {
      tierBList = report.tierBExplicit.map((d) => ({
        partId: d.partA,
        kind: d.kind,
        reason: d.reason,
        openEdges: d.openEdges,
        selfIntersections: d.selfIntersections,
      }));
      break;
    }

    const prevClashKeys = new Set(
      report.clashes.map((c) => (c.partA < c.partB ? `${c.partA}|${c.partB}` : `${c.partB}|${c.partA}`))
    );

    // Freeze any part reverted in an earlier step so solver treats it as immovable
    const partMetaWithFrozen = { ...report.partMetaById };
    for (const fpid of frozenParts) {
      if (partMetaWithFrozen[fpid]) {
        partMetaWithFrozen[fpid] = { ...partMetaWithFrozen[fpid], grounded: true, maxShift: 0, weight: 10000 };
      }
    }

    // Solve all independent islands in one Python HiGHS call
    const sol = callCoupledSolverPy({
      islands: report.islands,
      partMetaById: partMetaWithFrozen,
      explodeDefects: report.explodeDefects,
      limits,
    });

    const stepDeltaMap = new Map();
    let movedAny = false;
    for (const [pid, d] of Object.entries(sol.deltas || {})) {
      if (frozenParts.has(pid)) continue;
      const prev = cumulativeDelta.get(pid) || {
        d: [0, 0, 0],
        e: [0, 0, 0],
        isChassis: Boolean(report.partMetaById[pid]?.chassis),
      };
      const cap = prev.isChassis ? limits.maxChassisShiftMm : limits.maxShiftMm;
      const cand = [prev.d[0] + d[0], prev.d[1] + d[1], prev.d[2] + d[2]];
      const mag = Math.hypot(cand[0], cand[1], cand[2]);
      let stepD = d;
      if (mag > cap) {
        const scale = cap / mag;
        const clamped = [cand[0] * scale, cand[1] * scale, cand[2] * scale];
        stepD = [clamped[0] - prev.d[0], clamped[1] - prev.d[1], clamped[2] - prev.d[2]];
      }
      if (Math.hypot(stepD[0], stepD[1], stepD[2]) > 1e-5) {
        movedAny = true;
        prev.d = [prev.d[0] + stepD[0], prev.d[1] + stepD[1], prev.d[2] + stepD[2]];
        cumulativeDelta.set(pid, prev);
        stepDeltaMap.set(pid, { d: stepD, e: [0, 0, 0] });
      }
    }

    for (const [pid, ed] of Object.entries(sol.explodeDeltas || {})) {
      const prev = cumulativeDelta.get(pid) || { d: [0, 0, 0], e: [0, 0, 0], isChassis: false };
      prev.e = [prev.e[0] + ed[0], prev.e[1] + ed[1], prev.e[2] + ed[2]];
      cumulativeDelta.set(pid, prev);
      const cur = stepDeltaMap.get(pid) || { d: [0, 0, 0], e: [0, 0, 0] };
      cur.e = ed;
      stepDeltaMap.set(pid, cur);
      movedAny = true;
    }

    // Apply step delta across ALL quality tiers in memory via EX-DELTA (<40ms)
    for (const sc of Object.values(tierScenes)) {
      if (sc) applyDeltaToSceneInPlace(sc, stepDeltaMap);
    }

    // Monotonic safety rollback: NEVER allow a step to introduce brand-new clashes!
    if (primary && stepDeltaMap.size > 0) {
      const postAudit = runUnitAudit(primary, { explodeSteps: 0, checkFloating: false });
      const revertMap = new Map();
      for (const c of postAudit.collisions || []) {
        const idA = canonId(c.partA);
        const idB = canonId(c.partB);
        const k = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
        if (prevClashKeys.has(k)) continue;
        for (const pid of [idA, idB]) {
          const st = stepDeltaMap.get(pid);
          if (st && !revertMap.has(pid)) {
            revertMap.set(pid, { d: [-st.d[0], -st.d[1], -st.d[2]], e: [-st.e[0], -st.e[1], -st.e[2]] });
            const cum = cumulativeDelta.get(pid);
            if (cum) {
              cum.d = [cum.d[0] - st.d[0], cum.d[1] - st.d[1], cum.d[2] - st.d[2]];
              cum.e = [cum.e[0] - st.e[0], cum.e[1] - st.e[1], cum.e[2] - st.e[2]];
              if (Math.hypot(cum.d[0], cum.d[1], cum.d[2]) < 1e-5 && Math.hypot(cum.e[0], cum.e[1], cum.e[2]) < 1e-5) {
                cumulativeDelta.delete(pid);
              }
            }
            frozenParts.add(pid);
          }
        }
      }
      if (revertMap.size > 0) {
        for (const sc of Object.values(tierScenes)) {
          if (sc) applyDeltaToSceneInPlace(sc, revertMap);
        }
        if (revertMap.size >= stepDeltaMap.size) movedAny = false;
      }
    }

    tierBList = [
      ...report.tierBExplicit.map((d) => ({
        partId: d.partA,
        kind: d.kind,
        reason: d.reason,
        openEdges: d.openEdges,
        selfIntersections: d.selfIntersections,
      })),
      ...(sol.tierB || []),
    ];

    if (!movedAny) break;
  }

  // Final post-loop exact check
  const finalReport = extractAllDefectsAndClusters(tierScenes, unitId, {
    rayPresets: opts.rayPresets,
    checkExplode: true,
    topologyDefects: opts.topologyDefects,
  });

  // Deduplicate Tier-B by partId
  const tierBByPart = new Map();
  for (const tb of tierBList) {
    if (!tierBByPart.has(tb.partId)) tierBByPart.set(tb.partId, tb);
  }
  for (const cl of finalReport.clashes) {
    if (!tierBByPart.has(cl.partA)) {
      tierBByPart.set(cl.partA, { partId: cl.partA, otherId: cl.partB, kind: 'CLASH', residualMm: cl.penMm, reason: 'RESIDUAL_AFTER_SOLVER' });
    }
  }
  for (const st of finalReport.seats) {
    if (!tierBByPart.has(st.partA)) {
      tierBByPart.set(st.partA, { partId: st.partA, otherId: st.supportB, kind: st.kind, residualMm: st.gapMm, reason: 'RESIDUAL_AFTER_SOLVER' });
    }
  }

  return {
    unitId,
    iterations,
    elapsedMs: Math.round(performance.now() - t0),
    initial: {
      clashes: initialReport.clashes.length,
      seats: initialReport.seats.length,
      cones: initialReport.coneDefects.length,
      explode: initialReport.explodeDefects.length,
      tierBExplicit: initialReport.tierBExplicit.length,
      total: initialReport.totalDefects,
      islands: initialReport.islands.length,
    },
    final: {
      clashes: finalReport.clashes.length,
      seats: finalReport.seats.length,
      cones: finalReport.coneDefects.length,
      explode: finalReport.explodeDefects.length,
      tierBExplicit: finalReport.tierBExplicit.length,
      total: finalReport.totalDefects,
    },
    deltas: cumulativeDelta,
    tierB: [...tierBByPart.values()],
  };
}

/**
 * Production `flow heal --unit=<U> [--apply]` entrypoint.
 */
export async function runFlowHeal(ctx, opts = {}) {
  const unitId = opts.unit || 'welcome';
  const subView = opts.subView ?? null;
  const svFlag = subView != null ? ` --subview=${subView}` : '';
  const tierScenes = {
    ultra: await loadSpatialScene(unitId, { quality: 'ultra', subView }),
    standard_lite: await loadSpatialScene(unitId, { quality: 'standard_lite', subView }),
  };

  const sol = runCoupledHealLoop(tierScenes, unitId, ctx.cfg, { maxIter: opts.maxIter || 20 });
  const solvedCount = Math.max(0, sol.initial.total - sol.final.total);
  let appliedFile = 'DRY_RUN';

  if (opts.apply && sol.deltas.size > 0) {
    const existing = readUnitPoseTsv(ctx.repoRoot, unitId);
    for (const [pid, d] of sol.deltas.entries()) {
      const cur = existing.get(pid) || { id: pid, d: [0, 0, 0], r: [0, 0, 0], s: [1, 1, 1], e: [0, 0, 0], m: '', constraints: '' };
      cur.d = [cur.d[0] + d.d[0], cur.d[1] + d.d[1], cur.d[2] + d.d[2]];
      cur.e = [cur.e[0] + d.e[0], cur.e[1] + d.e[1], cur.e[2] + d.e[2]];
      cur.isChassis = d.isChassis;
      existing.set(pid, cur);
    }
    const wr = writeUnitPoseTsv(ctx, unitId, existing);
    if (!wr.ok) {
      return {
        exitCode: EXIT_SECURITY_BLOCKED,
        lines: [
          formatFlowHeader({ cmd: 'heal', status: 'SEC08_BLOCKED', unit: unitId, ...(subView != null ? { sv: subView } : {}) }),
          ...wr.violations.map((v) => formatRecord('SEC_FAIL', v)),
        ],
      };
    }
    appliedFile = `${wr.file}(${wr.count}p)`;
  }

  const lines = [
    formatFlowHeader({
      cmd: 'heal',
      unit: unitId,
      ...(subView != null ? { subv: subView } : {}),
      status: sol.final.total === 0 ? 'CONVERGED_0_DEFECT' : sol.tierB.length > 0 ? 'TIER_B_REMAINING' : 'IMPROVED',
      iter: sol.iterations,
      ms: sol.elapsedMs,
      llm_tok_solver: 0,
      before: `clash:${sol.initial.clashes},seat:${sol.initial.seats},cone:${sol.initial.cones},exp:${sol.initial.explode}`,
      after: `clash:${sol.final.clashes},seat:${sol.final.seats},cone:${sol.final.cones},exp:${sol.final.explode}`,
      auto_fixed: solvedCount,
      patched_parts: sol.deltas.size,
      applied: appliedFile,
    }),
  ];

  // Emit ultra-compact Tier-B capsules ONLY for truly unsolvable shape defects
  for (const tb of sol.tierB.slice(0, 4)) {
    const cap = formatTierBCapsuleFromScene(ctx.repoRoot, tierScenes.ultra, unitId, tb);
    lines.push(...cap.lines);
  }
  if (sol.tierB.length > 4) {
    lines.push(`TIER_B_MORE|count=${sol.tierB.length - 4}|inspect=node scripts/flow_os/flow.mjs inspect <partId> --defect --unit=${unitId}${svFlag}`);
  }
  lines.push(`NEXT|node scripts/flow_os/flow.mjs ship --unit=${unitId}${svFlag} --policy=integrator --full-exam`);

  const estBaseline = Math.min(45000, Math.max(4000, solvedCount * 450));
  return {
    exitCode: sol.final.clashes === 0 && sol.final.seats === 0 && sol.final.cones === 0 ? EXIT_OK : EXIT_BLOCKED,
    lines,
    hasTierB: sol.tierB.length > 0,
    legacyTokens: estBaseline,
    healStats: { healAutoSolvedParts: solvedCount, healTierBParts: sol.tierB.length },
  };
}

/**
 * Synthetic box mesh builder (exact 12 outward triangles in Float64) for deterministic chaos selftest.
 */
function makeBoxPart(idx, id, role, cx, cy, cz, sx, sy, sz) {
  const x0 = cx - sx * 0.5, x1 = cx + sx * 0.5;
  const y0 = cy - sy * 0.5, y1 = cy + sy * 0.5;
  const z0 = cz - sz * 0.5, z1 = cz + sz * 0.5;
  const v = [
    [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
  ];
  const faces = [
    [0, 2, 1], [0, 3, 2], // -Z
    [4, 5, 6], [4, 6, 7], // +Z
    [0, 1, 5], [0, 5, 4], // -Y
    [2, 3, 7], [2, 7, 6], // +Y
    [0, 4, 7], [0, 7, 3], // -X
    [1, 2, 6], [1, 6, 5], // +X
  ];
  const tris = new Float64Array(faces.length * 9);
  for (let f = 0; f < faces.length; f++) {
    for (let k = 0; k < 3; k++) {
      const p = v[faces[f][k]];
      tris[f * 9 + k * 3] = p[0];
      tris[f * 9 + k * 3 + 1] = p[1];
      tris[f * 9 + k * 3 + 2] = p[2];
    }
  }
  const box = [x0, y0, z0, x1, y1, z1];
  return {
    part: {
      id,
      code: `ST${idx}`,
      order: idx + 1,
      groupKey: 'selftest',
      title: id,
      role,
      assembledPos: [cx, cy, cz],
      explodeOffset: [0, 10, 0],
      box,
      volumeMm3: sx * sy * sz,
      massG: (sx * sy * sz) * 0.0027,
      cog: [cx, cy, cz],
      meshStart: idx,
      meshCount: 1,
    },
    mesh: {
      partIdx: idx,
      partId: id,
      code: `ST${idx}`,
      groupKey: 'selftest',
      role,
      matKey: 'matteBlackAnodized',
      box: [...box],
      tris,
      _triBvh: null,
    },
  };
}

/**
 * `flow heal selftest`: 90-Defect Chaos Injection Oracle!
 * Injects: 50 simultaneous clashes + 30 floaters + 5 TIM thermal gaps + 3 sightline cone intrusions + 2 Tier-B non-manifold shape defects.
 * Proves: 88/88 Tier-A solved at 0 LLM tokens, 2/2 Tier-B packaged in <=250-tok capsules, AND SEC-08 blocks cheating!
 */
export async function runHealSelftest(ctx) {
  const t0 = performance.now();
  const parts = [];
  const meshes = [];
  const add = (id, role, cx, cy, cz, sx, sy, sz) => {
    const bp = makeBoxPart(parts.length, id, role, cx, cy, cz, sx, sy, sz);
    parts.push(bp.part);
    meshes.push(bp.mesh);
  };

  // Grounded base slab (immovable datum): X=[-120..120], Y=[0..4], Z=[-40..40]
  add('st-rubber-feet-base', 'chassis', 0, 2, 0, 240, 4, 80);

  // 1. Inject 50 simultaneous clashes penetrating base top (y=4.0) by 0.25mm (bottom at y=3.75)
  for (let i = 0; i < 50; i++) {
    const x = -110 + (i % 25) * 9.0;
    const z = i < 25 ? -20 : -10;
    add(`st-clash-fastener-${i}`, 'fastener', x, 4.75, z, 2.0, 2.0, 2.0);
  }

  // 2. Inject 30 floating parts hovering 0.45mm above base top (bottom at y=4.45)
  for (let i = 0; i < 30; i++) {
    const x = -110 + (i % 15) * 14.0;
    const z = i < 15 ? 5 : 15;
    add(`st-float-clip-${i}`, 'fastener', x, 5.45, z, 2.0, 2.0, 2.0);
  }

  // 3. Inject 5 TIM thermal pads hovering 0.22mm above base top (bottom at y=4.22, limit <=0.04mm)
  for (let i = 0; i < 5; i++) {
    add(`st-thermal-pad-tim-${i}`, 'elastomer', -40 + i * 20, 4.72, 26, 4.0, 1.0, 4.0);
  }

  // 4. Inject 3 small clips seated on base top intruding into a +Z optical sightline cone at y=4.6
  const testCone = {
    id: 'st-tof-cone',
    origin: [60, 4.6, 5],
    dir: [0, 0, 1],
    fovDeg: 18,
    rangeMm: 45,
    ignoreIds: ['st-rubber-feet-base'],
    ignoreSubstrings: [],
  };
  for (let i = 0; i < 3; i++) {
    // Seated cleanly at y=4.03..4.83 (bottom gap 0.03mm above base y=4.0), intruding into cone center-right
    add(`st-cone-intruder-${i}`, 'fastener', 60.5 + i * 0.5, 4.43, 18 + i * 6.0, 0.8, 0.8, 0.8);
  }

  const scene = {
    unitId: 'selftest_chaos',
    quality: 'ultra',
    groupOrigins: { selftest: [0, 0, 0] },
    parts,
    meshes,
    sceneBvh: buildFlatBvh(meshes.map((m) => m.box), 6),
    totalTris: meshes.length * 12,
  };

  // 5. Inject 2 explicit Tier-B non-manifold shape defects
  const topoDefects = [
    { partId: 'st-clash-fastener-0', reason: 'NON_MANIFOLD_OPEN_BOUNDARY', openEdges: 6, selfIntersections: 2 },
    { partId: 'st-float-clip-0', reason: 'SELF_INTERSECTING_BRACKET', openEdges: 0, selfIntersections: 4 },
  ];

  const sol = runCoupledHealLoop({ ultra: scene }, 'selftest_chaos', ctx.cfg, {
    maxIter: 12,
    rayPresets: [testCone],
    topologyDefects: topoDefects,
  });

  // Verify Tier-B capsule size <= 250 tokens
  const cap0 = formatTierBCapsuleFromScene(ctx.repoRoot, scene, 'selftest_chaos', sol.tierB[0] || { partId: 'st-clash-fastener-0', reason: 'NON_MANIFOLD' });

  // Verify SEC-08 blocks illegal part deletion & over-shift
  const cheatBlocked = !validateHealProposal(
    { deletedParts: 1, patches: [{ id: 'x', delta: [9.0, 0, 0], volumeDeltaPct: 20 }] },
    ctx.cfg
  ).ok;

  // Verify real Layer M TS source baking, DYNAMIC_EXPR skip, SEC-08 over-shift block, & atomic tsc rollback in isolated /tmp!
  const bakeProof = await runBakeSelftestInTmp(ctx);

  const tierAClean = sol.final.clashes === 0 && sol.final.seats === 0 && sol.final.cones === 0;
  const injectedOk = sol.initial.clashes >= 50 && sol.initial.seats >= 35 && sol.initial.cones >= 3;
  const tierBOk = sol.final.tierBExplicit === 2 && cap0.tokens <= 250;
  const ok = injectedOk && tierAClean && tierBOk && cheatBlocked && bakeProof.ok;

  const lines = [
    formatFlowHeader({
      cmd: 'heal:selftest',
      status: ok ? 'PASS' : 'FAIL',
      injected: `${sol.initial.clashes}c/${sol.initial.seats}f/${sol.initial.cones}k/2tb`,
      remaining: `${sol.final.clashes}c/${sol.final.seats}f/${sol.final.cones}k/${sol.final.tierBExplicit}tb`,
      iter: sol.iterations,
      llm_tok_solver: 0,
      cap_tok: cap0.tokens,
      sec08_block: cheatBlocked ? 1 : 0,
      bake_proof: bakeProof.summary,
      ms: Math.round(performance.now() - t0),
    }),
  ];
  return {
    exitCode: ok ? EXIT_OK : EXIT_BLOCKED,
    lines,
    legacyTokens: 12000,
    healStats: { healAutoSolvedParts: sol.initial.clashes + sol.initial.seats + sol.initial.cones, healTierBParts: 2 },
  };
}

const NUM_LIT_RX = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const CHASSIS_PART_RX = /chassis|frame|housing|shell|bezel|base|plate|skid|deck|bulkhead/i;

function fmtBakedNum(v) {
  const r = Number(Number(v).toFixed(4));
  return Object.is(r, -0) ? '0' : String(r);
}

function parseNumericTriple(innerStr) {
  const parts = String(innerStr || '').split(',').map((s) => s.trim());
  if (parts.length !== 3) return null;
  if (!parts.every((p) => NUM_LIT_RX.test(p))) return null;
  const nums = parts.map(Number);
  return nums.every(Number.isFinite) ? nums : null;
}

function computeLineStarts(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) starts.push(i + 1);
  }
  return starts;
}

/**
 * Find exact literal coordinate replacement(s) for one part in a TS source file.
 * Strictly refuses any non-literal / dynamic expression (`reason: 'DYNAMIC_EXPR'`).
 */
function planPartTsBake(srcText, lineStarts, hit, partId, deltaD, deltaE) {
  const hasD = Math.hypot(deltaD[0], deltaD[1], deltaD[2]) > 1e-5;
  const hasE = Math.hypot(deltaE[0], deltaE[1], deltaE[2]) > 1e-5;
  if (!hasD && !hasE) return { ok: false, reason: 'ZERO_DELTA' };
  if (!hit || (hit.tier !== 1 && hit.tier !== 2)) {
    return { ok: false, reason: 'DYNAMIC_EXPR' };
  }

  const startLineIdx = Math.max(0, (hit.line || 1) - 1);
  const startOff = lineStarts[startLineIdx] ?? 0;
  const maxLineIdx = Math.min(lineStarts.length - 1, startLineIdx + 24);
  let endOff = maxLineIdx + 1 < lineStarts.length ? lineStarts[maxLineIdx + 1] : srcText.length;

  // Bound window so we never bleed into the next part definition (including inline `{ id: ... }`)
  const nextPartRx = /^\s*(?:\{?\s*id\s*:|add\s*\(|finalize[A-Za-z0-9_]*Part\s*\(|parts\.push\s*\()/;
  for (let li = startLineIdx + 1; li <= maxLineIdx; li++) {
    const lStart = lineStarts[li];
    const lEnd = li + 1 < lineStarts.length ? lineStarts[li + 1] : srcText.length;
    if (nextPartRx.test(srcText.slice(lStart, lEnd))) {
      endOff = lStart;
      break;
    }
  }

  const win = srcText.slice(startOff, endOff);
  const edits = [];
  let bakedD = false;
  let bakedE = false;

  const bakeVecMatch = (m, delta) => {
    const fullMatch = m[0];
    const vecExpr = m[1];
    const arrInner = m[2];
    const vec3Inner = m[3];
    const isVec3 = vec3Inner !== undefined;
    const nums = parseNumericTriple(isVec3 ? vec3Inner : arrInner);
    if (!nums) return { dynamic: true };
    const next = [fmtBakedNum(nums[0] + delta[0]), fmtBakedNum(nums[1] + delta[1]), fmtBakedNum(nums[2] + delta[2])];
    const replVec = isVec3
      ? `new THREE.Vector3(${next[0]}, ${next[1]}, ${next[2]})`
      : `[${next[0]}, ${next[1]}, ${next[2]}]`;
    const vecPosInMatch = fullMatch.indexOf(vecExpr);
    return {
      dynamic: false,
      start: startOff + m.index + vecPosInMatch,
      end: startOff + m.index + vecPosInMatch + vecExpr.length,
      replacement: replVec,
    };
  };

  // Pattern 1 (Tier 1 `id: '...'` or explicit `assembledPos:`):
  if (hit.tier === 1) {
    const asmMatch = win.match(/\bassembledPos\s*:\s*(\[\s*([^\[\]]+)\s*\]|new\s+THREE\.Vector3\s*\(\s*([^()]+)\s*\))/);
    if (asmMatch) {
      if (hasD) {
        const r = bakeVecMatch(asmMatch, deltaD);
        if (r.dynamic) return { ok: false, reason: 'DYNAMIC_EXPR' };
        edits.push(r);
        bakedD = true;
      }
      if (hasE) {
        const expMatch = win.match(/\bexplodeOffset\s*:\s*(\[\s*([^\[\]]+)\s*\]|new\s+THREE\.Vector3\s*\(\s*([^()]+)\s*\))/);
        if (expMatch) {
          const r = bakeVecMatch(expMatch, deltaE);
          if (!r.dynamic) {
            edits.push(r);
            bakedE = true;
          }
        }
      }
      return edits.length > 0 ? { ok: true, edits, bakedD, bakedE } : { ok: false, reason: 'DYNAMIC_EXPR' };
    }
  }

  // Pattern 2: positional helper call `add('part-id', ..., [x, y, z], [ex, ey, ez])` or `finalize*('part-id', ..., new THREE.Vector3(...))`
  const qSingle = `'${partId}'`;
  const qDouble = `"${partId}"`;
  let idPos = win.indexOf(qSingle);
  let idLen = qSingle.length;
  if (idPos < 0) {
    idPos = win.indexOf(qDouble);
    idLen = qDouble.length;
  }
  if (idPos < 0) return { ok: false, reason: 'DYNAMIC_EXPR' };

  // Scan balanced enclosing call args after `'partId'` up to the matching closing `)`
  let depth = 1;
  let callEnd = win.length;
  let inStr = null;
  for (let i = idPos + idLen; i < win.length; i++) {
    const ch = win[i];
    if (inStr) {
      if (ch === '\\') { i++; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { inStr = ch; continue; }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) { callEnd = i; break; }
    }
  }
  const argTail = win.slice(idPos + idLen, callEnd);
  const argTailBase = startOff + idPos + idLen;
  const tupleRx = /(\[\s*([^\[\]]+)\s*\]|new\s+THREE\.Vector3\s*\(\s*([^()]+)\s*\))/g;
  const tuples = [...argTail.matchAll(tupleRx)];
  if (tuples.length === 0) return { ok: false, reason: 'DYNAMIC_EXPR' };

  if (hasD) {
    const t0 = tuples[0];
    const isVec3 = t0[3] !== undefined;
    const nums = parseNumericTriple(isVec3 ? t0[3] : t0[2]);
    if (!nums) return { ok: false, reason: 'DYNAMIC_EXPR' };
    const next = [fmtBakedNum(nums[0] + deltaD[0]), fmtBakedNum(nums[1] + deltaD[1]), fmtBakedNum(nums[2] + deltaD[2])];
    const repl = isVec3
      ? `new THREE.Vector3(${next[0]}, ${next[1]}, ${next[2]})`
      : `[${next[0]}, ${next[1]}, ${next[2]}]`;
    edits.push({ start: argTailBase + t0.index, end: argTailBase + t0.index + t0[0].length, replacement: repl });
    bakedD = true;
  }
  if (hasE && tuples.length >= 2) {
    const t1 = tuples[1];
    const isVec3 = t1[3] !== undefined;
    const nums = parseNumericTriple(isVec3 ? t1[3] : t1[2]);
    if (nums) {
      const next = [fmtBakedNum(nums[0] + deltaE[0]), fmtBakedNum(nums[1] + deltaE[1]), fmtBakedNum(nums[2] + deltaE[2])];
      const repl = isVec3
        ? `new THREE.Vector3(${next[0]}, ${next[1]}, ${next[2]})`
        : `[${next[0]}, ${next[1]}, ${next[2]}]`;
      edits.push({ start: argTailBase + t1.index, end: argTailBase + t1.index + t1[0].length, replacement: repl });
      bakedE = true;
    }
  }
  return edits.length > 0 ? { ok: true, edits, bakedD, bakedE } : { ok: false, reason: 'DYNAMIC_EXPR' };
}

function updateUnitJsonCoords(jsonText, bakedMap) {
  let changed = false;
  const lines = jsonText.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const mId = lines[i].match(/"id"\s*:\s*"([A-Za-z0-9_-]+)"/);
    if (!mId) continue;
    const info = bakedMap.get(mId[1]);
    if (!info) continue;
    let line = lines[i];
    if (info.bakedD) {
      line = line.replace(/"assembledPos"\s*:\s*\[\s*([^\[\]]+)\s*\]/, (full, inner) => {
        const nums = parseNumericTriple(inner);
        if (!nums) return full;
        const next = [fmtBakedNum(nums[0] + info.d[0]), fmtBakedNum(nums[1] + info.d[1]), fmtBakedNum(nums[2] + info.d[2])];
        changed = true;
        return `"assembledPos":[${next[0]},${next[1]},${next[2]}]`;
      });
    }
    if (info.bakedE) {
      line = line.replace(/"explodeOffset"\s*:\s*\[\s*([^\[\]]+)\s*\]/, (full, inner) => {
        const nums = parseNumericTriple(inner);
        if (!nums) return full;
        const next = [fmtBakedNum(nums[0] + info.e[0]), fmtBakedNum(nums[1] + info.e[1]), fmtBakedNum(nums[2] + info.e[2])];
        changed = true;
        return `"explodeOffset":[${next[0]},${next[1]},${next[2]}]`;
      });
    }
    lines[i] = line;
  }
  return { changed, text: lines.join('\n') };
}

/**
 * Real Layer M TS Source Baker (`flow heal --unit=<U> --bake [--apply] [--bake-only]`):
 *   1. Runs `runFlowHeal` FIRST when `--apply` and not `--bake-only`
 *   2. Enforces SEC-08 bounds (`validateHealProposal`) before touching any file
 *   3. Traces every `.pose.tsv` row via `source_tracer.mjs` & bakes pure numeric literals into Layer M TS (+ JSON sync)
 *   4. Reports non-literal / template / loop expressions as `BAKE_SKIPPED|part=<id>|reason=DYNAMIC_EXPR` (keeping them in `.pose.tsv`)
 *   5. Verifies with `tsc --noEmit` & rolls back ALL files atomically on any compile failure
 *   6. Removes ONLY baked deltas from `.pose.tsv` and recompiles `src/units/flow_poses.gen.ts`
 */
export async function bakePoseToSource(ctx, unitId, opts = {}) {
  const {
    apply = false,
    bakeOnly = false,
    subView = null,
    maxIter = 20,
    repoRoot = ctx.repoRoot,
    skipTsc = false,
    customTscArgs = null,
  } = opts;

  const extraLines = [];

  // Step 1: Run LP solver FIRST when `--bake --apply` (unless `--bake-only`)
  if (apply && !bakeOnly && repoRoot === ctx.repoRoot) {
    const healRes = await runFlowHeal(ctx, { unit: unitId, subView, apply: true, maxIter });
    if (healRes.exitCode === EXIT_SECURITY_BLOCKED) {
      return healRes;
    }
    if (healRes.lines?.[0]) extraLines.push(`PRE_HEAL|${healRes.lines[0]}`);
  }

  // Step 2: Load `.pose.tsv` & validate ALL deltas against SEC-08 BEFORE modifying any source file
  const poseMap = readUnitPoseTsv(repoRoot, unitId);
  if (poseMap.size === 0) {
    return {
      exitCode: EXIT_OK,
      lines: [
        formatFlowHeader({ cmd: 'heal:bake', unit: unitId, entries: 0, baked: 0, skipped: 0, mode: apply ? 'APPLIED' : 'DRY_RUN' }),
        ...extraLines,
      ],
    };
  }

  const patches = [];
  for (const e of poseMap.values()) {
    patches.push({
      id: e.id,
      delta: e.d || [0, 0, 0],
      isChassis: Boolean(e.isChassis) || CHASSIS_PART_RX.test(e.id),
      volumeDeltaPct: e.s ? Math.abs(e.s[0] * e.s[1] * e.s[2] - 1) * 100 : 0,
    });
  }
  const sec = validateHealProposal({ deletedParts: 0, patches }, ctx.cfg);
  if (!sec.ok) {
    return {
      exitCode: EXIT_SECURITY_BLOCKED,
      lines: [
        formatFlowHeader({ cmd: 'heal:bake', unit: unitId, status: 'SEC08_BLOCKED', entries: poseMap.size }),
        ...sec.violations.map((v) => formatRecord('SEC_FAIL', v)),
      ],
    };
  }

  // Step 3: Trace every part via source_tracer.mjs and plan exact literal replacements
  const srcIndex = buildUnitSourceIndex(unitId, repoRoot);
  const fileTextCache = new Map();
  const fileLineStartsCache = new Map();
  const editsByFile = new Map(); // absPath -> [{ start, end, replacement, partId }]
  const bakedMap = new Map(); // partId -> { file, line, d, e, bakedD, bakedE }
  const skipped = [];

  for (const entry of poseMap.values()) {
    const loc = resolvePartSourceFromIndex(srcIndex, entry.id);
    if (!loc || !loc.file || loc.file === '-') {
      skipped.push({ partId: entry.id, reason: 'DYNAMIC_EXPR', loc: '-' });
      continue;
    }
    const absFile = path.resolve(repoRoot, loc.file);
    if (!fs.existsSync(absFile)) {
      skipped.push({ partId: entry.id, reason: 'SOURCE_NOT_FOUND', loc: loc.file });
      continue;
    }
    if (!fileTextCache.has(absFile)) {
      const txt = fs.readFileSync(absFile, 'utf8');
      fileTextCache.set(absFile, txt);
      fileLineStartsCache.set(absFile, computeLineStarts(txt));
    }
    const plan = planPartTsBake(
      fileTextCache.get(absFile),
      fileLineStartsCache.get(absFile),
      loc,
      entry.id,
      entry.d || [0, 0, 0],
      entry.e || [0, 0, 0]
    );
    if (!plan.ok) {
      skipped.push({ partId: entry.id, reason: plan.reason || 'DYNAMIC_EXPR', loc: `${loc.file}:${loc.line}` });
      continue;
    }
    if (!editsByFile.has(absFile)) editsByFile.set(absFile, []);
    for (const ed of plan.edits) editsByFile.get(absFile).push({ ...ed, partId: entry.id });
    bakedMap.set(entry.id, {
      file: loc.file,
      line: loc.line,
      d: entry.d || [0, 0, 0],
      e: entry.e || [0, 0, 0],
      bakedD: plan.bakedD,
      bakedE: plan.bakedE,
    });
  }

  const skippedLines = skipped.map((s) => `BAKE_SKIPPED|part=${s.partId}|reason=${s.reason}|src=${s.loc}`);

  if (!apply) {
    return {
      exitCode: EXIT_OK,
      lines: [
        formatFlowHeader({
          cmd: 'heal:bake',
          unit: unitId,
          entries: poseMap.size,
          baked: bakedMap.size,
          skipped: skipped.length,
          files: editsByFile.size,
          mode: 'DRY_RUN',
        }),
        ...[...bakedMap.entries()].slice(0, 8).map(([pid, info]) =>
          `BAKE_PLAN|part=${pid}|src=${info.file}:${info.line}|d=${info.d.map(fmtBakedNum).join(',')}`
        ),
        ...skippedLines,
      ],
    };
  }

  // Step 4: Atomic write TS (+ optional unit JSON sync) -> `tsc --noEmit` -> rollback on failure
  const backups = new Map();
  if (editsByFile.size > 0) {
    for (const [absFile, edits] of editsByFile.entries()) {
      const orig = fileTextCache.get(absFile);
      backups.set(absFile, orig);
      // Apply edits in descending offset order so offsets never shift
      const sorted = [...edits].sort((a, b) => b.start - a.start);
      let next = orig;
      let prevStart = Infinity;
      for (const ed of sorted) {
        if (ed.end > prevStart) continue; // safety guard against overlapping edit spans
        next = next.slice(0, ed.start) + ed.replacement + next.slice(ed.end);
        prevStart = ed.start;
      }
      atomicWriteSync(absFile, next);
    }

    // Sync matching `assembledPos`/`explodeOffset` in `src/data/<unit>.json` if present
    const jsonAbs = path.join(repoRoot, 'src/data', unitToDataFileName(unitId));
    if (fs.existsSync(jsonAbs)) {
      const origJson = fs.readFileSync(jsonAbs, 'utf8');
      const upd = updateUnitJsonCoords(origJson, bakedMap);
      if (upd.changed) {
        backups.set(jsonAbs, origJson);
        atomicWriteSync(jsonAbs, upd.text);
      }
    }

    // Atomic `tsc --noEmit` verification
    if (!skipTsc) {
      const localTsc = path.join(ctx.repoRoot, 'node_modules/.bin/tsc');
      const tscArgs = customTscArgs || ['--noEmit'];
      const tscRes = spawnSync(localTsc, tscArgs, {
        cwd: repoRoot,
        encoding: 'utf8',
        timeout: 120_000,
      });
      if (tscRes.status !== 0) {
        for (const [fp, orig] of backups.entries()) {
          atomicWriteSync(fp, orig);
        }
        const firstErr = `${tscRes.stdout || ''}\n${tscRes.stderr || ''}`
          .split(/\r?\n/)
          .find((l) => /error TS\d+|Error:/i.test(l)) || 'tsc_failed';
        return {
          exitCode: EXIT_BLOCKED,
          lines: [
            formatFlowHeader({
              cmd: 'heal:bake',
              unit: unitId,
              status: 'TSC_ROLLBACK',
              rolled_back: backups.size,
            }),
            `TSC_ERR|${firstErr.trim().slice(0, 180)}`,
          ],
        };
      }
    }

    // Step 5: Remove ONLY baked translational deltas from `.pose.tsv` and recompile `flow_poses.gen.ts`
    for (const [pid, info] of bakedMap.entries()) {
      const cur = poseMap.get(pid);
      if (!cur) continue;
      if (info.bakedD) cur.d = [0, 0, 0];
      if (info.bakedE) cur.e = [0, 0, 0];
      const stillHas =
        Math.hypot(cur.d[0], cur.d[1], cur.d[2]) > 1e-5 ||
        Math.hypot(cur.r[0], cur.r[1], cur.r[2]) > 1e-5 ||
        Math.abs(cur.s[0] - 1) > 1e-5 || Math.abs(cur.s[1] - 1) > 1e-5 || Math.abs(cur.s[2] - 1) > 1e-5 ||
        Math.hypot(cur.e[0], cur.e[1], cur.e[2]) > 1e-5 ||
        Boolean(cur.m) || Boolean(cur.constraints);
      if (!stillHas) poseMap.delete(pid);
    }
    writeUnitPoseTsv({ ...ctx, repoRoot }, unitId, poseMap, { skipSecCheck: true });
  }

  return {
    exitCode: EXIT_OK,
    lines: [
      formatFlowHeader({
        cmd: 'heal:bake',
        unit: unitId,
        entries: bakedMap.size + skipped.length,
        baked: bakedMap.size,
        skipped: skipped.length,
        remaining_pose: poseMap.size,
        files: backups.size,
        mode: 'APPLIED',
      }),
      ...extraLines,
      ...skippedLines,
    ],
  };
}

/**
 * Isolated `/tmp` proof for D11 (`bakePoseToSource`):
 *   1. Literal `assembledPos: [x,y,z]` + `add('id', ..., [x,y,z], [ex,ey,ez])` bake cleanly & strip from `.pose.tsv`
 *   2. Dynamic expression (`[OFFSET_X, 20, 30]`) emits `BAKE_SKIPPED|part=...|reason=DYNAMIC_EXPR` & stays in `.pose.tsv`
 *   3. SEC-08 over-shift (`>3.0mm`) returns `EXIT_SECURITY_BLOCKED` (6) & leaves TS untouched
 *   4. Failing `tsc --noEmit` atomically rolls back TS file byte-for-byte!
 */
async function runBakeSelftestInTmp(ctx) {
  const baseTmp = path.join('/tmp/flow_ws', `heal_bake_selftest_${process.pid}_${Date.now()}`);
  fs.mkdirSync(path.join(baseTmp, 'src/units'), { recursive: true });
  try {
    const unitTsPath = path.join(baseTmp, 'src/units/bake_test.ts');
    const posePath = path.join(baseTmp, 'src/units/bake_test.pose.tsv');
    const tsconfigPath = path.join(baseTmp, 'tsconfig.json');

    const origUnitTs = [
      'const OFFSET_X = 12;',
      'function add(id: string, order: number, color: string, pos: [number, number, number], exp: [number, number, number]) {',
      '  return { id, order, color, pos, exp };',
      '}',
      'export const TEST_PARTS = [',
      "  { id: 'bt-literal-box', assembledPos: [10, 20, 30], explodeOffset: [0, 5, 0] },",
      "  add('bt-helper-box', 2, '#ffffff', [1.5, 2.5, 3.5], [0, 10, 0]),",
      "  { id: 'bt-dynamic-box', assembledPos: [OFFSET_X, 20, 30], explodeOffset: [0, 5, 0] },",
      '];',
      '',
    ].join('\n');
    fs.writeFileSync(unitTsPath, origUnitTs);
    fs.writeFileSync(tsconfigPath, JSON.stringify({
      compilerOptions: { target: 'ES2022', module: 'ESNext', strict: true, noEmit: true, skipLibCheck: true },
      include: ['src/**/*.ts'],
    }, null, 2));

    // Test 1 & 2: Literal bake + dynamic expression skip + pose TSV cleanup
    fs.writeFileSync(posePath, [
      '# FLOW_POSE_V1 format=tsv unit=bake_test',
      '# id\tdx,dy,dz\trx,ry,rz\tsx,sy,sz\texp_dx,dy,dz\tmat_override\tconstraints',
      'bt-literal-box\t1.2500,-0.5000,0.0000\t0,0,0\t1,1,1\t0,2,0\t-\t-',
      'bt-helper-box\t0.5000,0.0000,-0.2500\t0,0,0\t1,1,1\t0,0,0\t-\t-',
      'bt-dynamic-box\t0.2000,0.0000,0.0000\t0,0,0\t1,1,1\t0,0,0\t-\t-',
      '',
    ].join('\n'));

    const r1 = await bakePoseToSource(ctx, 'bake_test', {
      apply: true,
      bakeOnly: true,
      repoRoot: baseTmp,
      customTscArgs: ['--noEmit', '-p', tsconfigPath],
    });
    const afterTs = fs.readFileSync(unitTsPath, 'utf8');
    const remPose = readUnitPoseTsv(baseTmp, 'bake_test');
    const literalOk =
      r1.exitCode === EXIT_OK &&
      afterTs.includes('assembledPos: [11.25, 19.5, 30]') &&
      afterTs.includes('explodeOffset: [0, 7, 0]') &&
      afterTs.includes("add('bt-helper-box', 2, '#ffffff', [2, 2.5, 3.25], [0, 10, 0])") &&
      afterTs.includes('assembledPos: [OFFSET_X, 20, 30]');
    const dynSkipOk =
      r1.lines.some((l) => l.startsWith('BAKE_SKIPPED|part=bt-dynamic-box|reason=DYNAMIC_EXPR')) &&
      remPose.size === 1 &&
      remPose.has('bt-dynamic-box') &&
      fs.existsSync(path.join(baseTmp, 'src/units/flow_poses.gen.ts'));

    // Test 3: SEC-08 over-shift (>3.0mm) MUST return EXIT_SECURITY_BLOCKED (6) & leave TS untouched
    fs.writeFileSync(posePath, [
      '# FLOW_POSE_V1 format=tsv unit=bake_test',
      'bt-literal-box\t5.5000,0.0000,0.0000\t0,0,0\t1,1,1\t0,0,0\t-\t-',
      '',
    ].join('\n'));
    const rSec = await bakePoseToSource(ctx, 'bake_test', {
      apply: true,
      bakeOnly: true,
      repoRoot: baseTmp,
      customTscArgs: ['--noEmit', '-p', tsconfigPath],
    });
    const secOk = rSec.exitCode === EXIT_SECURITY_BLOCKED && fs.readFileSync(unitTsPath, 'utf8') === afterTs;

    // Test 4: Atomic tsc rollback restores TS file byte-for-byte on compile failure
    const badTsPath = path.join(baseTmp, 'src/units/broken_neighbor.ts');
    fs.writeFileSync(badTsPath, 'export const broken: number = "not_a_number";\n');
    fs.writeFileSync(posePath, [
      '# FLOW_POSE_V1 format=tsv unit=bake_test',
      'bt-literal-box\t0.1000,0.0000,0.0000\t0,0,0\t1,1,1\t0,0,0\t-\t-',
      '',
    ].join('\n'));
    const rRb = await bakePoseToSource(ctx, 'bake_test', {
      apply: true,
      bakeOnly: true,
      repoRoot: baseTmp,
      customTscArgs: ['--noEmit', '-p', tsconfigPath],
    });
    const rollbackOk =
      rRb.exitCode === EXIT_BLOCKED &&
      rRb.lines.some((l) => l.includes('status=TSC_ROLLBACK')) &&
      fs.readFileSync(unitTsPath, 'utf8') === afterTs;

    return {
      ok: literalOk && dynSkipOk && secOk && rollbackOk,
      summary: `lit=${literalOk ? 1 : 0},dyn=${dynSkipOk ? 1 : 0},sec=${secOk ? 1 : 0},rb=${rollbackOk ? 1 : 0}`,
    };
  } finally {
    fs.rmSync(baseTmp, { recursive: true, force: true });
  }
}
