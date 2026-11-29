# @FLOW_BOOK 1: ENV_OS (FLOW OS 1.1 | FLOW-SPEC/v1.1 | adapter=sony_a7iv_cad)

<!-- @FLOW_AUTO:ENV_HEADER -->
FLOW-OS-1.1 (1.1.0) | modes=23(21+2) | parts=2937/3473 | EXAM=12p/48e/1080t/48sv/28x | PLYA=24s | AUTO=6 | FORGE=5p | SEC=13L/50a
<!-- /@FLOW_AUTO:ENV_HEADER -->

> **AI Agents ONLY** | **2-Book Strict SSOT**: Book 1 = `AGENTS.md` (`<= 16,000` tok ceiling) + Book 2 = `README.md` (`<= 39,000` tok ceiling), combined ceiling `<= 55,000` tok (`EXTRA_MANUALS = 0`; keep prose lean — never pad to fill ceiling!).
> **CLI Shorthand**: `flow <cmd>` = `npm run flow -- <cmd>` (or `node scripts/flow_os/flow.mjs <cmd>`).
> **1-Shot Cold Start (< 250ms)**: Read `AGENTS.md` + `README.md` + run **ONE** command: `npm run flow -- status --raw` (or `npm run flow -- help next` `<150ms`). Zero exploratory file diving required.

### Deterministic Exit Codes (FLOW OS 1.1, `bg`, `sp`, EXAM V1.1)

| Code | Name | Meaning & Required Action |
|---:|---|---|
| `0` | `PASS` | All checks passed; receipts / `V1.1証明` valid when uncached. |
| `1` | `ERROR` | Runtime, syntax, or bad CLI invocation -> `flow help error EXIT1`. |
| `2` | `BLOCK` / `DRIFT` | EXAM FAIL, gate blocked, or `@FLOW_AUTO` drift -> `flow doc sync` or `flow diagnose --latest`. |
| `3` | `WARN` / `ORPHAN` | EXAM WARN (blocks `V1.1証明`!) or orphan `bg` vault -> `flow diagnose --latest` or `flow exec bg recover --mode=three-way`. |
| `4` | `XFAIL` | Cross-solver conservation lock `X01..X28` tripped -> `flow diagnose --latest --tier=B`. |
| `5` | `NO_SOLVER` | Missing external solvers (`sv<48/48`) -> `flow exec exam setup`. |
| `6` | `SEC_BLOCK` | `SEC-01..SEC-13` violation, permit breach, bypass flag, or quarantine -> `flow security recover` & `flow help permit --from-diff`. |

---

## @IRON_LAWS (`I00`..`I11` — Unconditional, Zero-Exception Rules)

- **`I00` `NO_INFRA_DIVE` (BLACK-BOX INFRA & ZERO-WASTE `/plan`)**:
  - **PRE-VERIFIED BLACK-BOX INFRA — NEVER READ** during `/plan`, unit CAD coding, multi-exhibit planning, or EXAM FAIL debugging (read ONLY when explicitly asked to modify OS/EXAM/engine internals):
    - `scripts/flow_os/*`, `scripts/exam/*`, `scripts/buchigire_guard/*`, `scripts/spatial_engine/*`, `.github/workflows/*`, `src/core/*`
    - `.flowrc.json` *(auto-synced in `@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT` below)*
    - `catalog/UNIT_HEALTH.tsv` *(live 21-unit health in `flow status --raw` & `flow help priority`)*
    - `src/units/flow_poses.gen.ts`, `src/units/v1_1_certificates.gen.ts` *(auto-generated — never read or hand-edit)*
    - `src/units/camera_macro_shared.ts`, `src/units/camera_body.ts`, `src/units/integrated.ts` *(propagation contract verbatim in Book 2 `@COMPOSITE_PROPAGATION_CONTRACT`)*
  - **Zero-Search EXAM Debugging**: On any EXAM FAIL/WARN, `exam` automatically compiles `/tmp/tlx_runs/<runId>/prescription.json` and emits **`TLX1_RX`** code-direct fix cards (exact `file:line`, builder function, active TS snippet, `pose.tsv`, JSON, Stage-1 upstream source, and physics mechanism). Query anytime via **`npm run flow -- diagnose [<runId>|--latest] [--unit=U]`** — zero manual `rg`/`view_file` hunting!
  - **Zero-Boilerplate New Phases**: Never inspect 8+ files to add an exhibit/volume/stage/mode — use **`npm run flow -- forge inspect --phase=<P>`** and **`npm run flow -- forge create ...`** so the OS scaffolds & wires 100% of the 3D CAD space and hands back exact `@FLOW_SLOT` edit coordinates!
  - **State-Aware Advisory**: When unsure about next steps, error codes, minimum permits, or certification priority, call **`npm run flow -- help [next|error|permit|intent|priority]`** (`<150ms`, `<=280 tok`).
  - **Browser `V1.1証明` HUD**: Cryptographically guaranteed by `flow cert status` + `EX22` + `v11_seal_verifier.ts`. Never write manual Playwright HUD scripts unless directly editing UI HUD code.
- **`I01` `BOOT`**: Start with `flow status --raw` (<250ms) or `flow help next` (<150ms), then `flow wake [--brief] [--unit=<U>]` or `flow auto bootstrap`. Exit 3 -> `flow exec bg recover --mode=three-way`.
- **`I02` `PERMIT` (`SEC-10`)**: Zero dirty edits on `main`. Always branch first (`git checkout -b feat/...`), check exact minimum permit via `flow help permit <csv|--from-diff>`, then issue permit:
  - Single unit: `flow permit issue --unit=<U>` (`worker`, TTL `1800s`).
  - Multi-unit / engine / UI / `main.ts` / `registry.ts` / `diagram_types.gen.ts` / `flow forge create` / `catalog/` / `docs/` / books: `flow permit issue --role=integrator --elevate-integrator --reason="<6+ chars>"`.
- **`I03` `SEAL`**: Checkpoint every 10–15m via `flow park --checkpoint`. Before waiting or ending turn, ALWAYS run `flow park --next="<step>" [--artifacts=<DIR>]`.
- **`I04` `EXAM`**: All clash-free, seating, FEA, CFD, SPICE/EDA, EMC, optics, acoustics, control, boot, SI/ESD, tribology, formal, BOM, or visual claims MUST pass unskipped EXAM V1.1 (`flow ship --unit=<U> [--subview=<N>] --full-exam` or `flow auto certify`). `sp` is coordinate-assist ONLY. `CAD_PROXY` != physical validation; real artifacts use `--project=<exam.project.json>` under `REAL_ARTIFACT`.
- **`I05` `SOLVER_48`**: Fresh VM shows `sv=0/48` -> run `flow exec exam setup` (cold 3–5m, warm `<5s`; 48/48 solvers + 6 C++17 harnesses). Zero skip/fallback (`--skip-*`/`--only` blocked `EXIT 6`).
- **`I06` `ANTI_CHEAT` (`SEC-08`)**: Never relax thresholds, omit engines (`<48`), delete tests (`T001..T1080`), delete core files/macros, accumulate Salami drift, shrink vol `>5.0%`, delete parts, or forge `TLX11-RECEIPT`/`V1.1証明`. Core edits MUST pass `flow exec exam selftest` (111/111), `flow security selftest` (50/50), `flow selftest`, and `flow doc audit --strict`.
- **`I07` `RECEIPT`**: Claim done ONLY with uncached `flow finish --policy=worker|integrator [--pr|--merge]` emitting **`FLOW-RECEIPT`** (`BG-RECEIPT` + `SEC-RECEIPT` + `TLX11-RECEIPT` + honest `CI_ATTESTED|LOCAL_UNATTESTED`).
- **`I08` `AUTO_FIRST`**: Always prefer FLOW OS 1.1 zero-waste automation: `flow help`, `flow diagnose`, `flow forge`, `flow heal --apply [--bake]` (0-tok LP + EX-DELTA), `flow auto <dag>`, `flow macro`, `flow swarm`, `flow verify --parallel`, and `flow doc sync` (14 live SSOT blocks).
- **`I09` `HUMAN_LOCK`**: `flow human-report` is strictly **`HUMAN_REQUEST_ONLY`**. NEVER invoke autonomously or inside macros (`SEC-13` EXIT 6).
- **`I10` `ZERO_WASTE`**: Never full-read giant `src/data/*.json`, large `src/assemblies/*Parts.ts`, or `docs/`. Use `flow status --raw`, `flow help`, `flow diagnose`, `flow forge inspect`, `flow inspect`, `flow slice`, `flow doc section <1|2> <@TAG>`, or `flow doc tool <name>`.
- **`I11` `SSOT` & Root Hygiene**: Run `flow doc sync` after metric/policy/manifest/subView/health changes (`flow doc audit --strict` fails `EXIT 2` on drift across any of the 14 `@FLOW_AUTO:*` blocks). Write captures/scratch ONLY in `/tmp/flow_ws/...` or `<ARTIFACT_DIR>` (never repo root).

---

## @PLAN_FAST_PATH_PLAYBOOKS (FLOW OS 1.1 Zero-Exploration Scenarios)

### Scenario A — Certify 1 Unit or All 21 Units to 100% EXAM V1.1 (`V1.1証明`)

1. **Cold-Start & ROI Priority**: Run `flow status --raw` (if `sv=0/48` -> `flow exec exam setup`) and `flow help priority --top=5` (respects Stage-1 [19u] -> Stage-2 [`camera_body`, `integrated`] DAG; excludes `sensor_fab`, `mirai_2028`).
2. **Stage-1 -> Stage-2 Propagation** *(Book 2 `@COMPOSITE_PROPAGATION_CONTRACT`)*: For the 8 Stage-2 feeders (`lens, mount, body, evf, shutter, sensor, mainboard, lcd`), ALWAYS use **`flow heal --unit=<U> --bake --apply`** or edit Layer M TS (`.pose.tsv` does NOT propagate to Stage 2!).
3. **Zero-Search EXAM Convergence Loop**:
   - Fix Tier-A clashes + EX02 `<=0.08mm` gaps first (`flow heal --unit=<U> --apply [--bake]`).
   - Run full unskipped EXAM: `flow ship --unit=<U> [--subview=<N>] --policy=integrator --full-exam`.
   - On FAIL/WARN, read the auto-emitted **`TLX1_RX`** prescription block directly (or run **`flow diagnose <runId>`**): execute `RX_STEP1` first, then apply ONLY the exact Tier-B `RX_CODE`/`RX_SNIP`/`RX_FIX` edits until `FAIL=0, WARN=0, ERR=0, SKIP=0` -> auto-engraves `V1.1証明`!
4. **Finalize**: `flow status --refresh-health` -> `flow doc sync` -> `flow cert status` -> `flow finish --policy=integrator --pr`.

### Scenario B — Add Content to `original`, `mirai_2028`, `sensor_fab`, `standalone`, or `existing` (`FLOW FORGE`)

1. **Live Phase Introspection (<150ms, RO)**:
   ```bash
   npm run flow -- forge inspect --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--unit=<U>]
   ```
   Prints live exhibits/volumes/modes, next free `subView`/`vol`/prefix, exact files to wire, and exact permit + create commands.
2. **Branch + Minimum Permit**: `git checkout -b feat/<slug>` -> issue `integrator` permit (or `worker --unit=<U>` for `--phase=existing`).
3. **Deterministic 0-Tok 3D CAD Space Creation**:
   ```bash
   npm run flow -- forge create --phase=<P> --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--parts-spec="base,core,cap"]
   ```
   Automatically creates a seated 0-clash/0-float V2/V3 3D CAD space, wires declarative manifests (`original_exhibits.ts` / `mirai_volumes.ts` / `sensor_fab_volumes.ts` / `registry.ts` / `types.ts` / `ZeroTextControls.ts` / `schematicsRegistry.ts` / JSON), runs `catalog --sync-registry -> tsc -> validate_parts -> doc sync` (atomic rollback on any error), and outputs exact **`FORGE_SLOT`** targets!
4. **AI Focuses 100% on Creative Content**: Edit ONLY the returned `FORGE_SLOT` locations (3D geometry, parts metadata, bespoke SVG schematics, technical explanations), then certify (`flow ship --unit=<U> [--subview=<N>] --policy=integrator --full-exam`) and `flow finish --policy=integrator --pr`.

---

## @COMPLETE_CLI_REFERENCE (Auto-Synced SSOT from `tool_specs.mjs` & `builtin_pipelines.mjs`)

### 1. FLOW OS 1.1 Super-Commands (`npm run flow -- <cmd>`)

<!-- @FLOW_AUTO:CLI_COMMANDS -->
| Command | Flags & Subcommands | Tok | Contract Notes |
|---|---|---:|---|
| `help` | `[next\|error <C>\|permit <csv\|--from-diff>\|intent "<q>"\|priority\|cli\|selftest]` | 280 | <150ms live state-aware decision router (next step, error/EX/X decoder, zero-quarantine permit pre-calc, JA/EN intent, Stage-1 ROI priority). |
| `diagnose` | `[<runId>\|--latest] [--unit=U] [--subview=N] [--tier=A\|B\|all] [--engine=EX..] [--part=P] [--top=10] \| selftest` | 900 | Zero-search EXAM root-cause & code-direct prescription (`TLX1_RX`): cascade collapse, Tier-A heal vs Tier-B exact `file:line`, active TS snippet, pose/JSON/Stage-1 trace. |
| `forge` | `<inspect\|create\|selftest> --phase=<original\|mirai_2028\|sensor_fab\|standalone\|existing> [--slug=S --title=T --title-ja=J --parts-spec=P --dry-run]` | 350 | Live phase introspection + 0-tok deterministic 3D CAD space & UI/JSON/schematic scaffolder with auto `tsc+validate+doc sync`, atomic rollback, and `@FLOW_SLOT` handoff. |
| `status` | `[--unit=U] [--subview=N] [--refresh-health] [--raw]` | 450 | <250ms 1-shot cold start: Git/Permit/OIDC/Sandbox/Books + VM + 21u health + `SUBVIEWS`. `--refresh-health` rebuilds `UNIT_HEALTH.tsv`. |
| `wake` | `[slug] [--unit=U] [--role=worker\|integrator] [--elevate-integrator --reason=R] [--brief] [--goal=G]` | 220 | Boots `bg`, optional branch, unit lease, Edit Permit, `SYMBOLS.tsv`, solver probe (`EXIT 3`=orphan, `EXIT 5`=no solver). |
| `permit` | `issue [--unit=U] [--ttl=1800] [--role=P] [--elevate-integrator --reason="<6+>"] \| status \| verify \| revoke \| install-hooks \| selftest` | 150 | `SEC-10` Edit Permit Gate. Mandatory before edits (`main` blocked `EXIT 6`). Breach -> quarantine (`flow security recover`). |
| `auto` | `<bootstrap\|research\|dev\|certify\|fabricate\|factory\|list> [--unit=U] [--subview=N] [--target=T] [--workers=N] [--visual] [--no-cache] [--dry-run]` | 550 | 6 built-in 14–30 step parallel DAG mega-pipelines. `bootstrap` & `certify` always uncached. |
| `inspect` | `<unit\|partId\|file#Sym\|query> [--defect] [--unit=U] [--subview=N] [--run=ID] [--slice] [--budget=N]` | 300 | Minimal-token reader. `--defect --unit=U [--subview=N]` emits `<=250 tok` Tier-B capsule (AABB, vol, XY slice, AST). |
| `heal` | `[--unit=U] [--subview=N] [--apply] [--bake] [--max-iter=25] [--verify] [--run=ID] \| selftest` | 400 | 0-LLM-tok SciPy HiGHS LP + `<40ms` EX-DELTA for Tier-A defects -> `<U>.pose.tsv`; `--bake --apply` bakes into TS (required for Stage-2). |
| `verify` | `[--suite=build\|selftest\|all\|<csv>] [--parallel] [--cached\|--no-cache] [--concurrency=N]` | 300 | `build`=(catalog,dx_atlas,tsc,validate_parts); `selftest`=(bg,dx,sp,flow); `all`=all 8. Cache OFF on `finish`/`ship`/`V1.1証明`. |
| `cache` | `status \| clear` | 150 | Inspect or clear `.git/flow_os/` content-hash test cache. |
| `ship` | `--unit=<U> [--subview=N] [--policy=worker\|integrator] [--full-exam] [--visual] [--artifacts=DIR]` | 350 | **ALWAYS UNCACHED**: `catalog->atlas->tsc->validate->build->EXAM V1.1 (48e/1080t)->[pp]->health+doc sync->bg snap`. Records `TLX11-RECEIPT`. |
| `park` | `[--checkpoint] [--next="<text>"] [--artifacts=DIR]` | 150 | Stops Chrome `pp`, writes `dx checkpoint`, `bg snap`/`seal`, refreshes leases, purges `/tmp` spill logs. |
| `finish` | `[--policy=worker\|integrator] [--unit=U] [--subview=N] [--require-exam] [--pr] [--merge] [--title=T] [--body=B]` | 200 | **ALWAYS UNCACHED**: permit -> 13-layer security -> `doc audit --strict` -> `TLX11-RECEIPT` -> `bg gate`/`land --pr` -> **`FLOW-RECEIPT`**. |
| `cert` | `status \| verify [--unit=U] [--subview=N] \| selftest \| regen` | 300 | Lists all `V1.1証明` certs (incl. `original_sv2+`), verifies 0.0001mm 4-tier scene & auto-revokes on drift, runs 6-case selftest, or regens TS. |
| `swarm` | `plan [--units=active\|all\|u1,u2] [--workers=N] \| status \| selftest` | 300 | LPT-balanced multi-agent unit sharding, leases/quarantine view, parallel isolation selftest. |
| `macro` | `register (--spec=F \| --name=ai-X --steps=JSON) \| run\|inspect\|remove <n> [--dry-run] \| list\|verify\|suggest\|selftest` | 400 | `SEC-13` signed AI macro registry (`.flow/macros/ai-*.macro.json`). Only `ai-*` macros deletable. |
| `security` | `audit [--full] [--policy=P] [--unit=U] \| selftest \| sandbox-selftest \| recover [--allow-dirty] \| attest-status \| verify-oidc <f>` | 350 | 13-layer Security Fortress, 50-attack Red-Team Oracle, UserNS/NetNS/Docker sandbox proof, quarantine recovery, keyless OIDC/Sigstore. |
| `doc` | `audit [--strict] \| sync \| tool <name\|list> \| section <1\|2> <@TAG\|toc>` | 250 | Syncs all 14 `@FLOW_AUTO:*` live SSOT blocks; `audit --strict` enforces 2 books, `<=16k/39k/55k` ceilings, 0 drift (`EXIT 2`). |
| `slice` | `<path> <start>-<end>` | raw | `SEC-05` confined line-range reader (repo + `/tmp/{flow_ws,flow_reports,dx_out,dx_logs,tlx_runs}`), auto-redacts secrets. |
| `exec` | `<exam\|bg\|pp\|sokutei\|sp\|dx> [args...]` | 400 | `SEC-04` passthrough with `FLOW-BUDGET`; hard-blocks bypass flags (`--only`, `--force`, `--allow-main`, `--skip-*`, `human-report`). |
| `selftest` | `flow selftest` | selftest | Complete FLOW OS 1.1 self-proof: `SEC-12/13` (50/50) + `permit` + `sandbox` + `oidc` + `swarm` + `macro` + `help` + `diagnose` + `forge` + 14-block 2-book audit. |
| `human-report` | `[--out=PATH] [--artifacts=DIR]` | PATH | **`HUMAN_REQUEST_ONLY` (`I09`/`SEC-13`)**. Live project/LOC/part report. **NEVER invoke autonomously!** |
<!-- /@FLOW_AUTO:CLI_COMMANDS -->

> **Global Flags**: `--raw`, `--budget=<N>`, `--agent=<ID>`, `--ws=<DIR>`. **Blocked Bypass Flags (`EXIT 6`)**: `--no-exam`, `--no-checks`, `--skip-build`, `--no-snap`, `--ignore-orphans`, `--allow-secrets-unsafe`, `--no-security`, `--skip-chrome`, `--skip-exam`.

### 2. Built-In `flow auto` Parallel DAGs

<!-- @FLOW_AUTO:AUTO_PIPELINES -->
| DAG | Steps | Mut | Par | Purpose (Live SSOT `builtin_pipelines.mjs`) |
|---|---:|---|---:|---|
| `bootstrap` | 16 | Y | 4 | 16-step full VM/repo environment bootstrap, 48-solver verification, catalog/atlas, and complete uncached selftest proof |
| `research` | 14 | **N** | 6 | 14-step massively parallel read-only dossier (git, AST, unit brief, semantic search, SP geometry, thermal CoG, V1.1 cert, security) |
| `dev` | 18 | Y | 4 | 18-step diff-aware guarded dev cycle: boot -> snap -> inspect -> heal -> cached parallel build/validate -> conditional visual (src/** only) -> SEC-13 -> park |
| `certify` | 24 | Y | 4 | 24-step full THE LAST EXAM V1.1 certification campaign (48 solvers + 0-tok heal + full build + 48 engines/1,080 tests + V1.1証明 engraving + FLOW-RECEIPT) |
| `fabricate` | 22 | Y | 4 | 22-step new unit/feature end-to-end fabrication: scaffold Layer G -> validate -> heal -> catalog/atlas/tsc/build -> pp ortho -> EXAM V1.1 -> SEC-13 -> snap |
| `factory` | 30 | Y | 6 | 30-step parallel swarm factory orchestrator across multiple units: LPT sharding, batch spatial/thermal/brief audits, unified build, SEC-13, and snap |
<!-- /@FLOW_AUTO:AUTO_PIPELINES -->

### 3. Legacy Tools via `flow exec <tool>`

| Tool | Exact Flags & Usage | Guardrails |
|---|---|---|
| `exam` | `setup [--force-rebuild\|--skip-apt\|--verify-only]` \| `selftest` \| `list` \| `cert-status` \| `cert-verify --unit=U [--subview=N]`<br>`--unit=U [--subview=N] [--max-fails=40] [--verbose] [--resume=ID] [--no-cache]` \| `--all-units` \| `--project=F` \| `--playground=F`<br>`query <runId> [--status=FAIL\|WARN\|ERR] [--engine=EX02] [--test=T001] [--part=str]` | 12p/48e/1080t/48sv/28x physics gate. Auto-emits `TLX1_RX` + `prescription.json` on FAIL/WARN (`flow diagnose`). `--only`/`--skip-*` blocked. |
| `bg` | `boot\|start <slug>\|snap\|seal\|status\|recover --mode=three-way\|gate --policy=P\|sync\|land --policy=P [--merge-pr]\|hooks\|gc\|selftest [--ai]` | Off-VM git vault. `--force`/`--allow-main`/`--ignore-orphans`/`--local-only` blocked (`EXIT 6`). |
| `pp` | `--warm --out=/tmp/flow_ws/pp [--preset=audit\|welcome\|mobile\|playground\|tiers\|ortho] [--mode=ui\|cad\|diagram\|explanation\|full\|custom] [--unit=U] [--original-subview=N] [--mirai-subview=1..N] [--lens-section=1..3] [--fab-vol=0..N] [--quality=standard_lite\|standard\|high\|ultra] [--render=solid\|xray\|cad] [--explode=0..1] [--part=ID] [--ortho-pack] [--turntable=N] [--contact-sheet=3] [--diff=DIR] [--audit-metrics] [--ai] [--json]` \| `--daemon=status\|stop` \| `--list-units` \| `--list-parts=U` | Headless Chrome WebGL2 serving `docs/` (`npm run build` first). Stop via `flow park` or `--daemon=stop`. |
| `sp` | `<inspect\|map\|pockets\|sim\|audit\|ray\|thermal-cog\|diff\|bench\|selftest> [--unit=U] [--subview=N] [--quality=ultra] [--group=G] [--all-tiers] [--explode-steps=8] [--check-floating] [--res=0.5] [--sdf] [--fit=W,H,D] [--inside=ID] [--auto-fix] [--preset=P] [--save-snapshot=F\|--from-snapshot=F] [--no-cache] [--ai] [--json]` | 0.001mm coordinate-assist ONLY (not cert). SPB3 cache keyed by `unit+quality+svN+hash`. |
| `dx` | `<atlas\|find <q>\|brief --unit=U\|read <sym\|--part=ID>\|slice\|diff\|part\|cad\|svg\|schematic\|preflight\|checkpoint\|resume\|audit\|selftest> [--ai] [--budget=N] [--top=8]` | AST atlas (`catalog/code/*.tsv`), semantic search, `part_mutator.mjs` (preserves `originalSubView`/`miraiSubView`/`lensSection`/`fabVolume`). |
| `sokutei` | `--target=build\|v2_unit\|webgl\|pp\|validate\|catalog\|mirai\|wlk220\|sim_app\|bg_bench [--all\|--quick\|--rigorous] [--units=U] [--runs=N] [--save-baseline=F] [--compare=F] [--assert-speedup=X] [--json]` | 10-domain performance benchmark harness. |

---

## @FLOWRC_AND_SEC10_PERMISSION_MATRIX (Zero `.flowrc.json` Lookup!)

<!-- @FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->
- **2-Book Relaxed Ceilings** (`.flowrc.json`): `AGENTS.md <= 16,000` tok | `README.md <= 39,000` tok | **Combined `<= 55,000` tok** (`EXTRA_MANUALS=0`, strict SSOT `@FLOW_AUTO` drift gate `EXIT 2`; keep lean, never pad!).
- **`policies.worker.protectedPaths`** (11 globs): `src/units/registry.ts`, `src/assemblies/types.ts`, `src/assemblies/diagram_types.gen.ts`, `src/core/**`, `src/engine/**`, `src/ui/**`, `src/main.ts`, `catalog/**`, `docs/**`, `scripts/exam/**`, `scripts/flow_os/**`.
- **Policy Gate Checks**: `worker`=[`npx tsc --noEmit`] | `integrator`=[`npm run catalog`, `npx tsc --noEmit`, `node scripts/validate_parts.mjs`, `npm run build`].
- **`SEC-08` Heal & Anti-Cheat Limits**: `maxShiftMm=3mm`, `maxChassisShiftMm=0.6mm`, `maxVolumeDeltaPct=5%`, `forbidPartDeletion=true`.
- **Parallel Leases & Root Hygiene**: `leaseTtlSec=1800s`, `wsBaseDir=/tmp/flow_ws`, `leaseNamespace=refs/bg-vault/leases` | `forbidRootGlobs`: `*.png`, `*.webp`, `*.jpg`, `*.jpeg`, `*.tmp`, `captures/**`, `tmp_*`, `debug_*`, `=`.
<!-- /@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->

### @SEC10_PERMISSION_MATRIX *(Pre-check any paths via `npm run flow -- help permit <csv|--from-diff>`!)*

| Role & Issue Command | Allowed Scope (Feature Branch ONLY; `main` Blocked) | Forbidden (`EXIT 6` + Quarantine) | `finish` Gate |
|---|---|---|---|
| **Scoped `worker`**<br>`flow permit issue --unit=<U>` | 4 paths for `<U>`: `src/units/<U>.ts` (`mi_shoe.ts`), `<U>.pose.tsv`, `src/data/<U>.json` (`mi_shoe.json`), `src/assemblies/<dir>/**` | Outside `<U>`, all 11 `protectedPaths`, `.git/hooks/**`, `.env*` | `tsc` + `validate_parts --unit=<U>` |
| **Unitless `worker`**<br>`flow permit issue` | Non-protected `src/**`, `scripts/exam/custom/ai_*.mjs`, `.flow/macros/ai-*.macro.json` | All 11 `protectedPaths` (`core/engine/ui/main.ts/registry.ts/types.ts/diagram_types.gen.ts/catalog/docs/exam/flow_os`), `.git/hooks/**`, `.env*` | `tsc` |
| **`integrator`**<br>`flow permit issue --role=integrator --elevate-integrator --reason="<6+>"` | Entire repo (`**`): multi-unit, Stage 2, `flow forge create`, `originalSubView`, `catalog/**`, `docs/**`, books, `scripts/**`, `.flowrc.json` | `.git/hooks/**`, `.env*`, deleting `core_immutable_manifest.json` files | `catalog -> tsc -> validate_parts -> build` |

- **Trust Boundary**: Local hooks = Class B tripwire; GitHub Branch Protection + `.github/workflows/flow-security.yml` (keyless OIDC+Sigstore) = Class C boundary. Quarantine recovery: clean rogue edits -> `flow security recover [--allow-dirty]`.

---

## @SECURITY_FORTRESS (`SEC-01`..`SEC-13` | 50-Attack Oracle | `EXIT 6`)

- **`SEC-01` Secrets/Entropy**: Blocks PAT/AWS/PEM/JWT/`.env`/`/opt/antigravity/tokens` & entropy `>=4.65` (len `>=28`); neutralizes bypass comments; redacts stdout.
- **`SEC-02` `FLOW-RECEIPT` + OIDC**: Binds `treeSha+kernelSha+BG+SEC+TLX11`. CI signs via keyless OIDC+Fulcio+Rekor (0 static keys); local VM emits `LOCAL_UNATTESTED`.
- **`SEC-03` PI/Bidi/Spoof**: Blocks Unicode bidi trojans, prompt injection, and forged `TLX11-RECEIPT:`/`V11-CERT:` literals.
- **`SEC-04` Cmd & Sandbox**: `shell:false`, `env -i`, 2ms Linux `UserNS/NetNS` (`lo`-only, 0 egress, `NoNewPrivs=1`, `prlimit`) + Docker `:ro`, bypass-flag block.
- **`SEC-05` Realpath & Slug Guard**: `fs.realpathSync` confinement; blocks `../` traversal, symlink escapes, and unsafe `flow forge` slugs.
- **`SEC-06` Supply Chain & Bins**: Lockfile SHA-512, `.git/config` `fsmonitor`/`sshCommand` block, 6 C++17 native binary SHA-256 verification.
- **`SEC-07` SAST**: Scans JS/TS/Py/sh edits for `eval`, `exec`, shell injection, dangerous sinks.
- **`SEC-08` Anti-Cheat & CoreLock**: Heal bounds (`<=3.0mm`, chassis `<=0.6mm`, vol `<=5.0%` vs Salami baseline, 0 delete). `core_immutable_manifest.json` locks 48e/`T001..T1080`/28x/48sv/6 DAGs/40 core files (only `ai_*.mjs` & `ai-*.macro.json` deletable).
- **`SEC-09` Audit Ledger**: Append-only SHA-256 chained `.git/flow_os/audit_ledger.ndjson`; detects truncation/tamper.
- **`SEC-10` Permit & Quarantine**: Role/unit scope + 11 `protectedPaths`. Breach -> `EXIT 6` + quarantine.
- **`SEC-11` Hygiene**: Blocks `forbidRootGlobs`, files `>25 MB`, unresolved merge markers.
- **`SEC-12` 50-Attack Oracle**: `flow security selftest` runs `ATK01..ATK50` in `/tmp` sandbox (50/50 PASS; `ATK49` checks worker `engine/main/diagram_types`, `ATK50` checks `flow forge` traversal & permit gates).
- **`SEC-13` Macro/`I09`/Cert**: Validates macros, blocks variable flag injection, blocks autonomous `human-report`, prevents forged `V1.1証明`.

---

## @PARALLEL_SWARM_AND_LIFECYCLE_CHEATSHEET

```bash
# 1. Cold-Start & Advisory (<200ms)             # 2. Branch & Pre-Calculated Minimum Permit
npm run flow -- status --raw                    git checkout -b feat/<slug>
npm run flow -- help next                       npm run flow -- help permit <paths|--from-diff>
# 3. New Exhibit / Vol / Stage / Mode (0-tok)   # 4. EXAM -> Auto-Prescription -> Heal/Edit
npm run flow -- forge inspect --phase=<P>       npm run flow -- heal --unit=<U> [--subview=N] --apply [--bake]
npm run flow -- forge create --phase=<P> ...    npm run flow -- diagnose --latest --unit=<U>
# 5. Certify, Auto-Sync 14 SSOT Blocks & Ship   # 6. Pause / Turn-End Seal
npm run flow -- ship --unit=<U> [--subview=N] --policy=integrator --full-exam
npm run flow -- doc sync && npm run flow -- finish --policy=integrator --pr
npm run flow -- park --next="<summary>"
```

- **Parallel Workers (`FLOW_AGENT_ID`)**: Unique `FLOW_AGENT_ID=w1` -> isolated `/tmp/flow_ws/<ID>/` + exclusive `refs/bg-vault/leases` + scoped `worker --unit=<U>`. Only ONE `integrator` converges `catalog/**`, `docs/**`, manifests, `registry.ts`, `diagram_types.gen.ts`, and `AGENTS.md`/`README.md`.
- **Exempt Content Asset Dirs** (not counted as manuals): `reports/fh_mirai_2028/*.md`, `blueprints/*`, `docs/`, `android/`.
