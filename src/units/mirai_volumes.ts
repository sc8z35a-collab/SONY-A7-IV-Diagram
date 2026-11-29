/**
 * FLOW OS 1.1 — Declarative Single-Source Manifest for `mirai_2028` Volumes (`miraiSubView = 1..N`).
 * Consumed by ZeroTextControls, CadViewport, doc_sync.mjs, and flow forge.
 * Add new volumes via `npm run flow -- forge create --phase=mirai_2028 --slug=<slug> --title="<Title>"`.
 */

export interface MiraiVolumeSpec {
  readonly subView: number;
  readonly fhId: string;
  readonly label: string;
  readonly tooltip: string;
  readonly extraClass?: string;
}

export const MIRAI_VOLUMES: readonly MiraiVolumeSpec[] = [
  {
    subView: 1,
    fhId: 'fh01',
    label: 'FH01 SPAD',
    tooltip: 'FH01 フルサイズ単一光子SPAD/QIS 3D積層センサー（16パーツ）',
  },
  {
    subView: 2,
    fhId: 'fh02',
    label: 'FH02 3層RGB',
    tooltip: 'FH02 ペロブスカイト/OPF 3層垂直RGBセンサー（16パーツ）',
  },
  {
    subView: 3,
    fhId: 'fh08',
    label: 'FH08 メタ50',
    tooltip: 'FH08 ASI逆設計 28mm・180g 50mm F1.4 自由曲面メタ光学レンズ（18パーツ）',
  },
  {
    subView: 4,
    fhId: 'fh32',
    label: 'FH32 MEMS空冷',
    tooltip: 'FH32 IP68水密隔離・超音波MEMSソリッドステート空冷モジュール（18パーツ）',
  },
  {
    subView: 5,
    fhId: 'fh25',
    label: 'FH25 3万nit',
    tooltip: 'FH25 30,000ニット・240Hz True-RGBタンデム パンケーキEVF（18パーツ）',
  },
  {
    subView: 6,
    fhId: 'fh20',
    label: 'FH20 2nm頭脳',
    tooltip: 'FH20 2nm/A16 GAA＋BSPDN 1,000 TOPS チップレットSoC（18パーツ）',
  },
  {
    subView: 7,
    fhId: 'fh17',
    label: 'FH17 磁気IBIS',
    tooltip: 'FH17 地球自転補正(15.04"/s)＋磁気浮上10–11段IBIS＆±2°チルト（18パーツ）',
  },
  {
    subView: 8,
    fhId: 'fh48',
    label: 'FH48 2028統合機',
    tooltip: 'FH48 2028年12月到達点 約800g・持続10–15W ポスト・カメラ統合機（18パーツ）',
    extraClass: 'mirai-sub-flagship',
  },
  // @FLOW_FORGE:MIRAI_VOLUMES
];

export function getMaxMiraiSubView(): number {
  return MIRAI_VOLUMES.reduce((m, v) => Math.max(m, v.subView), 1);
}
