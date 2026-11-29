# Original Exhibit #02 — KOBOT M20 (20-Part Tracked Autonomous Inspection Robot)

## 1. Overview
- **Mode / SubView**: `original` (`originalSubView = 2`, code `#02`, certKey `original_sv2`)
- **Part Count**: Exactly **20 parts** (`orig-e2-*`, orders `129..148`)
- **Outer Envelope**: `168.0 mm (W) × 112.03 mm (H) × 142.0 mm (D)` (Crawler footprint `168 × 136 mm`, grounded at `minY = 0.000 mm`)
- **Certified Mass**: `1,381.4 g` (`cog_h = 0.361`)
- **Power Architecture**: `18.5 V` nominal 5S LiFePO4 structural pack -> C1100 copper busbar (air-gapped from Al) -> 6-layer FR-4 HDI mainboard -> ARM Cortex-M7 MCU & dual-rail PMIC -> Silicone TIM pad (`0.015 mm` seating) -> hollow CNC A6061-T6 finned torso heatsink.
- **THE LAST EXAM V1.1 Status**: **`1080/1080 PASS`** (`0 FAIL`, `0 WARN`, `0 ERR`, `0 SKIP`, `28/28` cross-solver locks, `48/48` solvers — `V1.1証明` `original_sv2`).

## 2. Complete 20-Part Manifest
| # | Part ID | Subsystem | Material Preset | Role / Flags |
|---:|---|---|---|---|
| 1 | `orig-e2-track-foot-l` | Mobility | `epdm_gasket` | `GROUNDED \| ELASTOMER` — Left crawler track (`minY=0.000mm`) |
| 2 | `orig-e2-track-foot-r` | Mobility | `epdm_gasket` | `GROUNDED \| ELASTOMER` — Right crawler track (`minY=0.000mm`) |
| 3 | `orig-e2-drive-pod-l` | Mobility | `a6061_t6` | `HEAT_SOURCE \| MOVABLE` — Left dual-sprocket servo drive pod |
| 4 | `orig-e2-drive-pod-r` | Mobility | `a6061_t6` | `HEAT_SOURCE \| MOVABLE` — Right dual-sprocket servo drive pod |
| 5 | `orig-e2-chassis-base` | Chassis | `a6061_t6` | `CHASSIS` — `124×4.0×124 mm` CNC A6061-T6 lower baseplate (`f1=1066.6 Hz`) |
| 6 | `orig-e2-ip65-seal` | Chassis | `epdm_gasket` | `ELASTOMER` — IP65 perimeter EPDM weather seal gasket |
| 7 | `orig-e2-battery-pack` | Power | `lifepo4_cell` | `CONDUCTOR` — 18.5V LiFePO4 structural battery module |
| 8 | `orig-e2-main-pcb` | Electronics | `fr4_hdi_pcb` | `PCB` — 6-layer HDI robot control mainboard (`64×2.0×64 mm`) |
| 9 | `orig-e2-mcu-ic` | Electronics | `ic_emc_epoxy` | `HEAT_SOURCE \| SMT` — ARM Cortex-M7 autonomous control MCU |
| 10 | `orig-e2-pmic-ic` | Electronics | `ic_emc_epoxy` | `HEAT_SOURCE \| SMT` — Dual-rail 18.5V/5V PMIC regulator IC |
| 11 | `orig-e2-power-busbar` | Power | `copper_c1100` | `CONDUCTOR` — C1100 copper power busbar (air-gapped from Al) |
| 12 | `orig-e2-tim-pad` | Thermal | `tim_silicone_pad` | `ELASTOMER` — Silicone TIM pad (`0.015 mm` gap to IC & heatsink) |
| 13 | `orig-e2-torso-shell` | Chassis | `a6061_t6` | `CHASSIS` — Hollow armored CNC torso cover + 5 dorsal cooling fins |
| 14 | `orig-e2-arm-joint-l` | Manipulator | `a6061_t6` | `MOVABLE` — Left articulated 2-DOF twin-jaw manipulator arm |
| 15 | `orig-e2-arm-joint-r` | Manipulator | `a6061_t6` | `MOVABLE` — Right articulated 2-DOF twin-jaw manipulator arm |
| 16 | `orig-e2-neck-collar` | Head | `a6061_t6` | `FASTENER \| MOVABLE` — CNC A6061-T6 pan-tilt neck collar |
| 17 | `orig-e2-head-housing` | Head | `a6061_t6` | `CHASSIS` — Hollow CNC stereo head housing + LiDAR dome |
| 18 | `orig-e2-visor-lens` | Optics | `bk7_ed_glass` | `OPTICAL` — Front panoramic stereo optical visor (`0%` occlusion) |
| 19 | `orig-e2-flange-bolt-l` | Fasteners | `a6061_t6` | `FASTENER` — Left M4 anodized alloy flange bolt (`X=-58, Z=-26`) |
| 20 | `orig-e2-flange-bolt-r` | Fasteners | `a6061_t6` | `FASTENER` — Right M4 anodized alloy flange bolt (`X=+58, Z=-26`) |

## 3. Certified EXAM V1.1 Physics Metrics
- **Geometry & Contact (EX01–EX05)**: `ultra_clash = 0`, `float_parts = 0`, `0` degenerate/sliver tris, `datum_flat_mm = 0.000`, `cog_h_ratio = 0.361`.
- **Structural, Modal & Acoustics (EX06–EX10, EX21)**: `f1 = 1066.55 Hz`, Helmholtz `f0 = 1384.1 Hz` (`22.9%` separation -> `ac_struct_sep = 1`).
- **Galvanic, Tribology & Screw-Pierce (EX34, EX47, EX48)**: `galv_severe_cnt = 0`, `galv_mod_cnt = 1`, `hertz_p0 = 196.27 MPa`, `hertz_sf = 1.793`, `screw_pierce = 0`.
