# @FLOW_BOOK 1: ENV_OS (FLOW-V1.1-OS | FLOW-SPEC/v1.1 | adapter=sony_a7iv_cad)

<!-- @FLOW_AUTO:ENV_HEADER -->
FLOW-V1.1-OS 1.1.0 | modes=23(21+2) | parts=2937/3473 | EXAM=12p/48e/1080t/48sv/28x | PLYA=24s | AUTO=6 | SEC=13L/49a
<!-- /@FLOW_AUTO:ENV_HEADER -->

> **AI Agents ONLY** | **2-Book Strict SSOT**: Book 1 = `AGENTS.md` (`<= 12,000` tok) + Book 2 = `README.md` (`<= 28,000` tok), combined `<= 40,000` tok, `EXTRA_MANUALS = 0`.
> **CLI Shorthand**: `flow <cmd>` = `npm run flow -- <cmd>` (or `node scripts/flow_os/flow.mjs <cmd>`).
> **1-Shot Cold Start (< 250ms)**: Read `AGENTS.md` + `README.md` + run **ONE** command: `npm run flow -- status --raw`. Zero exploratory file diving required.

### Deterministic Exit Codes (FLOW OS, `bg`, `sp`, EXAM V1.1)

| Code | Name | Meaning & Required Action |
|---:|---|---|
| `0` | `PASS` | All checks passed; receipts / `V1.1証明` valid when uncached. |
| `1` | `ERROR` | Runtime, syntax, or bad CLI invocation error. |
| `2` | `BLOCK` / `DRIFT` | EXAM FAIL, gate blocked, or `@FLOW_AUTO` doc drift -> run `flow doc sync`. |
| `3` | `WARN` / `ORPHAN` | EXAM WARN (blocks `V1.1証明`!) or orphan `bg` vault -> `flow exec bg recover --mode=three-way`. |
| `4` | `XFAIL` | Cross-solver conservation lock `X01..X28` tripped (physics mismatch / anti-cheat). |
| `5` | `NO_SOLVER` | Missing any of 48 external solvers / 6 C++17 harnesses -> `flow exec exam setup`. |
| `6` | `SEC_BLOCK` | `SEC-01..SEC-13` violation, permit breach, bypass flag, or rogue write -> `flow security recover`. |

---

## @IRON_LAWS (`I00`..`I11` — Unconditional, Zero-Exception Rules)

- **`I00` `NO_INFRA_DIVE` (BLACK-BOX INFRA & ZERO-WASTE `/plan`)**:
  - **PRE-VERIFIED BLACK-BOX INFRA — NEVER READ** during `/plan`, unit CAD coding, multi-exhibit planning, or EXAM FAIL debugging (read ONLY when explicitly asked to modify OS/EXAM/engine internals):
    - `scripts/flow_os/*`, `scripts/exam/*`, `scripts/buchigire_guard/*`, `scripts/spatial_engine/*`, `.github/workflows/*`, `src/core/*`
    - `.flowrc.json` *(live snapshot auto-synced in `@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT` below)*
    - `catalog/UNIT_HEALTH.tsv` *(live 21-unit health printed in 1 shot by `npm run flow -- status --raw`)*
    - `src/units/flow_poses.gen.ts`, `src/units/v1_1_certificates.gen.ts` *(auto-generated — never read or hand-edit)*
    - `src/units/camera_macro_shared.ts`, `src/units/camera_body.ts`, `src/units/integrated.ts` *(propagation contract verbatim in Book 2 `@COMPOSITE_PROPAGATION_CONTRACT`)*
  - **Forbidden Speculative `/plan` Loops**: NEVER run `flow doc tool <name>` loops, `flow auto list`, `flow swarm plan`, or 21-unit `sp audit` loops during `/plan`.
  - **EXAM Debugging**: Use ONLY `flow exec exam query <runId> --status=FAIL|WARN`, `flow inspect <partId> --defect --unit=<U> [--subview=<N>]`, and Book 2 (`@EXAM_CERT_AND_PASS_CONTRACT`, `@EXAM_IR_FLAGS_AND_MATERIAL_DB`, `@EXAM_DEBUG_PLAYBOOK`).
  - **Browser `V1.1証明` HUD**: Already cryptographically guaranteed by `flow cert status` + `EX22` (Chrome WebGL2 + OpenCV) + `src/core/v11_seal_verifier.ts`. Do NOT write manual Playwright HUD scripts unless directly editing UI HUD code.
- **`I01` `BOOT`**: Start with `flow status --raw` (<250ms), then `flow wake [--brief] [--unit=<U>]` or `flow auto bootstrap` (default role=`worker`). Exit 3 -> `flow exec bg recover --mode=three-way`.
- **`I02` `PERMIT` (`SEC-10`)**: Zero dirty edits on `main`. Always branch first (`git checkout -b feat/...` or `flow wake <slug>`), then issue permit:
  - Single unit: `flow permit issue --unit=<U>` (`worker`, TTL `1800s`).
  - Multi-unit / engine / UI / `main.ts` / `registry.ts` / `diagram_types.gen.ts` / `catalog/` / `docs/` / books: `flow permit issue --role=integrator --elevate-integrator --reason="<6+ chars>"`.
- **`I03` `SEAL`**: Checkpoint every 10–15m via `flow park --checkpoint`. Before waiting or ending turn, ALWAYS run `flow park --next="<step>" [--artifacts=<DIR>]` (off-VM vault seal + Chrome stop + lease refresh + `/tmp` spill purge).
- **`I04` `EXAM`**: All clash-free, seating, FEA, CFD, SPICE/EDA, EMC, optics, acoustics, control, boot, SI/ESD, tribology, formal, BOM, or visual claims MUST pass unskipped EXAM V1.1 (`flow ship --unit=<U> [--subview=<N>] --full-exam` or `flow auto certify`). `sp` is coordinate-assist ONLY, NOT certification. `CAD_PROXY` != physical validation; real artifacts use `--project=<exam.project.json>` under `REAL_ARTIFACT` (missing -> `MISSING_REAL_ARTIFACT`).
- **`I05` `SOLVER_48`**: Fresh VM shows `sv=0/48` -> run `flow exec exam setup` (cold 3–5m, warm `<5s`; 48/48 solvers + 6 C++17 harnesses). Zero skip/fallback; `--skip-chrome`/`--skip-exam`/`--only` blocked (`EXIT 6`).
- **`I06` `ANTI_CHEAT` (`SEC-08`)**: Never relax thresholds, omit engines (`<48`), delete tests (`T001..T1080`), delete core files/macros, accumulate Salami drift, shrink vol `>5.0%`, delete parts, or forge `TLX11-RECEIPT`/`V1.1証明`. Core edits MUST pass `flow exec exam selftest` (111/111), `flow security selftest` (49/49), `flow selftest`, and `flow doc audit --strict`.
- **`I07` `RECEIPT`**: Claim done ONLY with uncached `flow finish --policy=worker|integrator [--pr|--merge]` emitting **`FLOW-RECEIPT`** (`BG-RECEIPT` + `SEC-RECEIPT` + `TLX11-RECEIPT` + honest `CI_ATTESTED|LOCAL_UNATTESTED`).
- **`I08` `AUTO_FIRST`**: Prefer `flow status --raw`, `flow auto <dag>`, `flow verify --parallel`, `flow heal --unit=<U> [--subview=<N>] --apply [--bake]` (0-tok SciPy HiGHS LP + `<40ms` EX-DELTA), and `flow macro`. Tier-B (`>3.0mm`/shape/topology): `flow inspect <id> --defect --unit=<U> [--subview=<N>]` (`<=250 tok` capsule).
- **`I09` `HUMAN_LOCK`**: `flow human-report` is strictly **`HUMAN_REQUEST_ONLY`**. NEVER invoke autonomously or inside macros (`SEC-13` EXIT 6).
- **`I10` `ZERO_WASTE`**: Never full-read giant `src/data/*.json`, large `src/assemblies/*Parts.ts`, or `docs/`. Use `flow status --raw`, `flow auto research`, `flow inspect`, `src/units/<U>.pose.tsv`, `flow slice`, `flow doc section <1|2> <@TAG>`, or `flow doc tool <name>`.
- **`I11` `SSOT` & Root Hygiene**: Run `flow doc sync` on any metric/policy/subView/health edit (`flow doc audit --strict` fails `EXIT 2` on drift). Write captures/reports ONLY in `/tmp/flow_ws/...` or `<ARTIFACT_DIR>` (never repo root).

---

## @PLAN_FAST_PATH_PLAYBOOKS (3 Zero-Dive `/plan` Scenarios)

> **Cold-Start Guarantee**: Book 1 + Book 2 + ONE `npm run flow -- status --raw` gives 100% of paths, counts, rules, permits, and commands. Zero infra diving during `/plan`.

### Scenario A — Certify 1 Unit or All 21 Units to 100% EXAM V1.1 (`V1.1証明`)

1. **Read Baseline from `flow status --raw`**:
   - If `sv=0/48`: first step = `flow exec exam setup` (3–5m cold, `<5s` warm; `--verify-only` checks status).
   - Read defect counts from `U(c/g08/s/e)|...` (`c`=clash, `g`=EX02 `>0.08mm` unseated, `s`=SMT, `e`=explode).
   - **2-Stage DAG** (Book 2 `@UNIT_DEPENDENCY_DAG`):
     - **Stage 1 (19 independent, parallel-safe)**: `welcome, original, mishoe, battery, cfexpress, mic, drybox, mount, shutter, body, evf, lcd, lens, mainboard, bionz, bionz_v2, sensor, micro, micro_v2`.
     - **Stage 2 (2 composites — strictly AFTER Stage 1)**: `camera_body` (7 builders: `mount, body, evf, shutter, sensor[macroParts], mainboard, lcd`) and `integrated` (`lens` + those 7).
     - **Excluded (no EXAM)**: `sensor_fab`, `mirai_2028`.
2. **CRITICAL Stage-1 -> Stage-2 Propagation** (Book 2 `@COMPOSITE_PROPAGATION_CONTRACT`):
   - `flow heal --unit=<U> --apply` writes Layer G (`<U>.pose.tsv`), which **DOES NOT propagate** to `camera_body` / `integrated`!
   - For the 8 Stage-1 builders feeding Stage 2 (`lens, mount, body, evf, shutter, sensor, mainboard, lcd`), ALWAYS use `flow heal --unit=<U> --bake --apply` or edit `src/assemblies/<U>/*.ts` directly.
3. **Convergence Loop**:
   - Branch + Permit (`worker --unit=<U>` for 1 unit; `integrator` for multi-unit/Stage 2/`catalog/`/`docs/`).
   - Fix **EX01 clashes + EX02 `<=0.08mm` gaps FIRST** (`flow heal` -> Tier-B `flow inspect --defect`) — clears 200+ cascading FAILs.
   - Run full unskipped EXAM: `flow ship --unit=<U> --policy=integrator --full-exam`.
   - Debug FAIL/WARN via `flow exec exam query <runId> --status=FAIL|WARN` + Book 2 `@EXAM_DEBUG_PLAYBOOK` until `FAIL=0, WARN=0, ERR=0, SKIP=0` -> auto-engraves `verification/certificates/<U>.v1_1.cert.json` + `v1_1_certificates.gen.ts`.
4. **Finalize**: `flow status --refresh-health` -> `flow doc sync` -> `flow cert status` (proves HUD parity; no manual Playwright needed) -> `flow finish --policy=integrator --pr`.

### Scenario B — Add Exhibit `#0N` (`originalSubView=N`, e.g., `#02 Ranper Hotaru 1`) to `original`

1. **Permit**: Touches UI/schematics/`diagram_types.gen.ts`/`RAY_PRESETS` -> branch + `flow permit issue --role=integrator --elevate-integrator --reason="Add Original Exhibit #0N (originalSubView=N)"`.
2. **7-Point Wiring Checklist** (Book 2 `@NEW_PROJECT_AND_SUBVIEW_BLUEPRINT`):
   1. `src/data/original.json`: add parts with `"originalSubView": N`, unique `orig-e<N>-*` IDs, updated count.
   2. `src/assemblies/original/<exhibit>*Parts.ts` + `originalShared.ts`: Hero specs, `ResourceCache` PBR materials only.
   3. `src/units/original.ts`: merge new builders into `buildRaw`; `isPartInSubView` filters `(meta.originalSubView ?? 1) === (subView || 1)`.
   4. `src/engine/CadViewport.ts`: custom camera framing/clipping if bounding box differs (`activateAtomic`/`hydrateMetaOnly`/`setOriginalSubView` already handle `originalSubView`).
   5. `src/ui/ZeroTextControls.ts`: register exhibit button in `this.originalExhibitBtns.set(N, btn)` -> `syncOriginalSubView(N)` auto-switches `V1.1証明` HUD badge.
   6. `src/ui/OriginalBlueprintStudio.ts` + `originalHdSchematics.ts` + `schematicsRegistry.ts` + `blueprints/<slug>/`, then run **`npm run catalog -- --sync-registry`** (auto-syncs `registry.ts` `declaredPartCount` AND `src/assemblies/diagram_types.gen.ts`!).
   7. `scripts/spatial_engine/scene_extractor.mjs`: tag any new optical/RF cones in `RAY_PRESETS` with `subView: N` (RIIMOS E1 cones are isolated to `subView: 1`).
3. **Independent Verification**:
   - `flow exec sp inspect --unit=original --subview=N --ai` & `flow heal --unit=original --subview=N --apply --bake`.
   - `flow ship --unit=original --subview=N --policy=integrator --full-exam` -> runs EX22 with `--original-subview=N` and engraves **`verification/certificates/original_sv<N>.v1_1.cert.json`** without affecting `#01 RIIMOS E1` (`original.v1_1.cert.json`).
   - `flow status --refresh-health --unit=original` -> `flow doc sync` -> `flow finish --policy=integrator --pr`.

### Scenario C — Add Brand-New Standalone Mode (Separate from `original`)

1. Choose `originalSubView=N` vs Standalone using Book 2 `@NEW_PROJECT_AND_SUBVIEW_BLUEPRINT` Decision Matrix.
2. Issue `integrator` permit -> `flow auto fabricate --unit=<new_id>` (or add `src/data/<id>.json`, `src/assemblies/<id>/*Parts.ts`, `src/units/<id>.ts`).
3. Wire `src/units/registry.ts`, `src/assemblies/types.ts` (`ScaleMode`), `src/engine/CadViewport.ts`, `src/ui/ZeroTextControls.ts` (`ASSEMBLY_GROUPS`), `src/ui/schematicsRegistry.ts`.
4. Run `npm run catalog -- --sync-registry` -> `npm run validate` -> `npm run build` -> `flow ship --unit=<id> --policy=integrator --full-exam` -> `flow status --refresh-health` -> `flow doc sync` -> `flow finish --policy=integrator --pr`.

---

## @COMPLETE_CLI_REFERENCE (All `flow` Commands, `flow auto` DAGs & `flow exec` Tools)

### 1. FLOW OS Commands (`npm run flow -- <cmd>`)

| Command | Flags & Subcommands | Tok | Contract Notes |
|---|---|---:|---|
| `status` | `[--unit=U] [--subview=N] [--refresh-health] [--raw]` | 450 | `<250ms` 1-shot cold start: Git/Permit/OIDC/Sandbox/Books + VM + 21u health + `SUBVIEWS`. `--refresh-health` rebuilds `UNIT_HEALTH.tsv` (follow with `doc sync`). |
| `wake` | `[slug] [--unit=U] [--role=worker\|integrator] [--elevate-integrator --reason=R] [--brief] [--goal=G] [--next=N]` | 220 | Boots `bg`, optional branch, unit lease, Edit Permit, `SYMBOLS.tsv`, solver probe (`EXIT 3`=orphan, `EXIT 5`=no solver). |
| `permit` | `issue [--unit=U] [--ttl=1800] [--role=P] [--elevate-integrator --reason="<6+>"]`<br>`status \| verify [--no-contain] \| revoke [--agent=ID --reason=R] \| install-hooks \| selftest` | 150 | `SEC-10` Edit Permit Gate. Mandatory before edits (`main` blocked `EXIT 6`). Breach -> quarantine (`flow security recover`). |
| `auto` | `<bootstrap\|research\|dev\|certify\|fabricate\|factory\|list> [--unit=U] [--subview=N] [--target=T] [--workers=N] [--visual] [--heal=true\|false] [--no-cache] [--dry-run] [--concurrency=N] [--verbose]` | 550 | 6 built-in 14–30 step parallel DAG pipelines (table below). `bootstrap` & `certify` always uncached. |
| `inspect` | `<unit\|partId\|file#Sym\|query> [--defect] [--unit=U] [--subview=N] [--run=ID] [--slice] [--budget=N]` | 300 | Minimal-token reader. `--defect --unit=U [--subview=N]` emits `<=250 tok` Tier-B capsule (AABB, vol, XY voxel slice, nearest conflict, 15-line AST). |
| `heal` | `[--unit=U] [--subview=N] [--apply] [--bake] [--max-iter=25] [--verify] [--run=ID]` \| `selftest` | 400 | 0-LLM-tok SciPy HiGHS LP + `<40ms` EX-DELTA for Tier-A (clash/seat/SMT/TIM/cones/explode) -> `<U>.pose.tsv` + `flow_poses.gen.ts`; `--bake --apply` bakes into TS. `integrator` auto-syncs health + docs. |
| `verify` | `[--suite=build\|selftest\|all\|<csv>] [--parallel] [--cached\|--no-cache] [--concurrency=N]` | 300 | `build`=(catalog,dx_atlas,tsc,validate_parts); `selftest`=(bg,dx,sp,flow); `all`=all 8. Cache OFF on `finish`/`ship`/`V1.1証明`. |
| `cache` | `status \| clear` | 150 | Inspect or clear `.git/flow_os/` content-hash test cache. |
| `ship` | `--unit=<U> [--subview=N] [--policy=worker\|integrator] [--full-exam] [--visual] [--artifacts=DIR]` | 350 | **ALWAYS UNCACHED**: `catalog->atlas->tsc->validate->build->EXAM V1.1 (48e/1080t)->[pp]->health+doc sync->bg snap`. Records `TLX11-RECEIPT` (`U` or `U_sv<N>`). |
| `park` | `[--checkpoint] [--next="<text>"] [--artifacts=DIR]` | 150 | Stops Chrome `pp`, writes `dx checkpoint`, `bg snap`/`seal`, refreshes leases, purges `/tmp` spill logs. |
| `finish` | `[--policy=worker\|integrator] [--unit=U] [--subview=N] [--require-exam] [--full] [--pr] [--merge] [--title=T] [--body=B]` | 200 | **ALWAYS UNCACHED**: permit -> 13-layer security -> `doc audit --strict` -> `TLX11-RECEIPT` check -> `bg gate`/`land --pr` -> **`FLOW-RECEIPT`** (`BG+SEC+TLX11`) + lease release. |
| `cert` | `status \| verify [--unit=U] [--subview=N] \| selftest \| regen` | 300 | Lists all `V1.1証明` certs (incl. `original_sv2+`), verifies live 0.0001mm 4-tier scene & auto-revokes on drift, runs 6-case selftest, or regenerates `v1_1_certificates.gen.ts`. |
| `swarm` | `plan [--units=active\|all\|u1,u2] [--workers=N]` \| `status` \| `selftest` | 300 | LPT-balanced multi-agent unit sharding, leases/quarantine view, parallel isolation selftest. |
| `macro` | `register (--spec=F \| --name=ai-X --steps=JSON [--desc=D] [--mutates])` \| `run\|inspect\|remove <n> [--dry-run]` \| `list\|verify\|suggest\|selftest` | 400 | `SEC-13` signed AI macro registry (`.flow/macros/ai-*.macro.json`). Only `ai-*` macros deletable. |
| `security` | `audit [--full] [--unit=U]` \| `selftest` \| `sandbox-selftest` \| `recover [--agent=ID] [--allow-dirty]` \| `attest-status` \| `verify-oidc <f> [--bundle=F] [--repo=o/r] [--offline]` | 350 | 13-layer Security Fortress, 49-attack Red-Team Oracle, UserNS/NetNS/Docker sandbox proof, quarantine recovery, keyless OIDC/Sigstore verification. |
| `doc` | `audit [--strict]` \| `sync` \| `tool <name\|list>` \| `section <1\|2> <@TAG\|toc>` | 250 | Syncs `@FLOW_AUTO:*` blocks; `audit --strict` enforces 2 books, `<=12k/28k/40k` caps, required keys, 0 drift (`EXIT 2`). |
| `slice` | `<path> <start>-<end>` | raw | `SEC-05` confined line-range reader (repo + `/tmp/{flow_ws,flow_reports,dx_out,dx_logs,tlx_runs}`), auto-redacts secrets. |
| `exec` | `<exam\|bg\|pp\|sokutei\|sp\|dx> [args...]` | 400 | `SEC-04` passthrough with `FLOW-BUDGET`; hard-blocks bypass flags (`--only`, `--force`, `--allow-main`, `--ignore-orphans`, `--local-only`, `--skip-*`, `--no-exam`, `--hard`, `human-report`). |
| `selftest` | `flow selftest` | 350 | Portable OS proof: `SEC-12/13` (49/49) + `permit` + `sandbox` + `oidc` + `swarm` + `macro` + strict 2-book `doc audit`. |
| `human-report` | `[--out=PATH] [--artifacts=DIR]` | PATH | **`HUMAN_REQUEST_ONLY` (`I09`/`SEC-13`)**. Live project/LOC/part report. **NEVER invoke autonomously!** |

> **Global Flags**: `--raw`, `--budget=<N>`, `--agent=<ID>`, `--ws=<DIR>`. **Blocked Bypass Flags (`EXIT 6`)**: `--no-exam`, `--no-checks`, `--skip-build`, `--no-snap`, `--ignore-orphans`, `--allow-secrets-unsafe`, `--no-security`, `--skip-chrome`, `--skip-exam`.

### 2. Built-In `flow auto` Parallel DAGs (6)

| DAG | Steps | Mut | Par | Exact Wave Sequence |
|---|---:|---|---:|---|
| `bootstrap` | 16 | Y | 4 | **Uncached**: `git`+`bg.boot`+`exam.verify`(auto `exam.setup` if `sv<48`) -> `catalog->atlas->tsc+validate` -> 6 selftests (`security,swarm,bg,dx,sp,cert`) -> `doc audit --strict` -> `security audit --full`. |
| `research` | 14 | **N** | 6 | **RO**: `git`, `bg/swarm/cert status`, `doc audit`, `exam verify`, `flow inspect`, `dx brief/find`, `sp inspect/thermal-cog`, `security audit`. |
| `dev` | 18 | Y | 4 | **Diff-aware**: `bg boot/snap` -> `inspect`+`cert` -> opt `heal` -> `catalog/atlas/validate/build` & `pp` ONLY if `src/**` dirty -> `doc+security` -> `bg snap`+`park --checkpoint`. |
| `certify` | 24 | Y | 4 | **Uncached `V1.1証明`**: `exam.verify`+`bg snap` -> `inspect/sp` -> `heal` -> `catalog->atlas->tsc+validate->build` -> **EXAM V1.1** -> `cert` -> opt `pp` -> `doc+security` -> `bg snap` -> `finish`. |
| `fabricate` | 22 | Y | 4 | **New unit**: `bg snap` -> `scaffold.unit` -> `dx find`+`sp inspect` -> `heal` -> `catalog->atlas->tsc+validate->build` -> opt `pp`/`exam` -> `doc+security` -> `bg snap`+`park`. |
| `factory` | 30 | Y | 6 | **Swarm**: `swarm plan` -> 5u x (`dx brief`,`sp inspect`,`sp thermal`) -> `catalog->atlas->tsc+validate->build` -> `cert+doc+security+swarm` -> `bg snap`. |

### 3. Legacy Tools via `flow exec <tool>`

| Tool | Exact Flags & Usage | Guardrails |
|---|---|---|
| `exam` | `setup [--force-rebuild\|--skip-apt\|--verify-only]` \| `selftest` \| `list` \| `cert-status` \| `cert-verify --unit=U [--subview=N]`<br>`--unit=U [--subview=N] [--max-fails=40] [--verbose] [--resume=ID] [--no-cache]` \| `--all-units` \| `--project=F` \| `--playground=F`<br>`query <runId> [--status=FAIL\|WARN\|ERR] [--engine=EX02] [--test=T001] [--part=str]` | 12p/48e/1080t/48sv/28x physics gate. `--only`/`--skip-*` blocked. Queries `/tmp/tlx_runs/<id>/results.ndjson`. |
| `bg` | `boot\|start <slug>\|snap\|seal\|status\|recover --mode=three-way\|gate --policy=P\|sync\|land --policy=P [--merge-pr]\|hooks\|gc\|selftest [--ai]` | Off-VM git vault. `--force`/`--allow-main`/`--ignore-orphans`/`--local-only` blocked (`EXIT 6`). |
| `pp` | `--warm --out=/tmp/flow_ws/pp [--preset=audit\|welcome\|mobile\|playground\|tiers\|ortho] [--mode=ui\|cad\|diagram\|explanation\|full\|custom] [--unit=U] [--original-subview=N] [--mirai-subview=1..8] [--lens-section=1..3] [--fab-vol=0..5] [--quality=standard_lite\|standard\|high\|ultra] [--render=solid\|xray\|cad] [--explode=0..1] [--part=ID] [--ortho-pack] [--turntable=N] [--contact-sheet=3] [--diff=DIR] [--audit-metrics] [--ai] [--json]` \| `--daemon=status\|stop` \| `--list-units` \| `--list-parts=U` | Headless Chrome WebGL2 serving `docs/` (`npm run build` first). Stop via `flow park` or `--daemon=stop`. |
| `sp` | `<inspect\|map\|pockets\|sim\|audit\|ray\|thermal-cog\|diff\|bench\|selftest> [--unit=U] [--subview=N] [--quality=ultra] [--group=G] [--all-tiers] [--explode-steps=8] [--check-floating] [--res=0.5] [--sdf] [--fit=W,H,D] [--inside=ID] [--auto-fix] [--preset=P] [--save-snapshot=F\|--from-snapshot=F] [--no-cache] [--ai] [--json]` | 0.001mm coordinate-assist ONLY (not cert). SPB3 cache keyed by `unit+quality+svN+hash` in `/tmp/sp_cache`. |
| `dx` | `<atlas\|find <q>\|brief --unit=U\|read <sym\|--part=ID>\|slice\|diff\|part\|cad\|svg\|schematic\|preflight\|checkpoint\|resume\|audit\|selftest> [--ai] [--budget=N] [--top=8]` | AST atlas (`catalog/code/*.tsv`), semantic search, `part_mutator.mjs` (preserves `originalSubView`/`miraiSubView`/`lensSection`/`fabVolume`). |
| `sokutei` | `--target=build\|v2_unit\|webgl\|pp\|validate\|catalog\|mirai\|wlk220\|sim_app\|bg_bench [--all\|--quick\|--rigorous] [--units=U] [--runs=N] [--save-baseline=F] [--compare=F] [--assert-speedup=X] [--json]` | 10-domain performance benchmark harness. |

---

## @FLOWRC_AND_SEC10_PERMISSION_MATRIX (Zero `.flowrc.json` Lookup!)

<!-- @FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->
- **2-Book Token Budgets** (`.flowrc.json`): `AGENTS.md <= 12,000` tok | `README.md <= 28,000` tok | **Combined `<= 40,000` tok** (`EXTRA_MANUALS=0`, strict SSOT `@FLOW_AUTO` drift gate `EXIT 2`).
- **`policies.worker.protectedPaths`** (11 globs): `src/units/registry.ts`, `src/assemblies/types.ts`, `src/assemblies/diagram_types.gen.ts`, `src/core/**`, `src/engine/**`, `src/ui/**`, `src/main.ts`, `catalog/**`, `docs/**`, `scripts/exam/**`, `scripts/flow_os/**`.
- **Policy Gate Checks**: `worker`=[`npx tsc --noEmit`] | `integrator`=[`npm run catalog`, `npx tsc --noEmit`, `node scripts/validate_parts.mjs`, `npm run build`].
- **`SEC-08` Heal & Anti-Cheat Limits**: `maxShiftMm=3mm`, `maxChassisShiftMm=0.6mm`, `maxVolumeDeltaPct=5%`, `forbidPartDeletion=true`.
- **Parallel Leases & Root Hygiene**: `leaseTtlSec=1800s`, `wsBaseDir=/tmp/flow_ws`, `leaseNamespace=refs/bg-vault/leases` | `forbidRootGlobs`: `*.png`, `*.webp`, `*.jpg`, `*.jpeg`, `*.tmp`, `captures/**`, `tmp_*`, `debug_*`, `=`.
<!-- /@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->

### @SEC10_PERMISSION_MATRIX

| Role & Issue Command | Allowed Scope (Feature Branch ONLY; `main` Blocked) | Forbidden (`EXIT 6` + Quarantine) | `finish` Gate |
|---|---|---|---|
| **Scoped `worker`**<br>`flow permit issue --unit=<U>` | 4 paths for `<U>`: `src/units/<U>.ts` (`mi_shoe.ts`), `<U>.pose.tsv`, `src/data/<U>.json` (`mi_shoe.json`), `src/assemblies/<dir>/**` | Outside `<U>`, all 11 `protectedPaths`, `.git/hooks/**`, `.env*` | `tsc` + `validate_parts --unit=<U>` |
| **Unitless `worker`**<br>`flow permit issue` | Non-protected `src/**`, `scripts/exam/custom/ai_*.mjs`, `.flow/macros/ai-*.macro.json` | All 11 `protectedPaths` (`core/engine/ui/main.ts/registry.ts/types.ts/diagram_types.gen.ts/catalog/docs/exam/flow_os`), `.git/hooks/**`, `.env*` | `tsc` |
| **`integrator`**<br>`flow permit issue --role=integrator --elevate-integrator --reason="<6+>"` | Entire repo (`**`): multi-unit, Stage 2, `originalSubView`, `catalog/**`, `docs/**`, books, `scripts/**`, `.flowrc.json` | `.git/hooks/**`, `.env*`, deleting `core_immutable_manifest.json` files | `catalog -> tsc -> validate_parts -> build` |

- **Trust Boundary**: Local hooks = Class B tripwire; GitHub Branch Protection + `.github/workflows/flow-security.yml` (keyless OIDC+Sigstore) = Class C boundary. Quarantine recovery: clean rogue edits -> `flow security recover [--agent=ID]`.

---

## @SECURITY_FORTRESS (`SEC-01`..`SEC-13` | 49-Attack Oracle | `EXIT 6`)

- **`SEC-01` Secrets/Entropy**: Blocks PAT/AWS/PEM/JWT/`.env`/`/opt/antigravity/tokens` & entropy `>=4.65` (len `>=28`); neutralizes bypass comments; redacts stdout.
- **`SEC-02` `FLOW-RECEIPT` + OIDC**: Binds `treeSha+kernelSha+BG+SEC+TLX11`. CI signs via keyless OIDC+Fulcio+Rekor (0 static keys); local VM emits `LOCAL_UNATTESTED`.
- **`SEC-03` PI/Bidi/Spoof**: Blocks Unicode bidi trojans, prompt injection, and forged `TLX11-RECEIPT:`/`V11-CERT:` literals.
- **`SEC-04` Cmd & Sandbox**: `shell:false`, `env -i`, 2ms Linux `UserNS/NetNS` (`lo`-only, 0 egress, `NoNewPrivs=1`, `prlimit`) + Docker `:ro`, bypass-flag block.
- **`SEC-05` Realpath Guard**: `fs.realpathSync` confinement; blocks `../` traversal and symlink escapes.
- **`SEC-06` Supply Chain & Bins**: Lockfile SHA-512, `.git/config` `fsmonitor`/`sshCommand` block, 6 C++17 native binary SHA-256 verification.
- **`SEC-07` SAST**: Scans JS/TS/Py/sh edits for `eval`, `exec`, shell injection, dangerous sinks.
- **`SEC-08` Anti-Cheat & CoreLock**: Heal bounds (`<=3.0mm`, chassis `<=0.6mm`, vol `<=5.0%` vs Salami baseline, 0 delete). `core_immutable_manifest.json` locks 48e/`T001..T1080`/28x/48sv/6 DAGs/36 core files (only `ai_*.mjs` & `ai-*.macro.json` deletable).
- **`SEC-09` Audit Ledger**: Append-only SHA-256 chained `.git/flow_os/audit_ledger.ndjson`; detects truncation/tamper.
- **`SEC-10` Permit & Quarantine**: Role/unit scope + 11 `protectedPaths` (incl. `src/engine/**`, `src/main.ts`, `diagram_types.gen.ts`). Breach -> `EXIT 6` + quarantine.
- **`SEC-11` Hygiene**: Blocks `forbidRootGlobs`, files `>25 MB`, unresolved merge markers.
- **`SEC-12` 49-Attack Oracle**: `flow security selftest` runs `ATK01..ATK49` in `/tmp` sandbox (49/49 PASS; `ATK49` verifies unitless worker blocked on `src/engine/**`, `src/main.ts`, `diagram_types.gen.ts`).
- **`SEC-13` Macro/`I09`/Cert**: Validates macros, blocks variable flag injection, blocks autonomous `human-report`, prevents forged `V1.1証明`.

---

## @PARALLEL_SWARM_AND_LIFECYCLE_CHEATSHEET

```bash
# 1. Cold-Start (<250ms)                       # 2. Branch & Permit (NEVER edit on main!)
npm run flow -- status --raw                   git checkout -b feat/<slug>
                                               npm run flow -- permit issue --unit=<U> # or --role=integrator --elevate-integrator --reason="<6+>"
# 3. Fresh VM only (sv=0/48)                   # 4. Iterate: 0-tok heal -> Tier-B defect -> build verify
npm run flow -- exec exam setup                npm run flow -- heal --unit=<U> [--subview=N] --apply [--bake]
                                               npm run flow -- inspect <id> --defect --unit=<U> [--subview=N]
                                               npm run flow -- verify --parallel --suite=build
# 5. Full Uncached EXAM Certification          # 6. Sync Health & SSOT Docs
npm run flow -- ship --unit=<U> [--subview=N] --policy=integrator --full-exam
npm run flow -- status --refresh-health [--unit=<U>] && npm run flow -- doc sync && npm run flow -- doc audit --strict
# 7. Pause/Turn-End                            # 8. Final Uncached Gate, FLOW-RECEIPT & PR
npm run flow -- park --next="<summary>"        npm run flow -- finish --policy=integrator --pr
```

- **Parallel Workers (`FLOW_AGENT_ID`)**: Unique `FLOW_AGENT_ID=w1` -> isolated `/tmp/flow_ws/<ID>/` + exclusive `refs/bg-vault/leases` + scoped `worker --unit=<U>`. Only ONE `integrator` converges `catalog/**`, `docs/**`, `registry.ts`, `diagram_types.gen.ts`, and `AGENTS.md`/`README.md`.
- **Exempt Content Asset Dirs** (not counted as manuals): `reports/fh_mirai_2028/*.md`, `blueprints/riimos_e1/`, `docs/`, `android/`.
