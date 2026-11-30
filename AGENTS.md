# @FLOW_BOOK 1: ENV_OS (FLOW OS 1.1 | FLOW-SPEC/v1.1 | adapter=sony_a7iv_cad)

<!-- @FLOW_AUTO:ENV_HEADER -->
FLOW-OS-1.1 (1.1.0) | modes=23(21+2) | parts=2957/3493 | EXAM=12pil/48eng/1080test/48solv/28lock | PLYA=24solv | AUTO=6dag | FORGE=5phase | SEC=13layer/53atk
<!-- /@FLOW_AUTO:ENV_HEADER -->

> **AI Agents ONLY** | **2-Book SSOT**: `AGENTS.md` (`<=20,000 B`, `<=16k` tok) + `README.md` (`<=39k` tok), combined `<=55k` tok (`EXTRA_MANUALS=0`).
> **CLI Shorthand**: `flow <cmd>` = `node scripts/flow_os/flow.mjs <cmd>` (or `npm -s run flow -- <cmd>`).
> **Cold Start**: Run `npm ci` on a fresh checkout. Read `AGENTS.md` and use `flow status` or `flow help next`; `flow status --raw` adds the unit table.

### Deterministic Exit Codes (FLOW OS 1.1, `bg`, `sp`, EXAM V1.1)

| Code | Name | Meaning & Required Action |
|---:|---|---|
| `0` | `PASS` | All checks passed; receipts / `V1.1証明` valid when uncached. |
| `1` | `ERROR` | Runtime/syntax/CLI error -> `flow help error EXIT1`. |
| `2` | `BLOCK`/`DRIFT` | EXAM FAIL, gate blocked, or `@FLOW_AUTO` drift -> `flow doc sync` or `flow diagnose --latest`. |
| `3` | `WARN`/`ORPHAN` | EXAM WARN (blocks `V1.1証明`) or orphan `bg` vault -> `flow diagnose --latest` / `flow exec bg recover --mode=three-way`. |
| `4` | `XFAIL` | Cross-solver lock `X01..X28` tripped -> `flow diagnose --latest --tier=B`. |
| `5` | `NO_SOLVER` | Missing solvers (`sv<48/48`) -> `flow exec exam setup`. |
| `6` | `SEC_BLOCK` | `SEC-01..SEC-13`/permit/bypass/quarantine -> `flow security recover` & `flow help permit --from-diff`. |

- **Wire Key Legend**: `solvers`/`TLX1|sv=48/48` = EXAM solvers ready; `subv=`/`_svN` = subView index (`--subview=N`). `status` `UNITS|`: `clash=`, `gap=` (EX02 >0.08mm), `smt=`, `exp=` (explode), `pose=` (rows), `CERT`, `STALE`.
- **`TLX1` / `TLX1_RX` Tags**: `P|`=pillar, `E|`=engine, `F|`=fail, `W|`=warn, `R|`=test error (`ERR`), `X|`=cross-lock, `S|`=next-step summary, `SPILL|`=budget spill, `rcpt=`=receipt; `casc=1`=downstream of EX01/EX02 root; `diagnose --compact --offset=N` pages 1-line triage cards.

---

## @IRON_LAWS (`I00`..`I11` — Unconditional, Zero-Exception Rules)

- **`I00` `NO_INFRA_DIVE`**: **NEVER READ** pre-verified infra during `/plan`, CAD coding, or EXAM debugging (read ONLY when modifying OS/EXAM internals): `scripts/flow_os/*`, `scripts/exam/*`, `scripts/buchigire_guard/*`, `scripts/spatial_engine/*`, `.github/workflows/*`, `src/core/*`, `.flowrc.json` (synced below), `catalog/UNIT_HEALTH.tsv` (live in `flow status --raw`), `flow_poses.gen.ts`, `v1_1_certificates.gen.ts`, `camera_macro_shared.ts`, `camera_body.ts`, `integrated.ts` (contract in Book 2).
  - **Zero-Search EXAM Debug**: On FAIL/WARN, `exam` emits `TLX1_RX` code-direct fix cards (`file:line`, `RX_SNIP`, `RX_FIX`); query via `flow diagnose [<runId>|--latest] [--unit=U]`.
  - **Zero-Boilerplate Phases**: Use `flow forge inspect --phase=<P>` & `flow forge create ...` for exact `@FLOW_SLOT` coords.
  - **Advisory**: `flow help [next|error|mat|rules|permit|intent|priority|cli]` (`<150ms`). Browser `V1.1証明` HUD is verified by `flow cert status` + `EX22` + `v11_seal_verifier.ts`.
- **`I01` `BOOT`**: Run `flow status --raw` or `flow help next`, then `flow wake [--brief] [--unit=<U>]` or `flow auto bootstrap`. Exit 3 -> `flow exec bg recover --mode=three-way`.
- **`I02` `PERMIT` (`SEC-10`)**: Zero dirty edits on `main`. Branch first (`git checkout -b feat/...`), pre-check via `flow help permit <csv|--from-diff>`, then issue:
  - Single unit: `flow permit issue --unit=<U>` (`worker`, TTL `1800s`).
  - Multi-unit/core/UI/`main.ts`/`registry.ts`/`diagram_types.gen.ts`/`flow forge create`/`catalog/`/`docs/`/books: `flow permit issue --role=integrator --elevate-integrator --reason="<6+ chars>"`.
- **`I03` `SEAL`**: Checkpoint every 10–15m via `flow park --checkpoint`; ALWAYS run `flow park --next="<step>" [--artifacts=<DIR>]` before waiting or ending turn.
- **`I04` `EXAM`**: All clash/seat/FEA/CFD/SPICE/EMC/optics/acoustic/control/boot/SI/visual claims MUST pass unskipped EXAM V1.1 (`flow ship --unit=<U> [--subview=<N>] --full-exam` or `flow auto certify`). `sp` is coordinate-assist ONLY. `CAD_PROXY` != physical validation; real artifacts use `--project=<exam.project.json>` (`REAL_ARTIFACT`).
- **`I05` `SOLVER_48`**: Fresh VM `sv=0/48` -> `flow exec exam setup` (48/48 solvers + 6 C++17 harnesses). Zero skip/fallback (`--skip-*`/`--only` blocked `EXIT 6`).
- **`I06` `ANTI_CHEAT` (`SEC-08`)**: Never relax thresholds, drop engines (`<48`), delete tests (`T001..T1080`), delete core files/macros, shrink vol `>5.0%`, delete parts, or forge `TLX11-RECEIPT`/`V1.1証明`. Core edits MUST pass `flow exec exam selftest`, `flow security selftest` (53/53), `flow selftest`, and `flow doc audit --strict`.
- **`I07` `RECEIPT`**: Claim done ONLY with uncached `flow finish --policy=worker|integrator [--pr|--merge]` emitting **`FLOW-RECEIPT`** (`BG-RECEIPT` + `SEC-RECEIPT` + `TLX11-RECEIPT` + `CI_ATTESTED|LOCAL_UNATTESTED`).
- **`I08` `AUTO_FIRST`**: Prefer `flow help`, `flow diagnose`, `flow forge`, `flow heal --apply [--bake]`, `flow auto <dag>`, `flow macro`, `flow swarm`, `flow verify --parallel`, and `flow doc sync`.
- **`I09` `HUMAN_LOCK`**: `flow human-report` is strictly **`HUMAN_REQUEST_ONLY`**. NEVER invoke autonomously or inside macros (`SEC-13` EXIT 6).
- **`I10` `ZERO_WASTE`**: Never full-read giant `src/data/**/*.json`, large `*Parts.ts`, or `docs/`. Use `flow status --raw`, `flow help`, `flow diagnose`, `flow forge inspect`, `flow inspect`, `flow slice`, `flow doc section <1|2> <@TAG>`, or `flow doc tool <name>`.
- **`I11` `SSOT` & Hygiene**: Run `flow doc sync` after metric/policy/manifest/subView/health changes (`flow doc audit --strict` fails `EXIT 2` on drift). Write scratch/captures ONLY under `/tmp/flow_ws/...` or `<ARTIFACT_DIR>`.

---

## @PLAN_FAST_PATH_PLAYBOOKS

### Scenario A — Certify 1 or All 21 Units (`V1.1証明`)

1. Run `flow status --raw` (`sv=0/48` -> `flow exec exam setup`) + `flow help priority --top=5` (Stage-1 [19u] -> Stage-2 [`camera_body`, `integrated`]; excludes `sensor_fab`, `mirai_2028`).
2. **Stage-2 Propagation** *(Book 2 `@COMPOSITE_PROPAGATION_CONTRACT`)*: For the 8 Stage-2 feeders (`lens,mount,body,evf,shutter,sensor,mainboard,lcd`), use `flow heal --unit=<U> --bake --apply` or edit Layer M TS (`.pose.tsv` does NOT propagate).
3. **Convergence Loop**: Run `flow exec exam --unit=<U> [--subview=N] --check` after edits. Follow the measured findings in the output or run `flow diagnose <runId>` for source locations and fixes.
4. **Finalize**: Run `flow ship --unit=<U> [--subview=N] --policy=integrator`, commit the verified output with `git commit -q`, then run `flow finish --policy=integrator --unit=<U> [--subview=N] --require-exam --pr`.

### Scenario B — Add Exhibit / Volume / Stage / Mode (`FLOW FORGE`)

1. `flow forge inspect --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--unit=<U>]`
2. `git checkout -b feat/<slug>` -> issue `integrator` permit (or `worker --unit=<U>` for `existing`).
3. `flow forge create --phase=<P> --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--parts-spec="base,core,cap"]` (scaffolds seated 0-clash CAD + wires manifests/JSON/UI/schematics + `catalog->tsc->validate->doc sync`, atomic rollback, emits `FORGE_SLOT`).
4. Edit ONLY returned `FORGE_SLOT` coords -> certify via `flow ship` -> `flow finish --policy=integrator --pr`.

---

## @COMPLETE_CLI_REFERENCE

### 1. FLOW OS 1.1 Super-Commands (`node scripts/flow_os/flow.mjs <cmd>`)

<!-- @FLOW_AUTO:CLI_COMMANDS -->
| Cmd | Key Flags & Subcommands | Tok | Contract |
|---|---|---:|---|
| `help` | `[next\|error <C>\|mat <k\|all>\|rules <k>\|permit <csv\|--from-diff>\|intent "<q>"\|priority\|cli]` | 280 | <150ms advisor: state next-step, EX/X/EXIT, material DB, EXAM rules, permit pre-calc, priority. |
| `diagnose` | `[<runId>\|--latest] [--unit=U] [--subview=N] [--tier=A\|B\|all] [--engine=EX..] [--top=10] [--offset=N] [--compact\|--verbose]` | 900 | EXAM findings with measured values, units, part IDs, source locations and runnable paging. |
| `forge` | `<inspect\|create\|selftest> --phase=<original\|mirai_2028\|sensor_fab\|standalone\|existing> [--slug=S --profile=P --bus-v=V --dry-run]` | 450 | Phase introspection + 0-tok seated 3D CAD/UI/JSON/studio scaffold + atomic rollback + `@FLOW_SLOT`. |
| `export` | `--unit=<U> [--subview=N] [--format=stl\|glb\|step] [--quality=ultra] --out=<path>` | 250 | `SEC-05` confined pure-Node STL/GLB/STEP CAD exporter (0-skip geometry dump). |
| `status` | `[--unit=U] [--subview=N] [--refresh-health [--all]] [--raw]` | 520 | Environment and health summary. Refresh changed rows by default. `--all` refreshes every unit. |
| `wake` | `[slug] [--unit=U] [--role=worker\|integrator] [--elevate-integrator --reason=R] [--brief]` | 220 | Boots `bg`, branch, lease, Edit Permit, atlas, solver probe (`EXIT 3`/`5`). |
| `permit` | `issue [--unit=U] [--ttl=1800] [--role=P] [--elevate-integrator --reason="<6+>"] \| status\|verify\|revoke` | 150 | `SEC-10` Edit Permit Gate (`main` blocked `EXIT 6`; breach -> `flow security recover`). |
| `auto` | `<bootstrap\|research\|dev\|certify\|fabricate\|factory\|list> [--unit=U] [--subview=N] [--no-cache] [--dry-run]` | 850 | 6 built-in 14-30 step parallel DAGs (`bootstrap`/`certify` always uncached). |
| `inspect` | `<unit\|partId\|file#Sym\|query> [--defect] [--unit=U] [--subview=N] [--prose] [--budget=N]` | 400 | Minimal-token unit/part/symbol/defect reader (`--defect` <=250 tok Tier-B capsule). |
| `heal` | `[--unit=U] [--subview=N] [--apply] [--bake] [--max-iter=25] \| selftest` | 400 | 0-tok SciPy LP + EX-DELTA Tier-A repair -> `<U>.pose.tsv`; `--bake --apply` for Stage-2. |
| `verify` | `[--suite=build\|selftest\|all\|<check[,check]>] [--parallel] [--cached\|--no-cache]` | 300 | `build` runs catalog (includes atlas), then validate (includes tsc). `selftest` runs bg, dx, sp and flow. |
| `cache` | `status \| clear` | 150 | Inspect/clear `.git/flow_os/` content-hash test cache. |
| `ship` | `--unit=<U> [--subview=N] [--policy=worker\|integrator] [--visual]` | 350 | Uncached full EXAM. Integrator publishes the verified web build with the issued certificate and updates health/books. |
| `park` | `[--checkpoint] [--next="<text>"] [--artifacts=DIR]` | 150 | Stops `pp`, `dx checkpoint`, `bg snap`/`seal`, refreshes leases, purges spills. |
| `finish` | `[--policy=worker\|integrator] [--unit=U] [--subview=N] [--require-exam] [--pr] [--merge]` | 200 | **UNCACHED**: permit->13L sec->`doc audit --strict`->`bg gate`/`land --pr`->**`FLOW-RECEIPT`**. |
| `cert` | `status \| verify [--unit=U] [--subview=N] \| selftest \| regen` | 300 | Manage `V1.1証明` certs (`original_sv2+`), 0.0001mm auto-revoke verify, or TS regen. |
| `swarm` | `plan [--units=active\|all\|u1,u2] [--workers=N] \| status \| selftest` | 300 | LPT multi-agent unit sharding, leases/quarantine status, isolation selftest. |
| `macro` | `register (--spec=F\|--name=ai-X --steps=JSON) \| run\|inspect\|remove <n> \| list\|verify\|suggest` | 400 | `SEC-13` signed AI macro registry (`.flow/macros/ai-*.macro.json`). |
| `security` | `audit [--full] [--policy=P] \| selftest \| sandbox-selftest \| recover [--allow-dirty] \| attest-status` | 350 | 13L Fortress, 53-attack Oracle, UserNS/NetNS sandbox, quarantine recovery, OIDC. |
| `doc` | `audit [--strict] \| sync \| tool <name\|list> \| section <1\|2> <@TAG\|toc>` | 250 | Syncs 14 `@FLOW_AUTO:*` SSOT blocks; enforces 2 books, `<=20KB` Book 1, 0 drift (`EXIT 2`). |
| `slice` | `<path> <start>-<end> [--raw]` | 3000 | `SEC-05` confined line reader (360ch/line + 3k tok guard; `--raw` bypasses), auto-redacts. |
| `exec` | `<exam\|bg\|pp\|sokutei\|sp\|dx> [args...]` | 400 | `SEC-04` passthrough (`exec:exam` 950t); hard-blocks bypass flags (`EXIT 6`). |
| `selftest` | `flow selftest` | 450 | Full FLOW OS 1.1 proof: `SEC-12/13`+permit+sandbox+oidc+swarm+macro+help+diag+forge+wire+cache+docs. |
| `human-report` | `[--out=PATH] [--artifacts=DIR]` | file | **`HUMAN_REQUEST_ONLY` (`I09`/`SEC-13`)**. **NEVER invoke autonomously!** |
<!-- /@FLOW_AUTO:CLI_COMMANDS -->

> **Global Flags**: `--raw`, `--budget=<N>`, `--agent=<ID>`, `--ws=<DIR>`. **Blocked Bypass (`EXIT 6`)**: `--no-exam`, `--no-checks`, `--skip-build`, `--no-snap`, `--ignore-orphans`, `--allow-secrets-unsafe`, `--no-security`, `--skip-chrome`, `--skip-exam`.

### 2. Built-In `flow auto` Parallel DAGs

<!-- @FLOW_AUTO:AUTO_PIPELINES -->
| DAG | Steps | Mut | Par | Purpose (builtin_pipelines.mjs) |
|---|---:|---|---:|---|
| bootstrap | 16 | Y | 4 | 16-step VM bootstrap: 48 solvers, catalog/atlas, and uncached selftest proof |
| research | 14 | N | 6 | 14-step parallel read-only dossier (git, help/diag, inspect, SP, thermal, cert, sec) |
| dev | 18 | Y | 4 | 18-step diff-aware dev cycle: boot->snap->inspect->heal->build->visual->SEC-13->park |
| certify | 17 | Y | 4 | Full EXAM via ship: heal, verify 48 engines/1,080 tests, publish the certificate and check finish gates |
| fabricate | 22 | Y | 4 | 22-step unit fabrication: forge scaffold -> heal -> build -> pp -> EXAM -> snap |
| factory | 30 | Y | 6 | 30-step multi-unit swarm factory: LPT sharding, parallel audits, build, SEC-13, snap |
<!-- /@FLOW_AUTO:AUTO_PIPELINES -->

### 3. Legacy Tools via `flow exec <tool>` *(Full flags: `flow doc tool <name>` — 0 spill)*

| Tool | Core Subcommands | Guardrails |
|---|---|---|
| `exam` | `setup\|selftest\|list\|cert-status\|cert-verify\|query` / `--unit=U [--subview=N] [--check]\|--all-units\|--project=F` | 12pil/48eng/1080t/48solv/28lock; `--check` writes run artifacts only; `--only`/`--skip-*` blocked. |
| `bg` | `boot\|start\|snap\|seal\|status\|recover --mode=three-way\|gate\|sync\|land\|selftest` | Off-VM vault; `--force`/`--allow-main`/`--ignore-orphans`/`--local-only` blocked. |
| `pp` | `--warm --out=/tmp/flow_ws/pp --unit=U [--original-subview=N\|--ortho-pack]` / `--daemon=stop` | Headless Chrome serving `docs/` (`npm run build` first); stopped by `flow park`. |
| `sp` | `inspect\|map\|pockets\|sim\|audit\|ray\|thermal-cog\|diff\|selftest` (`--unit=U --ai`) | 0.001mm coordinate-assist ONLY (not cert). |
| `dx` | `atlas\|find\|brief\|read\|slice\|diff\|part\|cad\|svg\|schematic\|preflight\|checkpoint\|selftest` | AST atlas, semantic search, `part_mutator` (preserves subView fields). |
| `sokutei` | `--target=build\|v2_unit\|webgl\|pp\|validate\|catalog\|mirai\|wlk220\|sim_app\|bg_bench` | 10-domain perf benchmark (`--all\|--quick\|--rigorous`). |

---

## @FLOWRC_AND_SEC10_PERMISSION_MATRIX

<!-- @FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->
- **2-Book Caps** (`.flowrc.json`): `AGENTS.md <= 20,000 B / 16,000 tok` | `README.md <= 39,000 tok` | Total `<= 55,000 tok` (`EXTRA_MANUALS=0`, 0 drift `EXIT 2`).
- **`worker.protectedPaths`** (11): `src/units/registry.ts`, `src/assemblies/types.ts`, `src/assemblies/diagram_types.gen.ts`, `src/core/**`, `src/engine/**`, `src/ui/**`, `src/main.ts`, `catalog/**`, `docs/**`, `scripts/exam/**`, `scripts/flow_os/**`.
- **Gate Checks**: `worker`=[`npx tsc --noEmit`] | `integrator`=[`npm run catalog -- --check --ai`, `npx tsc --noEmit`, `node scripts/validate_parts.mjs --ai`, `npm run build:check`].
- **`SEC-08` Heal Caps**: `shift<=3mm`, `chassis<=0.6mm`, `vol<=5%`, `forbidDelete=true` | **Leases**: `ttl=1800s`, `ws=/tmp/flow_ws`, `forbidRoot`: `*.png`, `*.webp`, `*.jpg`, `*.jpeg`, `*.tmp`, `captures/**`, `tmp_*`, `debug_*`, `=`.
<!-- /@FLOW_AUTO:FLOWRC_POLICY_SNAPSHOT -->

### @SEC10_PERMISSION_MATRIX *(Pre-check: `flow help permit <csv|--from-diff>`)*

| Role & Issue Command | Allowed Scope (Feature Branch ONLY; `main` Blocked) | Forbidden (`EXIT 6` + Quarantine) | `finish` Gate |
|---|---|---|---|
| **Scoped `worker`**: `flow permit issue --unit=<U>` | 4 paths for `<U>`: unit TS, `.pose.tsv`, data JSON, `src/assemblies/<dir>/**` | Outside `<U>`, 11 `protectedPaths`, `.git/hooks/**`, `.env*` | `tsc` + `validate --unit=<U>` |
| **Unitless `worker`**: `flow permit issue` | Non-protected `src/**`, `scripts/exam/custom/ai_*.mjs`, `.flow/macros/ai-*.macro.json` | All 11 `protectedPaths`, `.git/hooks/**`, `.env*` | `tsc` |
| **`integrator`**: `flow permit issue --role=integrator --elevate-integrator --reason="<6+>"` | Entire repo (`**`): multi-unit, Stage 2, `flow forge create`, `catalog/**`, `docs/**`, books, `scripts/**` | `.git/hooks/**`, `.env*`, deleting `core_immutable_manifest.json` files | `catalog->tsc->validate->build` |

- **Trust Boundary**: Local hooks = Class B; GitHub Branch Protection + `.github/workflows/flow-security.yml` (keyless OIDC+Sigstore) = Class C. Recover: `flow security recover [--allow-dirty]`.

---

## @SECURITY_FORTRESS (`SEC-01`..`SEC-13` | 53-Attack Oracle | `EXIT 6`)

- **`SEC-01` Secrets/Entropy**: Blocks PAT/AWS/PEM/JWT/`.env`/tokens & entropy `>=4.65` (len `>=28`); redacts stdout.
- **`SEC-02` `FLOW-RECEIPT`+OIDC**: Binds `treeSha+kernelSha+BG+SEC+TLX11`; CI keyless OIDC+Fulcio+Rekor; local=`LOCAL_UNATTESTED`.
- **`SEC-03` PI/Bidi/Spoof**: Blocks bidi trojans, prompt injection, forged `TLX11-RECEIPT:`/`V11-CERT:` literals.
- **`SEC-04` Cmd & Sandbox**: `shell:false`, `env -i`, Linux `UserNS/NetNS` (`lo`-only, `NoNewPrivs=1`, `prlimit`) + Docker `:ro`, bypass-flag block.
- **`SEC-05` Realpath/Slug**: `fs.realpathSync` confinement; blocks `../`, symlinks, unsafe `flow forge` slugs.
- **`SEC-06` Supply Chain**: Lockfile SHA-512, `.git/config` hook block, 6 C++17 binary SHA-256 verification.
- **`SEC-07` SAST**: Scans JS/TS/Py/sh edits for `eval`/`exec`/shell injection.
- **`SEC-08` Anti-Cheat/CoreLock**: Heal bounds (`<=3.0mm`, chassis `<=0.6mm`, vol `<=5.0%`, 0 delete); `core_immutable_manifest.json` locks 48e/`T001..T1080`/28x/48sv/6 DAGs/core files.
- **`SEC-09` Audit Ledger**: Append-only SHA-256 chained `.git/flow_os/audit_ledger.ndjson`.
- **`SEC-10` Permit/Quarantine**: Role/unit scope + 11 `protectedPaths`; breach -> `EXIT 6` + quarantine.
- **`SEC-11` Hygiene**: Blocks `forbidRootGlobs`, files `>25 MB`, merge conflict markers.
- **`SEC-12` 53-Attack Oracle**: `flow security selftest` (`ATK01..ATK53` in `/tmp` sandbox, 53/53 PASS).
- **`SEC-13` Macro/`I09`/Cert**: Signed `ai-*.macro.json`, blocks var injection, blocks autonomous `human-report`, prevents forged `V1.1証明`.

---

## @PARALLEL_SWARM_AND_LIFECYCLE_CHEATSHEET

- **Parallel Workers (`FLOW_AGENT_ID`)**: Isolated `/tmp/flow_ws/<ID>/` + exclusive `refs/bg-vault/leases` + scoped `worker --unit=<U>`. Single `integrator` converges `catalog/**`, `docs/**`, manifests, `registry.ts`, `diagram_types.gen.ts`, and books.
- **Exempt Asset Dirs** (not manuals): `reports/fh_mirai_2028/*.md`, `blueprints/*`, `docs/`, `android/`.

