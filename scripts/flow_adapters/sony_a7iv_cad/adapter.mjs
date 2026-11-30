/**
 * FLOW V1 OS — SONY-A7-IV-Diagram Project Domain Adapter
 * Plugs EXAM V1 (36 engines / 530 tests), bg v1, pp1.1, sokutei, sp, dx, V2 catalog,
 * live 23-unit telemetry, and the 0-token `flow heal` coupled solver into the portable FLOW OS core.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  EXIT_BLOCKED,
  EXIT_OK,
  EXIT_SOLVER_MISSING,
  EXIT_WARN,
} from '../../flow_os/kernel_config.mjs';
import { safeSpawnSync } from '../../flow_os/security_fortress.mjs';
import { formatFlowHeader, formatRecord } from '../../flow_os/wire_protocol.mjs';
import { readPermit } from '../../flow_os/permit_manager.mjs';
import { syncTwoBooks } from '../../flow_os/doc_sync.mjs';
import { assertAllSolversReady, NATIVE_SOLVERS } from '../../exam/engines/solver_exec.mjs';
import {
  EXCLUDED_EXAM_UNITS,
  discoverSubViewsFast,
  formatCompactHealthLines,
  readUnitHealthCatalog,
  refreshUnitHealthCatalog,
} from './unit_health.mjs';

const NATIVE_HARNESS_BINS = Object.values(NATIVE_SOLVERS);

function probeChromeFast() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c) && spawnSync(c, ['--version'], { stdio: 'ignore', timeout: 1000 }).status === 0) return 'OK';
  }
  return 'MISSING';
}

function probeSolversFast(repoRoot) {
  const { ok, ready, total } = assertAllSolversReady(repoRoot);
  return { text: `${ready}/${total}`, ready, total, missing: !ok };
}

function probePrebuildCacheFast(repoRoot) {
  const dirs = [
    path.join(repoRoot, 'scripts/exam/native/bin'),
    process.env.TLX_CACHE_DIR ? path.join(process.env.TLX_CACHE_DIR, 'bin') : '/opt/tlx_env/bin',
    path.join(os.homedir(), '.cache/tlx_env/bin'),
  ];
  let best = 0;
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    let cnt = 0;
    for (const bin of NATIVE_HARNESS_BINS) {
      if (fs.existsSync(path.join(dir, bin))) cnt++;
    }
    if (cnt > best) best = cnt;
    if (best === NATIVE_HARNESS_BINS.length) break;
  }
  if (best === NATIVE_HARNESS_BINS.length) return `READY(${best}/${NATIVE_HARNESS_BINS.length})`;
  if (best > 0) return `PARTIAL(${best}/${NATIVE_HARNESS_BINS.length})`;
  return 'COLD';
}

function readTsvRows(absPath) {
  if (!fs.existsSync(absPath)) return [];
  const lines = fs.readFileSync(absPath, 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
  if (lines.length < 2) return [];
  const hdr = lines[0].split('\t');
  return lines.slice(1).map((l) => {
    const cols = l.split('\t');
    const o = {};
    for (let i = 0; i < hdr.length; i++) o[hdr[i]] = cols[i] ?? '';
    return o;
  });
}

function countPoseOverrides(repoRoot, unitId) {
  const p = path.join(repoRoot, 'src/units', `${unitId}.pose.tsv`);
  if (!fs.existsSync(p)) return 0;
  return fs
    .readFileSync(p, 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#')).length;
}

export function createAdapter(ctx) {
  const root = ctx.repoRoot;

  function listUnits() {
    const rows = readTsvRows(path.join(root, 'catalog/INDEX.tsv'));
    return rows.map((r) => ({
      unitId: r.mode,
      kind: r.kind,
      partCount: Number(r.parts || 0),
      slugPrefix: r.slug_prefix,
      codeRange: r.code_min && r.code_max && r.code_min !== '-' ? `${r.code_min}..${r.code_max}` : '-',
      unitFile: r.unit_file,
      dataFile: r.data_file,
      examActive: !EXCLUDED_EXAM_UNITS.has(r.mode),
    }));
  }

  function runNode(scriptRel, args, agent, timeoutMs = 600_000) {
    return safeSpawnSync('node', [path.join(root, scriptRel), ...args], {
      cwd: root,
      env: { ...process.env, ...(agent?.envOverlay || {}) },
      timeoutMs,
    });
  }

  return {
    name: 'sony_a7iv_cad',
    listUnits,

    /**
     * `flow status`: <300ms toolchain + certification scorecard + dependency DAG + 21-unit health map
     */
    async onStatus({ unit = null, subView = null, refreshHealth = false, all = false, raw = false } = {}) {
      let refreshMeta = null;
      if (refreshHealth) {
        const ref = await refreshUnitHealthCatalog(ctx, { unit, subView, all });
        if (!ref.ok) {
          return {
            ok: false,
            exitCode: EXIT_BLOCKED,
            chrome: probeChromeFast(),
            solvers: probeSolversFast(root).text,
            prebuildCache: probePrebuildCacheFast(root),
            lines: [`HEALTH_ERR|msg=${ref.error}`],
          };
        }
        refreshMeta = ref;
      }

      const chrome = probeChromeFast();
      const sv = probeSolversFast(root);
      const prebuildCache = probePrebuildCacheFast(root);
      const summary = readUnitHealthCatalog(ctx);
      const lines = [];
      if (refreshMeta) {
        lines.push(`REFRESH|scope=${refreshMeta.mode}|rows=${refreshMeta.refreshed}|ms=${refreshMeta.elapsedMs}|file=catalog/UNIT_HEALTH.tsv`);
        if (refreshMeta.mode === 'changed') {
          lines.push(refreshMeta.targets.length
            ? `REFRESHED|${refreshMeta.targets.join(', ')}`
            : 'REFRESHED|No unit sources differ from the saved health rows. Use --unit=U or --all to remeasure.');
        }
      }
      const healthLines = formatCompactHealthLines(summary, { unit, subView });
      lines.push(...(raw || unit ? healthLines : healthLines.filter((line) => !/^(UNITS|U)\|/.test(line))));
      if (unit && healthLines[0]?.includes('|status=NOT_FOUND')) {
        return { ok: false, exitCode: EXIT_BLOCKED, chrome, solvers: sv.text, prebuildCache, lines };
      }
      return {
        ok: true,
        exitCode: EXIT_OK,
        chrome,
        solvers: sv.text,
        prebuildCache,
        lines,
        summary,
        refreshMeta,
      };
    },

    /**
     * `flow wake`: bg boot + optional bg start + solver manifest probe + incremental atlas + unit brief
     */
    async onWake({ slug, unit, role, goal, next, brief = false, agent }) {
      const boot = runNode('scripts/bg.mjs', ['boot', '--ai'], agent, 60_000);
      const bootLine = (boot.stdout || '').split('\n').find((l) => l.includes('[bg boot]')) || (boot.stdout || '').trim().split('\n')[0] || '';
      const briefLines = [];

      if (slug) {
        const sArgs = ['start', slug, '--ai'];
        if (goal) sArgs.push(`--goal=${goal}`);
        if (next) sArgs.push(`--next=${next}`);
        const st = runNode('scripts/bg.mjs', sArgs, agent, 60_000);
        const sLine = (st.stdout || '').split('\n').find((l) => l.includes('[bg start]')) || `exit=${st.status}`;
        briefLines.push(`START|${sLine}`);
      } else if (boot.status === 3) {
        const orphans = (boot.stdout || '').split('\n').filter((l) => l.includes('ORPHAN_VAULT')).slice(0, 3);
        for (const o of orphans) briefLines.push(o.trim());
      }

      // Fast 0-download solver readiness check from /tmp/tlx_env_manifest.json
      const svProbe = probeSolversFast(root);
      const solvers = svProbe.missing && svProbe.ready === 0 ? '0/48(run:flow exec exam setup)' : svProbe.text;
      const solversMissing = svProbe.missing;

      // Ensure code atlas exists (sub-second)
      if (!fs.existsSync(path.join(root, 'catalog/code/SYMBOLS.tsv'))) {
        runNode('scripts/dx.mjs', ['atlas', '--ai'], agent, 30_000);
      }

      if (unit) {
        const uInfo = listUnits().find((u) => u.unitId === unit);
        if (uInfo) {
          briefLines.push(
            formatRecord('UNIT', {
              id: uInfo.unitId,
              parts: uInfo.partCount,
              codes: uInfo.codeRange,
              entry: uInfo.unitFile,
              data: uInfo.dataFile,
              pose_overrides: countPoseOverrides(root, unit),
            })
          );
        }
      } else {
        const all = listUnits();
        const indiv = all.filter((u) => u.kind === 'individual');
        briefLines.push(
          formatRecord('REPO', {
            modes: all.length,
            indiv_parts: indiv.reduce((s, u) => s + u.partCount, 0),
            role,
            books: 'AGENTS.md+README.md',
          })
        );
      }

      if (brief) {
        const summary = readUnitHealthCatalog(ctx);
        if (summary.exists) {
          if (unit) {
            briefLines.push(...formatCompactHealthLines(summary, { unit }));
          } else {
            briefLines.push(
              `HEALTH|cert=${summary.certifiedUnits.length}/${summary.examRows.length}|clean=${summary.cleanUnits.length}|dirty=${summary.dirtyUnits.length}|stale=${summary.staleUnits.length}|chrome=${probeChromeFast()}|cache=${probePrebuildCacheFast(root)}`
            );
          }
        }
      }

      return {
        bootExit: boot.status,
        bootSummary: bootLine,
        solvers,
        solversMissing,
        briefLines,
      };
    },

    /**
     * `flow inspect`: auto-routes to defect capsule, pose.tsv row, dx read, or semantic find
     */
    async onInspect({ target, defect, unit, subView = null, runId, raw = false, prose = false, agent }) {
      // Defect capsule route (Phase 1 module if available)
      if (defect) {
        const capModPath = path.join(root, 'scripts/flow_adapters/sony_a7iv_cad/defect_capsule.mjs');
        if (fs.existsSync(capModPath)) {
          const { buildDefectCapsule } = await import(`file://${capModPath}`);
          const cap = await buildDefectCapsule(ctx, { partId: target, unitId: unit, subView, runId });
          return { exitCode: cap.ok ? EXIT_OK : EXIT_BLOCKED, lines: cap.lines, legacyTokens: 15000 };
        }
      }

      const units = listUnits();
      const matchedUnit = units.find((u) => u.unitId === target);
      if (matchedUnit) {
        // Outer flow.mjs enforces token budget; disable inner dx double-firewall (--budget=0)
        const r = runNode('scripts/dx.mjs', ['brief', `--unit=${target}`, '--budget=0'], agent, 30_000);
        const poseCnt = countPoseOverrides(root, target);
        const bodyLines = (r.stdout || '')
          .trim()
          .split('\n')
          .filter((l) => l && !l.startsWith('# DX BRIEF ('));
        return {
          exitCode: r.status ?? 0,
          lines: [
            formatFlowHeader({ cmd: 'inspect:unit', unit: target, parts: matchedUnit.partCount, pose_overrides: poseCnt }),
            ...bodyLines,
          ],
          legacyTokens: 12000,
        };
      }

      // Check if target is a symbol `file#Symbol`
      if (target.includes('#')) {
        const dxArgs = ['read', target, '--budget=0'];
        if (raw) dxArgs.push('--raw');
        const r = runNode('scripts/dx.mjs', dxArgs, agent, 30_000);
        return {
          exitCode: r.status ?? 0,
          lines: [formatFlowHeader({ cmd: 'inspect:symbol', target }), ...(r.stdout || '').trim().split('\n').filter(Boolean)],
          legacyTokens: 9000,
        };
      }

      // T11: Exact part_id membership check against catalog/code/DEFECT_MAP.tsv col 1
      // (with clean fallback to catalog/spatial/*.tsv if atlas is not yet built)
      const isKnownPartId = (candidate) => {
        if (!candidate || /\s/.test(candidate)) return false;
        const defectMapPath = path.join(root, 'catalog/code/DEFECT_MAP.tsv');
        if (fs.existsSync(defectMapPath)) {
          const rawMap = fs.readFileSync(defectMapPath, 'utf8');
          if (rawMap.includes(`\n${candidate}\t`)) return true;
        } else {
          const spatialDir = path.join(root, 'catalog/spatial');
          if (fs.existsSync(spatialDir)) {
            for (const f of fs.readdirSync(spatialDir)) {
              if (!f.endsWith('.tsv')) continue;
              const txt = fs.readFileSync(path.join(spatialDir, f), 'utf8');
              if (txt.includes(`\n${candidate}\t`)) return true;
            }
          }
        }
        return false;
      };

      if (isKnownPartId(target)) {
        const dxArgs = ['read', `--part=${target}`, '--budget=0'];
        if (unit) dxArgs.push(`--unit=${unit}`);
        if (prose) dxArgs.push('--prose');
        const r = runNode('scripts/dx.mjs', dxArgs, agent, 30_000);
        return {
          exitCode: r.status ?? 0,
          lines: [formatFlowHeader({ cmd: 'inspect:part', part: target }), ...(r.stdout || '').trim().split('\n').filter(Boolean)],
          legacyTokens: 14000,
        };
      }

      // Default: cross-domain semantic search
      const r = runNode('scripts/dx.mjs', ['find', target, '--top=5', '--budget=0'], agent, 30_000);
      return {
        exitCode: r.status ?? 0,
        lines: [formatFlowHeader({ cmd: 'inspect:find', query: target }), ...(r.stdout || '').trim().split('\n').filter(Boolean)],
        legacyTokens: 10000,
      };
    },

    /**
     * `flow heal`: delegates to Phase 1 0-LLM-token coupled multi-physics auto-solver
     */
    async onHeal(opts) {
      const bridgePath = path.join(root, 'scripts/flow_adapters/sony_a7iv_cad/solver_bridge.mjs');
      if (!fs.existsSync(bridgePath)) {
        return {
          exitCode: EXIT_BLOCKED,
          lines: ['FLOW1|cmd=heal|status=NOT_READY|msg=Phase 1 solver_bridge.mjs not installed yet'],
        };
      }
      const mod = await import(`file://${bridgePath}`);
      if (opts.selftest) return mod.runHealSelftest(ctx);
      const res = opts.bake
        ? await mod.bakePoseToSource(ctx, opts.unit, {
            apply: opts.apply,
            bakeOnly: opts.bakeOnly,
            subView: opts.subView,
            maxIter: opts.maxIter,
          })
        : await mod.runFlowHeal(ctx, opts);

      // Keep catalog/UNIT_HEALTH.tsv fresh ONLY under integrator privilege (respecting SEC-10 worker confinement!)
      if (opts.apply && res.exitCode === 0 && fs.existsSync(path.join(root, 'catalog/UNIT_HEALTH.tsv'))) {
        const activePerm = opts.agent?.agentId ? readPermit(ctx.stateDir, opts.agent.agentId) : null;
        const canEditCatalog = opts.role === 'integrator' || (activePerm && !activePerm.corrupted && activePerm.role === 'integrator');
        if (canEditCatalog) {
          const ref = await refreshUnitHealthCatalog(ctx, { unit: opts.unit, subView: opts.subView ?? null });
          if (ref.ok) {
            await syncTwoBooks(ctx);
            res.lines = [...(res.lines || []), `HEALTH_SYNC|unit=${opts.unit}${opts.subView != null ? `|subv=${opts.subView}` : ''}|ms=${ref.elapsedMs}|books=synced`];
          }
        } else {
          res.lines = [...(res.lines || []), `HEALTH_HINT|worker_isolated=1|integrator_sync=node scripts/flow_os/flow.mjs status --refresh-health --unit=${opts.unit}${opts.subView != null ? ` --subview=${opts.subView}` : ''}`];
        }
      }
      return res;
    },

    /**
     * Prepare catalogs, run the complete uncached EXAM, then publish the certified bundle.
     */
    async onShip({ unit, subView = null, policy, visual, artifacts, agent }) {
      const steps = [];
      const target = listUnits().find((entry) => entry.unitId === unit);
      if (!target?.examActive || (subView != null && !discoverSubViewsFast(root, unit).some((entry) => entry.subView === subView))) {
        return {
          exitCode: EXIT_BLOCKED, domainReceipt: 'NONE',
          lines: [formatFlowHeader({ cmd: 'ship', status: 'INVALID_EXAM_TARGET', unit, subview: subView, hint: 'See flow exec exam list.' })],
        };
      }
      const sv = probeSolversFast(root);
      if (sv.missing) {
        return {
          exitCode: EXIT_SOLVER_MISSING,
          domainReceipt: 'NONE',
          lines: [formatFlowHeader({ cmd: 'ship', status: 'SOLVER_MISSING', unit, solvers: sv.text, fix: 'flow exec exam setup' })],
        };
      }
      if (probeChromeFast() !== 'OK') {
        return {
          exitCode: EXIT_SOLVER_MISSING, domainReceipt: 'NONE',
          lines: [formatFlowHeader({ cmd: 'ship', status: 'CHROME_MISSING', unit, fix: 'Install Chrome/Chromium or set CHROME_PATH to a working binary.' })],
        };
      }
      const runStep = (name, bin, args, timeoutMs = 600_000) => {
        const t0 = performance.now();
        const r = safeSpawnSync(bin, args, {
          cwd: root,
          env: { ...process.env, ...(agent?.envOverlay || {}), FLOW_NO_CACHE: '1' },
          timeoutMs,
        });
        const ms = Math.round(performance.now() - t0);
        steps.push({ name, ok: r.status === 0, exit: r.status ?? 1, ms, out: (r.stdout || '').trim(), err: (r.stderr || r.error?.message || '').trim() });
        return r;
      };

      if (policy === 'integrator') {
        if (runStep('catalog', 'node', ['scripts/generate_catalogs.mjs', '--ai']).status !== 0) return failShip(unit, steps);
      }
      const examArgs = ['scripts/exam.mjs', `--unit=${unit}`, '--no-cache'];
      if (subView != null) examArgs.push(`--subview=${subView}`);
      if (policy === 'integrator') examArgs.push('--publish');
      else if (visual) examArgs.push('--keep-web');
      const ex = runStep('exam_full', 'node', examArgs, 900_000);
      const examLines = (ex.stdout || '').split('\n');
      const tlxHeader = examLines.find((line) => /^TLX11?\|/.test(line)) || '';
      const certLine = examLines.find((line) => line.startsWith('V11_SEAL|')) || '';
      const webLine = examLines.find((line) => line.startsWith('WEB_PUBLISH|')) || '';
      const domainReceipt = tlxHeader.match(/rcpt=(TLX11?-RECEIPT:[^\s|]+)/)?.[1];
      if (ex.status !== 0) {
        const forwarded = examLines.filter((line) => /^(?:TLX11?\||V11_SEAL\||X(?:_SUM)?\||RX(?:_[A-Z0-9]+)*\||[FWRS]\|)/.test(line));
        if (forwarded.length === 0) return failShip(unit, steps);
        return {
          exitCode: ex.status ?? 1,
          domainReceipt: 'NONE',
          lines: [
            formatFlowHeader({ cmd: 'ship', status: 'EXAM_FAILED', unit, subview: subView, exit: ex.status ?? 1 }),
            ...forwarded,
          ],
        };
      }
      if (!domainReceipt || !certLine.includes('|status=CERTIFIED|') || (policy === 'integrator' && !webLine)) {
        steps.push({ name: 'exam_evidence', exit: 1, err: 'Missing a complete EXAM receipt, certificate or web publication record.' });
        return failShip(unit, steps);
      }

      if (visual) {
        const ppOut = path.join(agent.agentWs, `pp_ship_${unit}${subView != null ? `_sv${subView}` : ''}`);
        const ppArgs = ['scripts/pp.mjs', '--warm', '--mode=cad', `--unit=${unit}`, '--quality=high', '--ortho-pack', '--contact-sheet=3', `--out=${ppOut}`];
        const workerRun = examLines.find((line) => line.startsWith('WEB_CANDIDATE|'))?.match(/^WEB_CANDIDATE\|run=([a-zA-Z0-9_-]+)$/)?.[1];
        const candidate = workerRun && path.join(agent.envOverlay.FLOW_TLX_RUNS_DIR, workerRun, 'web_candidate');
        if (policy === 'worker' && (!candidate || !fs.existsSync(path.join(candidate, 'index.html')))) {
          steps.push({ name: 'pp_visual', exit: 1, err: 'The web candidate from this EXAM run is missing.' });
          return failShip(unit, steps);
        }
        const ppDirArgs = candidate ? [`--dir=${candidate}`] : [];
        ppArgs.push(...ppDirArgs);
        if (subView != null) {
          if (unit === 'original') ppArgs.push(`--original-subview=${subView}`);
          else if (unit === 'mirai_2028') ppArgs.push(`--mirai-subview=${subView}`);
        }
        const pp = runStep('pp_visual', 'node', ppArgs, 180_000);
        const stop = runNode('scripts/pp.mjs', ['--daemon=stop', ...ppDirArgs], agent, 30_000);
        if (candidate) fs.rmSync(candidate, { recursive: true, force: true });
        if (pp.status !== 0) return failShip(unit, steps);
        if (stop.status !== 0) {
          steps.push({ name: 'pp_stop', exit: stop.status ?? 1, err: stop.stderr || stop.error?.message });
          return failShip(unit, steps);
        }
      }

      // Refresh single-unit health row + SSOT docs under integrator policy before snapshot
      if (policy === 'integrator' && fs.existsSync(path.join(root, 'catalog/UNIT_HEALTH.tsv'))) {
        const tH = performance.now();
        const ref = await refreshUnitHealthCatalog(ctx, { unit, subView, noCache: true });
        if (ref.ok) await syncTwoBooks(ctx);
        steps.push({ name: 'health_sync', ok: ref.ok, exit: ref.ok ? 0 : 1, ms: Math.round(performance.now() - tH), out: '', err: ref.error });
        if (!ref.ok) return failShip(unit, steps);
      }

      // Off-VM snapshot via bg snap
      const snapArgs = ['scripts/bg.mjs', 'snap', `--completed=flow ship ${unit}${subView != null ? ` sv${subView}` : ''}`, '--next=ready_for_finish', '--ai'];
      if (artifacts) snapArgs.push(`--artifacts=${artifacts}`);
      if (runStep('bg_snap', 'node', snapArgs, 60_000).status !== 0) return failShip(unit, steps);

      const lines = [
        formatFlowHeader({
          cmd: 'ship',
          status: 'PASS',
          unit,
          ...(subView != null ? { sv: subView } : {}),
          policy,
          tlx_rcpt: domainReceipt,
          steps: steps.map((s) => `${s.name}:${s.ms}ms`).join(','),
        }),
      ];
      lines.push(tlxHeader, certLine, ...(webLine ? [webLine] : []));
      return { exitCode: EXIT_OK, domainReceipt, lines, meta: { tlxHeader, subView } };
    },

    /**
     * `flow park`: stop isolated pp daemon + dx checkpoint + bg seal
     */
    async onPark({ next, artifacts, checkpointOnly, agent }) {
      runNode('scripts/pp.mjs', ['--daemon=stop'], agent, 20_000);
      runNode('scripts/dx.mjs', ['checkpoint', `--next=${next}`, '--ai'], agent, 20_000);
      const verb = checkpointOnly ? 'snap' : 'seal';
      const args = [verb, `--next=${next}`, '--ai'];
      if (artifacts) args.push(`--artifacts=${artifacts}`);
      const r = runNode('scripts/bg.mjs', args, agent, 60_000);
      const bgLine = (r.stdout || '').split('\n').find((l) => l.includes(`[bg ${verb}]`)) || (r.stdout || '').trim().split('\n')[0] || '';
      return {
        exitCode: r.status ?? 1,
        lines: [
          formatFlowHeader({ cmd: 'park', status: r.status === 0 ? 'SEALED' : 'BLOCKED', mode: verb }),
          `BG|${bgLine}`,
        ],
      };
    },

    /**
     * `flow finish`: bg gate (+ optional bg land) returning verified BG-RECEIPT (ALWAYS UNCACHED!)
     */
    async onFinish({ policy, pr, merge, title, body, agent }) {
      const noCacheAgent = { ...(agent || {}), envOverlay: { ...(agent?.envOverlay || {}), FLOW_NO_CACHE: '1' } };
      if (pr || merge) {
        const args = ['land', `--policy=${policy}`, '--ai'];
        if (title) args.push(`--title=${title}`);
        if (body) args.push(`--body=${body}`);
        if (merge) args.push('--merge-pr');
        const r = runNode('scripts/bg.mjs', args, noCacheAgent, 300_000);
        const m = (r.stdout || '').match(/BG-RECEIPT:[^\s|]+/);
        return {
          exitCode: r.status ?? 1,
          bgReceipt: m ? m[0] : 'NONE',
          lines: (r.stdout || '').trim().split('\n').slice(0, 10),
        };
      }

      const args = ['gate', `--policy=${policy}`, '--run-checks', '--require-checks', '--ai'];
      const r = runNode('scripts/bg.mjs', args, noCacheAgent, 300_000);
      const m = (r.stdout || '').match(/BG-RECEIPT:[^\s|]+/);
      return {
        exitCode: r.status ?? 1,
        bgReceipt: m ? m[0] : 'NONE',
        lines: (r.stdout || '').trim().split('\n').slice(0, 12),
      };
    },

    /**
     * Real-time domain metrics for `flow human-report` (0 cache, live JSON parsing)
     */
    async collectHumanReportMetrics() {
      const idxUnits = listUnits();
      const detailed = [];
      let uniqueParts = 0;
      let compositeParts = 0;
      let parityOk = 0;

      for (const u of idxUnits) {
        const jsonAbs = path.join(root, u.dataFile);
        let actualParts = 0;
        let declaredParts = u.partCount;
        let nameJa = '';
        let nameEn = '';
        let jsonBytes = 0;
        if (fs.existsSync(jsonAbs)) {
          jsonBytes = fs.statSync(jsonAbs).size;
          const j = JSON.parse(fs.readFileSync(jsonAbs, 'utf8'));
          actualParts = Array.isArray(j.parts) ? j.parts.length : 0;
          declaredParts = Number(j.declaredPartCount ?? actualParts);
          nameJa = j.nameJa || '';
          nameEn = j.nameEn || '';
        }
        if (actualParts === declaredParts) parityOk++;
        if (u.kind === 'composite') compositeParts += actualParts;
        else uniqueParts += actualParts;

        detailed.push({
          unitId: u.unitId,
          kind: u.kind,
          actualParts,
          declaredParts,
          codeRange: u.codeRange,
          poseOverrides: countPoseOverrides(root, u.unitId),
          jsonBytes,
          nameJa,
          nameEn,
        });
      }

      let solversStr = '未検証';
      if (fs.existsSync('/tmp/tlx_env_manifest.json')) {
        try {
          const m = JSON.parse(fs.readFileSync('/tmp/tlx_env_manifest.json', 'utf8'));
          const okCnt = m.ok_count ?? m.ready ?? 0;
          const totCnt = m.total_count ?? m.total ?? 48;
          solversStr = `${okCnt}/${totCnt} READY`;
        } catch { /* ignore */ }
      }

      return {
        totalModes: detailed.length,
        individualModes: detailed.filter((d) => d.kind === 'individual').length,
        compositeModes: detailed.filter((d) => d.kind === 'composite').length,
        uniqueParts,
        compositeParts,
        totalPartEntries: uniqueParts + compositeParts,
        parityOk,
        subProjects: ['Play Ground 2.1', 'RIIMOS E1', 'FH MIRAI 2028', 'Sensor Fab 6巻', 'Android APK'],
        toolSummary: `FLOW V1.1 OS (13層セキュリティ53攻撃 + Edit Permit Gate + 0トークン自動修復 flow heal + CAD出力 flow export) / THE LAST EXAM V1.1 (12柱・48エンジン・1,080固定テスト・28クロスロック・外部ソルバ ${solversStr}) / bg v1 / pp1.1 / sokutei / sp / dx`,
        units: detailed,
      };
    },

    /**
     * `flow export`: pure Node.js SEC-05-confined binary STL / GLB 2.0 / AP214 STEP manufacturing export
     */
    async onExport(opts) {
      const expPath = path.join(root, 'scripts/flow_adapters/sony_a7iv_cad/cad_exporter.mjs');
      const mod = await import(`file://${expPath}`);
      return mod.exportCadUnit(ctx, opts);
    },
  };
}

function failShip(unit, steps) {
  const last = steps[steps.length - 1];
  return {
    exitCode: last?.exit || EXIT_BLOCKED,
    domainReceipt: 'NONE',
    lines: [
      formatFlowHeader({ cmd: 'ship', status: 'STEP_FAIL', unit, failed_step: last?.name, exit: last?.exit }),
      ...(last?.err ? last.err.split('\n').slice(-10) : (last?.out || '').split('\n').slice(-10)),
    ],
  };
}
