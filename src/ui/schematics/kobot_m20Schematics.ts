/**
 * Original Exhibit #02 — KOBOT M20 (20-Part Autonomous Inspection Robot)
 * 720x470 HD Technical Schematics (lazy-loaded via `lazyDispatch.ts`).
 */

import { PartExplanation } from '../../assemblies/types';

function wrapHd(title: string, subtitle: string, body: string): string {
  return `<svg viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" style="background:#070b14;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
  <defs>
    <pattern id="k20-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1e293b" stroke-width="0.6" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="720" height="470" fill="url(#k20-grid)"/>
  <rect x="14" y="14" width="692" height="442" rx="10" fill="none" stroke="#334155" stroke-width="1.2"/>
  <rect x="14" y="14" width="692" height="50" rx="10" fill="#0f172a"/>
  <text x="30" y="36" fill="#38bdf8" font-size="14" font-weight="700">${title}</text>
  <text x="30" y="54" fill="#94a3b8" font-size="10.5">${subtitle}</text>
  <text x="690" y="38" text-anchor="end" fill="#22c55e" font-size="10.5" font-weight="700">ORIGINAL #02 · KOBOT M20 · 20 PARTS</text>
  ${body}
</svg>`;
}

export function renderKobotM20SchematicSvg(
  type: PartExplanation['diagramType']
): string | null {
  if (type === 'orig_e2_mobility_chassis') {
    return wrapHd(
      'KOBOT M20 — CRAWLER MOBILITY & RIGID A6061-T6 CHASSIS',
      'Coplanar EPDM Tracks (minY=0.000mm) · 10mm CNC Baseplate · Tip Margin >50 deg · IP65 Gasket',
      `
      <rect x="44" y="92" width="150" height="250" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
      <text x="119" y="118" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">LEFT TRACK &amp; POD</text>
      <rect x="64" y="136" width="110" height="120" rx="6" fill="#334155" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="119" y="192" text-anchor="middle" fill="#7dd3fc" font-size="10.5">drive-pod-l</text>
      <text x="119" y="208" text-anchor="middle" fill="#94a3b8" font-size="9.5">CNC A6061-T6 Servo</text>
      <rect x="58" y="270" width="122" height="52" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.6"/>
      <text x="119" y="295" text-anchor="middle" fill="#86efac" font-size="10.5">track-foot-l (EPDM)</text>
      <text x="119" y="311" text-anchor="middle" fill="#94a3b8" font-size="9.5">minY = 0.000 mm</text>

      <rect x="218" y="128" width="284" height="184" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="360" y="156" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">chassis-base (124x10x124 mm)</text>
      <text x="360" y="176" text-anchor="middle" fill="#94a3b8" font-size="10">CNC A6061-T6 · sy=276 MPa · f1 &gt;&gt; 120 Hz</text>
      <rect x="242" y="194" width="236" height="44" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="360" y="220" text-anchor="middle" fill="#fcd34d" font-size="10.5">ip65-seal (EPDM Perimeter Gasket, gap 0.015mm)</text>
      <rect x="242" y="250" width="110" height="44" rx="6" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="297" y="276" text-anchor="middle" fill="#e2e8f0" font-size="10">flange-bolt-l</text>
      <rect x="368" y="250" width="110" height="44" rx="6" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="423" y="276" text-anchor="middle" fill="#e2e8f0" font-size="10">flange-bolt-r</text>

      <rect x="526" y="92" width="150" height="250" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
      <text x="601" y="118" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">RIGHT TRACK &amp; POD</text>
      <rect x="546" y="136" width="110" height="120" rx="6" fill="#334155" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="601" y="192" text-anchor="middle" fill="#7dd3fc" font-size="10.5">drive-pod-r</text>
      <text x="601" y="208" text-anchor="middle" fill="#94a3b8" font-size="9.5">CNC A6061-T6 Servo</text>
      <rect x="540" y="270" width="122" height="52" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.6"/>
      <text x="601" y="295" text-anchor="middle" fill="#86efac" font-size="10.5">track-foot-r (EPDM)</text>
      <text x="601" y="311" text-anchor="middle" fill="#94a3b8" font-size="9.5">minY = 0.000 mm</text>

      <line x1="194" y1="215" x2="218" y2="215" stroke="#38bdf8" stroke-width="2"/>
      <line x1="502" y1="215" x2="526" y2="215" stroke="#38bdf8" stroke-width="2"/>
      <rect x="44" y="366" width="632" height="68" rx="8" fill="#0f172a" stroke="#334155"/>
      <text x="62" y="392" fill="#38bdf8" font-size="11" font-weight="700">STANCE &amp; FASTENER INVARIANTS (EX01/EX02/EX06/EX12/EX47/EX48)</text>
      <text x="62" y="414" fill="#cbd5e1" font-size="10">Foot Span: 176x144 mm | CoG_h &lt; 0.40 | HRC60 Bolts (sy=1200 MPa, dE=0.25V) 22 mm outside PCB XZ</text>
      `
    );
  }

  if (type === 'orig_e2_power_thermal') {
    return wrapHd(
      'KOBOT M20 — 18.5V LIFEPO4 POWER BUS & TIM CONDUCTION STACK',
      'Galvanic-Safe C1100 Busbar (0 Cu-Al Contact) · 0.015mm TIM Bridge to Finned Torso Heatsink',
      `
      <rect x="48" y="96" width="180" height="236" rx="10" fill="#2a1215" stroke="#ef4444" stroke-width="1.8"/>
      <text x="138" y="128" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">battery-pack</text>
      <text x="138" y="150" text-anchor="middle" fill="#f8fafc" font-size="11">18.5V 5S LiFePO4</text>
      <text x="138" y="172" text-anchor="middle" fill="#cbd5e1" font-size="10">72 x 20 x 62 mm</text>
      <text x="138" y="194" text-anchor="middle" fill="#94a3b8" font-size="9.5">Seated on chassis-base</text>
      <text x="138" y="214" text-anchor="middle" fill="#86efac" font-size="9.5">dE(Al-Cell) = 0.10 V</text>

      <rect x="266" y="114" width="188" height="86" rx="8" fill="#2b1d0e" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="360" y="144" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">power-busbar (C1100)</text>
      <text x="360" y="166" text-anchor="middle" fill="#e2e8f0" font-size="10">6.0 mm air-gap above Al</text>
      <text x="360" y="184" text-anchor="middle" fill="#86efac" font-size="9.5">ZERO Cu-Al galvanic contact</text>

      <rect x="266" y="226" width="188" height="106" rx="8" fill="#0c2a1b" stroke="#22c55e" stroke-width="1.8"/>
      <text x="360" y="256" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">main-pcb (6L HDI FR-4)</text>
      <text x="360" y="278" text-anchor="middle" fill="#e2e8f0" font-size="10">mcu-ic + pmic-ic (SMT)</text>
      <text x="360" y="298" text-anchor="middle" fill="#94a3b8" font-size="9.5">Insulator barrier (eGalv=ins)</text>

      <rect x="492" y="96" width="180" height="110" rx="10" fill="#0c2740" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="582" y="128" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700">tim-pad (Silicone)</text>
      <text x="582" y="150" text-anchor="middle" fill="#f8fafc" font-size="10">Gap = 0.015 mm (&lt;=0.04)</text>
      <text x="582" y="170" text-anchor="middle" fill="#94a3b8" font-size="9.5">Bridges MCU + PMIC</text>

      <rect x="492" y="226" width="180" height="106" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="582" y="256" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">torso-shell Heatsink</text>
      <text x="582" y="278" text-anchor="middle" fill="#38bdf8" font-size="10">5x Dorsal CNC Cooling Fins</text>
      <text x="582" y="298" text-anchor="middle" fill="#94a3b8" font-size="9.5">A6061-T6 k = 167 W/mK</text>

      <path d="M 228 156 L 266 156 M 360 200 L 360 226 M 454 270 L 492 152 M 582 206 L 582 226" stroke="#38bdf8" stroke-width="2" fill="none"/>

      <rect x="48" y="362" width="624" height="72" rx="8" fill="#0f172a" stroke="#334155"/>
      <text x="66" y="388" fill="#38bdf8" font-size="11" font-weight="700">COUPLED THERMAL &amp; PDN VERIFICATION (EX15/EX16/EX29/EX34/EX37)</text>
      <text x="66" y="410" fill="#cbd5e1" font-size="10">Q_total ~ 4.0 W | T_max &lt;&lt; 60 C (LiFePO4) &amp; 125 C (IC) | PDN Ripple &amp; Cold-Boot Sequenced</text>
      `
    );
  }

  if (type === 'orig_e2_electronics_control') {
    return wrapHd(
      'KOBOT M20 — CORTEX-M7 AUTONOMOUS CONTROL & PMIC ARCHITECTURE',
      '6-Layer HDI Mainboard · Dual-Rail 18.5V/5V/3.3V PMIC · Closed-Loop Servo & Safety FSM',
      `
      <rect x="48" y="96" width="624" height="240" rx="10" fill="#0c261a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="70" y="124" fill="#86efac" font-size="12" font-weight="700">orig-e2-main-pcb (72 x 72 x 2.0 mm, 6-Layer FR-4 HDI, Bow &lt;&lt; 0.05 mm)</text>

      <rect x="80" y="148" width="248" height="156" rx="8" fill="#18181b" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="204" y="178" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700">orig-e2-mcu-ic</text>
      <text x="204" y="200" text-anchor="middle" fill="#f8fafc" font-size="10.5">ARM Cortex-M7 Control MCU</text>
      <text x="204" y="222" text-anchor="middle" fill="#94a3b8" font-size="9.5">20 x 20 x 3.0 mm QFP/BGA</text>
      <text x="204" y="244" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Dual Crawler FOC + Arm Kinematics</text>
      <text x="204" y="266" text-anchor="middle" fill="#86efac" font-size="9.5">SMT Seat Gap = 0.015 mm</text>

      <rect x="392" y="148" width="248" height="156" rx="8" fill="#18181b" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="516" y="178" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="700">orig-e2-pmic-ic</text>
      <text x="516" y="200" text-anchor="middle" fill="#f8fafc" font-size="10.5">Dual-Rail 18.5V -&gt; 5V / 3.3V PMIC</text>
      <text x="516" y="222" text-anchor="middle" fill="#94a3b8" font-size="9.5">20 x 20 x 3.0 mm Power Package</text>
      <text x="516" y="244" text-anchor="middle" fill="#cbd5e1" font-size="9.5">OVP / OCP / Thermal Shutdown FSM</text>
      <text x="516" y="266" text-anchor="middle" fill="#86efac" font-size="9.5">SMT Seat Gap = 0.015 mm</text>

      <line x1="328" y1="226" x2="392" y2="226" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/>

      <rect x="48" y="362" width="624" height="72" rx="8" fill="#0f172a" stroke="#334155"/>
      <text x="66" y="388" fill="#38bdf8" font-size="11" font-weight="700">SMT ENVELOPE &amp; FORMAL VERIFICATION (EX01/EX17/EX32/EX33/EX38..EX42)</text>
      <text x="66" y="410" fill="#cbd5e1" font-size="10">Both SMT packages strictly centered 38 mm inside chassis XZ | Zero screw pierce | Z3 + HDL FSM safe</text>
      `
    );
  }

  if (type === 'orig_e2_manipulator_optics') {
    return wrapHd(
      'KOBOT M20 — STEREO SAPPHIRE VISOR & TWIN MANIPULATOR ARMS',
      'Zero-Occlusion +Z Sightline Cone (EX20 = 0%) · HRC60 Neck Collar · Dual 2-DOF Pincer Arms',
      `
      <rect x="210" y="90" width="300" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="360" y="118" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">head-housing + visor-lens</text>
      <rect x="242" y="132" width="236" height="44" rx="6" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="360" y="158" text-anchor="middle" fill="#bae6fd" font-size="11">Sapphire Stereo Visor (68 x 24 x 4.0 mm · 0% Occl)</text>

      <rect x="292" y="206" width="136" height="34" rx="6" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="360" y="227" text-anchor="middle" fill="#e2e8f0" font-size="10.5">neck-collar (HRC60)</text>

      <rect x="52" y="252" width="170" height="92" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="137" y="280" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">arm-joint-l</text>
      <text x="137" y="300" text-anchor="middle" fill="#94a3b8" font-size="9.5">Shoulder + Forearm + Jaw</text>
      <text x="137" y="320" text-anchor="middle" fill="#86efac" font-size="9.5">Clears +Z visor cone</text>

      <rect x="242" y="252" width="236" height="92" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
      <text x="360" y="284" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">torso-shell (CNC A6061-T6)</text>
      <text x="360" y="306" text-anchor="middle" fill="#94a3b8" font-size="9.5">Armored Chest + Dorsal Fins</text>
      <text x="360" y="326" text-anchor="middle" fill="#38bdf8" font-size="9.5">16-Step CCD Disassembly = 0 Clash</text>

      <rect x="498" y="252" width="170" height="92" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="583" y="280" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">arm-joint-r</text>
      <text x="583" y="300" text-anchor="middle" fill="#94a3b8" font-size="9.5">Shoulder + Forearm + Jaw</text>
      <text x="583" y="320" text-anchor="middle" fill="#86efac" font-size="9.5">Clears +Z visor cone</text>

      <line x1="222" y1="298" x2="242" y2="298" stroke="#38bdf8" stroke-width="2"/>
      <line x1="478" y1="298" x2="498" y2="298" stroke="#38bdf8" stroke-width="2"/>
      <line x1="360" y1="194" x2="360" y2="206" stroke="#38bdf8" stroke-width="2"/>
      <line x1="360" y1="240" x2="360" y2="252" stroke="#38bdf8" stroke-width="2"/>

      <rect x="48" y="366" width="624" height="68" rx="8" fill="#0f172a" stroke="#334155"/>
      <text x="66" y="392" fill="#38bdf8" font-size="11" font-weight="700">OPTICAL &amp; KINEMATIC VERIFICATION (EX11/EX19/EX20/EX43)</text>
      <text x="66" y="414" fill="#cbd5e1" font-size="10">Visor Front Z=+36.015 mm (Y=96..120) | Arms at Y=56..76, |X|&gt;=54 | 100% Monotonic Explode</text>
      `
    );
  }

  return null;
}
