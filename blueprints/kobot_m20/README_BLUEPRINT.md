# Original Exhibit #02 — KOBOT M20 (20-Part Tracked Autonomous Inspection Robot)

## 1. Overview
- **Mode / SubView**: `original` (`originalSubView = 2`, code `#02`, certKey `original_sv2`)
- **Part Count**: Exactly **20 parts** (`orig-e2-*`, orders `129..148`)
- **Outer Envelope**: `212 mm (W) × 138.03 mm (H) × 156 mm (D)` (Crawler footprint `176 × 144 mm`, grounded at `minY = 0.000 mm`)
- **Power Architecture**: `18.5 V` nominal 5S LiFePO4 structural pack -> C1100 copper busbar -> 6-layer FR-4 HDI mainboard -> ARM Cortex-M7 MCU & dual-rail PMIC -> Silicone TIM pad (`0.015 mm` seating) -> CNC A6061-T6 finned torso heatsink.

## 2. Complete 20-Part Manifest
| # | Part ID | Subsystem | Material Preset | Role / Flags |
|---:|---|---|---|---|
| 1 | `orig-e2-track-foot-l` | Mobility | `epdm_gasket` | `GROUNDED \| ELASTOMER` — Left crawler track (`minY=0.000mm`) |
| 2 | `orig-e2-track-foot-r` | Mobility | `epdm_gasket` | `GROUNDED \| ELASTOMER` — Right crawler track (`minY=0.000mm`) |
| 3 | `orig-e2-drive-pod-l` | Mobility | `a6061_t6` | `HEAT_SOURCE \| MOVABLE` — Left dual-sprocket servo drive pod |
| 4 | `orig-e2-drive-pod-r` | Mobility | `a6061_t6` | `HEAT_SOURCE \| MOVABLE` — Right dual-sprocket servo drive pod |
| 5 | `orig-e2-chassis-base` | Chassis | `a6061_t6` | `CHASSIS` — 124×10×124 mm rigid CNC lower chassis baseplate |
| 6 | `orig-e2-ip65-seal` | Chassis | `epdm_gasket` | `ELASTOMER` — IP65 perimeter EPDM weather seal gasket |
| 7 | `orig-e2-battery-pack` | Power | `lifepo4_cell` | `CONDUCTOR` — 18.5V LiFePO4 structural battery module |
| 8 | `orig-e2-main-pcb` | Electronics | `fr4_hdi_pcb` | `PCB` — 6-layer HDI robot control mainboard |
| 9 | `orig-e2-mcu-ic` | Electronics | `ic_emc_epoxy` | `HEAT_SOURCE \| SMT` — ARM Cortex-M7 autonomous control MCU |
| 10 | `orig-e2-pmic-ic` | Electronics | `ic_emc_epoxy` | `HEAT_SOURCE \| SMT` — Dual-rail 18.5V/5V PMIC regulator IC |
| 11 | `orig-e2-power-busbar` | Power | `copper_c1100` | `CONDUCTOR` — Copper power busbar (air-gapped from Al) |
| 12 | `orig-e2-tim-pad` | Thermal | `tim_silicone_pad` | `ELASTOMER` — Silicone TIM pad (`0.015 mm` gap to IC & heatsink) |
| 13 | `orig-e2-torso-shell` | Chassis | `a6061_t6` | `CHASSIS` — Armored CNC torso cover + 5 dorsal cooling fins |
| 14 | `orig-e2-arm-joint-l` | Manipulator | `a6061_t6` | `MOVABLE` — Left articulated 2-DOF pincer manipulator arm |
| 15 | `orig-e2-arm-joint-r` | Manipulator | `a6061_t6` | `MOVABLE` — Right articulated 2-DOF pincer manipulator arm |
| 16 | `orig-e2-neck-collar` | Head | `steel_hrc60` | `FASTENER` — Precision HRC60 steel pan-tilt neck collar |
| 17 | `orig-e2-head-housing` | Head | `a6061_t6` | `CHASSIS` — Sculpted CNC stereo head housing + LiDAR dome |
| 18 | `orig-e2-visor-lens` | Optics | `bk7_ed_glass` | `OPTICAL` — Front panoramic stereo optical visor (`0%` occlusion) |
| 19 | `orig-e2-flange-bolt-l` | Fasteners | `steel_hrc60` | `FASTENER` — Left M4 HRC60 steel chassis flange clamp bolt |
| 20 | `orig-e2-flange-bolt-r` | Fasteners | `steel_hrc60` | `FASTENER` — Right M4 HRC60 steel chassis flange clamp bolt |

## 3. EXAM V1.1 Verification Guarantees
- **Geometry & Contact (EX01–EX05)**: `0` clash, `0.015 mm` mating clearances, single connected component, `minY = 0.000 mm`, wide low-CoG stance (`cog_h < 0.40`, `tip > 50°`).
- **Structural & Hertz (EX06–EX10, EX47)**: Solid `10 mm` A6061-T6 baseplate (`f1 >> 120 Hz`), all `CHASSIS|FASTENER` `sy >= 276 MPa`, compliant EPDM elastomers present.
- **DFM/DFA/Galvanic/Screw-Pierce (EX11–EX14, EX34, EX48)**: Strictly monotonic collision-free 16-step disassembly, `>= 2` contacts on all fasteners & seals, zero `>0.50 V` galvanic contacts (C1100 copper completely isolated from aluminum), clamp bolts located `22 mm` outside PCB XZ footprint (`screw_pierce = 0`).
