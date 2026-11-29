# @FLOW_BOOK 2: DOMAIN_SPEC (SONY-A7-IV-Diagram | FLOW-SPEC/v1.1)

> **Audience**: AI Agents ONLY (Zero-Doubt Domain & Engineering Manual)
> **Companion**: `AGENTS.md` (Book 1: ENV_OS, CLI, Security, Permits) | **Section Query**: `npm run flow -- doc section 2 <@TAG>`
> **Budget**: `README.md <= 28,000` tok (Combined `AGENTS.md + README.md <= 40,000` tok, `EXTRA_MANUALS = 0`).

---

## 1. @DOMAIN_OVERVIEW & @UNIT_REGISTRY

### @PROJECT_MAP
- **Application**: Sony A7 IV Full-Frame Mirrorless Camera + Special Technical Showcases (`welcome` WLK-435 CNC optical signboard, `original` real-world manufacturable showcase starting with `#01 RIIMOS E1` 9,700 JPY quadruped, `mirai_2028` 2028 Frontier 48-tech showcase, `sensor_fab` 6-volume semiconductor fabrication line) — 3D CAD WebGL2 Technical Anatomy + Play Ground 1.1 Studio (`PLYA V2.1`).
<!-- @FLOW_AUTO:PROJECT_METRICS -->
- Stack: TypeScript 5.8.2 + Three.js 0.174.0 + Vite 6.2.0 (`dist/` -> `docs/`) + Capacitor 7.6.10 (`android/`).
- Scale: 23 modes (21 individual + 2 composite), 2,937 unique individual parts (3,473 total entries incl. composites), PLYA V2.1 (24 browser solvers / 256 assertions).
<!-- /@FLOW_AUTO:PROJECT_METRICS -->
- **Schematics & Dynamic Rigs**: 720x470 HD SVG technical schematics (`src/ui/schematicsRegistry.ts` + domain schematic modules), 60fps kinematic/physics overlays.
- **Protected Content Assets** *(NOT operational manuals — excluded from 2-Book check)*:
  - `reports/fh_mirai_2028/*.md` (compiled into TS bundle by `npm run mirai:content` / `scripts/build_mirai_content.mjs`)
  - `blueprints/riimos_e1/` (RIIMOS E1 MuJoCo MJCF XML, Colab Pro L4 RL training scripts, and blueprint artifacts)

### @UNIT_REGISTRY (Complete 23-Mode Master Table)

| Mode (`unitId`) | Kind | Parts | Slug Prefix | Code Range | EXAM V1.1 | Stage | Unit Entry (`src/units/`) | Data JSON (`src/data/`) | Assembly Dir (`src/assemblies/`) |
|---|---|---:|---|---|---|---|---|---|---|
| `welcome` | indiv | 435 | `welcome-` | `W01..W435` | **YES** | Stage 1 | `welcome.ts` | `welcome.json` | `welcome/` |
| `original` | indiv | 128 | `orig-` | `OR01..OR128` | **YES** *(per-subView)* | Stage 1 | `original.ts` | `original.json` | `original/` |
| `mishoe` | indiv | 99 | `mi-` | `MI01..MI99` | **YES** | Stage 1 | `mi_shoe.ts`* | `mi_shoe.json` | `mishoe/` |
| `battery` | indiv | 130 | `bat-` | `P01..P130` | **YES** | Stage 1 | `battery.ts` | `battery.json` | `battery/` |
| `cfexpress` | indiv | 170 | `cfe-` | `C01..C170` | **YES** | Stage 1 | `cfexpress.ts` | `cfexpress.json` | `cfexpress/` |
| `mic` | indiv | 150 | `mc-` | `MC01..MC150` | **YES** | Stage 1 | `mic.ts` | `mic.json` | `mic/` |
| `drybox` | indiv | 186 | `db-` | `DB01..DB186` | **YES** | Stage 1 | `drybox.ts` | `drybox.json` | `drybox/` |
| `mount` | indiv | 100 | `mount-` | `M22..M100` | **YES** | Stage 1 -> S2 | `mount.ts` | `mount.json` | `mount/` |
| `shutter` | indiv | 180 | `shutter-` | `SH34..SH180` | **YES** | Stage 1 -> S2 | `shutter.ts` | `shutter.json` | `shutter/` |
| `body` | indiv | 116 | `body-` | `B01..B116` | **YES** | Stage 1 -> S2 | `body.ts` | `body.json` | `body/` |
| `evf` | indiv | 105 | `evf-` | `E26..E105` | **YES** | Stage 1 -> S2 | `evf.ts` | `evf.json` | `evf/` |
| `lcd` | indiv | 150 | `lcd-` | `D01..D150` | **YES** | Stage 1 -> S2 | `lcd.ts` | `lcd.json` | `lcd/` |
| `lens` | indiv | 128 | `lens-` | `L01..L128` | **YES** | Stage 1 -> S2 | `lens.ts` | `lens.json` | `lens/` |
| `mainboard` | indiv | 60 | `mb-` | `M17..M60` | **YES** | Stage 1 -> S2 | `mainboard.ts` | `mainboard.json` | `mainboard/` |
| `bionz` | indiv | 70 | `xr-` | `XR01..XR70` | **YES** | Stage 1 | `bionz.ts` | `bionz.json` | `bionz/` |
| `bionz_v2` | indiv | 105 | `xv2-` | `X2-01..X2-105` | **YES** | Stage 1 | `bionz_v2.ts` | `bionz_v2.json` | `bionz_v2/` |
| `sensor` | indiv | 120 | `sensor-` | `S35..S120` | **YES** | Stage 1 -> S2* | `sensor.ts` | `sensor.json` | `sensor/` |
| `micro` | indiv | 75 | `micro-` | `M12..M75` | **YES** | Stage 1 | `micro.ts` | `micro.json` | `sensor/microPixelParts.ts` |
| `micro_v2` | indiv | 55 | `pv2-` | `P2-01..P2-55` | **YES** | Stage 1 | `micro_v2.ts` | `micro_v2.json` | `sensor/microPixelV2*Parts.ts` |
| `sensor_fab` | indiv | 235 | `fab5-` | `F0-01..F5-38` | `EXCL` | Excluded | `sensor_fab.ts` | `sensor_fab.json` | `sensorFab/` |
| `mirai_2028` | indiv | 140 | `mirai-` | `FH01-01..FH48-18` | `EXCL` | Excluded | `mirai_2028.ts` | `mirai_2028.json` | `mirai2028/` |
| `camera_body` | comp | 231 | `-` | `-` | **YES** | **Stage 2** | `camera_body.ts` | `camera_body.json` | `camera_macro_shared.ts` (7 deps) |
| `integrated` | comp | 305 | `-` | `-` | **YES** | **Stage 2** | `integrated.ts` | `integrated.json` | `camera_macro_shared.ts` (8 deps) |

> **Notes**:
> - `*mi_shoe.ts`: Only unit implementing `OptimizedUnit` directly instead of `CompiledV2Unit`. Calls `applyUnitPoseTable()` and attaches `v11Certification` for 23/23 parity. Its data file is `src/data/mi_shoe.json` and assembly dir is `src/assemblies/mishoe/`.
> - `*sensor` -> Stage 2: `camera_macro_shared.ts` calls `buildMacroSensorParts(mats, false)` (`src/assemblies/sensor/macroParts.ts`), NOT the full standalone `sensor` internal stack.

### Live Sub-View Registry (Auto-Synced SSOT from `src/data/*.json`)

<!-- @FLOW_AUTO:SUBVIEW_REGISTRY -->
| Mode | Sub-View Field | Live Range | Total Parts | Per-SubView Breakdown | EXAM `V1.1証明` Keying |
|---|---|---|---:|---|---|
| `lens` | `lensSection` | `1..3` | 128 | `s1:42p, s2:48p, s3:38p` | `lens` (single cert) |
| `sensor_fab` | `fabVolume` | `0..5` | 235 | `v0:32p, v1:32p, v2:36p, v3:52p, v4:45p, v5:38p` | `EXCL` (non-EXAM) |
| `mirai_2028` | `miraiSubView` | `1..8` (`beginner|expert`) | 140 | `sv1:16p, sv2:16p, sv3:18p, sv4:18p, sv5:18p, sv6:18p, sv7:18p, sv8:18p` | `EXCL` (non-EXAM) |
| `original` | `originalSubView` | `1` | 128 | `sv1:128p` | `sv1` -> `original`, `sv2+` -> `original_sv<N>` |
<!-- /@FLOW_AUTO:SUBVIEW_REGISTRY -->

---

## 2. @UNIT_DEPENDENCY_DAG & @COMPOSITE_PROPAGATION_CONTRACT

### 2-Stage EXAM Execution DAG (21 EXAM Targets + 2 Excluded)

- **Stage 1 — 19 Independent EXAM Units (Parallel-Safe)**:
  - Standalone-only (11): `welcome`, `original` (per-exhibit `--subview=N`), `mishoe`, `battery`, `cfexpress`, `mic`, `drybox`, `bionz`, `bionz_v2`, `micro`, `micro_v2`.
  - Stage-2 Feeders (8): `lens`, `mount`, `body`, `evf`, `shutter`, `sensor`, `mainboard`, `lcd`.
- **Stage 2 — 2 Composite EXAM Units (MUST Run Strictly AFTER All 8 Stage-1 Feeders Converge)**:
  - `camera_body` (231 parts): composes **7** Stage-1 builders via `src/units/camera_macro_shared.ts`: `mount`, `body`, `evf`, `shutter`, `sensor` (`buildMacroSensorParts`), `mainboard`, `lcd`.
  - `integrated` (305 parts): composes all **8** Stage-1 builders via `src/units/camera_macro_shared.ts`: `lens` + the 7 `camera_body` builders above.
- **Excluded (`EXCLUDED_EXAM_UNITS`)**: `mirai_2028` (140p, 8 conceptual future structures), `sensor_fab` (235p, 6-vol fabrication process visualization).

### @COMPOSITE_PROPAGATION_CONTRACT (`camera_macro_shared.ts` & Layer G vs Layer M — ZERO SOURCE READS!)

> **CRITICAL RULE (Read Once, Never Dive into `camera_macro_shared.ts` / `camera_body.ts` / `integrated.ts`!)**
>
> 1. **Layer G (`<stage1>.pose.tsv`) DOES NOT Propagate to Stage-2 Composites!**
>    `CompiledV2Unit` (`v2_unit_compiler.ts`) loads pose overrides strictly by its **OWN** `this.unitId` (`getUnitPoseTable(this.unitId)`). Therefore, edits in `src/units/lcd.pose.tsv`, `src/units/shutter.pose.tsv`, `src/units/mount.pose.tsv`, etc. are **completely invisible** to `camera_body` and `integrated`!
> 2. **ONLY Layer M (`src/assemblies/<stage1>/*.ts`) Propagates to Stage 2!**
>    - To propagate Stage-1 repairs into `camera_body` and `integrated`, you **MUST** either:
>      - Run **`npm run flow -- heal --unit=<stage1> --bake --apply`** (bakes Layer G `pose.tsv` shifts permanently back into Layer M TypeScript geometry builders!), OR
>      - Edit the Layer M assembly builder files in `src/assemblies/<stage1>/*.ts` directly.
>    - Any composite-specific inter-subsystem adjustments (e.g., lens-to-mount or shutter-to-body mating unique to the assembled camera) belong in `src/units/camera_body.pose.tsv` or `src/units/integrated.pose.tsv` (or shared transforms inside `camera_macro_shared.ts`).
> 3. **Exact `camera_macro_shared.ts` Builder Invocation Details**:
>    - All 7/8 Stage-1 builders are invoked with **`includeInternal = false`** (omits standalone-only internal sub-parts marked `standaloneOnly: true` in JSON).
>    - For `sensor`, `camera_macro_shared.ts` calls **`buildMacroSensorParts(mats, false)`** (`src/assemblies/sensor/macroParts.ts`), NOT the full standalone `sensor` stack.
>    - `mainboardBuilt.parts` is sorted in **reverse order** (`b.order - a.order`) before appending so back-to-front visual/explode ordering matches the rear body assembly.
>    - Hero textures (`CAMERA_MACRO_HERO_SPECS`: `bodyTopSubOled`, `evfOledActive`, `lcdLiveViewActive`, ISP/CMOS dies) are ref-counted via `ResourceCache` (0 VRAM leak on mode switch).

### Live 21-Unit Spatial Health Summary (Auto-Synced SSOT)

<!-- @FLOW_AUTO:UNIT_HEALTH_SUMMARY -->
- Live Health Baseline (SSOT `catalog/UNIT_HEALTH.tsv` + `verification/certificates/` + `src/units/*.pose.tsv`): **Certified=`0/21`** | **Full-Clean (0 clash & 0 EX02 >0.08mm gap)=`0/21`** (`none`) | **0-Clash/Explode=`2/21`** (`welcome, original`) | **Pose=`0` rows (0u)**.
- Spatial Totals (`sp ultra` + `explode-8` + `EX02 0.08mm BFS`): `clash=13816`, `ex02_gap08=381`, `sp_float4=0`, `smt=81`, `explode=5224` | Top clash: `lcd:3102, shutter:2194, cfexpress:1563, integrated:1029, battery:813` | Instant read (<200ms): `npm run flow -- status --raw`.
<!-- /@FLOW_AUTO:UNIT_HEALTH_SUMMARY -->

> **Cold-Start Baseline Notes**:
> - **Fresh VM**: `flow status --raw` reports `sv=0/48` and `cache=COLD` until `npm run flow -- exec exam setup` is run once (~3–5 min cold, `<5s` warm).
> - **`original` `#01 RIIMOS E1` Baseline**: Already has **`0` clashes and `0` explode hits**, with **`ex02_gap08=104`** unseated parts (`>0.08mm` gap) — remember `sp_float4=0` only checks `>4.0mm` while EXAM `EX02` enforces `<=0.08mm`!

---

## 3. @NEW_PROJECT_AND_SUBVIEW_BLUEPRINT (Multi-Exhibit `original` & Standalone Modes)

### Decision Matrix: `originalSubView=N` vs Brand-New Standalone Mode

| Criterion | Add Exhibit `#0N` (`originalSubView=N` in `original`) | Create Brand-New Standalone Mode (`src/units/<id>.ts`) |
|---|---|---|
| **Best For** | New real-world manufacturable hardware showcase (e.g., `#02 Ranper Hotaru 1`) joining the "Original" gallery alongside `#01 RIIMOS E1` | Independent camera subsystem, major independent concept suite, or unit needing its own top-bar Assembly Palette entry |
| **EXAM V1.1 Isolation** | **100% Isolated via `--unit=original --subview=N`**: filters parts, `RAY_PRESETS`, `declaredPartCount`, EX22 Chrome (`--original-subview=N`), and engraves independent `original_sv<N>.v1_1.cert.json` (never collides with or revokes `#01 RIIMOS E1`!) | Independent unit `--unit=<id>` -> `<id>.v1_1.cert.json` |
| **Permit Required** | **`integrator`** (touches `src/ui/ZeroTextControls.ts`, `src/ui/OriginalBlueprintStudio.ts`, `schematicsRegistry.ts`, `diagram_types.gen.ts`, `scene_extractor.mjs`) | **`integrator`** (touches `registry.ts`, `types.ts`, `CadViewport.ts`, `ZeroTextControls.ts`, `diagram_types.gen.ts`) |
| **Code Reuse** | Reuses `original.ts`, `OriginalBlueprintStudio`, Original contextual sub-bar, and `originalShared.ts` helpers | Full independent unit scaffold via `flow auto fabricate --unit=<id>` |

### Complete 7-Point Wiring Checklist for Adding Original Exhibit `#0N` (`originalSubView = N >= 2`)

> **Already Fixed in Runtime & Tooling (ZERO Core Plumbing Edits Needed!)**:
> `CadViewport.ts` (`activateAtomic`, `hydrateMetaOnly`, `setOriginalSubView`), `v2_unit_compiler.ts` (`originalSubView` field), `capture_bridge.ts` (`originalSubView` + `setOriginalSubView`), `scripts/pp.mjs` (`--original-subview=N`), `scripts/dx/part_mutator.mjs` (preserves `originalSubView`), `v11_seal_verifier.ts` (`resolveV11CertKey`), `ZeroTextControls.ts` (`syncOriginalSubView` + per-subView `V1.1証明` HUD refresh), `src/main.ts`, `scene_extractor.mjs`, `ir_compiler.mjs`, `exam.mjs`, `p06` EX22, `v11_certificate.mjs`, `sp.mjs`, `solver_bridge.mjs`, and `unit_health.mjs` **ALL natively support `originalSubView = N` end-to-end!**

Follow these exact **7 wiring points** to add Exhibit `#0N` (e.g., `N = 2`, `#02 Ranper Hotaru 1`):

1. **Layer L Metadata (`src/data/original.json`)**:
   - Append new parts with unique slug prefix (e.g., `orig-e2-*` or `orig-rh1-*`), unique `order` continuing after existing parts, **`"originalSubView": N`** on every new part, and update top-level `declaredPartCount` to total parts across all exhibits (`sv1 + sv2 + ...`).
   - Keep compact 1-part-per-line JSON format.
2. **Layer M Geometry (`src/assemblies/original/<slug>*Parts.ts` + `src/assemblies/original/originalShared.ts`)**:
   - Create modular geometry builders using ONLY `V2MaterialLibrary` (`mats.*` -> `ResourceCache` 38 PBR buckets; **0 raw `new THREE.MeshStandardMaterial`**).
   - Coordinate system: right-handed Y-up, 1 unit = 1 mm, Exhibit `#0N` centered cleanly at `(0, 0, 0)` with grounded feet resting on `Y = 0` (safe because `--subview=N` completely isolates `#0N` from `#01 RIIMOS E1`!).
   - Register any custom canvas hero textures in `ORIGINAL_HERO_SPECS` (`src/assemblies/original/originalShared.ts`).
3. **Unit Entry (`src/units/original.ts`)**:
   - Import and invoke the new builders inside `buildRaw()`, merge their `parts` with Exhibit `#01` parts sorted by `order`, and attach Exhibit `#0N` dynamic rig animation nodes if applicable.
   - Keep `isPartInSubView: (meta, subView) => (meta.originalSubView ?? 1) === (subView || 1)`.
4. **Viewport Camera & Framing (`src/engine/CadViewport.ts`)** *(optional — only if Exhibit `#0N` has different scale/framing than RIIMOS E1)*:
   - Check camera preset targets/distances for `mode === 'original'` when `this.originalSubView === N` so `iso`/`front`/`side`/`top` frame Exhibit `#0N` cleanly.
5. **Contextual Top Sub-Bar UI (`src/ui/ZeroTextControls.ts`)**:
   - Add an exhibit button `#0N <Name>` inside `this.originalSubBar` calling `handlers.onOriginalSubViewChange?.(N)`.
   - Register it via **`this.originalExhibitBtns.set(N, btn)`** so `controls.syncOriginalSubView(N)` automatically toggles `.is-active` AND switches the top-bar `V1.1証明` seal badge between `original` (sv1) and `original_sv<N>` (svN)!
   - *(Note: `src/main.ts` `onOriginalSubViewChange` and `ArtifactCaptureBridge.setOriginalSubView` already invoke `controls.syncOriginalSubView()`!)*
6. **Schematics, Blueprint Studio & Type Generation**:
   - Add exhibit-specific 720x470 HD SVG schematics in `src/ui/originalHdSchematics.ts` (or dedicated file) and register all new `diagramType` keys in `src/ui/schematicsRegistry.ts`.
   - Extend `src/ui/OriginalBlueprintStudio.ts` (and optional blueprint assets in `blueprints/<exhibit_slug>/`, auto-exempt from 2-book check).
   - Run **ONE command** to sync BOTH `src/units/registry.ts` (`declaredPartCount`) AND `src/assemblies/diagram_types.gen.ts` (`DiagramType` union + `members=<N>` header):
     ```bash
     npm run catalog -- --sync-registry
     ```
7. **Optical / RF Sightline Presets (`scripts/spatial_engine/scene_extractor.mjs`)** *(only if Exhibit `#0N` has cameras/ToF/LiDAR/RF antennas)*:
   - Add `RAY_PRESETS` entries with `unitId: 'original'` AND **`subView: N`**. (Existing RIIMOS E1 presets `riimos-cam-front`, `riimos-cam-rear`, `riimos-cam-top360` are tagged `subView: 1` and will NEVER fire on Exhibit `#02+`!)

### Multi-Exhibit `--subview=N` EXAM V1.1 & Independent `V1.1証明` Contract

| Command | Active Parts Extracted | `RAY_PRESETS` Fired | EX22 Chrome Flag | Certificate File & Browser Key |
|---|---|---|---|---|
| `--unit=original` or `--unit=original --subview=1` | ONLY `originalSubView === 1` (`#01 RIIMOS E1`) | `subView === 1` only | `--original-subview=1` | `verification/certificates/original.v1_1.cert.json` -> `V11_CERTIFICATES['original']` |
| `--unit=original --subview=2` | ONLY `originalSubView === 2` (Exhibit `#02`) | `subView === 2` only | `--original-subview=2` | `verification/certificates/original_sv2.v1_1.cert.json` -> `V11_CERTIFICATES['original_sv2']` |
| `--unit=original --subview=N` (`N >= 2`) | ONLY `originalSubView === N` | `subView === N` only | `--original-subview=N` | `verification/certificates/original_sv<N>.v1_1.cert.json` -> `V11_CERTIFICATES['original_sv<N>']` |

- **Zero Cross-Contamination**: Editing Exhibit `#02` by even 0.0001mm revokes ONLY `original_sv2`; `#01 RIIMOS E1` (`original`) stays `CERTIFIED`!
- **Auto-Discovery**: As soon as parts with `originalSubView: 2` exist in `src/data/original.json`, `flow status --raw` (`SUBVIEWS|...|orig=sv1:128p,sv2:XXp`), `catalog/UNIT_HEALTH.tsv` (adds `original_sv2` row on `--refresh-health`), `exam --all-units`, `flow cert status`, and `flow doc sync` (`@FLOW_AUTO:SUBVIEW_REGISTRY`) ALL discover Exhibit `#02` automatically!

### Brand-New Standalone Mode Recipe (Non-`original`)

1. `npm run flow -- permit issue --role=integrator --elevate-integrator --reason="Add standalone mode <id>"`
2. Scaffold via `npm run flow -- auto fabricate --unit=<id>` (or create `src/data/<id>.json`, `src/assemblies/<id>/*Parts.ts`, `src/units/<id>.ts`).
3. Add `<id>` to `ScaleMode` (`src/assemblies/types.ts`), `UNIT_REGISTRY` (`src/units/registry.ts`), `ASSEMBLY_GROUPS` (`src/ui/ZeroTextControls.ts`), camera preset (`src/engine/CadViewport.ts`), and schematics (`src/ui/schematicsRegistry.ts`).
4. Run `npm run catalog -- --sync-registry && npx tsc --noEmit && npm run validate && npm run build`.
5. Certify & sync: `npm run flow -- ship --unit=<id> --policy=integrator --full-exam && npm run flow -- status --refresh-health && npm run flow -- doc sync`.

---

## 4. @BUILD_CATALOG_AND_TYPEGEN_COMMANDS (Complete `package.json` Reference)

| npm Script | Underlying Command | Inputs / Outputs | When to Run & Notes |
|---|---|---|---|
| `npm run flow -- <cmd>` | `node scripts/flow_os/flow.mjs` | FLOW V1.1 OS CLI | Primary interface for all OS, heal, ship, verify, doc, security, and cert workflows. |
| `npm run catalog` | `node scripts/generate_catalogs.mjs` | Reads `src/data/*.json` + `registry.ts` -> writes `catalog/{INDEX.tsv,ALL_NAMES.txt,names/*,spatial/*,code/*.tsv}` + `src/playground/playground_{index,templates}.json` | Non-mutating on `registry.ts` and `diagram_types.gen.ts` (emits `[WARN]` if any `diagramType` literal is missing). Uses SHA-256 worker cache (`--full` / `--no-cache` to force). |
| **`npm run catalog -- --sync-registry`** | `node scripts/generate_catalogs.mjs --sync-registry` | Everything in `catalog` **PLUS** auto-syncs `declaredPartCount` in `src/units/registry.ts` **AND** auto-appends missing `DiagramType` union literals + `members=<N>` count in `src/assemblies/diagram_types.gen.ts`! | **1-Command Typegen & Registry Sync** whenever adding/removing parts or adding new `diagramType` schematics! |
| `npm run catalog -- --sync-diagram-types` | `node scripts/generate_catalogs.mjs --sync-diagram-types` | Syncs ONLY `src/assemblies/diagram_types.gen.ts` + catalogs (leaves `registry.ts` untouched). | Use when adding new schematics without changing part counts. |
| `npm run validate` | `node scripts/validate_parts.mjs` | Validates JSON schema, unique IDs/codes, `declaredPartCount == parts.length`, `diagramType` -> `schematicsRegistry.ts` coverage across all 23 modes (`--unit=U` for single unit, `--ai` for terse output). | Required in `integrator` gate & EXAM `EX23`. |
| `npx tsc --noEmit` | TypeScript 5.8.2 strict check | Type-checks entire `src/**` with zero emit. | Required in both `worker` and `integrator` gates & EXAM `EX24`. |
| `npm run build` | `tsc --noEmit && vite build && rm -rf docs && cp -r dist docs && touch docs/.nojekyll` | Builds production bundle into `dist/` and mirrors to GitHub Pages `docs/` (served by `pp1.1` & checked by EXAM `EX24 T510`!). | **MANDATORY** before `pp1.1` captures, `EX22`/`EX24` EXAM runs, and `integrator` `flow finish`. |
| `npm run mirai:content` | `node scripts/build_mirai_content.mjs` | Compiles `reports/fh_mirai_2028/*.md` -> TS data module for `MiraiLibraryStudio`. | Run whenever editing `reports/fh_mirai_2028/*.md`. |
| `npm run verify:wlk220` | `node scripts/verify_wlk220_industrial.mjs` | Specialized industrial verification script for `welcome` WLK signboard. | Optional targeted check for `welcome`. |
| `npm run dev` / `npm run preview` | `vite` / `vite preview` (`0.0.0.0:5173`) | Local Vite dev or production preview server. | Never required for EXAM (`pp.mjs` serves `docs/` automatically). |
| `npm run cap:sync` / `npm run android:apk` | `npm run build && npx cap sync android` / Gradle debug APK | Syncs web bundle to Capacitor 7.6.10 Android project (`android/`). | Mobile APK builds only. |

> **CLI Bin Aliases** (`package.json` `scripts`): `npm run bg`, `npm run sp`, `npm run dx`, `npm run pp` (alias `capture`), `npm run sokutei`, `npm run exam` (aliases `tlx`, `sim20`). Prefer `npm run flow -- exec <tool> ...` so `FLOW-BUDGET` & `SEC-04` stay enforced.

---

## 5. @CODE_3LAYER, V2/V3 WebGL2 Architecture & PLYA V2.1

### 3-Layer CAD Source Architecture (`G / M / L`)

1. **Layer G — Parametric Pose Overrides (`src/units/<U>.pose.tsv`, `src/core/flow_pose_loader.ts`, auto-gen `src/units/flow_poses.gen.ts`)**:
   - Exact 7-column TSV schema (`#` comments ignored):
     ```tsv
     id	dx,dy,dz	rx,ry,rz	sx,sy,sz	exp_dx,exp_dy,exp_dz	mat_override	constraints
     ```
   - Applied identically across `CompiledV2Unit`, `mi_shoe.ts`, and headless `scene_extractor.mjs` (**0.000mm parity**).
   - Managed automatically by `flow heal --apply`. Use `flow heal --bake --apply` to fold deltas permanently into Layer M TS (required for Stage-1 -> Stage-2 composite propagation!).
2. **Layer M — Pure 3D Geometry Builders (`src/assemblies/<U>/*.ts`, `src/core/cad_primitives.ts`, `src/assemblies/types.ts`, `src/assemblies/diagram_types.gen.ts`)**:
   - Top `//@FLOW_MAP|...` header for instant AST indexing; zero duplicated Japanese prose (`lazyExplanationStub(id)`).
   - **Strict Material Rule**: Use ONLY `V2MaterialLibrary` keys mapped to `ResourceCache` (**38 PBR buckets**, `src/core/resource_cache.ts`). **ZERO raw `new THREE.MeshStandardMaterial()`** inside assembly builders!
   - **Strict Geometry Rules**: Closed watertight manifolds, positive winding, zero negative scale, zero degenerate/zero-thickness meshes, `JSON == 3D` exact part ID parity.
3. **Layer L — Compact Metadata (`src/data/<U>.json`)**:
   - 1-part-per-line JSON (`~3.6k` lines total across all 23 modes). Never read entire JSON files into context — use `flow inspect` or `flow exec dx read --part=<id>`.
4. **Catalog Indexes (`catalog/`)**:
   - `INDEX.tsv`, `UNIT_HEALTH.tsv`, `ALL_NAMES.txt`, `names/<U>.txt`, `spatial/<U>.tsv`, `code/{MAP,SYMBOLS,GRAPH,MATERIALS,HELPERS,SCHEMATICS,CSS_INDEX,DEFECT_MAP}.tsv`.
5. **Coordinate Convention**:
   - Right-handed **Y-up**, **1 unit = 1 mm**, resting feet / ground datum aligned near global `minY` (`~0mm`), optical / primary front axis **`+Z`**.

### V2 / V3 WebGL2 Rendering Engine & Play Ground 1.1 (`PLYA V2.1`)

- **Universal V2 Compiler (`src/core/v2_unit_compiler.ts`)**: Compiles all 22 V2 units into `InstancedMesh` / `BatchedMesh` + flat TypedArray AABB-BVH (`bvhNodes`, stride 8) O(log N) 0-GC raycast + GPU shader explode + `disposeObject3D` (`maxLeakedCacheRefs = 0`) + live cryptographic **`V1.1証明`** verifier (`src/core/v11_seal_verifier.ts`, `src/units/v1_1_certificates.gen.ts`).
- **4 Quality Tiers**:
  - `standard_lite`: Dual-Atlas Single-Bucket Fusion (`~2–8` draw calls, 16-bit Uint16 IBOs `<=65k` verts, Fresnel rim, spatial-hash weld).
  - `standard` / `high` / `ultra`: Progressive radial segments, `9k / 18k / 32k` batched CAD edges, PMREM IBL, ULTRA zero-jaggy AA.
- **V3 10 Pillars**: Play Ground 1.1 Hyper-Engine (`40.05x` avg speedup, `0.0` idle draws/s); STD LITE v2 (`14.45x` arith / `3.23x` geo, `0.00%` black-crush); ULTRA zero-jaggy AA; Adaptive `FAST<->LITE<->ULTRA` & `PG_FAST<->PG_LITE<->PG_SHARP`; `KINE` 3-layer 0-GC occlusion culling; 16x macro zoom; Load-guarded F1.2 bokeh (`auto`); Electric-blue selection (`CAD_SELECT_SENTINEL`); Mobile `390x844@2` landscape UI & 90° lightbox; Locked camera angle in detail view.
- **Play Ground 1.1 + `PLYA V2.1 (THE LAST EXAM V1.1 Inherited)`**:
  - `src/playground/CadPlaygroundStudio.ts`, `PlyaVerificationPipeline.ts`, `exam_core/{BrowserPhysicsSolvers,V11BrowserSolversExt}.ts`.
  - **12 Pillars / 24 Browser Solvers / 256 Atomic Assertions (`PG-T001..PG-T256`)**, Real-World Boot Readiness % & Six-Sigma Yield % meters, `.tlx11.json` export (bit-exact 0.0001mm canonical 3D SHA-256 parity with `ir_compiler.mjs`), `.v1_1.cert.json` import + **instant auto-revocation on ANY 3D edit**.

---

## 6. @EXAM_V11_DOMAIN (12 Pillars, 48 Engines, 28 Cross-Solver Locks & Modes)

<!-- @FLOW_AUTO:EXAM_METRICS -->
- Live Totals (SSOT `test_registry.mjs`): **12 Pillars / 48 Engines / 1080 Fixed Tests (`T001..T1080`) / 48 Real Solvers / 28 Cross-Locks (`X01..X28`)**.
- Per-Pillar Counts: `P01:112t(5e) P02:114t(5e) P03:44t(2e) P04:136t(6e) P05:49t(2e) P06:96t(4e) P07:90t(4e) P08:44t(2e) P09:40t(2e) P10:79t(4e) P11:138t(6e) P12:138t(6e)`.
- C++17 Native Harnesses (6): `bullet_ode_multibody`, `cgal_geom_kernel`, `dart_kinematics_dynamics`, `fcl_ccd_router`, `occt_step_analyzer`, `spectral_gts_nlopt`.
- Wire Protocol: `TLX1|u=...|v=1.1|mode=CAD_PROXY|REAL_ARTIFACT|...|rcpt=TLX11-RECEIPT:...|v11_cert=...`, `V11_SEAL|unit=...|status=...|attest=CI_ATTESTED|LOCAL_UNATTESTED`.
<!-- /@FLOW_AUTO:EXAM_METRICS -->

### Complete 12-Pillar / 48-Engine (`EX01..EX48`) Reference Table

| Pillar | Engine | Verification Scope | External Industrial Solvers | DAG Deps |
|---|---|---|---|---|
| **P01** `GEOM_CONTACT` | `EX01` | 4-Tier 0.001mm Clash / Containment / SMT Seat | `FCL`, `SP_F64`, `CGAL` | `-` |
| **P01** `GEOM_CONTACT` | `EX02` | Anti-Levitation Grounded Contact Graph (`<=0.08mm`) | `FCL`, `NX`, `SP_F64` | `EX01` |
| **P01** `GEOM_CONTACT` | `EX03` | 6-Pose Gravity Equilibrium, CoG Support Convex Hull & Tipping | `QHULL`, `SCIPY_LP`, `OCCT` | `EX02` |
| **P01** `GEOM_CONTACT` | `EX04` | 6-View Silhouette Seam Continuity, Foot Coplanarity & Protrusion | `CGAL`, `OPENCV` | `EX02` |
| **P01** `GEOM_CONTACT` | `EX05` | Exact Rational Watertight Manifold, Self-Intersection & Volume | `CGAL`, `GMSH` | `-` |
| **P02** `STRUCT_FEA` | `EX06` | 3D Tetra Mesh Static Structural FEA (CalculiX) | `GMSH`, `TETGEN`, `CCX` | `EX02, EX05` |
| **P02** `STRUCT_FEA` | `EX07` | 3D Eigenvalue Modal Vibration & Harmonic Q (10–4000 Hz) | `CCX` | `EX06` |
| **P02** `STRUCT_FEA` | `EX08` | Thermo-Mechanical CTE Mismatch Nonlinear Stress FEA | `CCX` | `EX02, EX06` |
| **P02** `STRUCT_FEA` | `EX09` | GD&T Worst-Case, RSS 3σ Cpk, 10k MC & MILP/Z3 Tolerance Stack | `CBC`, `Z3`, `NUMPY` | `EX02` |
| **P02** `STRUCT_FEA` | `EX10` | 30G/11ms Shock, 1m Drop, Tipping & Linear Buckling | `CCX`, `BULLET` | `EX06` |
| **P03** `MULTIBODY_FATIGUE` | `EX25` | Dual 3D Rigid-Body Multibody Settling / Tilt / Vib / Drop | `BULLET`, `ODE` | `EX02` |
| **P03** `MULTIBODY_FATIGUE` | `EX26` | Fatigue S-N, Coffin-Manson Solder, PSD Miner & Wear | `CCX`, `SCIPY` | `EX07, EX08` |
| **P04** `DFM_DFA_FASTEN` | `EX11` | FCL 16-Step Explode CCD Sweep & Z3 Assembly DAG | `FCL_CCD`, `Z3` | `EX01` |
| **P04** `DFM_DFA_FASTEN` | `EX12` | Fastener / Dowel / Dovetail Engagement & Tool Access | `FCL`, `CGAL`, `OCCT` | `EX02` |
| **P04** `DFM_DFA_FASTEN` | `EX13` | CNC 3/5-Axis, Sheet, Cast & Glass DFM (SDF Wall / Draft / Access) | `CGAL`, `OCCT`, `GMSH` | `EX05` |
| **P04** `DFM_DFA_FASTEN` | `EX14` | IP54 / IP65 / IP67 Continuous Closed-Loop Gasket Seal | `CGAL`, `NX` | `EX02` |
| **P04** `DFM_DFA_FASTEN` | `EX27` | VDI 2230 Bolted Joint Preload, Thread Strip & Thermal Loosen | `CCX`, `VDI2230` | `EX08, EX12` |
| **P04** `DFM_DFA_FASTEN` | `EX28` | DFR / DFS / DFT Repairability, Probe Access & Labeling | `FCL`, `NX`, `Z3` | `EX11` |
| **P05** `THERMAL_CFD` | `EX29` | 3D OpenFOAM CFD Natural Convection, Plume & Louver dP | `OPENFOAM` | `EX05` |
| **P05** `THERMAL_CFD` | `EX15` | CalculiX 3D Heat Transfer FEA + Air-Gap Thermal Matrix | `CCX`, `SCIPY` | `EX02, EX29` |
| **P06** `POWER_EDA_WIRE` | `EX16` | Dual SPICE PDN, IR Drop, AC Z(f), UPS & 100x Monte-Carlo | `NGSPICE`, `GNUCAP` | `EX02, EX15` |
| **P06** `POWER_EDA_WIRE` | `EX17` | KiCad 7.0 ERC/DRC/Gerber & IEC 62368-1 3D Creepage | `KICAD`, `CGAL` | `EX02` |
| **P06** `POWER_EDA_WIRE` | `EX30` | 3D Obstacle-Avoiding Harness Routing, Bend-R & SI/XTALK | `FCL_ASTAR`, `KICAD`, `FREEFEM` | `EX02, EX17` |
| **P06** `POWER_EDA_WIRE` | `EX31` | Fault Injection FMEA/FTA, OVP / Short / Reverse & I²t Coord | `NGSPICE`, `NX` | `EX16` |
| **P07** `EMC_OPTICS_ACOUST` | `EX18` | FreeFEM++ Quasi-Static EMC Shielding, Slot λ/20 & RF | `FREEFEM`, `NX` | `EX02` |
| **P07** `EMC_OPTICS_ACOUST` | `EX19` | 100,000-Ray 3D Monte-Carlo Optics, TIR, Stray & MTF | `NUMPY_MC`, `SCIPY` | `EX02` |
| **P07** `EMC_OPTICS_ACOUST` | `EX20` | ToF / Lux / Camera / RF 3D Sightline Cone 0% Occlusion | `FCL`, `SP_RAY` | `EX01` |
| **P07** `EMC_OPTICS_ACOUST` | `EX21` | FreeFEM++ Helmholtz Cavity Acoustics & Louver Backpressure | `FREEFEM`, `OPENFOAM` | `EX29` |
| **P08** `FORMAL_LOGIC` | `EX32` | Z3 SMT Mathematical Proof of Zero Contradiction / Deadlock | `Z3` | `EX09, EX11, EX16` |
| **P08** `FORMAL_LOGIC` | `EX33` | Yosys Formal BMC & Verilator Power / Bus / Failsafe FSM | `YOSYS`, `VERILATOR`, `IVERILOG` | `EX16, EX31` |
| **P09** `CHEM_RELIABILITY` | `EX34` | Galvanic ΔE°, Dewpoint Condensation, Outgassing & RoHS/UV | `CHEM_CG`, `SCIPY` | `EX02, EX15` |
| **P09** `CHEM_RELIABILITY` | `EX35` | MIL-HDBK-217F MTBF & Arrhenius 5-Yr Accelerated Life | `SCIPY_REL` | `EX15, EX16, EX26` |
| **P10** `VISUAL_BOM_DOMAIN` | `EX22` | 6-View Ortho + Chrome `pp1.1` (`--original-subview=N`) OpenCV Island / SSIM | `PP11`, `OPENCV`, `SKIMAGE` | `-` |
| **P10** `VISUAL_BOM_DOMAIN` | `EX23` | BOM, Metadata, Units, Citations, `JSON==3D` & `validate_parts` | `Z3`, `VALIDATE` | `-` |
| **P10** `VISUAL_BOM_DOMAIN` | `EX24` | 4-Tier WebGL2 Budget Monotonicity, Leak-0, `tsc`, `docs/index.html` | `PP11`, `TSC`, `VITE` | `-` |
| **P10** `VISUAL_BOM_DOMAIN` | `EX36` | Domain-Specialized (Optics / Robotics ZMP / KLayout+Magic LVS) | `KLAYOUT`, `MAGIC`, `NETGEN_LVS` | `EX02, EX03` |
| **P11** `POWER_BOOT_CTRL` | `EX37` | Cold-Boot Power-On Sequencing, Inrush & Brownout Survival | `NGSPICE`, `GNUCAP` | `EX02, EX16` |
| **P11** `POWER_BOOT_CTRL` | `EX38` | Closed-Loop Power & Actuator Bode / Nyquist / Routh Stability | `OCTAVE`, `MAXIMA`, `SYMPY` | `EX16` |
| **P11** `POWER_BOOT_CTRL` | `EX39` | Triple-HDL Boot Sequencer (Verilator / Icarus / GHDL) & nextpnr STA | `YOSYS`, `NEXTPNR`, `VERILATOR`, `IVERILOG`, `GHDL` | `EX33` |
| **P11** `POWER_BOOT_CTRL` | `EX40` | Quad-Formal Bit-Exact Bus / Pinout / Register / FTA Proof | `Z3`, `CVC5`, `BOOLECTOR`, `MINISAT` | `EX32` |
| **P11** `POWER_BOOT_CTRL` | `EX41` | GetDP FEM High-Speed SI Differential Impedance & PDN Z(f) | `GETDP`, `FREEFEM`, `NGSPICE` | `EX18` |
| **P11** `POWER_BOOT_CTRL` | `EX42` | IEC 61000-4-2 ESD ±8kV/±15kV, Surge & Touch-Current Safety | `NGSPICE`, `GETDP`, `KICAD` | `EX17, EX41` |
| **P12** `MFG_REAL_CERT` | `EX43` | DART 6.13 Articulated Kinematics, Actuator Torque & CVXOPT Closure | `DART`, `CVXOPT`, `BULLET`, `ODE` | `EX25` |
| **P12** `MFG_REAL_CERT` | `EX44` | Transient Thermal Shock (-20°C..+60°C), Burst Ramp & EN 563 Safety | `OPENFOAM`, `CCX`, `SCIPY` | `EX15, EX29` |
| **P12** `MFG_REAL_CERT` | `EX45` | FFTW3 MIL-STD-810H Random Vibration PSD & ISTA-3A Shipping Survival | `FFTW3`, `GTS`, `CCX` | `EX07` |
| **P12** `MFG_REAL_CERT` | `EX46` | ADMesh 3rd Watertight Kernel, R-Tree & Six-Sigma Cpk Yield | `ADMESH`, `RTREE`, `STATSMODELS` | `EX05, EX13` |
| **P12** `MFG_REAL_CERT` | `EX47` | NLopt Hertz Contact Tribology, 10k-Cycle Wear & Pint Unit Proof | `NLOPT`, `PINT`, `MAXIMA`, `MPMATH` | `EX03` |
| **P12** `MFG_REAL_CERT` | `EX48` | Poka-Yoke Keying, Screw Pierce, igraph/VTK, EOL & `V1.1証明` Gate | `IGRAPH`, `NX`, `VTK`, `V11_CERT` | `EX02, EX23, EX40, EX46` |

### Complete 28 Cross-Solver Conservation & Agreement Locks (`X01..X28`)

| Lock | Independent Cross-Solver Invariant | Max Err | Lock | Independent Cross-Solver Invariant | Max Err |
|---|---|---:|---|---|---:|
| `X01` | FCL vs SP_F64 collision & min-distance agreement | 2.0% | `X15` | COIN-OR CBC MILP vs Z3 SMT worst-case tolerance | 1.0% |
| `X02` | CGAL vs OCCT vs SP_F64 total solid volume conservation | 3.0% | `X16` | 3D IR part count == JSON == BOM == KiCad/CGAL count | 0.0% |
| `X03` | OCCT vs Bullet vs ODE total assembly mass conservation | 1.0% | `X17` | Microsoft Z3 vs Stanford CVC5 dual-SMT safety proof | 0.0% |
| `X04` | Bullet vs ODE gravity reaction force & CoG conservation | 1.5% | `X18` | FreeFEM++ vs GetDP dual-FEM diff impedance | 5.0% |
| `X05` | CalculiX FEA support reaction sum == total applied load | 2.0% | `X19` | Bullet vs ODE vs DART 6.13 triple-multibody mass/gravity | 1.5% |
| `X06` | SciPy LP vs Bullet floor normal reaction conservation | 1.5% | `X20` | CGAL vs OCCT vs ADMesh triple-geometry total volume | 4.0% |
| `X07` | OpenFOAM CFD global heat balance `Q_in == Q_out` | 5.0% | `X21` | Verilator vs Icarus vs GHDL triple-HDL boot FSM | 0.0% |
| `X08` | CalculiX Thermal vs Sparse Thermal Matrix energy balance | 1.0% | `X22` | NetworkX vs igraph C-engine connectivity & articulation | 0.0% |
| `X09` | OpenFOAM CFD vs CalculiX Thermal surface temp consistency | 12.0% | `X23` | SciPy LP vs CVXOPT convex QP/SOCP support reaction | 1.5% |
| `X10` | Berkeley ngspice vs GNU gnucap DC/transient voltage | 2.0% | `X24` | SymPy vs Maxima vs mpmath (100-digit) Hertz/control CAS | 0.1% |
| `X11` | SPICE total electrical power == Thermal solver heat input | 1.0% | `X25` | GNU Octave Bode stability vs ngspice cold-boot bus | 5.0% |
| `X12` | FCL Cone Sweep vs SP `runRayConeCheck` occlusion | 1.0% | `X26` | CalculiX Modal `f1` vs FFTW3 spectral PSD resonance peak | 5.0% |
| `X13` | 100k MC Optics energy flux conservation (`T+R+A == 100%`) | 0.1% | `X27` | ngspice vs gnucap cold-boot (-20°C) steady `VBUS` | 5.0% |
| `X14` | Yosys Formal BMC vs Verilator vs Icarus Verilog FSM | 0.0% | `X28` | EX48 canonical 0.0001mm 3D SHA-256 vs IR integrity lock | 0.0% |

### `CAD_PROXY` vs `REAL_ARTIFACT` Execution Contract

- **`MODE=CAD_PROXY`**: Standard verification of the 21 registered 3D CAD units (software physics pre-verification).
- **`MODE=REAL_ARTIFACT`**: Invoked via `flow exec exam --project=<exam.project.json>` against real physical engineering artifacts (STEP, KiCad schematic/PCB, SPICE netlist, SystemVerilog/VHDL RTL, BOM). Missing real artifacts fail honestly as `MISSING_REAL_ARTIFACT` — ZERO synthetic fabrication. Both certificates and UI warranty modal display the Verification vs Validation boundary explicitly.

---

## 7. @EXAM_CERT_AND_PASS_CONTRACT (All `EX01..EX48` Thresholds & Runtime)

### `V1.1証明` Cryptographic Engraving & Instant Auto-Revocation Rules

- **Strict Issuance Gate**: `fullRun = 1`, `48/48` engines, `1080/1080` tests, `28/28` cross-locks, `48/48` solvers READY, and **`FAIL = 0 & WARN = 0 & ERR = 0 & SKIP = 0`** *(even 1 single `WARN` blocks `V1.1証明`!)*.
- **Keying**: Standard unit `<U>` -> `verification/certificates/<U>.v1_1.cert.json`. Multi-exhibit `original`: `subView=1` -> `original.v1_1.cert.json`, `subView=N>=2` -> `original_sv<N>.v1_1.cert.json`. Active certificates compile into `src/units/v1_1_certificates.gen.ts`.
- **0.0001mm Auto-Revocation**: Quantizes every triangle vertex, `assembledPos`, `explodeOffset`, `box`, `volumeMm3`, `massG`, and `matKey` across all 4 quality tiers to **0.0001mm (100 nm)** + binds full EXAM kernel SHA-256. Any 0.0001mm edit, material swap, pose TSV change, JSON edit, or EXAM rule change **immediately revokes** the certificate until 100% re-passed.

### Complete `EX01..EX48` FAIL & WARN Pass Thresholds (Zero Source Lookup)

| Pillar / Engines | Hard `FAIL` Thresholds (Must Be Satisfied 100%) | Strict `WARN` Thresholds (Also Block `V1.1証明`!) |
|---|---|---|
| **P01 (`EX01`–`EX05`)** | 4-tier clash = `0` (`<=0.001mm`); containment = `0`; SMT penetration = `0` (`<=0.25mm`); EX02 single rigid component & max seat gap **`<=0.08mm`** (incl. multi-mesh submeshes); 6-pose gravity equilibrium; CoG strictly inside Qhull support polygon; tip angle `>=15°` (`>=20°` lateral); foot coplanarity `<=0.10mm` (`T055`); bottom protrusion = `0`; SMT enclosure poke = `0` (chassis `XZ ± 1.5mm`); 6-view OpenCV silhouette islands = `1`; CGAL watertight manifold / `0` self-int / `0` inverted / `tris >= 4/part`. | Foot coplanarity `<=0.05mm` (`T127`); min tipping angle `>=26.6°` (`tan >= 0.5`, `T139`); cantilever ratio `<=1.0`; CoG height ratio `cog_h <= 0.55` (`T145`). |
| **P02–P03 (`EX06`–`EX10`, `EX25`–`EX26`)** | CalculiX static stress SF `>=1.5` (`sy/sigma_vm`); CTE stress & buckling safe; Bullet+ODE 3D multibody settling/drop/tilt stable; Miner fatigue damage `<0.25`; Coffin-Manson solder `>=3000` cycles; GD&T RSS / Z3 tolerance stack pass. | CalculiX modal **`f1 >= 80Hz`**, **`f2 >= 120Hz`**; `hasCompliant=true` (at least 1 `ELASTOMER` part clears `T100/T111/T112`); PCB bow `<=0.05mm`; drop `<100G`; slip `<=2.5mm`; fretting `<=0.25mm`. |
| **P04 (`EX11`–`EX14`, `EX27`–`EX28`)** | 16-step FCL explode CCD collisions = `0`; Z3 assembly DAG feasible; every fastener & gasket/seal has `>=2` contacts (`<=0.08mm`), `0` air fasteners, thread engagement `>=1.5d`; DFM (`EX13`) min wall: `cnc_metal >= 0.50mm`, `cast_metal >= 0.80mm`, `optical_glass >= 0.30mm`, `elastomer/pcb/sheet >= 0.04mm`, razor edge `>=0.15mm`, CNC access `>=0.65`; VDI 2230 joint preload/strip pass. | DFM slenderness `<=120`, zero-draft faces `<=50`. |
| **P05 (`EX29`, `EX15`)** | OpenFOAM 3D CFD + CalculiX thermal within material `tMaxC` limits (`60°C` battery, `85°C` PMMA, `125°C` IC/die/Mg); TIM thermal pad seating gap `<=0.08mm` (target `<=0.04mm`); global heat balance `Q_in == Q_out <=5%`. | Thermal margin & surface EN 563 touch temperature margins. |
| **P06 (`EX16`–`EX17`, `EX30`–`EX31`)** | Dual SPICE (`ngspice`+`gnucap`) PDN IR drop, ripple, AC `Z(f)` & 100x MC pass; KiCad ERC = `0` & DRC = `0`; IEC 62368-1 3D creepage/clearance pass; FCL A* 3D harness routing collision-free & bend-R safe; FMEA/FTA OVP/short/reverse survival. | Margin checks on IR drop, wire ampacity, and decoupling resonance. |
| **P07 (`EX18`–`EX21`)** | FreeFEM++ EMC shielding & slot `< λ/20`; 100k MC optics `T+R+A = 100%`; sightline cones (`EX20`) occlusion = `0%`; Helmholtz `150..6000Hz`, `eig1 > 500Hz`, louver `dp <= 15Pa`, acoustic `<= 20 dBA`, `panel_rattle = 0`. | Acoustic modal separation **`|fHelm - f1| / fHelm >= 0.12`** (`T423`). |
| **P08–P09 (`EX32`–`EX35`)** | Z3 SMT zero contradiction/deadlock; Yosys BMC + Verilator + Icarus FSM pass; Galvanic `EX34`: `ΔE° > 0.50V = 0` & `Mg-Cu = 0`; dewpoint margin `>= 5°C`; ASTM E595 outgassing pass; MIL-HDBK-217F `MTBF >= 50,000h`, 5-yr survival `>= 70%`, cap/LED life `>= 50kh`, batt `>= 5yr`. | Moderate galvanic pairs `ΔE° > 0.25V <= 20` (`T460`). |
| **P10 (`EX22`–`EX24`, `EX36`)** | Chrome `pp1.1` render OK (`T481`); 5-view OpenCV connected islands = `1`, non-blank (`cov >= 2%`), `nanPixels = 0`, `sharpness >= 5.0`, `dynRange >= 20`; `JSON == 3D` exact part count (`T495`, per-subView when `--subview=N`), 0 dup IDs, `validate_parts` PASS; `tsc = 0`; 4-tier monotonic triangle counts (`lite <= std <= high <= ultra`); GPU memory `<= 64 MB`; KLayout/Magic/Netgen LVS pass. | Built **`docs/index.html` exists** (`T510` WARN -> run `npm run build`!). |
| **P11–P12 (`EX37`–`EX48`)** | Cold-boot inrush/brownout pass; Octave/Maxima Routh/Bode phase & gain margins positive; Triple-HDL (Verilator/Icarus/GHDL) + nextpnr STA pass; Quad-Formal (Z3/CVC5/Boolector/MiniSat) UNSAT = 0; GetDP SI & ESD ±8kV/±15kV pass; DART torque & CVXOPT closure pass; ADMesh 0 degenerate tris; Six-Sigma `Cp/Cpk >= 1.33`; **EX47 Hertz** `SF = 1.6 * minYieldMpa / hertzMaxMpa >= 1.5`, `p0 <= 1200 MPa`, wear `<= 2.5 μm`; **EX48** `igraph` 1-comp (`<=0.12mm`) & **`screw_pierce = 0`**. | Transient thermal, PSD random-vib margin, and EOL Poka-Yoke margin checks. |

### VM Runtime Benchmarks (Standard 2 vCPU / 8 GB RAM VM)
- `flow status --raw`: **~150–210ms** (`<= 450` tok).
- `flow exec exam setup`: cold **~3–5 min** | warm **`< 5s`** | `--verify-only` **`< 0.3s`**.
- `flow exec exam --unit=<U>`: **~15–45s per unit** (DAG scheduler supports `--resume=<runId>` on interruption).

---

## 8. @EXAM_IR_FLAGS_AND_MATERIAL_DB (Exact Compiler Rules — Zero Source Lookup)

### 1. Exact `PART_FLAGS` Bitmask & Classification Regexes (`ir_compiler.mjs`)

Input haystack = lowercase `${part.id} ${part.title} ${meta.subtitle} ${meta.category} ${part.role}`:

| Bit | Flag Name | Exact Match Regex & Special Conditions |
|---|---|---|
| `1 << 0` | `GROUNDED` | `part.box[1] <= sceneMinY + 1.2` OR (`/rubber-feet\|foot\|feet\|base-pad\|tripod-socket\|bottom-weight\|leveling/` AND `part.box[1] <= sceneMinY + 2.5`). Fallback: lowest `box[1]` part if none matched. |
| `1 << 1` | `CHASSIS` | `/chassis\|frame\|housing\|shell\|bezel\|cover\|plate\|base\|plinth\|bulkhead\|barrel\|mount\|cradle\|endcap\|beam\|backplate\|dock\|socket\|bracket\|carrier/` |
| `1 << 2` | `FASTENER` | `/screw\|bolt\|washer\|nut\|pin\|dowel\|rivet\|clip\|spring\|clamp\|fastener\|collar\|dovetail\|retainer\|shim\|snap/` |
| `1 << 3` | `PCB` | `/pcb\|board\|mainboard\|mcpcb\|substrate\|fpc\|flex/` **AND NOT** `/shield\|can/` |
| `1 << 4` | `HEAT_SOURCE` | `/led-array\|led\|bionz\|isp\|npu\|mcu\|cortex\|pmic\|charger\|amp\|dac\|driver\|sensor-die\|cmos\|laser\|heater\|motor\|servo/` |
| `1 << 5` | `ELASTOMER` | `/gasket\|seal\|oring\|o-ring\|rubber\|boot\|damper\|foam\|elastomer\|tim\|thermal-pad\|foot\|feet\|eyecup\|grip/` *(sets `hasCompliant = true` for CalculiX)* |
| `1 << 6` | `OPTICAL` | `/lens\|glass\|quartz\|sapphire\|prism\|lgp\|diffuser\|window\|filter\|olpf\|mirror\|bef\|polarizer\|optical\|ed-\|xa-\|led-array/` |
| `1 << 7` | `CONDUCTOR` | `/busbar\|harness\|wire\|cable\|coax\|pogo\|contact\|terminal\|trace\|copper\|fpc\|antenna\|wifi\|ble\|nfc\|usbc\|usb-c\|hdmi\|connector\|canfd\|fuse\|inductor\|supercap\|battery\|lifepo4\|cell/` |
| `1 << 8` | `MOVABLE` | `/shutter-blade\|dial\|ring\|hinge\|tilt\|lever\|button\|switch\|toggle\|leg\|joint\|servo\|rotor\|gear\|focus-group\|ibis-stage\|actuator/` |
| `1 << 9` | `SMT` | `/ic\|mcu\|pmic\|canfd\|dac\|amp\|sensor\|tof\|lux\|tcxo\|rtc\|eeprom\|flash\|esd\|tvs\|shunt\|fuse\|mlcc\|inductor\|resistor\|capacitor\|diode\|mosfet\|regulator\|ferrite\|transceiver/` **IF NOT** `PCB` and **IF NOT** `CHASSIS` |

### 2. Exact `inferPartPowerW` & Nominal Bus Voltages (`ir_compiler.mjs`)

- **Only parts with `PART_FLAGS.HEAT_SOURCE` draw power (`> 0 W`)**:
  - **General units**: `bionz|isp|npu|soc` = **3.2 W** | `sensor-die|cmos` = **1.4 W** | `servo|motor|actuator` = **1.2 W** | `pmic|charger|power` = **0.9 W** | `oled|lcd|backlight` = **0.7 W** | `led` = **0.5 W** | other `HEAT_SOURCE` = **0.15 W**.
  - **`welcome` unit override**: `led-array` = **1.55 W** | `pmic|pd-controller|charger` = **0.85 W** | `cortex-m7|mcu` = **0.65 W** | `pwm-driver|led-driver` = **0.25 W** | `amp|dac` = **0.20 W** | other `HEAT_SOURCE` = **0.12 W**.
- **Nominal Bus Voltage (`busVoltageV`)**: `welcome` = `12.0 V` | `original` = `7.4 V` | `drybox` = `24.0 V` | all other units = `7.2 V`.

### 3. Material Resolution Order & Complete Material Physics Database (`material_physics_db.mjs`)

- **Resolution Order**:
  1. Direct match of first mesh's `matKey` (`V2MaterialLibrary` key) in `CATALOG_KEY_TO_PRESET`.
  2. Regex fallback on lowercase `${matKey} ${partId} ${title}` (checked in order: `tungsten/weight`, `gold/pogo`, `copper/busbar/coil`, `brass/bushing`, `becu/spring`, `titanium`, `invar/kovar`, `stainless/steel/screw/bolt/pin/flange/bearing`, `magnesium/az91/mg-`, `emi/shield/can`, `magnet/ndfeb`, `solder/sac305`, `sapphire`, `quartz/silica/olpf`, `glass/lens/prism/window/filter`, `lgp/diffuser/pmma`, `silicon/die/cmos/wafer/bionz/isp/npu/dram`, `fpc/flex/kapton`, `pcb/board/mainboard/substrate`, `tim/thermal-pad`, `graphite`, `carbon/cfrp`, `ptfe/teflon`, `gasket/seal/rubber/foot/damper/foam`, `lifepo4/battery/cell`, `ceramic/fuse/alumina/piezo/ferrite/mlcc`, `ic/mcu/pmic/driver/amp/dac/sensor/tof/lux/wifi/esd`, `plastic/polymer/pa66/pom/abs/insulator/connector/bezel/radome`).
  3. Default fallback: **`a6061_t6`** (Al 6061-T6 CNC).

| Preset Key | Material | `rho` (g/cm³) | `E` (MPa) | `nu` | `sy` (MPa) | `k` (W/mK) | `cte` (ppm/K) | `eGalv` (V vs SCE) | `tMaxC` (°C) | `mfgClass` | Representative V2 `matKey`s |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| `a6061_t6` | Al 6061-T6 CNC | 2.70 | 68,900 | 0.33 | 276 | 167 | 23.6 | `-0.90` | 150 | `cnc_metal` | `welcomeCoreSlate`, `matteBlackAnodized`, `lensBarrelAnodized`, `cinnabarAnodized` |
| `a7075_t6` | Al 7075-T6 CNC | 2.81 | 71,700 | 0.33 | 503 | 130 | 23.4 | `-0.95` | 120 | `cnc_metal` | *(direct/regex)* |
| `az91d_mg` | AZ91D Magnesium | 1.81 | 45,000 | 0.35 | 160 | 72 | 26.0 | **`-1.60`** | 125 | `cast_metal` | `welcomeMagRear`, `magnesiumCast`, `bodyMgShell`, `shutterChassis`, `evfHousingMg`, `mountMgBulkhead` |
| `ti6al4v` | Ti-6Al-4V Grade 5 | 4.43 | 113,800 | 0.34 | 880 | 6.7 | 8.6 | `-0.15` | 400 | `cnc_metal` | `welcomeTitaniumFace`, `titaniumRivet`, `taNBarrierLiner` |
| `sus304` | SUS304 Stainless | 7.90 | 193,000 | 0.29 | 215 | 16.2 | 17.3 | `-0.50` | 450 | `cnc_metal` | `stainlessMachined`, `mountStainlessFlange`, `linkArmSteel` |
| `steel_hrc60` | Tool Steel HRC60 | 7.85 | 210,000 | 0.29 | 1,200 | 36 | 11.8 | `-0.65` | 300 | `cnc_metal` | `midPlateSteel`, `hardenedSteelHrc60`, `softIronYoke`, `pureIronArmature` |
| `invar36` | Invar-36 FeNi36 | 8.10 | 141,000 | 0.29 | 275 | 13.8 | 1.2 | `-0.45` | 250 | `cnc_metal` | `kovarSeal`, `invarScaleBar` |
| `copper_c1100` | OFHC Copper C1100 | 8.96 | 117,000 | 0.34 | 220 | 398 | 16.5 | `-0.35` | 200 | `cnc_metal` | `copperHeatSpreader`, `copperCoil`, `vaporChamberCopper`, `coaxShieldCopper` |
| `brass_c3604` | Brass C3604 | 8.50 | 97,000 | 0.34 | 310 | 115 | 20.5 | `-0.40` | 200 | `cnc_metal` | `brassPrecision`, `brassGear`, `sinteredBronzeBushing` |
| `becu_c17200` | BeCu C17200 Spring | 8.25 | 131,000 | 0.30 | 1,030 | 105 | 17.8 | `-0.35` | 220 | `sheet_metal` | `beCuSpring`, `mountSpringSteel` |
| `w80cu20` | W80Cu20 Weight | 15.60 | 260,000 | 0.30 | 550 | 210 | 8.3 | `-0.35` | 400 | `cnc_metal` | `tungstenCopper`, `tungstenLightShield` |
| `gold_au` | Hard Gold Plating | 19.30 | 79,000 | 0.42 | 205 | 318 | 14.2 | `0.00` | 300 | `sheet_metal` | `goldPlating`, `rfGoldCoax` |
| `nickel_silver_emi` | Nickel-Silver EMI | 8.70 | 135,000 | 0.31 | 380 | 33 | 16.4 | `-0.30` | 250 | `sheet_metal` | `emiShieldCan`, `emiShieldFilm`, `lensPermalloyShield`, `shutterShieldBlade` |
| `ndfeb_n52` | NdFeB N52 Magnet | 7.50 | 160,000 | 0.24 | 80 | 9.0 | 5.2 | `-0.55` | 80 | `ceramic` | `neodymiumMagnet` *(brittle)* |
| `sac305_solder` | SAC305 Solder | 7.40 | 51,000 | 0.36 | 42 | 58 | 21.5 | `-0.65` | 125 | `sheet_metal` | `solderBallSilver`, `sinteredSilver`, `silverElectrode` |
| `pyro_graphite` | Pyrolytic Graphite | 2.10 | 25,000 | 0.20 | 45 | 450 | 2.0 | `+0.20` | 400 | `composite` | `pyroGraphite` |
| `cfrp_blade` | Carbon Fiber CFRP | 1.60 | 140,000 | 0.28 | 650 | 12 | 1.5 | `+0.15` | 160 | `composite` | `carbonFiberBlade`, `carbonFiberBladeRear` |
| `lifepo4_cell` | LiFePO4 / Li-Ion Cell | 2.35 | 15,000 | 0.32 | 60 | 4.5 | 20.0 | `-0.80` | 60 | `composite` | `bodyBatteryCell` |
| `pa66_gf30` | PA66-GF30 Polymer | 1.36 | 8,500 | 0.36 | 140 | 0.32 | 30.0 | **`null`** | 140 | `polymer` | `pa66ThermalBreak`, `pomGear`, `zifIvoryPlastic`, `mountPpsInsulator` |
| `epdm_gasket` | EPDM IP65 Elastomer | 1.25 | 12 | 0.48 | 14 | 0.25 | 160.0 | **`null`** | 120 | `elastomer` | `epdmGasket`, `damperElastomer`, `evfEyecupRubber`, `lensRubberGrip`, `bodyLeatherette` |
| `tim_silicone_pad` | 6 W/mK TIM Pad | 2.60 | 8 | 0.48 | 3 | 6.0 | 140.0 | **`null`** | 150 | `elastomer` | `thermalPadTim`, `thermalPadPink`, `thermalPadBlue`, `thermalTransferTape` |
| `ptfe_washer` | PTFE Insulator | 2.20 | 500 | 0.46 | 23 | 0.25 | 120.0 | **`null`** | 260 | `polymer` | `ptfeCleanWhite` |
| `fr4_hdi_pcb` | FR-4 High-Tg HDI PCB | 1.90 | 22,000 | 0.16 | 240 | 18.0 | 14.5 | **`null`** | 130 | `pcb` | `sensorPcb`, `hdiMainboardPcb`, `pcbEmeraldDark`, `abfSubstrate` |
| `polyimide_fpc` | Kapton FPC + Cu | 1.42 | 3,200 | 0.34 | 110 | 2.5 | 20.0 | **`null`** | 200 | `pcb` | `polyimideFpc`, `mylarInsulatorFilm` |
| `ic_emc_epoxy` | IC Epoxy Mold | 1.85 | 18,000 | 0.25 | 95 | 1.2 | 12.0 | **`null`** | 125 | `polymer` | `icEpoxy` |
| `alumina_ceramic` | Al2O3 96% Ceramic | 3.90 | 300,000 | 0.22 | 260 | 25 | 7.2 | **`null`** | 1,000 | `ceramic` | `aluminaCeramic`, `pztCeramic`, `smdCeramic`, `siliconNitrideBall`, `ferriteInductor` |
| `fused_silica` | Fused Silica Quartz | 2.20 | 72,700 | 0.16 | 50 | 1.38 | 0.55 | **`null`** | 900 | `optical_glass` | `quartzOlpf`, `sswfGlass` |
| `bk7_ed_glass` | N-BK7 / ED Glass | 2.52 | 82,000 | 0.21 | 45 | 1.11 | 7.1 | **`null`** | 350 | `optical_glass` | `welcomeOpticalEd`, `lensXaGlass`, `lensEdGlass`, `evfLensAspheric`, `microlensGlass` |
| `sapphire_al2o3` | Synthetic Sapphire | 3.98 | 345,000 | 0.29 | 300 | 35 | 5.3 | **`null`** | 1,000 | `optical_glass` | `coverGlass`, `lcdCoverGlass` |
| `pmma_lgp` | Optical PMMA LGP | 1.19 | 3,200 | 0.37 | 65 | 0.19 | 70.0 | **`null`** | 85 | `polymer` | `lcdBacklightPrism`, `lcdDiffuserMatte`, `lcdPolarizerFilm`, `opticalCementClear` |
| `silicon_die` | Monocrystal Silicon | 2.33 | 165,000 | 0.22 | 170 | 148 | 2.6 | **`null`** | 125 | `silicon` | `siliconSensorDie`, `ispSiliconDie`, `npuSiliconDie`, `dramCellArray` |

> **Galvanic Corrosion Rule (`EX34`, MIL-STD-889C)**: `ΔE° = |eGalvA - eGalvB|`. Insulators (`eGalv = null`) have **ZERO** galvanic risk!
> `ΔE° > 0.50 V` = **FAIL** (`az91d_mg` at `-1.60 V` contacting `sus304` `-0.50 V`, `copper_c1100` `-0.35 V`, `ti6al4v` `-0.15 V`, `gold_au` `0.00 V`, or `cfrp_blade` `+0.15 V` -> ALWAYS insert `pa66_gf30` / `epdm_gasket` / `ptfe_washer` insulator or match alloy!). `ΔE° > 0.25 V` count must stay `<= 20` (`T460` WARN).

---

## 9. @EXAM_DEBUG_PLAYBOOK & @PERF_AND_HISTORY

### @EXAM_DEBUG_PLAYBOOK (Zero-Source-Read Fix Recipes)

1. **Diagnostic Entry Point (NEVER Open `scripts/exam/**`!)**:
   - Inspect exact failing test IDs, metrics, part IDs, and `src=file:line`:
     ```bash
     npm run flow -- exec exam query <runId> --status=FAIL
     npm run flow -- exec exam query <runId> --status=WARN
     npm run flow -- inspect <partId> --defect --unit=<U> [--subview=<N>]
     ```
2. **GOLDEN RULE — Fix `EX01` Clashes + `EX02` (`<= 0.08mm`) Unseated Cascade FIRST!**
   - `sp_float4` only checks `> 4.0mm`; **`EX02` requires 1 connected component at `<= 0.08mm`** (including internal multi-mesh submeshes!).
   - A single `> 0.08mm` unseated gap cascades FAILs across **200+ downstream tests** (`EX03, EX06, EX07, EX09, EX12, EX14–EX19, EX21, EX25, EX32, EX35, EX36, EX44, EX48`)!
   - Always converge `clash = 0` AND `ex02_gap08 = 0` (`flow heal --unit=<U> [--subview=<N>] --apply [--bake]` + Tier-B fixes) BEFORE chasing downstream physics FAILs!
3. **`EX03`–`EX05` / `EX46` (Stance, CoG, Silhouettes & Watertight Manifolds)**:
   - Align all `GROUNDED` feet `minY` within **`<= 0.05mm`** (clears both `T055` FAIL and `T127` WARN); ensure zero internal parts dip below `sceneMinY - 0.05mm`.
   - Keep all non-optical `SMT` parts strictly inside primary chassis `XZ ± 1.5mm` (prevents `NO_ENCLOSURE_POKE`).
   - Keep `cog_h <= 0.55` (`T145` WARN) and widen resting stance or lower mass so `tipMin >= 26.6°` (`T139` WARN).
   - Eliminate zero-thickness planes, negative scales, open shells, or degenerate triangles (`ADMesh`/`CGAL`).
4. **`EX06`–`EX10` (CalculiX Structural & Modal FEA)**:
   - CalculiX models the **largest XZ-footprint `CHASSIS` part** (`L x W`, `H >= 3mm`, using its `E / nu / sy / rho`). If `f1 < 80Hz` or `f2 < 120Hz`, thicken/stiffen that primary chassis plate or switch from low-modulus polymer to `a6061_t6` / `az91d_mg` / `ti6al4v`.
   - Ensure at least one `ELASTOMER` part exists in the assembly so `hasCompliant = true` clears `T100 / T111 / T112`.
5. **`EX11`–`EX14` (Explode, Fasteners, DFM & Seals)**:
   - Assign distinct non-colliding `explodeOffset` directions (`EX11`).
   - Every `FASTENER` and `ELASTOMER` gasket/seal must contact **`>= 2` parts within `<= 0.08mm`** (0 air fasteners, 0 unclamped seals).
   - Never assign `cnc_metal` (`min 0.50mm`) or `cast_metal` (`min 0.80mm`) to thin `< 0.50mm` trim walls — use `sheet_metal` / `elastomer` / `polymer` or thicken wall.
6. **`EX15` / `EX29` / `EX21` (CFD Thermal & Helmholtz Acoustics)**:
   - `heat_flux = totalPowerW / envelopeArea` — avoid accidental `HEAT_SOURCE` keywords (`led`, `motor`, `driver`, `amp`, `isp`) in titles/IDs of purely passive structural parts!
   - Seat TIM pads to `<= 0.08mm` (target `<= 0.04mm`).
   - Separate Helmholtz cavity frequency `fHelm` at least `>= 12%` from modal `f1` (`T423`).
7. **`EX22`–`EX24` / `EX36` (Chrome Visual, GPU Budget & Build Artifacts)**:
   - Keep `ultra` total triangles `< ~1.3M` to stay under the `64 MB` GPU memory budget (avoid multi-hole beveled `ExtrudeGeometry` frames; build thin perimeter wall boxes instead).
   - Always run **`npm run build`** before `EX22` / `EX24` so `docs/index.html` is fresh (`T510` WARN).
8. **`EX47` Hertz Contact `minYieldMpa` Trap**:
   - `spectral_gts_nlopt` computes `minYieldMpa = min(sy > 20 MPa)` across **ALL `CHASSIS | FASTENER` parts** (`hertzSf = 1.6 * minYieldMpa / hertzMaxMpa >= 1.5`)!
   - **TRAP**: NEVER assign low-yield materials (`ptfe_washer` `23 MPa`, `sac305_solder` `42 MPa`, `ndfeb_n52` `80 MPa`, or `pa66_gf30` `140 MPa`) to ANY part whose ID/title matches `CHASSIS` or `FASTENER`! Use `a6061_t6` (`276 MPa`), `sus304` (`215 MPa`), `ti6al4v` (`880 MPa`), or `steel_hrc60` (`1200 MPa`).
9. **`EX48` Screw Pierce AABB & `igraph` Trap**:
   - `screw_pierce` fails if **ANY `FASTENER` AABB** overlaps **ANY `PCB` AABB** by `> 0.1mm` in BOTH X and Z while Y overlaps `[pcb.minY - 0.05, pcb.maxY + 0.05]`. Mount PCB fasteners on perimeter bosses outside the PCB AABB (or verify clearance)!
   - `igraph` requires 1 connected component at `<= 0.12mm`.
10. **Multi-Exhibit `--subview=N` Debugging (`original`)**:
    - Always pass `--subview=N` consistently across `sp`, `flow inspect --defect`, `flow heal`, `flow ship --full-exam`, and `flow cert verify`.
    - Remember `EX22` passes `--original-subview=N` to `pp.mjs` automatically and `RAY_PRESETS` filters by `subView`.

### @PERF_AND_HISTORY
- **V3 Performance Baselines**: Play Ground 1.1 **`40.05x`** avg speedup / `0.0 draws/s` idle; STD LITE v2 **`14.45x`** arith / **`3.23x`** geo (`welcome/lite = 2dc / 38.2k tris`, `integrated/lite = 8dc / 135.5k tris`, `maxLeakedCacheRefs = 0`).
- **Repository Evolution**:
  - **P12–P39**: Core 23-mode Sony A7 IV + Showcase V2 CAD architecture.
  - **PR #53–#62**: V3 rendering 10 pillars, `dx`/`sp`/`pp1.1`/`sokutei`, `#01 RIIMOS E1` quadruped, EXAM V1.
  - **PR #63–#64**: FLOW V1 OS, EXAM V1.1 (`12p/48e/1080t/48sv/28x`), cryptographic `V1.1証明`, `PLYA V2.1` (`24s/256t`), `flow auto`/`macro`.
  - **PR #65–#66**: FLOW Security Fortress (`SEC-01..SEC-13`, Edit Permit Gate, `UserNS/NetNS` + Docker `:ro`, keyless GitHub Actions OIDC + Sigstore, 48-attack oracle, SSOT `@FLOW_AUTO` docs, 4-pillar parallel speedup).
  - **PR #67**: Instant Comprehension Cold-Start OS (`I00 NO_INFRA_DIVE`, `<170ms` `flow status --raw`, `catalog/UNIT_HEALTH.tsv` incl. `ex02_gap08`, EXAM `matKey` & `buildSourceLineMap` fixes, `exam_setup.sh --verify-only`).
  - **Current Upgrade (40k Zero-Doubt Manuals & Multi-Exhibit `subView` Infrastructure)**:
    - End-to-end `--subview=N` isolation across `scene_extractor.mjs` (`SPB3` `svN` cache + `RAY_PRESETS` `subView`), `ir_compiler.mjs`, `exam.mjs`, `p06` EX22, `tlx1_protocol.mjs`, `v11_certificate.mjs` (`original` vs `original_sv2+`), `sp.mjs`, `solver_bridge.mjs`, `defect_capsule.mjs`, `unit_health.mjs` (`SUBVIEWS` line + multi-subView rows), `adapter.mjs`, and `flow.mjs`.
    - Fixed all 5 `originalSubView` runtime/tooling bugs (`CadViewport.ts`, `v2_unit_compiler.ts`, `capture_bridge.ts` + `pp.mjs`, `part_mutator.mjs`, `v11_seal_verifier.ts` + `ZeroTextControls.ts` + `main.ts`).
    - Hardened `SEC-10` `worker.protectedPaths` (`src/engine/**`, `src/main.ts`, `diagram_types.gen.ts`) + `ATK49` (49-attack oracle) + `--sync-diagram-types` in `generate_catalogs.mjs`.
    - Upgraded 2-book gate to `12k / 28k / 40k` combined tokens with live `@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT` and `@FLOW_AUTO:SUBVIEW_REGISTRY`.