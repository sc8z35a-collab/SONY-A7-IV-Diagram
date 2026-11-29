/**
 * Lazy-loaded Browser CAD Exporter (.stl / .glb) — loaded ONLY on user click!
 * Extracts live rendered Three.js geometry (Mesh, InstancedMesh, BatchedMesh) into
 * standard IEEE-754 binary STL or glTF 2.0 binary GLB and triggers a clean browser download.
 */

import * as THREE from 'three';

function triNormal(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  cx: number, cy: number, cz: number
): [number, number, number] {
  const ux = bx - ax, uy = by - ay, uz = bz - az;
  const vx = cx - ax, vy = cy - ay, vz = cz - az;
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz);
  if (len > 1e-12) { nx /= len; ny /= len; nz /= len; }
  else { nx = 0; ny = 0; nz = 1; }
  return [nx, ny, nz];
}

function collectWorldTrianglesFromScene(root: THREE.Object3D): Float32Array[] {
  const chunks: Float32Array[] = [];
  const tmpMat = new THREE.Matrix4();
  const worldMat = new THREE.Matrix4();
  const rangeScratch: THREE.BatchedMeshGeometryRange = {
    vertexStart: 0,
    vertexCount: 0,
    reservedVertexCount: 0,
    indexStart: 0,
    indexCount: 0,
    reservedIndexCount: 0,
    start: 0,
    count: 0,
  };

  const pushGeo = (geo: THREE.BufferGeometry, mat4: THREE.Matrix4, startIdx = 0, countIdx?: number): void => {
    const pos = geo.getAttribute('position');
    if (!pos || pos.count < 3) return;
    const idx = geo.index;
    const total = countIdx ?? (idx ? idx.count : pos.count);
    const nTris = Math.floor(total / 3);
    if (nTris <= 0) return;
    const out = new Float32Array(nTris * 9);
    const e = mat4.elements;
    const m0 = e[0], m1 = e[1], m2 = e[2];
    const m4 = e[4], m5 = e[5], m6 = e[6];
    const m8 = e[8], m9 = e[9], m10 = e[10];
    const m12 = e[12], m13 = e[13], m14 = e[14];
    for (let t = 0; t < nTris; t++) {
      const base = startIdx + t * 3;
      const o = t * 9;
      for (let k = 0; k < 3; k++) {
        const vi = idx ? idx.getX(base + k) : base + k;
        const x = pos.getX(vi), y = pos.getY(vi), z = pos.getZ(vi);
        out[o + k * 3] = m0 * x + m4 * y + m8 * z + m12;
        out[o + k * 3 + 1] = m1 * x + m5 * y + m9 * z + m13;
        out[o + k * 3 + 2] = m2 * x + m6 * y + m10 * z + m14;
      }
    }
    chunks.push(out);
  };

  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (!obj.visible) return;
    // Skip shadow catchers / guides / overlays / lines
    if (obj.name.includes('shadow-catcher') || obj.name.includes('explode-guide') || obj.name.includes('overlay')) return;
    const bm = obj as THREE.BatchedMesh;
    if ((bm as unknown as { isBatchedMesh?: boolean }).isBatchedMesh && bm.geometry) {
      const maxCount = bm.maxInstanceCount ?? 0;
      const indexed = Boolean(bm.geometry.index);
      for (let bi = 0; bi < maxCount; bi++) {
        try {
          if (!bm.getVisibleAt(bi)) continue;
          const geoId = bm.getGeometryIdAt(bi);
          const range = bm.getGeometryRangeAt(geoId, rangeScratch);
          if (!range) continue;
          const rStart = indexed ? (range.indexStart ?? range.start) : (range.vertexStart ?? range.start);
          const rCount = indexed ? (range.indexCount ?? range.count) : (range.vertexCount ?? range.count);
          if (rCount < 3) continue;
          bm.getMatrixAt(bi, tmpMat);
          worldMat.multiplyMatrices(bm.matrixWorld, tmpMat);
          pushGeo(bm.geometry, worldMat, rStart, rCount);
        } catch {
          break;
        }
      }
      return;
    }
    if ((obj as THREE.InstancedMesh).isInstancedMesh) {
      const im = obj as THREE.InstancedMesh;
      if (!im.geometry) return;
      for (let i = 0; i < im.count; i++) {
        im.getMatrixAt(i, tmpMat);
        worldMat.multiplyMatrices(im.matrixWorld, tmpMat);
        pushGeo(im.geometry, worldMat);
      }
      return;
    }
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      if (m.geometry) pushGeo(m.geometry, m.matrixWorld);
    }
  });
  return chunks;
}

export function buildBinaryStlBlob(root: THREE.Object3D, label: string): Blob {
  const chunks = collectWorldTrianglesFromScene(root);
  let totalTris = 0;
  for (const c of chunks) totalTris += Math.floor(c.length / 9);
  const buf = new ArrayBuffer(84 + totalTris * 50);
  const u8 = new Uint8Array(buf);
  const dv = new DataView(buf);
  const hdr = `FLOW_OS_1.1_STL|${label}|tris=${totalTris}`;
  for (let i = 0; i < Math.min(79, hdr.length); i++) u8[i] = hdr.charCodeAt(i);
  dv.setUint32(80, totalTris, true);
  let off = 84;
  for (const c of chunks) {
    const nT = Math.floor(c.length / 9);
    for (let t = 0; t < nT; t++) {
      const i = t * 9;
      const ax = c[i], ay = c[i + 1], az = c[i + 2];
      const bx = c[i + 3], by = c[i + 4], bz = c[i + 5];
      const cx = c[i + 6], cy = c[i + 7], cz = c[i + 8];
      const [nx, ny, nz] = triNormal(ax, ay, az, bx, by, bz, cx, cy, cz);
      dv.setFloat32(off, nx, true); off += 4;
      dv.setFloat32(off, ny, true); off += 4;
      dv.setFloat32(off, nz, true); off += 4;
      dv.setFloat32(off, ax, true); off += 4;
      dv.setFloat32(off, ay, true); off += 4;
      dv.setFloat32(off, az, true); off += 4;
      dv.setFloat32(off, bx, true); off += 4;
      dv.setFloat32(off, by, true); off += 4;
      dv.setFloat32(off, bz, true); off += 4;
      dv.setFloat32(off, cx, true); off += 4;
      dv.setFloat32(off, cy, true); off += 4;
      dv.setFloat32(off, cz, true); off += 4;
      dv.setUint16(off, 0, true); off += 2;
    }
  }
  return new Blob([buf], { type: 'model/stl' });
}

export function buildBinaryGlbBlob(root: THREE.Object3D, label: string): Blob {
  const chunks = collectWorldTrianglesFromScene(root);
  let totalTris = 0;
  for (const c of chunks) totalTris += Math.floor(c.length / 9);
  const vertCount = totalTris * 3;
  const posArr = new Float32Array(vertCount * 3);
  const normArr = new Float32Array(vertCount * 3);
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  let w = 0;
  for (const c of chunks) {
    const nT = Math.floor(c.length / 9);
    for (let t = 0; t < nT; t++) {
      const i = t * 9;
      const ax = c[i], ay = c[i + 1], az = c[i + 2];
      const bx = c[i + 3], by = c[i + 4], bz = c[i + 5];
      const cx = c[i + 6], cy = c[i + 7], cz = c[i + 8];
      const [nx, ny, nz] = triNormal(ax, ay, az, bx, by, bz, cx, cy, cz);
      const pts: [number, number, number][] = [[ax, ay, az], [bx, by, bz], [cx, cy, cz]];
      for (const [vx, vy, vz] of pts) {
        posArr[w] = vx; posArr[w + 1] = vy; posArr[w + 2] = vz;
        normArr[w] = nx; normArr[w + 1] = ny; normArr[w + 2] = nz;
        if (vx < minX) minX = vx; if (vy < minY) minY = vy; if (vz < minZ) minZ = vz;
        if (vx > maxX) maxX = vx; if (vy > maxY) maxY = vy; if (vz > maxZ) maxZ = vz;
        w += 3;
      }
    }
  }
  const posBytes = posArr.byteLength;
  const normBytes = normArr.byteLength;
  const binLen = posBytes + normBytes;
  const gltf = {
    asset: { version: '2.0', generator: 'FLOW OS 1.1 Browser CAD Exporter (mm)' },
    scene: 0,
    scenes: [{ name: label, nodes: vertCount > 0 ? [0] : [] }],
    nodes: vertCount > 0 ? [{ name: label, mesh: 0 }] : [],
    meshes: vertCount > 0 ? [{ name: label, primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, material: 0, mode: 4 }] }] : [],
    materials: [{ name: 'cad_metal', pbrMetallicRoughness: { baseColorFactor: [0.76, 0.78, 0.82, 1.0], metallicFactor: 0.25, roughnessFactor: 0.45 } }],
    bufferViews: vertCount > 0 ? [
      { buffer: 0, byteOffset: 0, byteLength: posBytes, target: 34962 },
      { buffer: 0, byteOffset: posBytes, byteLength: normBytes, target: 34962 },
    ] : [],
    accessors: vertCount > 0 ? [
      { bufferView: 0, componentType: 5126, count: vertCount, type: 'VEC3', min: [minX, minY, minZ], max: [maxX, maxY, maxZ] },
      { bufferView: 1, componentType: 5126, count: vertCount, type: 'VEC3' },
    ] : [],
    buffers: [{ byteLength: binLen }],
  };
  const enc = new TextEncoder().encode(JSON.stringify(gltf));
  const jsonPad = (4 - (enc.length % 4)) % 4;
  const jsonLen = enc.length + jsonPad;
  const totalLen = 12 + 8 + jsonLen + 8 + binLen;
  const out = new Uint8Array(totalLen);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546c67, true);
  dv.setUint32(4, 2, true);
  dv.setUint32(8, totalLen, true);
  dv.setUint32(12, jsonLen, true);
  dv.setUint32(16, 0x4e4f534a, true);
  out.set(enc, 20);
  for (let i = 0; i < jsonPad; i++) out[20 + enc.length + i] = 0x20;
  const binOff = 20 + jsonLen;
  dv.setUint32(binOff, binLen, true);
  dv.setUint32(binOff + 4, 0x004e4942, true);
  out.set(new Uint8Array(posArr.buffer), binOff + 8);
  out.set(new Uint8Array(normArr.buffer), binOff + 8 + posBytes);
  return new Blob([out], { type: 'model/gltf-binary' });
}

export function downloadActiveSceneCad(root: THREE.Object3D, unitLabel: string, format: 'stl' | 'glb'): void {
  const safeName = unitLabel.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'assembly';
  const blob = format === 'glb' ? buildBinaryGlbBlob(root, safeName) : buildBinaryStlBlob(root, safeName);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}.${format}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
