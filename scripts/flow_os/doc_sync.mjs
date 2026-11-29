/**
 * FLOW OS 1.1 — 14-Block Autonomous Zero-Drift SSOT Documentation Engine (`doc_sync.mjs`)
 *
 * Deterministically compiles 14 live `@FLOW_AUTO:*` blocks directly from code/JSON SSOT:
 *   Book 1 (AGENTS.md):
 *     1. ENV_HEADER              2. FLOWRC_POLICY_SNAPSHOT
 *     3. CLI_COMMANDS            4. AUTO_PIPELINES
 *   Book 2 (README.md):
 *     5. PROJECT_METRICS         6. UNIT_REGISTRY_TABLE
 *     7. SUBVIEW_REGISTRY        8. UNIT_HEALTH_SUMMARY
 *     9. NPM_SCRIPTS_TABLE      10. V2_BUDGET_AND_BUCKETS
 *    11. EXAM_METRICS           12. EXAM_ENGINES_TABLE
 *    13. EXAM_LOCKS_TABLE       14. EXAM_IR_AND_MATERIAL_DB
 *
 * Guardrails:
 *   - Strict balanced marker verification before any write
 *   - Non-empty SSOT assertion (never silently wipes a table on loader error)
 *   - Byte-level idempotency (`doc sync` twice -> `updated=none`)
 *   - `verifyAutoDocBlocks()` fails with `EXIT_BLOCKED (2)` on ANY drift!
 */

import fs from 'node:fs';
import path from 'node:path';
import { EXIT_BLOCKED, EXIT_OK, FLOW_OS_VERSION, atomicWriteSync } from './kernel_config.mjs';
import { FLOW_CLI_TABLE } from './tool_specs.mjs';
import {
  EXCLUDED_EXAM_UNITS as EXAM_EXCLUDED,
  STAGE2_COMPOSITES,
  STAGE2_FEEDERS,
  unitToUnitRel,
} from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';

const NPM_SCRIPT_NOTES = Object.freeze({
  dev: 'Start Vite HMR dev server',
  build: 'Production Vite build (`dist/` -> `docs/` GitHub Pages bundle)',
  preview: 'Preview built `dist/` bundle locally',
  catalog: 'Rebuild L0/L1/L2 catalogs, AST Code Atlas & Playground index (`-- --sync-registry` also syncs `registry.ts` & `diagram_types.gen.ts`)',
  validate: 'Universal V2/V3 CI guardrail (syntax, JSON==3D, 0 raw mats, 0 GC, 4-tier budgets, catalog freshness)',
  'mirai:content': 'Compile `reports/fh_mirai_2028/*.md` into `miraiContent.gen.ts`',
  'verify:wlk220': 'Verify Welcome / WLK-220 optical showcase invariants',
  'cap:sync': 'Sync web bundle into Capacitor Android project (`android/`)',
  'android:apk': 'Build Capacitor Android APK',
  flow: 'FLOW OS 1.1 unified AI CLI (prefer direct `node scripts/flow_os/flow.mjs <cmd>`)',
});

function parseManifestLabels(repoRoot, relPath, keyRx, valRx) {
  const abs = path.join(repoRoot, relPath);
  const map = new Map();
  if (!fs.existsSync(abs)) return map;
  const raw = fs.readFileSync(abs, 'utf8');
  const keys = [...raw.matchAll(keyRx)].map((m) => Number(m[1]));
  const vals = [...raw.matchAll(valRx)].map((m) => m[1]);
  for (let i = 0; i < Math.min(keys.length, vals.length); i++) {
    map.set(keys[i], vals[i]);
  }
  return map;
}

function summarizeTestRange(tests = []) {
  if (!tests.length) return '-';
  const nums = tests.map((t) => Number(String(t.id).replace(/^T/, ''))).filter(Number.isFinite).sort((a, b) => a - b);
  if (!nums.length) return `${tests.length}t`;
  const ranges = [];
  let start = nums[0];
  let prev = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === prev + 1) {
      prev = nums[i];
    } else {
      ranges.push(start === prev ? `T${String(start).padStart(3, '0')}` : `T${String(start).padStart(3, '0')}..T${String(prev).padStart(3, '0')}`);
      start = prev = nums[i];
    }
  }
  ranges.push(start === prev ? `T${String(start).padStart(3, '0')}` : `T${String(start).padStart(3, '0')}..T${String(prev).padStart(3, '0')}`);
  return `${tests.length}t (${ranges.join(',')})`;
}

export async function collectLiveDocMetrics(repoRoot) {
  const pkgPath = path.join(repoRoot, 'package.json');
  const pkg = fs.existsSync(pkgPath) ? JSON.parse(fs.readFileSync(pkgPath, 'utf8')) : { version: '0.0.0', scripts: {} };
  const rcPath = path.join(repoRoot, '.flowrc.json');
  const rc = fs.existsSync(rcPath) ? JSON.parse(fs.readFileSync(rcPath, 'utf8')) : { osVersion: FLOW_OS_VERSION };

  // 1. Units & parts from catalog/INDEX.tsv + live src/data/*.json + src/units/registry.ts
  let modesTotal = 0;
  let indivCnt = 0;
  let compCnt = 0;
  let uniqueParts = 0;
  let totalEntries = 0;
  const unitRows = [];
  const idxPath = path.join(repoRoot, 'catalog/INDEX.tsv');
  if (fs.existsSync(idxPath)) {
    const lines = fs.readFileSync(idxPath, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
    const cols = (lines[0] || '').split('\t');
    for (const line of lines.slice(1)) {
      const row = Object.fromEntries(line.split('\t').map((v, i) => [cols[i], v]));
      if (!row.data_file) continue;
      const dAbs = path.join(repoRoot, row.data_file);
      let cnt = Number(row.parts || 0);
      let nameEn = row.mode;
      let nameJa = '';
      if (fs.existsSync(dAbs)) {
        try {
          const j = JSON.parse(fs.readFileSync(dAbs, 'utf8'));
          cnt = Array.isArray(j.parts) ? j.parts.length : cnt;
          nameEn = j.nameEn || nameEn;
          nameJa = j.nameJa || '';
        } catch {
          // keep catalog count
        }
      }
      modesTotal++;
      totalEntries += cnt;
      const isIndiv = row.kind === 'individual';
      if (isIndiv) {
        indivCnt++;
        uniqueParts += cnt;
      } else {
        compCnt++;
      }
      const mode = row.mode;
      const unitTs = unitToUnitRel(mode);
      const dagRole = EXAM_EXCLUDED.has(mode)
        ? 'EXCL'
        : STAGE2_COMPOSITES.has(mode)
          ? 'Stage 2'
          : STAGE2_FEEDERS.has(mode)
            ? 'Stage 1 (S2-feed)'
            : 'Stage 1';
      unitRows.push({
        mode,
        kind: row.kind,
        parts: cnt,
        dagRole,
        dataFile: row.data_file,
        unitTs,
        label: nameEn || nameJa || mode,
      });
    }
  }

  // 2. EXAM V1.1 live registry + engines + locks + IR flags + Material Physics DB
  let exam = null;
  let examEngines = [];
  let examLocks = [];
  let partFlags = null;
  let materialPresets = null;
  const regAbs = path.join(repoRoot, 'scripts/exam/test_registry.mjs');
  if (fs.existsSync(regAbs)) {
    const mod = await import(`file://${regAbs}`);
    const testsByEng = mod.TESTS_BY_ENGINE || {};
    const pillars = (mod.PILLARS || []).map((p) => {
      const pEngs = (mod.ENGINES || []).filter((e) => e.pillar === p.id);
      const pTests = (mod.TEST_REGISTRY || []).filter((t) => t.pillar === p.id);
      const solvers = [...new Set(pEngs.flatMap((e) => e.solvers || []))];
      return {
        id: p.id,
        code: p.code,
        name: p.name,
        tests: pTests.length,
        engines: pEngs.length,
        engineIds: pEngs.map((e) => e.id),
        testSummary: summarizeTestRange(pTests),
        solvers,
      };
    });
    const binDir = path.join(repoRoot, 'scripts/exam/native/bin');
    const srcDir = path.join(repoRoot, 'scripts/exam/native/src');
    const nativeBins = fs.existsSync(srcDir)
      ? fs.readdirSync(srcDir).filter((f) => f.endsWith('.cpp')).map((f) => f.replace(/\.cpp$/, '')).sort()
      : (fs.existsSync(binDir) ? fs.readdirSync(binDir).filter((f) => !f.startsWith('.')).sort() : []);
    exam = {
      pillarCount: (mod.PILLARS || []).length,
      engineCount: (mod.ENGINES || []).length,
      testCount: (mod.TEST_REGISTRY || []).length,
      lockCount: (mod.CROSS_SOLVER_LOCKS || []).length,
      solverCount: 48,
      pillars,
      nativeBins,
    };
    examEngines = (mod.ENGINES || []).map((e) => ({
      id: e.id,
      pillar: e.pillar,
      name: e.name,
      solvers: e.solvers || [],
      testSummary: summarizeTestRange(testsByEng[e.id] || []),
    }));
    examLocks = (mod.CROSS_SOLVER_LOCKS || []).map((x) => ({
      id: x.id,
      name: x.name,
      maxRelErrPct: x.maxRelErrPct,
    }));
  }

  const irAbs = path.join(repoRoot, 'scripts/exam/ir_compiler.mjs');
  if (fs.existsSync(irAbs)) {
    const irRaw = fs.readFileSync(irAbs, 'utf8');
    const mFlags = irRaw.match(/export const PART_FLAGS = Object\.freeze\(\{([\s\S]*?)\}\);/);
    if (mFlags) {
      partFlags = [...mFlags[1].matchAll(/([A-Z_]+)\s*:\s*1\s*<<\s*(\d+)/g)].map((m) => ({
        name: m[1],
        bit: Number(m[2]),
        mask: `0x${(1 << Number(m[2])).toString(16)}`,
      }));
    }
  }

  const matAbs = path.join(repoRoot, 'scripts/exam/shared/material_physics_db.mjs');
  if (fs.existsSync(matAbs)) {
    const matMod = await import(`file://${matAbs}`);
    if (matMod.MATERIAL_PRESETS) {
      materialPresets = Object.entries(matMod.MATERIAL_PRESETS).map(([key, v]) => ({
        key,
        rho: v.rho,
        E_GPa: Number((v.E / 1000).toFixed(1)),
        sy: v.sy,
        k: v.k,
        cte: v.cte,
        eGalv: v.eGalv === null || v.eGalv === undefined ? 'insul' : `${Number(v.eGalv).toFixed(2)}V`,
        tMaxC: v.tMaxC,
        mfgClass: v.mfgClass,
      }));
    }
  }

  // 3. Playground PLYA solver count & ResourceCache PBR bucket count
  let plyaSolvers = 0;
  const pgPath = path.join(repoRoot, 'src/playground/exam_core/BrowserPhysicsSolvers.ts');
  if (fs.existsSync(pgPath)) {
    const raw = fs.readFileSync(pgPath, 'utf8');
    const m = raw.match(/export type PlyaV2SolverId =([\s\S]*?);/);
    if (m) plyaSolvers = [...m[1].matchAll(/'([a-z0-9_]+)'/g)].length;
  }

  let pbrBuckets = 38;
  const rcTsPath = path.join(repoRoot, 'src/core/resource_cache.ts');
  if (fs.existsSync(rcTsPath)) {
    const raw = fs.readFileSync(rcTsPath, 'utf8');
    const m = raw.match(/export const ALL_MATERIAL_BUCKETS[\s\S]*?=\s*\[([\s\S]*?)\];/);
    if (m) pbrBuckets = [...m[1].matchAll(/'([a-z0-9_]+)'/g)].length;
  }

  // 4. Builtin pipelines list (exact step counts & descriptions)
  let builtinAutoCount = 6;
  let autoPipelines = [];
  const bpAbs = path.join(repoRoot, 'scripts/flow_os/builtin_pipelines.mjs');
  if (fs.existsSync(bpAbs)) {
    const bp = await import(`file://${bpAbs}`);
    if (bp.buildBuiltinPipelines) {
      const all = bp.buildBuiltinPipelines();
      autoPipelines = Object.entries(all).map(([key, spec]) => ({
        key,
        steps: spec.steps.length,
        mutates: Boolean(spec.mutates),
        concurrency: spec.concurrency || 4,
        description: spec.description,
      }));
      builtinAutoCount = autoPipelines.length;
    }
  }

  // 5. Unit Spatial Health Ledger + Live Certificates + Pose Overrides
  let unitHealth = null;
  const healthAbs = path.join(repoRoot, 'catalog/UNIT_HEALTH.tsv');
  if (fs.existsSync(healthAbs)) {
    const lines = fs.readFileSync(healthAbs, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
    const cols = (lines[0] || '').split('\t');
    const examRows = [];
    for (const line of lines.slice(1)) {
      const row = Object.fromEntries(line.split('\t').map((v, i) => [cols[i], v]));
      if (row.exam !== 'YES') continue;
      const unitId = row.unit;
      let liveCert = 'UNVERIFIED';
      const certAbs = path.join(repoRoot, 'verification/certificates', `${unitId}.v1_1.cert.json`);
      if (fs.existsSync(certAbs)) {
        try {
          const cj = JSON.parse(fs.readFileSync(certAbs, 'utf8'));
          if (cj.status === 'CERTIFIED') liveCert = 'CERTIFIED';
          else if (String(cj.status || '').startsWith('REVOKED')) liveCert = 'REVOKED';
        } catch {
          liveCert = 'REVOKED';
        }
      }
      let livePoseRows = 0;
      const baseUnit = unitId.replace(/_sv\d+$/, '');
      const poseAbs = path.join(repoRoot, 'src/units', `${baseUnit}.pose.tsv`);
      if (fs.existsSync(poseAbs)) {
        livePoseRows = fs.readFileSync(poseAbs, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).length;
      }
      examRows.push({
        unit: unitId,
        cert: liveCert,
        poseRows: livePoseRows,
        clash: Number(row.sp_clash || 0),
        ex02Gap08: Number(row.ex02_gap08 ?? 0),
        float: Number(row.sp_float || 0),
        smt: Number(row.sp_smt || 0),
        explode: Number(row.sp_explode || 0),
      });
    }
    const cleanUnits = examRows
      .filter((r) => r.clash === 0 && r.ex02Gap08 === 0 && r.float === 0 && r.explode === 0)
      .map((r) => r.unit);
    const clashZeroUnits = examRows.filter((r) => r.clash === 0 && r.explode === 0).map((r) => r.unit);
    const certifiedCnt = examRows.filter((r) => r.cert === 'CERTIFIED').length;
    const poseUnits = examRows.filter((r) => r.poseRows > 0).length;
    const poseRowsTotal = examRows.reduce((s, r) => s + r.poseRows, 0);
    const topClashes = [...examRows]
      .filter((r) => r.clash > 0)
      .sort((a, b) => b.clash - a.clash || a.unit.localeCompare(b.unit))
      .slice(0, 5)
      .map((r) => `${r.unit}:${r.clash}`);
    unitHealth = {
      examTotal: examRows.length,
      certifiedCnt,
      cleanUnits,
      clashZeroUnits,
      dirtyCount: examRows.length - cleanUnits.length,
      poseUnits,
      poseRowsTotal,
      totalClash: examRows.reduce((s, r) => s + r.clash, 0),
      totalGap08: examRows.reduce((s, r) => s + r.ex02Gap08, 0),
      totalFloat: examRows.reduce((s, r) => s + r.float, 0),
      totalSmt: examRows.reduce((s, r) => s + r.smt, 0),
      totalExplode: examRows.reduce((s, r) => s + r.explode, 0),
      topClashes,
    };
  }

  // 6. Live sub-view ranges & part counts enriched with declarative phase manifest titles
  const origLabels = parseManifestLabels(repoRoot, 'src/units/original_exhibits.ts', /subView:\s*(\d+)/g, /buttonLabel:\s*'([^']+)'/g);
  const miraiLabels = parseManifestLabels(repoRoot, 'src/units/mirai_volumes.ts', /subView:\s*(\d+)/g, /fhId:\s*'([^']+)'/g);
  const fabLabels = parseManifestLabels(repoRoot, 'src/units/sensor_fab_volumes.ts', /vol:\s*(\d+)/g, /label:\s*'(Vol\.\d+)'/g);

  const subViewSpecs = [
    { mode: 'lens', dataRel: 'src/data/lens.json', field: 'lensSection', defaultVal: 1, prefix: 's', note: '', certRule: '`lens` (single cert)', labels: null },
    { mode: 'sensor_fab', dataRel: 'src/data/sensor_fab.json', field: 'fabVolume', defaultVal: 0, prefix: 'v', note: '', certRule: '`EXCL` (non-EXAM)', labels: fabLabels },
    { mode: 'mirai_2028', dataRel: 'src/data/mirai_2028.json', field: 'miraiSubView', defaultVal: 1, prefix: 'sv', note: ' (`beginner|expert`)', certRule: '`EXCL` (non-EXAM)', labels: miraiLabels },
    { mode: 'original', dataRel: 'src/data/original.json', field: 'originalSubView', defaultVal: 1, prefix: 'sv', note: '', certRule: '`sv1` -> `original`, `sv2+` -> `original_sv<N>`', labels: origLabels },
  ];
  const subViews = [];
  for (const sp of subViewSpecs) {
    const abs = path.join(repoRoot, sp.dataRel);
    if (!fs.existsSync(abs)) continue;
    try {
      const parsed = JSON.parse(fs.readFileSync(abs, 'utf8'));
      const counts = new Map();
      for (const p of parsed.parts || []) {
        const v = Number(p?.[sp.field] ?? sp.defaultVal);
        if (!Number.isFinite(v)) continue;
        counts.set(v, (counts.get(v) || 0) + 1);
      }
      const sorted = [...counts.entries()].sort((a, b) => a[0] - b[0]);
      if (sorted.length === 0) continue;
      const total = sorted.reduce((s, [, c]) => s + c, 0);
      const minId = sorted[0][0];
      const maxId = sorted[sorted.length - 1][0];
      subViews.push({
        mode: sp.mode,
        field: sp.field,
        range: minId === maxId ? `${minId}` : `${minId}..${maxId}`,
        total,
        breakdown: sorted.map(([id, c]) => {
          const lbl = sp.labels?.get(id);
          return lbl ? `${sp.prefix}${id}[${lbl}]:${c}p` : `${sp.prefix}${id}:${c}p`;
        }).join(', '),
        note: sp.note,
        certRule: sp.certRule,
      });
    } catch {
      // ignore malformed json
    }
  }

  // 7. Live security attack oracle count from security_selftest.mjs
  let secAttackCount = 50;
  const secStPath = path.join(repoRoot, 'scripts/flow_os/security_selftest.mjs');
  if (fs.existsSync(secStPath)) {
    const secSrc = fs.readFileSync(secStPath, 'utf8');
    const atkIds = new Set([...secSrc.matchAll(/check\(\s*'(ATK\d+)'/g)].map((x) => x[1]));
    if (atkIds.size > 0) secAttackCount = atkIds.size;
  }

  // 8. Live .flowrc.json policy & budget snapshot
  const flowrc = {
    maxEnvBytes: Number(rc.books?.maxEnvBytes ?? 20000),
    maxEnvTokens: Number(rc.books?.maxEnvTokens ?? 16000),
    maxDomainTokens: Number(rc.books?.maxDomainTokens ?? 39000),
    maxTotalTokens: Number(rc.books?.maxTotalTokens ?? 55000),
    budgets: rc.budgets || {},
    workerProtectedPaths: rc.policies?.worker?.protectedPaths || [],
    workerChecks: rc.policies?.worker?.checks || [],
    integratorChecks: rc.policies?.integrator?.checks || [],
    healLimits: rc.security?.healLimits || { maxShiftMm: 3.0, maxChassisShiftMm: 0.6, maxVolumeDeltaPct: 5.0, forbidPartDeletion: true },
    leaseTtlSec: Number(rc.parallel?.leaseTtlSec ?? 1800),
    wsBaseDir: rc.parallel?.wsBaseDir || '/tmp/flow_ws',
    leaseNamespace: rc.parallel?.leaseNamespace || 'refs/bg-vault/leases',
    forbidRootGlobs: rc.security?.forbidRootGlobs || [],
  };

  return {
    osVersion: rc.osVersion || FLOW_OS_VERSION,
    pkgVersion: pkg.version || '1.0.0',
    npmScripts: pkg.scripts || {},
    stack: {
      ts: String(pkg.devDependencies?.typescript || '').replace(/^[\^~]/, ''),
      three: String(pkg.dependencies?.three || '').replace(/^[\^~]/, ''),
      vite: String(pkg.devDependencies?.vite || '').replace(/^[\^~]/, ''),
      cap: String(pkg.dependencies?.['@capacitor/core'] || '').replace(/^[\^~]/, ''),
    },
    units: { modesTotal, indivCnt, compCnt, uniqueParts, totalEntries },
    unitRows,
    exam,
    examEngines,
    examLocks,
    partFlags,
    materialPresets,
    plyaSolvers,
    pbrBuckets,
    builtinAutoCount,
    autoPipelines,
    unitHealth,
    subViews,
    secAttackCount,
    flowrc,
  };
}

const KEY_METALLIC_PRESETS = new Set([
  'a6061_t6',
  'az91d_mg',
  'ti6al4v',
  'sus304',
  'copper_c1100',
  'brass_c3604',
  'epdm_gasket',
  'pa66_gf30',
]);

export function renderAutoBlocks(m) {
  const blocks = {};
  blocks.ENV_HEADER = `FLOW-OS-1.1 (${m.osVersion}) | modes=${m.units.modesTotal}(${m.units.indivCnt}+${m.units.compCnt}) | parts=${m.units.uniqueParts}/${m.units.totalEntries} | EXAM=${m.exam ? `${m.exam.pillarCount}pil/${m.exam.engineCount}eng/${m.exam.testCount}test/${m.exam.solverCount}solv/${m.exam.lockCount}lock` : 'N/A'} | PLYA=${m.plyaSolvers}solv | AUTO=${m.builtinAutoCount}dag | FORGE=5phase | SEC=13layer/${m.secAttackCount}atk`;

  if (m.flowrc) {
    const f = m.flowrc;
    const hl = f.healLimits;
    blocks.FLOWRC_POLICY_SNAPSHOT = [
      `- **2-Book Caps** (\`.flowrc.json\`): \`AGENTS.md <= ${f.maxEnvBytes.toLocaleString('en-US')} B / ${f.maxEnvTokens.toLocaleString('en-US')} tok\` | \`README.md <= ${f.maxDomainTokens.toLocaleString('en-US')} tok\` | Total \`<= ${f.maxTotalTokens.toLocaleString('en-US')} tok\` (\`EXTRA_MANUALS=0\`, 0 drift \`EXIT 2\`).`,
      `- **\`worker.protectedPaths\`** (${f.workerProtectedPaths.length}): ${f.workerProtectedPaths.map((p) => `\`${p}\``).join(', ')}.`,
      `- **Gate Checks**: \`worker\`=[${f.workerChecks.map((c) => `\`${c}\``).join(', ')}] | \`integrator\`=[${f.integratorChecks.map((c) => `\`${c}\``).join(', ')}].`,
      `- **\`SEC-08\` Heal Caps**: \`shift<=${hl.maxShiftMm}mm\`, \`chassis<=${hl.maxChassisShiftMm}mm\`, \`vol<=${hl.maxVolumeDeltaPct}%\`, \`forbidDelete=${hl.forbidPartDeletion}\` | **Leases**: \`ttl=${f.leaseTtlSec}s\`, \`ws=${f.wsBaseDir}\`, \`forbidRoot\`: ${f.forbidRootGlobs.map((g) => `\`${g}\``).join(', ')}.`,
    ].join('\n');

    // 3. CLI_COMMANDS (Book 1)
    const cliHeader = ['| Cmd | Key Flags & Subcommands | Tok | Contract |', '|---|---|---:|---|'];
    const cliRows = FLOW_CLI_TABLE.map((c) => {
      const tok = typeof f.budgets?.[c.budgetKey] === 'number' ? f.budgets[c.budgetKey] : c.budgetKey;
      return `| \`${c.cmd}\` | \`${c.flags.replace(/\|/g, '\\|')}\` | ${tok} | ${c.notes} |`;
    });
    blocks.CLI_COMMANDS = [...cliHeader, ...cliRows].join('\n');
  }

  // 4. AUTO_PIPELINES (Book 1)
  if (Array.isArray(m.autoPipelines) && m.autoPipelines.length > 0) {
    const h = ['| DAG | Steps | Mut | Par | Purpose (`builtin_pipelines.mjs`) |', '|---|---:|---|---:|---|'];
    const r = m.autoPipelines.map((p) => `| \`${p.key}\` | ${p.steps} | ${p.mutates ? 'Y' : '**N**'} | ${p.concurrency} | ${p.description} |`);
    blocks.AUTO_PIPELINES = [...h, ...r].join('\n');
  }

  // 5. PROJECT_METRICS (Book 2)
  blocks.PROJECT_METRICS = [
    `- Stack: TypeScript ${m.stack.ts} + Three.js ${m.stack.three} + Vite ${m.stack.vite} (\`dist/\` -> \`docs/\`) + Capacitor ${m.stack.cap} (\`android/\`).`,
    `- Scale: ${m.units.modesTotal} modes (${m.units.indivCnt} individual + ${m.units.compCnt} composite), ${m.units.uniqueParts.toLocaleString('en-US')} unique individual parts (${m.units.totalEntries.toLocaleString('en-US')} total entries incl. composites), ${m.pbrBuckets} PBR buckets, PLYA V2.1 (${m.plyaSolvers} browser solvers / 256 assertions).`,
  ].join('\n');

  // 6. UNIT_REGISTRY_TABLE (Book 2 — omits boilerplate src/data/<id>.json & src/units/<id>.ts columns; lists non-standard paths dynamically)
  if (Array.isArray(m.unitRows) && m.unitRows.length > 0) {
    const exceptions = m.unitRows
      .filter((u) => u.dataFile !== `src/data/${u.mode}.json` || u.unitTs !== `src/units/${u.mode}.ts`)
      .map((u) => `\`${u.mode}\`->\`${u.dataFile}\` / \`${u.unitTs}\``);
    const h = ['| Mode ID | Kind | Parts | EXAM DAG | Description |', '|---|---|---:|---|---|'];
    const r = m.unitRows.map(
      (u) => `| \`${u.mode}\` | ${u.kind === 'individual' ? 'indiv' : 'comp'} | ${u.parts} | ${u.dagRole} | ${String(u.label).replace(/\|/g, '/').slice(0, 64)} |`
    );
    const pathNote = `> **Standard Paths**: \`src/data/<mode>.json\` & \`src/units/<mode>.ts\`${exceptions.length > 0 ? ` (exceptions: ${exceptions.join(', ')})` : ''}.`;
    blocks.UNIT_REGISTRY_TABLE = [...h, ...r, '', pathNote].join('\n');
  }

  // 7. SUBVIEW_REGISTRY (Book 2)
  if (Array.isArray(m.subViews) && m.subViews.length > 0) {
    const header = [
      '| Mode | Sub-View Field | Live Range | Total Parts | Per-SubView Breakdown (Live Manifests) | EXAM `V1.1証明` Keying |',
      '|---|---|---|---:|---|---|',
    ];
    const rows = m.subViews.map(
      (sv) => `| \`${sv.mode}\` | \`${sv.field}\` | \`${sv.range}\`${sv.note} | ${sv.total} | \`${sv.breakdown}\` | ${sv.certRule} |`
    );
    blocks.SUBVIEW_REGISTRY = [...header, ...rows].join('\n');
  }

  // 8. UNIT_HEALTH_SUMMARY (Book 2)
  if (m.unitHealth) {
    const h = m.unitHealth;
    const cleanStr = h.cleanUnits.length > 0 ? h.cleanUnits.join(', ') : 'none';
    const clash0Str = h.clashZeroUnits.length > 0 ? h.clashZeroUnits.join(', ') : 'none';
    const topStr = h.topClashes.length > 0 ? h.topClashes.join(', ') : 'none';
    blocks.UNIT_HEALTH_SUMMARY = [
      `- Live Health Baseline (SSOT \`catalog/UNIT_HEALTH.tsv\` + \`verification/certificates/\` + \`src/units/*.pose.tsv\`): **Certified=\`${h.certifiedCnt}/${h.examTotal}\`** | **Full-Clean (0 clash & 0 EX02 >0.08mm gap)=\`${h.cleanUnits.length}/${h.examTotal}\`** (\`${cleanStr}\`) | **0-Clash/Explode=\`${h.clashZeroUnits.length}/${h.examTotal}\`** (\`${clash0Str}\`) | **Pose=\`${h.poseRowsTotal}\` rows (${h.poseUnits}u)**.`,
      `- Spatial Totals (\`sp ultra\` + \`explode-8\` + \`EX02 0.08mm BFS\`): \`clash=${h.totalClash}\`, \`ex02_gap08=${h.totalGap08}\`, \`sp_float4=${h.totalFloat}\`, \`smt=${h.totalSmt}\`, \`explode=${h.totalExplode}\` | Top clash: \`${topStr}\` | Instant read (<200ms): \`node scripts/flow_os/flow.mjs status --raw\`.`,
    ].join('\n');
  }

  // 9. NPM_SCRIPTS_TABLE (Book 2 — documented core scripts in table; auxiliary scripts collapsed to 1 footnote)
  const scriptEntries = Object.entries(m.npmScripts || {});
  if (scriptEntries.length > 0) {
    const coreScripts = scriptEntries.filter(([k]) => k in NPM_SCRIPT_NOTES);
    const otherScripts = scriptEntries.filter(([k]) => !(k in NPM_SCRIPT_NOTES));
    const h = ['| `npm run <script>` | Exact Command (`package.json` SSOT) | Purpose |', '|---|---|---|'];
    const r = coreScripts.map(([k, v]) => `| \`npm run ${k}\` | \`${String(v).replace(/\|/g, '\\|')}\` | ${NPM_SCRIPT_NOTES[k]} |`);
    const tail = otherScripts.length > 0
      ? ['', `> Auxiliary \`package.json\` scripts (${otherScripts.length}): ${otherScripts.map(([k]) => `\`${k}\``).join(', ')} (details: \`node scripts/flow_os/flow.mjs slice package.json 1-45\`).`]
      : [];
    blocks.NPM_SCRIPTS_TABLE = [...h, ...r, ...tail].join('\n');
  }

  // 10. V2_BUDGET_AND_BUCKETS (Book 2)
  blocks.V2_BUDGET_AND_BUCKETS = [
    `- **Shared PBR Material Buckets** (SSOT \`src/core/resource_cache.ts\`): **${m.pbrBuckets} buckets** (\`ALL_MATERIAL_BUCKETS\`) — 0 direct \`new THREE.Mesh*/Line*Material\` permitted outside \`resource_cache.ts\`.`,
    `- **4-Tier Quality Scaling & DPR Caps** (SSOT \`validate_parts.mjs\`): \`standard_lite\` (DPR 1.0) <= \`standard\` (DPR 1.0) <= \`high\` (DPR 1.5) <= \`ultra\` (DPR 2.0), monotonic draw-call & triangle scaling, \`matrixAutoUpdate=false\` (100%), \`JSON==3D\` (100%), \`Refs:0\` post-dispose leak check.`,
  ].join('\n');

  // 11. EXAM_METRICS (Book 2)
  if (m.exam) {
    const pLine = m.exam.pillars.map((p) => `${p.id}:${p.tests}t(${p.engines}e)`).join(' ');
    blocks.EXAM_METRICS = [
      `- Live Totals (SSOT \`test_registry.mjs\`): **${m.exam.pillarCount} Pillars / ${m.exam.engineCount} Engines / ${m.exam.testCount} Fixed Tests (\`T001..T${m.exam.testCount}\`) / ${m.exam.solverCount} Real Solvers / ${m.exam.lockCount} Cross-Locks (\`X01..X${m.exam.lockCount}\`)**.`,
      `- Per-Pillar Counts: \`${pLine}\`.`,
      `- C++17 Native Harnesses (${m.exam.nativeBins.length}): \`${m.exam.nativeBins.join('`, `')}\`.`,
      `- Wire Protocol: \`TLX1|u=...|v=1.1|...\` + auto \`TLX1_RX\` root-cause code prescription on FAIL/WARN (\`flow diagnose <runId>\`) + \`V11_SEAL|unit=...|status=...|attest=CI_ATTESTED|LOCAL_UNATTESTED\`.`,
    ].join('\n');
  }

  // 12. EXAM_ENGINES_TABLE (Book 2 — Compact 12-Pillar + Solver Rollup; per-engine via `flow help error <EXxx>`)
  if (m.exam && Array.isArray(m.exam.pillars) && m.exam.pillars.length > 0) {
    const h = ['| Pil | Pillar Domain (`test_registry.mjs`) | Engines | Tests | Real Solvers |', '|---|---|---|---|---|'];
    const r = m.exam.pillars.map(
      (p) => `| \`${p.id}\` | ${p.code}: ${String(p.name || '').replace(/\|/g, '/')} | \`${p.engineIds.join(',')}\` | \`${p.testSummary}\` | \`${p.solvers.join('+')}\` |`
    );
    blocks.EXAM_ENGINES_TABLE = [
      ...h,
      ...r,
      '',
      `> Per-engine decoder (\`EX01..EX${m.exam.engineCount}\`): \`node scripts/flow_os/flow.mjs help error <EXxx>\` (<50ms) or \`flow exec exam list\`.`,
    ].join('\n');
  }

  // 13. EXAM_LOCKS_TABLE (Book 2 — Compact 6-Band Tolerance Summary; per-lock via `flow help error <Xnn>`)
  if (Array.isArray(m.examLocks) && m.examLocks.length > 0) {
    const bands = [
      { label: '`0%` (Exact)', pred: (e) => e === 0, scope: 'Formal BMC, 3D IR parity, Z3, Verilator/Icarus, igraph, 0.0001mm cert' },
      { label: '`0.1%`', pred: (e) => e > 0 && e <= 0.1, scope: '100k MC Optics T+R+A=100%, SymPy vs Maxima symbolic' },
      { label: '`1.0%`', pred: (e) => e > 0.1 && e <= 1.0, scope: 'OCCT/Bullet mass, CalculiX thermal, SPICE power, FCL cone, CBC MILP' },
      { label: '`1.5%`', pred: (e) => e > 1.0 && e <= 1.5, scope: 'Bullet/ODE CoG & settling, SciPy LP torque/balance' },
      { label: '`2–4%`', pred: (e) => e > 1.5 && e <= 4.0, scope: 'FCL/SP_F64 clash, CGAL/OCCT mesh vol, CalculiX FEA, ngspice/gnucap' },
      { label: '`5–12%`', pred: (e) => e > 4.0, scope: 'OpenFOAM CFD heat/ΔT, FreeFEM/GetDP EMC, Octave Bode, CalculiX f1, PDN' },
    ];
    const h = ['| Max Rel Err | # | Lock IDs (`test_registry.mjs` SSOT) | Domain Scope |', '|---|---:|---|---|'];
    const r = bands
      .map((b) => {
        const hits = m.examLocks.filter((x) => b.pred(Number(x.maxRelErrPct)));
        if (hits.length === 0) return null;
        return `| ${b.label} | ${hits.length} | \`${hits.map((x) => x.id).join(',')}\` | ${b.scope} |`;
      })
      .filter(Boolean);
    blocks.EXAM_LOCKS_TABLE = [
      ...h,
      ...r,
      '',
      `> All **${m.examLocks.length} Cross-Locks (\`X01..X${m.examLocks.length}\`)** enforced on every EXAM run (trip -> \`EXIT 4\`). Decode any lock (<50ms): \`node scripts/flow_os/flow.mjs help error <Xnn>\`.`,
    ].join('\n');
  }

  // 14. EXAM_IR_AND_MATERIAL_DB (Book 2 — Compact PART_FLAGS + Key Metallic/Galvanic Quick-Ref; full DB via `flow help mat`)
  if (Array.isArray(m.partFlags) && m.partFlags.length > 0 && Array.isArray(m.materialPresets) && m.materialPresets.length > 0) {
    const flagStr = m.partFlags.map((f) => `\`${f.name}=${f.mask}\` (1<<${f.bit})`).join(', ');
    const keyRows = m.materialPresets.filter((p) => KEY_METALLIC_PRESETS.has(p.key));
    const mh = [
      `- **\`PART_FLAGS\` Bitmasks** (SSOT \`ir_compiler.mjs\`): ${flagStr}.`,
      `- **Material Physics DB** (SSOT \`material_physics_db.mjs\`, **${m.materialPresets.length} presets**): instant lookup for ANY preset or PBR catalog key via \`node scripts/flow_os/flow.mjs help mat <key|all>\` (<100ms, <=150 tok). Key structural/galvanic reference:`,
      '',
      '| Preset Key | `rho` | `E` GPa | `sy` MPa | `k` W/mK | `eGalv` | `tMax` °C | `mfgClass` |',
      '|---|---:|---:|---:|---:|---:|---:|---|',
    ];
    const mr = keyRows.map(
      (p) => `| \`${p.key}\` | ${p.rho} | ${p.E_GPa} | ${p.sy} | ${p.k} | ${p.eGalv} | ${p.tMaxC} | \`${p.mfgClass}\` |`
    );
    blocks.EXAM_IR_AND_MATERIAL_DB = [...mh, ...mr].join('\n');
  }

  return blocks;
}

const MARKER_RX = /<!--\s*@FLOW_AUTO:([A-Z0-9_]+)\s*-->[\s\S]*?<!--\s*\/@FLOW_AUTO:\1\s*-->/g;
const OPEN_MARKER_RX = /<!--\s*@FLOW_AUTO:([A-Z0-9_]+)\s*-->/g;
const CLOSE_MARKER_RX = /<!--\s*\/@FLOW_AUTO:([A-Z0-9_]+)\s*-->/g;

function assertBalancedMarkers(rel, rawText) {
  const opens = [...rawText.matchAll(OPEN_MARKER_RX)].map((m) => m[1]);
  const closes = [...rawText.matchAll(CLOSE_MARKER_RX)].map((m) => m[1]);
  if (opens.length !== closes.length || opens.some((id, i) => closes[i] !== id)) {
    throw new Error(`Unbalanced @FLOW_AUTO markers in ${rel} (opens=[${opens.join(',')}], closes=[${closes.join(',')}])`);
  }
}

export function applyAutoBlocksToText(rawText, blocks) {
  let changed = false;
  const missingBlocks = [];
  const next = rawText.replace(MARKER_RX, (full, id) => {
    if (!(id in blocks) || !String(blocks[id] || '').trim()) {
      missingBlocks.push(id);
      return full;
    }
    const rendered = `<!-- @FLOW_AUTO:${id} -->\n${blocks[id]}\n<!-- /@FLOW_AUTO:${id} -->`;
    if (rendered !== full) changed = true;
    return rendered;
  });
  return { text: next, changed, missingBlocks };
}

/**
 * Synchronize all `@FLOW_AUTO:*` blocks inside `AGENTS.md` and `README.md`.
 */
export async function syncTwoBooks(ctx) {
  const metrics = await collectLiveDocMetrics(ctx.repoRoot);
  const blocks = renderAutoBlocks(metrics);
  const books = [ctx.cfg.books?.envManual || 'AGENTS.md', ctx.cfg.books?.domainManual || 'README.md'];
  const updated = [];
  for (const rel of books) {
    const abs = path.join(ctx.repoRoot, rel);
    if (!fs.existsSync(abs)) continue;
    const raw = fs.readFileSync(abs, 'utf8');
    assertBalancedMarkers(rel, raw);
    const res = applyAutoBlocksToText(raw, blocks);
    if (res.missingBlocks.length > 0) {
      throw new Error(`SSOT block extractor returned empty for ${rel}: ${res.missingBlocks.join(',')}`);
    }
    if (res.changed) {
      atomicWriteSync(abs, res.text);
      updated.push(rel);
    }
  }
  return { ok: true, exitCode: EXIT_OK, updated, blockIds: Object.keys(blocks), metrics };
}

/**
 * Verify that EVERY `@FLOW_AUTO:*` block in both books matches live code 100% verbatim.
 * Any drift returns `ok: false`, `exitCode: EXIT_BLOCKED (2)`.
 */
export async function verifyAutoDocBlocks(ctx) {
  const metrics = await collectLiveDocMetrics(ctx.repoRoot);
  const blocks = renderAutoBlocks(metrics);
  const books = [ctx.cfg.books?.envManual || 'AGENTS.md', ctx.cfg.books?.domainManual || 'README.md'];
  const drifts = [];
  let checkedBlocks = 0;

  for (const rel of books) {
    const abs = path.join(ctx.repoRoot, rel);
    if (!fs.existsSync(abs)) continue;
    const raw = fs.readFileSync(abs, 'utf8');
    try {
      assertBalancedMarkers(rel, raw);
    } catch (e) {
      drifts.push(`UNBALANCED_MARKER:${rel}:${e.message}`);
      continue;
    }
    let m;
    const rx = new RegExp(MARKER_RX.source, 'g');
    while ((m = rx.exec(raw)) !== null) {
      const id = m[1];
      checkedBlocks++;
      if (!(id in blocks)) {
        drifts.push(`UNKNOWN_AUTO_BLOCK:${rel}:${id}`);
        continue;
      }
      const expected = `<!-- @FLOW_AUTO:${id} -->\n${blocks[id]}\n<!-- /@FLOW_AUTO:${id} -->`;
      if (m[0] !== expected) {
        drifts.push(`DOC_DRIFT:${rel}:${id}(run:node scripts/flow_os/flow.mjs doc sync)`);
      }
    }
  }

  return {
    ok: drifts.length === 0,
    exitCode: drifts.length === 0 ? EXIT_OK : EXIT_BLOCKED,
    checkedBlocks,
    drifts,
  };
}
