/**
 * FLOW OS 1.1 — Built-In State-Aware AI Decision & Operations Advisory Center (`FLOW HELP`)
 *
 * Strictly < 150ms latency, <= 280 tokens output, ZERO Three.js imports, ZERO slow spawns.
 * Subcommands:
 *   - `flow help` / `flow help next`       : Live repo/VM/permit/exam state machine -> exact next 1-3 commands
 *   - `flow help error <CODE|RULE|EX|X>`   : Instant surgical decoder for EXIT 0..6, SEC-01..13, EX01..48, X01..28
 *   - `flow help permit [<csv>|--from-diff]`: Zero-quarantine minimum Edit Permit pre-calculator (shares SEC-10 globs)
 *   - `flow help intent "<goal>"`          : Deterministic workflow router (JA + EN) -> exact playbook & commands
 *   - `flow help priority [--top=5]`       : Stage-1 -> Stage-2 DAG certification ROI ranker from UNIT_HEALTH.tsv
 *   - `flow help cli`                      : Compact 1-line-per-command CLI reference
 *   - `flow help selftest`                 : Proves all advisors, <150ms speed & <=280 tok budget
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  EXIT_OK,
  FLOW_OS_VERSION,
  getGitMeta,
} from './kernel_config.mjs';
import { isAgentQuarantined } from './security_fortress.mjs';
import { readPermit, recommendPermitForPaths } from './permit_manager.mjs';
import { auditTwoBooksFast } from './doc_compiler.mjs';
import { estimateTokens, quoteShellArg } from './wire_protocol.mjs';
import { ENGINES, CROSS_SOLVER_LOCKS } from '../exam/test_registry.mjs';
import { MATERIAL_PRESETS, resolveMaterialPhysics } from '../exam/shared/material_physics_db.mjs';
import { resolveUnitExamConfig } from '../exam/ir_compiler.mjs';
import { assertAllSolversReady } from '../exam/engines/solver_exec.mjs';
import { findLatestPrescriptionRun } from '../exam/exam_prescription.mjs';
import { selectUnitView } from '../exam/exam_targets.mjs';
import { STAGE2_COMPOSITES, STAGE2_FEEDERS, unitToDataRel } from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';

const FLOW_CLI = 'node scripts/flow_os/flow.mjs';

const ERROR_KB = Object.freeze({
  EXIT0: { cause: 'PASS / OK', fix: 'All checks passed; receipts/V1.1証明 valid when uncached.' },
  EXIT1: { cause: 'Runtime/syntax/bad CLI invocation error', fix: `Check stderr, run \`npx tsc --noEmit\`, or \`${FLOW_CLI} help cli\`.` },
  EXIT2: { cause: 'EXAM FAIL, gate block, or @FLOW_AUTO doc drift', fix: `On doc drift run \`${FLOW_CLI} doc sync\`; on EXAM FAIL run \`${FLOW_CLI} diagnose --latest\`.` },
  EXIT3: { cause: 'EXAM WARN (blocks V1.1証明!) or orphan bg vault', fix: `On orphan vault run \`${FLOW_CLI} exec bg recover --mode=three-way\`; on EXAM WARN run \`${FLOW_CLI} diagnose --latest\`.` },
  EXIT4: { cause: 'Cross-solver conservation lock X01..X28 tripped (physics mismatch)', fix: `Run \`${FLOW_CLI} diagnose --latest --tier=B\` and fix upstream EX01/EX02 geometry or material density.` },
  EXIT5: { cause: 'EXAM solver or browser prerequisite unavailable.', fix: `Run ${FLOW_CLI} status to check solvers and Chrome. Provision missing solvers with ${FLOW_CLI} exec exam setup.` },
  EXIT6: { cause: 'SEC-01..SEC-13 block, permit breach, bypass flag, or quarantine', fix: `Clean disallowed edits, run \`${FLOW_CLI} security recover\`, then \`${FLOW_CLI} help permit --from-diff\`.` },
  AGENT_QUARANTINED: { cause: 'Agent tripped SEC-10 permit/scope breach', fix: `Clean unintended edits, then run \`${FLOW_CLI} security recover [--allow-dirty]\` and re-issue permit.` },
  WORKER_PROTECTED_PATH: { cause: 'Worker permit cannot edit 11 protected globs (core/engine/ui/main/registry/catalog/docs/exam/flow_os)', fix: `Run \`${FLOW_CLI} permit issue --role=integrator --elevate-integrator --reason="<6+ chars>"\`.` },
  SELF_ELEVATION_BLOCKED: { cause: 'Integrator role requires explicit elevation flag + >=6 char reason', fix: 'Pass `--role=integrator --elevate-integrator --reason="<6+ chars>"`.' },
  PERMIT_ON_MAIN_FORBIDDEN: { cause: 'Zero dirty edits allowed on main/master (Iron Law I02)', fix: 'Run `git checkout -b feat/<slug>` first, then issue Edit Permit.' },
  DOC_DRIFT: { cause: 'Live code/JSON/policy changed without updating @FLOW_AUTO blocks', fix: `Run \`${FLOW_CLI} doc sync && ${FLOW_CLI} doc audit --strict\`.` },
  WORKER_EXAM_TAMPER: { cause: 'Worker role attempted audit/edit touching scripts/exam/**', fix: 'Pass `--policy=integrator` with an active integrator Edit Permit.' },
  EX01: { cause: 'Solid mesh interference > 0.001mm', fix: `Run \`${FLOW_CLI} heal --unit=<U> --apply [--bake]\` (0-tok) or inspect via \`flow diagnose\`.` },
  EX02: { cause: 'Unseated/floating gap > 0.08mm (causes 200+ downstream cascades!)', fix: `Fix EX02 FIRST via \`${FLOW_CLI} heal --unit=<U> --apply [--bake]\`.` },
  EX34: { cause: 'Galvanic corrosion pair |dV| > 0.25V between touching metals', fix: 'Match anodic index (|dV|<=0.25V) or insert >=0.15mm polymer/ceramic spacer.' },
  EX47: { cause: 'Hertz pressure, fatigue wear or dimensional check failed.', fix: 'Run flow diagnose --latest --engine=EX47. Read p0, the yield term, mass and stiffness before changing materials.' },
  EX48: { cause: 'Fastener-to-PCB AABB pierce OR disconnected igraph unibody island', fix: 'Shorten/offset fastener outside PCB AABB, or seat disconnected part within <=0.08mm.' },
});

function getDirtyPaths(repoRoot) {
  const r = spawnSync('git', ['status', '--porcelain'], { cwd: repoRoot, encoding: 'utf8', timeout: 3000 });
  if (r.status !== 0) return [];
  return String(r.stdout || '')
    .split('\n')
    .filter((l) => l.trim().length >= 3)
    .map((l) => l.slice(3).trim().split(' -> ').pop())
    .filter(Boolean);
}

function readUnitHealthRows(repoRoot) {
  const abs = path.join(repoRoot, 'catalog/UNIT_HEALTH.tsv');
  if (!fs.existsSync(abs)) return [];
  const lines = fs.readFileSync(abs, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  const cols = (lines[0] || '').split('\t');
  return lines.slice(1).map((line) => {
    const row = Object.fromEntries(line.split('\t').map((v, i) => [cols[i], v]));
    const certAbs = path.join(repoRoot, 'verification/certificates', `${row.unit}.v1_1.cert.json`);
    let certified = false;
    if (fs.existsSync(certAbs)) {
      try { certified = JSON.parse(fs.readFileSync(certAbs, 'utf8')).status === 'CERTIFIED'; } catch {}
    }
    const clash = Number(row.sp_clash || 0);
    const gap08 = Number(row.ex02_gap08 || 0);
    const smt = Number(row.sp_smt || 0);
    const exp = Number(row.sp_explode || 0);
    return {
      unit: row.unit,
      exam: row.exam === 'YES',
      stage: STAGE2_COMPOSITES.has(row.unit) ? 2 : 1,
      feederForStage2: STAGE2_FEEDERS.has(row.unit),
      certified,
      clash,
      gap08,
      smt,
      exp,
      totalDefects: clash + gap08 + smt + exp,
    };
  }).filter((r) => r.exam);
}

function adviseNext(ctx, agent) {
  const t0 = performance.now();
  const git = getGitMeta(ctx.repoRoot);
  const dirty = getDirtyPaths(ctx.repoRoot);
  const quarantined = isAgentQuarantined(ctx.stateDir, agent.agentId);
  const permit = readPermit(ctx.stateDir, agent.agentId);
  const permitActive = Boolean(permit && !permit.corrupted && Date.parse(permit.expiresAt) > Date.now());
  const ttlMin = permitActive ? Math.max(0, Math.round((Date.parse(permit.expiresAt) - Date.now()) / 60000)) : 0;
  const { ready: solvers } = assertAllSolversReady(ctx.repoRoot);
  const books = auditTwoBooksFast(ctx);
  const latestRx = findLatestPrescriptionRun({ runsRoot: agent.envOverlay?.FLOW_TLX_RUNS_DIR });
  let rxSummary = null;
  if (latestRx) {
    try {
      const d = JSON.parse(fs.readFileSync(latestRx.rxPath, 'utf8'));
      if (d?.summary?.rawBadCount > 0) rxSummary = d;
    } catch {}
  }

  const actions = [];
  if (quarantined) {
    actions.push(`1. [SEC-10 QUARANTINED] Clean unintended edits, then run: ${FLOW_CLI} security recover --allow-dirty`);
  }
  if (git.branch === 'main' || git.branch === 'master') {
    actions.push('1. [ON MAIN] Branch before any edit: git checkout -b feat/<short-slug>');
  } else if (!permitActive) {
    const rec = dirty.length > 0 ? recommendPermitForPaths(ctx, dirty) : { cmd: `${FLOW_CLI} permit issue --unit=<U>` };
    actions.push(`1. [NO PERMIT] Issue minimum permit: ${rec.cmd}`);
  } else if (dirty.length > 0) {
    const rec = recommendPermitForPaths(ctx, dirty);
    if (rec.role === 'integrator' && permit.role !== 'integrator') {
      actions.push(`1. [SCOPE MISMATCH] Dirty files include protected paths (${rec.protectedHits.slice(0, 2).join(',')}). Elevate: ${rec.cmd}`);
    }
  }
  if (!books.ok) {
    actions.push(`*. [DOC DRIFT] Sync SSOT manuals: ${FLOW_CLI} doc sync && ${FLOW_CLI} doc audit --strict`);
  }
  if (solvers < 48) {
    actions.push(`*. [SOLVERS=${solvers}/48] Install 48 EXAM solvers before certification: ${FLOW_CLI} exec exam setup`);
  }
  if (rxSummary) {
    const s = rxSummary.summary;
    const step = s.step1Cmd ? `${s.step1Cmd} -> ` : '';
    const runsRoot = path.dirname(path.dirname(path.resolve(latestRx.rxPath)));
    const workspace = path.dirname(runsRoot);
    const wsFlag = runsRoot === path.resolve(agent.envOverlay?.FLOW_TLX_RUNS_DIR ?? '/tmp/tlx_runs')
      && path.dirname(workspace) !== '/tmp/flow_ws' && runsRoot !== '/tmp/tlx_runs'
      ? ` ${quoteShellArg(`--ws=${workspace}`)}` : '';
    actions.push(`*. [LAST EXAM ${rxSummary.runId} (${rxSummary.unitId})] ${s.rootClusterCount} root clusters (${s.tierATests} Tier-A, ${s.tierBTests} Tier-B): ${step}${FLOW_CLI} diagnose ${quoteShellArg(rxSummary.runId)}${wsFlag}`);
  }
  if (actions.length === 0) {
    const rows = readUnitHealthRows(ctx.repoRoot).filter((r) => !r.certified && r.stage === 1).sort((a, b) => a.totalDefects - b.totalDefects);
    const topU = rows[0];
    if (dirty.length > 0) {
      actions.push(`1. [DIRTY=${dirty.length}] Verify build: ${FLOW_CLI} verify --parallel --suite=build`);
      actions.push(`2. [FINISH] Uncached gate & PR: ${FLOW_CLI} finish --policy=${permit?.role || 'worker'} --pr`);
    } else if (topU) {
      actions.push(`1. [HIGHEST ROI CERT] ${topU.unit} (defects=${topU.totalDefects}, bake=${topU.feederForStage2 ? 1 : 0}): ${FLOW_CLI} heal --unit=${topU.unit} --apply${topU.feederForStage2 ? ' --bake' : ''}`);
      actions.push(`2. [NEW PHASE/EXHIBIT] Inspect live phase before creating: ${FLOW_CLI} forge inspect --phase=original|mirai_2028|sensor_fab|standalone`);
    } else {
      actions.push(`1. [READY] Use \`${FLOW_CLI} forge inspect --phase=<P>\` to add new content or \`${FLOW_CLI} help priority\` for certification targets.`);
    }
  }

  const ms = Math.round(performance.now() - t0);
  return [
    `FLOW1|cmd=help:next|br=${git.branch}|dirty=${dirty.length}|perm=${permitActive ? `${permit.role}(${ttlMin}m)` : 'NONE'}|quar=${quarantined ? 1 : 0}|solvers=${solvers}/48|books=${books.ok ? 'PASS' : 'DRIFT'}|ms=${ms}`,
    ...actions.slice(0, 4).map((a) => `ADVICE|${a}`),
  ];
}

function adviseError(codeRaw) {
  const key = String(codeRaw || '').trim().toUpperCase().replace(/^EXIT[-_\s]?/, 'EXIT');
  const cleanKey = String(codeRaw || '').trim().toUpperCase();
  if (ERROR_KB[key]) {
    return [
      `FLOW1|cmd=help:error|query=${key}|status=FOUND`,
      `CAUSE|${ERROR_KB[key].cause}`,
      `FIX|${ERROR_KB[key].fix}`,
    ];
  }
  if (ERROR_KB[cleanKey]) {
    return [
      `FLOW1|cmd=help:error|query=${cleanKey}|status=FOUND`,
      `CAUSE|${ERROR_KB[cleanKey].cause}`,
      `FIX|${ERROR_KB[cleanKey].fix}`,
    ];
  }
  const eng = ENGINES.find((e) => e.id.toUpperCase() === cleanKey);
  if (eng) {
    return [
      `FLOW1|cmd=help:error|query=${eng.id}|status=FOUND|pillar=${eng.pillar}`,
      `CAUSE|${eng.name} (solvers=${(eng.solvers || []).join('+')})`,
      `FIX|Run \`${FLOW_CLI} diagnose --latest --engine=${eng.id}\` for exact failing part file:line + code prescription.`,
    ];
  }
  const lk = CROSS_SOLVER_LOCKS.find((x) => x.id.toUpperCase() === cleanKey);
  if (lk) {
    return [
      `FLOW1|cmd=help:error|query=${lk.id}|status=FOUND|max_rel_err=${lk.maxRelErrPct}%`,
      `CAUSE|Cross-solver conservation lock: ${lk.name}`,
      `FIX|Run \`${FLOW_CLI} diagnose --latest --tier=B\` and fix geometry/material discrepancy between solvers.`,
    ];
  }
  return [
    `FLOW1|cmd=help:error|query=${codeRaw || '-'}|status=UNKNOWN`,
    'HINT|Supported: EXIT0..EXIT6, AGENT_QUARANTINED, WORKER_PROTECTED_PATH, PERMIT_ON_MAIN_FORBIDDEN, DOC_DRIFT, EX01..EX48, X01..X28',
  ];
}

function advisePermit(ctx, arg, flags) {
  const paths = flags['from-diff']
    ? getDirtyPaths(ctx.repoRoot)
    : String(arg || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (paths.length === 0) {
    return [
      'FLOW1|cmd=help:permit|status=EMPTY|hint=Pass comma-separated paths or `--from-diff`',
      `EX|${FLOW_CLI} help permit src/engine/CadViewport.ts,src/data/original.json`,
    ];
  }
  const rec = recommendPermitForPaths(ctx, paths);
  return [
    `FLOW1|cmd=help:permit|files=${paths.length}|role=${rec.role}|unit=${rec.unit || '*'}`,
    ...(rec.protectedHits.length > 0 ? [`PROTECTED|${rec.protectedHits.slice(0, 6).join(',')}`] : []),
    `CMD|${rec.cmd}`,
  ];
}

function adviseIntent(queryRaw) {
  const q = String(queryRaw || '').toLowerCase();
  if (/original|展示|exhibit|hotaru|riimos|subview/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=ADD_ORIGINAL_EXHIBIT',
      `STEP1|Inspect live original phase: ${FLOW_CLI} forge inspect --phase=original`,
      `STEP2|Issue integrator permit: ${FLOW_CLI} permit issue --role=integrator --elevate-integrator --reason="Add original exhibit"`,
      `STEP3|Auto-scaffold 3D CAD space + UI + JSON + schematics: ${FLOW_CLI} forge create --phase=original --slug=<slug> --title="<Title>"`,
      `STEP4|Edit ONLY returned @FLOW_SLOTs, then certify independently: ${FLOW_CLI} ship --unit=original --subview=<N> --policy=integrator --full-exam`,
    ];
  }
  if (/mirai|fh2028|fh\d|未来/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=ADD_MIRAI_2028_VOLUME',
      `STEP1|Inspect live MIRAI 2028 volumes: ${FLOW_CLI} forge inspect --phase=mirai_2028`,
      `STEP2|Issue integrator permit & forge: ${FLOW_CLI} forge create --phase=mirai_2028 --slug=<slug> --title="<Title>"`,
      `STEP3|Edit @FLOW_SLOT 3D/report, run \`npm run mirai:content && npm run catalog -- --sync-registry\`, then \`${FLOW_CLI} finish --policy=integrator --pr\``,
    ];
  }
  if (/fab|製造|semiconductor|wafer|工程/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=ADD_SENSOR_FAB_VOLUME',
      `STEP1|Inspect live Sensor Fab volumes: ${FLOW_CLI} forge inspect --phase=sensor_fab`,
      `STEP2|Issue integrator permit & forge: ${FLOW_CLI} forge create --phase=sensor_fab --slug=<slug> --title="<Title>"`,
      'STEP3|Edit @FLOW_SLOT 3D/overlay/schematics, then verify with `npm run validate && npm run build`',
    ];
  }
  if (/standalone|新規|new mode|独立|フェーズ/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=ADD_STANDALONE_MODE',
      `STEP1|Inspect live modes: ${FLOW_CLI} forge inspect --phase=standalone`,
      `STEP2|Issue integrator permit & forge: ${FLOW_CLI} forge create --phase=standalone --slug=<slug> --title="<Title>"`,
      `STEP3|Edit returned @FLOW_SLOTs, then run \`${FLOW_CLI} ship --unit=<slug> --policy=integrator --full-exam\``,
    ];
  }
  if (/camera_body|integrated|stage\s*2|bake|伝播/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=STAGE2_COMPOSITE_PROPAGATION',
      'RULE|Stage-1 .pose.tsv (Layer G) DOES NOT propagate to camera_body/integrated!',
      `FIX|For the 8 feeders (lens,mount,body,evf,shutter,sensor,mainboard,lcd), ALWAYS run \`${FLOW_CLI} heal --unit=<U> --bake --apply\` or edit Layer M TS.`,
    ];
  }
  if (/exam|fail|不合格|warn|fix|治|診断|cert|証明|21/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=EXAM_DIAGNOSE_AND_CERTIFY',
      `STEP1|Check ROI order: ${FLOW_CLI} help priority --top=5 (ensure solvers=48/48 via \`${FLOW_CLI} exec exam setup\`)`,
      `STEP2|Fix Tier-A EX01/EX02 first (0-tok): ${FLOW_CLI} heal --unit=<U> --apply [--bake]`,
      `STEP3|Iterate locally: ${FLOW_CLI} exec exam --unit=<U> --check`,
      `STEP4|Query detailed file:line + exact code fixes anytime: ${FLOW_CLI} diagnose --latest --unit=<U>`,
      `STEP5|When checks pass: ${FLOW_CLI} ship --unit=<U> --policy=integrator`,
    ];
  }
  if (/quarantine|exit\s*6|permit|許可|sec-10/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=PERMIT_AND_QUARANTINE',
      `STEP1|Pre-check exact permit before edits: ${FLOW_CLI} help permit --from-diff`,
      `STEP2|Recover quarantine: ${FLOW_CLI} security recover --allow-dirty && re-issue permit`,
    ];
  }
  if (/doc|readme|agents|drift|説明書|同期/.test(q)) {
    return [
      'FLOW1|cmd=help:intent|match=SSOT_DOC_SYNC',
      `STEP1|Auto-sync all 14 live @FLOW_AUTO blocks: ${FLOW_CLI} doc sync`,
      `STEP2|Verify 0 drift & 55k cap: ${FLOW_CLI} doc audit --strict`,
    ];
  }
  return [
    `FLOW1|cmd=help:intent|match=GENERAL|query=${String(queryRaw || '').slice(0, 40)}`,
    `ROUTES|Run \`${FLOW_CLI} help next\` | \`help priority\` | \`help permit --from-diff\` | \`help error <EX/EXIT/SEC>\` | \`forge inspect --phase=<P>\``,
  ];
}

function advisePriority(ctx, top = 5) {
  const rows = readUnitHealthRows(ctx.repoRoot);
  const s1Uncert = rows.filter((r) => r.stage === 1 && !r.certified).sort((a, b) => a.totalDefects - b.totalDefects || a.unit.localeCompare(b.unit));
  const s2Uncert = rows.filter((r) => r.stage === 2 && !r.certified).sort((a, b) => a.totalDefects - b.totalDefects);
  const certCount = rows.filter((r) => r.certified).length;
  const lines = [
    `FLOW1|cmd=help:priority|certified=${certCount}/${rows.length}|s1_todo=${s1Uncert.length}|s2_todo=${s2Uncert.length}`,
  ];
  for (const r of s1Uncert.slice(0, top)) {
    const bake = r.feederForStage2 ? 'BAKE_FOR_S2' : 'INDEP';
    const dParts = [];
    if (r.clash > 0) dParts.push(`clash:${r.clash}`);
    if (r.gap08 > 0) dParts.push(`gap:${r.gap08}`);
    if (r.smt > 0) dParts.push(`smt:${r.smt}`);
    if (r.exp > 0) dParts.push(`exp:${r.exp}`);
    const dDetail = dParts.length > 0 ? `(${dParts.join(',')})` : '(clean)';
    lines.push(`PRIO|s1|u=${r.unit}|def=${r.totalDefects}${dDetail}|${bake}|cmd=${FLOW_CLI} heal --unit=${r.unit} --apply${r.feederForStage2 ? ' --bake' : ''}`);
  }
  if (s2Uncert.length > 0) {
    lines.push(`STAGE2_WAIT|${s2Uncert.map((r) => `${r.unit}:${r.totalDefects}`).join(', ')} (certify after Stage-1 feeders with --bake)`);
  }
  return lines;
}

function adviseMat(queryRaw) {
  const t0 = performance.now();
  const q = String(queryRaw || '').trim().replace(/^mats\./i, '');
  const allKeys = Object.keys(MATERIAL_PRESETS);
  if (!q || q.toLowerCase() === 'all' || q.toLowerCase() === 'list') {
    const compact = allKeys.map((k) => {
      const m = MATERIAL_PRESETS[k];
      const eg = m.eGalv == null ? 'ins' : `${Number(m.eGalv).toFixed(2)}V`;
      return `${k}(sy=${m.sy},e=${eg},${m.mfgClass})`;
    });
    const rows = [];
    for (let i = 0; i < compact.length; i += 4) {
      rows.push(`MATS|${compact.slice(i, i + 4).join(' ; ')}`);
    }
    const ms = Math.round(performance.now() - t0);
    return [
      `FLOW1|cmd=help:mat|mode=all|presets=${allKeys.length}|ms=${ms}`,
      ...rows,
    ];
  }

  const lower = q.toLowerCase();
  let presetKey = allKeys.find((k) => k.toLowerCase() === lower) || null;
  let mat = presetKey ? { key: presetKey, preset: presetKey, ...MATERIAL_PRESETS[presetKey] } : null;
  let source = 'PRESET_EXACT';

  if (!mat) {
    const partial = allKeys.find((k) => k.toLowerCase().includes(lower));
    if (partial) {
      presetKey = partial;
      mat = { key: partial, preset: partial, ...MATERIAL_PRESETS[partial] };
      source = 'PRESET_MATCH';
    } else {
      mat = resolveMaterialPhysics(q, q, '');
      presetKey = mat.preset;
      source = 'CATALOG_OR_REGEX';
    }
  }

  const eGpa = Number((mat.E / 1000).toFixed(1));
  const eg = mat.eGalv == null ? 'insul' : `${Number(mat.eGalv).toFixed(2)}V`;
  const ms = Math.round(performance.now() - t0);
  return [
    `FLOW1|cmd=help:mat|q=${q}|preset=${presetKey}|src=${source}|name=${mat.name}|ms=${ms}`,
    `PHYS|rho=${mat.rho}g/cm3|E=${eGpa}GPa|sy=${mat.sy}MPa|su=${mat.su}MPa|k=${mat.k}W/mK|cte=${mat.cte}ppm/K|eGalv=${eg}|tMax=${mat.tMaxC}C|mfg=${mat.mfgClass}`,
    ...(q === 'mountSpringSteel' ? ['NOTE|mountSpringSteel is a legacy render key. EXAM uses CuBe C17200 (−0.35 V).'] : []),
  ];
}

function adviseRules(rawTopic) {
  const t0 = performance.now();
  const q = String(rawTopic || 'all').trim().toLowerCase();
  const ms = () => Math.round(performance.now() - t0);

  if (q === 'flags' || q === 'regex' || q === 'part_flags') {
    return [
      `FLOW1|cmd=help:rules|topic=flags|src=ir_compiler.mjs|ms=${ms()}`,
      'RULE|haystack=lowercase(id+title+subtitle+category+role)',
      'FLAG|GROUNDED(0x1)|box[1]<=minY+1.2 OR (/rubber-feet|foot|feet|base-pad|tripod-socket|bottom-weight|leveling/ & <=minY+2.5)',
      'FLAG|CHASSIS(0x2)|/chassis|frame|housing|shell|bezel|cover|plate|base|plinth|bulkhead|barrel|mount|cradle|endcap|beam|backplate|dock|socket|bracket|carrier/',
      'FLAG|FASTENER(0x4)|/screw|bolt|washer|nut|pin|dowel|rivet|clip|spring|clamp|fastener|collar|dovetail|retainer|shim|snap/',
      'FLAG|PCB(0x8)|/pcb|board|mainboard|mcpcb|substrate|fpc|flex/ AND NOT /shield|can/',
      'FLAG|HEAT_SOURCE(0x10)|/led-array|led|bionz|isp|npu|mcu|cortex|pmic|charger|amp|dac|driver|sensor-die|cmos|laser|heater|motor|servo/',
      'FLAG|ELASTOMER(0x20)|/gasket|seal|oring|o-ring|rubber|boot|damper|foam|elastomer|tim|thermal-pad|foot|feet|eyecup|grip/',
      'FLAG|OPTICAL(0x40)|/lens|glass|quartz|sapphire|prism|lgp|diffuser|window|filter|olpf|mirror|bef|polarizer|optical|ed-|xa-|led-array/',
      'FLAG|CONDUCTOR(0x80)|/busbar|harness|wire|cable|coax|pogo|contact|terminal|trace|copper|fpc|antenna|wifi|ble|nfc|usbc|usb-c|hdmi|connector|canfd|fuse|inductor|supercap|battery|lifepo4|cell/',
      'FLAG|MOVABLE(0x100)|/shutter-blade|dial|ring|hinge|tilt|lever|button|switch|toggle|leg|joint|servo|rotor|gear|focus-group|ibis-stage|actuator/',
      'FLAG|SMT(0x200)|/ic|mcu|pmic|canfd|dac|amp|sensor|tof|lux|tcxo|rtc|eeprom|flash|esd|tvs|shunt|fuse|mlcc|inductor|resistor|capacitor|diode|mosfet|regulator|ferrite|transceiver/ (!PCB/!CHASSIS)',
    ];
  }

  if (q === 'power' || q === 'watt' || q === 'bus' || q === 'thermal') {
    return [
      `FLOW1|cmd=help:rules|topic=power|src=ir_compiler.mjs|ms=${ms()}`,
      'POWER|general(HEAT_SOURCE)|bionz|isp|npu|soc=3.2W, sensor-die|cmos=1.4W, servo|motor|actuator=1.2W, pmic|charger|power=0.9W, oled|lcd|backlight=0.7W, led=0.5W, other=0.15W',
      'POWER|welcome(HEAT_SOURCE)|led-array=1.55W, pmic|pd-controller|charger=0.85W, cortex-m7|mcu=0.65W, pwm-driver|led-driver=0.25W, amp|dac=0.20W, other=0.12W',
      'BUS_V|Defaults: welcome 12 V, original sv1 18.5 V, drybox 24 V, other active units 7.2 V.',
      'CONFIG|In src/data/<unit>.json: "examConfig":{"domainProfile":"mechatronics","busVoltageV":18.5}',
      'CONFIG|Per exhibit: "examConfigBySubView":{"2":{"busVoltageV":18.5,"maxTjC":125}}. Scoped fields override unit defaults.',
      'NEXT|flow help rules config --unit=original --subview=2',
      'CFD_TRAP|Avoid accidental HEAT_SOURCE keywords on passive parts; seat TIM gap<=0.04mm; check tMaxC (60C batt, 85C PMMA, 125C IC/Mg)',
    ];
  }
  if (q === 'geometry' || q === 'cad') {
    return [
      'RULE|makeRoundedPlateY uses an outward 0.25 mm bevel by default. Its bounds include the bevel. Pass bevelMm=0 as the last argument for a square edge flush with the nominal bounds.',
      'RULE|EX05 reports the affected parts and triangle counts. Review bevels and joins where the named builders generate very narrow faces.',
      'RULE|Use flow help mat <catalog key> to see the physical preset that EXAM resolves for a render material.',
    ];
  }

  if (q === 'galvanic' || q === 'ex34' || q === 'ex47' || q === 'ex48' || q === 'traps') {
    return [
      `FLOW1|cmd=help:rules|topic=galvanic_and_traps|src=EX34,EX47,EX48|ms=${ms()}`,
      'EX34|deltaE=|eGalvA-eGalvB|; insul=0 risk; >0.50V=FAIL; Mg-Cu=FAIL; >0.25V count<=20 (T460 WARN). Fix: polymer/elastomer/PTFE spacer.',
      'EX47|The yield term uses min(220 MPa, eligible chassis/fastener yield values >20 MPa) × 1.6. Pressure also depends on mass and stiffness.',
      'EX48|screw_pierce fails if ANY FASTENER AABB overlaps ANY PCB AABB >0.1mm in X&Z while Y overlaps [pcb.minY-0.05, pcb.maxY+0.05]; igraph 1-comp<=0.12mm.',
      'EX06|CalculiX modal models largest XZ CHASSIS part: f1>=80Hz, f2>=120Hz; require >=1 ELASTOMER part (hasCompliant=true).',
      'EX21|Acoustic separation |fHelm - f1| / fHelm >= 0.12 (T423 WARN).',
    ];
  }

  if (q === 'thresholds' || q === 'limits' || q === 'warn' || q === 'fail') {
    return [
      `FLOW1|cmd=help:rules|topic=thresholds|src=EX01..EX48|ms=${ms()}`,
      'P01|EX01 clash=0(<=0.001mm) smt=0(<=0.25mm); EX02 1-comp gap<=0.08mm; foot<=0.10mm(WARN<=0.05mm T127); tip>=15deg(WARN>=26.6 T139); cog_h<=0.55(T145); SMT inside XZ+-1.5mm',
      'P02_03|SF>=1.5; modal f1>=80Hz f2>=120Hz (WARN); hasCompliant>=1 ELASTOMER; PCB bow<=0.05mm; drop<100G; Miner<0.25; Coffin-Manson>=3000cyc',
      'P04_05|16-step CCD=0; fastener/seal>=2 contacts(<=0.08mm); wall cnc>=0.50/cast>=0.80/glass>=0.30/sheet>=0.04mm; TIM<=0.08mm(target<=0.04mm); Q_in==Q_out<=5%',
      'P06_09|SPICE PDN/KiCad ERC=0/DRC=0; EX20 cone occl=0%; EX21 |fHelm-f1|/fHelm>=0.12(T423); EX34 dE>0.50V=0 & >0.25V<=20(T460); MTBF>=50kh',
      'P10_12|pp1.1 5-view islands=1 cov>=2%; JSON==3D; EXAM candidate index.html(T510); ultra<1.3M tris(<=64MB); EX47 SF>=1.5 p0<=1200MPa; EX48 screw_pierce=0 igraph<=0.12mm',
    ];
  }

  return [
    `FLOW1|cmd=help:rules|topic=index|topics=flags,power,config,geometry,galvanic,thresholds|ms=${ms()}`,
    'TOPIC|flags|10 PART_FLAGS classification regexes (GROUNDED..SMT) in ir_compiler.mjs',
    'TOPIC|power|inferPartPowerW wattages, nominal busVoltageV, material lookup fallback',
    'TOPIC|galvanic|EX34 galvanic ΔE° rules + top Tier-B traps (EX06/EX21/EX47/EX48)',
    'TOPIC|thresholds|Key EX01..EX48 FAIL & WARN certification thresholds (P01..P12)',
    'NEXT|flow help rules config --unit=<U> [--subview=N] to see the effective EXAM settings.',
  ];
}

function adviseExamConfig(ctx, flags) {
  const unit = flags.unit;
  if (typeof unit !== 'string') {
    return { ok: false, exitCode: 1, lines: ['USAGE|flow help rules config --unit=<U> [--subview=N]'] };
  }
  const relative = unitToDataRel(unit);
  try {
    const { subView: subview } = selectUnitView(ctx.repoRoot, unit, flags.subview);
    const json = JSON.parse(fs.readFileSync(path.join(ctx.repoRoot, relative), 'utf8'));
    const resolved = resolveUnitExamConfig(unit, subview, json);
    return {
      ok: true, exitCode: EXIT_OK,
      lines: [
        `EXAM_CONFIG|unit=${unit}|subview=${subview ?? 'default'}|file=${relative}|profile=${resolved.domainProfile}|bus=${resolved.busVoltageV} V|ambient=${resolved.ambientC} °C|maxTj=${resolved.maxTjC} °C|nominalPower=${resolved.nominalPowerW == null ? 'inferred' : `${resolved.nominalPowerW} W`}`,
        'OVERRIDES|examConfig sets unit defaults. examConfigBySubView["N"] overrides only the supplied fields.',
      ],
    };
  } catch (err) {
    return { ok: false, exitCode: 1, lines: [`EXAM_CONFIG|unit=${unit}|file=${relative}|error=${err.message}`] };
  }
}

export function formatCliHelpLines() {
  return [
    `FLOW1_HELP|os=FLOW-OS-1.1(${FLOW_OS_VERSION})|cli=node scripts/flow_os/flow.mjs|exit=0:OK,1:ERR,2:BLOCK,3:WARN,4:XFAIL,5:NO_SOLVER,6:SEC`,
    'CMD|help [next|error <C>|mat <k|all>|rules <flags|power|galvanic|thresholds>|permit <csv|--from-diff>|intent "<q>"|priority|cli|selftest]',
    'CMD|diagnose [<runId>|--latest] [--unit=U] [--subview=N] [--tier=A|B|all] [--engine=EX..] [--top=10] [--offset=N] [--compact]',
    'CMD|forge <inspect|create|selftest> --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--slug=S --title=T]',
    'CMD|export --unit=<U> [--subview=N] [--format=stl|glb|step] [--quality=ultra] --out=<path>',
    'CMD|status [--unit=U] [--subview=N] [--refresh-health [--all]] [--raw] | wake [slug] [--unit=U] [--role=P]',
    'CMD|permit <issue|status|verify|revoke|install-hooks> [--unit=U] [--role=integrator --elevate-integrator --reason=R]',
    'CMD|auto <bootstrap|research|dev|certify|fabricate|factory|list> [--unit=U] [--subview=N] [--dry-run]',
    'CMD|inspect <unit|part|file#Sym|q> [--defect] [--unit=U] [--prose] | heal [--unit=U] [--subview=N] [--apply] [--bake]',
    'CMD|ship --unit=<U> [--subview=N] [--policy=P] [--full-exam] | park [--checkpoint] [--next=N] | finish [--policy=P] [--pr]',
    'CMD|verify [--suite=build|selftest|all] [--parallel] [--no-cache] | cache <status|clear> | cert <status|verify|regen>',
    'CMD|security <audit [--full]|selftest|recover|sandbox-selftest|attest-status> | doc <audit --strict|sync|tool|section>',
    'CMD|exec <exam|bg|pp|sokutei|sp|dx> [...] | swarm <plan|status> | macro <register|run|list> | slice <p> <s-e> | selftest',
  ];
}

export function runFlowHelp(ctx, agent, { topic = 'next', arg = '', flags = {} } = {}) {
  const t = String(topic || 'next').toLowerCase();
  if (t === 'cli' || t === 'commands') {
    return { ok: true, exitCode: EXIT_OK, lines: formatCliHelpLines() };
  }
  if (t === 'next' || t === 'status' || t === 'start') {
    return { ok: true, exitCode: EXIT_OK, lines: adviseNext(ctx, agent) };
  }
  if (t === 'error' || t === 'err' || t === 'code') {
    return { ok: true, exitCode: EXIT_OK, lines: adviseError(arg) };
  }
  if (t === 'mat' || t === 'material' || t === 'materials') {
    return { ok: true, exitCode: EXIT_OK, lines: adviseMat(arg) };
  }
  if (t === 'rules' || t === 'rule' || t === 'ir' || t === 'flags') {
    if (String(arg).trim().toLowerCase() === 'config') return adviseExamConfig(ctx, flags);
    return { ok: true, exitCode: EXIT_OK, lines: adviseRules(t === 'flags' && !arg ? 'flags' : arg) };
  }
  if (t === 'permit' || t === 'perm' || t === 'scope') {
    return { ok: true, exitCode: EXIT_OK, lines: advisePermit(ctx, arg, flags) };
  }
  if (t === 'intent' || t === 'how' || t === 'ask') {
    return { ok: true, exitCode: EXIT_OK, lines: adviseIntent(arg) };
  }
  if (t === 'priority' || t === 'roi' || t === 'plan') {
    return { ok: true, exitCode: EXIT_OK, lines: advisePriority(ctx, Number(flags.top || 5)) };
  }
  if (t === 'selftest') {
    const st = runHelpSelftest(ctx, agent);
    return {
      ok: st.ok,
      exitCode: st.ok ? EXIT_OK : 1,
      lines: [
        `FLOW1|cmd=help:selftest|status=${st.ok ? 'PASS' : 'FAIL'}|passed=${st.passed}/${st.total}`,
        ...st.checks.map((c) => `CHECK|${c.name}|ok=${c.ok ? 1 : 0}|${c.detail}`),
      ],
    };
  }
  // Treat unrecognized positional argument as an intent query for maximum ergonomics!
  return { ok: true, exitCode: EXIT_OK, lines: adviseIntent([topic, arg].filter(Boolean).join(' ')) };
}

export function runHelpSelftest(ctx, agent) {
  const checks = [];
  const check = (name, fn) => {
    try {
      checks.push({ name, ok: true, detail: fn() });
    } catch (err) {
      checks.push({ name, ok: false, detail: err?.message || String(err) });
    }
  };

  check('1_help_next_speed_and_budget', () => {
    const t0 = performance.now();
    const res = runFlowHelp(ctx, agent, { topic: 'next' });
    const ms = Math.round(performance.now() - t0);
    const tok = estimateTokens(res.lines.join('\n'));
    if (!res.ok || tok > 280) throw new Error(`next tok=${tok} > 280`);
    return `${ms}ms, ${tok}/280 tok`;
  });

  check('2_help_permit_sec10_parity', () => {
    const rInt = runFlowHelp(ctx, agent, { topic: 'permit', arg: 'src/engine/CadViewport.ts,src/data/original.json' });
    const rWrk = runFlowHelp(ctx, agent, { topic: 'permit', arg: 'src/data/original.json' });
    if (!rInt.lines.join('\n').includes('role=integrator')) throw new Error('Expected integrator for CadViewport.ts');
    if (!rWrk.lines.join('\n').includes('role=worker|unit=original')) throw new Error('Expected worker:original for original.json');
    return 'CadViewport->integrator, original.json->worker:original';
  });

  check('3_help_error_decoder', () => {
    const r1 = runFlowHelp(ctx, agent, { topic: 'error', arg: 'EX47' });
    const r2 = runFlowHelp(ctx, agent, { topic: 'error', arg: 'X19' });
    const r3 = runFlowHelp(ctx, agent, { topic: 'error', arg: 'EXIT6' });
    if (!r1.lines.join('\n').includes('FOUND') || !r2.lines.join('\n').includes('FOUND') || !r3.lines.join('\n').includes('FOUND')) {
      throw new Error('Missing expected error decode hits');
    }
    return 'EX47 + X19 + EXIT6 decoded';
  });

  check('4_help_intent_and_priority', () => {
    const rInt = runFlowHelp(ctx, agent, { topic: 'intent', arg: 'original 展示 追加' });
    const rPri = runFlowHelp(ctx, agent, { topic: 'priority', flags: { top: 3 } });
    if (!rInt.lines.join('\n').includes('forge create --phase=original')) throw new Error('Intent failed to route original exhibit to flow forge');
    if (!rPri.lines.join('\n').includes('PRIO|s1|')) throw new Error('Priority missing Stage-1 entries');
    return 'JA intent -> forge original; Stage-1 priority ok';
  });

  check('5_help_mat_rules_and_cli_budget', () => {
    const rMat = runFlowHelp(ctx, agent, { topic: 'mat', arg: 'tungstenGrid' });
    const matTxt = rMat.lines.join('\n');
    const matTok = estimateTokens(matTxt);
    if (!matTxt.includes('preset=w80cu20') || matTok > 150) {
      throw new Error(`help mat tungstenGrid invalid: tok=${matTok}, out=${matTxt}`);
    }
    const rulesCap = Number(ctx.cfg?.budgets?.helpRules ?? 700);
    for (const sub of ['flags', 'power', 'galvanic', 'thresholds']) {
      const rRule = runFlowHelp(ctx, agent, { topic: 'rules', arg: sub });
      const ruleTok = estimateTokens(rRule.lines.join('\n'));
      if (!rRule.ok || ruleTok > rulesCap) throw new Error(`help rules ${sub} tok=${ruleTok} > ${rulesCap}`);
    }
    const rCli = runFlowHelp(ctx, agent, { topic: 'cli' });
    const cliTok = estimateTokens(rCli.lines.join('\n'));
    const cliCap = Number(ctx.cfg?.budgets?.helpCli ?? 700);
    if (cliTok > cliCap) throw new Error(`help cli tok=${cliTok} > ${cliCap}`);
    return `mat=${matTok}/150 tok, rules(4) ok, cli=${cliTok}/${cliCap} tok`;
  });

  const passed = checks.filter((c) => c.ok).length;
  return { ok: passed === checks.length, passed, total: checks.length, checks };
}
