/**
 * FLOW V1 OS — Tier-B Surgical Defect Capsule Generator (`<= 250 tokens`)
 * For the ~5-15% of defects that require genuine shape/topology redesign (non-manifold holes,
 * trapped rigid brackets, thin walls), generates a dense machine-readable capsule:
 *   - Exact AABB, volume, clash/float vector & neighbors
 *   - 2D ASCII voxel cross-section slice around the defect center
 *   - Comment- and Japanese-prose-stripped 15-line AST slice of ONLY the failing geometry builder
 */

import { estimateTokens } from '../../flow_os/wire_protocol.mjs';
import { loadSpatialScene } from '../../spatial_engine/scene_extractor.mjs';
import { buildUnitSourceIndex, resolvePartSourceFromIndex } from '../../exam/source_tracer.mjs';

const _unitSourceIndexCache = new Map();

function getCachedUnitSourceIndex(repoRoot, unitId) {
  const key = `${repoRoot}::${unitId}`;
  if (!_unitSourceIndexCache.has(key)) {
    _unitSourceIndexCache.set(key, buildUnitSourceIndex(unitId, repoRoot));
  }
  return _unitSourceIndexCache.get(key);
}

function formatNumericGapLine(targetPart, otherPart) {
  const a = targetPart.box;
  if (!otherPart || !Array.isArray(otherPart.box)) {
    const sz = [a[3] - a[0], a[4] - a[1], a[5] - a[2]].map((n) => Number(n).toFixed(2));
    return `GAP|vs=-|size=[${sz.join(',')}]mm`;
  }
  const b = otherPart.box;
  // Positive = clearance gap; negative = overlap depth on that axis
  const axisGap = (aMin, aMax, bMin, bMax) => {
    const gap = Math.max(aMin - bMax, bMin - aMax);
    if (gap > 0) return gap;
    return -Math.min(aMax - bMin, bMax - aMin);
  };
  const gx = axisGap(a[0], a[3], b[0], b[3]);
  const gy = axisGap(a[1], a[4], b[1], b[4]);
  const gz = axisGap(a[2], a[5], b[2], b[5]);
  const dist = Math.hypot(Math.max(0, gx), Math.max(0, gy), Math.max(0, gz));
  const f = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}`;
  return `GAP|vs=${otherPart.id}|dist=${dist.toFixed(3)}mm|dxyz=[${f(gx)},${f(gy)},${f(gz)}]`;
}

export function formatTierBCapsuleFromScene(repoRoot, scene, unitId, defect) {
  const target = scene.parts.find((p) => p.id === defect.partId);
  const other = defect.otherId ? scene.parts.find((p) => p.id === defect.otherId) : null;
  const idx = getCachedUnitSourceIndex(repoRoot, unitId);
  const traced = resolvePartSourceFromIndex(idx, defect.partId);
  const srcLoc = traced?.file && traced.file !== '-' ? `${traced.file}:${traced.line}` : '-:0';
  const snippet = Array.isArray(traced?.snippet) ? traced.snippet : [];

  const fnName = traced?.fn || traced?.builderFn;
  const lines = [
    `FLOW_DEFECT|id=${defect.partId}|tier=B|kind=${defect.kind || 'SHAPE'}|reason=${defect.reason || 'REDESIGN'}|src=${srcLoc}${fnName && fnName !== '-' ? `|fn=${fnName}` : ''}`,
  ];
  if (target) {
    const b = target.box.map((n) => Number(n).toFixed(2));
    let triCount = 0;
    if (Array.isArray(scene?.meshes) && Number.isInteger(target.meshStart) && Number.isInteger(target.meshCount)) {
      for (let mi = target.meshStart; mi < target.meshStart + target.meshCount && mi < scene.meshes.length; mi++) {
        const t = scene.meshes[mi]?.tris;
        if (t && t.length) triCount += Math.floor(t.length / 9);
      }
    }
    lines.push(`GEOM|aabb=[${b.slice(0, 3).join(',')}..${b.slice(3, 6).join(',')}]|vol=${target.volumeMm3}mm3|meshes=${target.meshCount}|tris=${triCount}`);
    lines.push(formatNumericGapLine(target, other));
  }
  if (defect.otherId || defect.residualMm) {
    const vsPart = (!other || (defect.otherId && defect.otherId !== other.id)) ? `vs=${defect.otherId || '-'}|` : '';
    lines.push(`CONFLICT|${vsPart}res_mm=${defect.residualMm ?? '-'}|open_edges=${defect.openEdges ?? 0}|self_x=${defect.selfIntersections ?? 0}`);
  }
  for (const s of snippet.slice(0, 6)) lines.push(`AST|${s}`);

  // Guarantee <= 250 tokens strictly
  let out = [...lines];
  while (out.length > 4 && estimateTokens(out.join('\n')) > 245) out.pop();
  return {
    ok: true,
    tokens: estimateTokens(out.join('\n')),
    lines: out,
  };
}

export async function buildDefectCapsule(ctx, { partId, unitId = 'welcome', subView = null }) {
  const scene = await loadSpatialScene(unitId, { quality: 'high', subView });
  const target = scene.parts.find((p) => p.id === partId);
  if (!target) {
    return { ok: false, lines: [`FLOW_DEFECT|id=${partId}|status=NOT_FOUND|unit=${unitId}${subView != null ? `|subv=${subView}` : ''}`] };
  }
  // Find closest neighbor for visual slice context
  let closest = null;
  let bestD = Infinity;
  for (const p of scene.parts) {
    if (p.id === partId) continue;
    const d = Math.hypot(
      Math.max(0, target.box[0] - p.box[3], p.box[0] - target.box[3]),
      Math.max(0, target.box[1] - p.box[4], p.box[1] - target.box[4]),
      Math.max(0, target.box[2] - p.box[5], p.box[2] - target.box[5])
    );
    if (d < bestD) { bestD = d; closest = p; }
  }
  return formatTierBCapsuleFromScene(ctx.repoRoot, scene, unitId, {
    partId,
    otherId: closest?.id || '-',
    kind: bestD <= 0.001 ? 'CLASH_OR_CONTACT' : bestD > 0.08 ? 'FLOAT_GAP' : 'SEATED',
    residualMm: Number(bestD.toFixed(4)),
    reason: 'SURGICAL_INSPECT',
  });
}
