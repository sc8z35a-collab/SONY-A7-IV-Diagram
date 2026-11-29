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
import {
  STAGE2_COMPOSITES as STAGE2_COMPOSITE_UNITS,
  UNIT_ASM_DIRS,
  asmDirNameToUnit,
  unitToAsmDirNames,
  unitToDataFileName,
  unitToUnitFileName,
} from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';

const ROOT = process.cwd();

export { UNIT_ASM_DIRS, STAGE2_COMPOSITE_UNITS };

const PROSE_FIELD_RX = /^\s*(?:title|subtitle|category|plainAnalogy|summary|nextGenInnovation|references|opticsAndPhysics|beginnerSummary|scoreRationale)\s*:/;
const EXPORT_FN_RX = /^\s*export\s+(?:async\s+)?function\s+([A-Za-z0-9_]+)\s*\(|^\s*export\s+const\s+([A-Za-z0-9_]+)\s*=\s*(?:async\s*)?\(/;
const LOCAL_FN_RX = /^\s*(?:async\s+)?function\s+([A-Za-z0-9_]+)\s*\(/;
const GEOM_MAT_LINE_RX = /(?:Geometry|make[A-Za-z0-9_]*(?:Mesh|Box|Cyl|Ring|Tube|Disc|Plate|Bevel|Bar|Slab|Block|Frame|Prism|Lens|Pad|Screw|Nut|Pin)|mats\.[A-Za-z0-9_]+|new\s+THREE\.Mesh|ExtrudeGeometry|LatheGeometry|CylinderGeometry|BoxGeometry)/;
const PRIOR_CALL_BOUNDARY_RX = /^\s*(?:add|finalize[A-Za-z0-9_]*Part|parts\.push)\s*\(/;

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

function formatSnippetLine(idx, raw) {
  const tr = raw.trim();
  const compact = tr.replace(/['"`][^'"`]*[ぁ-んァ-ヶ一-龯][^'"`]*['"`]/g, '"<JA>"');
  return `L${idx + 1}: ${compact.slice(0, 110)}`;
}

function extractCompactCadSnippet(lines, lineIdx, maxLines = 8, { tier = 1 } = {}) {
  // Tier-2 HELPER_CALLSITE: geometry/material declarations (`BoxGeometry`, `make*Mesh`, `mats.*`)
  // live ABOVE `add('id', ...)`. Scan UPWARD up to 14 lines to the prior `{` / `add(` boundary.
  if (tier === 2) {
    const minIdx = Math.max(0, lineIdx - 14);
    let blockStart = lineIdx;
    for (let j = lineIdx - 1; j >= minIdx; j--) {
      const tr = lines[j].trim();
      if (PRIOR_CALL_BOUNDARY_RX.test(lines[j])) {
        blockStart = j + 1;
        break;
      }
      if (tr === '{' || tr.endsWith('{') || tr === '}') {
        blockStart = tr === '}' ? j + 1 : j + 1;
        break;
      }
      blockStart = j;
    }

    const geomLines = [];
    const otherAbove = [];
    for (let j = blockStart; j < lineIdx; j++) {
      const raw = lines[j];
      const tr = raw.trim();
      if (!tr || tr.startsWith('//') || tr.startsWith('*') || tr.startsWith('/*')) continue;
      if (PROSE_FIELD_RX.test(raw)) continue;
      if (GEOM_MAT_LINE_RX.test(tr)) {
        geomLines.push({ idx: j, line: formatSnippetLine(j, raw) });
      } else if (tr !== 'const g = new THREE.Group();' && tr !== '{' && tr !== '}') {
        otherAbove.push({ idx: j, line: formatSnippetLine(j, raw) });
      }
    }

    // Collect the add(...) call itself (1-2 lines if multi-line)
    const callLines = [];
    const callEnd = Math.min(lines.length, lineIdx + 6);
    for (let j = lineIdx; j < callEnd && callLines.length < 2; j++) {
      const tr = lines[j].trim();
      if (!tr || tr.startsWith('//')) continue;
      callLines.push({ idx: j, line: formatSnippetLine(j, lines[j]) });
      if (tr.includes(');') || tr === '}') break;
    }

    const aboveBudget = Math.max(1, maxLines - callLines.length);
    const chosenAbove = geomLines.length >= aboveBudget
      ? geomLines.slice(-aboveBudget)
      : [...geomLines, ...otherAbove].sort((a, b) => a.idx - b.idx).slice(-aboveBudget);

    const combined = [...chosenAbove, ...callLines];
    if (combined.length > 0) {
      return combined.slice(0, maxLines).map((x) => x.line);
    }
  }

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
    picked.push(formatSnippetLine(j, raw));
  }
  return picked;
}

function inferStage1UnitFromRel(relPath) {
  const m = String(relPath || '').replace(/\\/g, '/').match(/^src\/assemblies\/([^/]+)\//);
  if (!m) return null;
  return asmDirNameToUnit(m[1]);
}

function collectUnitTsFiles(repoRoot, unitId) {
  const asmDirs = unitToAsmDirNames(unitId);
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

  addFile(path.join(repoRoot, 'src/units', unitToUnitFileName(unitId)));
  if (STAGE2_COMPOSITE_UNITS.has(unitId)) {
    addFile(path.join(repoRoot, 'src/units', 'camera_macro_shared.ts'));
  }

  return files;
}

function indexUnitJsonLines(repoRoot, unitId) {
  const map = new Map();
  const dataFile = unitToDataFileName(unitId);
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
    const fallbackFile = `src/units/${unitToUnitFileName(index.unitId)}`;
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
  const snippet = extractCompactCadSnippet(lines, lineIdx, maxSnippetLines, { tier: hit.tier });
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
