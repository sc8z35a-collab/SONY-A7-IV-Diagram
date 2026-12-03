/**
 * FLOW OS 1.1 — Universal 3D Manufacturing Exporter (`flow export`)
 *
 * Pure Node.js binary STL, glTF 2.0 binary GLB, and ISO-10303-21 AP214 STEP exporter
 * operating directly on exact Float64 world-space triangles from `scene_extractor.mjs`.
 *
 * Enforces strict SEC-05 realpath confinement: outputs are permitted ONLY inside
 * `/tmp/flow_ws/**` (or active agent workspace) or non-protected paths inside the repository.
 * Any `..` traversal, symlink escape, or out-of-bounds target exits with `EXIT_SECURITY_BLOCKED` (6).
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  EXIT_ERROR,
  EXIT_OK,
  EXIT_SECURITY_BLOCKED,
} from '../../flow_os/kernel_config.mjs';
import { formatFlowHeader } from '../../flow_os/wire_protocol.mjs';
import { selectUnitView } from '../../exam/exam_targets.mjs';
import { loadSpatialScene } from '../../spatial_engine/scene_extractor.mjs';

const VALID_FORMATS = new Set(['stl', 'glb', 'step']);
const VALID_QUALITIES = new Set(['standard_lite', 'standard', 'high', 'ultra']);

/**
 * SEC-05 realpath confinement for export destination paths.
 * Blocks `..` segments, null bytes, symlinks escaping allowed roots, and `.git`/`.env*`.
 */
function resolvePathFollowingSymlinks(absPath, maxDepth = 40) {
  let current = path.resolve(absPath);
  for (let depth = 0; depth < maxDepth; depth++) {
    const parsed = path.parse(current);
    const relParts = current.slice(parsed.root.length).split(path.sep).filter(Boolean);
    let prefix = parsed.root;
    let redirected = false;

    for (let i = 0; i < relParts.length; i++) {
      const candidate = path.join(prefix, relParts[i]);
      let st;
      try {
        st = fs.lstatSync(candidate);
      } catch {
        prefix = path.join(candidate, ...relParts.slice(i + 1));
        break;
      }
      if (st.isSymbolicLink()) {
        const linkTarget = fs.readlinkSync(candidate);
        const resolvedTarget = path.isAbsolute(linkTarget)
          ? linkTarget
          : path.resolve(path.dirname(candidate), linkTarget);
        current = path.resolve(resolvedTarget, ...relParts.slice(i + 1));
        redirected = true;
        break;
      }
      prefix = candidate;
    }
    if (!redirected) return path.resolve(prefix);
  }
  return null;
}

export function validateExportOutPath(outPath, repoRoot, agentWs = '/tmp/flow_ws') {
  if (!outPath || typeof outPath !== 'string') {
    return { ok: false, reason: 'MISSING_OUT_PATH' };
  }
  if (outPath.includes('\0') || /[\r\n]/.test(outPath)) {
    return { ok: false, reason: 'INVALID_CHARS' };
  }
  const normalizedRaw = outPath.replace(/\\/g, '/');
  if (normalizedRaw.split('/').some((seg) => seg === '..')) {
    return { ok: false, reason: 'PATH_TRAVERSAL_DOTDOT' };
  }

  const absTarget = path.isAbsolute(outPath)
    ? path.resolve(outPath)
    : path.resolve(repoRoot, outPath);

  const realTarget = resolvePathFollowingSymlinks(absTarget);
  if (!realTarget) {
    return { ok: false, reason: 'SYMLINK_LOOP_OR_UNRESOLVABLE' };
  }

  const repoReal = resolvePathFollowingSymlinks(repoRoot);
  const flowWsReal = resolvePathFollowingSymlinks('/tmp/flow_ws');
  if (!repoReal || !flowWsReal) {
    return { ok: false, reason: 'REALPATH_FAILED' };
  }

  const isSameOrInside = (target, base) => {
    const rel = path.relative(base, target);
    return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
  };
  const isInside = (target, base) => {
    const rel = path.relative(base, target);
    return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
  };

  const allowedRoots = [repoReal, flowWsReal];
  // Only honor agentWs when it itself is confined within /tmp/flow_ws or repoRoot
  if (agentWs && typeof agentWs === 'string') {
    const realWs = resolvePathFollowingSymlinks(agentWs);
    if (realWs && (isSameOrInside(realWs, flowWsReal) || isSameOrInside(realWs, repoReal))) {
      allowedRoots.push(realWs);
    }
  }

  const inAllowed = allowedRoots.some((root) => isInside(realTarget, root));
  if (!inAllowed) {
    return { ok: false, reason: `OUTSIDE_CONFINED_ROOTS(${realTarget})` };
  }

  if (isInside(realTarget, repoReal)) {
    const relRepo = path.relative(repoReal, realTarget).replace(/\\/g, '/');
    if (
      relRepo.startsWith('.git/') ||
      relRepo === '.git' ||
      /(^|\/)\.env/i.test(relRepo) ||
      relRepo.startsWith('node_modules/')
    ) {
      return { ok: false, reason: `FORBIDDEN_REPO_TARGET(${relRepo})` };
    }
  }

  return { ok: true, resolvedPath: realTarget };
}

function isFiniteTri(ax, ay, az, bx, by, bz, cx, cy, cz) {
  return (
    Number.isFinite(ax) && Number.isFinite(ay) && Number.isFinite(az) &&
    Number.isFinite(bx) && Number.isFinite(by) && Number.isFinite(bz) &&
    Number.isFinite(cx) && Number.isFinite(cy) && Number.isFinite(cz)
  );
}

function sanitizeStepStr(raw) {
  return String(raw ?? '').replace(/[\x00-\x1f\x7f]/g, ' ').replace(/'/g, "''");
}

function computeTriNormal(ax, ay, az, bx, by, bz, cx, cy, cz) {
  const ux = bx - ax, uy = by - ay, uz = bz - az;
  const vx = cx - ax, vy = cy - ay, vz = cz - az;
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz);
  if (len > 1e-12 && Number.isFinite(len)) {
    nx /= len; ny /= len; nz /= len;
  } else {
    nx = 0; ny = 0; nz = 1;
  }
  return [nx, ny, nz];
}

/**
 * Encode Float64 scene meshes to standard IEEE-754 little-endian binary STL.
 */
export function encodeSceneToBinaryStl(scene) {
  let totalTris = 0;
  for (const m of scene.meshes || []) {
    const tris = m?.tris;
    if (!tris || tris.length < 9) continue;
    const nT = Math.floor(tris.length / 9);
    for (let t = 0; t < nT; t++) {
      const i = t * 9;
      if (isFiniteTri(tris[i], tris[i + 1], tris[i + 2], tris[i + 3], tris[i + 4], tris[i + 5], tris[i + 6], tris[i + 7], tris[i + 8])) {
        totalTris++;
      }
    }
  }
  const buf = Buffer.alloc(84 + totalTris * 50);
  const safeUnit = String(scene.unitId || 'unit').replace(/[^\x20-\x7e]/g, '_');
  const safeQual = String(scene.quality || 'ultra').replace(/[^\x20-\x7e]/g, '_');
  let header = `FLOW_OS_1.1_STL|unit=${safeUnit}|q=${safeQual}|tris=${totalTris}`;
  if (/^solid\b/i.test(header)) header = `CAD_${header}`;
  buf.write(header.slice(0, 79), 0, 'ascii');
  buf.writeUInt32LE(totalTris, 80);

  let off = 84;
  for (const m of scene.meshes || []) {
    const tris = m?.tris;
    if (!tris || tris.length < 9) continue;
    const nT = Math.floor(tris.length / 9);
    for (let t = 0; t < nT; t++) {
      const i = t * 9;
      const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
      const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
      const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];
      if (!isFiniteTri(ax, ay, az, bx, by, bz, cx, cy, cz)) continue;
      const [nx, ny, nz] = computeTriNormal(ax, ay, az, bx, by, bz, cx, cy, cz);
      buf.writeFloatLE(nx, off); off += 4;
      buf.writeFloatLE(ny, off); off += 4;
      buf.writeFloatLE(nz, off); off += 4;
      buf.writeFloatLE(ax, off); off += 4;
      buf.writeFloatLE(ay, off); off += 4;
      buf.writeFloatLE(az, off); off += 4;
      buf.writeFloatLE(bx, off); off += 4;
      buf.writeFloatLE(by, off); off += 4;
      buf.writeFloatLE(bz, off); off += 4;
      buf.writeFloatLE(cx, off); off += 4;
      buf.writeFloatLE(cy, off); off += 4;
      buf.writeFloatLE(cz, off); off += 4;
      buf.writeUInt16LE(0, off); off += 2;
    }
  }
  return { buffer: buf, triCount: totalTris, partCount: (scene.parts || []).length };
}

/**
 * Encode Float64 scene meshes to standard glTF 2.0 binary `.glb` (1 named node/mesh per CAD part).
 */
export function encodeSceneToBinaryGlb(scene) {
  const parts = scene.parts || [];
  const meshes = scene.meshes || [];
  const binChunks = [];
  let binOffset = 0;

  const bufferViews = [];
  const accessors = [];
  const gltfMeshes = [];
  const nodes = [];
  const rootChildren = [];
  let totalTris = 0;

  for (const p of parts) {
    const mStart = Number(p.meshStart ?? 0);
    const mCount = Number(p.meshCount ?? 0);
    let partTris = 0;
    for (let mi = mStart; mi < mStart + mCount && mi < meshes.length; mi++) {
      const tris = meshes[mi]?.tris;
      if (!tris || tris.length < 9) continue;
      const nT = Math.floor(tris.length / 9);
      for (let t = 0; t < nT; t++) {
        const i = t * 9;
        if (isFiniteTri(tris[i], tris[i + 1], tris[i + 2], tris[i + 3], tris[i + 4], tris[i + 5], tris[i + 6], tris[i + 7], tris[i + 8])) {
          partTris++;
        }
      }
    }
    if (partTris === 0) continue;
    totalTris += partTris;

    const vertCount = partTris * 3;
    const posArr = new Float32Array(vertCount * 3);
    const normArr = new Float32Array(vertCount * 3);
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    let w = 0;

    for (let mi = mStart; mi < mStart + mCount && mi < meshes.length; mi++) {
      const tris = meshes[mi]?.tris;
      if (!tris || tris.length < 9) continue;
      const nT = Math.floor(tris.length / 9);
      for (let t = 0; t < nT; t++) {
        const i = t * 9;
        const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
        const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
        const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];
        if (!isFiniteTri(ax, ay, az, bx, by, bz, cx, cy, cz)) continue;
        const [nx, ny, nz] = computeTriNormal(ax, ay, az, bx, by, bz, cx, cy, cz);
        const verts = [[ax, ay, az], [bx, by, bz], [cx, cy, cz]];
        for (const [vx, vy, vz] of verts) {
          posArr[w] = vx; posArr[w + 1] = vy; posArr[w + 2] = vz;
          normArr[w] = nx; normArr[w + 1] = ny; normArr[w + 2] = nz;
          if (vx < minX) minX = vx; if (vy < minY) minY = vy; if (vz < minZ) minZ = vz;
          if (vx > maxX) maxX = vx; if (vy > maxY) maxY = vy; if (vz > maxZ) maxZ = vz;
          w += 3;
        }
      }
    }

    const posBuf = Buffer.from(posArr.buffer, posArr.byteOffset, posArr.byteLength);
    const normBuf = Buffer.from(normArr.buffer, normArr.byteOffset, normArr.byteLength);

    const posBvIdx = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: binOffset, byteLength: posBuf.length, target: 34962 });
    binChunks.push(posBuf);
    binOffset += posBuf.length;

    const normBvIdx = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: binOffset, byteLength: normBuf.length, target: 34962 });
    binChunks.push(normBuf);
    binOffset += normBuf.length;

    const posAccIdx = accessors.length;
    accessors.push({
      bufferView: posBvIdx,
      componentType: 5126,
      count: vertCount,
      type: 'VEC3',
      min: [minX, minY, minZ],
      max: [maxX, maxY, maxZ],
    });

    const normAccIdx = accessors.length;
    accessors.push({
      bufferView: normBvIdx,
      componentType: 5126,
      count: vertCount,
      type: 'VEC3',
    });

    const meshIdx = gltfMeshes.length;
    gltfMeshes.push({
      name: p.id,
      primitives: [{ attributes: { POSITION: posAccIdx, NORMAL: normAccIdx }, material: 0, mode: 4 }],
    });

    const nodeIdx = nodes.length;
    nodes.push({ name: p.id, mesh: meshIdx });
    rootChildren.push(nodeIdx);
  }

  const binPad = (4 - (binOffset % 4)) % 4;
  if (binPad > 0) {
    binChunks.push(Buffer.alloc(binPad));
    binOffset += binPad;
  }
  const binData = Buffer.concat(binChunks, binOffset);
  const hasBin = binData.length > 0;

  const gltf = {
    asset: { version: '2.0', generator: 'FLOW OS 1.1 Universal 3D Exporter (mm)' },
    scene: 0,
    scenes: [{ name: scene.unitId, nodes: rootChildren }],
    ...(nodes.length > 0 ? { nodes } : {}),
    ...(gltfMeshes.length > 0 ? { meshes: gltfMeshes } : {}),
    ...(hasBin
      ? {
          materials: [{ name: 'cad_default', pbrMetallicRoughness: { baseColorFactor: [0.76, 0.78, 0.82, 1.0], metallicFactor: 0.25, roughnessFactor: 0.45 } }],
          bufferViews,
          accessors,
          buffers: [{ byteLength: binData.length }],
        }
      : {}),
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad > 0) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  }

  const totalLength = 12 + 8 + jsonBuf.length + (hasBin ? 8 + binData.length : 0);
  const out = Buffer.alloc(totalLength);
  out.writeUInt32LE(0x46546c67, 0); // 'glTF'
  out.writeUInt32LE(2, 4);
  out.writeUInt32LE(totalLength, 8);
  // JSON chunk
  out.writeUInt32LE(jsonBuf.length, 12);
  out.writeUInt32LE(0x4e4f534a, 16); // 'JSON'
  jsonBuf.copy(out, 20);
  // BIN chunk (omitted on empty scene per glTF 2.0 byteLength >= 1 spec)
  if (hasBin) {
    const binChunkOff = 20 + jsonBuf.length;
    out.writeUInt32LE(binData.length, binChunkOff);
    out.writeUInt32LE(0x004e4942, binChunkOff + 4); // 'BIN\0'
    binData.copy(out, binChunkOff + 8);
  }

  return { buffer: out, triCount: totalTris, partCount: rootChildren.length };
}

/**
 * Encode Float64 scene meshes to ISO-10303-21 AP214 STEP faceted B-Rep (millimeters).
 */
export function encodeSceneToStepAp214(scene) {
  const safeUnit = sanitizeStepStr(scene.unitId || 'unit');
  const lines = [
    'ISO-10303-21;',
    'HEADER;',
    `FILE_DESCRIPTION(('FLOW OS 1.1 CAD Export: ${safeUnit}'),'2;1');`,
    `FILE_NAME('${safeUnit}.step','${new Date().toISOString()}',('FLOW OS 1.1'),('Universal 3D Studio'),'FLOW_EXPORTER_1.1','FLOW_OS_1.1','');`,
    "FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));",
    'ENDSEC;',
    'DATA;',
  ];
  let eid = 1;
  const nextId = () => `#${eid++}`;
  const fmt = (v) => Number(v).toFixed(4);
  let totalTris = 0;
  const shellRefs = [];

  for (const m of scene.meshes || []) {
    const tris = m?.tris;
    if (!tris || tris.length < 9) continue;
    const nT = Math.floor(tris.length / 9);
    const faceRefs = [];
    for (let t = 0; t < nT; t++) {
      const i = t * 9;
      if (!isFiniteTri(tris[i], tris[i + 1], tris[i + 2], tris[i + 3], tris[i + 4], tris[i + 5], tris[i + 6], tris[i + 7], tris[i + 8])) {
        continue;
      }
      const p1 = nextId(); lines.push(`${p1}=CARTESIAN_POINT('',(${fmt(tris[i])},${fmt(tris[i + 1])},${fmt(tris[i + 2])}));`);
      const p2 = nextId(); lines.push(`${p2}=CARTESIAN_POINT('',(${fmt(tris[i + 3])},${fmt(tris[i + 4])},${fmt(tris[i + 5])}));`);
      const p3 = nextId(); lines.push(`${p3}=CARTESIAN_POINT('',(${fmt(tris[i + 6])},${fmt(tris[i + 7])},${fmt(tris[i + 8])}));`);
      const pl = nextId(); lines.push(`${pl}=POLY_LOOP('',(${p1},${p2},${p3}));`);
      const fb = nextId(); lines.push(`${fb}=FACE_OUTER_BOUND('',${pl},.T.);`);
      const [nx, ny, nz] = computeTriNormal(tris[i], tris[i + 1], tris[i + 2], tris[i + 3], tris[i + 4], tris[i + 5], tris[i + 6], tris[i + 7], tris[i + 8]);
      const dir = nextId(); lines.push(`${dir}=DIRECTION('',(${fmt(nx)},${fmt(ny)},${fmt(nz)}));`);
      const ax = nextId(); lines.push(`${ax}=AXIS2_PLACEMENT_3D('',${p1},${dir},$);`);
      const pln = nextId(); lines.push(`${pln}=PLANE('',${ax});`);
      const af = nextId(); lines.push(`${af}=ADVANCED_FACE('',(${fb}),${pln},.T.);`);
      faceRefs.push(af);
      totalTris++;
    }
    if (faceRefs.length > 0) {
      const safePart = sanitizeStepStr(m.partId || 'part');
      const sh = nextId(); lines.push(`${sh}=CLOSED_SHELL('${safePart}',(${faceRefs.join(',')}));`);
      const brep = nextId(); lines.push(`${brep}=FACETED_BREP('${safePart}',${sh});`);
      shellRefs.push(brep);
    }
  }
  lines.push('ENDSEC;', 'END-ISO-10303-21;', '');
  return { buffer: Buffer.from(lines.join('\n'), 'utf8'), triCount: totalTris, partCount: shellRefs.length };
}

/**
 * Main CLI handler for `flow export --unit=<U> [--subview=N] [--quality=ultra] --format=stl|glb|step --out=<PATH>`.
 */
export async function exportCadUnit(ctx, opts = {}) {
  const t0 = performance.now();
  const unitId = opts.unit || 'welcome';
  const quality = opts.quality || 'ultra';
  const format = String(opts.format || 'stl').toLowerCase();
  const outPath = opts.out || '';

  if (!VALID_FORMATS.has(format)) {
    return {
      exitCode: EXIT_ERROR,
      lines: [formatFlowHeader({ cmd: 'export', status: 'ERR', msg: `unsupported format '${format}' (use stl|glb|step)` })],
    };
  }
  if (!VALID_QUALITIES.has(quality)) {
    return {
      exitCode: EXIT_ERROR,
      lines: [formatFlowHeader({ cmd: 'export', status: 'ERR', msg: `Unsupported quality "${quality}". Use ${[...VALID_QUALITIES].join(', ')}.` })],
    };
  }

  // SEC-05 confinement check BEFORE touching disk or loading geometry!
  const conf = validateExportOutPath(outPath, ctx.repoRoot, opts.agent?.agentWs || '/tmp/flow_ws');
  if (!conf.ok) {
    return {
      exitCode: EXIT_SECURITY_BLOCKED,
      lines: [
        formatFlowHeader({ cmd: 'export', status: 'SEC05_BLOCKED', unit: unitId, format, reason: conf.reason }),
      ],
    };
  }

  let subView;
  try {
    ({ subView } = selectUnitView(ctx.repoRoot, unitId, opts.subView));
  } catch (err) {
    return {
      exitCode: EXIT_ERROR,
      lines: [formatFlowHeader({ cmd: 'export', status: 'ERR', msg: err.message })],
    };
  }
  const scene = await loadSpatialScene(unitId, { quality, subView });
  const encoded =
    format === 'glb'
      ? encodeSceneToBinaryGlb(scene)
      : format === 'step'
        ? encodeSceneToStepAp214(scene)
        : encodeSceneToBinaryStl(scene);

  fs.mkdirSync(path.dirname(conf.resolvedPath), { recursive: true });
  fs.writeFileSync(conf.resolvedPath, encoded.buffer);

  return {
    exitCode: EXIT_OK,
    lines: [
      formatFlowHeader({
        cmd: 'export',
        status: 'OK',
        unit: unitId,
        ...(subView != null ? { sv: subView } : {}),
        quality,
        format,
        parts: encoded.partCount,
        tris: encoded.triCount,
        bytes: encoded.buffer.length,
        out: conf.resolvedPath,
        ms: Math.round(performance.now() - t0),
      }),
    ],
    legacyTokens: 4000,
  };
}
