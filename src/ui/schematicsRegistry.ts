import { PartExplanation } from '../assemblies/types';
import { renderLegacyInlineSchematicSvg } from './schematics/legacyInlineSchematics';
import { renderUltraLensSchematicSvg } from './lensUltraSchematics';
import { renderPhase11BodySchematicSvg } from './phase11BodySchematics';
import { renderPhase11OpticsSchematicSvg } from './phase11OpticsSchematics';
import { renderPhase12MainBodySchematicSvg } from './phase12MainBodySchematics';
import { renderPhase12SubsystemsSchematicSvg } from './phase12SubsystemsSchematics';
import { renderPhase13MountShutterSchematicSvg } from './phase13MountShutterSchematics';
import { renderPhase13BodySchematicSvg } from './phase13BodySchematics';
import { renderPhase14SensorSchematicSvg } from './phase14SensorSchematics';
import { renderPhase15LcdSchematicSvg } from './phase15LcdSchematics';
import { renderPhase16MainboardSchematicSvg } from './phase16MainboardSchematics';
import { renderPhase16EvfSchematicSvg } from './phase16EvfSchematics';
import { renderPhase16BodyAuditSchematicSvg } from './phase16BodyAuditSchematics';
import { renderPhase17ShutterAuditSchematicSvg } from './phase17ShutterAuditSchematics';
import { renderPhase18LensMountSchematicSvg } from './phase18LensMountSchematics';
import { renderPhase19UltraAnatomySchematicSvg } from './phase19UltraAnatomySchematics';
import { renderPhase20MicroMountSchematicSvg } from './phase20MicroMountSchematics';
import { renderPhase23MicroNextGenSchematicSvg } from './phase23MicroNextGenSchematics';
import { renderPhase24BodyNextGenSchematicSvg } from './phase24BodyNextGenSchematics';
import { renderPhase25SensorBodySchematicSvg } from './phase25SensorBodySchematics';
import { renderPhase26BatterySchematicSvg } from './phase26BatterySchematics';
import { renderPhase26CfexpressSchematicSvg } from './phase26CfexpressSchematics';
import { renderPhase25BionzSchematicSvg } from './phase25BionzSchematics';
import { renderPhase25MiShoeSchematicSvg } from './phase25MiShoeSchematics';
import { renderPhase25MicSchematicSvg } from './phase25MicSchematics';
import { renderPhase27BatteryUltraSchematicSvg } from './phase27BatteryUltraSchematics';
import { renderPhase27CfexpressUltraSchematicSvg } from './phase27CfexpressUltraSchematics';
import { renderPhase28CfexpressUltraSchematicSvg } from './phase28CfexpressUltraSchematics';
import { renderPhase29CfexpressUltraSchematicSvg } from './phase29CfexpressUltraSchematics';
import { renderPhase35CfexpressUltraSchematicSvg } from './phase35CfexpressUltraSchematics';
import { renderPhase28PixelV2SchematicSvg } from './phase28PixelV2Schematics';
import { renderPhase28BionzV2SchematicSvg } from './phase28BionzV2Schematics';
import { renderPhase29PixelV2DeepSchematicSvg } from './phase29PixelV2DeepSchematics';
import { renderPhase29BionzV2DeepSchematicSvg } from './phase29BionzV2DeepSchematics';
import { renderPhase30BatteryUltraSchematicSvg } from './phase30BatteryUltraSchematics';
import { renderPhase30MicUltraSchematicSvg } from './phase30MicUltraSchematics';
import { renderPhase31BatteryUltraSchematicSvg } from './phase31BatteryUltraSchematics';
import { renderPhase31MicUltraSchematicSvg } from './phase31MicUltraSchematics';
import { renderPhase36MicUltraSchematicSvg } from './phase36MicUltraSchematics';
import { renderPhase30SensorFabSchematicSvg } from './phase30SensorFabSchematics';
import { renderPhase31SensorFabVol1SchematicSvg } from './phase31SensorFabVol1Schematics';
import { renderPhase32SensorFabVol2SchematicSvg } from './phase32SensorFabVol2Schematics';
import { renderPhase33SensorFabVol3SchematicSvg } from './fabVol3HdSchematics';
import { renderPhase34SensorFabVol4SchematicSvg } from './fabVol4HdSchematics';
import { renderPhase35SensorFabVol5SchematicSvg } from './fabVol5HdSchematics';
import { renderEvfHdSchematicSvg } from './evfHdSchematics';
import { renderLcdHdSchematicSvg } from './lcdHdSchematics';
import { renderPhase32SensorUltraSchematicA } from './phase32SensorUltraSchematicsA';
import { renderPhase32SensorUltraSchematicB } from './phase32SensorUltraSchematicsB';
import { renderPhase32SensorUltraSchematicC } from './phase32SensorUltraSchematicsC';
import { renderPhase34MountUltraSchematicSvg } from './mountUltra34Schematics';
import { renderPhase34ShutterHdSchematicSvg } from './shutterHdSchematics';
import { renderDryboxHdSchematicSvg } from './dryboxHdSchematics';
import { renderWelcomeHdSchematicSvg } from './welcomeHdSchematics';
import { renderBionzV2HdSchematicSvg } from './bionzV2HdSchematics';
import { renderMiraiHdSchematicSvg } from './miraiHdSchematics';
import { renderOriginalHdSchematicSvg } from './originalHdSchematics';
import { renderKobotM20SchematicSvg } from './schematics/kobot_m20Schematics';
// @FLOW_FORGE:SCHEMATIC_IMPORTS

/**
 * Generate bespoke technical physics/optics schematic SVG inside the explanation card.
 */
export function renderSchematicSvg(type: PartExplanation['diagramType']): string {
  const kobotM20Svg = renderKobotM20SchematicSvg(type);
  if (kobotM20Svg) return kobotM20Svg;
  // @FLOW_FORGE:SCHEMATIC_DISPATCH
  const originalHdSvg = renderOriginalHdSchematicSvg(type);
  if (originalHdSvg) return originalHdSvg;

  const miraiHdSvg = renderMiraiHdSchematicSvg(type);
  if (miraiHdSvg) return miraiHdSvg;

  const welcomeHdSvg = renderWelcomeHdSchematicSvg(type);
  if (welcomeHdSvg) return welcomeHdSvg;

  const bionzV2HdSvg = renderBionzV2HdSchematicSvg(type);
  if (bionzV2HdSvg) return bionzV2HdSvg;

  const phase34MountSvg = renderPhase34MountUltraSchematicSvg(type);
  if (phase34MountSvg) return phase34MountSvg;

  const phase34ShutterHdSvg = renderPhase34ShutterHdSchematicSvg(type);
  if (phase34ShutterHdSvg) return phase34ShutterHdSvg;

  const phase32SensorSvg =
    renderPhase32SensorUltraSchematicA(type) ??
    renderPhase32SensorUltraSchematicB(type) ??
    renderPhase32SensorUltraSchematicC(type);
  if (phase32SensorSvg) return phase32SensorSvg;

  const evfHdSvg = renderEvfHdSchematicSvg(type);
  if (evfHdSvg) return evfHdSvg;

  const lcdHdSvg = renderLcdHdSchematicSvg(type);
  if (lcdHdSvg) return lcdHdSvg;

  const phase33SensorFabVol3Svg = renderPhase33SensorFabVol3SchematicSvg(type);
  if (phase33SensorFabVol3Svg) return phase33SensorFabVol3Svg;

  const phase34SensorFabVol4Svg = renderPhase34SensorFabVol4SchematicSvg(type);
  if (phase34SensorFabVol4Svg) return phase34SensorFabVol4Svg;

  const phase35SensorFabVol5Svg = renderPhase35SensorFabVol5SchematicSvg(type);
  if (phase35SensorFabVol5Svg) return phase35SensorFabVol5Svg;

  const dryboxHdSvg = renderDryboxHdSchematicSvg(type);
  if (dryboxHdSvg) return dryboxHdSvg;

  const wrap = (body: string) =>
    `<svg viewBox="0 0 320 118" xmlns="http://www.w3.org/2000/svg" style="font-family: ui-monospace, monospace;">${body}</svg>`;

  const ultraLensSvg = renderUltraLensSchematicSvg(type, wrap);
  if (ultraLensSvg) return ultraLensSvg;

  const phase11BodySvg = renderPhase11BodySchematicSvg(type, wrap);
  if (phase11BodySvg) return phase11BodySvg;

  const phase11OpticsSvg = renderPhase11OpticsSchematicSvg(type, wrap);
  if (phase11OpticsSvg) return phase11OpticsSvg;

  const phase12MainBodySvg = renderPhase12MainBodySchematicSvg(type, wrap);
  if (phase12MainBodySvg) return phase12MainBodySvg;

  const phase12SubsystemsSvg = renderPhase12SubsystemsSchematicSvg(type, wrap);
  if (phase12SubsystemsSvg) return phase12SubsystemsSvg;

  const phase13MountShutterSvg = renderPhase13MountShutterSchematicSvg(type, wrap);
  if (phase13MountShutterSvg) return phase13MountShutterSvg;

  const phase13BodySvg = renderPhase13BodySchematicSvg(type, wrap);
  if (phase13BodySvg) return phase13BodySvg;

  const phase14SensorSvg = renderPhase14SensorSchematicSvg(type, wrap);
  if (phase14SensorSvg) return phase14SensorSvg;

  const phase15LcdSvg = renderPhase15LcdSchematicSvg(type, wrap);
  if (phase15LcdSvg) return phase15LcdSvg;

  const phase16MainboardSvg = renderPhase16MainboardSchematicSvg(type, wrap);
  if (phase16MainboardSvg) return phase16MainboardSvg;

  const phase16EvfSvg = renderPhase16EvfSchematicSvg(type, wrap);
  if (phase16EvfSvg) return phase16EvfSvg;

  const phase16BodyAuditSvg = renderPhase16BodyAuditSchematicSvg(type, wrap);
  if (phase16BodyAuditSvg) return phase16BodyAuditSvg;

  const phase17ShutterAuditSvg = renderPhase17ShutterAuditSchematicSvg(type, wrap);
  if (phase17ShutterAuditSvg) return phase17ShutterAuditSvg;

  const phase18LensMountSvg = renderPhase18LensMountSchematicSvg(type, wrap);
  if (phase18LensMountSvg) return phase18LensMountSvg;

  const phase19UltraSvg = renderPhase19UltraAnatomySchematicSvg(type, wrap);
  if (phase19UltraSvg) return phase19UltraSvg;

  const phase20MicroMountSvg = renderPhase20MicroMountSchematicSvg(type);
  if (phase20MicroMountSvg) return phase20MicroMountSvg;

  const phase23MicroNextGenSvg = renderPhase23MicroNextGenSchematicSvg(type);
  if (phase23MicroNextGenSvg) return phase23MicroNextGenSvg;

  const phase24BodyNextGenSvg = renderPhase24BodyNextGenSchematicSvg(type);
  if (phase24BodyNextGenSvg) return phase24BodyNextGenSvg;

  const phase25SensorBodySvg = renderPhase25SensorBodySchematicSvg(type);
  if (phase25SensorBodySvg) return phase25SensorBodySvg;

  const phase26BatterySvg = renderPhase26BatterySchematicSvg(type);
  if (phase26BatterySvg) return phase26BatterySvg;

  const phase26CfexpressSvg = renderPhase26CfexpressSchematicSvg(type);
  if (phase26CfexpressSvg) return phase26CfexpressSvg;

  const phase25BionzSvg = renderPhase25BionzSchematicSvg(type);
  if (phase25BionzSvg) return phase25BionzSvg;

  const phase25MiShoeSvg = renderPhase25MiShoeSchematicSvg(type);
  if (phase25MiShoeSvg) return phase25MiShoeSvg;

  const phase25MicSvg = renderPhase25MicSchematicSvg(type);
  if (phase25MicSvg) return phase25MicSvg;

  const phase27BatteryUltraSvg = renderPhase27BatteryUltraSchematicSvg(type);
  if (phase27BatteryUltraSvg) return phase27BatteryUltraSvg;

  const phase27CfexpressUltraSvg = renderPhase27CfexpressUltraSchematicSvg(type);
  if (phase27CfexpressUltraSvg) return phase27CfexpressUltraSvg;

  const phase28CfexpressUltraSvg = renderPhase28CfexpressUltraSchematicSvg(type);
  if (phase28CfexpressUltraSvg) return phase28CfexpressUltraSvg;

  const phase29CfexpressUltraSvg = renderPhase29CfexpressUltraSchematicSvg(type);
  if (phase29CfexpressUltraSvg) return phase29CfexpressUltraSvg;

  const phase35CfexpressUltraSvg = renderPhase35CfexpressUltraSchematicSvg(type);
  if (phase35CfexpressUltraSvg) return phase35CfexpressUltraSvg;

  const phase28PixelV2Svg = renderPhase28PixelV2SchematicSvg(type);
  if (phase28PixelV2Svg) return phase28PixelV2Svg;

  const phase28BionzV2Svg = renderPhase28BionzV2SchematicSvg(type);
  if (phase28BionzV2Svg) return phase28BionzV2Svg;

  const phase29PixelV2DeepSvg = renderPhase29PixelV2DeepSchematicSvg(type);
  if (phase29PixelV2DeepSvg) return phase29PixelV2DeepSvg;

  const phase29BionzV2DeepSvg = renderPhase29BionzV2DeepSchematicSvg(type);
  if (phase29BionzV2DeepSvg) return phase29BionzV2DeepSvg;

  const phase30BatteryUltraSvg = renderPhase30BatteryUltraSchematicSvg(type);
  if (phase30BatteryUltraSvg) return phase30BatteryUltraSvg;

  const phase30MicUltraSvg = renderPhase30MicUltraSchematicSvg(type);
  if (phase30MicUltraSvg) return phase30MicUltraSvg;

  const phase31BatteryUltraSvg = renderPhase31BatteryUltraSchematicSvg(type);
  if (phase31BatteryUltraSvg) return phase31BatteryUltraSvg;

  const phase31MicUltraSvg = renderPhase31MicUltraSchematicSvg(type);
  if (phase31MicUltraSvg) return phase31MicUltraSvg;

  const phase36MicUltraSvg = renderPhase36MicUltraSchematicSvg(type);
  if (phase36MicUltraSvg) return phase36MicUltraSvg;

  const phase30SensorFabSvg = renderPhase30SensorFabSchematicSvg(type);
  if (phase30SensorFabSvg) return phase30SensorFabSvg;

  const phase31SensorFabVol1Svg = renderPhase31SensorFabVol1SchematicSvg(type);
  if (phase31SensorFabVol1Svg) return phase31SensorFabVol1Svg;

  const phase32SensorFabVol2Svg = renderPhase32SensorFabVol2SchematicSvg(type);
  if (phase32SensorFabVol2Svg) return phase32SensorFabVol2Svg;

  return renderLegacyInlineSchematicSvg(type, wrap);
}
