/**
 * FLOW V1 OS — AI-Native FLOW1 Wire Protocol, BPE Token Estimator & FLOW-BUDGET Hard Governor
 * Guarantees every AI command stays strictly within its token budget while spilling full raw logs
 * to the agent's isolated workspace with exact line-slice retrieval pointers.
 */

import fs from 'node:fs';
import path from 'node:path';
import { atomicWriteSync } from './kernel_config.mjs';

const TOKEN_SEGMENT_RX =
  /([ \t]+)|(\r?\n+)|([0-9]+)|([A-Za-z_][A-Za-z0-9_]*)|([ぁ-んァ-ヶー]+)|([一-龯々〆ヵヶ]+)|([、。「」『』（）【】・＆：；！？％±×÷＝〜～]+)|([{}[\]():;,.'"=<>!+\-*/\\|&^%$#@~`?]+)|(\S)/g;

function countAsciiIdentTokens(word) {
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

const PRIORITY_TIER1_RX = /^(?:FLOW1\||TLX11?\||V11_SEAL\||V11_CERT\||X_SUM\||RX_SUM\||RX_STEP1\||FORGE_SLOT\||FORGE_NEXT\||CHAIN\||S\|)/;
const PRIORITY_TIER2_RX = /^(?:RX\||RX_CODE(?:_REF)?\||RX_SNIP\||RX_FIX\||RX_MORE\||X\|)/;

/**
 * Enforce hard BPE token budget on stdout text with priority-aware head+tail preservation.
 * Preserves critical wire headers/prescriptions/tails (`FLOW1|`, `TLX1|`, `V11_SEAL|`, `X_SUM|`,
 * `RX_*|`, `FORGE_SLOT|`, `CHAIN|`, `S|`) first, spilling verbose middle `P|`/`E|`/`F|` lines
 * to `<agentWs>/spill_<cmd>_<ts>.log` with exact `flow slice` retrieval pointers.
 */
export function enforceFlowBudget(text, {
  cmd = 'exec',
  budgetTokens = 350,
  agentWs = '/tmp/flow_ws/default',
  rawBaselineTokens = null,
} = {}) {
  const fullText = String(text ?? '');
  const fullTokens = estimateTokens(fullText);
  if (budgetTokens <= 0 || fullTokens <= budgetTokens) {
    return {
      text: fullText,
      emittedTokens: fullTokens,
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
  const reserve = 42; // space for spill footer + optional omission marker
  const target = Math.max(60, budgetTokens - reserve);
  const lineToks = lines.map((l) => estimateTokens(l + '\n'));

  const selected = new Set();
  let accTok = 0;

  const tryAdd = (idx) => {
    if (selected.has(idx)) return true;
    const lt = lineToks[idx];
    if (accTok + lt > target && selected.size >= 2) return false;
    selected.add(idx);
    accTok += lt;
    return true;
  };

  // Check if output contains structured priority wire records (EXAM / FORGE / FLOW1)
  const hasPriorityRecords = lines.some((l) => PRIORITY_TIER1_RX.test(l) || PRIORITY_TIER2_RX.test(l));

  if (hasPriorityRecords) {
    // Pass 1: Always preserve Tier-1 anchors (FLOW1|, TLX1|, V11_SEAL|, X_SUM|, RX_SUM|, RX_STEP1|, FORGE_SLOT|, CHAIN|, S|)
    if (lines.length > 0) tryAdd(0);
    for (let i = 0; i < lines.length; i++) {
      if (PRIORITY_TIER1_RX.test(lines[i])) tryAdd(i);
    }

    // Pass 2: Preserve Tier-2 records (`X|`, `RX|` cards atomically, `RX_MORE|`)
    let i = 0;
    while (i < lines.length) {
      if (selected.has(i)) { i++; continue; }
      if (lines[i].startsWith('RX|')) {
        // Group complete RX card atomically (RX| -> RX_CODE*/RX_SNIP* -> RX_FIX|)
        const card = [i];
        let j = i + 1;
        while (j < lines.length && /^(?:RX_CODE(?:_REF)?\||RX_SNIP\||RX_FIX\|)/.test(lines[j])) {
          card.push(j);
          if (lines[j].startsWith('RX_FIX|')) { j++; break; }
          j++;
        }
        const cardTok = card.reduce((s, idx) => s + lineToks[idx], 0);
        if (accTok + cardTok <= target) {
          for (const idx of card) {
            selected.add(idx);
            accTok += lineToks[idx];
          }
        }
        i = j;
        continue;
      }
      if (PRIORITY_TIER2_RX.test(lines[i])) tryAdd(i);
      i++;
    }

    // Pass 3: Fill any remaining budget sequentially from head (skipping middle P|/E|/F| only when full)
    for (let k = 0; k < lines.length; k++) {
      if (selected.has(k)) continue;
      if (accTok + lineToks[k] > target) continue;
      selected.add(k);
      accTok += lineToks[k];
    }
  } else {
    // Plain output: preserve head lines sequentially (and final tail line if it fits)
    for (let k = 0; k < lines.length; k++) {
      if (!tryAdd(k)) break;
    }
  }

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
    kept.push(lines[idx]);
    prev = idx;
  }

  const omittedCount = Math.max(0, lines.length - orderedIdx.length);
  const readStart = firstOmitted > 0 ? firstOmitted : Math.min(lines.length, orderedIdx.length + 1);
  const readEnd = Math.min(lines.length, Math.max(readStart, Math.min(lastOmitted > 0 ? lastOmitted : lines.length, readStart + 79)));
  const footer = `SPILL|omitted_lines=${omittedCount}|full_tok=${fullTokens}|budget=${budgetTokens}|read=flow slice ${spillPath} ${readStart}-${readEnd}`;
  const finalText = [...kept, footer].join('\n');
  return {
    text: finalText,
    emittedTokens: estimateTokens(finalText),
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
 */
export function recordTokenTelemetry(stateDir, entry) {
  const fp = path.join(stateDir, 'telemetry.json');
  let data = {
    schema: 'flow-telemetry/v1',
    updatedAt: null,
    totalCommands: 0,
    totalEmittedTokens: 0,
    totalEstimatedLegacyTokens: 0,
    totalSavedTokens: 0,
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
  const legacy = Math.max(emitted, Number(entry.legacyTokens || entry.rawTokens || emitted));
  const saved = Math.max(0, legacy - emitted);

  data.updatedAt = new Date().toISOString();
  data.totalCommands += 1;
  data.totalEmittedTokens += emitted;
  data.totalEstimatedLegacyTokens += legacy;
  data.totalSavedTokens += saved;
  if (entry.healAutoSolvedParts) {
    data.healRuns += 1;
    data.healAutoSolvedParts += Number(entry.healAutoSolvedParts || 0);
    data.healTierBParts += Number(entry.healTierBParts || 0);
  }

  const c = entry.cmd || 'unknown';
  if (!data.byCommand[c]) data.byCommand[c] = { count: 0, emitted: 0, saved: 0 };
  data.byCommand[c].count += 1;
  data.byCommand[c].emitted += emitted;
  data.byCommand[c].saved += saved;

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
