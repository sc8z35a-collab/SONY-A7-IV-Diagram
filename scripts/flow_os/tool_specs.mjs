/**
 * FLOW OS 1.1 — Single-Source Tool & Command Specification Registry (`flow doc tool <name>` + `@FLOW_AUTO:CLI_COMMANDS`)
 */

export const FLOW_CLI_TABLE = Object.freeze([
  { cmd: 'help', flags: '[next|error <C>|permit <csv|--from-diff>|intent "<q>"|priority|cli|selftest]', budgetKey: 'help', notes: '<150ms live state-aware decision router (next step, error/EX/X decoder, zero-quarantine permit pre-calc, JA/EN intent, Stage-1 ROI priority).' },
  { cmd: 'diagnose', flags: '[<runId>|--latest] [--unit=U] [--subview=N] [--tier=A|B|all] [--engine=EX..] [--part=P] [--top=10] | selftest', budgetKey: 'diagnose', notes: 'Zero-search EXAM root-cause & code-direct prescription (`TLX1_RX`): cascade collapse, Tier-A heal vs Tier-B exact `file:line`, active TS snippet, pose/JSON/Stage-1 trace.' },
  { cmd: 'forge', flags: '<inspect|create|selftest> --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--slug=S --title=T --title-ja=J --parts-spec=P --dry-run]', budgetKey: 'forge', notes: 'Live phase introspection + 0-tok deterministic 3D CAD space & UI/JSON/schematic scaffolder with auto `tsc+validate+doc sync`, atomic rollback, and `@FLOW_SLOT` handoff.' },
  { cmd: 'status', flags: '[--unit=U] [--subview=N] [--refresh-health] [--raw]', budgetKey: 'status', notes: '<250ms 1-shot cold start: Git/Permit/OIDC/Sandbox/Books + VM + 21u health + `SUBVIEWS`. `--refresh-health` rebuilds `UNIT_HEALTH.tsv`.' },
  { cmd: 'wake', flags: '[slug] [--unit=U] [--role=worker|integrator] [--elevate-integrator --reason=R] [--brief] [--goal=G]', budgetKey: 'wake', notes: 'Boots `bg`, optional branch, unit lease, Edit Permit, `SYMBOLS.tsv`, solver probe (`EXIT 3`=orphan, `EXIT 5`=no solver).' },
  { cmd: 'permit', flags: 'issue [--unit=U] [--ttl=1800] [--role=P] [--elevate-integrator --reason="<6+>"] | status | verify | revoke | install-hooks | selftest', budgetKey: 'permit', notes: '`SEC-10` Edit Permit Gate. Mandatory before edits (`main` blocked `EXIT 6`). Breach -> quarantine (`flow security recover`).' },
  { cmd: 'auto', flags: '<bootstrap|research|dev|certify|fabricate|factory|list> [--unit=U] [--subview=N] [--target=T] [--workers=N] [--visual] [--no-cache] [--dry-run]', budgetKey: 'auto', notes: '6 built-in 14–30 step parallel DAG mega-pipelines. `bootstrap` & `certify` always uncached.' },
  { cmd: 'inspect', flags: '<unit|partId|file#Sym|query> [--defect] [--unit=U] [--subview=N] [--run=ID] [--slice] [--budget=N]', budgetKey: 'inspect', notes: 'Minimal-token reader. `--defect --unit=U [--subview=N]` emits `<=250 tok` Tier-B capsule (AABB, vol, XY slice, AST).' },
  { cmd: 'heal', flags: '[--unit=U] [--subview=N] [--apply] [--bake] [--max-iter=25] [--verify] [--run=ID] | selftest', budgetKey: 'heal', notes: '0-LLM-tok SciPy HiGHS LP + `<40ms` EX-DELTA for Tier-A defects -> `<U>.pose.tsv`; `--bake --apply` bakes into TS (required for Stage-2).' },
  { cmd: 'verify', flags: '[--suite=build|selftest|all|<csv>] [--parallel] [--cached|--no-cache] [--concurrency=N]', budgetKey: 'verify', notes: '`build`=(catalog,dx_atlas,tsc,validate_parts); `selftest`=(bg,dx,sp,flow); `all`=all 8. Cache OFF on `finish`/`ship`/`V1.1証明`.' },
  { cmd: 'cache', flags: 'status | clear', budgetKey: 'cache', notes: 'Inspect or clear `.git/flow_os/` content-hash test cache.' },
  { cmd: 'ship', flags: '--unit=<U> [--subview=N] [--policy=worker|integrator] [--full-exam] [--visual] [--artifacts=DIR]', budgetKey: 'ship', notes: '**ALWAYS UNCACHED**: `catalog->atlas->tsc->validate->build->EXAM V1.1 (48e/1080t)->[pp]->health+doc sync->bg snap`. Records `TLX11-RECEIPT`.' },
  { cmd: 'park', flags: '[--checkpoint] [--next="<text>"] [--artifacts=DIR]', budgetKey: 'park', notes: 'Stops Chrome `pp`, writes `dx checkpoint`, `bg snap`/`seal`, refreshes leases, purges `/tmp` spill logs.' },
  { cmd: 'finish', flags: '[--policy=worker|integrator] [--unit=U] [--subview=N] [--require-exam] [--pr] [--merge] [--title=T] [--body=B]', budgetKey: 'finish', notes: '**ALWAYS UNCACHED**: permit -> 13-layer security -> `doc audit --strict` -> `TLX11-RECEIPT` -> `bg gate`/`land --pr` -> **`FLOW-RECEIPT`**.' },
  { cmd: 'cert', flags: 'status | verify [--unit=U] [--subview=N] | selftest | regen', budgetKey: 'cert', notes: 'Lists all `V1.1証明` certs (incl. `original_sv2+`), verifies 0.0001mm 4-tier scene & auto-revokes on drift, runs 6-case selftest, or regens TS.' },
  { cmd: 'swarm', flags: 'plan [--units=active|all|u1,u2] [--workers=N] | status | selftest', budgetKey: 'swarm', notes: 'LPT-balanced multi-agent unit sharding, leases/quarantine view, parallel isolation selftest.' },
  { cmd: 'macro', flags: 'register (--spec=F | --name=ai-X --steps=JSON) | run|inspect|remove <n> [--dry-run] | list|verify|suggest|selftest', budgetKey: 'macro', notes: '`SEC-13` signed AI macro registry (`.flow/macros/ai-*.macro.json`). Only `ai-*` macros deletable.' },
  { cmd: 'security', flags: 'audit [--full] [--policy=P] [--unit=U] | selftest | sandbox-selftest | recover [--allow-dirty] | attest-status | verify-oidc <f>', budgetKey: 'security', notes: '13-layer Security Fortress, 50-attack Red-Team Oracle, UserNS/NetNS/Docker sandbox proof, quarantine recovery, keyless OIDC/Sigstore.' },
  { cmd: 'doc', flags: 'audit [--strict] | sync | tool <name|list> | section <1|2> <@TAG|toc>', budgetKey: 'doc', notes: 'Syncs all 14 `@FLOW_AUTO:*` live SSOT blocks; `audit --strict` enforces 2 books, `<=16k/39k/55k` ceilings, 0 drift (`EXIT 2`).' },
  { cmd: 'slice', flags: '<path> <start>-<end>', budgetKey: 'raw', notes: '`SEC-05` confined line-range reader (repo + `/tmp/{flow_ws,flow_reports,dx_out,dx_logs,tlx_runs}`), auto-redacts secrets.' },
  { cmd: 'exec', flags: '<exam|bg|pp|sokutei|sp|dx> [args...]', budgetKey: 'exec', notes: '`SEC-04` passthrough with `FLOW-BUDGET`; hard-blocks bypass flags (`--only`, `--force`, `--allow-main`, `--skip-*`, `human-report`).' },
  { cmd: 'selftest', flags: 'flow selftest', budgetKey: 'selftest', notes: 'Complete FLOW OS 1.1 self-proof: `SEC-12/13` (50/50) + `permit` + `sandbox` + `oidc` + `swarm` + `macro` + `help` + `diagnose` + `forge` + 14-block 2-book audit.' },
  { cmd: 'human-report', flags: '[--out=PATH] [--artifacts=DIR]', budgetKey: 'PATH', notes: '**`HUMAN_REQUEST_ONLY` (`I09`/`SEC-13`)**. Live project/LOC/part report. **NEVER invoke autonomously!**' },
]);

export const TOOL_SPECS = Object.freeze({
  help: [
    'TOOL|help (FLOW OS 1.1 State-Aware AI Decision & Operations Advisory Center — <150ms, <=280 tok)',
    'USAGE|flow help [next|error <EXIT/SEC/EX/X>|permit <csv|--from-diff>|intent "<goal>"|priority [--top=5]|cli|selftest]',
    'NOTES|Live state machine inspecting git/permit/quarantine/48sv/doc-drift/latest EXAM run; zero-quarantine permit pre-calculator shares exact SEC-10 globs.',
  ].join('\n'),

  diagnose: [
    'TOOL|diagnose (EXAM Auto-Root-Cause & Exact Code-Direct Prescription Engine — TLX1_RX)',
    'USAGE|flow diagnose [<runId>|--latest] [--unit=U] [--subview=N] [--tier=A|B|all] [--engine=EX..] [--part=substr] [--top=10] | selftest',
    'NOTES|Auto-compiled on every non-PASS EXAM run (/tmp/tlx_runs/<runId>/prescription.json): 5-tier AST/template/pose/JSON/Stage-2 source trace + cascade collapse + exact fix directive.',
  ].join('\n'),

  forge: [
    'TOOL|forge (Universal Phase Introspection & Deterministic 3D CAD Space Scaffolder)',
    'USAGE|flow forge inspect --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--unit=U]',
    'USAGE|flow forge create --phase=<P> --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--subtitle="<Sub>"] [--parts-spec="<csv|json>"] [--dry-run]',
    'NOTES|0-LLM-tok deterministic boilerplate/UI/manifest/JSON/schematic/seated-3D-space scaffolder with automatic catalog/tsc/validate/doc sync, atomic rollback, and @FLOW_SLOT AI handoff.',
  ].join('\n'),

  status: [
    'TOOL|status (1-Shot <250ms / <=450tok Cold-Start Environment, Security, VM, DAG, SubViews & 21-Unit Health Snapshot)',
    'USAGE|flow status [--unit=U] [--subview=N] [--refresh-health] [--raw]',
    'NOTES|Reads pre-computed catalog/UNIT_HEALTH.tsv (<5ms) + live cert/pose/src_sha/SUBVIEWS overlay. Pass --refresh-health [--unit=U] [--subview=N] to recompute spatial baseline; follow with `flow doc sync`.',
  ].join('\n'),

  permit: [
    'TOOL|permit (Edit Permit Gate — REQUIRED before edits/bg/ship/finish)',
    'USAGE|flow permit issue [--unit=U] [--ttl=1800] [--role=worker|integrator] [--elevate-integrator --reason="..."]',
    'USAGE|flow permit status | verify | revoke | install-hooks | selftest',
    'BOUNDARY|Worker protectedPaths include src/core/**, src/engine/**, src/ui/**, src/main.ts, src/units/registry.ts, src/assemblies/{types.ts,diagram_types.gen.ts}, catalog/**, docs/**, scripts/{exam,flow_os}/**.',
  ].join('\n'),

  auto: [
    'TOOL|auto (6 Built-In 14-30 Step Parallel DAG Pipelines)',
    'USAGE|flow auto <bootstrap|research|dev|certify|fabricate|factory|list> [--unit=U] [--subview=N] [--target=T] [--visual] [--no-cache] [--dry-run]',
    'NOTES|dev auto-detects git diff (skips pp1.1 unless src/** changed); certify/finish always disable test cache.',
  ].join('\n'),

  macro: [
    'TOOL|macro (Signed AI Self-Registering Macro Registry — SEC-13 governed)',
    'USAGE|flow macro <register|run|list|inspect|verify|suggest|remove|selftest> [name] [--spec=F] [--dry-run]',
    'DELETE_RULE|Only AI-created macros prefixed `ai-` (.flow/macros/ai-*.macro.json) may be removed; core builtins immutable.',
  ].join('\n'),

  security: [
    'TOOL|security (FLOW Security 13-Layer Fortress + 50-Attack Red-Team Oracle + Keyless OIDC/Sigstore + Containment)',
    'USAGE|flow security audit [--full] [--policy=P] | selftest | recover [--agent=ID] [--allow-dirty] | sandbox-selftest | attest-status | verify-oidc <file> [--bundle=F]',
    'LAYERS|SEC-01 Secrets+Entropy | SEC-02 Chained Receipt+OIDC/Sigstore+Ed25519 | SEC-03 PI/Bidi/TLX11-Spoof | SEC-04 Sandbox+env-i | SEC-05 Realpath | SEC-06 SupplyChain+.git/config+6-Bins | SEC-07 SAST | SEC-08 AntiCheat+Salami+CoreImmutable | SEC-09 AuditLedger | SEC-10 Permit+Quarantine | SEC-11 Hygiene | SEC-12 50-Attack Oracle | SEC-13 Macro+V11Cert Guard',
  ].join('\n'),

  exam: [
    'TOOL|exam (THE LAST EXAM V1.1 — 12 Pillars / 48 Engines / 1,080 Fixed Tests / 48 Real Solvers / 28 Cross-Locks)',
    'USAGE|flow exec exam setup | setup --verify-only | selftest | cert-status | cert-verify --unit=U [--subview=N] | --unit=U [--subview=N] | --all-units | --project=<exam.project.json> | --playground=<f.tlx11.json> | query <id> --status=FAIL | list',
    'SUBVIEW|For multi-exhibit `original`, `--subview=1` (or omitted) keys `original.v1_1.cert.json`; `--subview=2+` isolates parts/RAY_PRESETS/EX22 and keys `original_sv<N>.v1_1.cert.json`.',
    'MODES|CAD_PROXY (3D showcase units) vs REAL_ARTIFACT (--project=<exam.project.json> real STEP/KiCad/SPICE/RTL; missing artifacts reported honestly).',
    'OUTPUT|Default compact FAIL/WARN/DIFF + auto TLX1_RX code prescription (~70t PASS); lossless DB at /tmp/tlx_runs/<id>/{results.ndjson,prescription.json}.',
  ].join('\n'),

  bg: [
    'TOOL|bg (Buchigire Guard Off-VM Git Vault & Durability Gate)',
    'USAGE|flow exec bg <boot|start|snap|seal|status|recover|gate|sync|land|hooks|gc|selftest> [--ai]',
    'RESTRICTED|Bypass flags (--force, --allow-main, --ignore-orphans, --local-only) are blocked by FLOW Security.',
  ].join('\n'),

  pp: [
    'TOOL|pp (PP1.1 Warm Headless Chrome Visual & SSIM Audit)',
    'USAGE|flow exec pp --warm --out=/tmp/flow_ws/pp [--preset=audit|welcome|mobile|playground|tiers|ortho] [--mode=ui|cad|diagram|explanation|full|custom] [--unit=U] [--original-subview=N] [--mirai-subview=1..N] [--lens-section=1..3] [--fab-vol=0..N] [--quality=standard_lite|standard|high|ultra] [--render=solid|xray|cad] [--explode=0..1] [--ortho-pack] [--turntable=N] [--contact-sheet=3] [--diff=DIR] [--json]',
    'CLEANUP|Always stop daemon via `flow park` or `flow exec pp --daemon=stop`. Build `docs/` first.',
  ].join('\n'),

  sokutei: [
    'TOOL|sokutei (10-Domain Rigorous Performance Benchmark Harness)',
    'USAGE|flow exec sokutei --target=build|v2_unit|webgl|pp|validate|catalog|mirai|wlk220|sim_app|bg_bench [--all|--quick|--rigorous] [--units=U] [--runs=N] [--save-baseline=F] [--compare=F] [--assert-speedup=X] [--json]',
  ].join('\n'),

  sp: [
    'TOOL|sp (0.001mm Spatial Engine — Coordinate Assist ONLY, NEVER verification gate)',
    'USAGE|flow exec sp <inspect|map|pockets|sim|audit|ray|thermal-cog|diff|bench|selftest> [--unit=U] [--subview=N] [--res=0.5] [--sdf] [--auto-fix] [--ai]',
  ].join('\n'),

  dx: [
    'TOOL|dx (AST Code Atlas, Semantic Search & Micro-DSL Surgical Reader)',
    'USAGE|flow exec dx <atlas|find|brief|read|slice|diff|part|cad|svg|schematic|preflight|checkpoint|resume|audit|selftest> [--ai] [--budget=N]',
  ].join('\n'),

  cache: [
    'TOOL|cache (Content-Hash Subsystem Test Cache & Parallel Runner)',
    'USAGE|flow cache status | flow cache clear | flow verify [--parallel] [--cached] [--no-cache]',
    'GUARD|Cache is strictly disabled on `flow finish`, `V1.1証明` engraving, `flow ship --full-exam`, and `--no-cache`.',
  ].join('\n'),
});

export function getToolSpec(name) {
  const key = String(name || 'list').toLowerCase().trim();
  if (key === 'list' || key === 'all') {
    return {
      ok: true,
      name: 'list',
      text: `TOOLS|available=${Object.keys(TOOL_SPECS).join(',')}|usage=flow doc tool <name>`,
    };
  }
  if (TOOL_SPECS[key]) {
    return { ok: true, name: key, text: TOOL_SPECS[key] };
  }
  return {
    ok: false,
    name: key,
    text: `TOOL_ERR|unknown=${key}|available=${Object.keys(TOOL_SPECS).join(',')}`,
  };
}
