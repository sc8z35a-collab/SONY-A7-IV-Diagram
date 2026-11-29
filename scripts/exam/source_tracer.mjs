/**
 * FLOW OS 1.1 — 5-Tier Deterministic Part-to-Source AST/Static Tracer (`source_tracer.mjs`)
 *
 * Maps any CAD `partId` across all 23 modes (including Stage-2 composites `camera_body` / `integrated`
 * and loop/helper/template-generated parts) to its exact actionable code location in < 30ms:
 *   - Tier 1 (`EXACT_ID_PROP`)    : literal `id: '<partId>'` in Layer M TS
 *   - Tier 2 (`HELPER_CALLSITE`)  : literal `'<partId>'` passed to builder helpers (`add(...)`, `finalize*`, etc.)
 *   - Tier 3 (`TEMPLATE_LITERAL`) : backtick template `` `prefix-${expr}-suffix` `` + enclosing loop/array
 *   - Tier 4 (`GROUP_FALLBACK`)   : longest shared hyphen-prefix match inside unit assembly builders
 *   - Tier 5 (Multi-Layer Refs)   : Layer G `.pose.tsv:line`, Layer L `src/data/<U>.json:line`,
 *                                   enclosing function name, prose-stripped active CAD snippet,
 *                                   and Stage-1 upstream propagation attribution for Stage-2 composites.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

export const UNIT_ASM_DIRS = Object.freeze({
  mishoe: ['mishoe'],
  sensor_fab: ['sensorFab'],
  mirai_2028: ['mirai2028'],
  micro: ['sensor'],
  micro_v2: ['sensor'],
  camera_body: ['mount', 'body', 'evf', 'shutter', 'sensor', 'mainboard', 'lcd'],
  integrated: ['lens', 'mount', 'body', 'evf', 'shutter', 'sensor', 'mainboard', 'lcd'],
});

export const STAGE2_COMPOSITE_UNITS = new Set(['camera_body', 'integrated']);

const PROSE_FIELD_RX = /^\s*(?:title|subtitle|category|plainAnalogy|summary|nextGenInnovation|references|opticsAndPhysics|beginnerSummary|scoreRationale)\s*:/;
const EXPORT_FN_RX = /^\s*export\s+(?:async\s+)?function\s+([A-Za-z0-9_]+)\s*\(|^\s*export\s+const\s+([A-Za-z0-9_]+)\s*=\s*(?:async\s*)?\(/;
const LOCAL_FN_RX = /^\s*(?:async\s+)?function\s+([A-Za-z0-9_]+)\s*\(/;

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findEnclosingFunction(lines, lineIdx) {
  let localHit = null;
  for (let i = lineIdx; i >= 0; i--) {
    const me = lines[i].match(EXPORT_FN_RX);
    if (me) return me[1] || me[2] || '-';
    if (!localHit) {
      const ml = lines[i].match(LOCAL_FN_RX);
      if (ml) localHit = ml[1];
    }
  }
  return localHit || '-';
}

function extractCompactCadSnippet(lines, lineIdx, maxLines = 8) {
  const start = Math.max(0, lineIdx - 1);
  const end = Math.min(lines.length, lineIdx + 42);
  const picked = [];
  let skippingArray = false;
  for (let j = start; j < end && picked.length < maxLines; j++) {
    const raw = lines[j];
    const tr = raw.trim();
    if (!tr || tr.startsWith('//') || tr.startsWith('*') || tr.startsWith('/*')) continue;
    if (PROSE_FIELD_RX.test(raw)) {
      if (tr.endsWith('[')) skippingArray = true;
      continue;
    }
    if (skippingArray) {
      if (tr.startsWith(']')) skippingArray = false;
      continue;
    }
    const compact = tr.replace(/['"`][^'"`]*[ぁ-んァ-ヶ一-龯][^'"`]*['"`]/g, '"<JA>"');
    picked.push(`L${j + 1}: ${compact.slice(0, 110)}`);
  }
  return picked;
}

function inferStage1UnitFromRel(relPath) {
  const m = String(relPath || '').replace(/\\/g, '/').match(/^src\/assemblies\/([^/]+)\//);
  if (!m) return null;
  const dir = m[1];
  if (dir === 'sensorFab') return 'sensor_fab';
  if (dir === 'mirai2028') return 'mirai_2028';
  return dir;
}

function collectUnitTsFiles(repoRoot, unitId) {
  const asmDirs = UNIT_ASM_DIRS[unitId] || [unitId];
  const files = [];
  const seen = new Set();

  const addFile = (fp) => {
    const abs = path.resolve(fp);
    if (seen.has(abs) || !fs.existsSync(abs)) return;
    seen.add(abs);
    files.push(abs);
  };

  // Prioritize Layer M assembly files BEFORE src/units/<unit>.ts so Stage-1 builders win
  for (const d of asmDirs) {
    const dirAbs = path.join(repoRoot, 'src/assemblies', d);
    if (!fs.existsSync(dirAbs) || !fs.statSync(dirAbs).isDirectory()) continue;
    for (const f of fs.readdirSync(dirAbs).sort()) {
      if (f.endsWith('.ts') && !f.endsWith('.d.ts')) addFile(path.join(dirAbs, f));
    }
  }

  const unitTs = unitId === 'mishoe' ? 'mi_shoe.ts' : `${unitId}.ts`;
  addFile(path.join(repoRoot, 'src/units', unitTs));
  if (STAGE2_COMPOSITE_UNITS.has(unitId)) {
    addFile(path.join(repoRoot, 'src/units', 'camera_macro_shared.ts'));
  }

  return files;
}

function indexUnitJsonLines(repoRoot, unitId) {
  const map = new Map();
  const dataFile = unitId === 'mishoe' ? 'mi_shoe.json' : `${unitId}.json`;
  const jsonAbs = path.join(repoRoot, 'src/data', dataFile);
  if (!fs.existsSync(jsonAbs)) return map;
  const rel = path.relative(repoRoot, jsonAbs).replace(/\\/g, '/');
  const lines = fs.readFileSync(jsonAbs, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/"id"\s*:\s*"([A-Za-z0-9_-]+)"/);
    if (m && !map.has(m[1])) {
      map.set(m[1], `${rel}:${i + 1}`);
    }
  }
  return map;
}

function indexUnitPoseLines(repoRoot, unitId) {
  const map = new Map();
  const poseAbs = path.join(repoRoot, 'src/units', `${unitId}.pose.tsv`);
  if (!fs.existsSync(poseAbs)) return map;
  const rel = path.relative(repoRoot, poseAbs).replace(/\\/g, '/');
  const lines = fs.readFileSync(poseAbs, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || t.startsWith('#')) continue;
    const cols = t.split('\t');
    const pid = cols[0]?.trim();
    if (!pid) continue;
    map.set(pid, {
      loc: `${rel}:${i + 1}`,
      delta: cols.slice(1, 7).map((v) => Number(v || 0)),
    });
  }
  return map;
}

/**
 * Compile a fast reusable source index for one unit (<30ms).
 */
export function buildUnitSourceIndex(unitId, repoRoot = ROOT) {
  const tsFiles = collectUnitTsFiles(repoRoot, unitId);
  const exactIdProp = new Map();
  const helperCallsite = new Map();
  const templatePatterns = [];
  const fileContents = new Map();

  for (const fp of tsFiles) {
    const rel = path.relative(repoRoot, fp).replace(/\\/g, '/');
    const lines = fs.readFileSync(fp, 'utf8').split(/\r?\n/);
    fileContents.set(rel, lines);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Tier 1: Explicit `id: 'part-id'` property
      const mProp = line.match(/\bid\s*:\s*['"]([A-Za-z0-9_-]{3,})['"]/);
      if (mProp && !exactIdProp.has(mProp[1])) {
        exactIdProp.set(mProp[1], { file: rel, line: i + 1, tier: 1, confidence: 'EXACT_ID_PROP' });
      }

      // Tier 2: Positional string literal in builder/helper call (e.g., `add('orig-e1-...', ...)` or `finalizePart('...', ...)`)
      if (line.includes("'") || line.includes('"')) {
        for (const mLit of line.matchAll(/['"]([a-z][a-z0-9]*(?:-[a-z0-9]+){1,})['"]/g)) {
          const cand = mLit[1];
          if (!helperCallsite.has(cand)) {
            helperCallsite.set(cand, { file: rel, line: i + 1, tier: 2, confidence: 'HELPER_CALLSITE' });
          }
        }
      }

      // Tier 3: Backtick template literal containing `${...}` and at least one hyphen (ID pattern)
      if (line.includes('`') && line.includes('${')) {
        for (const mTpl of line.matchAll(/`([^`]*\$\{[^`]+)`/g)) {
          const tpl = mTpl[1];
          if (!tpl.includes('-') || tpl.length > 96) continue;
          const staticParts = tpl.split(/\$\{[^}]+\}/);
          const staticChars = staticParts.join('').replace(/[^A-Za-z0-9_-]/g, '');
          if (staticChars.length < 4) continue;
          const rxSrc = '^' + staticParts.map((s) => escapeRegex(s)).join('[A-Za-z0-9_]+') + '$';
          try {
            templatePatterns.push({
              rx: new RegExp(rxSrc),
              staticLen: staticChars.length,
              template: tpl,
              file: rel,
              line: i + 1,
              tier: 3,
              confidence: 'TEMPLATE_LITERAL',
            });
          } catch {
            // ignore non-ID template strings
          }
        }
      }
    }
  }

  // Prefer more specific templates (longer static characters) first
  templatePatterns.sort((a, b) => b.staticLen - a.staticLen);

  const jsonLines = indexUnitJsonLines(repoRoot, unitId);
  const poseLines = indexUnitPoseLines(repoRoot, unitId);
  const isStage2 = STAGE2_COMPOSITE_UNITS.has(unitId);

  return {
    unitId,
    repoRoot,
    isStage2,
    exactIdProp,
    helperCallsite,
    templatePatterns,
    fileContents,
    jsonLines,
    poseLines,
  };
}

/**
 * Resolve rich multi-layer source location + compact active CAD snippet for a single `partId`.
 */
export function resolvePartSourceFromIndex(index, partId, { maxSnippetLines = 8 } = {}) {
  let hit = index.exactIdProp.get(partId) || index.helperCallsite.get(partId) || null;

  if (!hit) {
    for (const tpl of index.templatePatterns) {
      if (tpl.rx.test(partId)) {
        hit = tpl;
        break;
      }
    }
  }

  // Tier 4: Longest shared hyphen prefix fallback against known IDs in this unit
  if (!hit && partId.includes('-')) {
    const tokens = partId.split('-');
    for (let k = tokens.length - 1; k >= 2 && !hit; k--) {
      const prefix = tokens.slice(0, k).join('-') + '-';
      for (const [knownId, entry] of index.exactIdProp.entries()) {
        if (knownId.startsWith(prefix)) {
          hit = { ...entry, tier: 4, confidence: 'GROUP_FALLBACK', matchedVia: knownId };
          break;
        }
      }
      if (!hit) {
        for (const [knownId, entry] of index.helperCallsite.entries()) {
          if (knownId.startsWith(prefix)) {
            hit = { ...entry, tier: 4, confidence: 'GROUP_FALLBACK', matchedVia: knownId };
            break;
          }
        }
      }
    }
  }

  const poseEntry = index.poseLines.get(partId) || null;
  const jsonLoc = index.jsonLines.get(partId) || '-';

  if (!hit) {
    const fallbackFile = index.unitId === 'mishoe' ? 'src/units/mi_shoe.ts' : `src/units/${index.unitId}.ts`;
    return {
      partId,
      loc: poseEntry ? poseEntry.loc : `${fallbackFile}:1`,
      file: fallbackFile,
      line: 1,
      fn: '-',
      tier: 0,
      confidence: poseEntry ? 'POSE_ONLY' : 'FALLBACK',
      snippet: [],
      poseLoc: poseEntry?.loc || '-',
      poseDelta: poseEntry?.delta || null,
      jsonLoc,
      upstreamStage1Unit: null,
      stage2BakeRequired: false,
    };
  }

  const lines = index.fileContents.get(hit.file) || [];
  const lineIdx = Math.max(0, hit.line - 1);
  const fn = findEnclosingFunction(lines, lineIdx);
  const snippet = extractCompactCadSnippet(lines, lineIdx, maxSnippetLines);
  const upstreamStage1Unit = index.isStage2 ? inferStage1UnitFromRel(hit.file) : null;

  return {
    partId,
    loc: `${hit.file}:${hit.line}`,
    file: hit.file,
    line: hit.line,
    fn,
    tier: hit.tier,
    confidence: hit.confidence,
    template: hit.template || null,
    snippet,
    poseLoc: poseEntry?.loc || '-',
    poseDelta: poseEntry?.delta || null,
    jsonLoc,
    upstreamStage1Unit,
    stage2BakeRequired: Boolean(upstreamStage1Unit),
  };
}

/**
 * Convenience bulk mapper for `ir_compiler.mjs` (preserves fast `Map<partId, srcMeta>`).
 */
export function traceUnitPartSources(unitId, partIds = [], repoRoot = ROOT) {
  const index = buildUnitSourceIndex(unitId, repoRoot);
  const byPartId = new Map();
  for (const pid of partIds) {
    byPartId.set(pid, resolvePartSourceFromIndex(index, pid));
  }
  return { index, byPartId };
}
