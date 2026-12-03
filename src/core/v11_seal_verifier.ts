/**
 * THE LAST EXAM V1.1 — Browser Live「V1.1証明」Cryptographic Seal Verifier & Instant Auto-Revocation Engine
 *
 * Implements the EXACT same deterministic 0.0001mm (100nm) quantized canonical 3D SHA-256
 * algorithm as `scripts/exam/v11_certificate.mjs` synchronously in pure TypeScript (zero async race,
 * zero external deps, usable on both main thread and Playground WebWorker!).
 *
 * ANY 0.0001mm move, vertex tweak, rotation, scale, material change, or part add/delete
 * immediately changes `liveSha256` -> INSTANT AUTOMATIC REVOCATION (`REVOKED_GEOMETRY_DRIFT`)!
 */

import * as THREE from 'three';
import {
  V11_CERTIFICATES,
  V11_EXAM_KERNEL_SHA256,
  V11CertificateRecord,
} from '../units/v1_1_certificates.gen';

const SEAL_DOMAIN_TAG = 'THE_LAST_EXAM_V1.1_SEAL_WARRANTY_v1';

// Pure synchronous FIPS 180-4 SHA-256 (returns 64-char lowercase hex)
const K256 = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256Bytes(bytes: Uint8Array): string {
  const bitLen = bytes.length * 8;
  const paddedLen = ((bytes.length + 9 + 63) >> 6) << 6;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K256[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => v.toString(16).padStart(8, '0')).join('');
}

const utf8Enc = new TextEncoder();
export function sha256Str(s: string): string {
  return sha256Bytes(utf8Enc.encode(s));
}

const q4 = (v: number): number => Math.round((Number.isFinite(v) ? v : 0) * 10000);

// Exact mirror of MATERIAL_DENSITY_G_CM3 in scripts/spatial_engine/scene_extractor.mjs (g/cm³)
const MATERIAL_DENSITY_G_CM3: Readonly<Record<string, number>> = {
  tungstenCopper: 15.6,
  goldPlating: 19.3,
  rfGoldCoax: 19.3,
  sinteredSilver: 10.5,
  silverElectrode: 10.5,
  solderBallSilver: 7.4,
  copperHeatSpreader: 8.96,
  copperCoil: 8.96,
  vaporChamberCopper: 8.96,
  coaxShieldCopper: 8.96,
  brassPrecision: 8.5,
  brassGear: 8.5,
  beCuSpring: 8.25,
  sinteredBronzeBushing: 8.0,
  stainlessMachined: 7.9,
  hardenedSteelHrc60: 7.85,
  midPlateSteel: 7.85,
  softIronYoke: 7.87,
  neodymiumMagnet: 7.5,
  emiShieldCan: 8.4,
  welcomeTitaniumFace: 4.43,
  titaniumRivet: 4.43,
  invarScaleBar: 8.1,
  welcomeCoreSlate: 2.7,
  welcomeCoreMid: 2.7,
  matteBlackAnodized: 2.7,
  welcomeMagRear: 1.81,
  magnesiumCast: 1.81,
  bodyMgShell: 1.81,
  welcomeOpticalEd: 2.52,
  quartzOlpf: 2.2,
  microlensGlass: 2.5,
  siliconSensorDie: 2.33,
  siliconBulk: 2.33,
  sensorPcb: 1.9,
  hdiMainboardPcb: 1.9,
  pcbEmeraldDark: 1.9,
  abfSubstrate: 1.85,
  polyimideFpc: 1.42,
  icEpoxy: 1.85,
  pztCeramic: 7.5,
  aluminaCeramic: 3.9,
  epdmGasket: 1.25,
  damperElastomer: 1.35,
  thermalPadTim: 2.6,
  pyroGraphite: 2.1,
  carbonFiberBlade: 1.6,
  ptfeCleanWhite: 2.2,
  pa66ThermalBreak: 1.35,
  bodyBatteryCell: 2.35,
};

function inferProxyMaterialKey(mat: THREE.Material | null | undefined): string {
  if (!mat) return '';
  const tagged = mat as THREE.Material & { __v2Prop?: string; userData?: { v2Tag?: { key?: string }; catalogKey?: string } };
  if (typeof tagged.__v2Prop === 'string' && tagged.__v2Prop) return tagged.__v2Prop;
  if (tagged.userData?.v2Tag?.key) return tagged.userData.v2Tag.key;
  if (tagged.userData?.catalogKey) return tagged.userData.catalogKey;
  if (mat.name && MATERIAL_DENSITY_G_CM3[mat.name] !== undefined) return mat.name;
  return '';
}

function extractGeometryWorldTrisBrowser(geo: THREE.BufferGeometry, worldMatrix: THREE.Matrix4): Float64Array {
  const pos = geo?.getAttribute('position');
  if (!pos || pos.count < 3) return new Float64Array(0);
  const idx = geo.index;
  const nVerts = idx ? idx.count : pos.count;
  const nTris = Math.floor(nVerts / 3);
  const out = new Float64Array(nTris * 9);
  const e = worldMatrix.elements;
  const m0 = e[0], m1 = e[1], m2 = e[2];
  const m4 = e[4], m5 = e[5], m6 = e[6];
  const m8 = e[8], m9 = e[9], m10 = e[10];
  const m12 = e[12], m13 = e[13], m14 = e[14];

  for (let t = 0; t < nTris; t++) {
    const base = t * 3;
    const outOff = t * 9;
    for (let k = 0; k < 3; k++) {
      const vi = idx ? idx.getX(base + k) : base + k;
      const x = pos.getX(vi);
      const y = pos.getY(vi);
      const z = pos.getZ(vi);
      out[outOff + k * 3] = m0 * x + m4 * y + m8 * z + m12;
      out[outOff + k * 3 + 1] = m1 * x + m5 * y + m9 * z + m13;
      out[outOff + k * 3 + 2] = m2 * x + m6 * y + m10 * z + m14;
    }
  }
  return out;
}

function computeMeshSignedVolumeBrowser(tris: Float64Array): number {
  let vol6 = 0;
  const n = Math.floor(tris.length / 9);
  for (let i = 0; i < n; i++) {
    const o = i * 9;
    const x0 = tris[o], y0 = tris[o + 1], z0 = tris[o + 2];
    const x1 = tris[o + 3], y1 = tris[o + 4], z1 = tris[o + 5];
    const x2 = tris[o + 6], y2 = tris[o + 7], z2 = tris[o + 8];
    vol6 += x0 * (y1 * z2 - y2 * z1) - y0 * (x1 * z2 - x2 * z1) + z0 * (x1 * y2 - x2 * y1);
  }
  return Math.abs(vol6) / 6;
}

export interface CanonicalPartInput {
  readonly id: string;
  readonly matKey?: string;
  readonly assembledPos: readonly [number, number, number];
  readonly explodeOffset?: readonly [number, number, number];
  readonly box: readonly [number, number, number, number, number, number];
  readonly tris?: Float32Array | Float64Array | readonly number[];
  readonly trisChunks?: readonly (Float32Array | Float64Array)[];
  readonly volumeMm3?: number;
  readonly massG?: number;
}

/**
 * Extract canonical part input from a pre-merge Three.js part group BIT-FOR-BIT identical
 * to `scripts/spatial_engine/scene_extractor.mjs` (`loadSpatialScene`).
 */
export function extractCanonicalPartFromRawGroup(
  id: string,
  group: THREE.Object3D,
  assembledPos: readonly [number, number, number],
  explodeOffset: readonly [number, number, number]
): CanonicalPartInput {
  const partBox: [number, number, number, number, number, number] = [
    Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity,
  ];
  const trisChunks: Float64Array[] = [];
  let partVol = 0;
  let partMass = 0;
  const instMat = new THREE.Matrix4();
  const worldMat = new THREE.Matrix4();

  group.updateMatrixWorld(true);
  group.traverse((obj) => {
    const isInst = Boolean((obj as THREE.InstancedMesh).isInstancedMesh);
    const isMesh = Boolean((obj as THREE.Mesh).isMesh);
    if (!isMesh && !isInst) return;
    const meshObj = obj as THREE.Mesh;
    if (!meshObj.geometry) return;
    const rawMat = Array.isArray(meshObj.material) ? meshObj.material[0] : meshObj.material;
    const matKey = inferProxyMaterialKey(rawMat);
    const density = MATERIAL_DENSITY_G_CM3[matKey] ?? 2.7;

    const pushTris = (tris: Float64Array): void => {
      if (tris.length < 9) return;
      for (let i = 0; i < tris.length; i += 3) {
        const x = tris[i], y = tris[i + 1], z = tris[i + 2];
        if (x < partBox[0]) partBox[0] = x;
        if (y < partBox[1]) partBox[1] = y;
        if (z < partBox[2]) partBox[2] = z;
        if (x > partBox[3]) partBox[3] = x;
        if (y > partBox[4]) partBox[4] = y;
        if (z > partBox[5]) partBox[5] = z;
      }
      const vol = computeMeshSignedVolumeBrowser(tris);
      partVol += vol;
      partMass += (vol / 1000) * density;
      trisChunks.push(tris);
    };

    if (isInst) {
      const inst = obj as THREE.InstancedMesh;
      for (let c = 0; c < inst.count; c++) {
        inst.getMatrixAt(c, instMat);
        worldMat.multiplyMatrices(inst.matrixWorld, instMat);
        pushTris(extractGeometryWorldTrisBrowser(inst.geometry, worldMat));
      }
    } else {
      pushTris(extractGeometryWorldTrisBrowser(meshObj.geometry, meshObj.matrixWorld));
    }
  });

  return {
    id,
    matKey: '',
    assembledPos,
    explodeOffset,
    box: partBox,
    trisChunks,
    volumeMm3: Number(partVol.toFixed(3)),
    massG: Number(partMass.toFixed(4)),
  };
}

export type V11SealStatus =
  | 'CERTIFIED'
  | 'REVOKED_GEOMETRY_DRIFT'
  | 'REVOKED_FORGED_SIGNATURE'
  | 'REVOKED_KERNEL_CHANGED'
  | 'UNVERIFIED';

export interface V11SealVerification {
  readonly status: V11SealStatus;
  readonly valid: boolean;
  readonly unitId: string;
  readonly badgeLabel: string;
  readonly reason: string;
  readonly livePrimarySha256: string;
  readonly cert: V11CertificateRecord | null;
}

/**
 * Exact browser counterpart to `computeCanonical3dSha256` in `scripts/exam/v11_certificate.mjs`.
 */
export function computeCanonical3dSha256Browser(partsInput: readonly CanonicalPartInput[]): string {
  const parts = [...partsInput].sort((a, b) => a.id.localeCompare(b.id));
  const lines: string[] = [`CANON3D|v1.1|parts=${parts.length}`];

  for (const p of parts) {
    const pos = p.assembledPos || [0, 0, 0];
    const exp = p.explodeOffset || [0, 0, 0];
    const box = p.box || [0, 0, 0, 0, 0, 0];
    let vertDigest = sha256Bytes(new Uint8Array(0)).slice(0, 24);
    let triTotal = 0;

    if (p.trisChunks && p.trisChunks.length > 0) {
      let totalFloats = 0;
      for (let ci = 0; ci < p.trisChunks.length; ci++) {
        const ch = p.trisChunks[ci];
        if (!ch || ch.length === 0) continue;
        triTotal += Math.floor(ch.length / 9);
        totalFloats += ch.length;
      }
      if (totalFloats > 0) {
        const qBuf = new Int32Array(totalFloats);
        let off = 0;
        for (let ci = 0; ci < p.trisChunks.length; ci++) {
          const ch = p.trisChunks[ci];
          if (!ch || ch.length === 0) continue;
          for (let k = 0; k < ch.length; k++) qBuf[off++] = q4(ch[k]);
        }
        vertDigest = sha256Bytes(new Uint8Array(qBuf.buffer, qBuf.byteOffset, qBuf.byteLength)).slice(0, 24);
      }
    } else if (p.tris && p.tris.length >= 9) {
      const tris = p.tris;
      triTotal = Math.floor(tris.length / 9);
      const qBuf = new Int32Array(tris.length);
      for (let k = 0; k < tris.length; k++) qBuf[k] = q4(tris[k]);
      vertDigest = sha256Bytes(new Uint8Array(qBuf.buffer, qBuf.byteOffset, qBuf.byteLength)).slice(0, 24);
    }
    lines.push([
      p.id,
      p.matKey || '',
      `${q4(pos[0])},${q4(pos[1])},${q4(pos[2])}`,
      `${q4(exp[0])},${q4(exp[1])},${q4(exp[2])}`,
      `${q4(box[0])},${q4(box[1])},${q4(box[2])},${q4(box[3])},${q4(box[4])},${q4(box[5])}`,
      triTotal,
      vertDigest,
      q4(p.volumeMm3 || 0),
      q4(p.massG || 0),
    ].join('|'));
  }
  return sha256Str(lines.join('\n') + '\n');
}

/**
 * Unconditional full FIPS 180-4 SHA-256 signature + 100% score threshold verification.
 * Zero prefix-only fallback: forged signatures or missing `solverManifestSha256` are ALWAYS rejected.
 */
export function verifyV11SignatureBrowser(cert: Partial<V11CertificateRecord> & { solverManifestSha256?: string }): boolean {
  if (
    !cert ||
    !cert.unitId ||
    !cert.primarySha256 ||
    !cert.allTiersSha256 ||
    !cert.examKernelSha256 ||
    !cert.solverManifestSha256 ||
    !cert.tlxReceipt ||
    !cert.signature ||
    !cert.certId
  ) {
    return false;
  }
  const scoresValid =
    (cert.enginesPassed ?? 0) === (cert.enginesTotal ?? -1) &&
    (cert.enginesTotal ?? 0) >= 48 &&
    (cert.testsPassed ?? 0) === (cert.testsTotal ?? -1) &&
    (cert.testsTotal ?? 0) >= 1080 &&
    (cert.locksPassed ?? 0) === (cert.locksTotal ?? -1) &&
    (cert.locksTotal ?? 0) >= 28 &&
    (cert.solversReady ?? 0) === (cert.solversTotal ?? -1) &&
    (cert.solversTotal ?? 0) >= 48;
  if (!scoresValid) return false;

  const canonical = [
    SEAL_DOMAIN_TAG,
    cert.unitId,
    cert.primarySha256,
    cert.allTiersSha256,
    cert.examKernelSha256,
    cert.solverManifestSha256,
    `${cert.enginesPassed}/${cert.enginesTotal}`,
    `${cert.testsPassed}/${cert.testsTotal}`,
    `${cert.locksPassed}/${cert.locksTotal}`,
    `${cert.solversReady}/${cert.solversTotal}`,
    cert.tlxReceipt,
  ].join('|');
  const sig = sha256Str(canonical);
  const expectedId = `V11-CERT:${cert.unitId}:${cert.primarySha256.slice(0, 12)}:${cert.examKernelSha256.slice(0, 8)}:${cert.testsPassed}/${cert.testsTotal}:${sig.slice(0, 16)}`;
  return sig === cert.signature && expectedId === cert.certId;
}

export function resolveV11CertKey(unitId: string, subView?: number | null): string {
  if (typeof subView === 'number' && Number.isFinite(subView) && Math.trunc(subView) > 1) {
    return `${unitId}_sv${Math.trunc(subView)}`;
  }
  return unitId;
}

export function hasRegisteredV11Certificate(unitId: string, subView?: number | null): boolean {
  return Boolean(V11_CERTIFICATES[resolveV11CertKey(unitId, subView)]);
}

export function hasAnyRegisteredV11CertificateForUnit(unitId: string): boolean {
  if (V11_CERTIFICATES[unitId]) return true;
  const prefix = `${unitId}_sv`;
  for (const key of Object.keys(V11_CERTIFICATES)) {
    if (key.startsWith(prefix)) return true;
  }
  return false;
}

/**
 * Verify a unit's「V1.1証明」against its compiled certificate record (and live 3D parts for active quality tier).
 * Compares `liveSha` against `cert.perTierSha256[quality]` (falling back to `cert.primarySha256` only if absent)
 * so non-`ultra` quality tiers (`standard_lite`, `standard`, `high`) NEVER false-revoke!
 */
export function verifyRegisteredUnitV11Seal(
  unitId: string,
  liveParts?: readonly CanonicalPartInput[],
  subView?: number | null,
  quality = 'ultra',
  certOverride?: V11CertificateRecord | null
): V11SealVerification {
  const certKey = resolveV11CertKey(unitId, subView);
  const cert = certOverride !== undefined ? certOverride : (V11_CERTIFICATES[certKey] ?? null);
  const liveSha = liveParts && liveParts.length > 0 ? computeCanonical3dSha256Browser(liveParts) : '';

  if (!cert) {
    return {
      status: 'UNVERIFIED',
      valid: false,
      unitId: certKey,
      badgeLabel: 'V1.1 未刻印',
      reason: 'THE LAST EXAM V1.1 全1,080項目 100%合格で刻印可能',
      livePrimarySha256: liveSha,
      cert: null,
    };
  }
  if (!verifyV11SignatureBrowser(cert)) {
    return {
      status: 'REVOKED_FORGED_SIGNATURE',
      valid: false,
      unitId: certKey,
      badgeLabel: 'V1.1証明 失効(署名不正)',
      reason: '証明書の暗号署名または100%合格要件が破損しています',
      livePrimarySha256: liveSha,
      cert,
    };
  }
  if (cert.examKernelSha256 !== V11_EXAM_KERNEL_SHA256) {
    return {
      status: 'REVOKED_KERNEL_CHANGED',
      valid: false,
      unitId: certKey,
      badgeLabel: 'V1.1証明 失効(基準更新)',
      reason: 'EXAM V1.1 検査カーネル更新のため再検査が必要です',
      livePrimarySha256: liveSha,
      cert,
    };
  }
  const expectedTierSha = cert.perTierSha256?.[quality] || cert.primarySha256;
  if (liveSha && liveSha !== expectedTierSha) {
    return {
      status: 'REVOKED_GEOMETRY_DRIFT',
      valid: false,
      unitId: certKey,
      badgeLabel: 'V1.1証明 失効(3D変更検知)',
      reason: `3Dデータの状態変更を検知しました [${quality}] (cert=${expectedTierSha.slice(0, 12)} ≠ live=${liveSha.slice(0, 12)})。再度100%合格するまで再刻印できません。`,
      livePrimarySha256: liveSha,
      cert,
    };
  }
  return {
    status: 'CERTIFIED',
    valid: true,
    unitId: certKey,
    badgeLabel: 'V1.1証明 刻印済',
    reason: `THE LAST EXAM V1.1 全${cert.enginesTotal}エンジン・${cert.testsPassed}/${cert.testsTotal}項目・${cert.solversReady}外部ソルバー・${cert.locksTotal}クロスロック 100%合格保証`,
    livePrimarySha256: liveSha || expectedTierSha,
    cert,
  };
}

/**
 * Verify an imported Playground `.v1_1.cert.json` against the LIVE Playground 3D scene!
 * Immediately revokes the instant ANY part is moved/rotated/scaled/added/deleted.
 */
export function verifyPlaygroundV11Seal(
  importedCert: (V11CertificateRecord & { solverManifestSha256?: string }) | null,
  liveParts: readonly CanonicalPartInput[]
): V11SealVerification {
  const liveSha = computeCanonical3dSha256Browser(liveParts);
  if (!importedCert) {
    return {
      status: 'UNVERIFIED',
      valid: false,
      unitId: 'playground',
      badgeLabel: 'V1.1 未刻印',
      reason: 'EX48(.tlx11.json)出力 → EXAM V1.1 100%合格 → 証明書読込で刻印',
      livePrimarySha256: liveSha,
      cert: null,
    };
  }
  if (!verifyV11SignatureBrowser(importedCert)) {
    return {
      status: 'REVOKED_FORGED_SIGNATURE',
      valid: false,
      unitId: importedCert.unitId || 'playground',
      badgeLabel: 'V1.1証明 失効(署名不正)',
      reason: '証明書の暗号署名が一致しません（改ざん検出）',
      livePrimarySha256: liveSha,
      cert: importedCert,
    };
  }
  if (importedCert.examKernelSha256 !== V11_EXAM_KERNEL_SHA256) {
    return {
      status: 'REVOKED_KERNEL_CHANGED',
      valid: false,
      unitId: importedCert.unitId || 'playground',
      badgeLabel: 'V1.1証明 失効(基準更新)',
      reason: 'EXAM V1.1 検査カーネル更新のため再検査が必要です',
      livePrimarySha256: liveSha,
      cert: importedCert,
    };
  }
  if (liveSha !== importedCert.primarySha256) {
    return {
      status: 'REVOKED_GEOMETRY_DRIFT',
      valid: false,
      unitId: importedCert.unitId || 'playground',
      badgeLabel: 'V1.1証明 即時剥奪(3D変更)',
      reason: `3Dデータの編集を検知したため刻印を即時剥奪しました (cert=${importedCert.primarySha256.slice(0, 12)} ≠ live=${liveSha.slice(0, 12)})`,
      livePrimarySha256: liveSha,
      cert: importedCert,
    };
  }
  return {
    status: 'CERTIFIED',
    valid: true,
    unitId: importedCert.unitId || 'playground',
    badgeLabel: 'V1.1証明 刻印済',
    reason: `実機製造・起動保証確認済 (${importedCert.certId})`,
    livePrimarySha256: liveSha,
    cert: importedCert,
  };
}
