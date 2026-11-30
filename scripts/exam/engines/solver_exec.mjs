/**
 * Shared external solver executor & strict environment verifier for THE LAST EXAM V1.
 * Guarantees `/usr/bin/python3` (system apt scientific stack) and resolves OpenFOAM paths cleanly.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { scrubEnv, wrapUserNsSandbox } from '../../flow_os/solver_sandbox.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, '../../..');
export const NATIVE_BIN_DIR = path.join(REPO_ROOT, 'scripts/exam/native/bin');
export const ENGINES_DIR = __dirname;
export const SYS_PY = fs.existsSync('/usr/bin/python3') ? '/usr/bin/python3' : 'python3';
export const MANIFEST_PATH = '/tmp/tlx_env_manifest.json';

export function getNativeBin(name) {
  return path.join(NATIVE_BIN_DIR, name);
}

/**
 * Resolve OpenFOAM environment variables dynamically from Ubuntu 24.04 openfoam package.
 */
export function resolveOpenFoamEnv() {
  const candidates = [
    '/usr/lib/openfoam/openfoam1912',
    '/usr/share/openfoam',
  ];
  let foamRoot = null;
  let binDir = null;
  for (const base of candidates) {
    const bd = path.join(base, 'platforms/linux64GccDPInt32Opt/bin');
    if (fs.existsSync(path.join(bd, 'buoyantSimpleFoam'))) {
      foamRoot = base;
      binDir = bd;
      break;
    }
  }
  if (!binDir && fs.existsSync('/usr/lib/openfoam')) {
    const subdirs = fs.readdirSync('/usr/lib/openfoam');
    for (const sd of subdirs) {
      const base = path.join('/usr/lib/openfoam', sd);
      const bd = path.join(base, 'platforms/linux64GccDPInt32Opt/bin');
      if (fs.existsSync(path.join(bd, 'buoyantSimpleFoam'))) {
        foamRoot = base;
        binDir = bd;
        break;
      }
    }
  }
  const env = scrubEnv({});
  if (foamRoot && binDir) {
    const libDir = path.join(foamRoot, 'platforms/linux64GccDPInt32Opt/lib');
    env.WM_PROJECT_DIR = foamRoot;
    env.FOAM_ETC = path.join(foamRoot, 'etc');
    env.PATH = `${binDir}:${env.PATH || ''}`;
    env.LD_LIBRARY_PATH = `${libDir}:${path.join(libDir, 'dummy')}:${path.join(libDir, 'openmpi-system')}`;
  }
  return { found: Boolean(binDir), foamRoot, binDir, env };
}

export async function runExternal(cmd, args, opts = {}) {
  const timeout = (opts.timeoutSec || 180) * 1000;
  const maxBuffer = opts.maxBuffer || 32 * 1024 * 1024;
  // Scrub poison runtime vars (NODE_OPTIONS, LD_PRELOAD, PYTHONPATH) while preserving OpenFOAM lib path if explicitly constructed
  const baseEnv = opts.env ? scrubEnv(opts.env, opts.env) : scrubEnv({});
  if (opts.env?.WM_PROJECT_DIR && opts.env?.LD_LIBRARY_PATH) {
    baseEnv.LD_LIBRARY_PATH = opts.env.LD_LIBRARY_PATH;
    if (opts.env.PATH) baseEnv.PATH = opts.env.PATH;
  }
  const wrapped = opts.disableSandbox
    ? { bin: cmd, args }
    : wrapUserNsSandbox(cmd, args, {
        timeoutMs: timeout,
        allowNetwork: Boolean(opts.allowNetwork),
      });
  try {
    const { stdout, stderr } = await execFileAsync(wrapped.bin, wrapped.args, {
      cwd: opts.cwd || REPO_ROOT,
      env: baseEnv,
      timeout,
      maxBuffer,
      encoding: 'utf8',
    });
    return { ok: true, code: 0, stdout, stderr };
  } catch (err) {
    return {
      ok: false,
      code: typeof err.code === 'number' ? err.code : 1,
      stdout: err.stdout || '',
      stderr: err.stderr || String(err.message || err),
    };
  }
}

export async function runSysPyJson(scriptName, args, opts = {}) {
  const scriptPath = path.isAbsolute(scriptName)
    ? scriptName
    : path.join(ENGINES_DIR, scriptName);
  const res = await runExternal(SYS_PY, [scriptPath, ...args], opts);
  if (!res.ok) {
    throw new Error(`Python solver ${scriptName} failed (code=${res.code}): ${(res.stderr || res.stdout).slice(0, 600)}`);
  }
  const trimmed = res.stdout.trim();
  const lastBrace = trimmed.lastIndexOf('}');
  const firstBrace = trimmed.indexOf('{');
  if (firstBrace < 0 || lastBrace < firstBrace) {
    throw new Error(`Python solver ${scriptName} emitted non-JSON output: ${trimmed.slice(0, 300)}`);
  }
  return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
}

export function loadEnvManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch {
    return null;
  }
}

export const REQUIRED_SOLVER_COUNT = 48;
export const NATIVE_SOLVERS = Object.freeze({
  native_cgal: 'cgal_geom_kernel',
  native_fcl: 'fcl_ccd_router',
  native_bullet_ode: 'bullet_ode_multibody',
  native_occt: 'occt_step_analyzer',
  native_dart: 'dart_kinematics_dynamics',
  native_spectral_gts: 'spectral_gts_nlopt',
});

export function assertAllSolversReady(repoRoot = REPO_ROOT) {
  const m = loadEnvManifest();
  const solvers = Object.entries(m?.solvers || {});
  const missing = new Set(solvers.filter(([, probe]) => !probe?.ok).map(([id]) => id));
  const nativeDir = path.join(repoRoot, 'scripts/exam/native');
  for (const [id, name] of Object.entries(NATIVE_SOLVERS)) {
    if (!m?.solvers?.[id]?.ok) continue;
    try {
      fs.accessSync(path.join(nativeDir, 'bin', name), fs.constants.X_OK);
      const inputs = crypto.createHash('sha256')
        .update(fs.readFileSync(path.join(nativeDir, 'src', `${name}.cpp`)))
        .update(fs.readFileSync(path.join(nativeDir, 'src/tlxm_reader.hpp'))).digest('hex');
      if (fs.readFileSync(path.join(nativeDir, 'bin', `.${name}.inputs.sha256`), 'utf8').trim() !== inputs) missing.add(id);
    } catch {
      missing.add(id);
    }
  }
  const ready = solvers.length - missing.size;
  const total = Math.max(REQUIRED_SOLVER_COUNT, solvers.length);
  const ok = Boolean(m?.all_ready) && solvers.length >= REQUIRED_SOLVER_COUNT && ready === total;
  if (!m) missing.add('manifest_missing');
  else if (solvers.length < REQUIRED_SOLVER_COUNT) missing.add(`need_${REQUIRED_SOLVER_COUNT}_solvers`);
  return { ok, ready, total, missing: [...missing] };
}
