/**
 * FLOW OS 1.1 — EXAM Auto-Root-Cause & Exact Code-Direct Prescription Engine (`exam_prescription.mjs`)
 *
 * Eliminates manual AI post-EXAM debugging loops (`exam query` -> `rg` -> `view_file` -> `inspect --defect`)
 * by automatically compiling a lossless `/tmp/tlx_runs/<runId>/prescription.json` dossier AND a compact
 * `TLX1_RX` wire summary on every non-PASS EXAM V1.1 run:
 *   1. Collapses 200+ cascading FAILs into deduplicated Root-Cause Clusters (`RX01..RXnn`)
 *   2. Separates Tier-A (0-LLM-token `flow heal` auto-fixable) vs Tier-B (exact code-edit required)
 *   3. Traces every failing `partId` via 5-tier AST/static/template/pose/JSON/Stage-2 `source_tracer.mjs`
 *   4. Explains concretely HOW that exact line of code drives the physical failure + exact fix directive!
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  buildUnitSourceIndex,
  resolvePartSourceFromIndex,
  STAGE2_COMPOSITE_UNITS,
} from './source_tracer.mjs';
import { TEST_BY_ID, ENGINES } from './test_registry.mjs';
import { STAGE2_FEEDERS } from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';
import { estimateTokens, quoteShellArg } from '../flow_os/wire_protocol.mjs';

const ROOT = process.cwd();
const CASCADE_DOWNSTREAM_ENGINES = new Set([
  'EX03', 'EX05', 'EX06', 'EX07', 'EX08', 'EX09', 'EX10', 'EX14', 'EX15', 'EX46', 'EX48',
]);
const ENGINE_BY_ID = Object.fromEntries(ENGINES.map((e) => [e.id, e]));

const clean = (v) => String(v ?? '').replace(/[\r\n|]+/g, ' ').trim();

function fmtNum(v, d = 3) {
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(d) : String(v ?? '-');
}

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; }
}

function measured(value, suffix = '', precision = 2) {
  return Number.isFinite(value) ? `${Number(value.toFixed(precision))}${suffix}` : 'unavailable';
}

function formatMeasurement(test) {
  const detail = test.detail || {};
  if (test.engine === 'EX05' && detail.triangleDefects?.length) {
    const affected = detail.triangleDefects.slice(0, 2).map((p) => `${p.partId} (${p.triangles})`).join(', ');
    const more = detail.triangleDefects.length - 2;
    const metric = test.id === 'T062' ? 'degenerate triangles' : 'extreme-aspect triangles';
    return `${test.actual} ${metric} (limit ${test.limit}); affected: ${affected}${more > 0 ? `, +${more} parts` : ''}`;
  }
  if (test.id === 'T423' && Number.isFinite(detail.fHelmHz)) {
    const values = `f1=${measured(detail.f1Hz, ' Hz')}, fHelm=${measured(detail.fHelmHz, ' Hz')}, separation=${measured(test.actual, '%')} (required ≥${test.limit}%)`;
    return detail.modalPartId ? `${values}, modal target=${detail.modalPartId}` : values;
  }
  if (test.engine === 'EX47' && detail.contact) {
    const { p0Mpa, safetyFactor, yieldCapMpa, minYieldMpa, yieldSource, yieldMaterial,
      massG, meanYoungGpa, maxYoungGpa, stiffnessPart, stiffnessMaterial } = detail.contact;
    const values = [
      Number.isFinite(p0Mpa) && `p0=${measured(p0Mpa, ' MPa')}`,
      Number.isFinite(safetyFactor) && `safety factor=${measured(safetyFactor, '', 3)} (required ≥1.5)`,
      Number.isFinite(yieldCapMpa) && `yield term (1.6×min yield)=${measured(yieldCapMpa, ' MPa')}`,
      Number.isFinite(minYieldMpa) && `min yield=${measured(minYieldMpa, ' MPa')}${yieldSource ? ` (${yieldSource}${yieldMaterial ? `, ${yieldMaterial}` : ''})` : ''}`,
      Number.isFinite(massG) && `mass=${measured(massG, ' g')}`,
      Number.isFinite(meanYoungGpa) && `model E=${measured(meanYoungGpa, ' GPa')}`,
      Number.isFinite(maxYoungGpa) && stiffnessPart && `max E=${measured(maxYoungGpa, ' GPa')} (${stiffnessPart}${stiffnessMaterial ? `, ${stiffnessMaterial}` : ''})`,
    ].filter(Boolean);
    if (values.length > 0) return values.join(', ');
  }
  return null;
}

function formatClusterMeasurements(tests) {
  const measurements = new Map();
  for (const test of tests) {
    const measurement = formatMeasurement(test);
    if (measurement && !measurements.has(measurement)) measurements.set(measurement, test.id);
  }
  if (measurements.size <= 1) return measurements.keys().next().value ?? null;
  return [...measurements].map(([value, id]) => `${id}: ${value}`).join(' / ');
}

const COUNT_METRIC_RX = /(components|parts|submeshes|pairs|count|fasteners|contacts|float_gt|islands|orphans|missing|violations|errors|fails|unresolved|repair_vecs|total_|num_)/i;
function isCountMetric(metric, op) {
  return op === '==' || COUNT_METRIC_RX.test(String(metric || ''));
}

function classifyTier(test) {
  const eng = test.engine;
  const actual = Number(test.actual);
  if (eng === 'EX01' || eng === 'EX02') {
    if (isCountMetric(test.metric, test.op)) return 'A';
    return !Number.isFinite(actual) || actual <= 3.0 ? 'A' : 'B';
  }
  if (eng === 'EX11' || eng === 'EX20') return 'A';
  return 'B';
}

function describePartPhysics(p) {
  if (!p) return 'unknown';
  const mat = p.mat || {};
  const parts = [`mat=${p.matKey || mat.key || '-'}`];
  if (Number.isFinite(mat.sy)) parts.push(`sy=${mat.sy}MPa`);
  if (mat.eGalv !== null && mat.eGalv !== undefined && Number.isFinite(mat.eGalv)) {
    parts.push(`eGalv=${Number(mat.eGalv).toFixed(2)}V`);
  }
  if (Number(p.powerW || 0) > 0) parts.push(`P=${Number(p.powerW).toFixed(2)}W`);
  if (Array.isArray(p.box) && p.box.length === 6) {
    parts.push(`y=[${p.box[1].toFixed(2)}..${p.box[4].toFixed(2)}]`);
  }
  return parts.join(',');
}

function buildPhysicsMechanismAndFix(test, partA, partB, unitId, subView) {
  const eng = test.engine;
  const actual = test.actual;
  const limit = test.limit;
  const op = test.op || '<=';
  const metric = test.metric || 'val';
  const svFlag = subView != null ? ` --subview=${subView}` : '';
  const bakeFlag = STAGE2_FEEDERS.has(unitId) || STAGE2_COMPOSITE_UNITS.has(unitId) ? ' --bake' : '';
  const isCount = isCountMetric(metric, op);

  if (test.detail?.error) {
    return {
      mechanism: test.detail.error,
      fix: 'Resolve the tool error shown here and rerun EXAM.',
    };
  }

  if (eng === 'EX01') {
    if (isCount) {
      return {
        mechanism: `Aggregate solid interference count (${metric}=${actual}${op}${limit}) involving ${partA?.id || test.parts?.[0] || 'multiple parts'}`,
        fix: `Run \`node scripts/flow_os/flow.mjs heal --unit=${unitId}${svFlag} --apply${bakeFlag}\` (0-tok LP) first to resolve all <=3.0mm solid interferences`,
      };
    }
    const nVec = Array.isArray(test.n) && test.n.length === 3 ? test.n : [0, 1, 0];
    const pen = Number.isFinite(Number(actual)) ? Number(actual) : 0.1;
    const shift = pen + 0.02;
    const dVec = nVec.map((c) => (c * shift).toFixed(3)).join(',');
    return {
      mechanism: `Solid mesh interference (${metric}=${actual}${op}${limit}mm) between ${partA?.id || test.parts?.[0] || '-'} and ${partB?.id || test.parts?.[1] || '-'}`,
      fix: `Run \`node scripts/flow_os/flow.mjs heal --unit=${unitId}${svFlag} --apply${bakeFlag}\` (0-tok) OR shift movable part pos by [${dVec}]mm along collision normal`,
    };
  }

  if (eng === 'EX02') {
    const sup = partB ? `${partB.id}(y=[${partB.box[1].toFixed(2)}..${partB.box[4].toFixed(2)}])` : 'nearest_grounded_support';
    if (isCount) {
      return {
        mechanism: `Aggregate unseated/floating parts (${metric}=${actual}${op}${limit}; e.g. ${partA?.id || test.parts?.[0] || '-'} vs ${sup}) — primary root causing downstream FEA/CFD/igraph cascades`,
        fix: `Run \`node scripts/flow_os/flow.mjs heal --unit=${unitId}${svFlag} --apply${bakeFlag}\` (0-tok LP) FIRST to seat floating parts <=0.04mm before editing downstream Tier-B code`,
      };
    }
    const gap = Number.isFinite(Number(actual)) ? Number(actual) : 0.2;
    const delta = Math.max(0.01, gap - 0.03);
    return {
      mechanism: `Unseated/floating gap (${metric}=${actual}${op}${limit}mm) on ${partA?.id || test.parts?.[0] || '-'} vs ${sup} — cascades into FEA/CFD/igraph FAILs`,
      fix: `Run \`node scripts/flow_os/flow.mjs heal --unit=${unitId}${svFlag} --apply${bakeFlag}\` OR shift ${partA?.id || 'part'} toward support by ~${delta.toFixed(3)}mm so gap <=0.04mm`,
    };
  }

  if (eng === 'EX03' || eng === 'EX04') {
    return {
      mechanism: `Mesh topology/wall defect (${metric}=${actual}${op}${limit}) on ${partA?.id || '-'} (${describePartPhysics(partA)})`,
      fix: `Replace open/degenerate/thin geometry in Layer M builder with closed watertight Three.js solid (wall >=0.8mm polymer / >=0.5mm CNC metal)`,
    };
  }

  if (eng === 'EX05') {
    return {
      mechanism: `CGAL/Gmsh mesh integrity: ${metric} is ${actual} (requires ${op} ${limit})`,
      fix: test.detail?.triangleDefects?.length
        ? 'Inspect the named mesh builders for zero-area faces, repeated vertices or very narrow triangles at bevels and joins.'
        : 'Inspect the indicated part mesh or the CGAL/Gmsh result for this run.',
    };
  }

  if (eng === 'EX06' || eng === 'EX07' || eng === 'EX08' || eng === 'EX09' || eng === 'EX10') {
    return {
      mechanism: `Structural FEA/modal/thermal-stress bottleneck (${eng} ${metric}=${actual}${op}${limit}) on ${partA?.id || '-'} (${describePartPhysics(partA)})`,
      fix: `Verify EX02 0-gap connectivity first; stiffen chassis section (thickness/ribs) or upgrade matKey to higher E/sy (a6061_t6/a7075_t6/sus304/ti6al4v)`,
    };
  }

  if (eng === 'EX11') {
    const ev = partA?.explodeVec ? `[${partA.explodeVec.map((v) => v.toFixed(1)).join(',')}]` : '-';
    return {
      mechanism: `Exploded-view sweep trajectory collision (${metric}=${actual}${op}${limit}) on ${partA?.id || '-'} (explodeOffset=${ev}) vs ${partB?.id || '-'}`,
      fix: `Adjust explodeOffset vector magnitude/direction in Layer M TS (or run \`flow heal --unit=${unitId}${svFlag} --apply${bakeFlag}\`) so parts separate monotonically`,
    };
  }

  if (eng === 'EX12' || eng === 'EX13' || eng === 'EX14') {
    return {
      mechanism: `Fastener/tolerance/DFM manufacturability defect (${eng} ${metric}=${actual}${op}${limit}) on ${partA?.id || '-'} (${describePartPhysics(partA)})`,
      fix: `Verify fastener engagement/preload or thicken thin CNC/mold wall and match matKey to intended mfgClass`,
    };
  }

  if (eng === 'EX15' || eng === 'EX29') {
    const pNote = partA ? `P=${fmtNum(partA.powerW, 2)}W (${partA.powerRule || 'inferred'}), mat=${partA.matKey}, k=${partA.mat?.k ?? '-'}W/mK` : '';
    return {
      mechanism: `Thermal / CFD overheating (${eng} ${metric}=${actual}${op}${limit}) driven by ${partA?.id || 'heat source'} ${pNote}`,
      fix: `Seat TIM/heatsink within <=0.04mm of heat source, use high-k Al/Cu spreader (mats.anodizedBlackAl / mats.copper), or verify part ID isn't falsely triggering HEAT_SOURCE regex`,
    };
  }

  if (eng === 'EX16' || eng === 'EX17' || eng === 'EX18' || eng === 'EX19') {
    return {
      mechanism: `Electrical/wiring/EMC/ESD violation (${eng} ${metric}=${actual}${op}${limit}) on ${partA?.id || '-'} (${describePartPhysics(partA)})`,
      fix: `Ensure >=0.5mm creepage/clearance for conductors, ground EMI shields within <=0.08mm of chassis, and avoid floating PCB/harness nodes`,
    };
  }

  if (eng === 'EX20') {
    return {
      mechanism: `Optical sightline cone occluded (${metric}=${actual}${op}${limit}) by ${partA?.id || '-'}`,
      fix: `Shift occluder radially outside RAY_PRESETS FOV cone (or run \`flow heal --unit=${unitId}${svFlag} --apply${bakeFlag}\`); confirm subView tag on RAY_PRESETS`,
    };
  }

  if (test.id === 'T423') {
    return {
      mechanism: 'The first structural mode and the Helmholtz resonance are too close, or the structural frequency is unavailable.',
      fix: 'Use the CalculiX modal target and FreeFEM cavity result to evaluate structural stiffness, modal mass and cavity/port dimensions.',
    };
  }

  if (eng === 'EX22' || eng === 'EX23' || eng === 'EX24' || eng === 'EX36') {
    return {
      mechanism: `Visual/GPU/LOD/parity gate (${eng} ${metric}=${actual}${op}${limit}) — draw-calls, triangle budget, JSON==3D count, or stale docs/ bundle`,
      fix: `Run \`npm run catalog -- --sync-registry && npm run build\` for docs/ & count parity; use InstancedMesh/ResourceCache buckets to stay within draw-call & triangle caps`,
    };
  }

  if (eng === 'EX34') {
    const eA = partA?.mat?.eGalv;
    const eB = partB?.mat?.eGalv;
    const dv = eA != null && eB != null ? Math.abs(eA - eB).toFixed(2) : actual;
    return {
      mechanism: `Galvanic corrosion pair |dV|=${dv}V > 0.25V between ${partA?.id || '-'}(${partA?.matKey || '-'}:${eA ?? '?'}V) and ${partB?.id || '-'}(${partB?.matKey || '-'}:${eB ?? '?'}V)`,
      fix: `Match anodic potentials (|dV|<=0.25V, e.g., sus304 -0.50V / copper -0.35V / brass -0.40V) OR insert >=0.15mm polymer/elastomer/ceramic insulating washer/spacer`,
    };
  }

  if (eng === 'EX47') {
    const contact = test.detail?.contact;
    return {
      mechanism: `Tribology check ${metric} is ${actual} (requires ${op} ${limit})`,
      fix: contact
        ? 'Review the reported mass and stiffness inputs to Hertz contact pressure, and check whether a part or the model cap limits the yield term.'
        : `Inspect the NLopt/Pint result for ${test.id} and use the measured failure to select the change.`,
    };
  }

  if (eng === 'EX48') {
    const isPierce = /pierce|pcb|screw|bolt/i.test(`${metric} ${test.cat} ${test.fix}`);
    if (isPierce) {
      return {
        mechanism: `Fastener-to-PCB AABB pierce (${metric}=${actual}${op}${limit}): ${partA?.id || '-'} penetrates PCB ${partB?.id || '-'} without keepout`,
        fix: `Shorten fastener length or offset fastener XY outside PCB AABB (note EX48 uses AABB overlap + 0.05mm margin!)`,
      };
    }
    return {
      mechanism: `igraph unibody disconnected island (${metric}=${actual}${op}${limit}) rooted at ${partA?.id || '-'} — missing <=0.08mm bridge to grounded chassis`,
      fix: `Seat ${partA?.id || 'island'} within <=0.08mm of nearest chassis/parent part (\`flow heal --unit=${unitId}${svFlag} --apply${bakeFlag}\`)`,
    };
  }

  return {
    mechanism: `${ENGINE_BY_ID[eng]?.name || eng} threshold breach (${metric}=${actual}${op}${limit}) on ${partA?.id || test.parts?.[0] || '-'} (${describePartPhysics(partA)})`,
    fix: test.fix && test.fix !== 'NONE' ? String(test.fix) : `Inspect ${partA?.srcLoc || test.src || partA?.id || 'target part/module'} and adjust geometry/material to satisfy ${metric} ${op} ${limit}`,
  };
}

/**
 * Compile a full lossless Root-Cause & Exact Code-Direct Prescription Dossier for an EXAM run.
 */
export function compileExamPrescription(ir, normalizedTests, crossLocks, engineResults, opts = {}) {
  const repoRoot = opts.repoRoot || ROOT;
  const runId = opts.runId || 'RUN-LOCAL';
  const runDir = opts.runDir || null;
  const unitId = ir.unitId || 'unknown';
  const subView = ir.subView ?? null;

  const badTests = (normalizedTests || []).filter((t) => t.status !== 'PASS');
  const failedLocks = (crossLocks || []).filter((x) => !x.ok);
  const partById = new Map((ir.parts || []).map((p) => [p.id, p]));

  // Build / reuse 5-tier source index only if we have defects (0ms overhead on PASS!)
  const srcIndex = badTests.length > 0 ? buildUnitSourceIndex(unitId, repoRoot) : null;
  const srcCache = new Map();
  const getSrc = (pid) => {
    if (!pid || pid === '-') return null;
    if (srcCache.has(pid)) return srcCache.get(pid);
    const existing = partById.get(pid)?.srcMeta;
    const resolved = existing || (srcIndex ? resolvePartSourceFromIndex(srcIndex, pid, { maxSnippetLines: 6 }) : null);
    srcCache.set(pid, resolved);
    return resolved;
  };

  // Deduplicate failures into Root-Cause Clusters keyed by (engine, sorted parts pair, metric)
  // Sort primary (non-v11_) tests first so v11_* mirror checks collapse into their parent engine RX cluster!
  const orderedBadTests = [...badTests].sort((a, b) => {
    const av = String(a.metric || '').startsWith('v11_') ? 1 : 0;
    const bv = String(b.metric || '').startsWith('v11_') ? 1 : 0;
    return av - bv;
  });
  const clusterMap = new Map();
  const primaryClusterKeyByEngine = new Map();
  let tierACount = 0;
  let tierBCount = 0;
  let geoRootParts = new Set();

  for (const t of orderedBadTests) {
    const tier = classifyTier(t);
    if (tier === 'A') tierACount++;
    else tierBCount++;

    const pList = Array.isArray(t.parts) ? t.parts.filter(Boolean) : [];
    if (t.engine === 'EX01' || t.engine === 'EX02') {
      for (const pid of pList) geoRootParts.add(pid);
    }

    const isV11Mirror = String(t.metric || '').startsWith('v11_');
    const pKey = pList.length >= 2 ? [pList[0], pList[1]].sort().join(':') : (pList[0] || '_global_');
    const isAggGeo = (t.engine === 'EX01' || t.engine === 'EX02') && isCountMetric(t.metric, t.op);
    let cKey = isAggGeo
      ? `${t.engine}|_aggregate_count_`
      : pList.length > 0
        ? `${t.engine}|${pKey}`
        : `${t.engine}|_global_|${t.sev || 'MED'}`;
    if (isV11Mirror && primaryClusterKeyByEngine.has(t.engine)) {
      cKey = primaryClusterKeyByEngine.get(t.engine);
    }

    if (!clusterMap.has(cKey)) {
      if (!isV11Mirror && !primaryClusterKeyByEngine.has(t.engine)) {
        primaryClusterKeyByEngine.set(t.engine, cKey);
      }
      clusterMap.set(cKey, {
        engine: t.engine,
        pillar: t.pillar,
        tier,
        sev: t.sev || 'MED',
        metric: t.metric || 'val',
        metrics: new Set([t.metric || 'val']),
        parts: pList.slice(0, 2),
        tests: [t],
      });
    } else {
      const c = clusterMap.get(cKey);
      c.tests.push(t);
      if (t.metric) c.metrics.add(t.metric);
      if (c.parts.length === 0 && pList.length > 0) c.parts = pList.slice(0, 2);
      if (tier === 'B' && c.tier === 'A') c.tier = 'B';
      const sevRank = { CRIT: 0, HIGH: 1, MED: 2 };
      if ((sevRank[t.sev] ?? 9) < (sevRank[c.sev] ?? 9)) c.sev = t.sev;
    }
  }

  // Cascade tagging: downstream FEA/CFD/igraph clusters whose parts already fail EX01/EX02
  let cascadeDownstreamTests = 0;
  const rawClusters = [...clusterMap.values()].map((c) => {
    const isGeoRoot = c.engine === 'EX01' || c.engine === 'EX02';
    const likelyCascaded =
      !isGeoRoot &&
      geoRootParts.size > 0 &&
      CASCADE_DOWNSTREAM_ENGINES.has(c.engine) &&
      (c.parts.length === 0 || c.parts.some((pid) => geoRootParts.has(pid)));
    if (likelyCascaded) cascadeDownstreamTests += c.tests.length;

    const primaryTest = c.tests[0];
    const partA = c.parts[0] ? partById.get(c.parts[0]) : null;
    const partB = c.parts[1] ? partById.get(c.parts[1]) : null;
    const baseRx = buildPhysicsMechanismAndFix(primaryTest, partA, partB, unitId, subView);
    const extraMetrics = c.metrics.size > 1 ? ` (+${c.metrics.size - 1} other ${c.engine} ${c.sev} metrics)` : '';
    const mechanism = `${baseRx.mechanism}${extraMetrics}`;
    const fix = baseRx.fix;

    const codeTargets = [];
    for (const pid of c.parts) {
      const sm = getSrc(pid);
      if (sm) {
        codeTargets.push({
          partId: pid,
          loc: sm.loc,
          fn: sm.fn,
          confidence: sm.confidence,
          template: sm.template || null,
          poseLoc: sm.poseLoc,
          poseDelta: sm.poseDelta,
          jsonLoc: sm.jsonLoc,
          upstreamStage1Unit: sm.upstreamStage1Unit,
          stage2BakeRequired: sm.stage2BakeRequired,
          snippet: (sm.snippet || []).slice(0, 6),
        });
      }
    }

    return {
      engine: c.engine,
      pillar: c.pillar,
      tier: c.tier,
      sev: c.sev,
      likelyCascaded,
      testIds: c.tests.map((t) => t.id),
      statuses: [...new Set(c.tests.map((t) => t.status))],
      metric: c.metric,
      actual: primaryTest.actual,
      op: primaryTest.op,
      limit: primaryTest.limit,
      parts: c.parts,
      relatedParts: [...new Set(c.tests.flatMap((test) => test.parts || []).filter(Boolean))],
      measurement: formatClusterMeasurements(c.tests),
      mechanism,
      fix,
      codeTargets,
    };
  });

  // Add failed cross-solver locks X01..X28 as CRIT Tier-B prescriptions
  for (const lk of failedLocks) {
    tierBCount++;
    rawClusters.push({
      engine: lk.id,
      pillar: 'XLOCK',
      tier: 'B',
      sev: 'CRIT',
      likelyCascaded: geoRootParts.size > 0,
      testIds: [lk.id],
      statuses: ['XFAIL'],
      metric: 'rel_err_pct',
      actual: Number(lk.relErrPct || 0).toFixed(3),
      op: '<=',
      limit: lk.maxRelErrPct,
      parts: [],
      mechanism: `Cross-solver lock ${lk.id} (${lk.name || 'conservation'}): solverA=${lk.aVal} vs solverB=${lk.bVal} (err=${Number(lk.relErrPct || 0).toFixed(3)}% > ${lk.maxRelErrPct}%)`,
      fix: `Resolve upstream EX01/EX02 geometry/density/material mismatch causing independent solvers to disagree`,
      codeTargets: [],
    });
  }

  // Sort: primary non-cascaded roots first, EX02/EX01 geo root first, then code-targeted Tier-B CRIT/HIGH roots, then largest collapsed test count
  const sevRank = { CRIT: 0, HIGH: 1, MED: 2 };
  rawClusters.sort((a, b) => {
    if (a.likelyCascaded !== b.likelyCascaded) return a.likelyCascaded ? 1 : -1;
    if ((a.engine === 'EX02') !== (b.engine === 'EX02')) return a.engine === 'EX02' ? -1 : 1;
    if ((a.engine === 'EX01') !== (b.engine === 'EX01')) return a.engine === 'EX01' ? -1 : 1;
    const aHasCode = a.codeTargets.length > 0 ? 0 : 1;
    const bHasCode = b.codeTargets.length > 0 ? 0 : 1;
    if (aHasCode !== bHasCode) return aHasCode - bHasCode;
    const sr = (sevRank[a.sev] ?? 9) - (sevRank[b.sev] ?? 9);
    if (sr !== 0) return sr;
    return b.testIds.length - a.testIds.length || a.engine.localeCompare(b.engine);
  });

  const clusters = rawClusters.map((c, idx) => ({
    rxId: `RX${String(idx + 1).padStart(2, '0')}`,
    ...c,
  }));

  const svFlag = subView != null ? ` --subview=${subView}` : '';
  const isStage2 = STAGE2_COMPOSITE_UNITS.has(unitId);
  const bakeFlag = STAGE2_FEEDERS.has(unitId) || isStage2 ? ' --bake' : '';
  const step1Cmd = tierACount > 0
    ? `node scripts/flow_os/flow.mjs heal --unit=${unitId}${svFlag} --apply${bakeFlag}`
    : null;

  const dossier = {
    schema: 'tlx1-rx/v1.1',
    evidenceVersion: 2,
    runId,
    unitId,
    subView,
    certKey: ir.certKey || unitId,
    isStage2,
    generatedAt: new Date().toISOString(),
    summary: {
      rawBadCount: badTests.length + failedLocks.length,
      rootClusterCount: clusters.length,
      tierATests: tierACount,
      tierBTests: tierBCount,
      cascadeDownstreamTests,
      step1Cmd,
    },
    clusters,
  };

  let rxPath = null;
  if (runDir) {
    fs.mkdirSync(runDir, { recursive: true });
    rxPath = path.join(runDir, 'prescription.json');
    fs.writeFileSync(rxPath, JSON.stringify(dossier, null, 2) + '\n');
  }

  return { dossier, rxPath };
}

/**
 * Format compact, zero-search AI wire lines (`TLX1_RX`) from a compiled prescription dossier.
 * Enforces card-atomic budget cutoff (NEVER splits an RX card mid-way) and deduplicates repeated
 * part code snippets into 1-line `RX_CODE_REF|part=<id>|see=RX01` references.
 */
export function formatPrescriptionLines(
  dossier,
  { maxClusters = 6, offset = 0, tier = 'all', engine = null, part = null, includeSnippets = true, compact = false,
    verbose = false, budgetTokens = 0, pagingArgs = [] } = {}
) {
  const s = dossier.summary;
  const svTag = dossier.subView != null ? `|subv=${dossier.subView}` : '';
  const lines = [
    `RX_SUM|run=${dossier.runId}|u=${dossier.unitId}${svTag}|raw_bad=${s.rawBadCount}|clusters=${s.rootClusterCount}|tier_a=${s.tierATests}|tier_b=${s.tierBTests}|cascade_est=${s.cascadeDownstreamTests}|stage2=${dossier.isStage2 ? 1 : 0}`,
  ];

  if (s.step1Cmd) {
    lines.push(`RX_STEP1|tier=A|cmd=${s.step1Cmd}|resolves_est=${s.tierATests}|unblocks_downstream_est=${s.cascadeDownstreamTests}`);
  }

  let filtered = dossier.clusters || [];
  if (tier === 'A' || tier === 'B') filtered = filtered.filter((c) => c.tier === tier);
  if (engine) {
    const engSet = new Set(String(engine).toUpperCase().split(',').map((x) => x.trim()).filter(Boolean));
    filtered = filtered.filter((c) => engSet.has(c.engine.toUpperCase()));
  }
  if (part) {
    const q = String(part).toLowerCase();
    filtered = filtered.filter((c) => (c.relatedParts || c.parts).some((p) => p.toLowerCase().includes(q)));
  }

  const startIdx = Math.max(0, Math.trunc(Number(offset || 0)));
  if (filtered.length === 0 || startIdx >= filtered.length) {
    return [...lines, `RX_EMPTY|matches=${filtered.length}|offset=${startIdx}`];
  }
  const pageSize = Math.max(1, Number(maxClusters || 6));
  const candidates = filtered.slice(startIdx, startIdx + pageSize);
  const pageArgs = [
    dossier.runId,
    ...(tier === 'A' || tier === 'B' ? [`--tier=${tier}`] : []),
    ...(engine ? [`--engine=${engine}`] : []),
    ...(part ? [`--part=${part}`] : []),
    ...(compact ? ['--compact'] : []),
    ...(verbose ? ['--verbose'] : []),
    ...pagingArgs,
  ].map(quoteShellArg).join(' ');
  const moreLine = (end) => end < filtered.length
    ? `RX_MORE|shown=${startIdx + 1}-${end}/${filtered.length}|cmd=node scripts/flow_os/flow.mjs diagnose ${pageArgs} --offset=${end} --top=${Math.min(pageSize, filtered.length - end)}`
    : '';
  const seenCodeParts = new Map();
  let usedTokens = estimateTokens(lines.join('\n') + '\n');
  let emittedCards = 0;

  for (const c of candidates) {
    const cardLines = [];
    const tRange = c.testIds.length <= 3 ? c.testIds.join(',') : `${c.testIds.slice(0, 2).join(',')}+${c.testIds.length - 2}`;
    const pStr = c.parts.length > 0 ? c.parts.join(':') : '-';
    const cause = c.measurement || c.mechanism || '';
    const newlySeenInCard = [];
    const targets = (c.codeTargets || []).slice(0, compact ? 1 : 2);
    if (compact) {
      const ct0 = targets[0];
      const srcInline = ct0?.loc && ct0.loc !== '-' ? `|src=${clean(ct0.loc)}` : '';
      cardLines.push(
        `RX|id=${c.rxId}|tier=${c.tier}|eng=${c.engine}|t=${tRange}|status=${c.statuses?.join(',') || c.sev}${c.likelyCascaded ? '|cascade=likely' : ''}|p=${clean(pStr)}${srcInline}|cause=${clean(cause)}`
      );
    } else {
      cardLines.push(
        `RX|id=${c.rxId}|tier=${c.tier}|eng=${c.engine}|sev=${c.sev}|casc=${c.likelyCascaded ? 1 : 0}|t=${tRange}|p=${clean(pStr)}|cause=${clean(cause)}`
      );
      const showSnipForCard = includeSnippets && (verbose || !(c.tier === 'A' && s.step1Cmd));
      for (let ti = 0; ti < targets.length; ti++) {
        const ct = targets[ti];
        if (seenCodeParts.has(ct.partId)) {
          cardLines.push(`RX_CODE_REF|part=${clean(ct.partId)}|see=${seenCodeParts.get(ct.partId)}`);
          continue;
        }
        newlySeenInCard.push(ct.partId);
        const s1Tag = ct.upstreamStage1Unit ? `|stage1_src=${ct.upstreamStage1Unit}(USE_BAKE)` : '';
        const tplTag = ct.template ? `|tpl=${clean(ct.template)}` : '';
        const poseTag = ct.poseLoc && ct.poseLoc !== '-' ? `|pose=${clean(ct.poseLoc)}` : '';
        const jsonTag = ct.jsonLoc && ct.jsonLoc !== '-' ? `|json=${clean(ct.jsonLoc)}` : '';
        cardLines.push(
          `RX_CODE|part=${clean(ct.partId)}|src=${clean(ct.loc)}|fn=${clean(ct.fn)}|conf=${ct.confidence}${poseTag}${jsonTag}${s1Tag}${tplTag}`
        );
        if (showSnipForCard && ti === 0 && ct.snippet && ct.snippet.length > 0) {
          for (const sl of ct.snippet.slice(0, 4)) {
            cardLines.push(`RX_SNIP|${clean(sl)}`);
          }
        }
      }
      cardLines.push(`RX_FIX|id=${c.rxId}|do=${clean(c.fix)}`);
    }

    const cardTok = estimateTokens(cardLines.join('\n') + '\n');
    const footer = moreLine(startIdx + emittedCards + 1);
    if (budgetTokens > 0 && usedTokens + cardTok + estimateTokens(footer) > budgetTokens) {
      // Card-atomic cutoff: stop cleanly BEFORE emitting a partial card!
      break;
    }

    for (const pid of newlySeenInCard) seenCodeParts.set(pid, c.rxId);
    lines.push(...cardLines);
    usedTokens += cardTok;
    emittedCards++;
  }

  if (emittedCards === 0) {
    const hint = 'RX_BUDGET|hint=Increase --budget or use --budget=0 to read this page.';
    return usedTokens + estimateTokens(hint) <= budgetTokens ? [...lines, hint] : [hint];
  }
  const footer = moreLine(startIdx + emittedCards);
  if (footer) lines.push(footer);
  return lines;
}

/**
 * Collect all active EXAM run root directories (TLX_RUNS_DIR, /tmp/flow_ws/<agent>/tlx_runs, /tmp/tlx_runs).
 */
export function getCandidateRunsRoots(explicitRoot = null) {
  const roots = new Set();
  if (explicitRoot) roots.add(explicitRoot);
  if (process.env.FLOW_TLX_RUNS_DIR) roots.add(process.env.FLOW_TLX_RUNS_DIR);
  if (process.env.TLX_RUNS_DIR) roots.add(process.env.TLX_RUNS_DIR);
  roots.add('/tmp/tlx_runs');
  const wsBase = '/tmp/flow_ws';
  if (fs.existsSync(wsBase)) {
    try {
      for (const d of fs.readdirSync(wsBase, { withFileTypes: true })) {
        if (!d.isDirectory()) continue;
        const cand = path.join(wsBase, d.name, 'tlx_runs');
        if (fs.existsSync(cand)) roots.add(cand);
      }
    } catch {}
  }
  return [...roots].filter((r) => fs.existsSync(r));
}

/**
 * Find the latest `prescription.json` (optionally filtered by unitId / subView) across all EXAM run roots.
 */
export function findLatestPrescriptionRun({ unitId = null, subView = null, runsRoot = null } = {}) {
  const roots = getCandidateRunsRoots(runsRoot);
  if (roots.length === 0) return null;
  const entries = [];
  for (const rootDir of roots) {
    try {
      for (const d of fs.readdirSync(rootDir, { withFileTypes: true })) {
        if (!d.isDirectory()) continue;
        const rxPath = path.join(rootDir, d.name, 'prescription.json');
        if (!fs.existsSync(rxPath)) continue;
        const st = fs.statSync(rxPath);
        entries.push({ runId: d.name, rxPath, mtimeMs: st.mtimeMs });
      }
    } catch {}
  }
  entries.sort((a, b) => b.mtimeMs - a.mtimeMs);

  for (const e of entries) {
    try {
      const doc = JSON.parse(fs.readFileSync(e.rxPath, 'utf8'));
      if (unitId && doc.unitId !== unitId) continue;
      if (subView != null && Number(doc.subView ?? 1) !== Number(subView)) continue;
      if (/^[\w.-]+$/.test(doc.certKey || '')) {
        const state = readJson(path.join(path.dirname(e.rxPath), '..', `last_state_${doc.certKey}.json`));
        if (state?.verdict === 'PASS' && Date.parse(state.at) >= Math.floor(e.mtimeMs)) continue;
      }
      return e;
    } catch {
      continue;
    }
  }
  return null;
}

// Older runs saved the measurements in the solver output instead of the individual test records.
function refreshLegacyEvidence(dossier, rxPath) {
  if (dossier.evidenceVersion >= 2 || !dossier.clusters.some((c) => ['EX05', 'EX21', 'EX47'].includes(c.engine))) return dossier;
  const runDir = path.dirname(rxPath);
  try {
    const rows = fs.readFileSync(path.join(runDir, 'results.ndjson'), 'utf8').trim().split('\n').map((line) => JSON.parse(line));
    const tests = rows.filter((row) => row.kind === 'T');
    if (dossier.evidenceVersion === 1) {
      const byId = new Map(tests.map((test) => [test.id, test]));
      return {
        ...dossier,
        clusters: dossier.clusters.map((cluster) => ({
          ...cluster,
          measurement: formatClusterMeasurements(cluster.testIds.map((id) => byId.get(id)).filter(Boolean)) ?? cluster.measurement,
        })),
      };
    }
    const meta = readJson(path.join(runDir, 'ir_meta.json'));
    if (!Array.isArray(meta?.parts)) return dossier;
    const cgal = readJson(path.join(runDir, 'cgal_result.json'));
    const hertz = readJson(path.join(runDir, 'p12_mfg_cert/spectral_gts.json'));
    const f1Hz = tests.find((t) => t.id === 'T092')?.actual;
    const fHelmHz = tests.find((t) => t.id === 'T412')?.actual;
    for (const test of tests.filter((t) => t.status !== 'PASS')) {
      if (test.id === 'T062' || test.id === 'T068') {
        const key = test.id === 'T062' ? 'degen' : 'extAspect';
        const defects = (cgal?.parts || [])
          .filter((p) => p[key] > 0 && meta.parts[p.partIdx]?.id)
          .map((p) => ({ partId: meta.parts[p.partIdx].id, triangles: p[key] }))
          .sort((a, b) => b.triangles - a.triangles);
        test.parts = defects.map((part) => part.partId);
        test.detail = { triangleDefects: defects };
      }
      if (test.id === 'T423' && Number.isFinite(f1Hz) && Number.isFinite(fHelmHz)) {
        const structural = meta.parts.filter((p) => (p.flags & 2) !== 0);
        const area = (p) => (p.box[3] - p.box[0]) * (p.box[5] - p.box[2]);
        const modalPartId = [...(structural.length ? structural : meta.parts)].sort((a, b) => area(b) - area(a))[0]?.id;
        const separation = Math.abs(f1Hz - fHelmHz) / Math.max(1, fHelmHz) * 100;
        if (separation < 12) {
          test.parts = modalPartId ? [modalPartId] : [];
          test.actual = separation;
          test.op = '>=';
          test.limit = 12;
          test.detail = { f1Hz, fHelmHz, modalPartId };
        }
      }
      if (test.engine === 'EX47' && /^hertz_/.test(test.metric) && hertz) {
        const candidates = meta.parts.filter((p) => (p.flags & 6) !== 0 && p.mat?.sy > 20);
        const yieldPart = [...candidates].sort((a, b) => a.mat.sy - b.mat.sy).find((p) => p.mat.sy <= 220);
        const stiffnessPart = [...candidates].sort((a, b) => b.mat.E - a.mat.E)[0];
        const minYieldMpa = yieldPart?.mat.sy ?? 220;
        test.parts = [...new Set([yieldPart?.id, stiffnessPart?.id].filter(Boolean))];
        test.detail = { contact: {
          p0Mpa: hertz.hertzMaxMpa, safetyFactor: hertz.hertzSf, yieldCapMpa: minYieldMpa * 1.6,
          minYieldMpa, yieldSource: yieldPart?.id || 'model cap', yieldMaterial: yieldPart?.mat.preset,
          massG: meta.totalMassG, maxYoungGpa: stiffnessPart ? stiffnessPart.mat.E / 1000 : undefined,
          stiffnessPart: stiffnessPart?.id, stiffnessMaterial: stiffnessPart?.mat.preset,
        } };
      }
    }
    return compileExamPrescription(meta, tests, rows.filter((r) => r.kind === 'X'), {}, { runId: dossier.runId }).dossier;
  } catch {
    return dossier;
  }
}

/** Load a saved EXAM diagnosis or find the latest matching report. */
export function loadAndFormatDiagnosis({
  runId = null,
  unitId = null,
  subView = null,
  tier = 'all',
  engine = null,
  part = null,
  top = 10,
  offset = 0,
  compact = false,
  verbose = false,
  budgetTokens = 860,
  runsRoot = null,
  pagingArgs = [],
} = {}) {
  let targetPath = null;
  let resolvedRunId = runId;

  const explicitRun = runId && runId !== '--latest' && runId !== 'latest';
  if (explicitRun && (!/^[\w.-]+$/.test(runId) || runId === '.' || runId === '..')) {
    return { ok: false, lines: ['FLOW1|cmd=diagnose|status=INVALID_RUN_ID|hint=Use the run ID printed by EXAM.'] };
  }
  if (explicitRun) {
    for (const rootDir of getCandidateRunsRoots(runsRoot)) {
      const candidate = path.join(rootDir, runId, 'prescription.json');
      if (fs.existsSync(candidate)) {
        targetPath = candidate;
        break;
      }
    }
  }
  if (!targetPath && !explicitRun) {
    const latest = findLatestPrescriptionRun({ unitId, subView, runsRoot });
    if (latest) {
      targetPath = latest.rxPath;
      resolvedRunId = latest.runId;
    }
  }
  if (!targetPath) {
    return {
      ok: false,
      lines: [
        explicitRun
          ? `FLOW1|cmd=diagnose|status=NOT_FOUND|run=${runId}|hint=Use --latest to find the newest diagnostic report.`
          : 'FLOW1|cmd=diagnose|status=NOT_FOUND|hint=Run flow exec exam --unit=<U> --check first.',
      ],
    };
  }

  const report = readJson(targetPath);
  if (!report || !Array.isArray(report.clusters)) {
    return { ok: false, lines: [`FLOW1|cmd=diagnose|status=INVALID_REPORT|run=${resolvedRunId}|hint=Rerun EXAM to recreate the report.`] };
  }
  const dossier = refreshLegacyEvidence(report, targetPath);
  if ((unitId && unitId !== dossier.unitId) || (subView != null && subView !== Number(dossier.subView ?? 1))) {
    return { ok: false, lines: [`FLOW1|cmd=diagnose|status=TARGET_MISMATCH|run=${resolvedRunId}|unit=${dossier.unitId}|subview=${dossier.subView ?? 1}`] };
  }
  const rxLines = formatPrescriptionLines(dossier, {
    maxClusters: Number(top || (compact ? 15 : 10)),
    offset: Number(offset || 0),
    tier,
    engine,
    part,
    includeSnippets: verbose && !compact,
    compact: Boolean(compact),
    verbose: Boolean(verbose),
    budgetTokens: Number(budgetTokens || 0),
    pagingArgs,
  });
  return {
    ok: true,
    runId: resolvedRunId,
    rxPath: targetPath,
    dossier,
    lines: [
      `FLOW1|cmd=diagnose|status=OK|run=${dossier.runId}|u=${dossier.unitId}${dossier.subView != null ? `|subv=${dossier.subView}` : ''}|clusters=${dossier.summary.rootClusterCount}${compact ? '|mode=compact' : ''}`,
      ...rxLines,
    ],
  };
}

/**
 * Self-contained deterministic selftest proving 5-tier source tracing (literal + upward helper + template + Stage-2),
 * cascade collapse, RX_CODE_REF dedup, card-atomic cutoff, and quantitative EX01/EX02/EX34/EX47/EX48 prescriptions.
 */
export function runDiagnoseSelftest(repoRoot = ROOT) {
  const checks = [];
  const check = (name, fn) => {
    try {
      const detail = fn();
      checks.push({ name, ok: true, detail });
    } catch (err) {
      checks.push({ name, ok: false, detail: err?.message || String(err) });
    }
  };

  // 1. Real 5-tier source tracing on `original` (helper callsite `add('orig-e1-...')` + upward Geometry/mats scan!)
  check('1_helper_callsite_trace_original', () => {
    const idx = buildUnitSourceIndex('original', repoRoot);
    const res = resolvePartSourceFromIndex(idx, 'orig-e1-brain-g52j-body');
    if (res.tier !== 1 && res.tier !== 2) {
      throw new Error(`Expected Tier 1/2 exact trace for orig-e1-brain-g52j-body, got ${res.loc} (tier=${res.tier}, conf=${res.confidence})`);
    }
    if (!res.file.startsWith('src/assemblies/original/') || !res.fn.startsWith('buildRiimosE1')) {
      throw new Error(`Expected original builder function, got ${res.loc} (fn=${res.fn})`);
    }
    const snipText = (res.snippet || []).join('\n');
    if (!/makeBoxMesh|mats\./.test(snipText)) {
      throw new Error(`Upward Tier-2 snippet missed Geometry/mats above add(): ${snipText}`);
    }
    return `${res.loc} (${res.confidence}, fn=${res.fn}, upward_snip=${res.snippet.length}L)`;
  });

  // 2. Stage-2 composite (`camera_body`) traces back to Stage-1 assembly file with stage2BakeRequired=true
  check('2_stage2_upstream_attribution', () => {
    const idx = buildUnitSourceIndex('camera_body', repoRoot);
    let sampleId = null;
    for (const [k, v] of idx.exactIdProp.entries()) {
      if (v.file.startsWith('src/assemblies/')) { sampleId = k; break; }
    }
    if (!sampleId) {
      for (const [k, v] of idx.helperCallsite.entries()) {
        if (v.file.startsWith('src/assemblies/')) { sampleId = k; break; }
      }
    }
    if (!sampleId) throw new Error('No Stage-1 assembly part indexed for camera_body');
    const res = resolvePartSourceFromIndex(idx, sampleId);
    if (!res.stage2BakeRequired || !res.upstreamStage1Unit) {
      throw new Error(`Missing Stage-2 upstream attribution for ${sampleId} -> ${res.loc}`);
    }
    return `${sampleId} -> ${res.loc} (stage1=${res.upstreamStage1Unit}, bake=1)`;
  });

  // 3. Synthetic prescription compilation: EX02 cascade + global (engine,sev) collapse + RX_CODE_REF + card-atomic budget
  check('3_cascade_collapse_and_physics_rx', () => {
    const mockIr = {
      unitId: 'original',
      subView: 1,
      certKey: 'original',
      parts: [
        {
          id: 'orig-e1-chassis-frame-main',
          matKey: 'a6061_t6',
          mat: { key: 'a6061_t6', sy: 276, E: 68900, k: 167, eGalv: -0.90 },
          box: [-50, 0, -50, 50, 42, 50],
          explodeVec: [0, 0, 0],
          powerW: 0,
        },
        {
          id: 'orig-e1-power-busbar',
          matKey: 'copper_c1100',
          mat: { key: 'copper_c1100', sy: 220, E: 117000, k: 398, eGalv: -0.35 },
          box: [-10, 42.31, -10, 10, 44.31, 10],
          explodeVec: [0, 20, 0],
          powerW: 0.85,
        },
        {
          id: 'orig-e1-mount-bracket',
          matKey: 'pc_abs_fr',
          mat: { key: 'pc_abs_fr', sy: 65, E: 2400, k: 0.22, eGalv: null },
          box: [-5, 42, -5, 5, 46, 5],
          explodeVec: [0, 15, 0],
          powerW: 0,
        },
        {
          id: 'orig-e1-bolt-m2',
          matKey: 'sus304',
          mat: { key: 'sus304', sy: 215, E: 193000, k: 16.2, eGalv: -0.50 },
          box: [0, 40, 0, 2, 46, 2],
          explodeVec: [0, 10, 0],
          powerW: 0,
        },
      ],
    };
    const mockTests = [
      { id: 'T020', engine: 'EX02', pillar: 'P01', sev: 'CRIT', status: 'FAIL', metric: 'seat_gap_mm', actual: 0.31, op: '<=', limit: 0.08, parts: ['orig-e1-power-busbar', 'orig-e1-chassis-frame-main'], fix: 'SEAT' },
      { id: 'T150', engine: 'EX06', pillar: 'P02', sev: 'HIGH', status: 'FAIL', metric: 'mode1_hz', actual: 12, op: '>=', limit: 35, parts: ['orig-e1-power-busbar'], fix: 'STIFFEN' },
      { id: 'T612', engine: 'EX34', pillar: 'P06', sev: 'HIGH', status: 'FAIL', metric: 'galv_dv', actual: 0.55, op: '<=', limit: 0.25, parts: ['orig-e1-chassis-frame-main', 'orig-e1-power-busbar'], fix: 'ISOLATE' },
      { id: 'T1035', engine: 'EX47', pillar: 'P12', sev: 'HIGH', status: 'FAIL', metric: 'hertz_sf', actual: 0.756, op: '>=', limit: 1.5, detail: { contact: { p0Mpa: 465.75, safetyFactor: 0.756, yieldCapMpa: 352, minYieldMpa: 220, yieldSource: 'model cap', massG: 2618, maxYoungGpa: 210, stiffnessPart: 'test-flange-bolt' } } },
      { id: 'T1020', engine: 'EX48', pillar: 'P12', sev: 'CRIT', status: 'FAIL', metric: 'screw_pcb_pierce_mm', actual: 0.38, op: '<=', limit: 0, parts: ['orig-e1-bolt-m2', 'orig-e1-power-busbar'], fix: 'SHORTEN' },
      { id: 'T301', engine: 'EX16', pillar: 'P06', sev: 'HIGH', status: 'FAIL', metric: 'pdn_ir_drop', actual: 9, op: '<=', limit: 5, parts: [], fix: 'PDN' },
      { id: 'T302', engine: 'EX16', pillar: 'P06', sev: 'HIGH', status: 'FAIL', metric: 'pdn_ripple', actual: 8, op: '<=', limit: 3, parts: [], fix: 'PDN' },
    ];
    const { dossier } = compileExamPrescription(mockIr, mockTests, [], {}, { runId: 'RUN-SELFTEST', repoRoot });
    if (dossier.summary.tierATests !== 1 || dossier.summary.tierBTests !== 6) {
      throw new Error(`Expected tierA=1, tierB=6, got A=${dossier.summary.tierATests}, B=${dossier.summary.tierBTests}`);
    }
    const ex16Clusters = dossier.clusters.filter((c) => c.engine === 'EX16');
    if (ex16Clusters.length !== 1 || ex16Clusters[0].testIds.length !== 2) {
      throw new Error(`Expected global EX16 HIGH tests to collapse into 1 cluster, got ${ex16Clusters.length}`);
    }
    if (dossier.summary.cascadeDownstreamTests < 1) {
      throw new Error('Expected EX06 on EX02-floating part to be tagged as cascade downstream');
    }
    const ex34 = dossier.clusters.find((c) => c.engine === 'EX34');
    const ex47 = dossier.clusters.find((c) => c.engine === 'EX47');
    const hertzCard = formatPrescriptionLines(dossier, { engine: 'EX47', compact: true }).find((line) => line.startsWith('RX|'));
    if (!ex34?.mechanism.includes('0.55V') || !hertzCard?.includes('p0=465.75 MPa') || !hertzCard.includes('210 GPa') || ex47.fix.includes('polymer')) {
      throw new Error(`Expected measured Hertz evidence with no guessed material: ${hertzCard}`);
    }
    const lines = formatPrescriptionLines(dossier, { maxClusters: 6, budgetTokens: 550 });
    const rxCount = lines.filter((l) => l.startsWith('RX|')).length;
    const fixCount = lines.filter((l) => l.startsWith('RX_FIX|')).length;
    if (rxCount === 0 || rxCount >= dossier.clusters.length || rxCount !== fixCount) {
      throw new Error(`Card-atomic violation: ${rxCount} RX| vs ${fixCount} RX_FIX|`);
    }
    const allLines = formatPrescriptionLines(dossier, { maxClusters: 6, budgetTokens: 0 });
    if (!allLines.some((l) => l.startsWith('RX_STEP1|')) || !allLines.some((l) => l.startsWith('RX_CODE|')) || !allLines.some((l) => l.startsWith('RX_CODE_REF|'))) {
      throw new Error('Missing RX_STEP1, RX_CODE, or RX_CODE_REF dedup lines in TLX1_RX output');
    }
    return `clusters=${dossier.clusters.length}, ex16_collapsed=2->1, atomic=${rxCount}/${fixCount}, dedup_ref=1`;
  });

  check('4_measurements_survive_compact_output', () => {
    const tests = [
      { id: 'T062', engine: 'EX05', status: 'FAIL', metric: 'degen_tris', op: '==', actual: 6, limit: 0,
        parts: ['plate-a', 'plate-b'], detail: { triangleDefects: [{ partId: 'plate-a', triangles: 4 }, { partId: 'plate-b', triangles: 2 }] } },
      { id: 'T068', engine: 'EX05', status: 'FAIL', metric: 'aspect_tris', op: '==', actual: 8, limit: 0,
        parts: ['plate-a', 'plate-b'], detail: { triangleDefects: [{ partId: 'plate-a', triangles: 8 }] } },
      { id: 'T423', engine: 'EX21', status: 'WARN', metric: 'acoustic_separation_pct', op: '>=', actual: 5.12, limit: 12,
        parts: ['chassis-base'], detail: { f1Hz: 1454.9, fHelmHz: 1384.1, modalPartId: 'chassis-base' } },
    ];
    const { dossier } = compileExamPrescription({ unitId: 'sample', parts: [] }, tests, [], {}, { repoRoot, runId: 'card-test' });
    const lines = formatPrescriptionLines(dossier, { compact: true }).join('\n');
    if (!lines.includes('T062: 6 degenerate triangles') || !lines.includes('plate-a (4), plate-b (2)')
      || !lines.includes('T068: 8 extreme-aspect triangles') || !lines.includes('plate-a (8)')
      || !lines.includes('f1=1454.9 Hz, fHelm=1384.1 Hz, separation=5.12%')
      || !lines.includes('required ≥12%') || !lines.includes('modal target=chassis-base')) {
      throw new Error(`Measurements missing from compact cards: ${lines}`);
    }
    return 'EX05 per-part counts and EX21 measured frequencies, limit and target remain on their compact cards';
  });

  check('5_insufficient_budget_and_paging', () => {
    const tests = [['front panel', 'T062'], ['rear panel', 'T068']].map(([partId, id]) => ({
      id, engine: 'EX05', status: 'FAIL', metric: 'triangle_defects', op: '==', actual: 1, limit: 0,
      parts: [partId], detail: { triangleDefects: [{ partId, triangles: 1 }] },
    }));
    const { dossier } = compileExamPrescription({ unitId: 'sample', parts: [] }, tests, [], {}, { repoRoot, runId: 'page-test' });
    const small = formatPrescriptionLines(dossier, { budgetTokens: 1 });
    if (small.length !== 1 || !small[0].startsWith('RX_BUDGET|')) throw new Error(`Expected a budget hint: ${small}`);
    const page = formatPrescriptionLines(dossier, {
      part: ' panel', maxClusters: 1, pagingArgs: ['--budget=500', '--ws=/tmp/flow_ws/sample space'],
    });
    const more = page.find((line) => line.startsWith('RX_MORE|'));
    if (!more?.includes("'--part= panel' --budget=500 '--ws=/tmp/flow_ws/sample space' --offset=1 --top=1")) {
      throw new Error(`Paging lost the filter or workspace: ${more}`);
    }
    return 'Low budgets preserve card boundaries and paging retains workspace and filters';
  });

  const passed = checks.filter((c) => c.ok).length;
  return {
    ok: passed === checks.length,
    passed,
    total: checks.length,
    checks,
  };
}
