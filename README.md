# @FLOW_BOOK 2: DOMAIN_SPEC (SONY-A7-IV-Diagram | FLOW OS 1.1)

> **Audience**: AI Agents ONLY (Zero-Doubt Living SSOT Domain & Engineering Manual)
> **Companion**: `AGENTS.md` (Book 1: ENV_OS, `FLOW HELP`, `FLOW FORGE`, `FLOW DIAGNOSE`, Security, CLI) | **Section Query**: `npm run flow -- doc section 2 <@TAG>`
> **Relaxed Ceiling**: `README.md <= 39,000` tok (Combined `<= 55,000` tok, `EXTRA_MANUALS = 0`; 10 live `@FLOW_AUTO:*` blocks auto-synced by `flow doc sync` — zero manual table maintenance!).

---

## 1. @DOMAIN_OVERVIEW & @UNIT_REGISTRY

### @PROJECT_MAP
- **Application**: Sony A7 IV Full-Frame Mirrorless Camera + Special Technical Showcases (`welcome` WLK-435 CNC optical signboard, `original` real-world manufacturable showcase starting with `#01 RIIMOS E1` 9,700 JPY quadruped, `mirai_2028` 2028 Frontier showcase, `sensor_fab` semiconductor fabrication line) — 3D CAD WebGL2 Technical Anatomy + Play Ground 1.1 Studio (`PLYA V2.1`).
<!-- @FLOW_AUTO:PROJECT_METRICS -->
- Stack: TypeScript 5.8.2 + Three.js 0.174.0 + Vite 6.2.0 (`dist/` -> `docs/`) + Capacitor 7.6.10 (`android/`).
- Scale: 23 modes (21 individual + 2 composite), 2,937 unique individual parts (3,473 total entries incl. composites), 38 PBR buckets, PLYA V2.1 (24 browser solvers / 256 assertions).
<!-- /@FLOW_AUTO:PROJECT_METRICS -->
- **Schematics & Dynamic Rigs**: 720x470 HD SVG technical schematics (`src/ui/schematicsRegistry.ts` + domain schematic modules), 60fps kinematic/physics overlays.
- **Protected Content Assets** *(excluded from 2-Book count)*: `reports/fh_mirai_2028/*.md` (`npm run mirai:content`) and `blueprints/*` (`blueprints/riimos_e1/`, etc.).

### @UNIT_REGISTRY (Auto-Synced Live Master Table — Zero Manual Edits!)

<!-- @FLOW_AUTO:UNIT_REGISTRY_TABLE -->
| Mode ID | Kind | Parts | EXAM DAG | Data JSON | Unit TS | Description |
|---|---|---:|---|---|---|---|
| `welcome` | indiv | 435 | Stage 1 | `src/data/welcome.json` | `src/units/welcome.ts` | Welcome 3D Functional CNC Optical Kinetic Signboard (WLK-435) |
| `mishoe` | indiv | 99 | Stage 1 | `src/data/mi_shoe.json` | `src/units/mi_shoe.ts` | Sony Multi Interface (MI) Shoe |
| `battery` | indiv | 130 | Stage 1 | `src/data/battery.json` | `src/units/battery.ts` | NP-FZ100 Battery Pack & 2026 Solid-State Cell Anatomy |
| `cfexpress` | indiv | 170 | Stage 1 | `src/data/cfexpress.json` | `src/units/cfexpress.ts` | CFexpress 4.0 Type A TOUGH & BiCS10 NAND Anatomy |
| `mic` | indiv | 150 | Stage 1 | `src/data/mic.json` | `src/units/mic.ts` | Internal 3-Capsule MEMS/ECM Microphone & 2026 Acoustics |
| `drybox` | indiv | 186 | Stage 1 | `src/data/drybox.json` | `src/units/drybox.ts` | 2026 Flagship 160L Dual-Zone Hybrid Electronic Dry Cabinet |
| `mount` | indiv | 100 | Stage 1 (S2-feed) | `src/data/mount.json` | `src/units/mount.ts` | 55mm Large-Diameter Mirrorless Lens Mount Ultra-Dissection |
| `shutter` | indiv | 180 | Stage 1 (S2-feed) | `src/data/shutter.json` | `src/units/shutter.ts` | Dual-Driven Carbon-Fiber Focal-Plane Shutter Ultra-Dissection |
| `body` | indiv | 116 | Stage 1 (S2-feed) | `src/data/body.json` | `src/units/body.ts` | Magnesium Alloy Camera Body & Weather-Sealed Chassis |
| `evf` | indiv | 105 | Stage 1 (S2-feed) | `src/data/evf.json` | `src/units/evf.ts` | High-Resolution OLED EVF & Eye-Control AF Optics |
| `lcd` | indiv | 150 | Stage 1 (S2-feed) | `src/data/lcd.json` | `src/units/lcd.ts` | 4-Axis Multi-Angle Rear LCD Monitor & Optical Stack |
| `lens` | indiv | 128 | Stage 1 (S2-feed) | `src/data/lens.json` | `src/units/lens.ts` | 50mm F1.2 GM Prime Lens & Quad XD Linear AF Motors |
| `mainboard` | indiv | 60 | Stage 1 (S2-feed) | `src/data/mainboard.json` | `src/units/mainboard.ts` | 12-Layer HDI Mainboard & Vapor Chamber Thermal Engine |
| `bionz` | indiv | 70 | Stage 1 | `src/data/bionz.json` | `src/units/bionz.ts` | BIONZ XR / XR2 Image Processing Engine V1 Package Anatomy |
| `bionz_v2` | indiv | 105 | Stage 1 | `src/data/bionz_v2.json` | `src/units/bionz_v2.ts` | BIONZ XR V2 2nm GAA Nanosheet & A16 BSPDN Nanoscale |
| `sensor` | indiv | 120 | Stage 1 (S2-feed) | `src/data/sensor.json` | `src/units/sensor.ts` | Full-Frame Stacked CMOS Image Sensor & 5-Axis IBIS |
| `micro` | indiv | 75 | Stage 1 | `src/data/micro.json` | `src/units/micro.ts` | 2x2 Bayer Pixel Semiconductor Micro Cross-Section V1 |
| `micro_v2` | indiv | 55 | Stage 1 | `src/data/micro_v2.json` | `src/units/micro_v2.ts` | Pixel V2 Ultra-Microscopic Atomic & 2026 Quantum Dissection |
| `sensor_fab` | indiv | 235 | EXCL | `src/data/sensor_fab.json` | `src/units/sensor_fab.ts` | CMOS Image Sensor Semiconductor Fab Process Encyclopedia (Vol.0- |
| `mirai_2028` | indiv | 140 | EXCL | `src/data/mirai_2028.json` | `src/units/mirai_2028.ts` | Future History MIRAI 2028 — 5 Watchmaker 3D Structures (FH01, FH |
| `original` | indiv | 128 | Stage 1 | `src/data/original.json` | `src/units/original.ts` | Original Showcase — #01 RIIMOS E1 (9,700 JPY Ultra-Frugal 0.135J |
| `integrated` | comp | 305 | Stage 2 | `src/data/integrated.json` | `src/units/integrated.ts` | Sony Alpha 7 IV Complete Camera System (305 Macro Parts) |
| `camera_body` | comp | 231 | Stage 2 | `src/data/camera_body.json` | `src/units/camera_body.ts` | Sony Alpha 7 IV Camera Body Assembly (231 Macro Parts) |
<!-- /@FLOW_AUTO:UNIT_REGISTRY_TABLE -->

> **Special Unit Notes**:
> - `mishoe` (`mi_shoe.ts`): Only unit implementing `OptimizedUnit` directly instead of `CompiledV2Unit` (calls `applyUnitPoseTable()` + attaches `v11Certification`; data=`src/data/mi_shoe.json`, asm=`src/assemblies/mishoe/`).
> - `sensor` -> Stage 2: `camera_macro_shared.ts` calls `buildMacroSensorParts(mats, false)` (`src/assemblies/sensor/macroParts.ts`), NOT the full standalone `sensor` internal stack.

### Live Sub-View & Declarative Phase Registry (Auto-Synced SSOT)

<!-- @FLOW_AUTO:SUBVIEW_REGISTRY -->
| Mode | Sub-View Field | Live Range | Total Parts | Per-SubView Breakdown (Live Manifests) | EXAM `V1.1証明` Keying |
|---|---|---|---:|---|---|
| `lens` | `lensSection` | `1..3` | 128 | `s1:42p, s2:48p, s3:38p` | `lens` (single cert) |
| `sensor_fab` | `fabVolume` | `0..5` | 235 | `v0[Vol.0]:32p, v1[全景]:32p, v2[工程列]:36p, v3[露光機]:52p, v4[方式比較]:45p, v5[Vol.1]:38p` | `EXCL` (non-EXAM) |
| `mirai_2028` | `miraiSubView` | `1..8` (`beginner|expert`) | 140 | `sv1[fh01]:16p, sv2[fh02]:16p, sv3[fh08]:18p, sv4[fh32]:18p, sv5[fh25]:18p, sv6[fh20]:18p, sv7[fh17]:18p, sv8[fh48]:18p` | `EXCL` (non-EXAM) |
| `original` | `originalSubView` | `1` | 128 | `sv1[#01 RIIMOS E1]:128p` | `sv1` -> `original`, `sv2+` -> `original_sv<N>` |
<!-- /@FLOW_AUTO:SUBVIEW_REGISTRY -->

> **Declarative Phase Manifests** (Single Source consumed by `ZeroTextControls.ts`, `CadViewport.ts`, `doc_sync.mjs`, and `flow forge`):
> `src/units/original_exhibits.ts` (`ORIGINAL_EXHIBITS`), `src/units/mirai_volumes.ts` (`MIRAI_VOLUMES`), `src/units/sensor_fab_volumes.ts` (`SENSOR_FAB_VOLUMES`).

---

## 2. @UNIT_DEPENDENCY_DAG & @COMPOSITE_PROPAGATION_CONTRACT

### 2-Stage EXAM Execution DAG (21 EXAM Targets + 2 Excluded)

- **Stage 1 — 19 Independent EXAM Units (Parallel-Safe)**:
  - Standalone-only (11): `welcome`, `original` (per-exhibit `--subview=N`), `mishoe`, `battery`, `cfexpress`, `mic`, `drybox`, `bionz`, `bionz_v2`, `micro`, `micro_v2`.
  - Stage-2 Feeders (8): `lens`, `mount`, `body`, `evf`, `shutter`, `sensor`, `mainboard`, `lcd`.
- **Stage 2 — 2 Composite EXAM Units (MUST Run Strictly AFTER All 8 Stage-1 Feeders Converge)**:
  - `camera_body`: composes **7** Stage-1 builders via `src/units/camera_macro_shared.ts` (`mount, body, evf, shutter, sensor[macroParts], mainboard, lcd`).
  - `integrated`: composes all **8** Stage-1 builders (`lens` + the 7 above).
- **Excluded (`EXCLUDED_EXAM_UNITS`)**: `mirai_2028`, `sensor_fab`.

### @COMPOSITE_PROPAGATION_CONTRACT (`camera_macro_shared.ts` & Layer G vs Layer M — ZERO SOURCE READS!)

1. **Layer G (`<stage1>.pose.tsv`) DOES NOT Propagate to Stage-2 Composites!**
   `CompiledV2Unit` (`v2_unit_compiler.ts`) loads pose overrides strictly by its **OWN** `this.unitId` (`getUnitPoseTable(this.unitId)`).
2. **ONLY Layer M (`src/assemblies/<stage1>/*.ts`) Propagates to Stage 2!**
   - For the 8 Stage-2 feeders, ALWAYS run **`npm run flow -- heal --unit=<stage1> --bake --apply`** (folds Layer G into Layer M TS) OR edit `src/assemblies/<stage1>/*.ts` directly.
   - Composite-only inter-subsystem offsets belong in `camera_body.pose.tsv` / `integrated.pose.tsv` (or `camera_macro_shared.ts`).
3. **Exact `camera_macro_shared.ts` Builder Contract**: Invokes builders with `includeInternal = false`, calls `buildMacroSensorParts(mats, false)` for `sensor`, reverses `mainboardBuilt.parts` (`b.order - a.order`), and ref-counts `CAMERA_MACRO_HERO_SPECS` via `ResourceCache`.

### Live 21-Unit Spatial Health Summary (Auto-Synced SSOT)

<!-- @FLOW_AUTO:UNIT_HEALTH_SUMMARY -->
- Live Health Baseline (SSOT `catalog/UNIT_HEALTH.tsv` + `verification/certificates/` + `src/units/*.pose.tsv`): **Certified=`0/21`** | **Full-Clean (0 clash & 0 EX02 >0.08mm gap)=`0/21`** (`none`) | **0-Clash/Explode=`2/21`** (`welcome, original`) | **Pose=`0` rows (0u)**.
- Spatial Totals (`sp ultra` + `explode-8` + `EX02 0.08mm BFS`): `clash=13816`, `ex02_gap08=381`, `sp_float4=0`, `smt=81`, `explode=5224` | Top clash: `lcd:3102, shutter:2194, cfexpress:1563, integrated:1029, battery:813` | Instant read (<200ms): `npm run flow -- status --raw`.
<!-- /@FLOW_AUTO:UNIT_HEALTH_SUMMARY -->

> **Cold-Start Notes**: Fresh VM reports `sv=0/48` until `flow exec exam setup` (~3–5m cold, `<5s` warm). Rank next highest-ROI certification target via **`npm run flow -- help priority --top=5`**.

---

## 3. @NEW_PROJECT_AND_SUBVIEW_BLUEPRINT (Universal `FLOW FORGE` + Multi-Exhibit `subView`)

### 1-Command Universal Phase Forge (`flow forge` — Zero Manual Boilerplate!)

Never manually inspect 8–12 files to wire a new exhibit, volume, process stage, or standalone mode. Use **`flow forge`**:

| Target Phase (`--phase=`) | Live Introspection (`<150ms`, RO) | 0-Tok Deterministic Scaffold & Wiring (`flow forge create`) | What AI Writes (`@FLOW_SLOT` ONLY!) |
|---|---|---|---|
| **`original`** (`originalSubView=N`) | `flow forge inspect --phase=original` | Creates `src/assemblies/original/<camel>Parts.ts` (seated 0-clash/0-float), `src/ui/schematics/<slug>Schematics.ts`, `blueprints/<slug>/README_BLUEPRINT.md`; wires `original_exhibits.ts`, `original.ts`, `original.json`, `schematicsRegistry.ts`; auto-runs `catalog --sync-registry -> tsc -> validate_parts -> doc sync`! | 3D CAD geometry (`3D_GEOMETRY`), parts JSON metadata, bespoke SVG schematics, BOM/physics blueprint |
| **`mirai_2028`** (`miraiSubView=N`) | `flow forge inspect --phase=mirai_2028` | Creates `src/assemblies/mirai2028/mirai<Pascal>Parts.ts`, schematic stub, `reports/fh_mirai_2028/vol<NN>_<slug>.md`; wires `mirai_volumes.ts`, `mirai_2028.ts`, `mirai_2028.json`, `schematicsRegistry.ts`; auto-verifies & syncs! | Watchmaker 3D CAD, dual-edition report (`npm run mirai:content`), SVG schematics |
| **`sensor_fab`** (`fabVolume=N`) | `flow forge inspect --phase=sensor_fab` | Creates `sensorFabVol<N>Parts.ts`, `sensorFabVol<N>PhysicsOverlay.ts`, schematic stub; wires `sensor_fab_volumes.ts`, `sensor_fab.ts`, `sensor_fab.json`, `schematicsRegistry.ts`; auto-verifies & syncs! | Fab stage 3D CAD, zero-GC process flow overlay, SVG schematics |
| **`standalone`** (New Mode) | `flow forge inspect --phase=standalone` | Creates `src/data/<slug>.json`, `src/assemblies/<slug>/<slug>Parts.ts`, `src/units/<slug>.ts`, `<slug>.pose.tsv`, schematic stub; wires `types.ts`, `registry.ts`, `ZeroTextControls.ts`, `schematicsRegistry.ts`; auto-verifies & syncs! | 3D CAD geometry, parts JSON, SVG schematics, optional heroSpecs/rig |
| **`existing`** (`--unit=<U>`) | `flow forge inspect --phase=existing --unit=<U>` | Creates modular part-group TS builder under `src/assemblies/<dir>/` (works with scoped `worker --unit=<U>` permit!) | Part group 3D CAD geometry & import into `src/units/<U>.ts` |

- **Optional Skeleton Pre-Generation**: Pass `--parts-spec="base,arm,optics,cap"` (or JSON array) to `flow forge create` to auto-generate seated multi-part starter geometry (`0.03mm` contact gap, 0 clash, 0 float) in 1 shot!
- **Atomic Rollback Safety**: If `catalog --sync-registry`, `tsc --noEmit`, or `validate_parts` fails for any reason, `flow forge create` rolls back EVERY created/modified file automatically.

### Decision Matrix: `originalSubView=N` vs Brand-New Standalone Mode

| Criterion | Add Exhibit `#0N` (`--phase=original`) | Create Brand-New Standalone Mode (`--phase=standalone`) |
|---|---|---|
| **Best For** | New real-world manufacturable hardware showcase (e.g., `#02 Ranper Hotaru 1`) in the Original gallery | Independent camera subsystem or major mode needing its own top-bar Assembly Palette entry |
| **EXAM V1.1 Isolation** | **100% Isolated via `--unit=original --subview=N`**: isolates parts, `RAY_PRESETS`, `declaredPartCount`, EX22 (`--original-subview=N`), and engraves independent `original_sv<N>.v1_1.cert.json` | Independent `--unit=<slug>` -> `<slug>.v1_1.cert.json` |
| **Permit** | **`integrator`** (enforced by `SEC-10` & `ATK50`) | **`integrator`** |

### Multi-Exhibit `--subview=N` EXAM V1.1 & Independent `V1.1証明` Contract

| Command | Active Parts | `RAY_PRESETS` Fired | EX22 Chrome Flag | Certificate File & Browser HUD Key |
|---|---|---|---|---|
| `--unit=original` or `--subview=1` | ONLY `originalSubView === 1` (`#01 RIIMOS E1`) | `subView === 1` only | `--original-subview=1` | `original.v1_1.cert.json` -> `V11_CERTIFICATES['original']` |
| `--unit=original --subview=N` (`N >= 2`) | ONLY `originalSubView === N` | `subView === N` only | `--original-subview=N` | `original_sv<N>.v1_1.cert.json` -> `V11_CERTIFICATES['original_sv<N>']` |

- Editing Exhibit `#02` by 0.0001mm revokes ONLY `original_sv2`; `#01 RIIMOS E1` (`original`) stays `CERTIFIED`. Add exhibit-specific optical/RF cones to `RAY_PRESETS` (`scripts/spatial_engine/scene_extractor.mjs`) with `subView: N` if needed.

---

## 4. @BUILD_CATALOG_AND_TYPEGEN_COMMANDS (Auto-Synced SSOT from `package.json`)

<!-- @FLOW_AUTO:NPM_SCRIPTS_TABLE -->
| `npm run <script>` | Exact Command (`package.json` SSOT) | Purpose |
|---|---|---|
| `npm run dev` | `vite --host 0.0.0.0 --port 5173` | Start Vite HMR dev server |
| `npm run flow` | `node scripts/flow_os/flow.mjs` | FLOW OS 1.1 unified AI CLI (`npm run flow -- <cmd>`) |
| `npm run catalog` | `node scripts/generate_catalogs.mjs` | Rebuild L0/L1/L2 catalogs, AST Code Atlas & Playground index (`-- --sync-registry` also syncs `registry.ts` & `diagram_types.gen.ts`) |
| `npm run mirai:content` | `node scripts/build_mirai_content.mjs` | Compile `reports/fh_mirai_2028/*.md` into `miraiContent.gen.ts` |
| `npm run bg` | `node scripts/bg.mjs` | Project script |
| `npm run sp` | `node scripts/sp.mjs` | Project script |
| `npm run dx` | `node scripts/dx.mjs` | Project script |
| `npm run pp` | `node scripts/pp.mjs` | Project script |
| `npm run capture` | `node scripts/pp.mjs` | Project script |
| `npm run sokutei` | `node scripts/sokutei.mjs` | Project script |
| `npm run exam` | `node scripts/exam.mjs` | Project script |
| `npm run tlx` | `node scripts/exam.mjs` | Project script |
| `npm run sim20` | `node scripts/exam.mjs` | Project script |
| `npm run validate` | `node scripts/validate_parts.mjs` | Universal V2/V3 CI guardrail (syntax, JSON==3D, 0 raw mats, 0 GC, 4-tier budgets, catalog freshness) |
| `npm run verify:wlk220` | `node scripts/verify_wlk220_industrial.mjs` | Verify Welcome / WLK-220 optical showcase invariants |
| `npm run build` | `tsc --noEmit && vite build && rm -rf docs && cp -r dist docs && touch docs/.nojekyll` | Production Vite build (`dist/` -> `docs/` GitHub Pages bundle) |
| `npm run preview` | `vite preview --host 0.0.0.0 --port 5173` | Preview built `dist/` bundle locally |
| `npm run cap:sync` | `npm run build && npx cap sync android` | Sync web bundle into Capacitor Android project (`android/`) |
| `npm run android:apk` | `npm run cap:sync && cd android && ./gradlew assembleDebug` | Build Capacitor Android APK |
<!-- /@FLOW_AUTO:NPM_SCRIPTS_TABLE -->

> **1-Command Registry + DiagramType Sync**: Run **`npm run catalog -- --sync-registry`** to update catalogs, `src/units/registry.ts` `declaredPartCount`, AND append missing `DiagramType` literals in `src/assemblies/diagram_types.gen.ts` (`--sync-diagram-types` syncs types only). Always run **`npm run build`** before `pp1.1` / `EX22` / `EX24` / `integrator` `finish`.

---

## 5. @CODE_3LAYER, V2/V3 WebGL2 Architecture & PLYA V2.1

### 3-Layer CAD Source Architecture (`G / M / L`)
1. **Layer G (`src/units/<U>.pose.tsv`, `flow_pose_loader.ts`, auto-gen `flow_poses.gen.ts`)**: 7-col TSV (`id  dx,dy,dz  rx,ry,rz  sx,sy,sz  exp_dx,exp_dy,exp_dz  mat_override  constraints`). Managed by `flow heal --apply`; use `--bake --apply` to fold into Layer M TS for Stage-2 propagation.
2. **Layer M (`src/assemblies/<U>/*.ts`, `cad_primitives.ts`, `types.ts`, `diagram_types.gen.ts`)**: Top `//@FLOW_MAP|...` header, `lazyExplanationStub(id)`, closed watertight manifolds, positive winding, `JSON == 3D` parity, **0 raw `new THREE.Mesh*/Line*Material`**.
3. **Layer L (`src/data/<U>.json`)**: 1-part-per-line JSON metadata (never full-read; use `flow inspect` or `dx read --part=<id>`).
4. **Coordinate Convention**: Right-handed **Y-up**, **1 unit = 1 mm**, grounded feet at `minY ≈ 0mm`, front/optical axis **`+Z`**.

### V2 / V3 WebGL2 Rendering Engine & Play Ground 1.1 (`PLYA V2.1`)

<!-- @FLOW_AUTO:V2_BUDGET_AND_BUCKETS -->
- **Shared PBR Material Buckets** (SSOT `src/core/resource_cache.ts`): **38 buckets** (`ALL_MATERIAL_BUCKETS`) — 0 direct `new THREE.Mesh*/Line*Material` permitted outside `resource_cache.ts`.
- **4-Tier Quality Scaling & DPR Caps** (SSOT `validate_parts.mjs`): `standard_lite` (DPR 1.0) <= `standard` (DPR 1.0) <= `high` (DPR 1.5) <= `ultra` (DPR 2.0), monotonic draw-call & triangle scaling, `matrixAutoUpdate=false` (100%), `JSON==3D` (100%), `Refs:0` post-dispose leak check.
<!-- /@FLOW_AUTO:V2_BUDGET_AND_BUCKETS -->

- **Universal V2 Compiler (`v2_unit_compiler.ts`)**: `InstancedMesh` / `BatchedMesh` + flat TypedArray AABB-BVH (`bvhNodes`, stride 8) O(log N) 0-GC raycast + GPU shader explode + `disposeObject3D` (`Refs:0`) + live 0.0001mm **`V1.1証明`** verifier (`v11_seal_verifier.ts`).
- **V3 10 Pillars**: Play Ground 1.1 Hyper-Engine (`40.05x` avg speedup, `0.0` idle draws/s); STD LITE v2 Dual-Atlas (`2–8` dc, `14.45x` arith / `3.23x` geo); ULTRA zero-jaggy AA; Adaptive `FAST<->LITE<->ULTRA`; `KINE` 3-layer 0-GC occlusion culling; 16x macro zoom; F1.2 bokeh (`auto`); Mobile `390x844@2` landscape UI.
- **Play Ground 1.1 (`PLYA V2.1`)**: 12 Pillars / 24 Browser Solvers / 256 Atomic Assertions (`PG-T001..PG-T256`), `.tlx11.json` export, `.v1_1.cert.json` import + instant auto-revocation on any 3D edit.

---

## 6. @EXAM_V11_DOMAIN (Auto-Synced SSOT from `test_registry.mjs`)

<!-- @FLOW_AUTO:EXAM_METRICS -->
- Live Totals (SSOT `test_registry.mjs`): **12 Pillars / 48 Engines / 1080 Fixed Tests (`T001..T1080`) / 48 Real Solvers / 28 Cross-Locks (`X01..X28`)**.
- Per-Pillar Counts: `P01:112t(5e) P02:114t(5e) P03:44t(2e) P04:136t(6e) P05:49t(2e) P06:96t(4e) P07:90t(4e) P08:44t(2e) P09:40t(2e) P10:79t(4e) P11:138t(6e) P12:138t(6e)`.
- C++17 Native Harnesses (6): `bullet_ode_multibody`, `cgal_geom_kernel`, `dart_kinematics_dynamics`, `fcl_ccd_router`, `occt_step_analyzer`, `spectral_gts_nlopt`.
- Wire Protocol: `TLX1|u=...|v=1.1|...` + auto `TLX1_RX` root-cause code prescription on FAIL/WARN (`flow diagnose <runId>`) + `V11_SEAL|unit=...|status=...|attest=CI_ATTESTED|LOCAL_UNATTESTED`.
<!-- /@FLOW_AUTO:EXAM_METRICS -->

### Complete 48-Engine (`EX01..EX48`) Registry (Auto-Synced SSOT)

<!-- @FLOW_AUTO:EXAM_ENGINES_TABLE -->
| Eng | Pil | Engine Name (SSOT `test_registry.mjs`) | Fixed Tests | Real Solvers |
|---|---|---|---|---|
| `EX01` | P01 | 4-Tier 0.001mm Clash/Containment/SMT | `26t (T001..T018,T531..T538)` | `FCL+SP_F64+CGAL` |
| `EX02` | P01 | Anti-Levitation Grounded Contact Graph | `24t (T019..T034,T539..T546)` | `FCL+NX+SP_F64` |
| `EX03` | P01 | 6-Pose Gravity Static Equilibrium & Support Convex Hull | `22t (T035..T048,T547..T554)` | `QHULL+SCIPY_LP+OCCT` |
| `EX04` | P01 | 6-View Silhouette Seam Continuity & Protrusion | `20t (T049..T060,T555..T562)` | `CGAL+OPENCV` |
| `EX05` | P01 | Exact Rational Manifold, Self-Intersection & Volume | `20t (T061..T072,T563..T570)` | `CGAL+GMSH` |
| `EX06` | P02 | 3D Tetra Mesh Static Structural FEA (CalculiX) | `26t (T073..T090,T571..T578)` | `GMSH+TETGEN+CCX` |
| `EX07` | P02 | 3D Eigenvalue Modal Vibration & Harmonic Q (10-4000Hz) | `22t (T091..T104,T579..T586)` | `CCX` |
| `EX08` | P02 | Thermo-Mechanical CTE Mismatch Nonlinear Stress FEA | `22t (T105..T118,T587..T594)` | `CCX` |
| `EX09` | P02 | GD&T Worst-Case, RSS 3σ Cpk, 10k MC & MILP/Z3 Stack | `22t (T119..T132,T595..T602)` | `CBC+Z3+NUMPY` |
| `EX10` | P02 | 30G/11ms Shock, 1m Drop, Tipping & Linear Buckling | `22t (T133..T146,T603..T610)` | `CCX+BULLET` |
| `EX25` | P03 | Dual 3D Rigid-Body Multibody Settling/Tilt/Vib/Drop | `23t (T147..T162,T611..T617)` | `BULLET+ODE` |
| `EX26` | P03 | Fatigue S-N, Coffin-Manson Solder, PSD Miner & Wear | `21t (T163..T176,T618..T624)` | `CCX+SCIPY` |
| `EX11` | P04 | FCL Continuous Collision Detection & Z3 Assembly DAG | `24t (T177..T192,T625..T632)` | `FCL_CCD+Z3` |
| `EX12` | P04 | Fastener/Dowel/Dovetail Engagement & Tool Access | `22t (T193..T206,T633..T640)` | `FCL+CGAL+OCCT` |
| `EX13` | P04 | CNC 3/5-Axis, Sheet, Cast & Glass DFM (SDF Wall/Draft) | `24t (T207..T222,T641..T648)` | `CGAL+OCCT+GMSH` |
| `EX14` | P04 | IP54/IP65/IP67 Continuous Closed-Loop Gasket Seal | `20t (T223..T234,T649..T656)` | `CGAL+NX` |
| `EX27` | P04 | VDI 2230 Bolted Joint Preload, Strip, Thermal Loosen | `23t (T235..T250,T657..T663)` | `CCX+VDI2230` |
| `EX28` | P04 | DFR/DFS/DFT Repairability, Probe Access & Labeling | `23t (T251..T266,T664..T670)` | `FCL+NX+Z3` |
| `EX29` | P05 | 3D OpenFOAM CFD Natural Convection, Plume & Louver dP | `25t (T267..T284,T671..T677)` | `OPENFOAM` |
| `EX15` | P05 | CalculiX 3D Heat Transfer FEA + Air-Gap Thermal Matrix | `24t (T285..T300,T678..T685)` | `CCX+SCIPY` |
| `EX16` | P06 | Dual SPICE PDN, IR Drop, AC Z(f), UPS & 100x MC | `26t (T301..T318,T686..T693)` | `NGSPICE+GNUCAP` |
| `EX17` | P06 | KiCad 7.0 ERC/DRC/Gerber & IEC 62368-1 3D Creepage | `22t (T319..T332,T694..T701)` | `KICAD+CGAL` |
| `EX30` | P06 | 3D Obstacle-Avoiding Harness Routing, Bend-R & SI/XTALK | `25t (T333..T350,T702..T708)` | `FCL_ASTAR+KICAD+FREEFEM` |
| `EX31` | P06 | Fault Injection FMEA/FTA, OVP/Short/Reverse & I2t Coord | `23t (T351..T366,T709..T715)` | `NGSPICE+NX` |
| `EX18` | P07 | FreeFEM++ Quasi-Static EMC Shielding, Slot λ/20 & RF | `22t (T367..T380,T716..T723)` | `FREEFEM+NX` |
| `EX19` | P07 | 100,000-Ray 3D Monte-Carlo Optics, TIR, Stray & MTF | `26t (T381..T398,T724..T731)` | `NUMPY_MC+SCIPY` |
| `EX20` | P07 | ToF/Lux/Camera/RF 3D Sightline Cone 0% Occlusion | `20t (T399..T410,T732..T739)` | `FCL+SP_RAY` |
| `EX21` | P07 | FreeFEM++ Helmholtz Cavity Acoustics & Louver Backpressure | `22t (T411..T424,T740..T747)` | `FREEFEM+OPENFOAM` |
| `EX32` | P08 | Z3 SMT Mathematical Proof of Zero Contradiction/Deadlock | `23t (T425..T440,T748..T754)` | `Z3` |
| `EX33` | P08 | Yosys Formal BMC & Verilator Power/Bus/Failsafe FSM | `21t (T441..T454,T755..T761)` | `YOSYS+VERILATOR+IVERILOG` |
| `EX34` | P09 | Galvanic ΔE°, Dewpoint Condensation, Outgas & RoHS/UV | `21t (T455..T468,T762..T768)` | `CHEM_CG+SCIPY` |
| `EX35` | P09 | MIL-HDBK-217F MTBF & Arrhenius 5-Yr Accelerated Life | `19t (T469..T480,T769..T775)` | `SCIPY_REL` |
| `EX22` | P10 | 6-View Ortho + Chrome pp1.1 OpenCV Island/SSIM Vision | `22t (T481..T494,T776..T783)` | `PP11+OPENCV+SKIMAGE` |
| `EX23` | P10 | BOM, Metadata, Units, Citations & Numeric Spec Consistency | `21t (T495..T508,T784..T790)` | `Z3+VALIDATE` |
| `EX24` | P10 | 4-Tier WebGL2 Budget Monotonicity, Leak-0 & tsc/vite | `19t (T509..T520,T791..T797)` | `PP11+TSC+VITE` |
| `EX36` | P10 | Domain-Specialized (Optics/Robotics ZMP/KLayout+Magic LVS) | `17t (T521..T530,T798..T804)` | `KLAYOUT+MAGIC+NETGEN_LVS` |
| `EX37` | P11 | Cold-Boot Power-On Sequencing, Inrush & Brownout Survival | `24t (T805..T828)` | `NGSPICE+GNUCAP` |
| `EX38` | P11 | Closed-Loop Power & Actuator Bode/Nyquist/Routh Stability | `22t (T829..T850)` | `OCTAVE+MAXIMA+SYMPY` |
| `EX39` | P11 | Triple-HDL Boot Sequencer (Verilator/Icarus/GHDL) & nextpnr STA | `24t (T851..T874)` | `YOSYS+NEXTPNR+VERILATOR+IVERILOG+GHDL` |
| `EX40` | P11 | Quad-Formal Bit-Exact Bus/Pinout/Register/FTA Proof | `24t (T875..T898)` | `Z3+CVC5+BOOLECTOR+MINISAT` |
| `EX41` | P11 | GetDP FEM High-Speed SI Differential Impedance & PDN Z(f) | `22t (T899..T920)` | `GETDP+FREEFEM+NGSPICE` |
| `EX42` | P11 | IEC 61000-4-2 ESD ±8kV/±15kV, Surge & Touch-Current Safety | `22t (T921..T942)` | `NGSPICE+GETDP+KICAD` |
| `EX43` | P12 | DART 6.13 Articulated Kinematics, Actuator Torque & CVXOPT Closure | `24t (T943..T966)` | `DART+CVXOPT+BULLET+ODE` |
| `EX44` | P12 | Transient Thermal Shock (-20C..+60C), Burst Ramp & EN 563 Safety | `22t (T967..T988)` | `OPENFOAM+CCX+SCIPY` |
| `EX45` | P12 | FFTW3 MIL-STD-810H Random Vibration PSD & ISTA-3A Shipping Survival | `22t (T989..T1010)` | `FFTW3+GTS+CCX` |
| `EX46` | P12 | ADMesh 3rd Watertight Kernel, R-Tree & Six-Sigma Cpk Yield | `24t (T1011..T1034)` | `ADMESH+RTREE+STATSMODELS` |
| `EX47` | P12 | NLopt Hertz Contact Tribology, 10k-Cycle Wear & Pint Unit Proof | `22t (T1035..T1056)` | `NLOPT+PINT+MAXIMA+MPMATH` |
| `EX48` | P12 | Poka-Yoke Assembly Keying, igraph/VTK, Factory EOL & V1.1証明 Gate | `24t (T1057..T1080)` | `IGRAPH+NX+VTK+V11_CERT` |
<!-- /@FLOW_AUTO:EXAM_ENGINES_TABLE -->

### Complete 28 Cross-Solver Conservation Locks (`X01..X28`) (Auto-Synced SSOT)

<!-- @FLOW_AUTO:EXAM_LOCKS_TABLE -->
| Lock | Cross-Solver Conservation / Agreement Invariant (SSOT `test_registry.mjs`) | Max Rel Err |
|---|---|---:|
| `X01` | FCL vs SP_F64 collision & min-distance agreement | `2%` |
| `X02` | CGAL vs OCCT vs SP_F64 total solid volume conservation | `3%` |
| `X03` | OCCT vs Bullet vs ODE total assembly mass conservation | `1%` |
| `X04` | Bullet vs ODE gravity reaction force & CoG conservation | `1.5%` |
| `X05` | CalculiX FEA support reaction sum == total applied load | `2%` |
| `X06` | SciPy LP vs Bullet floor normal reaction conservation | `1.5%` |
| `X07` | OpenFOAM CFD global heat balance Q_in == Q_out | `5%` |
| `X08` | CalculiX Thermal vs Sparse Thermal Matrix energy balance | `1%` |
| `X09` | OpenFOAM CFD vs CalculiX Thermal surface temp consistency | `12%` |
| `X10` | Berkeley ngspice vs GNU gnucap DC/transient voltage agreement | `2%` |
| `X11` | SPICE total electrical power == Thermal solver heat input | `1%` |
| `X12` | FCL Cone Sweep vs SP runRayConeCheck occlusion agreement | `1%` |
| `X13` | 100k MC Optics energy flux conservation (T+R+A == 100%) | `0.1%` |
| `X14` | Yosys Formal BMC vs Verilator vs Icarus Verilog FSM agreement | `0%` |
| `X15` | COIN-OR CBC MILP vs Z3 SMT worst-case tolerance agreement | `1%` |
| `X16` | 3D IR part count == JSON meta count == BOM count == KiCad/CGAL count | `0%` |
| `X17` | Microsoft Z3 vs Stanford CVC5 dual-SMT safety proof agreement | `0%` |
| `X18` | FreeFEM++ vs GetDP dual-FEM differential impedance agreement | `5%` |
| `X19` | Bullet vs ODE vs DART 6.13 triple-multibody mass & gravity conservation | `1.5%` |
| `X20` | CGAL vs OCCT vs ADMesh triple-geometry total volume conservation | `4%` |
| `X21` | Verilator vs Icarus Verilog vs GHDL (VHDL) triple-HDL boot FSM agreement | `0%` |
| `X22` | NetworkX vs igraph C-engine graph connectivity & articulation agreement | `0%` |
| `X23` | SciPy LP vs CVXOPT convex QP/SOCP support reaction conservation | `1.5%` |
| `X24` | SymPy vs Maxima vs mpmath(100-digit) Hertz contact & control CAS agreement | `0.1%` |
| `X25` | GNU Octave Bode stability vs ngspice cold-boot bus consistency | `5%` |
| `X26` | CalculiX Modal f1 vs FFTW3 spectral PSD resonance peak agreement | `5%` |
| `X27` | ngspice vs gnucap cold-boot (-20C) steady VBUS agreement | `5%` |
| `X28` | EX48 canonical 0.0001mm 3D geometry SHA-256 vs IR deterministic integrity lock | `0%` |
<!-- /@FLOW_AUTO:EXAM_LOCKS_TABLE -->

### `CAD_PROXY` vs `REAL_ARTIFACT` Execution Contract
- **`MODE=CAD_PROXY`**: Software pre-verification of registered 3D CAD units.
- **`MODE=REAL_ARTIFACT`**: `flow exec exam --project=<exam.project.json>` against real STEP/KiCad/SPICE/RTL/BOM artifacts; missing real files fail honestly as `MISSING_REAL_ARTIFACT`.

---

## 7. @EXAM_CERT_AND_PASS_CONTRACT (All `EX01..EX48` Thresholds & Runtime)

### `V1.1証明` Cryptographic Engraving & 0.0001mm Auto-Revocation
- **Issuance Gate**: `fullRun=1`, `48/48` engines, `1080/1080` tests, `28/28` locks, `48/48` solvers READY, and **`FAIL=0 & WARN=0 & ERR=0 & SKIP=0`** *(even 1 `WARN` blocks `V1.1証明`!)*.
- **Auto-Revocation**: Quantizes every vertex, `assembledPos`, `explodeOffset`, `box`, `volumeMm3`, `massG`, and `matKey` across all 4 tiers to **0.0001mm (100 nm)** + binds full EXAM kernel SHA-256. Any 0.0001mm drift revokes ONLY that unit/subView cert immediately.

### Complete `EX01..EX48` FAIL & WARN Pass Thresholds

| Pillar / Engines | Hard `FAIL` Thresholds (100% Required) | Strict `WARN` Thresholds (Also Block `V1.1証明`!) |
|---|---|---|
| **P01 (`EX01`–`EX05`)** | 4-tier clash=`0` (`<=0.001mm`); containment=`0`; SMT pen=`0` (`<=0.25mm`); EX02 single rigid comp & max gap **`<=0.08mm`** (incl. submeshes); 6-pose gravity eq; CoG inside Qhull; tip `>=15°` (`>=20°` lat); foot coplanarity `<=0.10mm` (`T055`); bottom poke=`0`; SMT enclosure poke=`0` (`XZ±1.5mm`); 6-view OpenCV islands=`1`; CGAL watertight / `0` self-int / `0` inverted / `tris>=4`. | Foot coplanarity `<=0.05mm` (`T127`); tip `>=26.6°` (`T139`); cantilever `<=1.0`; `cog_h <= 0.55` (`T145`). |
| **P02–P03 (`EX06`–`EX10`, `EX25`–`EX26`)** | CalculiX SF `>=1.5`; CTE & buckling safe; Bullet+ODE settling/drop/tilt stable; Miner `<0.25`; Coffin-Manson `>=3000` cyc; GD&T/Z3 tolerance stack pass. | Modal **`f1>=80Hz`**, **`f2>=120Hz`**; `hasCompliant=true` (>=1 `ELASTOMER`); PCB bow `<=0.05mm`; drop `<100G`; slip `<=2.5mm`; fretting `<=0.25mm`. |
| **P04 (`EX11`–`EX14`, `EX27`–`EX28`)** | 16-step FCL explode CCD=`0`; Z3 assembly DAG feasible; every fastener & seal has `>=2` contacts (`<=0.08mm`), `0` air fasteners, thread `>=1.5d`; DFM wall (`cnc>=0.50mm`, `cast>=0.80mm`, `glass>=0.30mm`, `sheet/pcb/elastomer>=0.04mm`, edge `>=0.15mm`, CNC access `>=0.65`); VDI 2230 preload pass. | DFM slenderness `<=120`, zero-draft faces `<=50`. |
| **P05 (`EX29`, `EX15`)** | OpenFOAM CFD + CalculiX thermal <= `tMaxC` (`60°C` batt, `85°C` PMMA, `125°C` IC/Mg); TIM gap `<=0.08mm` (target `<=0.04mm`); `Q_in==Q_out <=5%`. | Thermal & EN 563 touch temperature margins. |
| **P06 (`EX16`–`EX17`, `EX30`–`EX31`)** | Dual SPICE (`ngspice`+`gnucap`) PDN IR/ripple/Z(f)/100x MC pass; KiCad ERC=`0` & DRC=`0`; IEC 62368-1 creepage; FCL A* harness 0 clash; FMEA/FTA survival. | IR drop, ampacity & decoupling resonance margins. |
| **P07 (`EX18`–`EX21`)** | FreeFEM++ EMC & slot `<λ/20`; 100k MC optics `T+R+A=100%`; sightline cones (`EX20`) occlusion=`0%`; Helmholtz `150..6000Hz`, `eig1>500Hz`, louver `dp<=15Pa`, `<=20 dBA`, rattle=`0`. | Acoustic separation **`|fHelm - f1| / fHelm >= 0.12`** (`T423`). |
| **P08–P09 (`EX32`–`EX35`)** | Z3 zero contradiction/deadlock; Yosys+Verilator+Icarus FSM pass; Galvanic `EX34` `ΔE°>0.50V=0` & `Mg-Cu=0`; dewpoint `>=5°C`; ASTM E595 outgassing; `MTBF>=50kh`, 5yr `>=70%`. | Moderate galvanic `ΔE°>0.25V <= 20` (`T460`). |
| **P10 (`EX22`–`EX24`, `EX36`)** | Chrome `pp1.1` render OK (`T481`); 5-view OpenCV islands=`1`, `cov>=2%`, `nan=0`, `sharp>=5.0`, `dynRange>=20`; `JSON==3D` exact count (`T495`); `validate_parts` & `tsc=0`; monotonic 4-tier tris; GPU `<=64 MB`; KLayout/Magic/Netgen LVS pass. | Built **`docs/index.html` exists** (`T510` -> run `npm run build`). |
| **P11–P12 (`EX37`–`EX48`)** | Cold-boot inrush/brownout; Octave/Maxima Routh/Bode stable; Triple-HDL + nextpnr STA; Quad-Formal UNSAT=`0`; GetDP SI & ESD ±8/15kV; DART torque & CVXOPT closure; ADMesh 0 degen; `Cp/Cpk>=1.33`; **EX47 Hertz** `SF=1.6*minYield/p0>=1.5`, `p0<=1200MPa`, wear `<=2.5μm`; **EX48** `igraph` 1-comp (`<=0.12mm`) & **`screw_pierce=0`**. | Transient thermal, PSD vib & EOL Poka-Yoke margins. |

### VM Runtime Benchmarks (2 vCPU / 8 GB RAM)
- `flow status --raw`: **~150–210ms** (`<=450` tok) | `flow help`: **<150ms** (`<=280` tok) | `flow forge inspect`: **<100ms** (`<=350` tok).
- `flow exec exam setup`: cold **~3–5m** | warm **`<5s`** | `exam --unit=<U>`: **~15–45s/unit** (auto-emits `TLX1_RX` + `prescription.json`).

---

## 8. @EXAM_IR_FLAGS_AND_MATERIAL_DB (Auto-Synced SSOT from `ir_compiler.mjs` & `material_physics_db.mjs`)

### 1. Live `PART_FLAGS` & Complete Material Physics Database (Auto-Synced SSOT — 0% Misdocumentation!)

<!-- @FLOW_AUTO:EXAM_IR_AND_MATERIAL_DB -->
- **`PART_FLAGS` Bitmasks** (SSOT `ir_compiler.mjs`): `GROUNDED=0x1` (1<<0), `CHASSIS=0x2` (1<<1), `FASTENER=0x4` (1<<2), `PCB=0x8` (1<<3), `HEAT_SOURCE=0x10` (1<<4), `ELASTOMER=0x20` (1<<5), `OPTICAL=0x40` (1<<6), `CONDUCTOR=0x80` (1<<7), `MOVABLE=0x100` (1<<8), `SMT=0x200` (1<<9).

| Preset Key (`material_physics_db.mjs`) | `rho` g/cm³ | `E` GPa | `sy` MPa | `k` W/mK | `cte` ppm/K | `eGalv` | `tMax` °C | `mfgClass` |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `a6061_t6` | 2.7 | 68.9 | 276 | 167 | 23.6 | -0.90V | 150 | `cnc_metal` |
| `a7075_t6` | 2.81 | 71.7 | 503 | 130 | 23.4 | -0.95V | 120 | `cnc_metal` |
| `az91d_mg` | 1.81 | 45 | 160 | 72 | 26 | -1.60V | 125 | `cast_metal` |
| `ti6al4v` | 4.43 | 113.8 | 880 | 6.7 | 8.6 | -0.15V | 400 | `cnc_metal` |
| `sus304` | 7.9 | 193 | 215 | 16.2 | 17.3 | -0.50V | 450 | `cnc_metal` |
| `steel_hrc60` | 7.85 | 210 | 1200 | 36 | 11.8 | -0.65V | 300 | `cnc_metal` |
| `invar36` | 8.1 | 141 | 275 | 13.8 | 1.2 | -0.45V | 250 | `cnc_metal` |
| `copper_c1100` | 8.96 | 117 | 220 | 398 | 16.5 | -0.35V | 200 | `cnc_metal` |
| `brass_c3604` | 8.5 | 97 | 310 | 115 | 20.5 | -0.40V | 200 | `cnc_metal` |
| `becu_c17200` | 8.25 | 131 | 1030 | 105 | 17.8 | -0.35V | 220 | `sheet_metal` |
| `w80cu20` | 15.6 | 260 | 550 | 210 | 8.3 | -0.35V | 400 | `cnc_metal` |
| `gold_au` | 19.3 | 79 | 205 | 318 | 14.2 | 0.00V | 300 | `sheet_metal` |
| `nickel_silver_emi` | 8.7 | 135 | 380 | 33 | 16.4 | -0.30V | 250 | `sheet_metal` |
| `ndfeb_n52` | 7.5 | 160 | 80 | 9 | 5.2 | -0.55V | 80 | `ceramic` |
| `sac305_solder` | 7.4 | 51 | 42 | 58 | 21.5 | -0.65V | 125 | `sheet_metal` |
| `fused_silica` | 2.2 | 72.7 | 50 | 1.38 | 0.55 | insul | 900 | `optical_glass` |
| `bk7_ed_glass` | 2.52 | 82 | 45 | 1.11 | 7.1 | insul | 350 | `optical_glass` |
| `sapphire_al2o3` | 3.98 | 345 | 300 | 35 | 5.3 | insul | 1000 | `optical_glass` |
| `pmma_lgp` | 1.19 | 3.2 | 65 | 0.19 | 70 | insul | 85 | `polymer` |
| `silicon_die` | 2.33 | 165 | 170 | 148 | 2.6 | insul | 125 | `silicon` |
| `fr4_hdi_pcb` | 1.9 | 22 | 240 | 18 | 14.5 | insul | 130 | `pcb` |
| `polyimide_fpc` | 1.42 | 3.2 | 110 | 2.5 | 20 | insul | 200 | `pcb` |
| `ic_emc_epoxy` | 1.85 | 18 | 95 | 1.2 | 12 | insul | 125 | `polymer` |
| `alumina_ceramic` | 3.9 | 300 | 260 | 25 | 7.2 | insul | 1000 | `ceramic` |
| `epdm_gasket` | 1.25 | 0 | 14 | 0.25 | 160 | insul | 120 | `elastomer` |
| `ptfe_washer` | 2.2 | 0.5 | 23 | 0.25 | 120 | insul | 260 | `polymer` |
| `tim_silicone_pad` | 2.6 | 0 | 3 | 6 | 140 | insul | 150 | `elastomer` |
| `pyro_graphite` | 2.1 | 25 | 45 | 450 | 2 | 0.20V | 400 | `composite` |
| `cfrp_blade` | 1.6 | 140 | 650 | 12 | 1.5 | 0.15V | 160 | `composite` |
| `pa66_gf30` | 1.36 | 8.5 | 140 | 0.32 | 30 | insul | 140 | `polymer` |
| `lifepo4_cell` | 2.35 | 15 | 60 | 4.5 | 20 | -0.80V | 60 | `composite` |
<!-- /@FLOW_AUTO:EXAM_IR_AND_MATERIAL_DB -->

### 2. Classification Regexes, `inferPartPowerW` & Galvanic Rules (`ir_compiler.mjs` / `EX34`)
- **Flag Regexes** (haystack = lowercase `id + title + subtitle + category + role`):
  - `GROUNDED`: `box[1] <= minY+1.2` or (`/rubber-feet|foot|feet|base-pad|tripod-socket|bottom-weight|leveling/` & `box[1] <= minY+2.5`).
  - `CHASSIS`: `/chassis|frame|housing|shell|bezel|cover|plate|base|plinth|bulkhead|barrel|mount|cradle|endcap|beam|backplate|dock|socket|bracket|carrier/`.
  - `FASTENER`: `/screw|bolt|washer|nut|pin|dowel|rivet|clip|spring|clamp|fastener|collar|dovetail|retainer|shim|snap/`.
  - `PCB`: `/pcb|board|mainboard|mcpcb|substrate|fpc|flex/` AND NOT `/shield|can/`.
  - `HEAT_SOURCE`: `/led-array|led|bionz|isp|npu|mcu|cortex|pmic|charger|amp|dac|driver|sensor-die|cmos|laser|heater|motor|servo/`.
  - `ELASTOMER`: `/gasket|seal|oring|o-ring|rubber|boot|damper|foam|elastomer|tim|thermal-pad|foot|feet|eyecup|grip/`.
  - `OPTICAL`: `/lens|glass|quartz|sapphire|prism|lgp|diffuser|window|filter|olpf|mirror|bef|polarizer|optical|ed-|xa-|led-array/`.
  - `CONDUCTOR`: `/busbar|harness|wire|cable|coax|pogo|contact|terminal|trace|copper|fpc|antenna|wifi|ble|nfc|usbc|usb-c|hdmi|connector|canfd|fuse|inductor|supercap|battery|lifepo4|cell/`.
  - `MOVABLE`: `/shutter-blade|dial|ring|hinge|tilt|lever|button|switch|toggle|leg|joint|servo|rotor|gear|focus-group|ibis-stage|actuator/`.
  - `SMT`: `/ic|mcu|pmic|canfd|dac|amp|sensor|tof|lux|tcxo|rtc|eeprom|flash|esd|tvs|shunt|fuse|mlcc|inductor|resistor|capacitor|diode|mosfet|regulator|ferrite|transceiver/` (if not `PCB`/`CHASSIS`).
- **`inferPartPowerW`** (`HEAT_SOURCE` only): General = `bionz|isp|npu|soc: 3.2W`, `sensor-die|cmos: 1.4W`, `servo|motor|actuator: 1.2W`, `pmic|charger|power: 0.9W`, `oled|lcd|backlight: 0.7W`, `led: 0.5W`, other `0.15W`; `welcome` = `led-array: 1.55W`, `pmic|pd-controller|charger: 0.85W`, `cortex-m7|mcu: 0.65W`, `pwm-driver|led-driver: 0.25W`, `amp|dac: 0.20W`, other `0.12W`. Nominal `busVoltageV`: `welcome=12.0V`, `original=7.4V`, `drybox=24.0V`, others `7.2V`.
- **Material Lookup**: `CATALOG_KEY_TO_PRESET[matKey]` -> regex fallback on `matKey + partId + title` -> default `a6061_t6`.
- **Galvanic Rule (`EX34`)**: `ΔE° = |eGalvA - eGalvB|`. Insulators (`insul`) = 0 risk; `>0.50V` = FAIL (`az91d_mg` `-1.60V` vs `sus304`/`copper`/`ti6al4v`/`gold`/`cfrp` -> insert polymer/elastomer/PTFE spacer); `>0.25V` count `<=20` (`T460`).

---

## 9. @EXAM_DEBUG_PLAYBOOK & @PERF_AND_HISTORY

### @EXAM_DEBUG_PLAYBOOK (FLOW OS 1.1 Zero-Search Prescription Workflow)

1. **Zero-Search Primary Entry Point (Auto-Emitted `TLX1_RX` + `flow diagnose`)**:
   - On any EXAM FAIL/WARN, `exam` automatically compiles `/tmp/tlx_runs/<runId>/prescription.json` (5-tier AST/helper/template/pose/JSON/Stage-2 tracer + cascade collapse + exact physics-to-code fix) and prints `TLX1_RX` right in stdout!
   - Filter or inspect deeper anytime:
     ```bash
     npm run flow -- diagnose --latest --unit=<U> [--subview=<N>] [--tier=B] [--engine=EX34,EX47,EX48]
     npm run flow -- help error <EXxx|Xxx|EXITn>
     npm run flow -- inspect <partId> --defect --unit=<U> [--subview=<N>]
     ```
2. **GOLDEN RULE — Always Execute `RX_STEP1` (Tier-A `EX01` + `EX02 <=0.08mm`) FIRST!**
   - A single `>0.08mm` gap cascades 200+ downstream FAILs (`EX03/06/07/09/12/14–19/25/32/48`). Run `flow heal --unit=<U> [--subview=<N>] --apply [--bake]` first before editing Tier-B code!
3. **Top Tier-B Structural/Physics Traps**:
   - **Stance/CoG (`EX03–05`)**: Align `GROUNDED` feet `minY <=0.05mm`, `cog_h <=0.55`, `tipMin >=26.6°`, keep non-optical `SMT` inside chassis `XZ ±1.5mm`.
   - **CalculiX Modal (`EX06–10`)**: Models largest XZ-footprint `CHASSIS` part; stiffen/thicken or switch to `a6061_t6`/`az91d_mg`/`ti6al4v` if `f1<80Hz`/`f2<120Hz`; include >=1 `ELASTOMER` part (`hasCompliant=true`).
   - **DFM (`EX13`) & Fasteners (`EX12`)**: Every fastener/seal needs `>=2` contacts (`<=0.08mm`); never put `cnc_metal`/`cast_metal` on `<0.50mm` thin walls.
   - **CFD (`EX15/29`) & Acoustics (`EX21`)**: Avoid accidental `HEAT_SOURCE` keywords in passive part IDs; seat TIM `<=0.04mm`; separate `|fHelm - f1|/fHelm >= 0.12`.
   - **Visual/GPU (`EX22–24`)**: Keep `ultra` `<1.3M` tris (`<=64 MB` GPU); always `npm run build` (`T510`).
   - **`EX47` Hertz `minYieldMpa` Trap**: `min(sy > 20 MPa)` across ALL `CHASSIS | FASTENER` parts! Never assign low-yield materials (`ptfe_washer`, `sac305_solder`, `ndfeb_n52`, `pa66_gf30`) to any `CHASSIS`/`FASTENER` part.
   - **`EX48` Screw Pierce & `igraph` Trap**: Fails if ANY `FASTENER` AABB overlaps ANY `PCB` AABB by `>0.1mm` in X & Z while Y overlaps `[pcb.minY-0.05, pcb.maxY+0.05]`. Mount PCB fasteners outside PCB AABB; keep `igraph` 1-comp at `<=0.12mm`.

### @PERF_AND_HISTORY
- **V3 Baselines**: Play Ground 1.1 **`40.05x`** speedup / `0.0 draws/s` idle; STD LITE v2 **`14.45x`** arith / **`3.23x`** geo (`Refs:0`).
- **Milestones**:
  - **P12–P39 / PR #53–#66**: 23-mode V2/V3 CAD, `#01 RIIMOS E1`, EXAM V1.1 (`12p/48e/1080t/48sv/28x`), `V1.1証明`, `PLYA V2.1`, FLOW Security Fortress (`SEC-01..SEC-13`, UserNS/NetNS, Keyless OIDC+Sigstore).
  - **PR #67–#68**: Instant Comprehension Cold-Start (`I00`, `<200ms` `flow status --raw`, `UNIT_HEALTH.tsv`), end-to-end multi-exhibit `--subview=N` EXAM/UI/cert isolation (`original` vs `original_sv2+`), `SEC-10` `src/engine/**` + `src/main.ts` + `diagram_types.gen.ts` protection (`ATK49`), `--sync-diagram-types`.
  - **FLOW OS 1.1 (Zero-Exploration Autonomous Engineering GA)**:
    - **EXAM Auto-Prescription (`source_tracer.mjs` + `exam_prescription.mjs` + `TLX1_RX` + `flow diagnose`)**: 5-tier AST/helper/template/pose/JSON/Stage-2 tracer + cascade collapse + quantitative code-to-physics fix prescriptions (-88% to -95% debug tokens).
    - **Universal Phase Forge (`phase_forge.mjs` + declarative manifests `original_exhibits.ts` / `mirai_volumes.ts` / `sensor_fab_volumes.ts`)**: Live phase introspection & 0-tok deterministic seated 3D CAD space + UI/JSON/schematic scaffolding across all 5 phases (`original`, `mirai_2028`, `sensor_fab`, `standalone`, `existing`) with atomic rollback & `@FLOW_SLOT` handoff (-80% to -92% setup tokens).
    - **Built-In Decision Center (`FLOW HELP` — `flow_help.mjs`)**: `<150ms`, `<=280 tok` state-aware `next` / `error` / `permit` / `intent` / `priority` advisor sharing exact `SEC-10` permit globs.
    - **14-Block Zero-Drift Live SSOT Documentation Engine + 55k Relaxed Ceiling + `ATK50` (50/50 Oracle)**: Auto-syncs ALL registries, CLI specs, DAGs, npm scripts, 48 engines, 28 locks, `PART_FLAGS`, and `MATERIAL_PRESETS` directly from live code with 0% factual drift.