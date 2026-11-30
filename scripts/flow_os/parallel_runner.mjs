/**
 * FLOW V1.1 Speedup — CPU-Core-Aware Parallel Verification & Build Orchestrator (`parallel_runner.mjs`)
 *
 * Runs independent build checks (`tsc`, `catalog`, `validate_parts`, `dx_atlas`) and independent
 * core selftest suites (`flow`, `bg`, `dx`, `sp`, `exam`) concurrently across available CPU cores,
 * backed by `test_cache.mjs` during intermediate development runs and strictly uncached on final gates!
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { EXIT_BLOCKED, EXIT_OK } from './kernel_config.mjs';
import { computeSubsystemContentHash, lookupCachedPass, recordCachedPass } from './test_cache.mjs';
import { scrubEnv } from './solver_sandbox.mjs';
import { redactSecrets } from './security_fortress.mjs';

const CHECK_SPECS = Object.freeze({
  tsc: { bin: './node_modules/.bin/tsc', args: ['--noEmit'], mutates: false },
  catalog: { bin: 'node', args: ['scripts/generate_catalogs.mjs'], mutates: true },
  dx_atlas: { bin: 'node', args: ['scripts/dx.mjs', 'atlas', '--ai'], mutates: true },
  validate_parts: { bin: 'node', args: ['scripts/validate_parts.mjs', '--ai'], mutates: false },
  flow_selftest: { bin: 'node', args: ['scripts/flow_os/flow.mjs', 'selftest', '--raw'], mutates: false },
  bg_selftest: { bin: 'node', args: ['scripts/bg.mjs', 'selftest', '--ai'], mutates: false },
  dx_selftest: { bin: 'node', args: ['scripts/dx.mjs', 'selftest', '--ai'], mutates: false },
  sp_selftest: { bin: 'node', args: ['scripts/sp.mjs', 'selftest', '--ai'], mutates: false },
  exam_selftest: { bin: 'node', args: ['scripts/exam.mjs', 'selftest'], mutates: false },
});

const FAIL_LINE_RX = /\b(?:FAIL|ERROR|ERR|SEC_BLOCK|BLOCKED|FATAL)\b|error TS\d+:|TS\d+:|Error:|AssertionError|SyntaxError|TypeError|DOC_FAIL|SEC_FAIL|\[FAIL\]/;
const BANNER_LINE_RX = /^(?:npm notice|=+\s|-{4,}|\*{4,}|_{4,})/;

function extractDiagnosticLine(stdout, stderr, exitCode, ok) {
  const errLines = String(stderr || '').split('\n').map((l) => l.trim()).filter((l) => l && !BANNER_LINE_RX.test(l));
  const outLines = String(stdout || '').split('\n').map((l) => l.trim()).filter((l) => l && !BANNER_LINE_RX.test(l));
  if (!ok) {
    const hit = outLines.find((l) => FAIL_LINE_RX.test(l)) || errLines.find((l) => FAIL_LINE_RX.test(l)) || errLines[0] || outLines[0];
    return redactSecrets(hit || `exit=${exitCode}`).slice(0, 140);
  }
  return redactSecrets(outLines[0] || errLines[0] || 'OK').slice(0, 120);
}

function spawnStepAsync(bin, args, { cwd, env, timeoutMs = 300_000 }) {
  return new Promise((resolve) => {
    const child = spawn(bin, args, { cwd, env, shell: false, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      try { child.kill('SIGTERM'); } catch {}
    }, timeoutMs);
    child.stdout.on('data', (c) => { if (stdout.length < 1_000_000) stdout += c.toString('utf8'); });
    child.stderr.on('data', (c) => { if (stderr.length < 1_000_000) stderr += c.toString('utf8'); });
    child.on('error', (e) => { clearTimeout(timer); resolve({ status: 1, stdout, stderr: e.message }); });
    child.on('close', (code) => { clearTimeout(timer); resolve({ status: code ?? 1, stdout, stderr }); });
  });
}

/**
 * Execute a set of named verification/build jobs concurrently with bounded parallelism
 * and optional content-hash caching (STRICTLY disabled when `allowCache === false`).
 */
export async function runParallelChecks(ctx, agent, jobNames, { allowCache = false, concurrency = null } = {}) {
  const t0 = performance.now();
  const maxConc = Math.max(1, Math.min(8, Number(concurrency || os.availableParallelism?.() || os.cpus().length || 2)));
  const unknown = jobNames.filter((name) => !Object.hasOwn(CHECK_SPECS, name));
  if (!jobNames.length || unknown.length) {
    return {
      ok: false, exitCode: EXIT_BLOCKED, cacheHits: 0, elapsedMs: 0,
      results: [{ name: 'suite', ok: false, exit: 2, ms: 0, summary: `Unknown check: ${unknown.join(', ') || '(empty)'}` }],
    };
  }
  const queue = [...new Set(jobNames)];
  const results = [];
  const env = scrubEnv({ ...process.env, ...(agent?.envOverlay || {}), ...(!allowCache ? { FLOW_NO_CACHE: '1' } : {}) });
  const agentWs = agent?.agentWs || '/tmp/flow_ws/default';

  const runOne = async (name) => {
    const spec = CHECK_SPECS[name];
    const hit = lookupCachedPass(ctx.stateDir, ctx.repoRoot, name, { allowCache });
    if (hit.hit) {
      return { name, ok: true, cached: true, ms: 1, summary: `CACHE_HIT(${hit.sha.slice(0, 8)},age=${hit.ageSec}s)`, spillLog: null };
    }
    const st0 = performance.now();
    const r = await spawnStepAsync(spec.bin, spec.args, { cwd: ctx.repoRoot, env });
    const ms = Math.round(performance.now() - st0);
    const ok = r.status === 0;
    const summary = extractDiagnosticLine(r.stdout, r.stderr, r.status, ok);
    let spillLog = null;
    if (ok && hit.sha) {
      // Generated outputs belong to the cache key, so fingerprint them again after a write.
      const sha = spec.mutates ? computeSubsystemContentHash(ctx.repoRoot, name).sha : hit.sha;
      recordCachedPass(ctx.stateDir, ctx.repoRoot, name, { summary, ms, sha });
    }
    if (!ok) {
      try {
        fs.mkdirSync(agentWs, { recursive: true, mode: 0o700 });
        spillLog = path.join(agentWs, `spill_verify_${name}_${Date.now()}.log`);
        const full = redactSecrets(`# VERIFY FAIL: ${name} (exit=${r.status}, ${ms}ms)\n${r.stdout || ''}\n--- STDERR ---\n${r.stderr || ''}\n`);
        fs.writeFileSync(spillLog, full, { encoding: 'utf8', mode: 0o600 });
        try { fs.chmodSync(spillLog, 0o600); } catch {}
      } catch {
        spillLog = null;
      }
    }
    return { name, ok, cached: false, exit: r.status, ms, summary, spillLog };
  };

  // Catalog writes generated TypeScript/data used by the type and runtime checks.
  if (queue.includes('catalog')) {
    queue.splice(queue.indexOf('catalog'), 1);
    results.push(await runOne('catalog'));
    if (!results[0].ok) {
      return { ok: false, exitCode: EXIT_BLOCKED, results, cacheHits: 0, elapsedMs: Math.round(performance.now() - t0) };
    }
  }
  const resultOffset = results.length;
  let cursor = 0;
  const workers = Array.from({ length: Math.min(maxConc, queue.length) }, async () => {
    while (cursor < queue.length) {
      const idx = cursor++;
      results[resultOffset + idx] = await runOne(queue[idx]);
    }
  });
  await Promise.all(workers);

  const elapsedMs = Math.round(performance.now() - t0);
  const passed = results.filter((r) => r.ok).length;
  const cachedCnt = results.filter((r) => r.cached).length;
  const ok = passed === results.length;

  return { ok, exitCode: ok ? EXIT_OK : EXIT_BLOCKED, results, cacheHits: cachedCnt, elapsedMs };
}
