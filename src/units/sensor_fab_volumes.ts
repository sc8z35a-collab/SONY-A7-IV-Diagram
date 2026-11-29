/**
 * FLOW OS 1.1 — Declarative Single-Source Manifest for `sensor_fab` Process Volumes (`fabVolume = 0..N`).
 * Consumed by ZeroTextControls, sensor_fab.ts, doc_sync.mjs, and flow forge.
 * Add new volumes via `npm run flow -- forge create --phase=sensor_fab --slug=<slug> --title="<Title>"`.
 */

import type { SensorFabStage, SensorFabVolume } from '../assemblies/types';

export interface SensorFabVolumeSpec {
  readonly vol: SensorFabVolume;
  readonly label: string;
  readonly titleJa: string;
  readonly stages: ReadonlyArray<{ readonly id: SensorFabStage; readonly label: string }>;
}

export const SENSOR_FAB_VOLUMES: readonly SensorFabVolumeSpec[] = [
  {
    vol: 0,
    label: 'Vol.0',
    titleJa: '半導体製造工程 全景・露光・方式比較',
    stages: [
      { id: 'overview', label: '全景' },
      { id: 'phases', label: '工程列' },
      { id: 'litho', label: '露光機' },
      { id: 'variants', label: '方式比較' },
    ],
  },
  {
    vol: 1,
    label: 'Vol.1',
    titleJa: '光電変換・世代構造・BSI・微細限界',
    stages: [
      { id: 'v1_overview', label: '全景' },
      { id: 'v1_photonics', label: '光電変換' },
      { id: 'v1_archs', label: '世代構造' },
      { id: 'v1_duel', label: 'BSI対決' },
      { id: 'v1_wall', label: '微細限界' },
    ],
  },
  {
    vol: 2,
    label: 'Vol.2',
    titleJa: '高純度精製・MCZ引上・研磨・エピ成長',
    stages: [
      { id: 'v2_overview', label: '全景' },
      { id: 'v2_refine', label: '高純度精製' },
      { id: 'v2_mcz', label: 'MCZ引上' },
      { id: 'v2_wafer', label: '研磨加工' },
      { id: 'v2_epi_ship', label: 'エピ成長' },
    ],
  },
  {
    vol: 3,
    label: 'Vol.3',
    titleJa: 'TCAD・設計検証・OPC補正・マスク製造',
    stages: [
      { id: 'v3_overview', label: '全景' },
      { id: 'v3_tcad', label: 'TCAD' },
      { id: 'v3_layout', label: '設計検証' },
      { id: 'v3_opc', label: 'OPC補正' },
      { id: 'v3_maskfab', label: 'マスク製造' },
    ],
  },
  {
    vol: 4,
    label: 'Vol.4',
    titleJa: 'DTI分離・埋込PD・縦型TG・ピニング',
    stages: [
      { id: 'v4_overview', label: '全景' },
      { id: 'v4_sti_dti', label: 'DTI分離' },
      { id: 'v4_ppd_mev', label: '埋込PD' },
      { id: 'v4_vtg_gate', label: '縦型TG' },
      { id: 'v4_pin_sab', label: 'ピニング' },
    ],
  },
  {
    vol: 5,
    label: 'Vol.5',
    titleJa: 'W/M1配線・Cu多層・最上層WAT・Cu-Cu接合',
    stages: [
      { id: 'v5_overview', label: '全景' },
      { id: 'v5_w_m1', label: 'W/M1配線' },
      { id: 'v5_m2_m4', label: 'Cu多層' },
      { id: 'v5_m5_wat', label: '最上層WAT' },
      { id: 'v5_hb_cmp', label: 'Cu-Cu接合' },
    ],
  },
  // @FLOW_FORGE:SENSOR_FAB_VOLUMES
];

export function getMaxSensorFabVolume(): number {
  return SENSOR_FAB_VOLUMES.reduce((m, v) => Math.max(m, v.vol), 0);
}
