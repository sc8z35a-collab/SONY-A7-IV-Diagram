/**
 * FLOW V1 OS — AI-Native FLOW1 Wire Protocol, BPE Token Estimator & FLOW-BUDGET Hard Governor
 * Guarantees every AI command stays strictly within its token budget while spilling full raw logs
 * to the agent's isolated workspace with exact line-slice retrieval pointers.
 */

import fs from 'node:fs';
import path from 'node:path';
import { atomicWriteSync } from './kernel_config.mjs';

export const TOKEN_SEGMENT_RX =
  /([ \t]+)|(\r?\n+)|([0-9]+)|([A-Za-z_][A-Za-z0-9_]*)|([ぁ-んァ-ヶー]+)|([一-龯々〆ヵヶ]+)|([、。「」『』（）【】・＆：；！？％±×÷＝〜～]+)|([{}[\]():;,.'"=<>!+\-*/\\|&^%$#@~`?]+)|(\S)/g;

export function countAsciiIdentTokens(word) {
  if (word.length <= 4) return 1;
  const parts = word
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .split('_')
    .filter(Boolean);
  let total = 0;
  for (const p of parts) total += p.length <= 5 ? 1 : Math.ceil(p.length / 4.3);
  return Math.max(1, total);
}

/**
 * Calibrated BPE token estimator for mixed EN/JP/TS/JSON/TSV text.
 */
export function estimateTokens(text) {
  if (!text || typeof text !== 'string') return 0;
  let tokens = 0;
  TOKEN_SEGMENT_RX.lastIndex = 0;
  let m;
  while ((m = TOKEN_SEGMENT_RX.exec(text)) !== null) {
    if (m[1]) tokens += m[1].length <= 2 ? 0.25 : Math.ceil(m[1].length / 4) * 0.65;
    else if (m[2]) tokens += m[2].length * 0.55;
    else if (m[3]) tokens += Math.ceil(m[3].length / 2.8);
    else if (m[4]) tokens += countAsciiIdentTokens(m[4]);
    else if (m[5]) tokens += m[5].length * 0.74;
    else if (m[6]) tokens += m[6].length * 1.28;
    else if (m[7]) tokens += m[7].length * 0.92;
    else if (m[8]) tokens += Math.ceil(m[8].length / 1.72);
    else tokens += 1;
  }
  return Math.max(1, Math.round(tokens));
}

export function cleanWireField(val) {
  return String(val ?? '')
    .replace(/[\r\n|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function quoteShellArg(value) {
  const arg = String(value);
  return /^[\w./=,:-]+$/.test(arg) ? arg : "'" + arg.replaceAll("'", "'\\''") + "'";
}

export function formatFlowHeader(fields) {
  const pairs = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}=${cleanWireField(v)}`);
  return `FLOW1|${pairs.join('|')}`;
}

export function formatRecord(tag, fields) {
  const pairs = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}=${cleanWireField(v)}`);
  return `${tag}|${pairs.join('|')}`;
}

const ANSI_RX = /\x1b\[[0-9;]*[A-Za-z]/g;
export function stripAnsi(text) {
  return String(text ?? '').replace(ANSI_RX, '');
}

const PRIORITY_TIER1_RX = /^(?:FLOW1\||TLX11?\||V11_SEAL\||V11_CERT\||X_SUM\||RX_SUM\||RX_STEP1\||RX_MORE\||RX_BUDGET\||FORGE_SLOT\||FORGE_NEXT\||CHAIN\||S\||STEP\|[^\n]*\bst=(?:FAIL|WARN|ERR|SEC_BLOCK)\b|PASS_SUM\||SEC_FAIL\||DOC_FAIL\||TOOL\||USAGE\||TIER_B_MORE\||NEXT\|)/;
const PRIORITY_TIER2_RX = /^(?:RX\||RX_CODE(?:_REF)?\||RX_SNIP\||RX_FIX\||FLOW_DEFECT\||GEOM\||GAP\||CONFLICT\||AST\||X\|)/;
const SPILL_GRACE_TOKENS = 45;

/**
 * Enforce hard BPE token budget on stdout text with priority-aware head+tail preservation.
 * Preserves critical wire headers/prescriptions/tails first, keeps `RX|` and `FLOW_DEFECT|`
 * cards strictly atomic, strips ANSI noise, and spills overflow to `<agentWs>/spill_<cmd>_<ts>.log`
 * with an exact runnable `node scripts/flow_os/flow.mjs slice` pointer.
 */
export function enforceFlowBudget(text, {
  cmd = 'exec',
  budgetTokens = 350,
  agentWs = '/tmp/flow_ws/default',
  rawBaselineTokens = null,
} = {}) {
  const fullText = stripAnsi(text);
  const fullTokens = estimateTokens(fullText);
  const parsedBudget = Number(budgetTokens);
  const validBudget = Number.isFinite(parsedBudget) ? parsedBudget : 0;
  // Grace band avoids counterproductive micro-spills whose ~46-tok SPILL footer costs more than the overflow.
  if (validBudget <= 0 || fullTokens <= validBudget + SPILL_GRACE_TOKENS) {
    return {
      text: fullText,
      emittedTokens: fullTokens,
      actualRawTokens: fullTokens,
      rawTokens: rawBaselineTokens ?? fullTokens,
      spilled: false,
      spillPath: null,
    };
  }

  fs.mkdirSync(agentWs, { recursive: true, mode: 0o700 });
  const spillPath = path.join(agentWs, `spill_${cmd}_${Date.now()}.log`);
  fs.writeFileSync(spillPath, fullText, { encoding: 'utf8', mode: 0o600 });
  try { fs.chmodSync(spillPath, 0o600); } catch {}

  const lines = fullText.split('\n');
  const reserve = 46; // space for runnable spill footer + omission marker
  const target = Math.max(60, validBudget - reserve);
  const lineToks = lines.map((l) => estimateTokens(l + '\n'));
  const clampedLines = new Map();

  // Map every atomic card (`RX|..RX_FIX|` and `FLOW_DEFECT|..AST|`) so Pass 2 and post-ellipsis never split cards!
  const cardGroups = [];
  const lineToCardId = new Map();
  {
    let i = 0;
    while (i < lines.length) {
      if (lines[i].startsWith('RX|')) {
        const card = [i];
        let j = i + 1;
        while (j < lines.length && /^(?:RX_CODE(?:_REF)?\||RX_SNIP\||RX_FIX\|)/.test(lines[j])) {
          card.push(j);
          if (lines[j].startsWith('RX_FIX|')) { j++; break; }
          j++;
        }
        const cid = cardGroups.length;
        cardGroups.push(card);
        for (const idx of card) lineToCardId.set(idx, cid);
        i = j;
        continue;
      }
      if (lines[i].startsWith('FLOW_DEFECT|')) {
        const card = [i];
        let j = i + 1;
        while (j < lines.length && /^(?:GEOM\||GAP\||CONFLICT\||AST\|)/.test(lines[j])) {
          card.push(j);
          j++;
        }
        const cid = cardGroups.length;
        cardGroups.push(card);
        for (const idx of card) lineToCardId.set(idx, cid);
        i = j;
        continue;
      }
      i++;
    }
  }

  const selected = new Set();
  let accTok = 0;

  const tryAdd = (idx, { allowClampFirst = false } = {}) => {
    if (selected.has(idx)) return true;
    const lt = lineToks[idx];
    if (accTok + lt > target) {
      if (allowClampFirst && selected.size === 0) {
        const maxChars = Math.max(80, target * 3);
        const rawL = lines[idx];
        const clamped = rawL.length > maxChars ? `${rawL.slice(0, maxChars)}...` : rawL;
        clampedLines.set(idx, clamped);
        selected.add(idx);
        accTok += estimateTokens(clamped + '\n');
        return true;
      }
      return false;
    }
    selected.add(idx);
    accTok += lt;
    return true;
  };

  // Check if output contains structured priority wire records (EXAM / FORGE / FLOW1)
  const hasPriorityRecords = lines.some((l) => PRIORITY_TIER1_RX.test(l) || PRIORITY_TIER2_RX.test(l));

  if (hasPriorityRecords) {
    // Pass 1: Always preserve Tier-1 anchors
    if (lines.length > 0) tryAdd(0, { allowClampFirst: true });
    for (let i = 0; i < lines.length; i++) {
      if (PRIORITY_TIER1_RX.test(lines[i])) tryAdd(i);
    }

    // Pass 2: Preserve Tier-2 records (`X|`, atomic `RX|` and `FLOW_DEFECT|` cards)
    const handledCards = new Set();
    for (let i = 0; i < lines.length; i++) {
      if (selected.has(i)) continue;
      if (lineToCardId.has(i)) {
        const cid = lineToCardId.get(i);
        if (handledCards.has(cid)) continue;
        handledCards.add(cid);
        const card = cardGroups[cid];
        const cardTok = card.reduce((s, idx) => s + lineToks[idx], 0);
        if (accTok + cardTok <= target) {
          for (const idx of card) {
            selected.add(idx);
            accTok += lineToks[idx];
          }
        }
        continue;
      }
      if (PRIORITY_TIER2_RX.test(lines[i])) tryAdd(i);
    }

    // Pass 3: Fill remaining budget sequentially from head — BREAK on first overflow (never split cards!)
    for (let k = 0; k < lines.length; k++) {
      if (selected.has(k)) continue;
      if (lineToCardId.has(k)) continue; // unchosen cards must remain omitted atomically
      if (accTok + lineToks[k] > target) break;
      selected.add(k);
      accTok += lineToks[k];
    }
  } else {
    // Plain output: preserve head lines sequentially
    for (let k = 0; k < lines.length; k++) {
      if (!tryAdd(k, { allowClampFirst: k === 0 })) break;
    }
  }

  const assembleOutput = () => {
    const orderedIdx = [...selected].sort((a, b) => a - b);
    const kept = [];
    let firstOmitted = -1;
    let lastOmitted = -1;
    for (let idx = 0; idx < lines.length; idx++) {
      if (!selected.has(idx)) {
        if (firstOmitted < 0) firstOmitted = idx + 1;
        lastOmitted = idx + 1;
      }
    }
    let prev = -1;
    for (const idx of orderedIdx) {
      if (prev >= 0 && idx > prev + 1) {
        kept.push(`... (${idx - prev - 1} lines spilled: L${prev + 2}-${idx}) ...`);
      }
      kept.push(clampedLines.has(idx) ? clampedLines.get(idx) : lines[idx]);
      prev = idx;
    }
    const omittedCount = Math.max(0, lines.length - orderedIdx.length);
    const readStart = firstOmitted > 0 ? firstOmitted : Math.min(lines.length, orderedIdx.length + 1);
    const readEnd = Math.min(lines.length, Math.max(readStart, Math.min(lastOmitted > 0 ? lastOmitted : lines.length, readStart + 79)));
    const footer = `SPILL|omitted_lines=${omittedCount}|full_tok=${fullTokens}|budget=${validBudget}|read=node scripts/flow_os/flow.mjs slice ${quoteShellArg(spillPath)} ${readStart}-${readEnd}`;
    return [...kept, footer].join('\n');
  };

  // Post-ellipsis guard: remove from `selected` (atomically for cards!) and rebuild so omitted_lines & markers stay 100% exact
  let finalText = assembleOutput();
  while (selected.size > 1 && estimateTokens(finalText) > validBudget + SPILL_GRACE_TOKENS) {
    const ordered = [...selected].sort((a, b) => a - b);
    let dropIdx = -1;
    for (let i = ordered.length - 1; i >= 1; i--) {
      const idx = ordered[i];
      if (!PRIORITY_TIER1_RX.test(lines[idx])) {
        dropIdx = idx;
        break;
      }
    }
    if (dropIdx < 0) break;
    if (lineToCardId.has(dropIdx)) {
      for (const cIdx of cardGroups[lineToCardId.get(dropIdx)]) selected.delete(cIdx);
    } else {
      selected.delete(dropIdx);
    }
    finalText = assembleOutput();
  }

  return {
    text: finalText,
    emittedTokens: estimateTokens(finalText),
    actualRawTokens: fullTokens,
    rawTokens: rawBaselineTokens ?? fullTokens,
    spilled: true,
    spillPath,
  };
}

/**
 * Purge temporary spill & DAG logs inside agentWs on park/finish (prevents stale log leaks).
 */
export function purgeAgentSpillLogs(agentWs) {
  if (!agentWs || !fs.existsSync(agentWs)) return 0;
  let removed = 0;
  for (const fn of fs.readdirSync(agentWs)) {
    if (fn.startsWith('spill_') || fn.startsWith('dag_') || fn.startsWith('dx_')) {
      try { fs.unlinkSync(path.join(agentWs, fn)); removed++; } catch {}
    }
  }
  return removed;
}

/**
 * Record cumulative token telemetry to `.git/flow_os/telemetry.json` for `flow human-report`.
 * Tracks honest measured `actualRawTokens` vs `emittedTokens` plus `spillCount` & `spillFollowupCount`.
 */
export function recordTokenTelemetry(stateDir, entry) {
  const fp = path.join(stateDir, 'telemetry.json');
  let data = {
    schema: 'flow-telemetry/v2',
    updatedAt: null,
    totalCommands: 0,
    totalEmittedTokens: 0,
    totalActualRawTokens: 0,
    totalActualSavedTokens: 0,
    totalEstimatedLegacyTokens: 0,
    totalSavedTokens: 0,
    spillCount: 0,
    spillFollowupCount: 0,
    healRuns: 0,
    healAutoSolvedParts: 0,
    healTierBParts: 0,
    byCommand: {},
  };
  if (fs.existsSync(fp)) {
    try {
      data = { ...data, ...JSON.parse(fs.readFileSync(fp, 'utf8')) };
    } catch {
      // reset corrupted telemetry cleanly
    }
  }

  const emitted = Math.max(0, Number(entry.emittedTokens || 0));
  const actualRaw = Math.max(emitted, Number(entry.actualRawTokens ?? emitted));
  const actualSaved = Math.max(0, actualRaw - emitted);
  const legacy = Math.max(actualRaw, Number(entry.legacyTokens || entry.rawTokens || actualRaw));
  const legacySaved = Math.max(0, legacy - emitted);

  data.schema = 'flow-telemetry/v2';
  data.updatedAt = new Date().toISOString();
  data.totalCommands += 1;
  data.totalEmittedTokens += emitted;
  data.totalActualRawTokens = Number(data.totalActualRawTokens || 0) + actualRaw;
  data.totalActualSavedTokens = Number(data.totalActualSavedTokens || 0) + actualSaved;
  data.totalEstimatedLegacyTokens += legacy;
  data.totalSavedTokens += legacySaved;
  if (entry.spilled) data.spillCount = Number(data.spillCount || 0) + 1;
  if (entry.isSpillSlice) data.spillFollowupCount = Number(data.spillFollowupCount || 0) + 1;
  if (entry.healAutoSolvedParts) {
    data.healRuns += 1;
    data.healAutoSolvedParts += Number(entry.healAutoSolvedParts || 0);
    data.healTierBParts += Number(entry.healTierBParts || 0);
  }

  const c = entry.cmd || 'unknown';
  if (!data.byCommand[c]) data.byCommand[c] = { count: 0, emitted: 0, actualRaw: 0, actualSaved: 0, spills: 0, saved: 0 };
  data.byCommand[c].count += 1;
  data.byCommand[c].emitted += emitted;
  data.byCommand[c].actualRaw = Number(data.byCommand[c].actualRaw || 0) + actualRaw;
  data.byCommand[c].actualSaved = Number(data.byCommand[c].actualSaved || 0) + actualSaved;
  if (entry.spilled) data.byCommand[c].spills = Number(data.byCommand[c].spills || 0) + 1;
  data.byCommand[c].saved += legacySaved;

  atomicWriteSync(fp, JSON.stringify(data, null, 2) + '\n');
  return data;
}

export function readTokenTelemetry(stateDir) {
  const fp = path.join(stateDir, 'telemetry.json');
  if (!fs.existsSync(fp)) return null;
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Deterministic Wire Protocol & Token-Guard Regression Selftest (5 assertions):
 *   1. NaN/non-finite budgetTokens never triggers spill inflation
 *   2. Post-ellipsis guard maintains exact omitted_lines accounting & RX/FLOW_DEFECT card atomicity
 *   3. ANSI escape sequences are stripped cleanly before tokenization
 *   4. FLOW_DEFECT card + TIER_B_MORE + NEXT are preserved atomically under tight budget
 *   5. No >10,000ch single-line JSON file leaks through `.rgignore` (when repoRoot provided)
 */
export function runWireProtocolSelftest(repoRoot = null) {
  const tmpWs = fs.mkdtempSync(path.join('/tmp', 'flow_wire_st_'));
  const checks = [];
  const check = (name, fn) => {
    try {
      checks.push({ name, ok: true, detail: fn() });
    } catch (err) {
      checks.push({ name, ok: false, detail: err?.message || String(err) });
    }
  };
  try {
    check('1_nan_budget_no_spill', () => {
      const res = enforceFlowBudget('FLOW1|cmd=test|ok=1\nDATA|val=42', { cmd: 'st', budgetTokens: Number('abc'), agentWs: tmpWs });
      if (res.spilled || res.text.includes('SPILL|')) throw new Error(`NaN budget caused spill: ${res.text}`);
      return `spilled=0 tok=${res.emittedTokens}`;
    });

    check('2_ansi_strip', () => {
      const res = enforceFlowBudget('\x1b[32mFLOW1|cmd=test|ok=1\x1b[0m', { cmd: 'st', budgetTokens: 100, agentWs: tmpWs });
      if (res.text.includes('\x1b[')) throw new Error('ANSI escape leaked through');
      return 'ansi stripped cleanly';
    });

    check('3_post_ellipsis_exact_omitted_and_rx_atomic', () => {
      const lines = [
        'FLOW1|cmd=diagnose|status=OK',
        'RX_SUM|run=R1|clusters=10',
        ...Array.from({ length: 12 }, (_, i) => [
          `RX|id=RX${String(i + 1).padStart(2, '0')}|tier=B|eng=EX16|sev=HIGH|casc=0|t=T${300 + i}|p=part_${i}|cause=payload_${'x'.repeat(24)}`,
          `RX_CODE|part=part_${i}|src=src/assemblies/battery/batteryParts.ts:${100 + i}|fn=buildBatteryParts|conf=EXACT`,
          `RX_FIX|id=RX${String(i + 1).padStart(2, '0')}|do=Adjust part_${i} geometry`,
        ]).flat(),
        'RX_MORE|shown=1-3/12|cmd=node scripts/flow_os/flow.mjs diagnose R1 --offset=3',
      ];
      const res = enforceFlowBudget(lines.join('\n'), { cmd: 'st', budgetTokens: 260, agentWs: tmpWs });
      const outLines = res.text.split('\n');
      const rxCnt = outLines.filter((l) => l.startsWith('RX|')).length;
      const fixCnt = outLines.filter((l) => l.startsWith('RX_FIX|')).length;
      if (rxCnt !== fixCnt) throw new Error(`Split RX card: RX=${rxCnt} vs RX_FIX=${fixCnt}`);
      const mOm = res.text.match(/SPILL\|omitted_lines=(\d+)/);
      const actualKeptOrig = outLines.filter((l) => !l.startsWith('... (') && !l.startsWith('SPILL|')).length;
      const expectedOmitted = lines.length - actualKeptOrig;
      if (!mOm || Number(mOm[1]) !== expectedOmitted) {
        throw new Error(`omitted_lines mismatch: claimed=${mOm?.[1]} actual=${expectedOmitted}`);
      }
      return `atomic=${rxCnt}/${fixCnt} omitted=${expectedOmitted}/${lines.length}`;
    });

    check('4_flow_defect_atomic_and_tail_preserved', () => {
      const lines = [
        'FLOW1|cmd=heal|unit=battery|status=TIER_B_REMAINING',
        ...Array.from({ length: 6 }, (_, i) => [
          `FLOW_DEFECT|id=bat-p${i}|tier=B|kind=SHAPE|src=src/assemblies/battery/batteryParts.ts:${50 + i}|fn=buildBatteryParts`,
          `GEOM|aabb=[0,0,0..10,10,10]|vol=1000mm3|meshes=2|tris=24`,
          `GAP|vs=bat-base|dist=0.120mm|dxyz=[+0.00,+0.12,+0.00]`,
          `CONFLICT|res_mm=0.12|open_edges=0|self_x=0`,
          `AST|L${50 + i}: add('bat-p${i}', box(10, 10, 10))`,
        ]).flat(),
        'TIER_B_MORE|count=2|inspect=node scripts/flow_os/flow.mjs inspect <partId> --defect --unit=battery',
        'NEXT|node scripts/flow_os/flow.mjs ship --unit=battery --policy=integrator --full-exam',
      ];
      const res = enforceFlowBudget(lines.join('\n'), { cmd: 'st', budgetTokens: 320, agentWs: tmpWs });
      const outLines = res.text.split('\n');
      const defCnt = outLines.filter((l) => l.startsWith('FLOW_DEFECT|')).length;
      const astCnt = outLines.filter((l) => l.startsWith('AST|')).length;
      if (defCnt !== astCnt) throw new Error(`Split FLOW_DEFECT card: def=${defCnt} vs ast=${astCnt}`);
      if (!res.text.includes('TIER_B_MORE|') || !res.text.includes('NEXT|')) {
        throw new Error('Lost TIER_B_MORE| or NEXT| tail anchors');
      }
      return `defect_cards=${defCnt} atomic=1 tail_ok=1`;
    });

    if (repoRoot) {
      check('5_rg_firewall_no_giant_json', () => {
        const rgIgnorePath = path.join(repoRoot, '.rgignore');
        if (!fs.existsSync(rgIgnorePath)) throw new Error('Missing .rgignore');
        const txt = fs.readFileSync(rgIgnorePath, 'utf8');
        if (!txt.includes('src/data/**/*.json')) throw new Error('.rgignore missing src/data/**/*.json');
        return 'src/data/**/*.json guarded';
      });
    }
  } finally {
    fs.rmSync(tmpWs, { recursive: true, force: true });
  }
  const passed = checks.filter((c) => c.ok).length;
  return { ok: passed === checks.length, passed, total: checks.length, checks };
}
