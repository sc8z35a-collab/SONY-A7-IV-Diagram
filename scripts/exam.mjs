#!/usr/bin/env node
/**
 * THE LAST EXAM V1.1 (`node scripts/exam.mjs`)
 *
 * Single AI-native command running 12 Pillars / 48 Industrial Engines / 1,080 Fixed Atomic Tests
 * (2,500-5,000+ expanded checks) powered by 48 real external industrial solvers & 6 C++17 harnesses:
 *   CalculiX ccx 2.21 · OpenFOAM 1912 · Gmsh 4.12 · TetGen · Berkeley ngspice 42 · GNU gnucap
 *   KiCad 7.0.11 · FreeFEM++ 4.13 · GetDP 3.2 · Microsoft Z3 4.8 · Stanford CVC5 1.1 · Boolector · MiniSat
 *   COIN-OR CBC · GLPK · Bullet 3.24 · ODE · DART 6.13 · FCL 0.7 · CGAL 5.6 · OpenCASCADE 7.6 · ADMesh · GTS
 *   FFTW3 · NLopt · GNU Octave 8.4 · Maxima 5.46 · Yosys 0.33 · nextpnr-ice40 · Verilator 5.020 · Icarus · GHDL
 *   KLayout 0.28 · Magic · Netgen-LVS · CVXOPT · R-Tree · igraph · Pint · statsmodels · mpmath · VTK · Chrome pp1.1
 *
 * 100.0000% PASS (48/48 engines, 1,080/1,080 tests, 28/28 cross-locks, 48/48 solvers) engraves
 * tamper-evident cryptographic「V1.1証明」(auto-revoked immediately upon any 0.0001mm 3D state drift).
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { listExamTargets, selectUnitView } from './exam/exam_targets.mjs';
import { discoverRegisteredUnits } from './flow_adapters/sony_a7iv_cad/project_topology.mjs';
import { getCandidateRunsRoots } from './exam/exam_prescription.mjs';
import { CROSS_SOLVER_LOCKS, ENGINES, PILLARS, TEST_REGISTRY } from './exam/test_registry.mjs';
import { compileUnitIr, compilePlaygroundIr } from './exam/ir_compiler.mjs';
import { runEngineDag } from './exam/scheduler.mjs';
import {
  emitTlx1Report,
  EXIT_ERROR,
  EXIT_PASS,
  EXIT_SOLVER_MISSING,
} from './exam/tlx1_protocol.mjs';
import { assertAllSolversReady, REPO_ROOT } from './exam/engines/solver_exec.mjs';
import { runEX01, runEX02, runEX03, runEX04, runEX05 } from './exam/engines/p01_geometry_contact.mjs';
import { runEX06, runEX07, runEX08, runEX09, runEX10, runEX25, runEX26 } from './exam/engines/p02_fea_multibody.mjs';
import { runEX11, runEX12, runEX13, runEX14, runEX27, runEX28 } from './exam/engines/p03_dfm_dfa_fasteners.mjs';
import { runEX29, runEX15, runEX16, runEX17, runEX30, runEX31 } from './exam/engines/p04_cfd_spice_wiring_emc.mjs';
import { runEX18, runEX19, runEX20, runEX21 } from './exam/engines/p05_optics_acoustics.mjs';
import { examWebDirectory, runEX22, runEX23, runEX24, runEX32, runEX33, runEX34, runEX35, runEX36 } from './exam/engines/p06_formal_fsm_chem_visual.mjs';
import { runEX37, runEX38, runEX39, runEX40, runEX41, runEX42 } from './exam/engines/p07_power_boot_control.mjs';
import { runEX43, runEX44, runEX45, runEX46, runEX47, runEX48 } from './exam/engines/p08_mfg_reliability_cert.mjs';
import { wrapWithV11DeepChecks } from './exam/engines/v11_deep_checks.mjs';
import { evaluateCrossSolverLocks } from './exam/engines/cross_solver_lock.mjs';
import { runSelfTestOracle } from './exam/engines/selftest_oracle.mjs';
import { CERT_DIR, computeExamKernelSha256, regenerateCertificatesTs, revokeUnitCertificate, verifyV11CertificateAgainstScene } from './exam/v11_certificate.mjs';
import { computeTreeFingerprint } from './flow_os/receipt_chain.mjs';
import { publishWeb } from './lib/publish_web.mjs';

const BASE_RUNNERS = {
  EX01: runEX01, EX02: runEX02, EX03: runEX03, EX04: runEX04, EX05: runEX05,
  EX06: runEX06, EX07: runEX07, EX08: runEX08, EX09: runEX09, EX10: runEX10,
  EX11: runEX11, EX12: runEX12, EX13: runEX13, EX14: runEX14, EX15: runEX15,
  EX16: runEX16, EX17: runEX17, EX18: runEX18, EX19: runEX19, EX20: runEX20,
  EX21: runEX21, EX22: runEX22, EX23: runEX23, EX24: runEX24, EX25: runEX25,
  EX26: runEX26, EX27: runEX27, EX28: runEX28, EX29: runEX29, EX30: runEX30,
  EX31: runEX31, EX32: runEX32, EX33: runEX33, EX34: runEX34, EX35: runEX35,
  EX36: runEX36,
};

const RUNNERS = Object.freeze({
  ...Object.fromEntries(Object.entries(BASE_RUNNERS).map(([k, fn]) => [k, wrapWithV11DeepChecks(k, fn)])),
  EX37: runEX37, EX38: runEX38, EX39: runEX39, EX40: runEX40, EX41: runEX41, EX42: runEX42,
  EX43: runEX43, EX44: runEX44, EX45: runEX45, EX46: runEX46, EX47: runEX47, EX48: runEX48,
});

function parseArgs(argv) {
  const pos = [];
  const flags = Object.create(null);
  const valueFlags = new Set([
    'unit', 'subview', 'engine', 'status', 'test', 'part', 'limit', 'project', 'playground', 'resume',
    'max-fails', 'cert-out', 'export-prebuild', 'import-prebuild',
  ]);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      const name = a.slice(2, eq < 0 ? undefined : eq);
      if (eq >= 0) flags[name] = a.slice(eq + 1);
      else if (valueFlags.has(name) && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) flags[name] = argv[++i];
      else flags[name] = true;
      if (valueFlags.has(name) && (flags[name] === true || flags[name] === '')) throw new Error(`--${name} requires a value.`);
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

function cmdHelp() {
  process.stdout.write(
    `TLX11_HELP|cmd=node scripts/exam.mjs|pillars=${PILLARS.length}|engines=${ENGINES.length}|tests=${TEST_REGISTRY.length}|locks=${CROSS_SOLVER_LOCKS.length}|solvers=48\n` +
    `USAGE|node scripts/exam.mjs --unit=<id> [--subview=<N>] [--check] [--verbose] [--progress]\n` +
    `CHECK|--check runs EXAM for iteration, with scoped runtime validation and zero certificate or deployment writes.\n` +
    `USAGE|node scripts/exam.mjs --all-units | --playground=<file.tlx11.json> | setup | selftest | cert-status [--unit=<id> [--subview=<N>]] | cert-verify --unit=<id> [--subview=<N>] | list\n` +
    `QUERY|query <runId> [--engine=EX05,EX21] [--status=FAIL,WARN] [--part=<text>] [--test=T062,T068] [--limit=20] [--json]. JSON emits NDJSON on stdout and the summary on stderr. Use --limit=0 for all matches.\n` +
    `EXIT|0=PASS_RECEIPT_V11CERT|1=ERR|2=FAIL|3=WARN|4=INVARIANT_MISMATCH|5=SOLVER_MISSING\n`
  );
}

const TLX_RUNS_BASE = process.env.FLOW_TLX_RUNS_DIR || (process.env.FLOW_AGENT_WS ? path.join(process.env.FLOW_AGENT_WS, 'tlx_runs') : '/tmp/tlx_runs');

function resolveQueryDbPath(runId) {
  if (!runId) return '';
  if (runId.endsWith('.ndjson')) return runId;
  for (const r of getCandidateRunsRoots(TLX_RUNS_BASE)) {
    const cand = path.join(r, runId, 'results.ndjson');
    if (fs.existsSync(cand)) return cand;
  }
  return path.join(TLX_RUNS_BASE, runId, 'results.ndjson');
}

function cmdQuery(runId, flags) {
  const asJson = flags.json === true || flags.json === 'true';
  const dbPath = resolveQueryDbPath(runId);
  if (!dbPath || !fs.existsSync(dbPath)) {
    (asJson ? process.stderr : process.stdout).write(`TLX1_QUERY_ERR|missing=${dbPath || runId || '<runId>'}\n`);
    return EXIT_ERROR;
  }
  const limit = flags.limit === undefined ? 20 : Number(flags.limit);
  if (!Number.isSafeInteger(limit) || limit < 0 || (flags.limit !== undefined && !/^\d+$/.test(flags.limit))) {
    throw new Error('--limit must be a nonnegative integer. Use 0 for all matches.');
  }
  const lines = fs.readFileSync(dbPath, 'utf8').split(/\r?\n/);
  const filters = Object.fromEntries(['test', 'engine', 'status'].map((key) => [
    key, flags[key] ? new Set(String(flags[key]).toUpperCase().split(',').map((value) => value.trim()).filter(Boolean)) : null,
  ]));
  const output = [];
  const partQuery = flags.part?.toLowerCase();
  let matched = 0;
  for (const [i, line] of lines.entries()) {
    if (!line.trim()) continue;
    let r;
    try { r = JSON.parse(line); } catch { throw new Error(`Malformed EXAM results at ${dbPath}:${i + 1}.`); }
    if (r?.kind !== 'T') continue;
    if (filters.test && !filters.test.has(r.id)) continue;
    if (filters.engine && !filters.engine.has(r.engine)) continue;
    if (filters.status && !filters.status.has(r.status)) continue;
    if (partQuery && !(Array.isArray(r.parts) && r.parts.some((p) => String(p).toLowerCase().includes(partQuery)))) continue;
    matched++;
    if (limit > 0 && output.length >= limit) continue;
    if (asJson) {
      output.push(JSON.stringify(r));
    } else {
      const parts = Array.isArray(r.parts) && r.parts.length ? `|p=${r.parts.slice(0, 3).join(':')}` : '';
      output.push(`Q|${r.id}|${r.engine}|${r.status}|sev=${r.sev || '-'}|m=${r.metric || '-'}:${r.actual}${r.op || ''}${r.limit}${parts}`);
    }
  }
  if (output.length) process.stdout.write(output.join('\n') + '\n');
  (asJson ? process.stderr : process.stdout).write(`TLX1_QUERY_END|shown=${output.length}|matched=${matched}|db=${dbPath}${matched > output.length ? '|hint=pass --limit=0 for all matches' : ''}\n`);
  return EXIT_PASS;
}

function selectEngines(flags) {
  let list = [...ENGINES];
  let fullRun = true;
  if (flags.only) {
    const want = new Set(String(flags.only).split(',').map((s) => s.trim().toUpperCase()));
    // Automatically pull in required DAG dependencies so partial runs never starve
    const expanded = new Set(want);
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of [...expanded]) {
        const eng = ENGINES.find((e) => e.id === id);
        for (const d of eng?.deps || []) {
          if (!expanded.has(d)) { expanded.add(d); changed = true; }
        }
      }
    }
    list = ENGINES.filter((e) => expanded.has(e.id));
    fullRun = list.length === ENGINES.length;
  } else if (flags.pillar) {
    const wantP = new Set(String(flags.pillar).split(',').map((s) => s.trim().toUpperCase()));
    const wantE = new Set(ENGINES.filter((e) => wantP.has(e.pillar)).map((e) => e.id));
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of [...wantE]) {
        const eng = ENGINES.find((e) => e.id === id);
        for (const d of eng?.deps || []) {
          if (!wantE.has(d)) { wantE.add(d); changed = true; }
        }
      }
    }
    list = ENGINES.filter((e) => wantE.has(e.id));
    fullRun = list.length === ENGINES.length;
  }
  return { list, fullRun };
}

async function runSingleTarget({ ir, flags, runId, runDir, envCheck, inputTreeSha = null, repositoryChecks = {} }) {
  const t0 = performance.now();
  const { list: selectedEngines, fullRun } = selectEngines(flags);
  if (selectedEngines.length === 0) throw new Error('No EXAM engines match the requested selection.');
  const checkOnly = Boolean(flags.check || flags.resume || flags.only || flags.pillar);
  const ctx = {
    ir,
    outputs: {},
    cache: {},
    repositoryChecks,
    opts: {
      skipChrome: Boolean(flags['skip-chrome']),
      skipRepoChecks: Boolean(flags['skip-repo']),
      checkOnly,
    },
  };

  const engineResults = await runEngineDag({
    engines: selectedEngines,
    runners: RUNNERS,
    ctx,
    runDir,
    resume: Boolean(flags.resume),
    progressLog: Boolean(flags.progress),
  });

  const allTests = [];
  for (const er of Object.values(engineResults)) {
    for (const tr of er.tests || []) allTests.push(tr);
  }
  const crossLocks = evaluateCrossSolverLocks(ir, engineResults);
  const durationSec = (performance.now() - t0) / 1000;
  if (inputTreeSha && computeTreeFingerprint(REPO_ROOT) !== inputTreeSha) {
    throw new Error('The working tree changed during EXAM. Rerun after the edits finish.');
  }

  const rep = emitTlx1Report({
    ir,
    runId,
    runDir,
    engineResults,
    testResults: allTests,
    crossLocks,
    durationSec,
    fullRun: fullRun && !flags['skip-chrome'] && !flags['skip-repo'],
    checkOnly,
    solversReady: envCheck.ready,
    solversTotal: envCheck.total,
    maxFails: flags['max-fails'] !== undefined ? Number(flags['max-fails']) : undefined,
    verbose: Boolean(flags.verbose),
    certOutPath: flags['cert-out'] || null,
  });

  process.stdout.write(rep.formatted);
  return rep;
}

async function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2));
  const sub = pos[0] || '';

  if (flags.help || flags.h || sub === 'help') {
    cmdHelp();
    process.exit(EXIT_PASS);
  }
  if (sub && !['setup', 'list', 'cert-status', 'cert-verify', 'query', 'selftest'].includes(sub)) {
    throw new Error(`Unknown EXAM command "${sub}". See flow exec exam --help.`);
  }
  if (flags.publish && (flags.check || flags.resume || flags['all-units'] || flags.project || flags.playground
    || flags.only || flags.pillar || flags['skip-chrome'] || flags['skip-repo'] || flags['cert-out'])) {
    throw new Error('--publish requires a fresh, complete EXAM for one registered unit.');
  }

  if (sub === 'setup') {
    if (flags['verify-only'] || flags.verify) {
      const sv = assertAllSolversReady();
      const readyCnt = sv.ready ?? sv.okCount ?? (sv.total - sv.missing.length);
      process.stdout.write(`TLX11_SOLVERS|ready=${readyCnt}/${sv.total}|missing=${sv.missing.length}|status=${sv.ok ? 'READY' : 'MISSING'}\n`);
      if (!sv.ok) process.stdout.write(`MISSING|${sv.missing.join(',')}\n`);
      process.exit(sv.ok ? EXIT_PASS : EXIT_SOLVER_MISSING);
    }
    const sArgs = [path.join(REPO_ROOT, 'scripts/exam_setup.sh')];
    if (flags['force-rebuild']) sArgs.push('--force-rebuild');
    if (flags['skip-apt']) sArgs.push('--skip-apt');
    if (flags['export-prebuild']) sArgs.push(`--export-prebuild=${flags['export-prebuild']}`);
    if (flags['import-prebuild']) sArgs.push(`--import-prebuild=${flags['import-prebuild']}`);
    const r = spawnSync('bash', sArgs, { stdio: 'inherit' });
    process.exit(r.status ?? 1);
  }

  if (flags.project) {
    const { runRealArtifactDirectChecks } = await import('./exam/real_artifact_loader.mjs');
    const res = runRealArtifactDirectChecks(String(flags.project));
    if (res.error) {
      process.stdout.write(`TLX11_REAL|status=ERR|msg=${res.error}\n`);
      process.exit(EXIT_ERROR);
    }
    process.stdout.write(
      `TLX11_REAL|project=${res.projectId}|mode=${res.verificationMode}|complete=${res.complete ? 1 : 0}|missing=${res.missingArtifacts.join(',') || 'none'}|sha=${res.bundleSha256.slice(0, 16)}\n`
    );
    for (const [dom, info] of Object.entries(res.domains)) {
      process.stdout.write(`REAL_DOM|${dom}|status=${info.status}|detail=${JSON.stringify(info)}\n`);
    }
    process.exit(res.ok ? EXIT_PASS : 2);
  }

  if (sub === 'list') {
    const units = discoverRegisteredUnits(REPO_ROOT).map((u) => `${u.unitId}:${u.declaredPartCount}`).join(',');
    process.stdout.write(`TLX11_LIST|pillars=${PILLARS.length}|engines=${ENGINES.length}|tests=${TEST_REGISTRY.length}|locks=${CROSS_SOLVER_LOCKS.length}|solvers=48|units=${units}\n`);
    for (const e of ENGINES) {
      const nT = TEST_REGISTRY.filter((t) => t.engine === e.id).length;
      process.stdout.write(`ENG|${e.id}|${e.pillar}|t=${nT}|sv=${e.solvers.join('+')}|${e.name}\n`);
    }
    process.exit(EXIT_PASS);
  }

  if (sub === 'cert-status') {
    let certTargets = listExamTargets(REPO_ROOT);
    if (flags.subview !== undefined && !flags.unit) throw new Error('--subview needs --unit.');
    if (flags.unit) {
      const target = selectUnitView(REPO_ROOT, flags.unit, flags.subview, { certifiable: true });
      certTargets = certTargets.filter((t) => t.unitId === target.unitId && (target.subView == null || t.certKey === target.certKey));
    }
    let certCount = 0;
    const detailRows = [];
    const revokedRows = [];
    const unverifiedKeys = [];
    const verboseCert = Boolean(flags.verbose);
    for (const t of certTargets) {
      const cp = path.join(CERT_DIR, `${t.certKey}.v1_1.cert.json`);
      if (fs.existsSync(cp)) {
        try {
          const c = JSON.parse(fs.readFileSync(cp, 'utf8'));
          const chk = verifyV11CertificateAgainstScene(c, null, { checkKernel: true });
          if (chk.valid && c.status === 'CERTIFIED') {
            certCount++;
            detailRows.push(`CERT|u=${t.certKey}|status=CERTIFIED|cert=${c.certId}|at=${c.issuedAt}`);
          } else {
            const line = `CERT|u=${t.certKey}|status=${chk.status}|reason=${chk.reason}`;
            detailRows.push(line);
            revokedRows.push(line);
          }
        } catch {
          const line = `CERT|u=${t.certKey}|status=REVOKED_CORRUPT`;
          detailRows.push(line);
          revokedRows.push(line);
        }
      } else {
        unverifiedKeys.push(t.certKey);
        if (verboseCert) detailRows.push(`CERT|u=${t.certKey}|status=UNVERIFIED`);
      }
    }
    if (!verboseCert && unverifiedKeys.length > 0) {
      detailRows.push(`UNVERIFIED(${unverifiedKeys.length})|${unverifiedKeys.join(',')}`);
    }
    const header = `TLX11_CERT_STATUS|certified=${certCount}/${certTargets.length}|revoked=${revokedRows.length}|unverified=${unverifiedKeys.length}`;
    process.stdout.write(`${header}${detailRows.length ? `\n${detailRows.join('\n')}` : ''}\n`);
    process.exitCode = EXIT_PASS;
    return;
  }

  if (sub === 'cert-verify') {
    const unitId = flags.unit || pos[1] || 'welcome';
    const { subView, certKey } = selectUnitView(REPO_ROOT, unitId, flags.subview, { certifiable: true });
    const cp = path.join(CERT_DIR, `${certKey}.v1_1.cert.json`);
    if (!fs.existsSync(cp)) {
      process.stdout.write(`V11_CERT_VERIFY|u=${certKey}|status=UNVERIFIED|valid=0\n`);
      process.exit(EXIT_PASS);
    }
    const env = assertAllSolversReady();
    if (!env.ok) {
      process.stdout.write(`V11_CERT_VERIFY|u=${certKey}|status=NEEDS_SOLVERS|ready=${env.ready}/${env.total}|fix=flow exec exam setup\n`);
      process.exitCode = EXIT_SOLVER_MISSING;
      return;
    }
    const cert = JSON.parse(fs.readFileSync(cp, 'utf8'));
    const runDir = path.join(TLX_RUNS_BASE, `cert_verify_${certKey}_${Date.now()}`);
    const ir = await compileUnitIr(unitId, { runDir, allTiers: true, subView });
    const chk = verifyV11CertificateAgainstScene(cert, ir, { checkKernel: true });
    if (!chk.valid) {
      revokeUnitCertificate(certKey, chk.reason);
      process.stdout.write(`V11_CERT_VERIFY|u=${certKey}|status=${chk.status}|valid=0|revoked=1|reason=${chk.reason}\n`);
      process.exit(2);
    }
    process.stdout.write(`V11_CERT_VERIFY|u=${certKey}|status=CERTIFIED|valid=1|cert=${cert.certId}\n`);
    process.exit(EXIT_PASS);
  }

  if (sub === 'query') {
    process.exitCode = cmdQuery(pos[1] || '', flags);
    return;
  }

  if (flags['all-units'] && (flags.unit || flags.subview !== undefined)) throw new Error('--all-units and --unit/--subview are mutually exclusive.');
  const target = !sub && !flags.playground && !flags['all-units']
    ? selectUnitView(REPO_ROOT, flags.unit || 'welcome', flags.subview, { certifiable: !flags.check })
    : null;
  // Strict no-compromise gate: all 48 external solver toolchains & 6 C++17 harnesses MUST be installed!
  const envCheck = assertAllSolversReady();
  if (!envCheck.ok) {
    process.stdout.write(
      `TLX1|v=1.1|verdict=SOLVER_MISSING|sv=${envCheck.ready}/${envCheck.total}|missing=${envCheck.missing.join(',')}|fix=node scripts/exam.mjs setup\n`
    );
    process.exit(EXIT_SOLVER_MISSING);
  }

  if (sub === 'selftest') {
    const st = await runSelfTestOracle(RUNNERS);
    process.stdout.write(
      `TLX11_SELFTEST|verdict=${st.ok ? 'PASS' : 'FAIL'}|pass=${st.passed}/${st.total}|engines=${ENGINES.length}|tests=${TEST_REGISTRY.length}|locks=${CROSS_SOLVER_LOCKS.length}|dur_s=${st.durS.toFixed(2)}|sv=${envCheck.ready}/${envCheck.total}\n`
    );
    for (const f of st.failed) {
      process.stdout.write(`ST_FAIL|${f.id}|expect=${f.expect}|actual=${f.actual}|${f.detail}\n`);
    }
    process.exit(st.ok ? EXIT_PASS : 2);
  }

  if (flags.playground) {
    const bpPath = path.resolve(flags.playground);
    const runId = flags.resume || `pg_${Date.now()}`;
    const runDir = path.join(TLX_RUNS_BASE, runId);
    const ir = await compilePlaygroundIr(bpPath, { runDir });
    const certOutPath = flags['cert-out'] || bpPath.replace(/(\.tlx11|\.tlx)?\.json$/i, '.v1_1.cert.json');
    const rep = await runSingleTarget({ ir, flags: { ...flags, 'cert-out': certOutPath }, runId, runDir, envCheck });
    process.exitCode = rep.exitCode;
    return;
  }

  if (flags['all-units']) {
    if (flags.resume) throw new Error('--resume needs a single unit and run ID.');
    let worstExit = 0;
    fs.mkdirSync(TLX_RUNS_BASE, { recursive: true });
    const webDir = fs.mkdtempSync(path.join(TLX_RUNS_BASE, '.batch-web-'));
    const batch = { webDir, tree: null, checks: null };
    try {
      for (const entry of listExamTargets(REPO_ROOT)) {
        const exitCode = await runRegisteredTarget({ ...entry, flags, envCheck, batch });
        if (exitCode > worstExit) worstExit = exitCode;
      }
    } finally {
      fs.rmSync(webDir, { recursive: true, force: true });
    }
    if (!flags.check) regenerateCertificatesTs(REPO_ROOT);
    process.exitCode = worstExit;
    return;
  }

  process.exitCode = await runRegisteredTarget({ ...target, flags, envCheck });
}

async function runRegisteredTarget({ unitId, subView, certKey, flags, envCheck, batch = null }) {
  if (flags.resume && (typeof flags.resume !== 'string' || !/^[\w.-]+$/.test(flags.resume)
    || flags.resume === '.' || flags.resume === '..')) throw new Error('Pass the EXAM run ID to --resume.');
  fs.mkdirSync(TLX_RUNS_BASE, { recursive: true });
  const runDir = flags.resume ? path.join(TLX_RUNS_BASE, flags.resume) : fs.mkdtempSync(path.join(TLX_RUNS_BASE, `${certKey}_${Date.now()}_`));
  const runId = path.basename(runDir);
  const inputTreeSha = computeTreeFingerprint(REPO_ROOT);
  if (batch && batch.tree !== inputTreeSha) {
    batch.tree = inputTreeSha;
    batch.checks = { webDir: batch.webDir };
  }
  const repositoryChecks = batch
    ? (flags.check ? { webDir: batch.webDir, webBuild: batch.checks.webBuild, tsc: batch.checks.tsc } : batch.checks)
    : {};
  const resumePath = path.join(runDir, 'resume_inputs.json');
  const resumeInputs = JSON.stringify({ unitId, subView, tree: inputTreeSha, kernel: computeExamKernelSha256(REPO_ROOT) });
  if (flags.resume) {
    if (!fs.existsSync(resumePath) || fs.readFileSync(resumePath, 'utf8') !== resumeInputs) {
      throw new Error('EXAM checkpoint target or inputs changed. Start a fresh --check run.');
    }
  } else {
    fs.writeFileSync(resumePath, resumeInputs);
  }
  const certModule = path.join(REPO_ROOT, 'src/units/v1_1_certificates.gen.ts');
  const certBefore = flags.publish ? fs.readFileSync(certModule, 'utf8') : null;
  let keepWeb = false;
  try {
    const ir = await compileUnitIr(unitId, { runDir, allTiers: true, noCache: !flags.check || Boolean(flags['no-cache']), subView });
    const rep = await runSingleTarget({ ir, flags, runId, runDir, envCheck, inputTreeSha, repositoryChecks });
    if (batch && flags.check) {
      batch.checks.webBuild = repositoryChecks.webBuild;
      batch.checks.tsc = repositoryChecks.tsc;
    }
    if (flags['keep-web'] && !flags.publish && !batch && rep.exitCode === EXIT_PASS) {
      keepWeb = true;
      process.stdout.write(`WEB_CANDIDATE|run=${runId}\n`);
    }
    if (rep.exitCode !== EXIT_PASS || !flags.publish) return rep.exitCode;
    if (rep.receipt === 'NONE' || rep.certStatus !== 'CERTIFIED') throw new Error('EXAM passed without a publishable V1.1 certificate.');

    if (fs.readFileSync(certModule, 'utf8') === certBefore) {
      const dist = path.join(REPO_ROOT, 'dist');
      fs.rmSync(dist, { recursive: true, force: true });
      fs.cpSync(examWebDirectory(runDir), dist, { recursive: true });
      publishWeb(dist);
      process.stdout.write('WEB_PUBLISH|status=PASS|bundle=verified_candidate\n');
    } else {
      const build = spawnSync('npm', ['run', 'build'], { cwd: REPO_ROOT, encoding: 'utf8', timeout: 300_000 });
      if (build.status !== 0) throw new Error(`Building docs with the new certificate failed: ${(build.stderr || build.stdout || build.error?.message || '').trim().slice(0, 500)}`);
      if (build.stderr) process.stderr.write(build.stderr);
      process.stdout.write('WEB_PUBLISH|status=PASS|bundle=rebuilt_with_certificate\n');
    }
    return EXIT_PASS;
  } finally {
    if (!keepWeb) fs.rmSync(examWebDirectory(runDir), { recursive: true, force: true });
  }
}

main().catch((err) => {
  const jsonQuery = process.argv[2] === 'query' && process.argv.some((arg) => /^--json(?:=true)?$/.test(arg));
  (jsonQuery ? process.stderr : process.stdout).write(`TLX1|verdict=ERR|msg=${String(err?.message || err).replace(/\n/g, ' ')}\n`);
  process.exitCode = EXIT_ERROR;
});
