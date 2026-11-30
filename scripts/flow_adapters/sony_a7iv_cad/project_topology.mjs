/**
 * FLOW OS 1.1 — Single-Source Project Topology & Unit Alias Registry (`project_topology.mjs`)
 *
 * Eliminates 10+ duplicated unit/alias/directory/DAG/subView maps across
 * `flow_os`, `flow_adapters`, `exam`, `dx`, `spatial_engine`, and `pp`.
 */

import fs from 'node:fs';
import path from 'node:path';

export const STAGE2_FEEDERS = Object.freeze(
  new Set(['lens', 'mount', 'body', 'evf', 'shutter', 'sensor', 'mainboard', 'lcd'])
);

export const STAGE2_COMPOSITES = Object.freeze(new Set(['camera_body', 'integrated']));

export const EXCLUDED_EXAM_UNITS = Object.freeze(new Set(['mirai_2028', 'sensor_fab']));

export const COMPOSITE_DEPS = Object.freeze({
  camera_body: Object.freeze(['mount', 'body', 'evf', 'shutter', 'sensor', 'mainboard', 'lcd']),
  integrated: Object.freeze(['lens', 'mount', 'body', 'evf', 'shutter', 'sensor', 'mainboard', 'lcd']),
});

export function expandCompositeScope(units) {
  const scope = new Set(units);
  for (const [composite, feeds] of Object.entries(COMPOSITE_DEPS)) {
    if (feeds.some((unit) => scope.has(unit))) scope.add(composite);
  }
  return scope;
}

export const UNIT_ASM_DIRS = Object.freeze({
  mishoe: Object.freeze(['mishoe']),
  sensor_fab: Object.freeze(['sensorFab']),
  mirai_2028: Object.freeze(['mirai2028']),
  micro: Object.freeze(['sensor']),
  micro_v2: Object.freeze(['sensor']),
  camera_body: COMPOSITE_DEPS.camera_body,
  integrated: COMPOSITE_DEPS.integrated,
});

export const UNIT_ASSEMBLY_SPEC = Object.freeze({
  mishoe: Object.freeze({ dir: 'src/assemblies/mishoe' }),
  sensor_fab: Object.freeze({ dir: 'src/assemblies/sensorFab' }),
  mirai_2028: Object.freeze({ dir: 'src/assemblies/mirai2028' }),
  micro: Object.freeze({
    files: Object.freeze(['src/assemblies/sensor/microPixelParts.ts', 'src/assemblies/sensor/physicsOverlay.ts']),
  }),
  micro_v2: Object.freeze({
    files: Object.freeze([
      'src/assemblies/sensor/microPixelV2Parts.ts',
      'src/assemblies/sensor/microPixelV2DeepParts.ts',
      'src/assemblies/sensor/microPixelV2PhysicsOverlay.ts',
    ]),
  }),
  camera_body: Object.freeze({ files: Object.freeze(['src/units/camera_macro_shared.ts']) }),
  integrated: Object.freeze({ files: Object.freeze(['src/units/camera_macro_shared.ts']) }),
});

export const SUBVIEW_SPECS = Object.freeze({
  original: Object.freeze({ dataRel: 'src/data/original.json', field: 'originalSubView', defaultVal: 1 }),
  mirai_2028: Object.freeze({ dataRel: 'src/data/mirai_2028.json', field: 'miraiSubView', defaultVal: 1 }),
  lens: Object.freeze({ dataRel: 'src/data/lens.json', field: 'lensSection', defaultVal: 1 }),
  sensor_fab: Object.freeze({ dataRel: 'src/data/sensor_fab.json', field: 'fabVolume', defaultVal: 0 }),
});

const DATA_FILE_OVERRIDES = Object.freeze({
  mishoe: 'mi_shoe.json',
});

const UNIT_FILE_OVERRIDES = Object.freeze({
  mishoe: 'mi_shoe.ts',
});

const PRIMARY_ASM_DIR_OVERRIDES = Object.freeze({
  mishoe: 'mishoe',
  sensor_fab: 'sensorFab',
  mirai_2028: 'mirai2028',
});

const ASM_DIR_TO_UNIT = Object.freeze({
  sensorFab: 'sensor_fab',
  mirai2028: 'mirai_2028',
});

const STEM_TO_UNIT = Object.freeze({
  mi_shoe: 'mishoe',
});

export function unitToDataFileName(unitId) {
  const u = String(unitId || '').trim();
  return DATA_FILE_OVERRIDES[u] || `${u}.json`;
}

export function unitToDataRel(unitId) {
  return `src/data/${unitToDataFileName(unitId)}`;
}

export function unitToUnitFileName(unitId) {
  const u = String(unitId || '').trim();
  return UNIT_FILE_OVERRIDES[u] || `${u}.ts`;
}

export function unitToUnitRel(unitId) {
  return `src/units/${unitToUnitFileName(unitId)}`;
}

export function unitToPoseRel(unitId) {
  return `src/units/${String(unitId || '').trim()}.pose.tsv`;
}

export function unitToPrimaryAsmDirName(unitId) {
  const u = String(unitId || '').trim();
  return PRIMARY_ASM_DIR_OVERRIDES[u] || u;
}

export function unitToAsmDirNames(unitId) {
  const u = String(unitId || '').trim();
  return UNIT_ASM_DIRS[u] || [u];
}

export function unitToAsmDirRel(unitId) {
  const u = String(unitId || '').trim();
  if (u === 'micro' || u === 'micro_v2') return 'src/assemblies/sensor';
  return `src/assemblies/${unitToPrimaryAsmDirName(u)}`;
}

export function asmDirNameToUnit(dirName) {
  const d = String(dirName || '').trim();
  return ASM_DIR_TO_UNIT[d] || d;
}

export function dataOrUnitStemToUnit(stem) {
  const s = String(stem || '').trim();
  return STEM_TO_UNIT[s] || s;
}

export function isStage2Feeder(unitId) {
  return STAGE2_FEEDERS.has(String(unitId || '').trim());
}

export function isStage2Composite(unitId) {
  return STAGE2_COMPOSITES.has(String(unitId || '').trim());
}

export function isExcludedExamUnit(unitId) {
  return EXCLUDED_EXAM_UNITS.has(String(unitId || '').trim());
}

export function normalizeSubView(subView, unitId = null) {
  if (subView === undefined || subView === null || subView === '' || subView === false) return null;
  const n = Number(subView);
  if (!Number.isFinite(n)) return null;
  const i = Math.trunc(n);
  const minVal = unitId === 'sensor_fab' ? 0 : 1;
  return i >= minVal ? i : null;
}

export function resolveCertKey(unitId, subView = null) {
  const sv = normalizeSubView(subView, unitId);
  if (sv !== null && sv > 1) return `${unitId}_sv${sv}`;
  return unitId;
}

export function discoverUnitSubViews(repoRoot = process.cwd(), unitId = 'original') {
  const spec = SUBVIEW_SPECS[unitId];
  if (!spec) return [];
  const jsonPath = path.join(repoRoot, spec.dataRel);
  if (!fs.existsSync(jsonPath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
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
        certKey: resolveCertKey(unitId, subView),
      }));
  } catch {
    return [];
  }
}

/**
 * Parse src/units/registry.ts dynamically so every newly added unit (e.g. mirai_2028) is discovered automatically.
 */
export function discoverRegisteredUnits(repoRoot = process.cwd()) {
  const regPath = path.join(repoRoot, 'src/units/registry.ts');
  const src = fs.readFileSync(regPath, 'utf8');
  const units = [];
  const entryRx = /([a-zA-Z0-9_]+)\s*:\s*\{\s*unitId:\s*['"]([^'"]+)['"],\s*declaredPartCount:\s*(\d+),[\s\S]*?import\(['"]([^'"]+)['"]\)[\s\S]*?import\(['"]([^'"]+)['"]\)\)\.([a-zA-Z0-9_]+)\(/g;
  let m;
  while ((m = entryRx.exec(src)) !== null) {
    units.push({
      unitId: m[2],
      declaredPartCount: Number(m[3]),
      jsonPath: path.resolve(path.dirname(regPath), m[4]),
      unitModulePath: path.resolve(path.dirname(regPath), m[5] + '.ts'),
      factoryName: m[6],
    });
  }
  return units;
}
