/**
 * FLOW OS 1.1 — Prefix-Routed Lazy Schematic Dispatcher (`src/ui/schematics/lazyDispatch.ts`)
 *
 * Replaces the 6.1 MB monolithic `schematicsRegistry` browser chunk with per-unit dynamic `import()`
 * routes + an LRU SVG cache (<=256 entries), reducing per-click schematic downloads by ~95-98%.
 */

import { PartExplanation } from '../../assemblies/types';

type DiagramType = PartExplanation['diagramType'];
type WrapFn = (body: string) => string;
type LazyLoader = (type: DiagramType, wrap: WrapFn) => Promise<string | null>;

interface LazySchematicRoute {
  readonly test: (type: string) => boolean;
  readonly loaders: readonly LazyLoader[];
}

const wrap: WrapFn = (body: string) =>
  `<svg viewBox="0 0 320 118" xmlns="http://www.w3.org/2000/svg" style="font-family: ui-monospace, monospace;">${body}</svg>`;

const MAX_SVG_CACHE = 256;
const svgLruCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();

function lruGet(key: string): string | null {
  const hit = svgLruCache.get(key);
  if (hit === undefined) return null;
  svgLruCache.delete(key);
  svgLruCache.set(key, hit);
  return hit;
}

function lruSet(key: string, val: string): void {
  if (svgLruCache.has(key)) svgLruCache.delete(key);
  svgLruCache.set(key, val);
  if (svgLruCache.size > MAX_SVG_CACHE) {
    const oldest = svgLruCache.keys().next().value;
    if (oldest !== undefined) svgLruCache.delete(oldest);
  }
}

const legacyLoader: LazyLoader = (t, w) =>
  import('./legacyInlineSchematics').then((m) => m.renderLegacyInlineSchematicSvg(t, w));

const LAZY_SCHEMATIC_ROUTES: readonly LazySchematicRoute[] = [
  {
    test: (t) => t.startsWith('orig_e2_'),
    loaders: [
      (t) => import('./kobot_m20Schematics').then((m) => m.renderKobotM20SchematicSvg(t)),
    ],
  },
  // @FLOW_FORGE:LAZY_SCHEMATIC_ROUTES
  {
    test: (t) => t.startsWith('orig_'),
    loaders: [
      (t) => import('../originalHdSchematics').then((m) => m.renderOriginalHdSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('mirai_'),
    loaders: [
      (t) => import('../miraiHdSchematics').then((m) => m.renderMiraiHdSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('welcome_'),
    loaders: [
      (t) => import('../welcomeHdSchematics').then((m) => m.renderWelcomeHdSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('db_'),
    loaders: [
      (t) => import('../dryboxHdSchematics').then((m) => m.renderDryboxHdSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('xv2_'),
    loaders: [
      (t) => import('../bionzV2HdSchematics').then((m) => m.renderBionzV2HdSchematicSvg(t)),
      (t) => import('../phase28BionzV2Schematics').then((m) => m.renderPhase28BionzV2SchematicSvg(t)),
      (t) => import('../phase29BionzV2DeepSchematics').then((m) => m.renderPhase29BionzV2DeepSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('pv2_'),
    loaders: [
      (t) => import('../phase28PixelV2Schematics').then((m) => m.renderPhase28PixelV2SchematicSvg(t)),
      (t) => import('../phase29PixelV2DeepSchematics').then((m) => m.renderPhase29PixelV2DeepSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('xr_'),
    loaders: [
      (t) => import('../phase25BionzSchematics').then((m) => m.renderPhase25BionzSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('bat_'),
    loaders: [
      (t) => import('../phase26BatterySchematics').then((m) => m.renderPhase26BatterySchematicSvg(t)),
      (t) => import('../phase27BatteryUltraSchematics').then((m) => m.renderPhase27BatteryUltraSchematicSvg(t)),
      (t) => import('../phase30BatteryUltraSchematics').then((m) => m.renderPhase30BatteryUltraSchematicSvg(t)),
      (t) => import('../phase31BatteryUltraSchematics').then((m) => m.renderPhase31BatteryUltraSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('cfe_'),
    loaders: [
      (t) => import('../phase26CfexpressSchematics').then((m) => m.renderPhase26CfexpressSchematicSvg(t)),
      (t) => import('../phase27CfexpressUltraSchematics').then((m) => m.renderPhase27CfexpressUltraSchematicSvg(t)),
      (t) => import('../phase28CfexpressUltraSchematics').then((m) => m.renderPhase28CfexpressUltraSchematicSvg(t)),
      (t) => import('../phase29CfexpressUltraSchematics').then((m) => m.renderPhase29CfexpressUltraSchematicSvg(t)),
      (t) => import('../phase35CfexpressUltraSchematics').then((m) => m.renderPhase35CfexpressUltraSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('mi_'),
    loaders: [
      (t) => import('../phase25MiShoeSchematics').then((m) => m.renderPhase25MiShoeSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('mc_'),
    loaders: [
      (t) => import('../phase25MicSchematics').then((m) => m.renderPhase25MicSchematicSvg(t)),
      (t) => import('../phase30MicUltraSchematics').then((m) => m.renderPhase30MicUltraSchematicSvg(t)),
      (t) => import('../phase31MicUltraSchematics').then((m) => m.renderPhase31MicUltraSchematicSvg(t)),
      (t) => import('../phase36MicUltraSchematics').then((m) => m.renderPhase36MicUltraSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab0_'),
    loaders: [
      (t) => import('../phase30SensorFabSchematics').then((m) => m.renderPhase30SensorFabSchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab1_'),
    loaders: [
      (t) => import('../phase31SensorFabVol1Schematics').then((m) => m.renderPhase31SensorFabVol1SchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab2_'),
    loaders: [
      (t) => import('../phase32SensorFabVol2Schematics').then((m) => m.renderPhase32SensorFabVol2SchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab3_'),
    loaders: [
      (t) => import('../fabVol3HdSchematics').then((m) => m.renderPhase33SensorFabVol3SchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab4_'),
    loaders: [
      (t) => import('../fabVol4HdSchematics').then((m) => m.renderPhase34SensorFabVol4SchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('fab5_'),
    loaders: [
      (t) => import('../fabVol5HdSchematics').then((m) => m.renderPhase35SensorFabVol5SchematicSvg(t)),
    ],
  },
  {
    test: (t) => t.startsWith('evf_'),
    loaders: [
      (t) => import('../evfHdSchematics').then((m) => m.renderEvfHdSchematicSvg(t)),
      (t, w) => import('../phase11OpticsSchematics').then((m) => m.renderPhase11OpticsSchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase16EvfSchematics').then((m) => m.renderPhase16EvfSchematicSvg(t, w)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('lcd_'),
    loaders: [
      (t) => import('../lcdHdSchematics').then((m) => m.renderLcdHdSchematicSvg(t)),
      (t, w) => import('../phase11OpticsSchematics').then((m) => m.renderPhase11OpticsSchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase15LcdSchematics').then((m) => m.renderPhase15LcdSchematicSvg(t, w)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('shutter_'),
    loaders: [
      (t) => import('../shutterHdSchematics').then((m) => m.renderPhase34ShutterHdSchematicSvg(t)),
      (t, w) => import('../phase11BodySchematics').then((m) => m.renderPhase11BodySchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase13MountShutterSchematics').then((m) => m.renderPhase13MountShutterSchematicSvg(t, w)),
      (t, w) => import('../phase17ShutterAuditSchematics').then((m) => m.renderPhase17ShutterAuditSchematicSvg(t, w)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('mount_'),
    loaders: [
      (t) => import('../mountUltra34Schematics').then((m) => m.renderPhase34MountUltraSchematicSvg(t)),
      (t, w) => import('../phase11BodySchematics').then((m) => m.renderPhase11BodySchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase13MountShutterSchematics').then((m) => m.renderPhase13MountShutterSchematicSvg(t, w)),
      (t, w) => import('../phase18LensMountSchematics').then((m) => m.renderPhase18LensMountSchematicSvg(t, w)),
      (t) => import('../phase20MicroMountSchematics').then((m) => m.renderPhase20MicroMountSchematicSvg(t)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('lens_'),
    loaders: [
      (t, w) => import('../lensUltraSchematics').then((m) => m.renderUltraLensSchematicSvg(t, w)),
      (t, w) => import('../phase11OpticsSchematics').then((m) => m.renderPhase11OpticsSchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase18LensMountSchematics').then((m) => m.renderPhase18LensMountSchematicSvg(t, w)),
      (t, w) => import('../phase19UltraAnatomySchematics').then((m) => m.renderPhase19UltraAnatomySchematicSvg(t, w)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('mb_'),
    loaders: [
      (t, w) => import('../phase12MainBodySchematics').then((m) => m.renderPhase12MainBodySchematicSvg(t, w)),
      (t, w) => import('../phase16MainboardSchematics').then((m) => m.renderPhase16MainboardSchematicSvg(t, w)),
      (t, w) => import('../phase19UltraAnatomySchematics').then((m) => m.renderPhase19UltraAnatomySchematicSvg(t, w)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('body_'),
    loaders: [
      (t, w) => import('../phase12MainBodySchematics').then((m) => m.renderPhase12MainBodySchematicSvg(t, w)),
      (t, w) => import('../phase13BodySchematics').then((m) => m.renderPhase13BodySchematicSvg(t, w)),
      (t, w) => import('../phase16BodyAuditSchematics').then((m) => m.renderPhase16BodyAuditSchematicSvg(t, w)),
      (t) => import('../phase24BodyNextGenSchematics').then((m) => m.renderPhase24BodyNextGenSchematicSvg(t)),
      (t) => import('../phase25SensorBodySchematics').then((m) => m.renderPhase25SensorBodySchematicSvg(t)),
      legacyLoader,
    ],
  },
  {
    test: (t) => t.startsWith('micro_'),
    loaders: [
      (t, w) => import('../phase11BodySchematics').then((m) => m.renderPhase11BodySchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase14SensorSchematics').then((m) => m.renderPhase14SensorSchematicSvg(t, w)),
      (t, w) => import('../phase19UltraAnatomySchematics').then((m) => m.renderPhase19UltraAnatomySchematicSvg(t, w)),
      (t) => import('../phase20MicroMountSchematics').then((m) => m.renderPhase20MicroMountSchematicSvg(t)),
      (t) => import('../phase23MicroNextGenSchematics').then((m) => m.renderPhase23MicroNextGenSchematicSvg(t)),
      legacyLoader,
    ],
  },
  {
    test: (t) =>
      t.startsWith('sensor_') ||
      t.startsWith('stacked_') ||
      t.startsWith('sigma_') ||
      t.startsWith('ceramic_') ||
      t.startsWith('slvs_') ||
      t.startsWith('ibis_') ||
      t.startsWith('magnet_') ||
      t === 'baffle' ||
      t === 'sswf' ||
      t === 'olpf16' ||
      t === 'ircut' ||
      t === 'coverglass' ||
      t === 'wirebond',
    loaders: [
      (t) => import('../phase32SensorUltraSchematicsA').then((m) => m.renderPhase32SensorUltraSchematicA(t)),
      (t) => import('../phase32SensorUltraSchematicsB').then((m) => m.renderPhase32SensorUltraSchematicB(t)),
      (t) => import('../phase32SensorUltraSchematicsC').then((m) => m.renderPhase32SensorUltraSchematicC(t)),
      (t, w) => import('../phase11BodySchematics').then((m) => m.renderPhase11BodySchematicSvg(t, w)),
      (t, w) => import('../phase12SubsystemsSchematics').then((m) => m.renderPhase12SubsystemsSchematicSvg(t, w)),
      (t, w) => import('../phase14SensorSchematics').then((m) => m.renderPhase14SensorSchematicSvg(t, w)),
      (t, w) => import('../phase19UltraAnatomySchematics').then((m) => m.renderPhase19UltraAnatomySchematicSvg(t, w)),
      (t) => import('../phase25SensorBodySchematics').then((m) => m.renderPhase25SensorBodySchematicSvg(t)),
      legacyLoader,
    ],
  },
];

export function getCachedSchematicSvg(type: DiagramType): string | null {
  return lruGet(String(type));
}

export async function renderSchematicSvgLazy(type: DiagramType): Promise<string> {
  const key = String(type);
  const cached = lruGet(key);
  if (cached !== null) return cached;

  const pending = inFlightCache.get(key);
  if (pending) return pending;

  const p = (async () => {
    for (const route of LAZY_SCHEMATIC_ROUTES) {
      if (!route.test(key)) continue;
      for (const load of route.loaders) {
        const svg = await load(type, wrap);
        if (svg) {
          lruSet(key, svg);
          return svg;
        }
      }
    }
    const fallback = (await legacyLoader(type, wrap)) || wrap('');
    lruSet(key, fallback);
    return fallback;
  })().finally(() => {
    inFlightCache.delete(key);
  });

  inFlightCache.set(key, p);
  return p;
}
