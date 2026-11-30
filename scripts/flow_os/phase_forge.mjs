/**
 * FLOW OS 1.1 — Universal Phase Introspection & Deterministic 3D CAD Space Forge (`phase_forge.mjs`)
 *
 * Eliminates 20–35 manual exploration & boilerplate wiring turns when adding new exhibits, volumes,
 * process stages, standalone modes, or existing-unit part groups:
 *   - `flow forge inspect --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--unit=<U>]`
 *       Read-only (<150ms, <=350 tok): live phase inventory, next subView/vol/prefix, exact permit & command.
 *   - `flow forge create --phase=<P> --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--subtitle="<Sub>"]
 *       [--unit=<U>] [--parts-spec="<id1,id2,...>"] [--dry-run]`
 *       0-LLM-token deterministic scaffolding: creates valid seated V2/V3 3D CAD space (0 clash, 0 float,
 *       ResourceCache PBR only), wires declarative manifests/units/JSON/schematics/UI/registry, runs
 *       `catalog --sync-registry -> tsc -> validate_parts -> doc sync`, rolls back atomically on any failure,
 *       and emits exact `@FLOW_SLOT` edit targets so AI writes ONLY 3D geometry, schematics & explanations!
 *   - `flow forge selftest`
 *       Isolated `/tmp` verification across all 4 phases + SEC-05/SEC-10 security gate proof.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  EXIT_BLOCKED,
  EXIT_ERROR,
  EXIT_OK,
  EXIT_SECURITY_BLOCKED,
  atomicWriteSync,
  getGitMeta,
} from './kernel_config.mjs';
import { assertPathConfined } from './security_fortress.mjs';
import { readPermit } from './permit_manager.mjs';
import { syncTwoBooks } from './doc_sync.mjs';
import { estimateTokens } from './wire_protocol.mjs';
import {
  unitToDataFileName,
  unitToPrimaryAsmDirName,
  unitToUnitRel,
} from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';
import { refreshUnitHealthCatalog } from '../flow_adapters/sony_a7iv_cad/unit_health.mjs';

const SAFE_SLUG_RX = /^[a-z0-9][a-z0-9_]{1,31}$/;
const VALID_FORGE_PROFILES = new Set([
  'mechanical_passive',
  'optics_passive',
  'mechatronics',
  'camera_electronics',
  'sensor_fab',
]);

function buildForgeExamConfig(phase, opts = {}) {
  const defaultProfile = phase === 'standalone' ? 'mechanical_passive' : 'mechatronics';
  const requested = opts.profile ? String(opts.profile).trim() : defaultProfile;
  const domainProfile = VALID_FORGE_PROFILES.has(requested) ? requested : defaultProfile;
  const isPassive = domainProfile === 'mechanical_passive' || domainProfile === 'optics_passive';
  const hasExplicitV = opts.busV != null && Number.isFinite(Number(opts.busV));
  const defaultBusV = isPassive ? 0 : (phase === 'original' ? 18.5 : 12.0);
  const busVoltageV = hasExplicitV ? Math.max(0, Number(opts.busV)) : defaultBusV;
  return {
    domainProfile,
    busVoltageV,
    ambientC: 25,
    maxTjC: 85,
  };
}

function computeCameraFraming(specs) {
  if (!Array.isArray(specs) || specs.length === 0) {
    return { camDist: 180, camExp: 120, camTargetY: 16 };
  }
  let minY = Infinity;
  let maxY = -Infinity;
  let maxXZ = 40;
  for (const p of specs) {
    minY = Math.min(minY, p.y - p.h * 0.5);
    maxY = Math.max(maxY, p.y + p.h * 0.5);
    maxXZ = Math.max(maxXZ, p.w, p.d);
  }
  const span = Math.max(maxXZ, maxY - minY, 40);
  return {
    camDist: Math.max(120, Math.round(span * 2.4)),
    camExp: Math.max(90, Math.round(span * 1.6)),
    camTargetY: Number(((minY + maxY) * 0.5).toFixed(1)),
  };
}

function verifyAlgebraicPartStack(specs) {
  if (!Array.isArray(specs) || specs.length === 0) {
    throw new Error('Empty forged parts stack');
  }
  const boxes = specs.map((p) => ({
    id: p.id,
    minX: -p.w * 0.5,
    maxX: p.w * 0.5,
    minY: p.y - p.h * 0.5,
    maxY: p.y + p.h * 0.5,
    minZ: -p.d * 0.5,
    maxZ: p.d * 0.5,
  }));
  const sorted = [...boxes].sort((a, b) => a.minY - b.minY);
  if (Math.abs(sorted[0].minY) > 1e-5) {
    throw new Error(`Base part '${sorted[0].id}' not seated on Y=0 (minY=${sorted[0].minY})`);
  }
  let clashes = 0;
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      const a = sorted[i];
      const b = sorted[j];
      const ox = Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX);
      const oy = Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY);
      const oz = Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ);
      if (ox > 1e-6 && oy > 1e-6 && oz > 1e-6) {
        clashes++;
      }
    }
  }
  if (clashes > 0) {
    throw new Error(`Algebraic AABB clash detected (${clashes} overlapping pairs)`);
  }
  let maxGap = 0;
  for (let i = 1; i < sorted.length; i++) {
    const gap = sorted[i].minY - sorted[i - 1].maxY;
    if (gap <= 0 || gap > 0.035) {
      throw new Error(`Seated contact out of bounds between '${sorted[i - 1].id}' and '${sorted[i].id}' (gap=${gap.toFixed(4)}mm)`);
    }
    maxGap = Math.max(maxGap, gap);
  }
  return { parts: sorted.length, clashes, maxGapMm: Number(maxGap.toFixed(4)) };
}

/**
 * T4: Compute exact `:start-end` 1-indexed line range for `@FLOW_SLOT:<NAME>_START..END`
 * inside a freshly forged file so AI jumps directly to edit coordinates without scanning.
 */
function resolveFlowSlotLoc(repoRoot, relPath, slotName) {
  const abs = path.join(repoRoot, relPath);
  if (!fs.existsSync(abs)) return relPath;
  const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);
  const startToken = `@FLOW_SLOT:${slotName}_START`;
  const endToken = `@FLOW_SLOT:${slotName}_END`;
  let s = -1;
  let e = -1;
  for (let i = 0; i < lines.length; i++) {
    if (s < 0 && lines[i].includes(startToken)) s = i + 1;
    else if (s >= 0 && lines[i].includes(endToken)) {
      e = i + 1;
      break;
    }
  }
  if (s > 0 && e >= s) return `${relPath}:${s}-${e}`;
  if (s > 0) return `${relPath}:${s}-${lines.length}`;
  return `${relPath}:1-${lines.length}`;
}

function resolveJsonPrefixLoc(repoRoot, relPath, prefix) {
  const abs = path.join(repoRoot, relPath);
  if (!fs.existsSync(abs)) return relPath;
  const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);
  let first = -1;
  let last = -1;
  const needle = `"id": "${prefix}`;
  const needleCompact = `"id":"${prefix}`;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(needle) || lines[i].includes(needleCompact)) {
      if (first < 0) first = i + 1;
      last = i + 1;
    }
  }
  if (first > 0) return `${relPath}:${first}-${Math.min(lines.length, last + 20)}`;
  return `${relPath}:1-${lines.length}`;
}

export function normalizePhaseName(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'original' || s === 'orig' || s === 'exhibit') return 'original';
  if (s === 'mirai_2028' || s === 'mirai' || s === 'fh2028' || s === 'fh') return 'mirai_2028';
  if (s === 'sensor_fab' || s === 'fab' || s === 'sensorfab') return 'sensor_fab';
  if (s === 'standalone' || s === 'new' || s === 'mode') return 'standalone';
  if (s === 'existing' || s === 'unit' || s === 'group') return 'existing';
  return null;
}

function toCamelCase(slug) {
  return String(slug).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

function toPascalCase(slug) {
  const c = toCamelCase(slug);
  return c.charAt(0).toUpperCase() + c.slice(1);
}

function toKebabCase(slug) {
  return String(slug).replace(/_/g, '-');
}

function readJsonSafe(absPath) {
  if (!fs.existsSync(absPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(absPath, 'utf8'));
  } catch {
    return null;
  }
}

function parseManifestEntries(repoRoot, phase) {
  if (phase === 'original') {
    const abs = path.join(repoRoot, 'src/units/original_exhibits.ts');
    const raw = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : '';
    const subViews = [...raw.matchAll(/subView:\s*(\d+)/g)].map((m) => Number(m[1]));
    const slugs = [...raw.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
    const labels = [...raw.matchAll(/buttonLabel:\s*'([^']+)'/g)].map((m) => m[1]);
    const j = readJsonSafe(path.join(repoRoot, 'src/data/original.json'));
    const counts = new Map();
    for (const p of j?.parts || []) {
      const sv = Number(p.originalSubView ?? 1);
      counts.set(sv, (counts.get(sv) || 0) + 1);
    }
    const items = subViews.map((sv, i) => ({
      subView: sv,
      slug: slugs[i] || `exhibit_${sv}`,
      label: labels[i] || `#${String(sv).padStart(2, '0')}`,
      parts: counts.get(sv) || 0,
    }));
    const maxSv = subViews.length > 0 ? Math.max(...subViews) : 0;
    const nextSv = maxSv + 1;
    return {
      items,
      totalParts: j?.parts?.length || 0,
      nextSubView: nextSv,
      nextCode: `#${String(nextSv).padStart(2, '0')}`,
      nextPrefix: `orig-e${nextSv}-`,
      certKey: nextSv > 1 ? `original_sv${nextSv}` : 'original',
    };
  }

  if (phase === 'mirai_2028') {
    const abs = path.join(repoRoot, 'src/units/mirai_volumes.ts');
    const raw = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : '';
    const subViews = [...raw.matchAll(/subView:\s*(\d+)/g)].map((m) => Number(m[1]));
    const fhIds = [...raw.matchAll(/fhId:\s*'([^']+)'/g)].map((m) => m[1]);
    const labels = [...raw.matchAll(/label:\s*'([^']+)'/g)].map((m) => m[1]);
    const j = readJsonSafe(path.join(repoRoot, 'src/data/mirai_2028.json'));
    const counts = new Map();
    for (const p of j?.parts || []) {
      const sv = Number(p.miraiSubView ?? 1);
      counts.set(sv, (counts.get(sv) || 0) + 1);
    }
    const items = subViews.map((sv, i) => ({
      subView: sv,
      fhId: fhIds[i] || `fh${sv}`,
      label: labels[i] || `Vol.${sv}`,
      parts: counts.get(sv) || 0,
    }));
    const maxSv = subViews.length > 0 ? Math.max(...subViews) : 0;
    const nextSv = maxSv + 1;
    return {
      items,
      totalParts: j?.parts?.length || 0,
      nextSubView: nextSv,
      nextCode: `Vol.${String(nextSv).padStart(2, '0')}`,
      nextPrefix: `mirai-v${nextSv}-`,
      certKey: 'EXCL(non-EXAM)',
    };
  }

  if (phase === 'sensor_fab') {
    const abs = path.join(repoRoot, 'src/units/sensor_fab_volumes.ts');
    const raw = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : '';
    const vols = [...raw.matchAll(/vol:\s*(\d+)/g)].map((m) => Number(m[1]));
    const labels = [...raw.matchAll(/label:\s*'(Vol\.\d+)'/g)].map((m) => m[1]);
    const j = readJsonSafe(path.join(repoRoot, 'src/data/sensor_fab.json'));
    const counts = new Map();
    for (const p of j?.parts || []) {
      const v = Number(p.fabVolume ?? 0);
      counts.set(v, (counts.get(v) || 0) + 1);
    }
    const items = vols.map((v, i) => ({
      vol: v,
      label: labels[i] || `Vol.${v}`,
      parts: counts.get(v) || 0,
    }));
    const maxVol = vols.length > 0 ? Math.max(...vols) : -1;
    const nextVol = maxVol + 1;
    return {
      items,
      totalParts: j?.parts?.length || 0,
      nextSubView: nextVol,
      nextCode: `Vol.${nextVol}`,
      nextPrefix: `fab-v${nextVol}-`,
      certKey: 'EXCL(non-EXAM)',
    };
  }

  if (phase === 'standalone') {
    const regAbs = path.join(repoRoot, 'src/units/registry.ts');
    const raw = fs.existsSync(regAbs) ? fs.readFileSync(regAbs, 'utf8') : '';
    const unitIds = [...raw.matchAll(/unitId:\s*'([a-z0-9_]+)'/g)].map((m) => m[1]);
    return {
      items: unitIds,
      modeCount: unitIds.length,
      nextSubView: null,
      nextCode: 'STANDALONE',
      nextPrefix: '<slug>-',
      certKey: '<slug>',
    };
  }

  return null;
}

/**
 * 100% Read-Only Live Phase Introspection (<150ms, <=350 tok).
 */
export function inspectPhase(ctx, { phase: rawPhase, unitId = null } = {}) {
  const phase = normalizePhaseName(rawPhase || (unitId ? 'existing' : 'original'));
  if (!phase) {
    return {
      ok: false,
      exitCode: EXIT_ERROR,
      lines: [
        `FLOW1|cmd=forge:inspect|status=ERR|msg=Unknown phase '${rawPhase}'. Valid: original, mirai_2028 (fh2028), sensor_fab (fab), standalone, existing`,
      ],
    };
  }

  if (phase === 'existing') {
    const u = String(unitId || '').trim();
    if (!u) {
      return {
        ok: false,
        exitCode: EXIT_ERROR,
        lines: ['FLOW1|cmd=forge:inspect|status=ERR|msg=--phase=existing requires --unit=<unitId>'],
      };
    }
    const dataFile = unitToDataFileName(u);
    const j = readJsonSafe(path.join(ctx.repoRoot, 'src/data', dataFile));
    if (!j) {
      return {
        ok: false,
        exitCode: EXIT_ERROR,
        lines: [`FLOW1|cmd=forge:inspect|status=ERR|msg=Unit '${u}' not found at src/data/${dataFile}`],
      };
    }
    const asmDir = unitToPrimaryAsmDirName(u);
    const asmAbs = path.join(ctx.repoRoot, 'src/assemblies', asmDir);
    const tsFiles = fs.existsSync(asmAbs) ? fs.readdirSync(asmAbs).filter((f) => f.endsWith('.ts')).sort() : [];
    const lines = [
      `FLOW1|cmd=forge:inspect|status=OK|phase=existing|unit=${u}|parts=${j.parts?.length || 0}|asm_files=${tsFiles.length}`,
      `PHASE_STATE|dir=src/assemblies/${asmDir}|files=${tsFiles.slice(0, 6).join(',')}${tsFiles.length > 6 ? `,+${tsFiles.length - 6}` : ''}`,
      `PHASE_PERMIT|role=worker|cmd=node scripts/flow_os/flow.mjs permit issue --unit=${u}`,
      `PHASE_CREATE_CMD|node scripts/flow_os/flow.mjs forge create --phase=existing --unit=${u} --slug=<group_slug> --title="<Group Title>"`,
    ];
    return { ok: true, exitCode: EXIT_OK, phase, lines };
  }

  const info = parseManifestEntries(ctx.repoRoot, phase);
  const summarizeList = (arr, maxKeep = 6) => (arr.length <= maxKeep ? arr.join(', ') : `${arr.slice(0, 3).join(', ')}, ..., ${arr.slice(-3).join(', ')} (${arr.length} total)`);
  const lines = [];
  if (phase === 'original') {
    const summary = summarizeList(info.items.map((x) => `sv${x.subView}:${x.label}(${x.parts}p)`));
    lines.push(
      `FLOW1|cmd=forge:inspect|status=OK|phase=original|exhibits=${info.items.length}|total_parts=${info.totalParts}|next_subv=${info.nextSubView}|next_code=${info.nextCode}|cert_key=${info.certKey}`,
      `PHASE_STATE|existing=[${summary}]|next_id_prefix=${info.nextPrefix}*`,
      `PHASE_PERMIT|role=integrator|cmd=node scripts/flow_os/flow.mjs permit issue --role=integrator --elevate-integrator --reason="Add Original Exhibit ${info.nextCode} (subv=${info.nextSubView})"`,
      `PHASE_WIRES|creates=src/assemblies/original/<camel>Parts.ts,src/ui/schematics/<slug>Schematics.ts,blueprints/<slug>/README_BLUEPRINT.md|updates=original_exhibits.ts,original.ts,original.json,schematicsRegistry.ts,diagram_types.gen.ts`,
      `PHASE_CREATE_CMD|node scripts/flow_os/flow.mjs forge create --phase=original --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--parts-spec="base,core,cap"]`
    );
  } else if (phase === 'mirai_2028') {
    const summary = summarizeList(info.items.map((x) => `sv${x.subView}:${x.fhId}(${x.parts}p)`));
    lines.push(
      `FLOW1|cmd=forge:inspect|status=OK|phase=mirai_2028|volumes=${info.items.length}|total_parts=${info.totalParts}|next_subv=${info.nextSubView}|next_code=${info.nextCode}`,
      `PHASE_STATE|existing=[${summary}]|next_id_prefix=${info.nextPrefix}*`,
      `PHASE_PERMIT|role=integrator|cmd=node scripts/flow_os/flow.mjs permit issue --role=integrator --elevate-integrator --reason="Add MIRAI 2028 ${info.nextCode} (subv=${info.nextSubView})"`,
      `PHASE_WIRES|creates=src/assemblies/mirai2028/mirai<Pascal>Parts.ts,src/ui/schematics/<slug>Schematics.ts,reports/fh_mirai_2028/vol<NN>_<slug>.md|updates=mirai_volumes.ts,mirai_2028.ts,mirai_2028.json,schematicsRegistry.ts,diagram_types.gen.ts`,
      `PHASE_CREATE_CMD|node scripts/flow_os/flow.mjs forge create --phase=mirai_2028 --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--parts-spec="base,core,cap"]`
    );
  } else if (phase === 'sensor_fab') {
    const summary = summarizeList(info.items.map((x) => `${x.label}(${x.parts}p)`));
    lines.push(
      `FLOW1|cmd=forge:inspect|status=OK|phase=sensor_fab|volumes=${info.items.length}|total_parts=${info.totalParts}|next_vol=${info.nextSubView}|next_code=${info.nextCode}`,
      `PHASE_STATE|existing=[${summary}]|next_id_prefix=${info.nextPrefix}*`,
      `PHASE_PERMIT|role=integrator|cmd=node scripts/flow_os/flow.mjs permit issue --role=integrator --elevate-integrator --reason="Add Sensor Fab ${info.nextCode}"`,
      `PHASE_WIRES|creates=src/assemblies/sensorFab/sensorFabVol${info.nextSubView}Parts.ts,sensorFabVol${info.nextSubView}PhysicsOverlay.ts,src/ui/schematics/<slug>Schematics.ts|updates=sensor_fab_volumes.ts,sensor_fab.ts,sensor_fab.json,schematicsRegistry.ts,diagram_types.gen.ts`,
      `PHASE_CREATE_CMD|node scripts/flow_os/flow.mjs forge create --phase=sensor_fab --slug=<slug> --title="<Title>" [--title-ja="<日本語>"]`
    );
  } else if (phase === 'standalone') {
    lines.push(
      `FLOW1|cmd=forge:inspect|status=OK|phase=standalone|registered_modes=${info.modeCount}`,
      `PHASE_STATE|modes=${info.items.join(',')}`,
      `PHASE_PERMIT|role=integrator|cmd=node scripts/flow_os/flow.mjs permit issue --role=integrator --elevate-integrator --reason="Create standalone 3D CAD mode <slug>"`,
      `PHASE_WIRES|creates=src/data/<slug>.json,src/assemblies/<slug>/<slug>Parts.ts,src/units/<slug>.ts,src/units/<slug>.pose.tsv,src/ui/schematics/<slug>Schematics.ts|updates=types.ts,registry.ts,ZeroTextControls.ts,schematicsRegistry.ts,diagram_types.gen.ts`,
      `PHASE_CREATE_CMD|node scripts/flow_os/flow.mjs forge create --phase=standalone --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--subtitle="<Sub>"]`
    );
  }

  return { ok: true, exitCode: EXIT_OK, phase, info, lines };
}

function parsePartsSpec(rawSpec, prefix, titleJa, extraFields = {}) {
  const defaults = [
    { suffix: 'base-plate', label: `${titleJa} ベースフレーム`, w: 80, h: 6, d: 60, y: 3, exp: [0, -18, 0], mat: 'anodizedBlackAl', swatch: '#334155' },
    { suffix: 'core-module', label: `${titleJa} コアユニット`, w: 56, h: 24, d: 42, y: 18.03, exp: [0, 12, 0], mat: 'titanium', swatch: '#38bdf8' },
    { suffix: 'top-cover', label: `${titleJa} トップカバー`, w: 60, h: 5, d: 46, y: 32.56, exp: [0, 36, 0], mat: 'chassisMg', swatch: '#94a3b8' },
  ];

  if (!rawSpec) {
    return defaults.map((p, i) => ({
      id: `${prefix}${p.suffix}`,
      diagramType: `${prefix.replace(/-/g, '_')}${p.suffix.replace(/-/g, '_')}`,
      order: i + 1,
      ...p,
      extraFields,
    }));
  }

  let items = null;
  const trimmed = String(rawSpec).trim();
  if (trimmed.startsWith('[')) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr) && arr.length > 0) items = arr;
    } catch {
      // fall back to CSV
    }
  }
  if (!items) {
    items = trimmed.split(',').map((s) => s.trim()).filter(Boolean).map((name) => ({ suffix: name.toLowerCase().replace(/[^a-z0-9-]/g, '-') }));
  }

  let cursorY = 0;
  return items.slice(0, 24).map((raw, i) => {
    const suffix = String(raw.suffix || raw.id || `part-${i + 1}`).replace(/[^a-z0-9-]/g, '-');
    const id = suffix.startsWith(prefix) ? suffix : `${prefix}${suffix}`;
    const w = Number(raw.w || (i === 0 ? 80 : 54));
    const h = Number(raw.h || (i === 0 ? 6 : 16));
    const d = Number(raw.d || (i === 0 ? 60 : 40));
    const centerY = Number(raw.y ?? (cursorY + h * 0.5));
    cursorY = centerY + h * 0.5 + 0.03; // strictly 0.03mm seated (<=0.08mm EX02, >0mm EX01 0-clash!)
    return {
      id,
      diagramType: id.replace(/-/g, '_'),
      order: i + 1,
      label: String(raw.label || raw.title || `${titleJa} ${suffix}`),
      w,
      h,
      d,
      y: Number(centerY.toFixed(3)),
      exp: Array.isArray(raw.exp) && raw.exp.length === 3 ? raw.exp : [0, i === 0 ? -18 : i * 20, 0],
      mat: String(raw.mat || (i === 0 ? 'anodizedBlackAl' : i % 2 === 1 ? 'titanium' : 'chassisMg')),
      swatch: String(raw.swatch || (i === 0 ? '#334155' : i % 2 === 1 ? '#38bdf8' : '#94a3b8')),
      extraFields,
    };
  });
}

function buildJsonPartEntries(specs, subsystem, baseOrder = 1) {
  return specs.map((p, idx) => ({
    id: p.id,
    order: baseOrder + idx,
    swatchColor: p.swatch,
    groupKey: subsystem,
    assembledPos: [0, p.y, 0],
    explodeOffset: p.exp,
    ...(subsystem === 'sensor_fab' ? { standaloneOnly: true } : {}),
    ...p.extraFields,
    title: p.label,
    subtitle: `${p.id} — V2/V3 3D CAD パーツ（@FLOW_SLOT:PARTS_JSON にて詳細化）`,
    category: subsystem,
    plainAnalogy: `${p.label}の役割と構造をわかりやすく示すスターターモデルです。`,
    summary: `${p.label}のスターター構造（寸法 ${p.w}x${p.h}x${p.d}mm、着地済 0.03mm クリアランス）。`,
    opticsAndPhysics: [
      `機械配置: 基準面 Y=${(p.y - p.h * 0.5).toFixed(2)}mm 〜 ${(p.y + p.h * 0.5).toFixed(2)}mm に0干渉・0浮遊で着地。`,
    ],
    nextGenInnovation: 'FLOW OS 1.1 Phase Forge により自動生成。3D形状・図説・解説を順次拡張可能。',
    specs: [
      { label: '外形寸法', value: `${p.w} × ${p.h} × ${p.d} mm` },
      { label: '材質バケット', value: p.mat },
    ],
    diagramType: p.diagramType,
  }));
}

function generateSchematicModuleSource(slug, title, specs) {
  const fnName = `render${toPascalCase(slug)}SchematicSvg`;
  const cases = specs.map(
    (p) => `    case '${p.diagramType}':\n      return wrap('<rect x="14" y="14" width="292" height="90" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><text x="26" y="42" fill="#e2e8f0" font-size="11" font-weight="700">${p.label}</text><text x="26" y="64" fill="#94a3b8" font-size="9">${p.id} (${p.w}x${p.h}x${p.d}mm)</text>');`
  ).join('\n');
  return `/**
 * Auto-forged technical schematic SVG renderer for ${title} (${slug}).
 * Replace starter boxes inside @FLOW_SLOT:SCHEMATICS with rich engineering schematics.
 */
import type { PartExplanation } from '../../assemblies/types';

export function ${fnName}(type: PartExplanation['diagramType']): string | null {
  const wrap = (body: string) =>
    \`<svg viewBox="0 0 320 118" xmlns="http://www.w3.org/2000/svg" style="font-family: ui-monospace, monospace;">\${body}</svg>\`;
  // @FLOW_SLOT:SCHEMATICS_START
  switch (type) {
${cases}
    default:
      return null;
  }
  // @FLOW_SLOT:SCHEMATICS_END
}
`;
}

function generateOriginalStudioSource(slug, title, titleJa, subtitle, subView, code, prefix, certKey, specs) {
  const constName = `${slug.toUpperCase()}_STUDIO_DEF`;
  const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const bomEntries = specs.map(
    (p) => `    {\n      cat: '${esc(p.mat)}',\n      item: '${esc(p.label)}',\n      spec: '${p.w} × ${p.h} × ${p.d} mm',\n      massG: 0,\n      priceJpy: 0,\n      partId: '${esc(p.id)}',\n    },`
  ).join('\n');

  return `/**
 * Exhibit ${code} (${title}) Blueprint Studio Content — auto-forged by FLOW OS 1.1.
 * Lazy-loaded via \`src/ui/originalStudios/registry.ts\` when \`originalSubView === ${subView}\`.
 */
import type { OriginalStudioDefinition } from './riimosE1Studio';

// @FLOW_SLOT:STUDIO_START
export const ${constName}: OriginalStudioDefinition = {
  subView: ${subView},
  badge: 'ORIGINAL ${esc(code)}',
  ariaLabel: 'Original 設計書 — ${esc(titleJa)}',
  heading: '${esc(titleJa)} — Original 実機設計ブループリント',
  subheading: '${esc(subtitle)} ／ Exhibit ${esc(code)} (${esc(slug)})',
  tabLabels: {
    principles: '設計概要・物理原理',
    bom: '構成パーツ・BOM',
    power_rl: 'EXAM V1.1 検証・製造',
  },
  bomRows: [
${bomEntries}
  ],
  principlesHtml: \`
    <div class="orig-pillars">
      <div class="orig-pillar">
        <span class="orig-pillar-k">EXHIBIT ${esc(code)}</span>
        <h3>${esc(titleJa)}</h3>
        <p>${esc(subtitle)} — 接頭辞 <code>${esc(prefix)}*</code> ／ 認証キー <code>${esc(certKey)}</code></p>
      </div>
    </div>
  \`,
  powerRlHtml: \`
    <div class="orig-card">
      <h3>THE LAST EXAM V1.1 検証 &amp; CAD出力</h3>
      <p class="orig-muted"><code>flow ship --unit=original --subview=${subView} --full-exam</code> および <code>flow export --unit=original --subview=${subView} --format=stl|glb</code> に対応。</p>
    </div>
  \`,
};
// @FLOW_SLOT:STUDIO_END
`;
}

function generateOriginalPartsSource(slug, title, subView, specs, baseOrder) {
  const fnName = `build${toPascalCase(slug)}Parts`;
  const partCalls = specs.map((p, i) => `  {
    const g = new THREE.Group();
    g.add(makeBoxMesh(${p.w}, ${p.h}, ${p.d}, mats.${p.mat} ?? mats.anodizedBlackAl));
    add('${p.id}', ${baseOrder + i}, '${p.swatch}', g, [0, ${p.y}, 0], [${p.exp.join(', ')}]);
  }`).join('\n');

  return `//@FLOW_MAP|file=src/assemblies/original/${toCamelCase(slug)}Parts.ts|unit=original|exports=${fnName}
import * as THREE from 'three';
import { CadPart } from '../types';
import { V2MaterialLibrary } from '../../core/v2_material_catalog';
import { finalizeOriginalPart, makeBoxMesh } from './originalShared';

/**
 * Original Exhibit #${String(subView).padStart(2, '0')} — ${title} (originalSubView=${subView}).
 * Forged by FLOW OS 1.1: seated at Y=0 with 0.03mm contact clearance (0 clash, 0 float).
 * Strictly use ResourceCache \`mats.*\` PBR buckets (zero direct \`new THREE.Mesh*Material\`).
 */
export function ${fnName}(
  mats: V2MaterialLibrary,
  clippingPlanes: THREE.Plane[]
): CadPart[] {
  const parts: CadPart[] = [];
  const add = (
    id: string,
    order: number,
    swatch: string,
    group: THREE.Group,
    pos: readonly [number, number, number],
    exp: readonly [number, number, number],
    edgeOp = 0.24
  ) => {
    parts.push(
      finalizeOriginalPart(
        id,
        ${subView},
        order,
        swatch,
        group,
        new THREE.Vector3(pos[0], pos[1], pos[2]),
        new THREE.Vector3(exp[0], exp[1], exp[2]),
        clippingPlanes,
        edgeOp
      )
    );
  };

  // @FLOW_SLOT:3D_GEOMETRY_START
${partCalls}
  // @FLOW_SLOT:3D_GEOMETRY_END

  return parts;
}
`;
}

function generateMiraiPartsSource(slug, title, subView, specs, baseOrder) {
  const fnName = `buildMirai${toPascalCase(slug)}Parts`;
  const partCalls = specs.map((p, i) => `  {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(${p.w}, ${p.h}, ${p.d}), mats.${p.mat} ?? mats.anodizedBlackAl);
    g.add(mesh);
    parts.push(
      finalizeMiraiPart(
        '${p.id}',
        ${subView},
        ${baseOrder + i},
        '${p.swatch}',
        g,
        new THREE.Vector3(0, ${p.y}, 0),
        new THREE.Vector3(${p.exp.join(', ')}),
        []
      )
    );
  }`).join('\n');

  return `//@FLOW_MAP|file=src/assemblies/mirai2028/mirai${toPascalCase(slug)}Parts.ts|unit=mirai_2028|exports=${fnName}
import * as THREE from 'three';
import { CadPart } from '../types';
import { V2MaterialLibrary } from '../../core/v2_material_catalog';
import { finalizeMiraiPart } from './miraiShared';

/**
 * Future History MIRAI 2028 — ${title} (miraiSubView=${subView}).
 * Forged by FLOW OS 1.1: seated starter 3D CAD geometry using ResourceCache PBR materials only.
 */
export function ${fnName}(mats: V2MaterialLibrary): CadPart[] {
  const parts: CadPart[] = [];

  // @FLOW_SLOT:3D_GEOMETRY_START
${partCalls}
  // @FLOW_SLOT:3D_GEOMETRY_END

  return parts;
}
`;
}

function generateSensorFabPartsSource(volNum, title, specs, baseOrder) {
  const fnName = `buildSensorFabVol${volNum}Parts`;
  const partCalls = specs.map((p, i) => `  {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.BoxGeometry(${p.w}, ${p.h}, ${p.d}), mats.${p.mat} ?? mats.anodizedBlackAl);
    g.add(m);
    add('${p.id}', ${baseOrder + i}, '${p.swatch}', g, [0, ${p.y}, 0], [${p.exp.join(', ')}]);
  }`).join('\n');

  return `//@FLOW_MAP|file=src/assemblies/sensorFab/sensorFabVol${volNum}Parts.ts|unit=sensor_fab|exports=${fnName}
import * as THREE from 'three';
import { CadPart } from '../types';
import { V2MaterialLibrary } from '../../core/v2_material_catalog';
import { attachCadEdges, tagPartMeshes } from '../../engine/CadHelpers';
import { lazyExplanationStub } from '../lazyExplanations';

/**
 * Sensor Manufacturing Process Vol.${volNum} — ${title} (fabVolume=${volNum}).
 * Forged by FLOW OS 1.1: seated starter 3D CAD geometry using ResourceCache PBR materials only.
 */
export function ${fnName}(mats: V2MaterialLibrary): CadPart[] {
  const parts: CadPart[] = [];
  const add = (
    id: string,
    order: number,
    swatchColor: string,
    group: THREE.Group,
    pos: readonly [number, number, number],
    exp: readonly [number, number, number]
  ) => {
    const assembledPos = new THREE.Vector3(pos[0], pos[1], pos[2]);
    const explodeOffset = new THREE.Vector3(exp[0], exp[1], exp[2]);
    group.position.copy(assembledPos);
    tagPartMeshes(group, id);
    const { meshes: interactiveMeshes, edges: edgeLines } = attachCadEdges(group, [], 26, 0.22);
    parts.push({
      id,
      subsystem: 'sensor_fab',
      fabVolume: ${volNum},
      order,
      swatchColor,
      group,
      assembledPos,
      explodeOffset,
      interactiveMeshes,
      edgeLines,
      explanation: lazyExplanationStub(id),
    });
  };

  // @FLOW_SLOT:3D_GEOMETRY_START
${partCalls}
  // @FLOW_SLOT:3D_GEOMETRY_END

  return parts;
}
`;
}

function generateSensorFabOverlaySource(volNum, title) {
  const fnName = `createSensorFabVol${volNum}PhysicsOverlay`;
  return `//@FLOW_MAP|file=src/assemblies/sensorFab/sensorFabVol${volNum}PhysicsOverlay.ts|unit=sensor_fab|exports=${fnName}
import * as THREE from 'three';
import { CadPart } from '../types';

export function ${fnName}(_clippingPlanes: THREE.Plane[]) {
  const overlayGroup = new THREE.Group();
  overlayGroup.name = 'sensor-fab-vol${volNum}-overlay';
  const explodeGuides = new THREE.Group();
  explodeGuides.userData.__isExplodeGuides = true;

  // @FLOW_SLOT:PHYSICS_OVERLAY_START (${title})
  // Add process-flow animations here using zero-GC preallocated vectors.
  // @FLOW_SLOT:PHYSICS_OVERLAY_END

  return {
    overlayGroup,
    explodeGuides,
    setVisible: (visible: boolean) => {
      overlayGroup.visible = visible;
    },
    updateGuides: (_explodeFactor: number, visible: boolean, _parts: CadPart[]) => {
      explodeGuides.visible = visible;
    },
    update: (_elapsed: number, _explodeFactor: number, _physicsActive: boolean, _parts: CadPart[]) => {},
  };
}
`;
}

function generateStandalonePartsSource(slug, title, specs) {
  const fnName = `build${toPascalCase(slug)}Parts`;
  const partCalls = specs.map((p, i) => `  {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.BoxGeometry(${p.w}, ${p.h}, ${p.d}), mats.${p.mat} ?? mats.anodizedBlackAl);
    g.add(m);
    add('${p.id}', ${i + 1}, '${p.swatch}', g, [0, ${p.y}, 0], [${p.exp.join(', ')}]);
  }`).join('\n');

  return `//@FLOW_MAP|file=src/assemblies/${slug}/${slug}Parts.ts|unit=${slug}|exports=${fnName}
import * as THREE from 'three';
import { CadPart } from '../types';
import { V2MaterialLibrary } from '../../core/v2_material_catalog';
import { attachCadEdges, tagPartMeshes } from '../../engine/CadHelpers';
import { lazyExplanationStub } from '../lazyExplanations';

/**
 * Standalone 3D CAD Unit — ${title} (${slug}).
 * Forged by FLOW OS 1.1: seated at Y=0 with 0.03mm contact clearance (0 clash, 0 float).
 */
export function ${fnName}(
  mats: V2MaterialLibrary,
  clippingPlanes: THREE.Plane[]
): CadPart[] {
  const parts: CadPart[] = [];
  const add = (
    id: string,
    order: number,
    swatchColor: string,
    group: THREE.Group,
    pos: readonly [number, number, number],
    exp: readonly [number, number, number]
  ) => {
    const assembledPos = new THREE.Vector3(pos[0], pos[1], pos[2]);
    const explodeOffset = new THREE.Vector3(exp[0], exp[1], exp[2]);
    group.position.copy(assembledPos);
    tagPartMeshes(group, id);
    const { meshes: interactiveMeshes, edges: edgeLines } = attachCadEdges(group, clippingPlanes, 26, 0.24);
    parts.push({
      id,
      subsystem: '${slug}',
      order,
      swatchColor,
      group,
      assembledPos,
      explodeOffset,
      interactiveMeshes,
      edgeLines,
      explanation: lazyExplanationStub(id),
    });
  };

  // @FLOW_SLOT:3D_GEOMETRY_START
${partCalls}
  // @FLOW_SLOT:3D_GEOMETRY_END

  return parts;
}
`;
}

function generateStandaloneUnitSource(slug, title) {
  const pascal = toPascalCase(slug);
  const fnName = `create${pascal}Unit`;
  const builderName = `build${pascal}Parts`;
  return `import unitJson from '../data/${slug}.json';
import { ${builderName} } from '../assemblies/${slug}/${slug}Parts';
import { OptimizedUnit, UnitMeta, UnitPartMeta } from '../core/unit_contract';
import { CompiledV2Unit } from '../core/v2_unit_compiler';

const META: UnitMeta = {
  unitId: unitJson.unitId,
  version: unitJson.version,
  nameJa: unitJson.nameJa,
  nameEn: unitJson.nameEn,
  declaredPartCount: unitJson.declaredPartCount,
  parts: unitJson.parts as unknown as readonly UnitPartMeta[],
};

/**
 * ${title} (${slug}) — V2/V3 Optimized Standalone Unit (Forged by FLOW OS 1.1).
 */
export function ${fnName}(): OptimizedUnit {
  return new CompiledV2Unit({
    unitId: '${slug}',
    subsystem: '${slug}',
    meta: META,
    buildRaw: (mats, _quality, opts) => {
      const clippingPlanes = opts?.clippingPlanes ?? [];
      const parts = ${builderName}(mats, clippingPlanes).sort((a, b) => a.order - b.order);
      return { parts };
    },
  });
}
`;
}

function insertBeforeAnchor(fileAbs, anchorText, insertion, tracker) {
  const raw = fs.readFileSync(fileAbs, 'utf8');
  const idx = raw.indexOf(anchorText);
  if (idx < 0) {
    throw new Error(`Missing anchor '${anchorText}' in ${fileAbs}`);
  }
  const nearBefore = raw.slice(Math.max(0, idx - 600), idx);
  if (nearBefore.includes(insertion.trim())) return false;
  if (!tracker.originals.has(fileAbs)) tracker.originals.set(fileAbs, raw);
  const updated = raw.slice(0, idx) + `${insertion}\n` + raw.slice(idx);
  atomicWriteSync(fileAbs, updated);
  return true;
}

function writeNewFileTracked(fileAbs, content, tracker) {
  if (fs.existsSync(fileAbs)) {
    throw new Error(`Target file already exists: ${fileAbs}`);
  }
  fs.mkdirSync(path.dirname(fileAbs), { recursive: true });
  atomicWriteSync(fileAbs, content);
  tracker.created.push(fileAbs);
}

function rollbackTracked(tracker) {
  for (const [abs, orig] of tracker.originals.entries()) {
    try { atomicWriteSync(abs, orig); } catch {}
  }
  for (const abs of tracker.created.reverse()) {
    try { fs.rmSync(abs, { force: true }); } catch {}
  }
}

/**
 * Deterministic 0-LLM-token 3D CAD Space & Wiring Scaffolder (`flow forge create`).
 */
export async function createPhaseScaffold(ctx, agent, opts = {}) {
  const repoRoot = opts.repoRootOverride || ctx.repoRoot;
  const phase = normalizePhaseName(opts.phase);
  const slug = String(opts.slug || '').trim().toLowerCase();
  const title = String(opts.title || '').trim() || toPascalCase(slug);
  const titleJa = String(opts.titleJa || title).trim();
  const subtitle = String(opts.subtitle || `${title} — 3D CAD`).trim();
  const dryRun = Boolean(opts.dryRun);
  const targetExistingUnit = opts.unitId ? String(opts.unitId).trim() : null;

  if (!phase) {
    return { ok: false, exitCode: EXIT_ERROR, lines: [`FLOW1|cmd=forge:create|status=ERR|msg=Invalid --phase '${opts.phase}'`] };
  }
  if (!SAFE_SLUG_RX.test(slug) || slug.includes('..') || slug.includes('/')) {
    return {
      ok: false,
      exitCode: EXIT_SECURITY_BLOCKED,
      lines: [
        `FLOW1|cmd=forge:create|status=SEC_BLOCK|rule=SEC05_INVALID_SLUG|slug=${slug.slice(0, 32)}|hint=Slug must match ^[a-z0-9][a-z0-9_]{1,31}$`,
      ],
    };
  }

  // Enforce SEC-10 Edit Permit & Branch Guard unless dry-run or isolated /tmp selftest
  if (!dryRun && !opts.repoRootOverride) {
    const git = getGitMeta(repoRoot);
    if (git.branch === 'main' || git.branch === 'master') {
      return {
        ok: false,
        exitCode: EXIT_SECURITY_BLOCKED,
        lines: [
          `FLOW1|cmd=forge:create|status=SEC_BLOCK|rule=PERMIT_ON_MAIN_FORBIDDEN|branch=${git.branch}|hint=Run \`git checkout -b feat/${slug}\` first`,
        ],
      };
    }
    const permit = readPermit(ctx.stateDir, agent.agentId);
    const active = permit && !permit.corrupted && Date.parse(permit.expiresAt) > Date.now();
    const needsIntegrator = phase !== 'existing';
    if (!active || (needsIntegrator && permit.role !== 'integrator')) {
      const cmdHint = needsIntegrator
        ? `node scripts/flow_os/flow.mjs permit issue --role=integrator --elevate-integrator --reason="Forge ${phase} ${slug}"`
        : `node scripts/flow_os/flow.mjs permit issue --unit=${targetExistingUnit}`;
      return {
        ok: false,
        exitCode: EXIT_SECURITY_BLOCKED,
        lines: [
          `FLOW1|cmd=forge:create|status=SEC_BLOCK|rule=PERMIT_REQUIRED|need=${needsIntegrator ? 'integrator' : `worker:${targetExistingUnit}`}|cmd=${cmdHint}`,
        ],
      };
    }
  }

  const tracker = { originals: new Map(), created: [] };
  const slots = [];
  let verifyUnit = null;
  let verifySubView = null;
  let certKey = null;

  try {
    if (phase === 'original') {
      const info = parseManifestEntries(repoRoot, 'original');
      const sv = info.nextSubView;
      const code = `#${String(sv).padStart(2, '0')}`;
      const prefix = `orig-e${sv}-`;
      const diagPrefix = prefix.replace(/-/g, '_');
      certKey = sv > 1 ? `original_sv${sv}` : 'original';
      verifyUnit = 'original';
      verifySubView = sv;

      const jsonAbs = path.join(repoRoot, 'src/data/original.json');
      const origJson = readJsonSafe(jsonAbs);
      if (!origJson) throw new Error('Missing src/data/original.json');
      const baseOrder = (origJson.parts?.length || 0) + 1;
      const specs = parsePartsSpec(opts.partsSpec, prefix, titleJa, { originalSubView: sv });
      const newJsonParts = buildJsonPartEntries(specs, 'original', baseOrder);
      const examConfig = buildForgeExamConfig('original', opts);
      const { camDist, camExp, camTargetY } = computeCameraFraming(specs);

      const camel = toCamelCase(slug);
      const pascal = toPascalCase(slug);
      const studioConst = `${slug.toUpperCase()}_STUDIO_DEF`;
      const partsTsRel = `src/assemblies/original/${camel}Parts.ts`;
      const schemRel = `src/ui/schematics/${slug}Schematics.ts`;
      const studioRel = `src/ui/originalStudios/${camel}Studio.ts`;
      const bpRel = `blueprints/${slug}/README_BLUEPRINT.md`;

      if (dryRun) {
        return {
          ok: true,
          exitCode: EXIT_OK,
          lines: [
            `FLOW1|cmd=forge:create|status=DRY_RUN|phase=original|slug=${slug}|sv=${sv}|code=${code}|cert_key=${certKey}|profile=${examConfig.domainProfile}|bus_v=${examConfig.busVoltageV}|starter_parts=${specs.length}`,
            `FORGE_PLAN|creates=${partsTsRel},${schemRel},${studioRel},${bpRel}|updates=original_exhibits.ts,original.ts,original.json,schematicsRegistry.ts,lazyDispatch.ts,originalStudios/registry.ts,CadViewport.ts`,
          ],
        };
      }

      const partsAbs = path.join(repoRoot, partsTsRel);
      const schemAbs = path.join(repoRoot, schemRel);
      const studioAbs = path.join(repoRoot, studioRel);
      const bpAbs = path.join(repoRoot, bpRel);
      assertPathConfined(partsAbs, [repoRoot]);
      assertPathConfined(schemAbs, [repoRoot]);
      assertPathConfined(studioAbs, [repoRoot]);
      assertPathConfined(bpAbs, [repoRoot]);

      writeNewFileTracked(partsAbs, generateOriginalPartsSource(slug, title, sv, specs, baseOrder), tracker);
      writeNewFileTracked(schemAbs, generateSchematicModuleSource(slug, title, specs), tracker);
      writeNewFileTracked(
        studioAbs,
        generateOriginalStudioSource(slug, title, titleJa, subtitle, sv, code, prefix, certKey, specs),
        tracker
      );
      writeNewFileTracked(
        bpAbs,
        `# ${code} ${title} (${titleJa})\n\n<!-- @FLOW_SLOT:EXPLANATION_START -->\n- SubView: \`originalSubView = ${sv}\` (\`certKey = ${certKey}\`)\n- EXAM Profile: \`${examConfig.domainProfile}\` (\`busVoltageV = ${examConfig.busVoltageV}V\`)\n- Starter Parts: ${specs.map((p) => `\`${p.id}\``).join(', ')}\n- Add BOM, physics proofs, and real-world build documentation here.\n<!-- @FLOW_SLOT:EXPLANATION_END -->\n`,
        tracker
      );

      // Wire original_exhibits.ts
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/original_exhibits.ts'),
        '  // @FLOW_FORGE:ORIGINAL_EXHIBITS',
        `  {\n    subView: ${sv},\n    code: '${code}',\n    slug: '${slug}',\n    buttonLabel: '${code} ${title}',\n    title: '${title}',\n    tooltip: '${titleJa} — ${subtitle}（${specs.length}パーツ）',\n    idPrefix: '${prefix}',\n    certKey: '${certKey}',\n    blueprintDir: 'blueprints/${slug}',\n    hasDynamicDemo: false,\n  },`,
        tracker
      );

      // Wire original.ts
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/original.ts'),
        '// @FLOW_FORGE:ORIGINAL_IMPORTS',
        `import { build${pascal}Parts } from '../assemblies/original/${camel}Parts';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/original.ts'),
        '        // @FLOW_FORGE:ORIGINAL_BUILDERS',
        `        ...build${pascal}Parts(mats, clippingPlanes),`,
        tracker
      );

      // Wire schematicsRegistry.ts (legacy barrel + AST atlas) + lazyDispatch.ts (browser chunk split)
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '// @FLOW_FORGE:SCHEMATIC_IMPORTS',
        `import { render${pascal}SchematicSvg } from './schematics/${slug}Schematics';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '  // @FLOW_FORGE:SCHEMATIC_DISPATCH',
        `  const ${camel}Svg = render${pascal}SchematicSvg(type);\n  if (${camel}Svg) return ${camel}Svg;`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematics/lazyDispatch.ts'),
        '  // @FLOW_FORGE:LAZY_SCHEMATIC_ROUTES',
        `  {\n    test: (t) => t.startsWith('${diagPrefix}'),\n    loaders: [\n      (t) => import('./${slug}Schematics').then((m) => m.render${pascal}SchematicSvg(t)),\n    ],\n  },`,
        tracker
      );

      // Wire originalStudios/registry.ts & CadViewport.ts original subView preset
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/originalStudios/registry.ts'),
        '  // @FLOW_FORGE:ORIGINAL_STUDIO_ENTRIES',
        `  ${sv}: () => import('./${camel}Studio').then((m) => m.${studioConst}),`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/engine/CadViewport.ts'),
        '      // @FLOW_FORGE:ORIGINAL_CAMERA_PRESETS',
        `      } else if (this.originalSubView === ${sv}) {\n        d = ${camDist} + e * ${camExp};\n        target = new THREE.Vector3(0, ${camTargetY}, 0);`,
        tracker
      );

      // Wire src/data/original.json (+ examConfigBySubView)
      const origRaw = fs.readFileSync(jsonAbs, 'utf8');
      tracker.originals.set(jsonAbs, origRaw);
      origJson.examConfigBySubView = {
        ...(origJson.examConfigBySubView && typeof origJson.examConfigBySubView === 'object' ? origJson.examConfigBySubView : {}),
        [String(sv)]: examConfig,
      };
      origJson.parts = [...(origJson.parts || []), ...newJsonParts];
      origJson.declaredPartCount = origJson.parts.length;
      atomicWriteSync(jsonAbs, JSON.stringify(origJson, null, 2) + '\n');

      slots.push(
        `FORGE_SLOT|1|3D_CAD|${resolveFlowSlotLoc(repoRoot, partsTsRel, '3D_GEOMETRY')}|Edit geometry inside @FLOW_SLOT:3D_GEOMETRY_START..END (ResourceCache mats only)`,
        `FORGE_SLOT|2|PARTS_JSON|${resolveJsonPrefixLoc(repoRoot, 'src/data/original.json', prefix)}|Expand ${prefix}* parts (originalSubView=${sv}, profile=${examConfig.domainProfile})`,
        `FORGE_SLOT|3|SCHEMATICS|${resolveFlowSlotLoc(repoRoot, schemRel, 'SCHEMATICS')}|Draw bespoke SVG schematics inside @FLOW_SLOT:SCHEMATICS_START..END`,
        `FORGE_SLOT|4|EXPLANATION|${resolveFlowSlotLoc(repoRoot, bpRel, 'EXPLANATION')}|Write BOM, physics & build documentation`,
        `FORGE_SLOT|5|STUDIO|${resolveFlowSlotLoc(repoRoot, studioRel, 'STUDIO')}|Customize Blueprint Studio modal tabs & BOM rows`
      );
    } else if (phase === 'mirai_2028') {
      const info = parseManifestEntries(repoRoot, 'mirai_2028');
      const sv = info.nextSubView;
      const fhId = `fh${String(sv).padStart(2, '0')}_${slug.slice(0, 8)}`;
      const prefix = `mirai-v${sv}-`;
      const diagPrefix = prefix.replace(/-/g, '_');
      verifyUnit = 'mirai_2028';
      verifySubView = sv;
      certKey = 'EXCL';

      const jsonAbs = path.join(repoRoot, 'src/data/mirai_2028.json');
      const mJson = readJsonSafe(jsonAbs);
      if (!mJson) throw new Error('Missing src/data/mirai_2028.json');
      const baseOrder = (mJson.parts?.length || 0) + 1;
      const specs = parsePartsSpec(opts.partsSpec, prefix, titleJa, { miraiSubView: sv });
      const newJsonParts = buildJsonPartEntries(specs, 'mirai_2028', baseOrder);

      const pascal = toPascalCase(slug);
      const camel = toCamelCase(slug);
      const partsTsRel = `src/assemblies/mirai2028/mirai${pascal}Parts.ts`;
      const schemRel = `src/ui/schematics/${slug}Schematics.ts`;
      const repRel = `reports/fh_mirai_2028/vol${String(sv).padStart(2, '0')}_${slug}.md`;

      if (dryRun) {
        return {
          ok: true,
          exitCode: EXIT_OK,
          lines: [
            `FLOW1|cmd=forge:create|status=DRY_RUN|phase=mirai_2028|slug=${slug}|sv=${sv}|starter_parts=${specs.length}`,
            `FORGE_PLAN|creates=${partsTsRel},${schemRel},${repRel}|updates=mirai_volumes.ts,mirai_2028.ts,mirai_2028.json,types.ts,schematicsRegistry.ts,lazyDispatch.ts`,
          ],
        };
      }

      writeNewFileTracked(path.join(repoRoot, partsTsRel), generateMiraiPartsSource(slug, title, sv, specs, baseOrder), tracker);
      writeNewFileTracked(path.join(repoRoot, schemRel), generateSchematicModuleSource(slug, title, specs), tracker);
      writeNewFileTracked(
        path.join(repoRoot, repRel),
        `# FH MIRAI 2028 Vol.${String(sv).padStart(2, '0')} — ${title} (${titleJa})\n\n<!-- @FLOW_SLOT:EXPLANATION_START -->\n- SubView: \`miraiSubView = ${sv}\`\n- Write dual-edition (beginner & expert) future technology report here.\n<!-- @FLOW_SLOT:EXPLANATION_END -->\n`,
        tracker
      );

      insertBeforeAnchor(path.join(repoRoot, 'src/assemblies/types.ts'), '  // @FLOW_FORGE:MIRAI_IDS', `  | '${fhId}'`, tracker);
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/mirai_volumes.ts'),
        '  // @FLOW_FORGE:MIRAI_VOLUMES',
        `  {\n    subView: ${sv},\n    fhId: '${fhId}',\n    label: '${title.slice(0, 16)}',\n    tooltip: '${titleJa} — ${subtitle}（${specs.length}パーツ）',\n  },`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/mirai_2028.ts'),
        '// @FLOW_FORGE:MIRAI_IMPORTS',
        `import { buildMirai${pascal}Parts } from '../assemblies/mirai2028/mirai${pascal}Parts';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/mirai_2028.ts'),
        '        // @FLOW_FORGE:MIRAI_BUILDERS',
        `        ...buildMirai${pascal}Parts(mats),`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '// @FLOW_FORGE:SCHEMATIC_IMPORTS',
        `import { render${pascal}SchematicSvg } from './schematics/${slug}Schematics';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '  // @FLOW_FORGE:SCHEMATIC_DISPATCH',
        `  const ${camel}Svg = render${pascal}SchematicSvg(type);\n  if (${camel}Svg) return ${camel}Svg;`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematics/lazyDispatch.ts'),
        '  // @FLOW_FORGE:LAZY_SCHEMATIC_ROUTES',
        `  {\n    test: (t) => t.startsWith('${diagPrefix}'),\n    loaders: [\n      (t) => import('./${slug}Schematics').then((m) => m.render${pascal}SchematicSvg(t)),\n    ],\n  },`,
        tracker
      );

      const mRaw = fs.readFileSync(jsonAbs, 'utf8');
      tracker.originals.set(jsonAbs, mRaw);
      mJson.parts = [...(mJson.parts || []), ...newJsonParts];
      mJson.declaredPartCount = mJson.parts.length;
      atomicWriteSync(jsonAbs, JSON.stringify(mJson, null, 2) + '\n');

      slots.push(
        `FORGE_SLOT|1|3D_CAD|${resolveFlowSlotLoc(repoRoot, partsTsRel, '3D_GEOMETRY')}|Edit watchmaker 3D CAD geometry inside @FLOW_SLOT:3D_GEOMETRY_START..END`,
        `FORGE_SLOT|2|PARTS_JSON|${resolveJsonPrefixLoc(repoRoot, 'src/data/mirai_2028.json', prefix)}|Expand ${prefix}* parts (miraiSubView=${sv})`,
        `FORGE_SLOT|3|SCHEMATICS|${resolveFlowSlotLoc(repoRoot, schemRel, 'SCHEMATICS')}|Draw bespoke SVG schematics inside @FLOW_SLOT:SCHEMATICS_START..END`,
        `FORGE_SLOT|4|EXPLANATION|${resolveFlowSlotLoc(repoRoot, repRel, 'EXPLANATION')}|Write FH2028 research report & run npm run mirai:content`
      );
    } else if (phase === 'sensor_fab') {
      const info = parseManifestEntries(repoRoot, 'sensor_fab');
      const vol = info.nextSubView;
      const prefix = `fab-v${vol}-`;
      const diagPrefix = prefix.replace(/-/g, '_');
      verifyUnit = 'sensor_fab';
      verifySubView = vol;
      certKey = 'EXCL';

      const jsonAbs = path.join(repoRoot, 'src/data/sensor_fab.json');
      const fJson = readJsonSafe(jsonAbs);
      if (!fJson) throw new Error('Missing src/data/sensor_fab.json');
      const baseOrder = (fJson.parts?.length || 0) + 1;
      const specs = parsePartsSpec(opts.partsSpec, prefix, titleJa, { fabVolume: vol });
      const newJsonParts = buildJsonPartEntries(specs, 'sensor_fab', baseOrder);

      const pascal = toPascalCase(slug);
      const camel = toCamelCase(slug);
      const partsTsRel = `src/assemblies/sensorFab/sensorFabVol${vol}Parts.ts`;
      const ovRel = `src/assemblies/sensorFab/sensorFabVol${vol}PhysicsOverlay.ts`;
      const schemRel = `src/ui/schematics/${slug}Schematics.ts`;

      if (dryRun) {
        return {
          ok: true,
          exitCode: EXIT_OK,
          lines: [
            `FLOW1|cmd=forge:create|status=DRY_RUN|phase=sensor_fab|slug=${slug}|vol=${vol}|starter_parts=${specs.length}`,
            `FORGE_PLAN|creates=${partsTsRel},${ovRel},${schemRel}|updates=sensor_fab_volumes.ts,sensor_fab.ts,sensor_fab.json,schematicsRegistry.ts,lazyDispatch.ts`,
          ],
        };
      }

      writeNewFileTracked(path.join(repoRoot, partsTsRel), generateSensorFabPartsSource(vol, title, specs, baseOrder), tracker);
      writeNewFileTracked(path.join(repoRoot, ovRel), generateSensorFabOverlaySource(vol, title), tracker);
      writeNewFileTracked(path.join(repoRoot, schemRel), generateSchematicModuleSource(slug, title, specs), tracker);

      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab_volumes.ts'),
        '  // @FLOW_FORGE:SENSOR_FAB_VOLUMES',
        `  {\n    vol: ${vol},\n    label: 'Vol.${vol}',\n    titleJa: '${titleJa}',\n    stages: [\n      { id: 'v${vol}_overview', label: '全景' },\n      { id: 'v${vol}_stage1', label: '工程1' },\n    ],\n  },`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab.ts'),
        '// @FLOW_FORGE:SENSOR_FAB_IMPORTS',
        `import { buildSensorFabVol${vol}Parts } from '../assemblies/sensorFab/sensorFabVol${vol}Parts';\nimport { createSensorFabVol${vol}PhysicsOverlay } from '../assemblies/sensorFab/sensorFabVol${vol}PhysicsOverlay';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab.ts'),
        '      // @FLOW_FORGE:SENSOR_FAB_BUILD',
        `      const built${vol} = buildSensorFabVol${vol}Parts(mats);\n      for (const p of built${vol}) p.fabVolume = ${vol};`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab.ts'),
        '        // @FLOW_FORGE:SENSOR_FAB_PARTS',
        `        ...built${vol},`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab.ts'),
        '      // @FLOW_FORGE:SENSOR_FAB_OVERLAY_INIT',
        `      const overlay${vol} = createSensorFabVol${vol}PhysicsOverlay(clippingPlanes);`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/sensor_fab.ts'),
        '        // @FLOW_FORGE:SENSOR_FAB_OVERLAYS',
        `        overlay${vol},`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '// @FLOW_FORGE:SCHEMATIC_IMPORTS',
        `import { render${pascal}SchematicSvg } from './schematics/${slug}Schematics';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '  // @FLOW_FORGE:SCHEMATIC_DISPATCH',
        `  const ${camel}Svg = render${pascal}SchematicSvg(type);\n  if (${camel}Svg) return ${camel}Svg;`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematics/lazyDispatch.ts'),
        '  // @FLOW_FORGE:LAZY_SCHEMATIC_ROUTES',
        `  {\n    test: (t) => t.startsWith('${diagPrefix}'),\n    loaders: [\n      (t) => import('./${slug}Schematics').then((m) => m.render${pascal}SchematicSvg(t)),\n    ],\n  },`,
        tracker
      );

      const fRaw = fs.readFileSync(jsonAbs, 'utf8');
      tracker.originals.set(jsonAbs, fRaw);
      fJson.parts = [...(fJson.parts || []), ...newJsonParts];
      fJson.declaredPartCount = fJson.parts.length;
      atomicWriteSync(jsonAbs, JSON.stringify(fJson, null, 2) + '\n');

      slots.push(
        `FORGE_SLOT|1|3D_CAD|${resolveFlowSlotLoc(repoRoot, partsTsRel, '3D_GEOMETRY')}|Edit semiconductor process stage 3D CAD inside @FLOW_SLOT:3D_GEOMETRY_START..END`,
        `FORGE_SLOT|2|PHYSICS_OV|${resolveFlowSlotLoc(repoRoot, ovRel, 'PHYSICS_OVERLAY')}|Add zero-GC process flow overlay animations`,
        `FORGE_SLOT|3|PARTS_JSON|${resolveJsonPrefixLoc(repoRoot, 'src/data/sensor_fab.json', prefix)}|Expand ${prefix}* parts (fabVolume=${vol})`,
        `FORGE_SLOT|4|SCHEMATICS|${resolveFlowSlotLoc(repoRoot, schemRel, 'SCHEMATICS')}|Draw bespoke process schematic SVGs`
      );
    } else if (phase === 'standalone') {
      const prefix = `${toKebabCase(slug)}-`;
      const diagPrefix = prefix.replace(/-/g, '_');
      verifyUnit = slug;
      certKey = slug;
      const pascal = toPascalCase(slug);
      const camel = toCamelCase(slug);
      const specs = parsePartsSpec(opts.partsSpec, prefix, titleJa, {});
      const newJsonParts = buildJsonPartEntries(specs, slug, 1);
      const examConfig = buildForgeExamConfig('standalone', opts);
      const { camDist, camExp, camTargetY } = computeCameraFraming(specs);

      const jsonRel = `src/data/${slug}.json`;
      const partsTsRel = `src/assemblies/${slug}/${slug}Parts.ts`;
      const unitTsRel = `src/units/${slug}.ts`;
      const poseRel = `src/units/${slug}.pose.tsv`;
      const schemRel = `src/ui/schematics/${slug}Schematics.ts`;

      if (dryRun) {
        return {
          ok: true,
          exitCode: EXIT_OK,
          lines: [
            `FLOW1|cmd=forge:create|status=DRY_RUN|phase=standalone|slug=${slug}|cert_key=${certKey}|profile=${examConfig.domainProfile}|bus_v=${examConfig.busVoltageV}|starter_parts=${specs.length}`,
            `FORGE_PLAN|creates=${jsonRel},${partsTsRel},${unitTsRel},${poseRel},${schemRel}|updates=types.ts,registry.ts,ZeroTextControls.ts,schematicsRegistry.ts,lazyDispatch.ts,CadViewport.ts`,
          ],
        };
      }

      const unitDataObj = {
        unitId: slug,
        version: '1.0.0',
        nameJa: titleJa,
        nameEn: title,
        declaredPartCount: newJsonParts.length,
        examConfig,
        parts: newJsonParts,
      };
      writeNewFileTracked(path.join(repoRoot, jsonRel), JSON.stringify(unitDataObj, null, 2) + '\n', tracker);
      writeNewFileTracked(path.join(repoRoot, partsTsRel), generateStandalonePartsSource(slug, title, specs), tracker);
      writeNewFileTracked(path.join(repoRoot, unitTsRel), generateStandaloneUnitSource(slug, title), tracker);
      writeNewFileTracked(
        path.join(repoRoot, poseRel),
        `# FLOW OS 1.1 Layer G Pose Overrides for ${slug}\n# partId\tdx\tdy\tdz\trx\try\trz\n`,
        tracker
      );
      writeNewFileTracked(path.join(repoRoot, schemRel), generateSchematicModuleSource(slug, title, specs), tracker);

      insertBeforeAnchor(path.join(repoRoot, 'src/assemblies/types.ts'), '  // @FLOW_FORGE:SCALE_MODES', `  | '${slug}'`, tracker);
      insertBeforeAnchor(path.join(repoRoot, 'src/assemblies/types.ts'), '    // @FLOW_FORGE:CAD_SUBSYSTEMS', `    | '${slug}'`, tracker);
      insertBeforeAnchor(
        path.join(repoRoot, 'src/units/registry.ts'),
        '  // @FLOW_FORGE:REGISTERED_UNITS',
        `  ${slug}: {\n    unitId: '${slug}',\n    declaredPartCount: ${newJsonParts.length},\n    loadMeta: makeLazyJsonMetaLoader('${slug}', () => import('../data/${slug}.json')),\n    load: async () => (await import('./${slug}')).create${pascal}Unit(),\n  },`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/ZeroTextControls.ts'),
        '      // @FLOW_FORGE:STANDALONE_GROUP_ITEMS',
        `      { mode: '${slug}', label: '${titleJa}', sub: '${subtitle}', icon: ICONS.original },`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '// @FLOW_FORGE:SCHEMATIC_IMPORTS',
        `import { render${pascal}SchematicSvg } from './schematics/${slug}Schematics';`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematicsRegistry.ts'),
        '  // @FLOW_FORGE:SCHEMATIC_DISPATCH',
        `  const ${camel}Svg = render${pascal}SchematicSvg(type);\n  if (${camel}Svg) return ${camel}Svg;`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/ui/schematics/lazyDispatch.ts'),
        '  // @FLOW_FORGE:LAZY_SCHEMATIC_ROUTES',
        `  {\n    test: (t) => t.startsWith('${diagPrefix}'),\n    loaders: [\n      (t) => import('./${slug}Schematics').then((m) => m.render${pascal}SchematicSvg(t)),\n    ],\n  },`,
        tracker
      );
      insertBeforeAnchor(
        path.join(repoRoot, 'src/engine/CadViewport.ts'),
        '    // @FLOW_FORGE:CAMERA_PRESETS',
        `    } else if (this.mode === '${slug}') {\n      d = ${camDist} + e * ${camExp};\n      target = new THREE.Vector3(0, ${camTargetY}, 0);`,
        tracker
      );

      slots.push(
        `FORGE_SLOT|1|3D_CAD|${resolveFlowSlotLoc(repoRoot, partsTsRel, '3D_GEOMETRY')}|Edit standalone 3D CAD geometry inside @FLOW_SLOT:3D_GEOMETRY_START..END`,
        `FORGE_SLOT|2|PARTS_JSON|${resolveJsonPrefixLoc(repoRoot, jsonRel, prefix)}|Expand parts metadata & technical explanations (profile=${examConfig.domainProfile}, busV=${examConfig.busVoltageV}V)`,
        `FORGE_SLOT|3|SCHEMATICS|${resolveFlowSlotLoc(repoRoot, schemRel, 'SCHEMATICS')}|Draw bespoke SVG schematics inside @FLOW_SLOT:SCHEMATICS_START..END`,
        `FORGE_SLOT|4|UNIT_ENTRY|${resolveFlowSlotLoc(repoRoot, unitTsRel, 'UNIT_OPTIONS')}|Optional heroSpecs, dynamic rig, or physics overlay`
      );
    } else if (phase === 'existing') {
      if (!targetExistingUnit) throw new Error('--phase=existing requires --unit=<unitId>');
      const asmDir = unitToPrimaryAsmDirName(targetExistingUnit);
      const camel = toCamelCase(slug);
      const partsTsRel = `src/assemblies/${asmDir}/${camel}Parts.ts`;
      const prefix = `${toKebabCase(targetExistingUnit)}-${toKebabCase(slug)}-`;
      const specs = parsePartsSpec(opts.partsSpec, prefix, titleJa, {});
      verifyUnit = targetExistingUnit;
      certKey = targetExistingUnit;

      if (dryRun) {
        return {
          ok: true,
          exitCode: EXIT_OK,
          lines: [
            `FLOW1|cmd=forge:create|status=DRY_RUN|phase=existing|unit=${targetExistingUnit}|slug=${slug}|starter_parts=${specs.length}`,
            `FORGE_PLAN|creates=${partsTsRel}`,
          ],
        };
      }

      writeNewFileTracked(path.join(repoRoot, partsTsRel), generateStandalonePartsSource(targetExistingUnit, title, specs).replace(`unit=${targetExistingUnit}`, `unit=${targetExistingUnit}`).replace(`build${toPascalCase(targetExistingUnit)}Parts`, `build${toPascalCase(slug)}Parts`), tracker);
      slots.push(
        `FORGE_SLOT|1|3D_CAD|${resolveFlowSlotLoc(repoRoot, partsTsRel, '3D_GEOMETRY')}|Edit part group 3D CAD geometry & import into ${unitToUnitRel(targetExistingUnit)}`
      );
    }

    // Post-forge verification, health ledger refresh & SSOT auto-sync (unless skipVerify / isolated selftest)
    let verifySummary = 'skipped';
    if (!opts.skipVerify && !opts.repoRootOverride && phase !== 'existing') {
      const catalogDir = path.join(repoRoot, 'catalog');
      const generated = [
        ...fs.readdirSync(catalogDir, { recursive: true, withFileTypes: true })
          .filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath || entry.path, entry.name)),
        ...[
          `catalog/names/${verifyUnit}.txt`, `catalog/spatial/${verifyUnit}.tsv`,
          'catalog/UNIT_HEALTH.tsv', 'src/units/registry.ts', 'src/assemblies/diagram_types.gen.ts',
          'src/playground/playground_index.json', 'src/playground/playground_templates.json', 'AGENTS.md', 'README.md',
        ].map((rel) => path.join(repoRoot, rel)),
      ];
      for (const abs of new Set(generated)) {
        if (tracker.originals.has(abs) || tracker.created.includes(abs)) continue;
        if (fs.existsSync(abs)) tracker.originals.set(abs, fs.readFileSync(abs));
        else tracker.created.push(abs);
      }
      const cat = spawnSync('node', ['scripts/generate_catalogs.mjs', '--sync-registry', `--unit=${verifyUnit}`, '--ai'], { cwd: repoRoot, encoding: 'utf8', timeout: 120_000 });
      if (cat.status !== 0) throw new Error(`catalog failed: ${(cat.stderr || cat.stdout || cat.error?.message || '').slice(0, 300)}`);
      const val = spawnSync('node', ['scripts/validate_parts.mjs', `--unit=${verifyUnit}`, '--ai'], { cwd: repoRoot, encoding: 'utf8', timeout: 120_000 });
      if (val.status !== 0) throw new Error(`validate_parts failed: ${(val.stderr || val.stdout || val.error?.message || '').slice(0, 300)}`);
      const health = await refreshUnitHealthCatalog(ctx, {
        unit: verifyUnit, subView: verifyUnit === 'original' ? verifySubView : null,
      });
      if (!health.ok) throw new Error(`health refresh failed: ${health.error}`);
      await syncTwoBooks(ctx);
      verifySummary = 'catalog+tsc+validate+health+doc_sync=PASS';
    }

    const svFlag = verifySubView != null ? ` --subview=${verifySubView}` : '';
    const nextVerify = certKey && certKey !== 'EXCL'
      ? `node scripts/flow_os/flow.mjs ship --unit=${verifyUnit}${svFlag} --policy=integrator --full-exam`
      : `node scripts/flow_os/flow.mjs exec sp inspect --unit=${verifyUnit}${svFlag} --ai`;

    return {
      ok: true,
      exitCode: EXIT_OK,
      created: tracker.created.map((p) => path.relative(repoRoot, p)),
      lines: [
        `FLOW1|cmd=forge:create|status=OK|phase=${phase}|slug=${slug}|unit=${verifyUnit}${verifySubView != null ? `|sv=${verifySubView}` : ''}|cert_key=${certKey}|verify=${verifySummary}`,
        ...slots,
        `FORGE_NEXT|verify=${nextVerify}`,
      ],
    };
  } catch (err) {
    rollbackTracked(tracker);
    return {
      ok: false,
      exitCode: EXIT_BLOCKED,
      lines: [
        `FLOW1|cmd=forge:create|status=ROLLED_BACK|phase=${phase}|slug=${slug}|err=${String(err?.message || err).replace(/[\r\n|]+/g, ' ').slice(0, 220)}`,
      ],
    };
  }
}

/**
 * Isolated `/tmp` selftest proving:
 *   1. `forge inspect` (<150ms, <=350 tok) across all 4 phases
 *   2. SEC-05 path-traversal slug rejection (EXIT 6)
 *   3. All 4 phase scaffolds (`original`, `mirai_2028`, `sensor_fab`, `standalone`) with `examConfig`,
 *      `lazyDispatch.ts`, `originalStudios/`, and `CadViewport.ts` wiring
 *   4. Mathematical 0-clash + Y=0 grounding + <=0.03mm seated contact verification
 *   5. Real in-process TypeScript (`ts.createProgram`) type-check over all forged & wired TS files!
 */
export async function runForgeSelftest(ctx, agent) {
  const checks = [];
  const check = async (name, fn) => {
    try {
      const detail = await fn();
      checks.push({ name, ok: true, detail });
    } catch (err) {
      checks.push({ name, ok: false, detail: err?.message || String(err) });
    }
  };

  // 1. Live read-only inspect latency (<150ms) and token cap (<=forge budget) across all 4 phases
  await check('1_inspect_all_4_phases', () => {
    const t0 = performance.now();
    const forgeCap = Number(ctx.cfg?.budgets?.forge ?? 450);
    for (const ph of ['original', 'mirai_2028', 'sensor_fab', 'standalone']) {
      const res = inspectPhase(ctx, { phase: ph });
      if (!res.ok) throw new Error(`inspect ${ph} failed`);
      const tok = estimateTokens(res.lines.join('\n'));
      if (tok > forgeCap) throw new Error(`inspect ${ph} tok=${tok} > ${forgeCap}`);
    }
    const ms = Math.round(performance.now() - t0);
    return `4 phases ok (${ms}ms, <=${forgeCap}tok)`;
  });

  // 2. SEC-05 slug traversal rejection
  await check('2_sec05_slug_traversal_blocked', async () => {
    const res = await createPhaseScaffold(ctx, agent, { phase: 'original', slug: '../evil', title: 'Evil' });
    if (res.exitCode !== EXIT_SECURITY_BLOCKED) {
      throw new Error(`Expected EXIT 6 for ../evil, got ${res.exitCode}`);
    }
    return 'EXIT 6 SEC05_INVALID_SLUG';
  });

  // 3 + 4 + 5: Isolated /tmp scaffold, algebraic 0-clash/seat proof & real in-process TS typecheck
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'flow_forge_st_'));
  let forgedDiagTypes = [];
  let forgedTsRelPaths = [];
  try {
    await check('3_isolated_tmp_forge_all_4_phases', async () => {
      const copyList = [
        'src/units/original_exhibits.ts',
        'src/units/original.ts',
        'src/data/original.json',
        'src/units/mirai_volumes.ts',
        'src/units/mirai_2028.ts',
        'src/data/mirai_2028.json',
        'src/units/sensor_fab_volumes.ts',
        'src/units/sensor_fab.ts',
        'src/data/sensor_fab.json',
        'src/assemblies/types.ts',
        'src/assemblies/diagram_types.gen.ts',
        'src/units/registry.ts',
        'src/ui/ZeroTextControls.ts',
        'src/ui/schematicsRegistry.ts',
        'src/ui/schematics/lazyDispatch.ts',
        'src/ui/originalStudios/registry.ts',
        'src/engine/CadViewport.ts',
      ];
      for (const rel of copyList) {
        const src = path.join(ctx.repoRoot, rel);
        const dst = path.join(tmpRoot, rel);
        fs.mkdirSync(path.dirname(dst), { recursive: true });
        fs.copyFileSync(src, dst);
      }

      const origBefore = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/original.json'), 'utf8'));
      const miraiBefore = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/mirai_2028.json'), 'utf8'));
      const fabBefore = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/sensor_fab.json'), 'utf8'));
      const origNextSv = origBefore.parts.reduce((m, p) => Math.max(m, Number(p.originalSubView || 1)), 1) + 1;
      const miraiNextSv = miraiBefore.parts.reduce((m, p) => Math.max(m, Number(p.miraiSubView || 1)), 1) + 1;
      const fabNextVol = fabBefore.parts.reduce((m, p) => Math.max(m, Number(p.fabVolume ?? 0)), 0) + 1;

      const r1 = await createPhaseScaffold(ctx, agent, {
        phase: 'original', slug: 'hotaru_test', title: 'Ranper Hotaru 1', repoRootOverride: tmpRoot, skipVerify: true,
      });
      if (!r1.ok) throw new Error(`original forge failed: ${r1.lines.join(' ')}`);
      const slot1 = r1.lines.find((l) => l.startsWith('FORGE_SLOT|1|3D_CAD|')) || '';
      if (!/:\d+-\d+\|/.test(slot1)) throw new Error(`FORGE_SLOT missing :start-end range: ${slot1}`);
      const origJ = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/original.json'), 'utf8'));
      const origNewParts = origJ.parts.filter((p) => p.originalSubView === origNextSv);
      if (origNewParts.length !== 3) throw new Error(`Expected 3 sv${origNextSv} parts, got ${origNewParts.length}`);
      if (
        origJ.examConfigBySubView?.[String(origNextSv)]?.domainProfile !== 'mechatronics' ||
        origJ.examConfigBySubView?.[String(origNextSv)]?.busVoltageV !== 18.5
      ) {
        throw new Error(`original sv${origNextSv} examConfigBySubView missing or invalid`);
      }
      if (!fs.existsSync(path.join(tmpRoot, 'src/ui/originalStudios/hotaruTestStudio.ts'))) {
        throw new Error(`original sv${origNextSv} studio module not created`);
      }

      const r2 = await createPhaseScaffold(ctx, agent, {
        phase: 'mirai_2028', slug: 'quantum_optic', title: 'FH49 Quantum Optic', repoRootOverride: tmpRoot, skipVerify: true,
      });
      if (!r2.ok) throw new Error(`mirai_2028 forge failed: ${r2.lines.join(' ')}`);

      const r3 = await createPhaseScaffold(ctx, agent, {
        phase: 'sensor_fab', slug: 'logic_wafer_bond', title: 'Logic Wafer Bond', repoRootOverride: tmpRoot, skipVerify: true,
      });
      if (!r3.ok) throw new Error(`sensor_fab forge failed: ${r3.lines.join(' ')}`);

      const r4 = await createPhaseScaffold(ctx, agent, {
        phase: 'standalone', slug: 'gimbal_test', title: 'Gimbal Test', repoRootOverride: tmpRoot, skipVerify: true,
      });
      if (!r4.ok) throw new Error(`standalone forge failed: ${r4.lines.join(' ')}`);
      if (!fs.existsSync(path.join(tmpRoot, 'src/units/gimbal_test.ts'))) {
        throw new Error('standalone unit TS not created');
      }
      const saJ = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/gimbal_test.json'), 'utf8'));
      if (saJ.examConfig?.domainProfile !== 'mechanical_passive' || saJ.examConfig?.busVoltageV !== 0) {
        throw new Error(`standalone examConfig invalid: ${JSON.stringify(saJ.examConfig)}`);
      }

      const lazySrc = fs.readFileSync(path.join(tmpRoot, 'src/ui/schematics/lazyDispatch.ts'), 'utf8');
      const regStudioSrc = fs.readFileSync(path.join(tmpRoot, 'src/ui/originalStudios/registry.ts'), 'utf8');
      const vpSrc = fs.readFileSync(path.join(tmpRoot, 'src/engine/CadViewport.ts'), 'utf8');
      if (!lazySrc.includes('gimbal_testSchematics') || !lazySrc.includes('hotaru_testSchematics')) {
        throw new Error('lazyDispatch.ts not wired by forge');
      }
      if (!regStudioSrc.includes('hotaruTestStudio')) {
        throw new Error('originalStudios/registry.ts not wired by forge');
      }
      if (!vpSrc.includes("this.mode === 'gimbal_test'") || !vpSrc.includes(`this.originalSubView === ${origNextSv}`)) {
        throw new Error('CadViewport.ts camera presets not wired by forge');
      }

      const miraiJ = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/mirai_2028.json'), 'utf8'));
      const fabJ = JSON.parse(fs.readFileSync(path.join(tmpRoot, 'src/data/sensor_fab.json'), 'utf8'));
      forgedDiagTypes = [
        ...origNewParts.map((p) => p.diagramType),
        ...miraiJ.parts.filter((p) => p.miraiSubView === miraiNextSv).map((p) => p.diagramType),
        ...fabJ.parts.filter((p) => p.fabVolume === fabNextVol).map((p) => p.diagramType),
        ...saJ.parts.map((p) => p.diagramType),
      ];
      forgedTsRelPaths = [
        ...r1.created,
        ...r2.created,
        ...r3.created,
        ...r4.created,
        'src/units/original_exhibits.ts',
        'src/units/original.ts',
        'src/units/mirai_volumes.ts',
        'src/units/mirai_2028.ts',
        'src/units/sensor_fab_volumes.ts',
        'src/units/sensor_fab.ts',
        'src/assemblies/types.ts',
        'src/units/registry.ts',
        'src/ui/ZeroTextControls.ts',
        'src/ui/schematicsRegistry.ts',
        'src/ui/schematics/lazyDispatch.ts',
        'src/ui/originalStudios/registry.ts',
        'src/engine/CadViewport.ts',
      ].filter((p) => p.endsWith('.ts'));

      return `original(sv${origNextSv}+studio+examCfg)+mirai(sv${miraiNextSv})+fab(vol${fabNextVol})+standalone(passive+cam+lazy) wired cleanly`;
    });

    await check('4_algebraic_zero_clash_and_seated_contact', () => {
      const defStack = verifyAlgebraicPartStack(parsePartsSpec(null, 'test-def-', 'Default'));
      const customStack = verifyAlgebraicPartStack(parsePartsSpec('base,frame,core,optic,cap', 'test-cst-', 'Custom'));
      return `default(${defStack.parts}p,0c,gap=${defStack.maxGapMm}mm) + custom(${customStack.parts}p,0c,gap=${customStack.maxGapMm}mm)`;
    });

    await check('5_in_process_typescript_typecheck', async () => {
      const t0 = performance.now();
      const tsMod = await import('typescript');
      const ts = tsMod.default || tsMod;

      // Mirror `catalog --sync-registry` by appending forged diagramType literals into tmpRoot copy
      const diagGenAbs = path.join(tmpRoot, 'src/assemblies/diagram_types.gen.ts');
      const origDiagGen = fs.readFileSync(diagGenAbs, 'utf8');
      const extraUnion = [...new Set(forgedDiagTypes)].map((t) => `  | '${t}'`).join('\n');
      fs.writeFileSync(diagGenAbs, origDiagGen.replace(/;\s*$/, `\n${extraUnion};\n`), 'utf8');

      const cfgPath = path.join(ctx.repoRoot, 'tsconfig.json');
      const cfgRaw = ts.readConfigFile(cfgPath, (p) => fs.readFileSync(p, 'utf8'));
      const parsed = ts.parseJsonConfigFileContent(cfgRaw.config, ts.sys, tmpRoot);
      const compilerOptions = {
        ...parsed.options,
        noEmit: true,
        incremental: false,
        tsBuildInfoFile: undefined,
      };

      const resolveOverlay = (p) => {
        if (fs.existsSync(p)) return p;
        const rel = path.relative(tmpRoot, p);
        if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
          const fb = path.join(ctx.repoRoot, rel);
          if (fs.existsSync(fb)) return fb;
        }
        return p;
      };

      const baseHost = ts.createCompilerHost(compilerOptions, true);
      const overlayHost = {
        ...baseHost,
        getCurrentDirectory: () => tmpRoot,
        fileExists: (p) => baseHost.fileExists(resolveOverlay(p)),
        readFile: (p) => baseHost.readFile(resolveOverlay(p)),
        directoryExists: (p) => baseHost.directoryExists(resolveOverlay(p)),
        getDirectories: (p) => baseHost.getDirectories(resolveOverlay(p)),
        realpath: (p) => (baseHost.realpath ? baseHost.realpath(resolveOverlay(p)) : resolveOverlay(p)),
        getSourceFile: (fileName, langVer) => {
          const txt = baseHost.readFile(resolveOverlay(fileName));
          return txt !== undefined ? ts.createSourceFile(fileName, txt, langVer) : undefined;
        },
      };

      const rootNames = [...new Set(forgedTsRelPaths)].map((rel) => path.join(tmpRoot, rel));
      const program = ts.createProgram({ rootNames, options: compilerOptions, host: overlayHost });
      const diags = ts.getPreEmitDiagnostics(program);
      if (diags.length > 0) {
        const first3 = diags.slice(0, 3).map((d) => {
          const msg = ts.flattenDiagnosticMessageText(d.messageText, ' ');
          const loc = d.file ? `${path.relative(tmpRoot, d.file.fileName)}:${d.file.getLineAndCharacterOfPosition(d.start || 0).line + 1}` : 'ts';
          return `${loc} TS${d.code}: ${msg}`;
        }).join(' | ');
        throw new Error(`TypeScript diagnostics (${diags.length}): ${first3}`);
      }
      return `tsc 0 errors across ${rootNames.length} forged+wired TS files (${Math.round(performance.now() - t0)}ms)`;
    });
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  const passed = checks.filter((c) => c.ok).length;
  return { ok: passed === checks.length, passed, total: checks.length, checks };
}
