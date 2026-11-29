/**
 * FLOW OS 1.1 — Declarative Single-Source Manifest for `original` Mode Exhibits (`originalSubView = 1..N`).
 * Consumed by ZeroTextControls, CadViewport, doc_sync.mjs, and flow forge.
 * Add new exhibits via `npm run flow -- forge create --phase=original --slug=<slug> --title="<Title>"`.
 */

export interface OriginalExhibitExamConfig {
  readonly domainProfile?: string;
  readonly busVoltageV?: number;
  readonly ambientC?: number;
  readonly maxTjC?: number;
}

export interface OriginalExhibitSpec {
  readonly subView: number;
  readonly code: string;
  readonly slug: string;
  readonly buttonLabel: string;
  readonly title: string;
  readonly tooltip: string;
  readonly idPrefix: string;
  readonly certKey: string;
  readonly blueprintDir: string;
  readonly hasDynamicDemo: boolean;
  readonly examConfig?: OriginalExhibitExamConfig;
}

export const ORIGINAL_EXHIBITS: readonly OriginalExhibitSpec[] = [
  {
    subView: 1,
    code: '#01',
    slug: 'riimos_e1',
    buttonLabel: '#01 RIIMOS E1',
    title: 'RIIMOS E1',
    tooltip: 'RIIMOS E1 — 9,700円極限最安 0.135J 8丁機関銃 XYZ四足ロボット（128パーツ）',
    idPrefix: 'orig-e1-',
    certKey: 'original',
    blueprintDir: 'blueprints/riimos_e1',
    hasDynamicDemo: true,
  },
  {
    subView: 2,
    code: '#02',
    slug: 'kobot_m20',
    buttonLabel: '#02 KOBOT M20',
    title: 'KOBOT M20',
    tooltip: 'KOBOT M20 — 20部品構成 クローラ型自律点検小型ロボット（20パーツ）',
    idPrefix: 'orig-e2-',
    certKey: 'original_sv2',
    blueprintDir: 'blueprints/kobot_m20',
    hasDynamicDemo: false,
    examConfig: {
      domainProfile: 'mechatronics',
      busVoltageV: 18.5,
      ambientC: 25,
      maxTjC: 125,
    },
  },
  // @FLOW_FORGE:ORIGINAL_EXHIBITS
];

export function getMaxOriginalSubView(): number {
  return ORIGINAL_EXHIBITS.reduce((m, e) => Math.max(m, e.subView), 1);
}

export function getOriginalExhibitBySubView(subView: number): OriginalExhibitSpec | undefined {
  return ORIGINAL_EXHIBITS.find((e) => e.subView === subView);
}
