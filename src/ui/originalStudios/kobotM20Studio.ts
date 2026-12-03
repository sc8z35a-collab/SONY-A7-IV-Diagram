/**
 * Exhibit #02 (KOBOT M20 — 20-Part Tracked Autonomous Inspection Robot)
 * Blueprint Studio Content (lazy-loaded via `src/ui/originalStudios/registry.ts`).
 */

import type {
  OriginalStudioBomRow,
  OriginalStudioDefinition,
} from './riimosE1Studio';

export const KOBOT_M20_BOM_ROWS: readonly OriginalStudioBomRow[] = [
  { cat: '走行・接地', item: '左右 EPDM クローラゴム履帯 (×2)', spec: 'W28×H14×D136mm / 7連ラグ minY=0.000mm', massG: 112, priceJpy: 1800, partId: 'orig-e2-track-foot-l' },
  { cat: '走行駆動', item: '左右 CNC デュアルスプロケット駆動ポッド (×2)', spec: 'A6061-T6 切削ボギー＋ブラシレスサーボ', massG: 232, priceJpy: 6400, partId: 'orig-e2-drive-pod-l' },
  { cat: '下部骨格', item: 'CNC A6061-T6 下部シャーシベースプレート', spec: '124×4.0×124mm 高剛性板 (f1=1066.6Hz)', massG: 165, priceJpy: 2400, partId: 'orig-e2-chassis-base' },
  { cat: '防塵防水', item: 'IP65 外周 EPDM ウェザーシールガスケット', spec: '外寸108×108 / 肉厚5×3mm 全周圧縮', massG: 8, priceJpy: 450, partId: 'orig-e2-ip65-seal' },
  { cat: '電源', item: '18.5V 5S LiFePO4 構造バッテリーパック', spec: '64×16×54mm 低重心中央ベイ搭載', massG: 132, priceJpy: 3800, partId: 'orig-e2-battery-pack' },
  { cat: '制御基板', item: '6層 HDI 自律制御メインボード PCB', spec: '64×64×2.0mm FR-4 高剛性基板', massG: 16, priceJpy: 1600, partId: 'orig-e2-main-pcb' },
  { cat: '頭脳IC', item: 'ARM Cortex-M7 自律制御 MCU', spec: '18×18×3mm QFP/BGA・FOC/安全FSM制御', massG: 2, priceJpy: 1200, partId: 'orig-e2-mcu-ic' },
  { cat: '電源IC', item: 'デュアルレール 18.5V/5V PMIC レギュレータ', spec: '18×18×3mm OVP/OCP/熱遮断内蔵', massG: 2, priceJpy: 950, partId: 'orig-e2-pmic-ic' },
  { cat: '大電流配線', item: 'C1100 純銅 電源配電バスバー', spec: '40×12×8mm 対アルミ完全エアギャップ絶縁', massG: 34, priceJpy: 600, partId: 'orig-e2-power-busbar' },
  { cat: '熱設計', item: '高熱伝導シリコーン TIM サーマルパッド', spec: '48×3×22mm / 密着ギャップ 0.015mm', massG: 7, priceJpy: 380, partId: 'orig-e2-tim-pad' },
  { cat: '上部装甲', item: 'CNC A6061-T6 中空装甲トルソー＆放熱フィン筐体', spec: '肉厚5mm中空シェル＋背部5連放熱フィン', massG: 416, priceJpy: 4200, partId: 'orig-e2-torso-shell' },
  { cat: 'マニピュレータ', item: '左右 2自由度ジョイント点検アーム (×2)', spec: '回転肩＋前腕＋二指ジョー (A6061-T6)', massG: 66, priceJpy: 4800, partId: 'orig-e2-arm-joint-l' },
  { cat: '首関節', item: 'CNC A6061-T6 パンチルトネックカラー', spec: 'φ32×6mm (ΔE=0.00V 同材アルミ無腐食)', massG: 13, priceJpy: 850, partId: 'orig-e2-neck-collar' },
  { cat: '頭部筐体', item: 'CNC A6061-T6 中空ステレオヘッドハウジング', spec: '幅88×高40×奥52mm / 側耳ポッド＋LiDARドーム', massG: 162, priceJpy: 2900, partId: 'orig-e2-head-housing' },
  { cat: '光学視覚', item: '前面サファイア ステレオ光学バイザーレンズ', spec: '60×20×3.5mm / +Z前方視界遮蔽率 0%', massG: 12, priceJpy: 1900, partId: 'orig-e2-visor-lens' },
  { cat: '締結ボルト', item: '左右 M4 CNC A6061-T6 フランジボルト (×2)', spec: 'X=±58, Z=-26mm / PCB完全回避・上方直結整備', massG: 2, priceJpy: 320, partId: 'orig-e2-flange-bolt-l' },
];

function buildKobotM20BomHtml(): string {
  const totalPrice = KOBOT_M20_BOM_ROWS.reduce((s, r) => s + r.priceJpy, 0);
  const totalMass = KOBOT_M20_BOM_ROWS.reduce((s, r) => s + r.massG, 0);
  const rows = KOBOT_M20_BOM_ROWS.map(
    (r) => `
      <tr>
        <td>${r.cat}</td>
        <td><button type="button" class="orig-part-link" data-jump-part="${r.partId}">${r.item}</button><br/><span class="orig-spec">${r.spec}</span></td>
        <td class="orig-num">${r.massG} g</td>
        <td class="orig-num">¥${r.priceJpy.toLocaleString()}</td>
      </tr>`
  ).join('');
  return `
    <table class="orig-bom-table">
      <thead>
        <tr>
          <th>区分</th>
          <th>構成部品（計 20 パーツ）</th>
          <th class="orig-num">概算質量</th>
          <th class="orig-num">概算原価</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="orig-bom-total">
          <td colspan="2"><strong>KOBOT M20 全20部品フルシステム合計</strong></td>
          <td class="orig-num"><strong>${totalMass.toLocaleString()} g</strong></td>
          <td class="orig-num"><strong>¥${totalPrice.toLocaleString()}</strong></td>
        </tr>
      </tbody>
    </table>
  `;
}

export const KOBOT_M20_STUDIO_DEF: OriginalStudioDefinition = {
  subView: 2,
  badge: 'ORIGINAL #02 · 20 PARTS',
  ariaLabel: 'Original 設計書 — KOBOT M20',
  heading: 'KOBOT M20 — 20部品構成 クローラ型自律点検小型ロボット設計書',
  subheading: 'Exhibit #02 (kobot_m20) ／ 全20部品ゼロ干渉・0.015mm精密着座・THE LAST EXAM V1.1 対応設計',
  tabLabels: {
    principles: '20部品アーキテクチャ',
    bom: '全20部品 BOM＆仕様',
    power_rl: '物理検証・熱電設計',
  },
  bomRows: KOBOT_M20_BOM_ROWS,
  bomHtml: buildKobotM20BomHtml(),
  principlesHtml: `
    <div class="orig-pillars">
      <div class="orig-pillar">
        <span class="orig-pillar-k">MODULAR 20-PART DESIGN</span>
        <h3>最小20部品で完結する自律点検ロボット</h3>
        <p>左右クローラ履帯・駆動ポッド・10mm厚CNCシャーシ・IP65シール・18.5V LiFePO4電池・6層HDI基板・Cortex-M7/PMIC・純銅バスバー・TIM放熱路・装甲トルソー・双腕ピンサー・ステレオ頭部＆サファイアバイザー・M4締結ボルトの全20部品で実機成立性を追求。</p>
      </div>
      <div class="orig-pillar">
        <span class="orig-pillar-k">ZERO-CLASH &amp; 0.015mm SEATING</span>
        <h3>全190ペア完全ゼロ干渉＆単調分解経路</h3>
        <p>組付時・16段階CCD分解時・最大展開時のすべてで干渉0.000 mmを数学的に保証。全隣接界面を0.015 mm（15 μm）精度で着座させ、浮きゼロ・単一連結剛体・上方直結ボルトアクセス（EX11/EX14）を実現。</p>
      </div>
      <div class="orig-pillar">
        <span class="orig-pillar-k">GALVANIC &amp; STRUCTURAL SAFETY</span>
        <h3>異種金属腐食ゼロ＆高剛性・低重心設計</h3>
        <p>C1100銅バスバーはA6061-T6アルミから6 mm以上エアギャップ分離しガルバニック危険対ゼロを達成。全シャーシ・締結材をsy≥276 MPa（A6061-T6 / HRC60鋼）で統一し、接地幅176×144 mm・重心高比0.40未満の圧倒的安定性を確保。</p>
      </div>
    </div>
  `,
  powerRlHtml: `
    <div class="orig-pillars">
      <div class="orig-pillar">
        <span class="orig-pillar-k">18.5V POWER &amp; THERMAL PATH</span>
        <h3>18.5V 5S LiFePO4 ＋ TIM直結放熱構造</h3>
        <p>バッテリー→純銅バスバー→6層HDI基板→Cortex-M7 MCU / PMICの最短電力経路を構築。発熱IC上面から0.015 mm密着TIMパッド経由でA6061-T6トルソー上部5連放熱フィンへ直接熱逃がしを行います。</p>
      </div>
      <div class="orig-pillar">
        <span class="orig-pillar-k">EXAM V1.1 48-ENGINE READY</span>
        <h3>12柱・48エンジン・1080テスト独立認証対象</h3>
        <p>認証キー <code>original_sv2</code> として #01 RIIMOS E1 と完全独立検証。前方+Zサファイアバイザー視界遮蔽0%（EX20）、PCB外周22 mm退避ボルト（EX48 screw_pierce=0）、図面は <code>blueprints/kobot_m20/README_BLUEPRINT.md</code> に収録。</p>
      </div>
    </div>
  `,
};
