/**
 * FLOW OS 1.1 — Lazy Per-Exhibit Registry for Original Blueprint Studio (`originalSubView = 1..N`).
 * Falls back cleanly to declarative `ORIGINAL_EXHIBITS` metadata for any newly forged `sv2+` exhibit!
 */

import { getOriginalExhibitBySubView, OriginalExhibitSpec } from '../../units/original_exhibits';
import type { OriginalStudioDefinition } from './riimosE1Studio';

type StudioLoader = () => Promise<OriginalStudioDefinition>;

const ORIGINAL_STUDIO_LOADERS: Readonly<Record<number, StudioLoader>> = {
  1: () => import('./riimosE1Studio').then((m) => m.RIIMOS_E1_STUDIO_DEF),
  2: () => import('./kobotM20Studio').then((m) => m.KOBOT_M20_STUDIO_DEF),
  // @FLOW_FORGE:ORIGINAL_STUDIO_ENTRIES
};

function buildDeclarativeFallbackStudio(ex: OriginalExhibitSpec): OriginalStudioDefinition {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return {
    subView: ex.subView,
    badge: `ORIGINAL ${esc(ex.code)}`,
    ariaLabel: `Original 設計書 — ${esc(ex.title)}`,
    heading: `${esc(ex.title)} — Original 実機設計ブループリント`,
    subheading: `Exhibit ${esc(ex.code)} (${esc(ex.slug)}) ／ THE LAST EXAM V1.1 設計事前検証対応`,
    tabLabels: {
      principles: '設計概要・コンセプト',
      bom: '構成パーツ＆仕様',
      power_rl: '検証・ブループリント',
    },
    bomRows: [],
    principlesHtml: `
      <div class="orig-pillars">
        <div class="orig-pillar">
          <span class="orig-pillar-k">EXHIBIT ${esc(ex.code)}</span>
          <h3>${esc(ex.title)}</h3>
          <p>${esc(ex.tooltip)}</p>
        </div>
        <div class="orig-pillar">
          <span class="orig-pillar-k">BLUEPRINT DIR</span>
          <h3><code>${esc(ex.blueprintDir)}</code></h3>
          <p>パーツID接頭辞: <code>${esc(ex.idPrefix)}</code> ／ 認証キー: <code>${esc(ex.certKey)}</code></p>
        </div>
      </div>
    `,
    bomHtml: `
      <div class="orig-card">
        <h3>${esc(ex.title)} 構成パーツ一覧</h3>
        <p class="orig-muted">3Dビューポート上の各パーツをクリックすると、詳細な物理設計・寸法仕様・断面図が表示されます。</p>
        <p class="orig-note">ブループリント詳細: <code>${esc(ex.blueprintDir)}/README_BLUEPRINT.md</code></p>
      </div>
    `,
    powerRlHtml: `
      <div class="orig-card">
        <h3>THE LAST EXAM V1.1 検証・製造出力</h3>
        <p class="orig-muted">この展示モデルは <code>flow ship --unit=original --subview=${ex.subView} --full-exam</code> による48産業ソルバー・1,080項目検証および <code>flow export --unit=original --subview=${ex.subView} --format=stl|glb</code> に対応しています。</p>
      </div>
    `,
  };
}

export async function loadOriginalStudioDef(subView = 1): Promise<OriginalStudioDefinition> {
  const sv = Math.max(1, Math.trunc(subView || 1));
  const loader = ORIGINAL_STUDIO_LOADERS[sv];
  if (loader) {
    return loader();
  }
  const ex = getOriginalExhibitBySubView(sv);
  if (ex) {
    return buildDeclarativeFallbackStudio(ex);
  }
  return ORIGINAL_STUDIO_LOADERS[1]();
}
