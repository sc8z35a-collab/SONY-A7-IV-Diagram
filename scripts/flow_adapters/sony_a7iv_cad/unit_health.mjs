/**
 * FLOW V1.1 Instant Comprehension — Pre-Computed 23-Mode Unit Spatial Health Ledger (`unit_health.mjs`)
 *
 * Eliminates 2-3 minute full-repo `sp audit` cold-start waits during `/plan` by persisting
 * deterministic baseline spatial metrics (`sp_clash`, `ex02_gap08`, `sp_float`, `sp_smt`, `sp_explode`)
 * plus dependency DAG and per-unit source SHA-256 fingerprints into `catalog/UNIT_HEALTH.tsv`.
 *
 * Crucial EXAM parity fix: `sp_float` (>4.0mm) alone misses `EX02` (`SEAT_MAX_MM = 0.08mm`)
 * cascading failures (200+ downstream tests). `ex02_gap08` computes the exact grounded BFS
 * unseated count at <=0.08mm AABB tolerance so `flow status` never falsely reports unseated units as clean.
 *
 * At runtime, `readUnitHealthCatalog(ctx)` loads the ledger in <35ms (with deduplicated file-hash
 * caching) and overlays live certificates, pose override rows, and source SHA-256 staleness.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { atomicWriteSync } from '../../flow_os/kernel_config.mjs';
import { computeFullExamKernelClosure } from '../../exam/kernel_closure.mjs';
import {
  COMPOSITE_DEPS,
  EXCLUDED_EXAM_UNITS,
  SUBVIEW_SPECS as FAST_SUBVIEW_SPECS,
  UNIT_ASSEMBLY_SPEC,
} from './project_topology.mjs';

export { COMPOSITE_DEPS, EXCLUDED_EXAM_UNITS };
export const HEALTH_TSV_REL = 'catalog/UNIT_HEALTH.tsv';

function readTsvRows(absPath) {
  if (!fs.existsSync(absPath)) return [];
  const lines = fs.readFileSync(absPath, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  if (lines.length < 2) return [];
  const hdr = lines[0].split('\t');
  return lines.slice(1).map((l) => {
    const cols = l.split('\t');
    const obj = {};
    for (let i = 0; i < hdr.length; i++) obj[hdr[i]] = cols[i] ?? '';
    return obj;
  });
}

function collectFilesInDirSorted(absDir) {
  if (!fs.existsSync(absDir)) return [];
  const out = [];
  for (const e of fs.readdirSync(absDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(absDir, e.name);
    if (e.isDirectory()) out.push(...collectFilesInDirSorted(p));
    else if (e.isFile() && (e.name.endsWith('.ts') || e.name.endsWith('.json'))) out.push(p);
  }
  return out;
}

export function countLivePoseRows(repoRoot, unitId) {
  const p = path.join(repoRoot, 'src/units', `${unitId}.pose.tsv`);
  if (!fs.existsSync(p)) return 0;
  return fs
    .readFileSync(p, 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#')).length;
}

export function readLiveCertStatus(repoRoot, unitId, liveKernel = null) {
  if (EXCLUDED_EXAM_UNITS.has(unitId)) return 'EXCL';
  const certPath = path.join(repoRoot, 'verification/certificates', `${unitId}.v1_1.cert.json`);
  if (!fs.existsSync(certPath)) return 'UNVERIFIED';
  try {
    const parsed = JSON.parse(fs.readFileSync(certPath, 'utf8'));
    if (parsed.status === 'CERTIFIED') {
      return liveKernel && parsed.examKernelSha256 !== liveKernel ? 'KERNEL_CHANGED' : 'CERTIFIED';
    }
    if (String(parsed.status || '').startsWith('REVOKED')) return 'REVOKED';
    return 'UNVERIFIED';
  } catch {
    return 'REVOKED';
  }
}

function resolveUnitSourceFiles(repoRoot, unitId, indexByUnit, visited = new Set()) {
  if (visited.has(unitId)) return [];
  visited.add(unitId);
  const files = [];
  const idx = indexByUnit.get(unitId);
  if (idx?.unit_file) files.push(path.join(repoRoot, idx.unit_file));
  if (idx?.data_file) files.push(path.join(repoRoot, idx.data_file));
  const poseAbs = path.join(repoRoot, 'src/units', `${unitId}.pose.tsv`);
  if (fs.existsSync(poseAbs)) files.push(poseAbs);

  const spec = UNIT_ASSEMBLY_SPEC[unitId];
  if (spec?.files) {
    for (const rel of spec.files) files.push(path.join(repoRoot, rel));
  } else {
    const dirRel = spec?.dir || `src/assemblies/${unitId}`;
    files.push(...collectFilesInDirSorted(path.join(repoRoot, dirRel)));
  }

  for (const dep of COMPOSITE_DEPS[unitId] || []) {
    files.push(...resolveUnitSourceFiles(repoRoot, dep, indexByUnit, visited));
  }
  return files;
}

function getFileDigest(absPath, cache) {
  if (cache && cache.has(absPath)) return cache.get(absPath);
  const dig = crypto.createHash('sha256').update(fs.readFileSync(absPath)).digest('hex');
  if (cache) cache.set(absPath, dig);
  return dig;
}

export function computeUnitSourceSha(repoRoot, unitId, indexByUnit, fileHashCache = null) {
  const uniqueFiles = [...new Set(resolveUnitSourceFiles(repoRoot, unitId, indexByUnit))]
    .filter((f) => fs.existsSync(f))
    .sort();
  const h = crypto.createHash('sha256');
  for (const abs of uniqueFiles) {
    const rel = path.relative(repoRoot, abs).replace(/\\/g, '/');
    h.update(rel);
    h.update('\0');
    h.update(getFileDigest(abs, fileHashCache));
    h.update('\0');
  }
  return h.digest('hex').slice(0, 12);
}

/**
 * Exact EX02 grounded contact-graph reachability check at `SEAT_MAX_MM = 0.08mm` (AABB Euclidean gap).
 * Matches `ir_compiler.mjs` ground-root rule (`minY + 1.2mm` or foot/base within `minY + 2.5mm`).
 * Runs in <3ms per unit and exposes the true EX02 unseated count that causes 200+ cascading EXAM FAILs.
 */
export function computeEx02UnseatedCount(scene, seatMaxMm = 0.08) {
  const parts = (scene?.parts || []).filter((p) => (p.meshCount ?? 1) > 0 && Array.isArray(p.box));
  const n = parts.length;
  if (n <= 1) return 0;

  let minY = Infinity;
  for (const p of parts) {
    if (p.box[1] < minY) minY = p.box[1];
  }

  const roots = [];
  for (let i = 0; i < n; i++) {
    const p = parts[i];
    const hay = `${p.id} ${p.title || ''} ${p.role || ''}`.toLowerCase();
    const isFoot = /rubber-feet|foot|feet|base-pad|tripod-socket|bottom-weight|leveling/.test(hay);
    if (p.box[1] <= minY + 1.2 || (isFoot && p.box[1] <= minY + 2.5)) {
      roots.push(i);
    }
  }
  if (roots.length === 0) roots.push(0);

  const tolSq = seatMaxMm * seatMaxMm;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const a = parts[i].box;
    for (let j = i + 1; j < n; j++) {
      const b = parts[j].box;
      const dx = Math.max(0, a[0] - b[3], b[0] - a[3]);
      if (dx > seatMaxMm) continue;
      const dy = Math.max(0, a[1] - b[4], b[1] - a[4]);
      if (dy > seatMaxMm) continue;
      const dz = Math.max(0, a[2] - b[5], b[2] - a[5]);
      if (dx * dx + dy * dy + dz * dz <= tolSq) {
        adj[i].push(j);
        adj[j].push(i);
      }
    }
  }

  const visited = new Uint8Array(n);
  const queue = [];
  for (const r of roots) {
    visited[r] = 1;
    queue.push(r);
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const u = queue[qi];
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = 1;
        queue.push(v);
      }
    }
  }

  let unseated = 0;
  for (let i = 0; i < n; i++) {
    if (!visited[i]) unseated++;
  }
  return unseated;
}

function loadIndexRows(repoRoot) {
  const rows = readTsvRows(path.join(repoRoot, 'catalog/INDEX.tsv'));
  const byUnit = new Map();
  for (const r of rows) byUnit.set(r.mode, r);
  return { rows, byUnit };
}

function serializeHealthTsv(rows) {
  const header = 'unit\tkind\texam\tparts\tpose_rows\tcert\tsp_clash\tex02_gap08\tsp_float\tsp_smt\tsp_explode\tdeps\tsrc_sha';
  const body = rows.map((r) =>
    [
      r.unit,
      r.kind,
      r.exam,
      r.parts,
      r.pose_rows,
      r.cert,
      r.sp_clash,
      r.ex02_gap08,
      r.sp_float,
      r.sp_smt,
      r.sp_explode,
      r.deps,
      r.src_sha,
    ].join('\t')
  );
  const examRows = rows.filter((r) => r.exam === 'YES');
  const cleanCnt = examRows.filter(
    (r) =>
      Number(r.sp_clash) === 0 &&
      Number(r.ex02_gap08) === 0 &&
      Number(r.sp_float) === 0 &&
      Number(r.sp_explode) === 0
  ).length;
  const clashZeroCnt = examRows.filter((r) => Number(r.sp_clash) === 0 && Number(r.sp_explode) === 0).length;
  const footer = `# schema=flow-unit-health/v1.2\texam_units=${examRows.length}\tclean=${cleanCnt}\tclash0=${clashZeroCnt}\tdirty_geom=${examRows.length - cleanCnt}`;
  return [header, ...body, footer].join('\n') + '\n';
}

function parseCertKeyBase(unitKey) {
  const m = String(unitKey || '').match(/^(.+)_sv(\d+)$/);
  if (!m) return { baseUnit: String(unitKey || ''), subView: null };
  return { baseUnit: m[1], subView: Number(m[2]) };
}

function resolveUnitCertKey(unitId, subView = null) {
  const sv = subView !== undefined && subView !== null && Number.isFinite(Number(subView)) ? Math.trunc(Number(subView)) : null;
  if (sv !== null && sv > 1) return `${unitId}_sv${sv}`;
  return unitId;
}

/**
 * Fast (<2ms, zero Three.js import) sub-view discovery directly from `src/data/<U>.json`.
 */
export function discoverSubViewsFast(repoRoot, unitId) {
  const spec = FAST_SUBVIEW_SPECS[unitId];
  if (!spec) return [];
  const abs = path.join(repoRoot, spec.dataRel);
  if (!fs.existsSync(abs)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(abs, 'utf8'));
    const counts = new Map();
    for (const p of parsed.parts || []) {
      const sv = Number(p?.[spec.field] ?? spec.defaultVal);
      if (!Number.isFinite(sv)) continue;
      counts.set(sv, (counts.get(sv) || 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([subView, count]) => ({
        subView,
        count,
        certKey: resolveUnitCertKey(unitId, subView),
      }));
  } catch {
    return [];
  }
}

export function formatSubViewSummaryLine(repoRoot) {
  const mirai = discoverSubViewsFast(repoRoot, 'mirai_2028');
  const orig = discoverSubViewsFast(repoRoot, 'original');
  const miraiTotal = mirai.reduce((s, x) => s + x.count, 0);
  const miraiSpan = mirai.length > 0 ? `${mirai[0].subView}..${mirai[mirai.length - 1].subView}(${miraiTotal}p)` : 'none';
  const origStr = orig.length > 0 ? orig.map((x) => `sv${x.subView}:${x.count}p`).join(',') : 'none';
  return `SUBVIEWS|mirai=${miraiSpan}|orig=${origStr}`;
}

/**
 * Recompute spatial health metrics for either a single unit (`opts.unit`) or ALL 23 modes,
 * then atomically persist `catalog/UNIT_HEALTH.tsv`.
 * Note: Uses SPB3 cache (`noCache: false`, which already keys on transitive source + `pose.tsv` hash)
 * so single-unit updates finish in seconds and full refreshes stay fast.
 */
export async function refreshUnitHealthCatalog(ctx, { unit = null, subView = null, all = false, noCache = false } = {}) {
  const t0 = performance.now();
  const root = ctx.repoRoot;
  const { rows: idxRows, byUnit: idxMap } = loadIndexRows(root);
  if (idxRows.length === 0) {
    return { ok: false, error: 'MISSING_CATALOG_INDEX', refreshed: 0, elapsedMs: 0 };
  }

  let targetSet = null;
  if (unit) {
    const parsedTarget = parseCertKeyBase(unit);
    if (!idxMap.has(parsedTarget.baseUnit)) {
      return { ok: false, error: `UNKNOWN_UNIT:${unit}`, refreshed: 0, elapsedMs: 0 };
    }
    const effectiveSv = subView != null ? Number(subView) : parsedTarget.subView;
    if (effectiveSv != null && (parsedTarget.baseUnit !== 'original'
      || !discoverSubViewsFast(root, 'original').some((entry) => entry.subView === effectiveSv))) {
      return { ok: false, error: `UNKNOWN_HEALTH_SUBVIEW:${parsedTarget.baseUnit}/${effectiveSv}`, refreshed: 0, elapsedMs: 0 };
    }
    const key = resolveUnitCertKey(parsedTarget.baseUnit, effectiveSv);
    targetSet = new Set([key]);
    if (effectiveSv == null && parsedTarget.baseUnit === 'original') {
      for (const sv of discoverSubViewsFast(root, 'original')) targetSet.add(sv.certKey);
    }
  }

  const existingMap = new Map();
  for (const r of readTsvRows(path.join(root, HEALTH_TSV_REL))) {
    existingMap.set(r.unit, r);
  }

  const fileHashCache = new Map();
  const liveKernel = computeFullExamKernelClosure(root).sha256;
  const outRows = [];
  const refreshed = [];
  const mode = all ? 'all' : unit ? 'unit' : 'changed';
  if (mode === 'changed') {
    const baseRef = ctx.cfg?.defaultBranch || 'main';
    const base = spawnSync('git', ['merge-base', 'HEAD', `origin/${baseRef}`], { cwd: root, encoding: 'utf8' });
    const diff = spawnSync('git', ['diff', '--name-only', '--no-renames', '-z', base.stdout?.trim() || 'HEAD', '--'], { cwd: root, encoding: 'utf8' });
    const extra = spawnSync('git', ['ls-files', '--others', '--exclude-standard', '-z'], { cwd: root, encoding: 'utf8' });
    const changed = `${diff.stdout || ''}${extra.stdout || ''}`.split('\0').filter(Boolean);
    if (diff.status !== 0 || extra.status !== 0) {
      return { ok: false, error: 'Could not read git changes. Specify --unit=U or --all.', refreshed: 0, elapsedMs: 0 };
    }
    const shared = changed.find((file) => /^src\/(?:core\/|engine\/|assemblies\/[^/]+\.ts$)/.test(file));
    if (shared) {
      return { ok: false, error: `Shared CAD source changed (${shared}). Specify --unit=U or pass --all to refresh every unit.`, refreshed: 0, elapsedMs: 0 };
    }
  }

  for (const idx of idxRows) {
    const unitId = idx.mode;
    const examActive = !EXCLUDED_EXAM_UNITS.has(unitId);
    const depsList = COMPOSITE_DEPS[unitId] || [];
    const depsStr = depsList.length > 0 ? depsList.join(',') : '-';
    const poseRows = countLivePoseRows(root, unitId);
    const srcSha = computeUnitSourceSha(root, unitId, idxMap, fileHashCache);

    if (!examActive) {
      const prev = existingMap.get(unitId);
      const shouldMeasure = all || targetSet?.has(unitId) || (!targetSet && prev?.src_sha !== srcSha);
      if (!shouldMeasure && targetSet && prev) {
        outRows.push(prev);
        continue;
      }
      outRows.push({
        unit: unitId,
        kind: idx.kind === 'composite' ? 'comp' : 'indiv',
        exam: 'NO',
        parts: Number(idx.parts || 0),
        pose_rows: poseRows,
        cert: 'EXCL',
        sp_clash: '-',
        ex02_gap08: '-',
        sp_float: '-',
        sp_smt: '-',
        sp_explode: '-',
        deps: depsStr,
        src_sha: srcSha,
      });
      if (shouldMeasure) refreshed.push(unitId);
      continue;
    }

    const origSubViews = unitId === 'original' ? discoverSubViewsFast(root, 'original') : [];
    const subEntries = origSubViews.length > 1
      ? origSubViews.map((sv) => ({ rowKey: sv.certKey, subView: sv.subView, parts: sv.count }))
      : [{ rowKey: unitId, subView: null, parts: Number(idx.parts || 0) }];

    for (const entry of subEntries) {
      const rowKey = entry.rowKey;
      const certStatus = readLiveCertStatus(root, rowKey, liveKernel);
      const prev = existingMap.get(rowKey);
      const prevHasGap08 = prev && prev.ex02_gap08 !== undefined && prev.ex02_gap08 !== '';
      const shouldMeasure = all || (targetSet ? targetSet.has(rowKey) : (!prevHasGap08 || prev.src_sha !== srcSha));

      if (!shouldMeasure) {
        if (prev) outRows.push(prev);
        continue;
      }

      const { loadSpatialScene } = await import('../../spatial_engine/scene_extractor.mjs');
      const { runUnitAudit } = await import('../../spatial_engine/audit_physics.mjs');
      const scene = await loadSpatialScene(unitId, { quality: 'ultra', noCache, subView: entry.subView });
      const audit = runUnitAudit(scene, { explodeSteps: 8, checkFloating: true });
      const ex02Gap08 = computeEx02UnseatedCount(scene, 0.08);

      outRows.push({
        unit: rowKey,
        kind: idx.kind === 'composite' ? 'comp' : 'indiv',
        exam: 'YES',
        parts: Number(entry.parts || scene.parts.length || 0),
        pose_rows: poseRows,
        cert: certStatus,
        sp_clash: audit.collisions.length,
        ex02_gap08: ex02Gap08,
        sp_float: audit.floating.length,
        sp_smt: audit.smtSeatingCount,
        sp_explode: audit.explodeCollisions.length,
        deps: depsStr,
        src_sha: srcSha,
      });
      refreshed.push(rowKey);
    }
  }

  const file = path.join(root, HEALTH_TSV_REL);
  const next = serializeHealthTsv(outRows);
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== next) atomicWriteSync(file, next);
  const summary = readUnitHealthCatalog(ctx);
  return {
    ok: true,
    refreshed: refreshed.length,
    targets: refreshed,
    mode,
    elapsedMs: Math.round(performance.now() - t0),
    file: HEALTH_TSV_REL,
    summary,
  };
}

/**
 * Fast (<35ms) live-overlaid read of `catalog/UNIT_HEALTH.tsv` with deduplicated SHA-256 caching.
 */
export function readUnitHealthCatalog(ctx) {
  const root = ctx.repoRoot || ctx;
  const abs = path.join(root, HEALTH_TSV_REL);
  const subViewLine = formatSubViewSummaryLine(root);
  if (!fs.existsSync(abs)) {
    return {
      exists: false,
      rows: [],
      examRows: [],
      excludedUnits: [...EXCLUDED_EXAM_UNITS],
      stage1Count: 0,
      stage2Units: Object.keys(COMPOSITE_DEPS),
      certifiedUnits: [],
      cleanUnits: [],
      clashZeroUnits: [],
      dirtyUnits: [],
      staleUnits: [],
      topClashes: [],
      subViewLine,
      totals: { clash: 0, ex02Gap08: 0, float: 0, smt: 0, explode: 0, poseRows: 0, poseUnits: 0 },
    };
  }

  const { byUnit: idxMap } = loadIndexRows(root);
  const rawRows = readTsvRows(abs);
  const fileHashCache = new Map();
  const liveKernel = computeFullExamKernelClosure(root).sha256;
  const rows = rawRows.map((r) => {
    const unitId = r.unit;
    const { baseUnit } = parseCertKeyBase(unitId);
    const examActive = r.exam === 'YES';
    const liveCert = readLiveCertStatus(root, unitId, liveKernel);
    const livePoseRows = countLivePoseRows(root, baseUnit);
    const liveSha = idxMap.has(baseUnit) ? computeUnitSourceSha(root, baseUnit, idxMap, fileHashCache) : r.src_sha;
    const stale = Boolean(r.src_sha && liveSha && r.src_sha !== liveSha);
    const clash = examActive ? Number(r.sp_clash || 0) : null;
    const ex02Gap08 = examActive ? Number(r.ex02_gap08 ?? 0) : null;
    const floatCnt = examActive ? Number(r.sp_float || 0) : null;
    const smt = examActive ? Number(r.sp_smt || 0) : null;
    const explode = examActive ? Number(r.sp_explode || 0) : null;
    return {
      unit: unitId,
      kind: r.kind,
      exam: examActive,
      parts: Number(r.parts || 0),
      poseRows: livePoseRows,
      cert: liveCert,
      clash,
      ex02Gap08,
      float: floatCnt,
      smt,
      explode,
      deps: r.deps && r.deps !== '-' ? r.deps.split(',') : [],
      srcSha: r.src_sha,
      liveSha,
      stale,
    };
  });

  const examRows = rows.filter((r) => r.exam);
  const excludedUnits = rows.filter((r) => !r.exam).map((r) => r.unit);
  const stage1Count = examRows.filter((r) => r.kind === 'indiv').length;
  const stage2Units = examRows.filter((r) => r.kind === 'comp').map((r) => r.unit);
  const certifiedUnits = examRows.filter((r) => r.cert === 'CERTIFIED').map((r) => r.unit);
  const cleanUnits = examRows
    .filter((r) => r.clash === 0 && r.ex02Gap08 === 0 && r.float === 0 && r.explode === 0)
    .map((r) => r.unit);
  const clashZeroUnits = examRows
    .filter((r) => r.clash === 0 && r.explode === 0)
    .map((r) => r.unit);
  const dirtyUnits = examRows
    .filter((r) => r.clash > 0 || r.ex02Gap08 > 0 || r.float > 0 || r.explode > 0)
    .map((r) => r.unit);
  const staleUnits = examRows.filter((r) => r.stale).map((r) => r.unit);

  const topClashes = [...examRows]
    .filter((r) => r.clash > 0)
    .sort((a, b) => b.clash - a.clash || a.unit.localeCompare(b.unit))
    .slice(0, 5)
    .map((r) => `${r.unit}:${r.clash}`);

  const totals = {
    clash: examRows.reduce((s, r) => s + (r.clash || 0), 0),
    ex02Gap08: examRows.reduce((s, r) => s + (r.ex02Gap08 || 0), 0),
    float: examRows.reduce((s, r) => s + (r.float || 0), 0),
    smt: examRows.reduce((s, r) => s + (r.smt || 0), 0),
    explode: examRows.reduce((s, r) => s + (r.explode || 0), 0),
    poseRows: examRows.reduce((s, r) => s + r.poseRows, 0),
    poseUnits: examRows.filter((r) => r.poseRows > 0).length,
  };

  return {
    exists: true,
    rows,
    examRows,
    excludedUnits,
    stage1Count,
    stage2Units,
    certifiedUnits,
    cleanUnits,
    clashZeroUnits,
    dirtyUnits,
    staleUnits,
    topClashes,
    subViewLine,
    totals,
  };
}

/**
 * Format ultra-compact, zero-spill wire lines for `flow status` (strictly <= 440 tok total).
 * Encodes ALL 21+ EXAM units' exact `clash/ex02_gap08/smt/explode` counts + SUBVIEWS summary without truncation.
 */
export function formatCompactHealthLines(summary, { unit = null, subView = null } = {}) {
  if (!summary.exists) {
    return ['HEALTH|status=MISSING_CATALOG|fix=node scripts/flow_os/flow.mjs status --refresh-health'];
  }

  if (unit) {
    if (subView != null && (unit !== 'original' || !Number.isSafeInteger(subView) || subView < 1)) {
      return [`UNIT_HEALTH|unit=${unit}|subv=${subView}|status=NOT_FOUND|hint=Per-view health rows exist only for Original exhibits.`];
    }
    const key = resolveUnitCertKey(unit, subView);
    const r = summary.rows.find((x) => x.unit === key);
    if (!r) return [`UNIT_HEALTH|unit=${key}|status=NOT_FOUND`];
    const svField = subView != null ? `|subv=${subView}` : '';
    return [
      `UNIT_HEALTH|unit=${r.unit}${svField}|kind=${r.kind}|exam=${r.exam ? 'YES' : 'NO'}|parts=${r.parts}|cert=${r.cert}|pose=${r.poseRows}|clash=${r.clash ?? '-'}|gap08=${r.ex02Gap08 ?? '-'}|float4=${r.float ?? '-'}|smt=${r.smt ?? '-'}|explode=${r.explode ?? '-'}|deps=${r.deps.join(',') || '-'}|stale=${r.stale ? 1 : 0}`,
    ];
  }

  const lines = [];
  const examN = summary.examRows.length;
  lines.push(
    `HEALTH|cert=${summary.certifiedUnits.length}/${examN}|s1=${summary.stage1Count}|s2=camera_body(7),integrated(8)|excl=${summary.excludedUnits.join(',')}|clean=${summary.cleanUnits.length}|clash0=${summary.clashZeroUnits.length}|stale=${summary.staleUnits.length}|pose=${summary.totals.poseRows}|tot=clash:${summary.totals.clash},gap:${summary.totals.ex02Gap08},smt:${summary.totals.smt},exp:${summary.totals.explode}`
  );

  // Explicit readable keys (zero single-letter DSL / zero legend required): welcome gap=207; mishoe clash=395 smt=1 exp=87
  const cells = summary.examRows.map((r) => {
    const segs = [];
    if (r.clash > 0) segs.push(`clash=${r.clash}`);
    if (r.ex02Gap08 > 0) segs.push(`gap=${r.ex02Gap08}`);
    if (r.smt > 0) segs.push(`smt=${r.smt}`);
    if (r.explode > 0) segs.push(`exp=${r.explode}`);
    if (r.poseRows > 0) segs.push(`pose=${r.poseRows}`);
    if (r.cert === 'CERTIFIED') segs.push('CERT');
    if (r.cert === 'KERNEL_CHANGED') segs.push('RECERTIFY');
    if (r.stale) segs.push('STALE');
    return `${r.unit} ${segs.length > 0 ? segs.join(' ') : 'clean'}`;
  });
  for (let i = 0; i < cells.length; i += 7) {
    const prefix = i === 0 ? 'UNITS|' : 'U|';
    lines.push(`${prefix}${cells.slice(i, i + 7).join('; ')}`);
  }
  if (summary.subViewLine) lines.push(summary.subViewLine);
  return lines;
}
