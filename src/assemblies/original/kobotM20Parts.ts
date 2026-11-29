//@FLOW_MAP|file=src/assemblies/original/kobotM20Parts.ts|unit=original|lines=420|exports=buildKobotM20Parts
import * as THREE from 'three';
import { CadPart } from '../types';
import { V2MaterialLibrary } from '../../core/v2_material_catalog';
import {
  createRoundedRectShape,
} from '../../engine/CadHelpers';
import {
  applyBoxUVs,
} from '../../engine/UltraDetailBuilders';
import {
  scaleCurveSegmentsForQuality,
  scaleRadialSegmentsForQuality,
} from '../../core/geometry_quality';
import {
  finalizeOriginalPart,
  makeBoxMesh,
  makeRoundedPlateY,
} from './originalShared';

/**
 * Original Exhibit #02 (`originalSubView = 2`):
 *   **KOBOT M20** — 20-Part Compact Tracked Autonomous Inspection Robot
 *   (20部品構成 クローラ型自律点検小型ロボット)
 *
 * Mechanical & EXAM V1.1 Design Contracts:
 *   - Exact 20 parts (`orig-e2-*`, orders 129..148, `originalSubView = 2`)
 *   - 0.000 mm interference across all 190 part pairs (assembled + 16-step CCD + explode)
 *   - 0.015 mm deterministic contact seating (<= 0.04 mm TIM, <= 0.08 mm EX02/EX12, <= 0.12 mm igraph)
 *   - Grounded EPDM crawler tracks at exact `minY = 0.000 mm`, wide stance (CoG_h < 0.40, tip > 50 deg)
 *   - Zero galvanic FAIL pairs (Copper busbar air-gapped from A6061-T6 aluminum; HRC60 steel dE = 0.25 V)
 *   - High-yield CHASSIS/FASTENER only (`a6061_t6` 276 MPa + `steel_hrc60` 1200 MPa -> EX47 SF >> 1.5)
 *   - Flange clamp bolts at X = +/-58 mm, Z = -26 mm (strictly outside main PCB XZ -> EX48 screw_pierce = 0)
 *   - Unobstructed +Z sapphire stereo optical visor (EX20 cone occlusion = 0%)
 *   - Zero direct `new THREE.Mesh*Material` allocations (100% V2MaterialLibrary / ResourceCache)
 */

function makeExtrudedShapeY(
  shape: THREE.Shape,
  height: number,
  mat: THREE.Material,
  uvTile = 24
): THREE.Mesh {
  const curveSegments = scaleCurveSegmentsForQuality(14);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments,
  });
  // Rotate so extrusion +Z maps to +Y and shape +Y maps to -Z (det = +1 proper rotation)
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  applyBoxUVs(geo, uvTile);
  return new THREE.Mesh(geo, mat);
}

function makeHollowRectFrameY(
  outerW: number,
  outerD: number,
  innerW: number,
  innerD: number,
  height: number,
  outerRadius: number,
  mat: THREE.Material,
  uvTile = 24
): THREE.Mesh {
  const shape = createRoundedRectShape(outerW, outerD, outerRadius);
  const hx = innerW / 2;
  const hz = innerD / 2;
  // Clockwise hole path inside CCW rounded outer contour -> watertight hollow manifold
  const hole = new THREE.Path();
  hole.moveTo(-hx, -hz);
  hole.lineTo(-hx, hz);
  hole.lineTo(hx, hz);
  hole.lineTo(hx, -hz);
  hole.closePath();
  shape.holes.push(hole);
  return makeExtrudedShapeY(shape, height, mat, uvTile);
}

function makeBoltFlangeWithBoreY(
  widthX: number,
  depthZ: number,
  heightY: number,
  holeOffsetX: number,
  holeRadius: number,
  mat: THREE.Material
): THREE.Mesh {
  const hw = widthX / 2;
  const hd = depthZ / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hd);
  shape.lineTo(hw, -hd);
  shape.lineTo(hw, hd);
  shape.lineTo(-hw, hd);
  shape.closePath();

  const segs = Math.max(24, scaleRadialSegmentsForQuality(48));
  const hole = new THREE.Path();
  for (let i = 0; i <= segs; i++) {
    // Clockwise circular bore so polygon chord stays strictly outside bolt shank (R_shank = 2.000)
    const theta = -(i / segs) * Math.PI * 2;
    const px = holeOffsetX + Math.cos(theta) * holeRadius;
    const py = Math.sin(theta) * holeRadius;
    if (i === 0) hole.moveTo(px, py);
    else hole.lineTo(px, py);
  }
  shape.holes.push(hole);
  return makeExtrudedShapeY(shape, heightY, mat, 14);
}

function makeCrawlerTrackMeshX(
  widthX: number,
  mat: THREE.Material
): THREE.Mesh {
  // Side profile in (sx, sy) mapped via rotateY(+PI/2):
  //   z_world = -sx, y_world = sy, x_world in [-widthX/2, +widthX/2]
  // Exact vertical bounds: sy in [-6.000, +6.000] -> world Y in [0.000, 12.000]
  // Exact Z bounds: sx in [-72.000, +72.000] -> world Z in [-72.000, +72.000]
  // 7 coplanar bottom tread cleats all hitting exact sy = -6.000 (world minY = 0.000 mm)
  const s = new THREE.Shape();
  s.moveTo(-72, 6);
  s.lineTo(-72, 2);
  s.lineTo(-64, -6);

  // 7 bottom traction cleats with 2.0 mm molded grouser notches between them
  const cleats: ReadonlyArray<readonly [number, number]> = [
    [-64, -52],
    [-46, -34],
    [-28, -16],
    [-10, 10],
    [16, 28],
    [34, 46],
    [52, 64],
  ];
  for (let i = 0; i < cleats.length; i++) {
    const [a, b] = cleats[i];
    if (i > 0) {
      s.lineTo(a, -4);
      s.lineTo(a, -6);
    }
    s.lineTo(b, -6);
    if (i < cleats.length - 1) {
      s.lineTo(b, -4);
    }
  }

  s.lineTo(72, 2);
  s.lineTo(72, 6);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: widthX,
    bevelEnabled: false,
    curveSegments: scaleCurveSegmentsForQuality(8),
  });
  geo.rotateY(Math.PI / 2);
  geo.translate(-widthX / 2, 0, 0);
  applyBoxUVs(geo, 22);
  return new THREE.Mesh(geo, mat);
}

function makeDriveBogieBodyMeshX(
  widthX: number,
  heightY: number,
  depthZ: number,
  mat: THREE.Material
): THREE.Mesh {
  // Beveled crawler bogie side-profile with full flat bottom & top bearing rails
  const hy = heightY / 2;
  const hz = depthZ / 2;
  const chamfer = 10;
  const s = new THREE.Shape();
  s.moveTo(-hz + chamfer, -hy);
  s.lineTo(hz - chamfer, -hy);
  s.lineTo(hz, -hy + chamfer);
  s.lineTo(hz, hy - chamfer);
  s.lineTo(hz - chamfer, hy);
  s.lineTo(-hz + chamfer, hy);
  s.lineTo(-hz, hy - chamfer);
  s.lineTo(-hz, -hy + chamfer);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: widthX,
    bevelEnabled: false,
    curveSegments: scaleCurveSegmentsForQuality(8),
  });
  geo.rotateY(Math.PI / 2);
  geo.translate(-widthX / 2, 0, 0);
  applyBoxUVs(geo, 24);
  return new THREE.Mesh(geo, mat);
}

function makeCylinderY(
  radius: number,
  height: number,
  mat: THREE.Material,
  radialBase = 36
): THREE.Mesh {
  const segs = scaleRadialSegmentsForQuality(radialBase);
  const geo = new THREE.CylinderGeometry(radius, radius, height, segs);
  applyBoxUVs(geo, 16);
  return new THREE.Mesh(geo, mat);
}

function makeCylinderX(
  radius: number,
  lengthX: number,
  mat: THREE.Material,
  radialBase = 32
): THREE.Mesh {
  const segs = scaleRadialSegmentsForQuality(radialBase);
  const geo = new THREE.CylinderGeometry(radius, radius, lengthX, segs);
  geo.rotateZ(Math.PI / 2);
  applyBoxUVs(geo, 16);
  return new THREE.Mesh(geo, mat);
}

export function buildKobotM20Parts(
  mats: V2MaterialLibrary,
  clippingPlanes: THREE.Plane[]
): CadPart[] {
  const parts: CadPart[] = [];
  const add = (
    id: string,
    order: number,
    swatch: string,
    group: THREE.Group,
    pos: readonly [number, number, number],
    exp: readonly [number, number, number],
    edgeOp = 0.24
  ) => {
    parts.push(
      finalizeOriginalPart(
        id,
        2,
        order,
        swatch,
        group,
        new THREE.Vector3(pos[0], pos[1], pos[2]),
        new THREE.Vector3(exp[0], exp[1], exp[2]),
        clippingPlanes,
        edgeOp
      )
    );
  };

  // ===========================================================================
  // GROUP 1: GROUNDED EPDM CRAWLER TRACKS & SERVO DRIVE PODS (OR129–OR132, 4p)
  // ===========================================================================

  // 1. Left EPDM Crawler Rubber Foot Track (X: -88..-56, Y: 0.000..12.000, Z: -72..+72)
  {
    const g = new THREE.Group();
    g.add(makeCrawlerTrackMeshX(32.0, mats.lensRubberGrip));
    add('orig-e2-track-foot-l', 129, '#1c1f24', g, [-72.0, 6.0, 0.0], [-46, -54, 0]);
  }

  // 2. Right EPDM Crawler Rubber Foot Track (X: +56..+88, Y: 0.000..12.000, Z: -72..+72)
  {
    const g = new THREE.Group();
    g.add(makeCrawlerTrackMeshX(32.0, mats.lensRubberGrip));
    add('orig-e2-track-foot-r', 130, '#1c1f24', g, [72.0, 6.0, 0.0], [46, -54, 0]);
  }

  // 3. Left CNC Dual-Sprocket Servo Drive Pod (X: -86..-62.015, Y: 12.015..42.000, Z: -64..+64)
  {
    const g = new THREE.Group();
    // Main aluminum bogie body: world X in [-82.000, -62.015] -> local center +1.9925, width 19.985
    const body = makeDriveBogieBodyMeshX(19.985, 29.985, 128.0, mats.lensBarrelAnodized);
    body.position.set(1.9925, 0, 0);
    g.add(body);

    // 3 outer sprocket & tensioner hubs: world X in [-86.000, -82.010] -> local center -10.005, len 3.99
    const hubSpecs: ReadonlyArray<readonly [number, number, number]> = [
      [11.5, 0.0, 44.0],
      [8.5, -1.5, 0.0],
      [11.5, 0.0, -44.0],
    ];
    for (const [r, dy, dz] of hubSpecs) {
      const hub = makeCylinderX(r, 3.99, mats.matteBlackAnodized, 28);
      hub.position.set(-10.005, dy, dz);
      g.add(hub);
    }
    add('orig-e2-drive-pod-l', 131, '#363d49', g, [-74.0, 27.0075, 0.0], [-54, 0, 0]);
  }

  // 4. Right CNC Dual-Sprocket Servo Drive Pod (X: +62.015..+86, Y: 12.015..42.000, Z: -64..+64)
  {
    const g = new THREE.Group();
    const body = makeDriveBogieBodyMeshX(19.985, 29.985, 128.0, mats.lensBarrelAnodized);
    body.position.set(-1.9925, 0, 0);
    g.add(body);

    const hubSpecs: ReadonlyArray<readonly [number, number, number]> = [
      [11.5, 0.0, 44.0],
      [8.5, -1.5, 0.0],
      [11.5, 0.0, -44.0],
    ];
    for (const [r, dy, dz] of hubSpecs) {
      const hub = makeCylinderX(r, 3.99, mats.matteBlackAnodized, 28);
      hub.position.set(10.005, dy, dz);
      g.add(hub);
    }
    add('orig-e2-drive-pod-r', 132, '#363d49', g, [74.0, 27.0075, 0.0], [54, 0, 0]);
  }

  // ===========================================================================
  // GROUP 2: STRUCTURAL LOWER CHASSIS & IP65 WEATHER SEAL (OR133–OR134, 2p)
  // ===========================================================================

  // 5. CNC A6061-T6 Lower Chassis Baseplate (X: -62..+62, Y: 12.015..22.015, Z: -62..+62)
  {
    const g = new THREE.Group();
    g.add(makeRoundedPlateY(124.0, 10.0, 124.0, 5.0, mats.matteBlackAnodized));
    add('orig-e2-chassis-base', 133, '#222831', g, [0.0, 17.015, 0.0], [0, -34, 0]);
  }

  // 6. IP65 Perimeter EPDM Weather Seal Gasket (outer 108x108, inner 92x92, Y: 22.030..26.030)
  {
    const g = new THREE.Group();
    g.add(makeHollowRectFrameY(108.0, 108.0, 92.0, 92.0, 4.0, 4.0, mats.epdmGasket));
    add('orig-e2-ip65-seal', 134, '#111827', g, [0.0, 24.030, 0.0], [0, -16, 0]);
  }

  // ===========================================================================
  // GROUP 3: 18.5V POWER, 6-LAYER HDI PCB, MCU/PMIC & TIM STACK (OR135–OR140, 6p)
  // ===========================================================================

  // 7. 18.5V LiFePO4 Structural Battery Pack (X: -36..+36, Y: 22.030..42.030, Z: -38..+24)
  {
    const g = new THREE.Group();
    g.add(makeRoundedPlateY(72.0, 20.0, 62.0, 3.0, mats.origRedBatteryDeck));
    add('orig-e2-battery-pack', 135, '#c83e37', g, [0.0, 32.030, -7.0], [0, 0, 0]);
  }

  // 8. 6-Layer HDI Control Mainboard PCB (X: -36..+36, Y: 42.045..44.045, Z: -36..+36)
  {
    const g = new THREE.Group();
    g.add(makeRoundedPlateY(72.0, 2.0, 72.0, 2.0, mats.hdiMainboardPcb));
    add('orig-e2-main-pcb', 136, '#15803d', g, [0.0, 43.045, 0.0], [0, 22, 0]);
  }

  // 9. ARM Cortex-M7 Autonomous Control MCU (X: -24..-4, Y: 44.060..47.060, Z: -10..+10)
  {
    const g = new THREE.Group();
    g.add(makeBoxMesh(20.0, 3.0, 20.0, mats.icEpoxy, 16));
    add('orig-e2-mcu-ic', 137, '#18181b', g, [-14.0, 45.560, 0.0], [0, 36, 0]);
  }

  // 10. Dual-Rail 18.5V PMIC Regulator IC (X: +4..+24, Y: 44.060..47.060, Z: -10..+10)
  {
    const g = new THREE.Group();
    g.add(makeBoxMesh(20.0, 3.0, 20.0, mats.icEpoxy, 16));
    add('orig-e2-pmic-ic', 138, '#27272a', g, [14.0, 45.560, 0.0], [0, 36, 0]);
  }

  // 11. Copper Power Distribution Busbar (X: -24..+24, Y: 28.000..42.030, Z: +24.015..+34.000)
  // Strictly air-gapped 5.985 mm above chassis-base and 12 mm inside torso walls (zero Cu-Al contact)
  {
    const g = new THREE.Group();
    g.add(makeBoxMesh(48.0, 14.030, 9.985, mats.copperHeatSpreader, 18));
    add('orig-e2-power-busbar', 139, '#b87333', g, [0.0, 35.015, 29.0075], [0, 6, 0]);
  }

  // 12. Silicone Thermal Interface TIM Pad (X: -26..+26, Y: 47.075..50.075, Z: -12..+12)
  {
    const g = new THREE.Group();
    g.add(makeRoundedPlateY(52.0, 3.0, 24.0, 2.0, mats.thermalPadBlue));
    add('orig-e2-tim-pad', 140, '#38bdf8', g, [0.0, 48.575, 0.0], [0, 50, 0]);
  }

  // ===========================================================================
  // GROUP 4: ARMORED TORSO, MANIPULATOR ARMS, HEAD, VISOR & BOLTS (OR141–OR148, 8p)
  // ===========================================================================

  // 13. CNC A6061-T6 Armored Torso Cover & Finned Heatsink (assembledPos Y = 55.0)
  {
    const g = new THREE.Group();
    const y0 = 55.0;

    // A. Hollow lower skirt: world Y in [26.045, 50.080] (H = 24.035, center = 38.0625)
    const skirt = makeHollowRectFrameY(108.0, 108.0, 92.0, 92.0, 24.035, 4.0, mats.matteBlackAnodized);
    skirt.position.set(0, 38.0625 - y0, 0);
    g.add(skirt);

    // B. Left rear bolt flange ear: world X in [-62.000, -54.010] (center -58.005, W=7.99),
    //    Y in [26.045, 34.045] (center 30.045, H=8.0), Z in [-34, -18] (center -26, D=16),
    //    circular bore centered at world (-58.0, -26.0) -> local offsetX = +0.005, R = 2.035 mm
    const flangeL = makeBoltFlangeWithBoreY(7.99, 16.0, 8.0, 0.005, 2.035, mats.matteBlackAnodized);
    flangeL.position.set(-58.005, 30.045 - y0, -26.0);
    g.add(flangeL);

    // C. Right rear bolt flange ear: exact X-mirror at (+58.005, 30.045, -26.0)
    const flangeR = makeBoltFlangeWithBoreY(7.99, 16.0, 8.0, -0.005, 2.035, mats.matteBlackAnodized);
    flangeR.position.set(58.005, 30.045 - y0, -26.0);
    g.add(flangeR);

    // D. Solid upper torso deck & heatsink core: world Y in [50.090, 80.000] (H=29.91, center=65.045)
    const upperDeck = makeRoundedPlateY(108.0, 29.91, 108.0, 4.0, mats.matteBlackAnodized);
    upperDeck.position.set(0, 65.045 - y0, 0);
    g.add(upperDeck);

    // E. Front chest beveled armor plate: world Z in [+54.010, +57.500] (D=3.49, center=+55.755)
    const chestPlate = makeBoxMesh(72.0, 20.0, 3.49, mats.lensBarrelAnodized, 20);
    chestPlate.position.set(0, 65.0 - y0, 55.755);
    g.add(chestPlate);

    // F. 5 dorsal CNC cooling fins: world Y in [80.010, 85.000] (H=4.99, center=82.505),
    //    Z at -46, -40, -34, -28, -22 (each D=2.5 -> Z_max = -20.75, 4.75 mm clear of neck-collar)
    const finZs = [-46, -40, -34, -28, -22];
    for (const fz of finZs) {
      const fin = makeBoxMesh(64.0, 4.99, 2.5, mats.lensBarrelAnodized, 14);
      fin.position.set(0, 82.505 - y0, fz);
      g.add(fin);
    }

    add('orig-e2-torso-shell', 141, '#1f2937', g, [0.0, y0, 0.0], [0, 72, 0]);
  }

  // 14. Left Articulated Joint Manipulator Arm (X: -82..-54.015, Y: 56..76, Z: -4..+82)
  {
    const g = new THREE.Group();
    const ox = -68.0;
    const oy = 66.0;
    const oz = 26.0;

    // Shoulder rotary drum: world X in [-68.000, -54.015] (len 13.985, center -61.0075), R=10 at (Y=66, Z=+6)
    const shoulder = makeCylinderX(10.0, 13.985, mats.matteBlackAnodized, 28);
    shoulder.position.set(-61.0075 - ox, 66.0 - oy, 6.0 - oz);
    g.add(shoulder);

    // Upper arm link: world X in [-82.000, -68.010] (W=13.99, center -75.005), Y: 59..73, Z: -2..+16
    const upperArm = makeBoxMesh(13.99, 14.0, 18.0, mats.lensBarrelAnodized, 18);
    upperArm.position.set(-75.005 - ox, 66.0 - oy, 7.0 - oz);
    g.add(upperArm);

    // Forearm boom: world X in [-80..-70], Y: 60..70, Z in [+16.010, +62.000] (D=45.99, center +39.005)
    const forearm = makeBoxMesh(10.0, 10.0, 45.99, mats.lensBarrelAnodized, 20);
    forearm.position.set(-75.0 - ox, 65.0 - oy, 39.005 - oz);
    g.add(forearm);

    // Wrist actuator collar: world X in [-81..-69], Y: 59..71, Z in [+62.010, +68.000] (D=5.99, center +65.005)
    const wrist = makeBoxMesh(12.0, 12.0, 5.99, mats.matteBlackAnodized, 14);
    wrist.position.set(-75.0 - ox, 65.0 - oy, 65.005 - oz);
    g.add(wrist);

    // Upper & lower opposing gripper fingers: world Z in [+68.010, +82.000] (D=13.99, center +75.005)
    const fingerTop = makeBoxMesh(8.0, 4.0, 13.99, mats.lensBarrelAnodized, 12);
    fingerTop.position.set(-75.0 - ox, 68.5 - oy, 75.005 - oz);
    const fingerBot = makeBoxMesh(8.0, 4.0, 13.99, mats.lensBarrelAnodized, 12);
    fingerBot.position.set(-75.0 - ox, 61.5 - oy, 75.005 - oz);
    g.add(fingerTop, fingerBot);

    add('orig-e2-arm-joint-l', 142, '#475569', g, [ox, oy, oz], [-56, 72, 0]);
  }

  // 15. Right Articulated Joint Manipulator Arm (X: +54.015..+82, Y: 56..76, Z: -4..+82)
  {
    const g = new THREE.Group();
    const ox = 68.0;
    const oy = 66.0;
    const oz = 26.0;

    const shoulder = makeCylinderX(10.0, 13.985, mats.matteBlackAnodized, 28);
    shoulder.position.set(61.0075 - ox, 66.0 - oy, 6.0 - oz);
    g.add(shoulder);

    const upperArm = makeBoxMesh(13.99, 14.0, 18.0, mats.lensBarrelAnodized, 18);
    upperArm.position.set(75.005 - ox, 66.0 - oy, 7.0 - oz);
    g.add(upperArm);

    const forearm = makeBoxMesh(10.0, 10.0, 45.99, mats.lensBarrelAnodized, 20);
    forearm.position.set(75.0 - ox, 65.0 - oy, 39.005 - oz);
    g.add(forearm);

    const wrist = makeBoxMesh(12.0, 12.0, 5.99, mats.matteBlackAnodized, 14);
    wrist.position.set(75.0 - ox, 65.0 - oy, 65.005 - oz);
    g.add(wrist);

    const fingerTop = makeBoxMesh(8.0, 4.0, 13.99, mats.lensBarrelAnodized, 12);
    fingerTop.position.set(75.0 - ox, 68.5 - oy, 75.005 - oz);
    const fingerBot = makeBoxMesh(8.0, 4.0, 13.99, mats.lensBarrelAnodized, 12);
    fingerBot.position.set(75.0 - ox, 61.5 - oy, 75.005 - oz);
    g.add(fingerTop, fingerBot);

    add('orig-e2-arm-joint-r', 143, '#475569', g, [ox, oy, oz], [56, 72, 0]);
  }

  // 16. HRC60 Steel Pan-Tilt Neck Collar (X: -18..+18, Y: 80.015..88.015, Z: -16..+20)
  {
    const g = new THREE.Group();
    g.add(makeCylinderY(18.0, 8.0, mats.mountSpringSteel, 36));
    add('orig-e2-neck-collar', 144, '#94a3b8', g, [0.0, 84.015, 2.0], [0, 100, 0]);
  }

  // 17. CNC A6061-T6 Stereo Head Housing (X: -50..+50, Y: 88.030..138.030, Z: -28..+32)
  {
    const g = new THREE.Group();
    const oy = 110.0;
    const oz = 2.0;

    // Main cranium: world X in [-42..+42], Y in [88.030, 128.030] (H=40, center 108.030), Z in [-28..+32] (D=60, center +2)
    const cranium = makeRoundedPlateY(84.0, 40.0, 60.0, 4.0, mats.matteBlackAnodized);
    cranium.position.set(0, 108.030 - oy, 2.0 - oz);
    g.add(cranium);

    // Left & Right ear telemetry pods: world X in [-50..-42.010] and [+42.010..+50], Y: 98..118, Z: -10..+14
    const earL = makeBoxMesh(7.99, 20.0, 24.0, mats.lensBarrelAnodized, 16);
    earL.position.set(-46.005, 108.0 - oy, 2.0 - oz);
    const earR = makeBoxMesh(7.99, 20.0, 24.0, mats.lensBarrelAnodized, 16);
    earR.position.set(46.005, 108.0 - oy, 2.0 - oz);
    g.add(earL, earR);

    // Dorsal LiDAR dome crest: world X in [-20..+20], Y in [128.040, 138.030] (H=9.99, center 133.035), Z in [-12..+16]
    const crest = makeRoundedPlateY(40.0, 9.99, 28.0, 3.0, mats.lensBarrelAnodized);
    crest.position.set(0, 133.035 - oy, 2.0 - oz);
    g.add(crest);

    add('orig-e2-head-housing', 145, '#26303d', g, [0.0, oy, oz], [0, 124, 0]);
  }

  // 18. Front Sapphire Stereo Optical Visor Lens (X: -34..+34, Y: 96.030..120.030, Z: +32.015..+36.015)
  // Unobstructed +Z optical cone (0% occlusion)
  {
    const g = new THREE.Group();
    g.add(makeBoxMesh(68.0, 24.0, 4.0, mats.welcomeOpticalEd, 20));
    add('orig-e2-visor-lens', 146, '#38bdf8', g, [0.0, 108.030, 34.015], [0, 124, 44], 0.30);
  }

  // 19. Left M4 HRC60 Steel Flange Clamp Bolt (X = -58.0, Z = -26.0, Y: 22.030..39.060)
  // Clamps torso-shell left rear flange to chassis-base; 22 mm outside PCB XZ
  {
    const g = new THREE.Group();
    const oy = 30.545;
    // Threaded shank: R = 2.000 mm, world Y in [22.030, 34.050] (H=12.020, center=28.040)
    const shank = makeCylinderY(2.0, 12.02, mats.mountSpringSteel, 24);
    shank.position.set(0, 28.040 - oy, 0);
    // Socket cap head: R = 3.600 mm, world Y in [34.060, 39.060] (H=5.000, center=36.560)
    const head = makeCylinderY(3.6, 5.0, mats.mountSpringSteel, 24);
    head.position.set(0, 36.560 - oy, 0);
    g.add(shank, head);
    add('orig-e2-flange-bolt-l', 147, '#cbd5e1', g, [-58.0, oy, -26.0], [0, 98, 0]);
  }

  // 20. Right M4 HRC60 Steel Flange Clamp Bolt (X = +58.0, Z = -26.0, Y: 22.030..39.060)
  {
    const g = new THREE.Group();
    const oy = 30.545;
    const shank = makeCylinderY(2.0, 12.02, mats.mountSpringSteel, 24);
    shank.position.set(0, 28.040 - oy, 0);
    const head = makeCylinderY(3.6, 5.0, mats.mountSpringSteel, 24);
    head.position.set(0, 36.560 - oy, 0);
    g.add(shank, head);
    add('orig-e2-flange-bolt-r', 148, '#cbd5e1', g, [58.0, oy, -26.0], [0, 98, 0]);
  }

  return parts;
}
