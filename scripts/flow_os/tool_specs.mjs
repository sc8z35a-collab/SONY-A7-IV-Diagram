/**
 * FLOW OS 1.1 — Single-Source Tool & Command Specification Registry (`flow doc tool <name>` + `@FLOW_AUTO:CLI_COMMANDS`)
 */

export const FLOW_CLI_TABLE = Object.freeze([
  { cmd: 'help', flags: '[next|error <C>|mat <k|all>|rules <k>|permit <csv|--from-diff>|intent "<q>"|priority|cli]', budgetKey: 'help', notes: '<150ms advisor: state next-step, EX/X/EXIT, material DB, EXAM rules, permit pre-calc, priority.' },
  { cmd: 'diagnose', flags: '[<runId>|--latest] [--unit=U] [--subview=N] [--tier=A|B|all] [--engine=EX..] [--top=10] [--offset=N] [--compact|--verbose]', budgetKey: 'diagnose', notes: 'EXAM findings with measured values, units, part IDs, source locations and runnable paging.' },
  { cmd: 'forge', flags: '<inspect|create|selftest> --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--slug=S --profile=P --bus-v=V --dry-run]', budgetKey: 'forge', notes: 'Phase introspection + 0-tok seated 3D CAD/UI/JSON/studio scaffold + atomic rollback + `@FLOW_SLOT`.' },
  { cmd: 'export', flags: '--unit=<U> [--subview=N] [--format=stl|glb|step] [--quality=ultra] --out=<path>', budgetKey: 'export', notes: '`SEC-05` confined pure-Node STL/GLB/STEP CAD exporter (0-skip geometry dump).' },
  { cmd: 'status', flags: '[--unit=U] [--subview=N] [--refresh-health [--all]] [--raw]', budgetKey: 'status', notes: 'Environment and health summary. Refresh changed rows by default. `--all` refreshes every unit.' },
  { cmd: 'wake', flags: '[slug] [--unit=U] [--role=worker|integrator] [--elevate-integrator --reason=R] [--brief]', budgetKey: 'wake', notes: 'Boots `bg`, branch, lease, Edit Permit, atlas, solver probe (`EXIT 3`/`5`).' },
  { cmd: 'permit', flags: 'issue [--unit=U] [--ttl=1800] [--role=P] [--elevate-integrator --reason="<6+>"] | status|verify|revoke', budgetKey: 'permit', notes: '`SEC-10` Edit Permit Gate (`main` blocked `EXIT 6`; breach -> `flow security recover`).' },
  { cmd: 'auto', flags: '<bootstrap|research|dev|certify|fabricate|factory|list> [--unit=U] [--subview=N] [--no-cache] [--dry-run]', budgetKey: 'auto', notes: '6 built-in 14-30 step parallel DAGs (`bootstrap`/`certify` always uncached).' },
  { cmd: 'inspect', flags: '<unit|partId|file#Sym|query> [--defect] [--unit=U] [--subview=N] [--prose] [--budget=N]', budgetKey: 'inspect', notes: 'Minimal-token unit/part/symbol/defect reader (`--defect` <=250 tok Tier-B capsule).' },
  { cmd: 'heal', flags: '[--unit=U] [--subview=N] [--apply] [--bake] [--max-iter=25] | selftest', budgetKey: 'heal', notes: '0-tok SciPy LP + EX-DELTA Tier-A repair -> `<U>.pose.tsv`; `--bake --apply` for Stage-2.' },
  { cmd: 'verify', flags: '[--suite=build|selftest|all|<check[,check]>] [--parallel] [--concurrency=N] [--cached|--no-cache]', budgetKey: 'verify', notes: '`build` runs catalog (includes atlas), then validate (includes tsc). `selftest` runs bg, dx, sp and flow.' },
  { cmd: 'cache', flags: 'status | clear', budgetKey: 'cache', notes: 'Inspect/clear `.git/flow_os/` content-hash test cache.' },
  { cmd: 'ship', flags: '--unit=<U> [--subview=N] [--policy=worker|integrator] [--visual]', budgetKey: 'ship', notes: 'Uncached full EXAM. Integrator publishes the verified web build with the issued certificate and updates health/books.' },
  { cmd: 'park', flags: '[--checkpoint] [--next="<text>"] [--artifacts=DIR]', budgetKey: 'park', notes: 'Stops `pp`, `dx checkpoint`, `bg snap`/`seal`, refreshes leases, purges spills.' },
  { cmd: 'finish', flags: '[--policy=worker|integrator] [--unit=U] [--subview=N] [--require-exam] [--pr] [--merge]', budgetKey: 'finish', notes: '**UNCACHED**: permit->13L sec->`doc audit --strict`->`bg gate`/`land --pr`->**`FLOW-RECEIPT`**.' },
  { cmd: 'cert', flags: '<status|verify> [--unit=U [--subview=N]] | selftest | regen', budgetKey: 'cert', notes: 'Manage `V1.1証明` certs. Original exhibits have separate entries.' },
  { cmd: 'swarm', flags: 'plan [--units=active|all|u1,u2] [--workers=N] | status | selftest', budgetKey: 'swarm', notes: 'LPT multi-agent unit sharding, leases/quarantine status, isolation selftest.' },
  { cmd: 'macro', flags: 'register (--spec=F|--name=ai-X --steps=JSON) | run|inspect|remove <n> | list|verify|suggest', budgetKey: 'macro', notes: '`SEC-13` signed AI macro registry (`.flow/macros/ai-*.macro.json`).' },
  { cmd: 'security', flags: 'audit [--full] [--policy=P] | selftest | sandbox-selftest | recover [--allow-dirty] | attest-status', budgetKey: 'security', notes: '13L Fortress, 53-attack Oracle, UserNS/NetNS sandbox, quarantine recovery, OIDC.' },
  { cmd: 'doc', flags: 'audit [--strict] | sync | tool <name|list> | section <1|2> <@TAG|toc>', budgetKey: 'doc', notes: 'Syncs 14 `@FLOW_AUTO:*` SSOT blocks; enforces 2 books, `<=20KB` Book 1, 0 drift (`EXIT 2`).' },
  { cmd: 'slice', flags: '<path> <start>-<end> [--raw]', budgetKey: 'slice', notes: '`SEC-05` confined line reader (360ch/line + 3k tok guard; `--raw` bypasses), auto-redacts.' },
  { cmd: 'exec', flags: '<exam|bg|pp|sokutei|sp|dx> [args...]', budgetKey: 'exec', notes: '`SEC-04` passthrough (`exec:exam` 950t); hard-blocks bypass flags (`EXIT 6`).' },
  { cmd: 'selftest', flags: 'flow selftest', budgetKey: 'selftest', notes: 'Full FLOW OS 1.1 proof: `SEC-12/13`+permit+sandbox+oidc+swarm+macro+help+diag+forge+wire+cache+docs.' },
  { cmd: 'human-report', flags: '[--out=PATH] [--artifacts=DIR]', budgetKey: null, tokLabel: 'file', notes: '**`HUMAN_REQUEST_ONLY` (`I09`/`SEC-13`)**. **NEVER invoke autonomously!**' },
]);

export const TOOL_SPECS = Object.freeze({
  help: [
    'TOOL|help (FLOW OS 1.1 State-Aware AI Decision & Operations Advisory Center — <150ms, <=280 tok)',
    'USAGE|flow help [next|error <EXIT/SEC/EX/X>|mat <key|preset|all>|rules <flags|power|config|geometry|galvanic|thresholds>|permit <csv|--from-diff>|intent "<goal>"|priority [--top=5]|cli|selftest]',
    'NOTES|Live state machine inspecting git/permit/quarantine/48sv/doc-drift/latest EXAM run; material DB (`help mat`) & EXAM IR rules (`help rules`); zero-quarantine permit pre-calculator.',
  ].join('\n'),

  diagnose: [
    'TOOL|diagnose (EXAM Auto-Root-Cause & Exact Code-Direct Prescription Engine — TLX1_RX)',
    'USAGE|flow diagnose [<runId>|--latest] [--unit=U] [--subview=N] [--tier=A|B|all] [--engine=EX..] [--part=substr] [--top=10] [--offset=N] [--compact|--verbose] | selftest',
    'NOTES|Auto-compiled on every non-PASS EXAM run (/tmp/tlx_runs/<runId>/prescription.json): 5-tier AST/template/pose/JSON/Stage-2 source trace + cascade collapse + exact fix directive.',
  ].join('\n'),

  forge: [
    'TOOL|forge (Universal Phase Introspection & Deterministic 3D CAD Space Scaffolder)',
    'USAGE|flow forge inspect --phase=<original|mirai_2028|sensor_fab|standalone|existing> [--unit=U]',
    'USAGE|flow forge create --phase=<P> --slug=<slug> --title="<Title>" [--title-ja="<日本語>"] [--subtitle="<Sub>"] [--profile=mechanical_passive|mechatronics] [--bus-v=V] [--parts-spec="<csv|json>"] [--dry-run]',
    'NOTES|0-LLM-tok deterministic boilerplate/UI/manifest/JSON/studio/schematic/seated-3D-space scaffolder with automatic catalog/tsc/validate/health/doc sync, atomic rollback, and @FLOW_SLOT AI handoff.',
  ].join('\n'),

  export: [
    'TOOL|export (SEC-05 Confined Pure-Node STL / GLB / STEP CAD Manufacturing Exporter)',
    'USAGE|flow export --unit=<U> [--subview=N] [--quality=ultra|high|standard|standard_lite] [--format=stl|glb|step] --out=<path>',
    'NOTES|Exports world-space 3D CAD geometry directly to binary STL, glTF 2.0 binary GLB, or ISO-10303-21 AP214 STEP. Enforces SEC-05 realpath confinement (blocks .. traversal, symlinks, and .git/.env).',
  ].join('\n'),

  status: [
    'TOOL|status (1-Shot <250ms / <=520tok Cold-Start Environment, Security, VM, DAG, SubViews & 21-Unit Health Snapshot)',
    'USAGE|flow status [--unit=U [--subview=N]] [--refresh-health] [--raw] | flow status --refresh-health --all',
    'NOTES|Refresh changed source rows or one explicit target. Use --all after shared CAD changes. --raw includes per-unit rows.',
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
    'TOOL|security (FLOW Security 13-Layer Fortress + 53-Attack Red-Team Oracle + Keyless OIDC/Sigstore + Containment)',
    'USAGE|flow security audit [--full] [--policy=P] | selftest | recover [--agent=ID] [--allow-dirty] | sandbox-selftest | attest-status | verify-oidc <file> [--bundle=F]',
    'LAYERS|SEC-01 Secrets+Entropy | SEC-02 Chained Receipt+OIDC/Sigstore+Ed25519 | SEC-03 PI/Bidi/TLX11-Spoof | SEC-04 Sandbox+env-i | SEC-05 Realpath | SEC-06 SupplyChain+.git/config+6-Bins | SEC-07 SAST | SEC-08 AntiCheat+Salami+CoreImmutable | SEC-09 AuditLedger | SEC-10 Permit+Quarantine | SEC-11 Hygiene | SEC-12 53-Attack Oracle | SEC-13 Macro+V11Cert Guard',
  ].join('\n'),

  exam: [
    'TOOL|exam (THE LAST EXAM V1.1 — 12 Pillars / 48 Engines / 1,080 Fixed Tests / 48 Real Solvers / 28 Cross-Locks)',
    'USAGE|flow exec exam setup | setup --verify-only | selftest | cert-status [--unit=U [--subview=N]] | cert-verify --unit=U [--subview=N] | --unit=U [--subview=N] [--check] | --all-units | --project=<exam.project.json> | --playground=<f.tlx11.json> | list',
    'QUERY|flow exec exam query <id> [--status=FAIL,WARN] [--engine=EX05,EX21] [--part=<text>] [--test=T062,T068] [--limit=20] [--json]. Use --limit=0 for all. JSON sends NDJSON to stdout and counts to stderr.',
    'SUBVIEW|For multi-exhibit `original`, `--subview=1` (or omitted) keys `original.v1_1.cert.json`; `--subview=2+` isolates parts/RAY_PRESETS/EX22 and keys `original_sv<N>.v1_1.cert.json`.',
    'MODES|CAD_PROXY (3D showcase units) vs REAL_ARTIFACT (--project=<exam.project.json> real STEP/KiCad/SPICE/RTL; missing artifacts reported honestly).',
    'OUTPUT|--check runs a local EXAM with scoped runtime validation and no certificate/deployment writes. Failed runs report measured causes and the full report path. Use --verbose --raw for detailed output.',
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
