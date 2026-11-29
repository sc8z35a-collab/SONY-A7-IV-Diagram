const m="'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', system-ui, -apple-system, sans-serif";function y(o){return o.replace(/&(?!(?:lt|gt|amp|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function l(o){const e=o.badge.toLowerCase(),[f,r,x]=o.cards,d=(h,c,s,g)=>{const w=h.accent||g;return`
      <g transform="translate(${c}, 356)">
        <rect x="0" y="0" width="222" height="102" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <rect x="0" y="0" width="222" height="27" rx="10" fill="${w}" fill-opacity="0.10"/>
        <rect x="0" y="18" width="222" height="9" fill="${w}" fill-opacity="0.10"/>
        <line x1="0" y1="27" x2="222" y2="27" stroke="${w}" stroke-opacity="0.22" stroke-width="1"/>
        <text x="10" y="18.5" font-size="11.2" font-weight="800" fill="${w}">${s} ${y(h.label)}</text>
        <text x="10" y="54" font-size="9.5" font-weight="600" fill="#1e293b">${y(h.line1)}</text>
        <text x="10" y="76" font-size="9.5" font-weight="600" fill="#334155">${y(h.line2)}</text>
      </g>`};return`<svg class="evf-hd-svg" data-lcd-hd="1" viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" style="font-family:${m};">
  <defs>
    <pattern id="${e}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="0.65" opacity="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <pattern id="${e}-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.4" opacity="0.38"/>
    </pattern>
    <pattern id="${e}-foam" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="#334155"/>
      <circle cx="2" cy="2" r="1.1" fill="#475569"/>
      <circle cx="5.5" cy="5.5" r="0.9" fill="#1e293b"/>
    </pattern>
    <linearGradient id="${e}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.94"/>
      <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="${e}-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="40%" stop-color="#cbd5e1"/>
      <stop offset="75%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
    <linearGradient id="${e}-mg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="${e}-copper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="45%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${e}-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="45%" stop-color="#eab308"/>
      <stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
    <linearGradient id="${e}-pcb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="55%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
    <linearGradient id="${e}-kapton" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="50%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
    <linearGradient id="${e}-rgb" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="35%" stop-color="#22c55e"/>
      <stop offset="70%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
    <marker id="${e}-arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="${e}-arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="${e}-arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="${e}-arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#059669"/>
    </marker>
    <marker id="${e}-arrPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed"/>
    </marker>
    <marker id="${e}-arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569"/>
    </marker>
    ${o.defsExtra||""}
  </defs>

  <!-- Outer museum infographic poster background -->
  <rect x="0" y="0" width="720" height="470" rx="14" fill="#f8fafc"/>

  <!-- Zone 1: Editorial Header Banner -->
  <rect x="12" y="10" width="696" height="50" rx="11" fill="${o.accentSoft}" stroke="${o.accent}" stroke-opacity="0.32" stroke-width="1.2"/>
  <rect x="20" y="18" width="54" height="34" rx="8" fill="${o.accent}"/>
  <text x="47" y="40" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff" letter-spacing="0.02em">${o.badge}</text>
  <text x="84" y="33" font-size="14" font-weight="800" fill="#0f172a">${y(o.title)}</text>
  <g transform="translate(84, 40)">
    <text x="0" y="12" font-size="11" font-weight="700" fill="${o.accent}">💡 たとえると：${y(o.analogy)}</text>
  </g>

  <!-- Zone 2: Ultra-HD Technical Illustration Artboard (696 x 278) -->
  <rect x="12" y="68" width="696" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <rect x="13" y="69" width="694" height="276" rx="11" fill="url(#${e}-grid)"/>
  ${o.body}

  <!-- Zone 3: 3-Column Beginner Summary Cards -->
  ${d(f,12,"🔍",o.accent)}
  ${d(r,249,"⚙️","#0284c7")}
  ${d(x,486,"📸","#059669")}
</svg>`}function n(o,e,f,r,x,d,h="",c="#0f172a",s="start"){const g=s==="end"?f+12:s==="middle"?f:f-12,w=s==="end"?f-2:s==="middle"?f:f+2;return`
    <g>
      <polyline points="${o},${e} ${g},${r}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${o},${e} ${g},${r}" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${o}" cy="${e}" r="3.4" fill="${c}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${g}" cy="${r}" r="9.5" fill="${c}" stroke="#ffffff" stroke-width="1.8"/>
      <text x="${g}" y="${r+3.8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${x}</text>
      <text x="${w}" y="${r+(h?-1:4)}" text-anchor="${s}" font-size="11.2" font-weight="800" fill="#0f172a">${y(d)}</text>
      ${h?`<text x="${w}" y="${r+13}" text-anchor="${s}" font-size="9.8" font-weight="600" fill="#475569">${y(h)}</text>`:""}
    </g>`}function i(o,e,f,r,x){const d=x?"#dcfce7":"#ffe4e6",h=x?"#16a34a":"#e11d48",c=x?"#14532d":"#881337",s=x?"✅":"❌";return`
    <g transform="translate(${o}, ${e})">
      <rect x="0" y="0" width="${f}" height="24" rx="12" fill="${d}" stroke="${h}" stroke-width="1.4"/>
      <text x="${f/2}" y="16" text-anchor="middle" font-size="10.8" font-weight="800" fill="${c}">${s} ${y(r)}</text>
    </g>`}function a(o,e,f=1,r="#38bdf8"){return`
    <g transform="translate(${o}, ${e}) scale(${f})">
      <path d="M 0 -10 C 6 -2 8 3 8 6 A 8 8 0 1 1 -8 6 C -8 3 -6 -2 0 -10 Z" fill="${r}" stroke="#0284c7" stroke-width="1.4"/>
      <path d="M -3 4 A 4 4 0 0 0 0 9" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
    </g>`}function k(o,e,f=11){const r=[];for(let x=0;x<8;x++){const d=x*Math.PI/4;r.push(`<line x1="${(Math.cos(d)*(f+3)).toFixed(1)}" y1="${(Math.sin(d)*(f+3)).toFixed(1)}" x2="${(Math.cos(d)*(f+8)).toFixed(1)}" y2="${(Math.sin(d)*(f+8)).toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>`)}return`
    <g transform="translate(${o}, ${e})">
      ${r.join("")}
      <circle cx="0" cy="0" r="${f}" fill="#fde047" stroke="#ea580c" stroke-width="1.8"/>
    </g>`}function t(o,e,f,r,x,d="#0284c7",h="#f8fafc"){return`
    <g>
      <rect x="${o}" y="${e}" width="${f}" height="${r}" rx="10" fill="${h}" stroke="${d}" stroke-opacity="0.35" stroke-width="1.4"/>
      <rect x="${o}" y="${e}" width="${f}" height="24" rx="10" fill="${d}" fill-opacity="0.12"/>
      <rect x="${o}" y="${e+15}" width="${f}" height="9" fill="${d}" fill-opacity="0.12"/>
      <text x="${o+12}" y="${e+16.5}" font-size="11" font-weight="800" fill="${d}">${y(x)}</text>
    </g>`}function b(o){switch(o){case"lcd_pck_lg3_protector":return l({badge:"D52",title:"Sony PCK-LG3 9H光学ハードガラス保護シート（4層構造）",analogy:"本体ガラスの身代わりになって傷と衝撃を受け止める「透明な防弾シールド」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,390,248,"4層ハイブリッド断面構造（総厚 0.60 mm / 73.2×55.9 mm）","#0284c7")}
          <!-- 4 layers with 2.5D chamfered edge -->
          <path d="M 60 132 Q 60 124 72 124 L 378 124 Q 390 124 390 132 L 390 144 L 60 144 Z" fill="#38bdf8" fill-opacity="0.35" stroke="#0284c7" stroke-width="1.5"/>
          <text x="225" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">① フッ素防汚コート (AF) — 指紋・皮脂をサッと弾く</text>
          <rect x="60" y="144" width="330" height="54" fill="url(#d52-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="225" y="175" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">② 9H 化学強化光学ガラス (約 0.40 mm) ＋ 2.5D端面研磨</text>
          <rect x="60" y="198" width="330" height="26" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="225" y="215" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">③ 飛散防止PET中間層 — 万が一割れても破片が飛び散らない</text>
          <rect x="60" y="224" width="330" height="24" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
          <text x="225" y="240" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">④ 自己吸着シリコン粘着層 — 気泡が自然に抜けて再剥離OK</text>
          <!-- Monitor cover glass underneath -->
          <rect x="52" y="256" width="346" height="44" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
          <text x="225" y="282" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">カメラ本体 D01 アルミノシリケートカバーガラス</text>
          <!-- Right panel: 4-axis stow clearance & impact -->
          ${t(434,82,258,248,"純正0.6mm設計の秘密","#0f766e")}
          <rect x="456" y="124" width="214" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
          <text x="563" y="145" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4軸反転収納クリアランス</text>
          <text x="563" y="165" text-anchor="middle" font-size="10" font-weight="600" fill="#059669">0.6mm厚だから裏返し収納も干渉ゼロ！</text>
          <rect x="456" y="196" width="214" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
          <text x="563" y="217" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">静電容量タッチ感度</text>
          <text x="563" y="237" text-anchor="middle" font-size="10" font-weight="600" fill="#0284c7">ΔC &lt; 3% タッチAF・メニュー応答そのまま</text>
          ${i(458,278,210,"9H耐傷＋飛散防止＋純正フィット",!0)}
        `,cards:[{label:"どんな部品？",line1:"α3.2型液晶専用のSony純正",line2:"9H光学ハードガラス保護シート"},{label:"スゴい工夫",line1:"0.6mm薄型＋2.5D研磨で4軸裏収納",line2:"でも干渉せずタッチ感度も維持"},{label:"撮影メリット",line1:"三脚金具やストラップ接触から",line2:"本体高価パネルを徹底ガード"}]});case"lcd_ma_hinge_back_mg_a":return l({badge:"D53",title:"MA HINGE BACK MO A MG ASSY（A-5057-165-A）",analogy:"4軸モニターのねじれ力を全部受け止める「マグネシウム合金製の頑丈な背骨」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          ${t(28,82,410,248,"AZ91D マグネシウムダイカスト 4軸骨格トラス構造","#334155")}
          <!-- Cast Mg chassis frame with cross ribs and 4 CNC bosses -->
          <rect x="64" y="126" width="336" height="176" rx="14" fill="url(#d53-mg)" stroke="#0f172a" stroke-width="2"/>
          <rect x="108" y="156" width="248" height="114" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <!-- Internal reinforcement truss ribs -->
          <line x1="108" y1="156" x2="232" y2="270" stroke="#475569" stroke-width="6" opacity="0.45"/>
          <line x1="356" y1="156" x2="232" y2="270" stroke="#475569" stroke-width="6" opacity="0.45"/>
          <rect x="108" y="236" width="248" height="18" fill="#334155" opacity="0.85"/>
          <text x="232" y="249" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e2e8f0">下部補強ウェブ（LC-1058 FPC逃げ切欠き付）</text>
          <!-- 4 CNC Datum Bosses -->
          ${[[86,146],[378,146],[86,282],[378,282]].map(([e,f])=>`
            <circle cx="${e}" cy="${f}" r="12" fill="url(#d53-steel)" stroke="#0f172a" stroke-width="1.4"/>
            <circle cx="${e}" cy="${f}" r="5" fill="#0f172a"/>`).join("")}
          ${n(86,146,140,114,1,"CNC基準ボス (±0.02mm)","平行リンク軸心を高精度決定","#0284c7")}
          ${t(454,82,238,248,"なぜ樹脂(Mold B)だけではダメ？","#dc2626")}
          <text x="470" y="132" font-size="11" font-weight="800" fill="#0f172a">4軸同時展開時の片持ちモーメント</text>
          <line x1="474" y1="158" x2="646" y2="158" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
          <path d="M 636 164 L 636 208" stroke="#dc2626" stroke-width="3" marker-end="url(#d53-arrRed)"/>
          <text x="646" y="192" font-size="10" font-weight="800" fill="#dc2626">液晶自重＋</text>
          <text x="646" y="206" font-size="10" font-weight="800" fill="#dc2626">指タッチ荷重</text>
          <text x="470" y="236" font-size="10.2" font-weight="700" fill="#334155">比剛性 E/ρ ≈ 25 GPa·cm³/g</text>
          <text x="470" y="254" font-size="10.2" font-weight="700" fill="#334155">ねじれ変形 &lt; 0.05° に抑制！</text>
          ${i(466,280,214,"高剛性＋軽量＋EMIシールド兼任",!0)}
        `,cards:[{label:"Sony純正型番",line1:"A-5057-165-A (α7R V系)",line2:"4軸パンタグラフ背面マグ主骨格"},{label:"スゴい工夫",line1:"薄肉ダイカスト＋CNC後加工で",line2:"4隅ピボットの同軸度を±0.02mm維持"},{label:"撮影メリット",line1:"片手でタッチ操作しても画面が",line2:"グラつかずピシッと止まる安心感"}]});case"lcd_ma_hinge_mold_b_plate":return l({badge:"D54",title:"MA HINGE BACK MOLD B 補強スチール板＆防水接着シート",analogy:"樹脂カバーの裏から支える「ステンレスの添え木」＋「型抜き防水両面シール」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"3層サンドイッチ補強構造（5-036-113-01 / 5-036-112-01）","#475569")}
          <!-- Mold B -> Adhesive Sheet -> SUS304 Steel Plate exploded cross section -->
          <rect x="64" y="128" width="340" height="36" rx="6" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
          <text x="234" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc">D48 樹脂製モールドB (5-036-109-01)</text>
          <rect x="76" y="180" width="316" height="26" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="234" y="197" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">5-036-112-01 ダイカット耐湿アクリル防水接着シート</text>
          <rect x="64" y="222" width="340" height="36" rx="6" fill="url(#d54-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="234" y="244" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">5-036-113-01 プレス成形SUS304補強板 (t=0.30 mm)</text>
          <!-- Alignment dowels -->
          <line x1="92" y1="164" x2="92" y2="222" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="376" y1="164" x2="376" y2="222" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="234" y="294" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0284c7">4隅ダボ位置決め（貼りズレ &lt; 0.1 mm）＋ 金属・樹脂の熱膨張差を粘着層が吸収</text>
          ${t(456,82,236,248,"曲げ剛性の劇的アップ","#0284c7")}
          <text x="472" y="136" font-size="10.5" font-weight="800" fill="#e11d48">樹脂単体（たわみ大）</text>
          <path d="M 476 156 Q 574 180 672 156" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>
          <text x="472" y="206" font-size="10.5" font-weight="800" fill="#059669">SUS 0.3mm貼合（剛性 約4倍！）</text>
          <line x1="476" y1="224" x2="672" y2="224" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
          <text x="472" y="256" font-size="10" font-weight="600" fill="#334155">ヤング率 200 GPa の極薄鋼板が</text>
          <text x="472" y="272" font-size="10" font-weight="600" fill="#334155">バッグ圧迫や指掛け荷重を阻止</text>
          ${i(472,288,204,"薄さそのまま・剛性4倍＋防滴",!0)}
        `,cards:[{label:"Sony純正型番",line1:"5-036-113-01（補強プレート）",line2:"5-036-112-01（防水接着シート）"},{label:"スゴい工夫",line1:"わずか0.3mmのSUS304板と",line2:"防水シート貼合で剛性約4倍"},{label:"撮影メリット",line1:"カメラバッグ内で圧迫されても",line2:"ヒンジ背面が歪まず水も通さない"}]});case"lcd_ma_hinge_front_plate":return l({badge:"D55",title:"MA HINGE FRONT PLATE＆防滴ADEガスケット",analogy:"チルト時に外気に晒される4軸メカの正面を守る「黒い鎧プレート＋ゴムシール」",accent:"#1e293b",accentSoft:"#e2e8f0",body:`
          ${t(28,82,398,248,"上方98°チルト展開時のフロント保護構造（5-036-138 / 139-01）","#1e293b")}
          <!-- Tilted monitor side cutaway -->
          <rect x="64" y="130" width="20" height="156" rx="4" fill="#475569"/>
          <text x="54" y="210" text-anchor="middle" font-size="10" font-weight="800" fill="#334155" transform="rotate(-90 54 210)">カメラ本体背面</text>
          <!-- Pantograph arms -->
          <line x1="84" y1="164" x2="188" y2="146" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <line x1="84" y1="240" x2="210" y2="220" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <!-- Front plate + ADE gasket shielding mechanism -->
          <rect x="170" y="136" width="14" height="128" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="162" y="142" width="7" height="116" rx="2" fill="#10b981"/>
          <!-- Tilted LCD monitor -->
          <g transform="translate(230, 210) rotate(-32)">
            <rect x="0" y="-76" width="18" height="152" rx="4" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
            <rect x="15" y="-68" width="5" height="136" fill="#38bdf8"/>
          </g>
          ${a(218,114,.85)}
          ${a(192,108,.7)}
          ${n(177,152,260,116,1,"FRONT PLATE (5-036-138-01)","マットブラック低反射＋砂塵ガード","#0f172a")}
          ${n(165,232,250,286,2,"ADE防水シート (5-036-139-01)","防滴密閉＆ビビり共振吸収","#059669")}
          ${t(442,82,250,248,"3つの同時ミッション","#0284c7")}
          <rect x="458" y="122" width="218" height="50" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="470" y="142" font-size="11" font-weight="800" fill="#0284c7">① 露出チルト部の防塵防滴</text>
          <text x="470" y="160" font-size="9.8" font-weight="600" fill="#334155">リンク摺動部への砂粒・水滴侵入を阻止</text>
          <rect x="458" y="182" width="218" height="50" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="470" y="202" font-size="11" font-weight="800" fill="#0f172a">② 迷光防止マットブラック</text>
          <text x="470" y="220" font-size="9.8" font-weight="600" fill="#334155">斜め光の液晶裏面への反射を消去</text>
          <rect x="458" y="242" width="218" height="50" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="470" y="262" font-size="11" font-weight="800" fill="#059669">③ 制振ダンパー効果</text>
          <text x="470" y="280" font-size="9.8" font-weight="600" fill="#334155">ADE粘着ガスケットが金属鳴きを吸収</text>
        `,cards:[{label:"Sony純正型番",line1:"5-036-138-01（フロント板）",line2:"5-036-139-01（ADE防滴シート）"},{label:"スゴい工夫",line1:"チルト時に外気へ露出する正面を",line2:"低反射黒板＋防滴ガスケットで密閉"},{label:"撮影メリット",line1:"ローアングル屋外撮影で砂埃や",line2:"小雨がかかってもリンクが噛まない"}]});case"lcd_ma_hinge_cover_ul":return l({badge:"D56",title:"4軸専用 MAヒンジ・アッパー＆ロア外装カバー",analogy:"4軸ヒンジ関節の上下端をすっぽり覆う「0.2mmラビリンス雨よけキャップ」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"上下端ダストスカート・ラビリンス断面（5-036-102 / 103-01）","#475569")}
          <!-- Vertical hinge barrel with upper & lower wrap-around caps -->
          <rect x="174" y="138" width="68" height="134" rx="10" fill="url(#d56-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="208" y="208" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">縦176°回転</text>
          <text x="208" y="222" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">ステンレス軸</text>
          <!-- Upper cap with skirt -->
          <path d="M 154 114 Q 154 102 170 102 L 246 102 Q 262 102 262 114 L 262 152 L 246 152 L 246 132 L 170 132 L 170 152 L 154 152 Z" fill="url(#d56-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Lower cap with skirt -->
          <path d="M 154 296 Q 154 308 170 308 L 246 308 Q 262 308 262 296 L 262 258 L 246 258 L 246 278 L 170 278 L 170 258 L 154 258 Z" fill="url(#d56-mg)" stroke="#0f172a" stroke-width="1.6"/>
          ${a(134,118,.9)}
          <path d="M 142 132 Q 148 148 136 168" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#d56-arrBlue)"/>
          ${n(254,118,286,120,1,"UPPER (5-036-102-01)","上部からの垂れ水滴を外へ弾く","#0284c7")}
          ${n(254,290,286,286,2,"LOWER (5-036-103-01)","底面接触傷・砂塵侵入ガード","#334155")}
          ${t(456,82,236,248,"2軸SVカバー(D47)との違い","#0f766e")}
          <text x="472" y="132" font-size="11" font-weight="800" fill="#0f172a">4軸専用 複雑な逃げ形状</text>
          <text x="472" y="154" font-size="10" font-weight="600" fill="#334155">• 上下チルト＋横開き176°の</text>
          <text x="472" y="170" font-size="10" font-weight="600" fill="#334155">  両可動軌道に干渉しない曲面</text>
          <text x="472" y="194" font-size="10" font-weight="600" fill="#334155">• 回転軸全周をクリアランス</text>
          <text x="472" y="210" font-size="10" font-weight="600" fill="#334155">  0.2 mmのラビリンス段差で封止</text>
          <text x="472" y="234" font-size="10" font-weight="600" fill="#334155">• スナップ爪＋精密ネジの</text>
          <text x="472" y="250" font-size="10" font-weight="600" fill="#334155">  ハイブリッド保守交換構造</text>
          ${i(470,282,208,"全天候4軸ヒンジ上下装甲",!0)}
        `,cards:[{label:"Sony純正型番",line1:"5-036-102-01（アッパー）",line2:"5-036-103-01（ロア）"},{label:"スゴい工夫",line1:"回転軸を0.2mmラビリンススカートで",line2:"包み込み雨滴の表面張力で止水"},{label:"撮影メリット",line1:"雨の日の撮影でもヒンジの縦軸",line2:"隙間から水が浸み込みにくい"}]});case"lcd_ma_hinge_cover_fr":return l({badge:"D57",title:"4軸専用 MAヒンジ・フロント＆リア外装シェル",analogy:"ヒンジの金属関節を前と後ろから貝殻のようにパチンと挟んで守る「2枚装甲」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"クラムシェル断面（A-5054-221-A / 5-036-105-01）","#334155")}
          <!-- Top-down cross section of cylindrical clamshell around coax & shaft -->
          <!-- Front curved shell -->
          <path d="M 136 204 A 82 82 0 0 1 300 204 L 278 204 A 60 60 0 0 0 158 204 Z" fill="url(#d57-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Rear curved shell -->
          <path d="M 136 218 A 82 82 0 0 0 300 218 L 278 218 A 60 60 0 0 1 158 218 Z" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <!-- EPDM labyrinth ribs at left/right seams -->
          <rect x="136" y="204" width="22" height="14" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
          <rect x="278" y="204" width="22" height="14" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
          <!-- Inside shaft + coax bundle -->
          <circle cx="218" cy="211" r="34" fill="url(#d57-steel)" stroke="#475569" stroke-width="1.5"/>
          <circle cx="218" cy="211" r="18" fill="#1e293b"/>
          <circle cx="212" cy="206" r="4" fill="#f59e0b"/>
          <circle cx="224" cy="206" r="4" fill="#f59e0b"/>
          <circle cx="218" cy="218" r="4" fill="#38bdf8"/>
          ${n(218,128,290,118,1,"FRONT (A-5054-221-A)","滑らかなR曲面で手当たり良好","#0f172a")}
          ${n(218,294,290,304,2,"REAR (5-036-105-01)","ケーブルR規制リブ一体成形","#334155")}
          ${n(146,211,50,152,3,"段付きインロー","EPDM防滴リブ密閉","#059669")}
          ${t(456,82,236,248,"なぜ4分割（上下＋前後）？","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">極薄肉厚×複雑な内部ガイド</text>
          <text x="472" y="156" font-size="10" font-weight="600" fill="#334155">1. 上下(D56)＋前後(D57)の4分割で</text>
          <text x="472" y="172" font-size="10" font-weight="600" fill="#334155">   回転クラッチと36本同軸を密着保護</text>
          <text x="472" y="198" font-size="10" font-weight="600" fill="#334155">2. 合わせ目を段付きラビリンス化し</text>
          <text x="472" y="214" font-size="10" font-weight="600" fill="#334155">   横殴りの雨・潮風の直撃を遮断</text>
          <text x="472" y="240" font-size="10" font-weight="600" fill="#334155">3. 内壁リブがケーブル挟み込み防止</text>
          ${i(468,282,212,"高気密クラムシェル関節カバー",!0)}
        `,cards:[{label:"Sony純正型番",line1:"A-5054-221-A（フロント）",line2:"5-036-105-01（リア）"},{label:"スゴい工夫",line1:"段付きインロー接合＋EPDMリブ＋",line2:"内面ケーブル曲げRガイドを一体成形"},{label:"撮影メリット",line1:"横開き時に手や三脚が当たっても",line2:"内部の精密カム・配線を安全保護"}]});case"lcd_ma_fpc_retainer_insul":return l({badge:"D58",title:"MA HINGE FPC保持プレート＆カプトン絶縁シート",analogy:"動く映像ケーブルが金属に擦れて切れないよう守る「押さえバンド＋絶縁シート」",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"LC-1058チルトFPC 3重保護構造（5-036-096 / 573 / 043-045）","#d97706")}
          <!-- Metal hinge plate -> Kapton sheet -> LC-1058 FPC -> Retainer Clamp -->
          <rect x="54" y="254" width="360" height="28" rx="4" fill="url(#d58-mg)"/>
          <text x="234" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="#f8fafc">4軸マグネシウム／ステンレス金属骨格（エッジ鋭利・導電性）</text>
          <!-- Kapton insulation sheet -->
          <rect x="64" y="236" width="340" height="16" rx="3" fill="url(#d58-kapton)" stroke="#92400e" stroke-width="1.3"/>
          <text x="234" y="248" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">② 5-036-573-01 カプトン/PET絶縁耐摩耗シート（耐圧 &gt; 4kV）</text>
          <!-- Flexible LC-1058 U-loop -->
          <path d="M 74 226 L 176 226 C 236 226 244 148 188 148 L 96 148" fill="none" stroke="#f59e0b" stroke-width="9" stroke-linecap="round"/>
          <path d="M 74 226 L 176 226 C 236 226 244 148 188 148 L 96 148" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="292" y="182" font-size="10.5" font-weight="800" fill="#b45309">最小曲げ半径 R_min 維持</text>
          <text x="292" y="198" font-size="9.5" font-weight="700" fill="#475569">銅箔ひずみ ε &lt; 0.3%</text>
          <!-- Stainless Retainer Plate clamping flat anchor -->
          <rect x="70" y="206" width="84" height="16" rx="3" fill="url(#d58-steel)" stroke="#334155" stroke-width="1.5"/>
          ${n(112,206,134,118,1,"保持板 (5-036-096-01)","ストレインリリーフ固定","#334155")}
          ${n(266,236,290,224,3,"固定粘着 (5-043-045-01)","端子への引張力遮断","#0284c7")}
          ${t(456,82,236,248,"10万回屈曲でも切れない理由","#059669")}
          ${i(470,122,208,"保持なし: エッジ摩耗・短絡",!1)}
          <text x="474" y="166" font-size="9.8" font-weight="600" fill="#475569">• 屈曲位置がズレて金属角で断線</text>
          <text x="474" y="182" font-size="9.8" font-weight="600" fill="#475569">• 応力がB2Bコネクタ抜けを誘発</text>
          ${i(470,206,208,"3点保護: 10万回ゼロ断線",!0)}
          <text x="474" y="250" font-size="9.8" font-weight="600" fill="#065f46">• 常に設計通りのU字ループで滑動</text>
          <text x="474" y="266" font-size="9.8" font-weight="600" fill="#065f46">• 低摩擦カプトンで寒冷地も滑らか</text>
          <text x="474" y="282" font-size="9.8" font-weight="600" fill="#065f46">• 4kV超の二重絶縁で短絡ゼロ</text>
        `,cards:[{label:"Sony純正型番",line1:"5-036-096-01 / 5-036-573-01",line2:"5-043-045-01（3点保護一式）"},{label:"スゴい工夫",line1:"SUS押さえ板＋カプトン絶縁膜で",line2:"FPC曲げ半径と摺動摩耗を完全制御"},{label:"撮影メリット",line1:"毎日何度チルト開閉を繰り返しても",line2:"画面が消えるフレキ断線を防止"}]});case"lcd_ma_wp_cable_bushing":return l({badge:"D59",title:"MA/SVヒンジ 防滴二重リップ・ケーブルブッシング",analogy:"メイン基板への配線入り口を3重ゴムヒダで密閉する「潜水艦の防水栓」",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          ${t(28,82,412,248,"バルクヘッド貫通口 3重リップ防水断面（5-036-101-01 / 501161101）","#0f766e")}
          <!-- Bulkhead wall top & bottom -->
          <rect x="206" y="114" width="38" height="54" fill="url(#d59-mg)"/>
          <rect x="206" y="256" width="38" height="58" fill="url(#d59-mg)"/>
          <text x="225" y="108" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">カメラ背面隔壁</text>
          <!-- Molded EPDM bushing with 3 sealing lips -->
          <path d="M 164 156 L 286 156 L 286 174 L 252 174 L 252 184 L 274 184 L 274 240 L 252 240 L 252 250 L 286 250 L 286 268 L 164 268 L 164 250 L 198 250 L 198 174 L 164 174 Z" fill="#1e293b" stroke="#0f766e" stroke-width="1.8"/>
          <!-- Triple waterproof ribs -->
          <rect x="202" y="166" width="46" height="6" rx="3" fill="#14b8a6"/>
          <rect x="202" y="252" width="46" height="6" rx="3" fill="#14b8a6"/>
          <!-- Coax cable passing cleanly from outside (-Z) to mainboard (+Z) -->
          <rect x="52" y="200" width="356" height="24" rx="12" fill="url(#d59-copper)" stroke="#7c2d12" stroke-width="1.5"/>
          <text x="116" y="216" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">ヒンジ側(外気)</text>
          <text x="342" y="216" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">メイン基板側(密閉)</text>
          ${a(96,154,.9)}
          ${a(134,174,.75)}
          <line x1="156" y1="142" x2="156" y2="280" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="112" y="294" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">水滴ここで完全ストップ！</text>
          ${t(456,82,236,248,"防水ブッシングの極意","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">3重弾性リップ＋内孔密着</text>
          <text x="472" y="156" font-size="10" font-weight="600" fill="#334155">• 隔壁穴へ全周弾性圧入して</text>
          <text x="472" y="172" font-size="10" font-weight="600" fill="#334155">  毛細管浸水をシャットアウト</text>
          <text x="472" y="198" font-size="10" font-weight="600" fill="#334155">• 配線周囲はストレインリリーフ</text>
          <text x="472" y="214" font-size="10" font-weight="600" fill="#334155">  カラーで被覆傷つきを防止</text>
          <text x="472" y="240" font-size="10" font-weight="600" fill="#334155">• 耐寒EPDM (−30℃〜+100℃)</text>
          ${i(468,282,212,"メイン基板への浸水最終防波堤",!0)}
        `,cards:[{label:"Sony純正型番",line1:"5-036-101-01（MAヒンジ）",line2:"501161101（SV防水ブッシング）"},{label:"スゴい工夫",line1:"3段の弾性EPDM防水リップが",line2:"ケーブル穴の内外両側を全周密閉"},{label:"撮影メリット",line1:"雨天・雪山・海辺の飛沫下でも",line2:"メイン基板が濡れず故障しない"}]});case"lcd_ma_wp_cushion_fpc_mr":return l({badge:"D60",title:"MAヒンジ3系統防滴クッション群（FPC / MR / Sens C）",analogy:"ヒンジ内の3つの隙間を塞ぐ「水を吸わない独立気泡スポンジ＆防滴雨樋シート」",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          ${t(28,82,412,248,"Sony OEM 3部位専用防滴シール配置マップ","#0f766e")}
          <!-- 3 distinct die-cut shapes -->
          <rect x="52" y="122" width="166" height="58" rx="8" fill="url(#d60-foam)" stroke="#0f766e" stroke-width="1.6"/>
          <text x="135" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#f8fafc">① WP CUSHION FPC</text>
          <text x="135" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5eead4">5-036-097-01 (FPC入口封止)</text>

          <rect x="242" y="122" width="174" height="58" rx="8" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
          <rect x="274" y="138" width="110" height="26" rx="4" fill="#ffffff"/>
          <text x="329" y="155" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0284c7">MR反転センサー室</text>
          <text x="329" y="196" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0284c7">② WP CUSHION MR (5-036-099-01)</text>

          <rect x="52" y="220" width="364" height="56" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="234" y="244" text-anchor="middle" font-size="10.8" font-weight="800" fill="#92400e">③ WP SHEET SENS C（5-036-100-01 撥水PETバリアシート）</text>
          <text x="234" y="264" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b45309">結露水滴を電子接点から外側へ逸らす「雨樋（あまどい）」構造</text>

          ${t(456,82,236,248,"独立気泡フォーム vs 普通スポンジ","#0284c7")}
          <rect x="470" y="122" width="208" height="72" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
          <text x="574" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">❌ 普通スポンジ（連続気泡）</text>
          <text x="574" y="164" text-anchor="middle" font-size="9.6" font-weight="600" fill="#881337">穴が繋がっており水を吸い込んで</text>
          <text x="574" y="180" text-anchor="middle" font-size="9.6" font-weight="600" fill="#881337">内部基板をサビさせてしまう</text>
          <rect x="470" y="208" width="208" height="82" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
          <text x="574" y="230" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">✅ Poron独立気泡フォーム</text>
          <text x="574" y="250" text-anchor="middle" font-size="9.6" font-weight="600" fill="#166534">1粒ずつ密閉された気泡構造で</text>
          <text x="574" y="266" text-anchor="middle" font-size="9.6" font-weight="600" fill="#166534">水を吸わず35%圧縮で強力止水！</text>
          <text x="574" y="282" text-anchor="middle" font-size="9.6" font-weight="700" fill="#059669">10年経ってもヘタらない低歪み</text>
        `,cards:[{label:"Sony純正型番",line1:"5-036-097 / 099 / 100-01",line2:"3部位専用の型抜き防滴材"},{label:"スゴい工夫",line1:"独立気泡Poronフォーム＋導電材＋",line2:"撥水PETシートを適材適所で配置"},{label:"撮影メリット",line1:"過酷な雨天・湿潤環境でも",line2:"反転センサーやFPCが誤動作しない"}]});case"lcd_rear_lc_cover_cushions":return l({badge:"D61",title:"背面モニター収納ポケット LCカバー＆防滴クッションA/B",analogy:"モニターを開いたときに現れる「カメラ背中の防水フタ」と上下の「スポンジ堤防」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"カメラ背面LCDポケット隔壁構造（502794901 / 502863001 / 502863101）","#334155")}
          <!-- Rear LC Cover front elevation -->
          <rect x="64" y="122" width="340" height="184" rx="12" fill="url(#d61-mg)" stroke="#0f172a" stroke-width="2"/>
          <!-- Upper WP Cushion A -->
          <rect x="86" y="132" width="296" height="20" rx="6" fill="#0f766e" stroke="#5eead4" stroke-width="1.4"/>
          <text x="234" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">WP CUSHION A (502863001 Ref.54) 上縁防滴堤防</text>
          <!-- Lower WP Cushion B -->
          <rect x="92" y="274" width="284" height="20" rx="6" fill="#0f766e" stroke="#5eead4" stroke-width="1.4"/>
          <text x="234" y="288" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">WP CUSHION B (502863101 Ref.124) 下縁防滴堤防</text>
          <!-- Center heat-dissipation zone + cable portal -->
          <rect x="88" y="168" width="190" height="90" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="1.3"/>
          <text x="183" y="208" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">REAR LC COVER</text>
          <text x="183" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">(502794901 Ref.53)</text>
          <text x="183" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="#38bdf8">直下にメイン基板・放熱板</text>
          <!-- Cable slot with gasket -->
          <rect x="296" y="186" width="84" height="52" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2.5"/>
          <text x="338" y="216" text-anchor="middle" font-size="9.5" font-weight="800" fill="#34d399">配線口シール</text>
          ${t(456,82,236,248,"展開時の2大メリット","#0284c7")}
          <rect x="470" y="124" width="208" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="482" y="146" font-size="10.8" font-weight="800" fill="#0284c7">① 開けっ放し雨天撮影OK</text>
          <text x="482" y="166" font-size="9.8" font-weight="600" fill="#334155">液晶を開いて露出しても上下</text>
          <text x="482" y="182" font-size="9.8" font-weight="600" fill="#334155">クッションA/Bが浸水を阻止</text>
          <rect x="470" y="208" width="208" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="482" y="230" font-size="10.8" font-weight="800" fill="#ea580c">② 8K収録の自然空冷放熱</text>
          <text x="482" y="250" font-size="9.8" font-weight="600" fill="#334155">モニターを開くと背面カバー全体が</text>
          <text x="482" y="266" font-size="9.8" font-weight="600" fill="#334155">外気に触れて放熱性能が大幅UP！</text>
          ${i(470,292,208,"防滴隔壁＋8K放熱パネル兼任",!0)}
        `,cards:[{label:"Sony純正型番",line1:"502794901（LCカバー）",line2:"502863001(A) / 502863101(B)"},{label:"スゴい工夫",line1:"上下クッションA/Bと立体ゴム枠で",line2:"画面展開時の背面ポケットを完全防滴"},{label:"撮影メリット",line1:"動画収録時にモニターを開くと",line2:"防滴を保ったまま本体放熱も向上"}]});case"lcd_rear_mg_bay_plate":return l({badge:"D62",title:"背面マグネシウム受けプレート・緩衝クッション＆遮光シート",analogy:"モニター収納時の衝撃と本体のねじれを受け止める「3層マグネシウム土台」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"背面ポケット最深部 3層構造（5-036-081 / 082 / 088-01）","#64748b")}
          <!-- 3 stacked layers -->
          <rect x="58" y="128" width="352" height="40" rx="6" fill="#38bdf8" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.6"/>
          <text x="234" y="152" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0c4a6e">① REAR MG CUSHION (5-036-082-01) 粘弾性衝撃吸収パッド</text>
          <rect x="58" y="182" width="352" height="48" rx="6" fill="url(#d62-steel)" stroke="#334155" stroke-width="1.8"/>
          <text x="234" y="210" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">② REAR MG PLATE (5-036-081-01) マグネシウム高剛性受け板</text>
          <rect x="58" y="244" width="352" height="34" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
          <text x="234" y="265" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">③ REAR FRAME SHEET (5-036-088-01) 遮光・防塵フレームシート</text>
          <!-- Impact force arrows dispersing across plate -->
          <path d="M 234 104 L 234 126" stroke="#e11d48" stroke-width="3" marker-end="url(#d62-arrRed)"/>
          <path d="M 180 230 L 120 242" stroke="#059669" stroke-width="2" marker-end="url(#d62-arrGreen)"/>
          <path d="M 288 230 L 348 242" stroke="#059669" stroke-width="2" marker-end="url(#d62-arrGreen)"/>
          <text x="234" y="306" text-anchor="middle" font-size="10.2" font-weight="700" fill="#059669">局所衝撃を全面へ面分散 → 直下のBIONZ XR基板＆IBISを保護！</text>
          ${t(456,82,236,248,"ボディ剛性への貢献","#334155")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">背面シアパネル（モノコック補強）</text>
          <text x="472" y="156" font-size="10" font-weight="600" fill="#334155">• 超望遠レンズや三脚装着時の</text>
          <text x="472" y="172" font-size="10" font-weight="600" fill="#334155">  カメラ背面ねじれを抑え込む</text>
          <text x="472" y="198" font-size="10" font-weight="600" fill="#334155">• 収納時の衝撃音を吸収し</text>
          <text x="472" y="214" font-size="10" font-weight="600" fill="#334155">  「コトッ」と上質な閉じ音を実現</text>
          <text x="472" y="240" font-size="10" font-weight="600" fill="#334155">• 内部LED光漏れ・微細塵も遮断</text>
          ${i(470,282,208,"衝撃分散＋ボディ高剛性化＋遮光",!0)}
        `,cards:[{label:"Sony純正型番",line1:"5-036-081-01（MGプレート）",line2:"082-01（緩衝材）/ 088-01（シート）"},{label:"スゴい工夫",line1:"マグネシウム板で衝撃を面分散し",line2:"エラストマーと遮光シートで二重保護"},{label:"撮影メリット",line1:"モニターを勢いよく閉じても",line2:"内部基板が傷まず重厚な操作感"}]});case"lcd_magnetic_cut_plate":return l({badge:"D63",title:"IBIS磁界干渉遮断プレート＆高耐熱N50Hセンサー磁石",analogy:"モニターの磁石が奥の手ブレ補正（IBIS）を狂わせないための「パーマロイ磁気の盾」",accent:"#7c3aed",accentSoft:"#f3e8ff",body:`
          ${t(28,82,420,248,"磁気シャント遮蔽メカニズム（5-036-036-01 / 1-013-923-11）","#7c3aed")}
          <!-- N50H Magnet on left -->
          <rect x="54" y="168" width="44" height="68" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
          <rect x="98" y="168" width="44" height="68" rx="4" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5"/>
          <text x="76" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">N</text>
          <text x="120" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">S</text>
          <text x="98" y="254" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">N50H-MF磁石</text>
          <text x="98" y="268" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">(1-013-923-11)</text>
          <!-- Magnetic Cut Plate (Permalloy) -->
          <rect x="206" y="124" width="22" height="164" rx="4" fill="url(#d63-steel)" stroke="#7c3aed" stroke-width="2.2"/>
          <text x="217" y="116" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7c3aed">MAGNETIC CUT PLATE</text>
          <!-- Flux lines bending cleanly inside plate instead of reaching IBIS! -->
          <path d="M 142 184 Q 204 176 216 146" fill="none" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#d63-arrPurple)"/>
          <path d="M 216 146 L 216 268" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
          <path d="M 216 268 Q 204 226 142 220" fill="none" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#d63-arrPurple)"/>
          <!-- Protected IBIS VCM on right -->
          <rect x="288" y="142" width="136" height="124" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="356" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">5軸 IBIS 手ブレ補正</text>
          <text x="356" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">VCMモーター＆磁気センサー</text>
          <text x="356" y="226" text-anchor="middle" font-size="11" font-weight="900" fill="#059669">漏洩磁束 &lt; 0.1 mT</text>
          <text x="356" y="246" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">（磁気干渉ゼロ！）</text>
          ${t(464,82,228,248,"なぜN50H高耐熱磁石？","#dc2626")}
          <text x="478" y="132" font-size="10.5" font-weight="800" fill="#0f172a">8K長時間収録の熱に負けない</text>
          <text x="478" y="156" font-size="9.8" font-weight="600" fill="#334155">• 安価なN35磁石は80℃超で</text>
          <text x="478" y="172" font-size="9.8" font-weight="600" fill="#334155">  永久減磁し開閉検知が故障</text>
          <text x="478" y="198" font-size="9.8" font-weight="600" fill="#059669">• 高保磁力 N50H (120℃耐熱)</text>
          <text x="478" y="214" font-size="9.8" font-weight="600" fill="#059669">  なら猛暑8K撮影でも安定動作</text>
          <text x="478" y="242" font-size="9.8" font-weight="600" fill="#7c3aed">• 高透磁率板が磁力線を内部に</text>
          <text x="478" y="258" font-size="9.8" font-weight="600" fill="#7c3aed">  吸い込みIBIS 8.0段精度を死守</text>
          ${i(474,282,208,"開閉しても手ブレ補正ゼロ変動",!0)}
        `,cards:[{label:"Sony純正型番",line1:"5-036-036-01 / 502789501",line2:"磁石: 1-013-923-11 (N50H-MF)"},{label:"スゴい工夫",line1:"高透磁率パーマロイ板が磁束を",line2:"バイパスしIBISへの干渉を遮断"},{label:"撮影メリット",line1:"モニターを開閉・反転しても",line2:"8.0段手ブレ補正の精度が狂わない"}]});case"lcd_front_cab_bezel_frame":return l({badge:"D64",title:"液晶モジュール前面キャビネット外枠＆防塵ラビリンス段差",analogy:"ガラスの一番割れやすい「端っこ」を守り手袋でも開きやすい「黒い額縁枠」",accent:"#1e293b",accentSoft:"#e2e8f0",body:`
          ${t(28,82,412,248,"外周エッジガード＋2段防塵ラビリンス断面（A-5054-222-A）","#1e293b")}
          <!-- Enlarged cross section of bezel lip protecting cover glass edge -->
          <path d="M 76 116 L 138 116 L 138 148 L 194 148 L 194 188 L 246 188 L 246 286 L 76 286 Z" fill="url(#d64-mg)" stroke="#0f172a" stroke-width="2"/>
          <!-- Cover glass recessed by 0.15 mm -->
          <rect x="142" y="130" width="268" height="34" rx="4" fill="url(#d64-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="276" y="151" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">D01 カバーガラス（枠より 0.15 mm 低く収容）</text>
          <!-- D30 Waterproof PSA tape seated on step -->
          <rect x="142" y="164" width="52" height="16" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
          <!-- IPS + BLU beneath -->
          <rect x="200" y="172" width="210" height="44" rx="4" fill="#e2e8f0" stroke="#64748b"/>
          <text x="305" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">IPS液晶セル＋BLU積層</text>
          <!-- Table surface test line -->
          <line x1="60" y1="114" x2="412" y2="114" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="5 3"/>
          ${n(106,116,206,102,1,"+0.15mm マイクロバンパー","画面下向きに置いてもガラス非接触","#e11d48")}
          ${n(168,172,260,248,2,"2段防塵ラビリンス段差","水滴・砂塵の回り込み経路を延長","#059669")}
          ${t(456,82,236,248,"操作性と狭額縁の両立","#0284c7")}
          <rect x="472" y="124" width="204" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="574" y="146" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">下部フィンガースクープ</text>
          <text x="574" y="166" text-anchor="middle" font-size="9.8" font-weight="600" fill="#334155">冬山で厚手の手袋をしたままでも</text>
          <text x="574" y="182" text-anchor="middle" font-size="9.8" font-weight="600" fill="#334155">親指が掛かり一発チルト展開！</text>
          <rect x="472" y="204" width="204" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="574" y="226" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0284c7">狭額縁 3.2型大画面化</text>
          <text x="574" y="248" text-anchor="middle" font-size="9.8" font-weight="600" fill="#334155">高剛性薄肉枠で外寸を変えず拡大</text>
          ${i(472,280,204,"端面割れ防止＋防滴＋手袋操作",!0)}
        `,cards:[{label:"Sony純正型番",line1:"A-5054-222-A（α7R V 3.2型）",line2:"A-5038-710-A（α7 IV 3.0型）"},{label:"スゴい工夫",line1:"0.15mm高のエッジ保護縁取り＋",line2:"2段ラビリンス＋指掛けスクープ"},{label:"撮影メリット",line1:"机へ置いてもガラス面が擦れず",line2:"厳冬期の手袋装着時も素早く展開"}]});case"lcd_ion_exchange_layer":return l({badge:"D65",title:"化学強化イオン交換圧縮応力層（K⁺/Na⁺ DOL 50μm）",analogy:"小さな粒を大きな粒へ入れ替えて表面をぎゅうぎゅうに締め付ける「見えないガラスの鎧」",accent:"#06b6d4",accentSoft:"#cffafe",body:`
          ${t(28,82,412,248,"400℃ KNO₃溶融塩浴 イオン交換メカニズム（Gorilla / Dragontrail級）","#06b6d4")}
          <!-- Glass surface cutaway showing big K+ ions squeezing surface (DOL 50um) -->
          <rect x="52" y="136" width="364" height="58" fill="#06b6d4" fill-opacity="0.22" stroke="#0891b2" stroke-width="1.6"/>
          <rect x="52" y="194" width="364" height="82" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
          <text x="234" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">表層 DOL ≈ 50 μm：大きなカリウムイオン K⁺ が押し合い圧縮応力 CS ≥ 950 MPa！</text>
          <!-- Large K+ spheres tightly packed in top layer -->
          ${Array.from({length:11}).map((e,f)=>{const r=74+f*32;return`<circle cx="${r}" cy="165" r="12" fill="#06b6d4" stroke="#0e7490" stroke-width="1.4"/>
              <text x="${r}" y="169" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">K⁺</text>`}).join("")}
          <!-- Small Na+ spheres inside bulk glass -->
          ${Array.from({length:11}).map((e,f)=>{const r=74+f*32;return`<circle cx="${r}" cy="234" r="7.5" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>
              <text x="${r}" y="237" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff">Na⁺</text>`}).join("")}
          <!-- Horizontal inward compressive arrows -->
          <line x1="60" y1="146" x2="110" y2="146" stroke="#e11d48" stroke-width="2.2" marker-end="url(#d65-arrRed)"/>
          <line x1="408" y1="146" x2="358" y2="146" stroke="#e11d48" stroke-width="2.2" marker-end="url(#d65-arrRed)"/>
          <text x="234" y="298" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">小さな傷ができても強い圧縮力が傷口を押し閉じて割れを防ぐ！</text>
          ${t(456,82,236,248,"物理強度データ比較","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">イオン半径の体積膨張効果</text>
          <text x="472" y="156" font-size="10" font-weight="700" fill="#475569">• Na⁺ 半径: 1.02 Å (元)</text>
          <text x="472" y="174" font-size="10" font-weight="700" fill="#0891b2">• K⁺  半径: 1.38 Å (体積2.5倍)</text>
          <rect x="472" y="194" width="204" height="68" rx="8" fill="#ecfeff" stroke="#06b6d4"/>
          <text x="574" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">圧縮応力 CS ≥ 950 MPa</text>
          <text x="574" y="234" text-anchor="middle" font-size="9.8" font-weight="700" fill="#155e75">（約 9.7 トン/cm² の表面鎧）</text>
          <text x="574" y="252" text-anchor="middle" font-size="9.8" font-weight="700" fill="#059669">0.5mm極薄でも強度 6〜8 倍！</text>
          ${i(472,280,204,"薄型カバーガラスの高耐衝撃性",!0)}
        `,cards:[{label:"物理原理",line1:"400℃溶融塩で小さなNa⁺を",line2:"大きなK⁺へ置換する化学強化層"},{label:"スゴい工夫",line1:"表層50μmに約10トン/cm²級の",line2:"圧縮応力を封じ込めヒビ進展を阻止"},{label:"撮影メリット",line1:"わずか0.5mmの薄さと軽さのまま",line2:"現場での打撃・曲げ割れに強い"}]});case"lcd_qwp_sunglass_film":return l({badge:"D66",title:"広帯域1/4波長位相差フィルム（λ/4 QWP — 偏光サングラス対応）",analogy:"一直線のLCD光を「らせん状の円偏光」に変えてサングラス暗転を消す魔法フィルム",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          ${t(28,82,326,248,"❌ QWPなし（従来の直線偏光LCD）","#e11d48","#fff1f2")}
          <!-- Linear vertical wave hitting horizontal polarizer -> blocked! -->
          <rect x="52" y="140" width="44" height="110" rx="6" fill="#334155"/>
          <text x="74" y="198" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">LCD</text>
          <line x1="98" y1="195" x2="196" y2="195" stroke="#e11d48" stroke-width="2.4" marker-end="url(#d66-arrRed)"/>
          <line x1="146" y1="164" x2="146" y2="226" stroke="#e11d48" stroke-width="3"/>
          <text x="146" y="154" text-anchor="middle" font-size="9.5" font-weight="800" fill="#be123c">直線偏光(縦)</text>
          <rect x="206" y="142" width="22" height="106" rx="4" fill="#1e293b"/>
          <text x="217" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">偏光サングラス</text>
          <rect x="242" y="162" width="96" height="66" rx="8" fill="#0f172a"/>
          <text x="290" y="192" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fb7185">真っ暗！</text>
          <text x="290" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fda4af">cos²(90°)=0</text>
          ${i(64,286,254,"縦位置にすると画面ブラックアウト",!1)}

          ${t(368,82,324,248,"✅ λ/4 QWPフィルム搭載（円偏光出力）","#4f46e5","#eef2ff")}
          <rect x="386" y="140" width="38" height="110" rx="6" fill="#334155"/>
          <text x="405" y="198" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">LCD</text>
          <rect x="434" y="136" width="24" height="118" rx="4" fill="#6366f1" stroke="#312e81" stroke-width="1.5"/>
          <text x="446" y="128" text-anchor="middle" font-size="9.5" font-weight="900" fill="#4f46e5">λ/4 QWP</text>
          <!-- Helix circular polarization -->
          <path d="M 462 195 Q 478 164 494 195 T 526 195 T 558 195" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <ellipse cx="510" cy="195" rx="14" ry="24" fill="none" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="510" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4f46e5">円偏光(全方向)</text>
          <rect x="564" y="142" width="20" height="106" rx="4" fill="#1e293b"/>
          <rect x="594" y="162" width="84" height="66" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
          <text x="636" y="192" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">クッキリ！</text>
          <text x="636" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e0f2fe">縦横どこでも50%</text>
          ${i(400,286,260,"縦位置・横位置・4軸回転すべて鮮明",!0)}
        `,cards:[{label:"どんな層？",line1:"前面偏光板へ45°軸で貼合する",line2:"位相差 R_e≈140nm 広帯域QWP"},{label:"スゴい工夫",line1:"逆波長分散ポリマーでRGB全域を",line2:"着色なく綺麗な円偏光へ変換"},{label:"撮影メリット",line1:"海・雪山・釣り・スポーツ現場で",line2:"偏光サングラスのまま縦横撮影OK"}]});case"lcd_rear_ito_emi_shield":return l({badge:"D67",title:"タッチ層裏面・透明ITOノイズシールド層",analogy:"液晶側の激しい電気ノイズを吸い取って「ゴーストタッチ」を防ぐ透明カーテン",accent:"#0d9488",accentSoft:"#ccfbf1",body:`
          ${t(28,82,412,248,"フルラミネーション内部の静電容量ノイズ遮断断面","#0d9488")}
          <!-- Finger + Cover glass + Touch ITO -->
          <rect x="64" y="120" width="340" height="32" rx="5" fill="url(#d67-glass)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="234" y="140" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0c4a6e">D01/D31 静電容量タッチセンサー格子 (極微弱 ΔC ≈ 0.5 pF 検出)</text>
          <!-- Rear Anti-EMI Transparent ITO Shield (highlighted!) -->
          <rect x="64" y="168" width="340" height="28" rx="4" fill="#14b8a6" fill-opacity="0.32" stroke="#0f766e" stroke-width="2.2"/>
          <text x="234" y="186" text-anchor="middle" font-size="11" font-weight="900" fill="#115e59">★ D67 全面透明ITOノイズシールド膜（50〜100 Ω/□ / 透過率&gt;90%）</text>
          <!-- Ground wire on right -->
          <polyline points="404,182 426,182 426,222" fill="none" stroke="#0f766e" stroke-width="2.6"/>
          <line x1="416" y1="222" x2="436" y2="222" stroke="#0f766e" stroke-width="2.4"/>
          <line x1="420" y1="227" x2="432" y2="227" stroke="#0f766e" stroke-width="2"/>
          <line x1="423" y1="232" x2="429" y2="232" stroke="#0f766e" stroke-width="1.6"/>
          <text x="418" y="248" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">GND</text>
          <!-- IPS LCD noisy VCOM source below -->
          <rect x="64" y="236" width="340" height="44" rx="5" fill="#1e293b" stroke="#e11d48" stroke-width="1.8"/>
          <text x="234" y="256" text-anchor="middle" font-size="10.8" font-weight="800" fill="#fda4af">IPS液晶セル VCOM高速極性反転ノイズ源 (60–120Hz)</text>
          <text x="234" y="272" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">距離 &lt; 0.3 mm で強力な容量性ノイズを放射！</text>
          <!-- Noise zigzags blocked at ITO layer -->
          ${[120,190,260,330].map(e=>`<path d="M ${e} 234 L ${e-6} 218 L ${e+6} 206 L ${e} 198" fill="none" stroke="#e11d48" stroke-width="2" marker-end="url(#d67-arrRed)"/>`).join("")}
          ${t(456,82,236,248,"ノイズ遮断の効果","#0284c7")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">ノイズ結合を 1/20 以下に圧縮</text>
          <text x="472" y="158" font-size="10" font-weight="600" fill="#334155">• 外周の銀ペースト低抵抗バスと</text>
          <text x="472" y="174" font-size="10" font-weight="600" fill="#334155">  デュアル金GNDタブで最短接地</text>
          <text x="472" y="200" font-size="10" font-weight="600" fill="#334155">• 屈折率整合コートにより肉眼では</text>
          <text x="472" y="216" font-size="10" font-weight="600" fill="#334155">  完全無色透明（透過率 &gt; 90%）</text>
          ${i(470,278,208,"誤タッチ・AF枠ブレを完全防止",!0)}
        `,cards:[{label:"どんな層？",line1:"タッチ格子とIPS液晶の間に挟む",line2:"全面接地された透明ITOシールド膜"},{label:"スゴい工夫",line1:"距離0.3mmのOCA密着でも",line2:"VCOM駆動ノイズを1/20以下へ遮蔽"},{label:"撮影メリット",line1:"タッチトラッキングAFの座標ブレや",line2:"勝手な誤タッチを完全に防ぐ"}]});case"lcd_silver_bezel_bus":return l({badge:"D68",title:"外周30/30μm銀ペースト引き回し配線＆ACF/FOG圧着部",analogy:"画面の黒い額縁の裏を走る「髪の毛より細い銀色の数十車線ハイウェイ」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"黒ベゼル裏面 30/30 μm レーザーエッチング銀配線レイアウト","#475569")}
          <!-- Black bezel frame -->
          <rect x="64" y="116" width="340" height="196" rx="10" fill="#0f172a" stroke="#334155" stroke-width="2"/>
          <!-- Active transparent ITO touch area -->
          <rect x="116" y="142" width="236" height="132" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="234" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">中央 透明ITOセンサー格子</text>
          <!-- Fine silver bus lines running down left & right bezel into bottom ACF -->
          ${Array.from({length:6}).map((e,f)=>{const r=74+f*6.5,x=394-f*6.5,d=282+f*3.8;return`
                <polyline points="116,${156+f*18} ${r},${156+f*18} ${r},${d} 206,${d}" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
                <polyline points="352,${156+f*18} ${x},${156+f*18} ${x},${d} 262,${d}" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>`}).join("")}
          <!-- Bottom gold ACF/FOG bonding bar -->
          <rect x="196" y="278" width="76" height="28" rx="3" fill="url(#d68-gold)" stroke="#92400e" stroke-width="1.4"/>
          <text x="234" y="296" text-anchor="middle" font-size="9.5" font-weight="900" fill="#451a03">ACF / FOG 圧着</text>
          ${t(456,82,236,248,"なぜ銀(Ag)へ乗り換える？","#0284c7")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">電気抵抗 約 1/100 へ激減！</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 透明ITOは抵抗が高いため外周は</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  低抵抗Agペーストへ即切替</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#334155">• 線幅30μm/間隔30μmの超微細化で</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#334155">  細い額縁内に40本の線を収容</text>
          <text x="472" y="240" font-size="9.8" font-weight="600" fill="#b45309">• 下端は金メッキ導電粒入りACFで</text>
          <text x="472" y="256" font-size="9.8" font-weight="600" fill="#b45309">  縦だけ導通・横絶縁でFPC圧着</text>
          ${i(470,282,208,"狭額縁×高速タッチ応答を実現",!0)}
        `,cards:[{label:"どんな配線？",line1:"黒ベゼル裏に隠された30/30μm",line2:"超微細銀ペースト引き回しバス"},{label:"スゴい工夫",line1:"レーザー描画で髪の毛の半分以下に",line2:"細線化しACF熱圧着でFPCへ直結"},{label:"撮影メリット",line1:"細いベゼルの大画面と遅延ゼロの",line2:"タッチAF操作を同時に実現"}]});case"lcd_zif_fliplock_stiffener":return l({badge:"D69",title:"0.35mmピッチ ZIFフリップロックFPCコネクタ＆補強板",analogy:"ペラペラ配線を傷めずパチンと挟み込む「パタパタ扉の超精密ソケット」",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"バックフリップ式 ZIFカム加圧ロック断面（Pitch 0.35 mm）","#d97706")}
          <!-- PCB base -->
          <rect x="48" y="264" width="372" height="24" rx="4" fill="url(#d69-pcb)"/>
          <text x="234" y="280" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">PD-1072 ドライバー基板</text>
          <!-- Ivory LCP connector housing -->
          <rect x="92" y="176" width="160" height="88" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>
          <!-- Hinged black flip-lock actuator cam -->
          <path d="M 102 176 L 136 122 L 154 134 L 130 182 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M 148 134 A 42 42 0 0 1 178 164" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#d69-arrRed)"/>
          <text x="174" y="132" font-size="10" font-weight="800" fill="#e11d48">閉じるだけで均一加圧!</text>
          <!-- Gold contact spring pressing FPC -->
          <path d="M 110 264 L 110 230 L 236 230 L 236 218" fill="none" stroke="#eab308" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Inserted FPC + Blue/Green FR-4 Stiffener -->
          <rect x="148" y="206" width="256" height="12" rx="2" fill="url(#d69-kapton)" stroke="#92400e" stroke-width="1.3"/>
          <rect x="148" y="192" width="186" height="14" rx="2" fill="#059669" stroke="#064e3b" stroke-width="1.3"/>
          ${n(266,198,290,146,1,"FR-4/PI補強板","総厚 0.20±0.03mm厳密管理","#059669")}
          ${n(290,212,290,246,2,"極薄FPCフレキ","無挿入力(ZIF)で接点無傷","#d97706")}
          ${t(456,82,236,248,"0.35mm狭ピッチの信頼性","#0284c7")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">接触抵抗 &lt; 50 mΩ を生涯維持</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 千鳥配列0.35mmピッチ金メッキ</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  リン青銅バネが均一押圧</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#334155">• 両端サイドノッチ抜け止め爪が</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#334155">  落下衝撃による抜け・半挿し防止</text>
          <text x="472" y="240" font-size="9.8" font-weight="600" fill="#334155">• 補強板が曲がりを防ぎ確実嵌合</text>
          ${i(470,282,208,"無傷挿入＋振動ゼロ抜け接続",!0)}
        `,cards:[{label:"どんな部品？",line1:"タッチ・表示FPCを基板へ繋ぐ",line2:"0.35mm ZIFフリップロック端子"},{label:"スゴい工夫",line1:"挿入時は力ゼロで端子を傷めず",line2:"レバー閉鎖＋補強板で強固ロック"},{label:"撮影メリット",line1:"激しい振動や落下ショックでも",line2:"接触不良・画面ブラックアウトゼロ"}]});default:return null}}function z(o){switch(o){case"lcd_cf_eagle_xg_glass":return l({badge:"D70",title:"上部カラーフィルタ側 無アルカリ超薄ガラス基板（0.25mm）",analogy:"不純物ゼロ・凹凸0.2nm未満の原子級フラットさでRGBを支える「上の極薄ハイテクガラス」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"オーバーフローフュージョン製法＋ケミカルスリミング断面","#0284c7")}
          <!-- Upper CF Glass (highlighted) -->
          <rect x="58" y="132" width="352" height="44" rx="4" fill="url(#d70-glass)" stroke="#0284c7" stroke-width="2.2"/>
          <text x="234" y="158" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0c4a6e">★ D70 上部CF 無アルカリガラス (t = 0.25 mm / Ra &lt; 0.2 nm)</text>
          <!-- BM + RGB below -->
          <rect x="74" y="176" width="320" height="20" fill="url(#d70-rgb)" opacity="0.82"/>
          <text x="234" y="190" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">ブラックマトリクス(BM)＋RGBカラーフィルタ</text>
          <!-- Liquid crystal 3.2 um gap -->
          <rect x="74" y="196" width="320" height="24" fill="#e0f2fe" stroke="#38bdf8" stroke-dasharray="4 2"/>
          <text x="234" y="212" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369a1">IPS液晶層 (セルギャップ 3.20 ± 0.05 μm)</text>
          <!-- Lower TFT glass -->
          <rect x="58" y="220" width="352" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/>
          <text x="234" y="242" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">D71 下部TFT 無アルカリガラス基板</text>
          <!-- Fiducial mark callout -->
          <path d="M 74 146 L 86 146 M 80 140 L 80 152" stroke="#eab308" stroke-width="2.4"/>
          <text x="234" y="294" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0284c7">四隅レーザーフィデューシャルマークで上下基板を ±1 μm 精度貼合！</text>
          ${t(456,82,236,248,"なぜ「無アルカリ」必須？","#0f766e")}
          ${i(470,122,208,"普通窓ガラス: Na⁺イオン溶出",!1)}
          <text x="474" y="164" font-size="9.6" font-weight="600" fill="#881337">ナトリウム不純物が液晶へ溶け</text>
          <text x="474" y="180" font-size="9.6" font-weight="600" fill="#881337">電圧保持率低下・焼き付き発生</text>
          ${i(470,202,208,"EAGLE XG Slim: 不純物ゼロ",!0)}
          <text x="474" y="244" font-size="9.8" font-weight="700" fill="#065f46">• CTE = 3.2 ppm/K（反りなし）</text>
          <text x="474" y="262" font-size="9.8" font-weight="700" fill="#065f46">• 表面粗さ Ra &lt; 0.2 nm（無研磨）</text>
          <text x="474" y="280" font-size="9.8" font-weight="700" fill="#065f46">• 化学スリミングで 0.25mm極薄</text>
        `,cards:[{label:"どんな基板？",line1:"Corning EAGLE XG Slim級の",line2:"0.25mm無アルカリ・アルミノホウケイ酸"},{label:"スゴい工夫",line1:"溶融ダウンドロー法で研磨不要の",line2:"原子級平滑面(Ra<0.2nm)を実現"},{label:"撮影メリット",line1:"画面の端まで色ムラ・黒浮きゼロ",line2:"かつ4軸モニターの大幅軽量化"}]});case"lcd_tft_eagle_xg_glass":return l({badge:"D71",title:"下部TFT無アルカリガラス基板＆COGドライバー実装レッジ",analogy:"上のガラスより3mm長く突き出した「縁側」に極細チップを直載する下の基板",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"段差テラス（COG実装レッジ）断面構造","#0284c7")}
          <!-- Upper CF glass shorter -->
          <rect x="52" y="138" width="236" height="36" rx="4" fill="url(#d71-glass)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="170" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0c4a6e">上部CFガラス (表示エリア)</text>
          <!-- LC layer -->
          <rect x="64" y="174" width="212" height="18" fill="#bae6fd" stroke="#0284c7" stroke-dasharray="3 2"/>
          <!-- Lower TFT glass extending right to form COG ledge! -->
          <rect x="52" y="192" width="366" height="40" rx="4" fill="url(#d71-steel)" stroke="#0284c7" stroke-width="2.2"/>
          <text x="180" y="216" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0f172a">★ D71 下部TFT無アルカリガラス (0.25mm)</text>
          <!-- Extended COG Ledge area -->
          <rect x="292" y="182" width="122" height="10" fill="url(#d71-gold)"/>
          <!-- COG DDIC chip sitting right on ledge! -->
          <rect x="304" y="156" width="56" height="26" rx="3" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="332" y="173" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">COG DDIC</text>
          <!-- FPC attached at far right edge -->
          <rect x="366" y="172" width="52" height="10" rx="2" fill="url(#d71-kapton)"/>
          ${n(332,156,260,114,1,"COG実装レッジ (約3.0mm突出)","2,000本超のファンアウト配線を集約","#d97706")}
          ${n(390,178,310,274,2,"Tuffy防湿UV樹脂コート","単板露出部の割れ・腐食を保護","#059669")}
          ${t(456,82,236,248,"ELAレーザー耐熱スペック","#6366f1")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">歪点 T_strain &gt; 660 ℃</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• LTPS多結晶シリコン形成時の</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  エキシマレーザー瞬間1,000℃超</text>
          <text x="472" y="188" font-size="9.8" font-weight="600" fill="#334155">  アニールでも寸法収縮極小！</text>
          <text x="472" y="218" font-size="9.8" font-weight="600" fill="#4338ca">• 下端テラスへICを直接ACF圧着し</text>
          <text x="472" y="234" font-size="9.8" font-weight="600" fill="#4338ca">  超狭額縁の3.2型大画面を実現</text>
          ${i(470,280,208,"高耐熱LTPS母材＋狭額縁COG土台",!0)}
        `,cards:[{label:"特徴構造",line1:"上ガラスより下端が約3mm長い",line2:"COGドライバー直載テラス基板"},{label:"スゴい工夫",line1:"歪点660℃超の高耐熱ガラスが",line2:"LTPSレーザー結晶化プロセスに耐える"},{label:"撮影メリット",line1:"ドライバーICをガラスへ直結し",line2:"カメラ背面の限られた枠で画面最大化"}]});case"lcd_cf_acrylic_overcoat":return l({badge:"D72",title:"カラーフィルタ平坦化アクリルオーバーコート層（OC膜 1.8μm）",analogy:"RGB顔料のデコボコ段差を鏡のように真っ平らに均す「透明クリアニス層」",accent:"#db2777",accentSoft:"#fce7f3",body:`
          ${t(28,82,412,248,"RGB段差 0.8 μm → 0.05 μm 平坦化プロセス断面","#db2777")}
          <!-- Top CF Glass -->
          <rect x="54" y="118" width="360" height="24" fill="url(#d72-glass)" stroke="#0284c7"/>
          <text x="234" y="134" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">D70 上部CFガラス基板</text>
          <!-- Uneven BM + R/G/B resist steps -->
          <rect x="64" y="142" width="22" height="28" fill="#0f172a"/>
          <rect x="86" y="142" width="84" height="44" fill="#ef4444" fill-opacity="0.85"/>
          <text x="128" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">R</text>
          <rect x="170" y="142" width="22" height="28" fill="#0f172a"/>
          <rect x="192" y="142" width="84" height="36" fill="#22c55e" fill-opacity="0.85"/>
          <text x="234" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">G</text>
          <rect x="276" y="142" width="22" height="28" fill="#0f172a"/>
          <rect x="298" y="142" width="84" height="48" fill="#3b82f6" fill-opacity="0.85"/>
          <text x="340" y="170" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">B</text>
          <rect x="382" y="142" width="22" height="28" fill="#0f172a"/>
          <!-- Transparent Acrylic OC layer filling all steps flat! -->
          <path d="M 64 170 L 86 170 L 86 186 L 170 186 L 170 170 L 192 170 L 192 178 L 276 178 L 276 170 L 298 170 L 298 190 L 382 190 L 382 170 L 404 170 L 404 224 L 64 224 Z" fill="#f472b6" fill-opacity="0.32" stroke="#db2777" stroke-width="2"/>
          <text x="234" y="212" text-anchor="middle" font-size="10.8" font-weight="900" fill="#9d174d">★ D72 アクリルOC平坦化層 (1.8 μm) — 下面フラット度 &lt; 0.05 μm！</text>
          <!-- PI alignment & LC below -->
          <rect x="64" y="224" width="340" height="16" fill="#fef08a" stroke="#ca8a04"/>
          <text x="234" y="236" text-anchor="middle" font-size="9.5" font-weight="800" fill="#854d0e">D35 ポリイミド配向膜（均一密着）＋ 均一ギャップIPS液晶層</text>
          <text x="234" y="276" text-anchor="middle" font-size="10.4" font-weight="800" fill="#059669">イオン不純物ブロック壁：RGB顔料から液晶への汚染・焼き付きを完全封止！</text>
          ${t(456,82,236,248,"平坦化率 &gt; 93% の恩恵","#0284c7")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">IPS液晶は段差に超シビア</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• セルギャップが0.1μm狂うと</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  黒表示が白っぽく光漏れする</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#059669">• 1.8μmのOC膜がRGB段差を</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#059669">  0.05μm未満へ平滑化して解決！</text>
          <text x="472" y="242" font-size="9.8" font-weight="600" fill="#db2777">• 透過率 &gt; 98.5% / 耐熱無黄変</text>
          ${i(470,282,208,"均一黒締まり＋焼き付き防止層",!0)}
        `,cards:[{label:"どんな層？",line1:"RGBカラーフィルタ全面を覆う",line2:"厚さ1.8μmの透明アクリル平坦化膜"},{label:"スゴい工夫",line1:"RGB段差を93%以上平滑化しつつ",line2:"顔料イオンの液晶汚染も完全遮断"},{label:"撮影メリット",line1:"暗部の黒浮きムラ・色ムラがなく",line2:"長年の高輝度使用でも黄変しない"}]});case"lcd_tft_gate_gi_stack":return l({badge:"D73",title:"TFTゲート金属配線（Mo/Al/Mo）＆PECVDゲート絶縁膜（GI）",analogy:"数百万画素を1行ずつ開閉する「3層サンドイッチ金属配線」と「0.2μm最強絶縁シート」",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"ボトムゲートTFT積層断面（Mo/Al/Mo ＋ PECVD SiNx/SiO₂）","#0ea5e9")}
          <!-- TFT Glass -->
          <rect x="54" y="256" width="360" height="32" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          <text x="234" y="276" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">下部無アルカリTFTガラス基板</text>
          <!-- Mo/Al/Mo 3-layer gate stack -->
          <rect x="136" y="244" width="196" height="12" fill="#475569"/>
          <rect x="136" y="220" width="196" height="24" fill="url(#d73-steel)" stroke="#334155"/>
          <rect x="136" y="208" width="196" height="12" fill="#475569"/>
          <text x="234" y="236" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">Mo / Al / Mo 3層低抵抗ゲート電極</text>
          <!-- PECVD SiNx / SiO2 Gate Insulator conformal arch -->
          <path d="M 54 242 L 122 242 L 136 184 L 332 184 L 346 242 L 414 242 L 414 256 L 334 256 L 320 208 L 148 208 L 134 256 L 54 256 Z" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="2"/>
          <text x="234" y="199" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0c4a6e">PECVD SiNx / SiO₂ ゲート絶縁膜 GI (200 nm / 耐圧 &gt; 8 MV/cm)</text>
          <!-- Gate pulse waveform on top -->
          <polyline points="64,146 116,146 116,118 164,118 164,146 240,146 240,118 288,118 288,146 396,146" fill="none" stroke="#e11d48" stroke-width="2.4"/>
          <text x="140" y="112" text-anchor="middle" font-size="9.8" font-weight="800" fill="#e11d48">VGH +18V (ON)</text>
          <text x="210" y="160" text-anchor="middle" font-size="9.8" font-weight="800" fill="#475569">VGL −9V (OFF)</text>
          ${t(456,82,236,248,"狭額縁の秘密: GOA内蔵","#6366f1")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">左右端へ走査回路を直接印刷</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 外付けゲートドライバICを廃止し</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  ガラス左右端にGOA回路を形成</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#0284c7">• MoキャップがAlのヒロック突起</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#0284c7">  (絶縁破壊)を完全ブロック！</text>
          <text x="472" y="242" font-size="9.8" font-weight="600" fill="#059669">• 27V振幅パルスをリークゼロ駆動</text>
          ${i(470,282,208,"200nm高耐圧GI＋狭額縁GOA",!0)}
        `,cards:[{label:"どんな層？",line1:"Mo/Al/Mo 3層走査ゲート線と",line2:"PECVD SiNx/SiO₂ 200nm絶縁層"},{label:"スゴい工夫",line1:"AlをMoで挟み突起破壊を防ぎつつ",line2:"左右枠へGOA走査回路を一体形成"},{label:"撮影メリット",line1:"120Hz高速スキャンでも遅延ゼロ",line2:"＆左右ベゼル幅を極限まで細線化"}]});case"lcd_ltps_active_sd_metal":return l({badge:"D74",title:"LTPS多結晶シリコンチャネル・S/D配線＆画素保持容量 C_s",analogy:"1画素ごとの「超極小電子蛇口（LTPS）」と明るさを記憶する「電気貯水タンク（Cs）」",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          ${t(28,82,412,248,"1サブピクセル内部のLTPS-TFT＋保持容量 C_s 等価＆断面図","#4f46e5")}
          <!-- LTPS Poly-Si active island + Source/Drain contacts -->
          <rect x="112" y="206" width="204" height="30" rx="5" fill="#6366f1" stroke="#312e81" stroke-width="1.8"/>
          <text x="214" y="225" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">LTPS多結晶Siチャネル (μ ≈ 100 cm²/Vs)</text>
          <!-- Source & Drain metal bridges -->
          <rect x="64" y="152" width="76" height="24" rx="4" fill="url(#d74-copper)" stroke="#7c2d12" stroke-width="1.5"/>
          <text x="102" y="168" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Source(データ線)</text>
          <rect x="116" y="176" width="16" height="30" fill="#eab308"/>
          <rect x="288" y="152" width="88" height="24" rx="4" fill="url(#d74-copper)" stroke="#7c2d12" stroke-width="1.5"/>
          <text x="332" y="168" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Drain(画素側)</text>
          <rect x="296" y="176" width="16" height="30" fill="#eab308"/>
          <!-- Gate below -->
          <rect x="166" y="248" width="96" height="20" rx="3" fill="#475569"/>
          <text x="214" y="262" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">Gate走査線</text>
          <!-- Storage Capacitor Cs on right -->
          <rect x="356" y="198" width="66" height="66" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="374" y1="224" x2="404" y2="224" stroke="#1d4ed8" stroke-width="3"/>
          <line x1="374" y1="234" x2="404" y2="234" stroke="#1d4ed8" stroke-width="3"/>
          <text x="389" y="216" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1e40af">保持容量 C_s</text>
          <text x="389" y="254" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e3a8a">階調電圧を保持</text>
          <!-- Electron flow arrow -->
          <path d="M 140 221 L 284 221" stroke="#fde047" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#d74-arrAmber)"/>
          ${t(456,82,236,248,"a-Si vs LTPS 200倍の差","#0284c7")}
          <text x="472" y="130" font-size="10.2" font-weight="800" fill="#64748b">従来 a-Si (移動度 0.5)</text>
          <rect x="472" y="138" width="20" height="16" rx="3" fill="#94a3b8"/>
          <text x="498" y="150" font-size="9.5" font-weight="700" fill="#64748b">TFTが大きく開口率が低い</text>
          <text x="472" y="182" font-size="10.2" font-weight="800" fill="#4f46e5">最新 LTPS (移動度 100!)</text>
          <rect x="472" y="190" width="196" height="18" rx="4" fill="#6366f1"/>
          <text x="570" y="203" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">約 200 倍高速 → TFT超極小！</text>
          <text x="472" y="232" font-size="9.8" font-weight="600" fill="#334155">• 400+ ppi の3.2型210万ドットでも</text>
          <text x="472" y="248" font-size="9.8" font-weight="600" fill="#334155">  光を通す窓(開口率)を広く確保！</text>
          ${i(470,282,208,"高開口率×高精細210万ドット",!0)}
        `,cards:[{label:"どんな素子？",line1:"ELAレーザー結晶化LTPS半導体と",line2:"S/Dデータ線・補助保持容量 C_s"},{label:"スゴい工夫",line1:"移動度200倍でTFTサイズを極小化",line2:"遮光金属で1,000nit光リークも防止"},{label:"撮影メリット",line1:"高精細な210万ドット画面でも",line2:"明るく滑らかな120Hz表示を実現"}]});case"lcd_passivation_pln_vias":return l({badge:"D75",title:"SiNxパッシベーション＋有機平坦化膜（PLN）＆コンタクトビア",analogy:"配線ノイズを遮断する「厚い透明絶縁マット」と電気を通す「ミクロの縦穴マンホール」",accent:"#7c3aed",accentSoft:"#f3e8ff",body:`
          ${t(28,82,412,248,"低誘電率PLN層(2.5 μm)＋径3 μmテーパーコンタクトビア断面","#7c3aed")}
          <!-- Lower S/D Metal & Drain -->
          <rect x="58" y="252" width="120" height="24" rx="3" fill="url(#d75-copper)"/>
          <text x="118" y="268" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">データ配線 (Data)</text>
          <rect x="218" y="252" width="184" height="24" rx="3" fill="url(#d75-gold)"/>
          <text x="310" y="268" text-anchor="middle" font-size="9.8" font-weight="800" fill="#451a03">TFTドレイン電極</text>
          <!-- SiNx Passivation -->
          <rect x="58" y="236" width="222" height="16" fill="#0284c7" fill-opacity="0.55"/>
          <rect x="336" y="236" width="66" height="16" fill="#0284c7" fill-opacity="0.55"/>
          <!-- Thick Low-k Organic PLN layer with tapered Contact Via opening -->
          <path d="M 58 158 L 258 158 L 280 236 L 58 236 Z" fill="#a855f7" fill-opacity="0.28" stroke="#7c3aed" stroke-width="1.8"/>
          <path d="M 358 158 L 402 158 L 402 236 L 336 236 Z" fill="#a855f7" fill-opacity="0.28" stroke="#7c3aed" stroke-width="1.8"/>
          <text x="158" y="198" text-anchor="middle" font-size="10.5" font-weight="900" fill="#581c87">有機PLN膜 (t=2.5μm / ε=3.0)</text>
          <text x="158" y="214" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">データ線との寄生容量を 1/6 へ！</text>
          <!-- Top IPS ITO electrode descending cleanly into tapered via! -->
          <path d="M 58 148 L 254 148 L 284 246 L 332 246 L 362 148 L 402 148" fill="none" stroke="#059669" stroke-width="7" stroke-linejoin="round"/>
          <text x="234" y="136" text-anchor="middle" font-size="10.5" font-weight="900" fill="#065f46">上部IPS透明ITOくし歯電極（データ線の上まで拡大＝高開口率！）</text>
          ${n(308,224,308,112,1,"コンタクトビア (径3μm)","テーパー形状でITO段切れ防止","#059669","middle")}
          ${t(456,82,236,248,"2重絶縁が画質を変える理由","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">① SiNx無機膜 (250nm)</text>
          <text x="472" y="150" font-size="9.6" font-weight="600" fill="#334155">有機層からの水分・ガスを遮断し</text>
          <text x="472" y="166" font-size="9.6" font-weight="600" fill="#334155">LTPSトランジスタ劣化を防止</text>
          <text x="472" y="196" font-size="10.5" font-weight="800" fill="#7c3aed">② 厚膜有機PLN (2.5μm)</text>
          <text x="472" y="214" font-size="9.6" font-weight="600" fill="#334155">低誘電率＋厚膜で配線ノイズ結合を</text>
          <text x="472" y="230" font-size="9.6" font-weight="600" fill="#334155">1/6に減らし縦クロストーク解消！</text>
          ${i(470,282,208,"高開口率×低消費電力×無ムラ",!0)}
        `,cards:[{label:"どんな層？",line1:"SiNx防湿膜＋低誘電率2.5μm有機PLN",line2:"＋径3μm ITO導通コンタクトビア"},{label:"スゴい工夫",line1:"配線との寄生容量を1/6へ激減させ",line2:"データ線の上まで画素電極を拡大"},{label:"撮影メリット",line1:"縦スジのクロストークが消え",line2:"同じ電力でも画面がいっそう明るい"}]});case"lcd_ag_common_odf_seal":return l({badge:"D76",title:"上下基板間 Ag共通電極トランスファー＆ODF UV封止シール",analogy:"液晶を閉じ込める「UV硬化ダム」と4隅で上下の静電気を繋ぐ「金粒入りの銀の柱」",accent:"#9333ea",accentSoft:"#f3e8ff",body:`
          ${t(28,82,412,248,"ODF真空液晶封止外周壁＆4隅銀トランスファードット断面","#9333ea")}
          <!-- Top CF Glass with backside ITO ESD coating -->
          <rect x="52" y="128" width="364" height="24" rx="3" fill="url(#d76-glass)" stroke="#0284c7"/>
          <line x1="52" y1="126" x2="416" y2="126" stroke="#14b8a6" stroke-width="3.5"/>
          <text x="234" y="118" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f766e">CFガラス裏面 帯電防止ITO膜（静電気を逃がす必要あり）</text>
          <!-- Perimeter UV Main Seal Wall with glass fiber spacers -->
          <rect x="116" y="152" width="46" height="72" fill="#a855f7" stroke="#6b21a8" stroke-width="1.6"/>
          <circle cx="139" cy="188" r="10" fill="#f8fafc" stroke="#475569"/>
          <text x="139" y="191" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0f172a">3.2μm</text>
          <!-- Conductive Ag Transfer Dot outside seal wall bridging CF -> TFT GND! -->
          <rect x="64" y="152" width="38" height="72" rx="14" fill="url(#d76-steel)" stroke="#475569" stroke-width="1.6"/>
          <circle cx="76" cy="174" r="4.5" fill="#eab308"/>
          <circle cx="90" cy="192" r="4.5" fill="#eab308"/>
          <circle cx="78" cy="210" r="4.5" fill="#eab308"/>
          <!-- Liquid crystal pool inside right -->
          <rect x="162" y="152" width="244" height="72" fill="#e0f2fe"/>
          <text x="284" y="192" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">ODF滴下注入 IPS液晶層（完全真空密閉）</text>
          <!-- Bottom TFT Glass -->
          <rect x="52" y="224" width="364" height="26" rx="3" fill="#cbd5e1" stroke="#64748b"/>
          <text x="234" y="241" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">下部TFTガラス基板（カメラ基準GND電位）</text>
          ${n(83,188,134,286,1,"Agトランスファードット(4隅)","Au微粒子でCF↔TFTを<10Ω導通","#0f766e")}
          ${n(139,156,260,286,2,"ODF UVメインシール","防湿気密＋3.2μmギャップ固定","#7c3aed")}
          ${t(456,82,236,248,"なぜ四隅の銀ドットが重要？","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">指の静電気による画面乱れ防止</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 上部ガラスが浮遊電位だと</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  冬の静電気で画面が白化乱調</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#059669">• 4隅の金メッキ球入り銀柱が</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#059669">  10Ω未満で即座にアース逃がし</text>
          <text x="472" y="242" font-size="9.8" font-weight="600" fill="#7c3aed">• 85℃/85%RH 1,000時間耐湿</text>
          ${i(470,282,208,"気密液晶封止＋ESD帯電ゼロ",!0)}
        `,cards:[{label:"どんな構造？",line1:"ODF真空滴下UVメインシール壁と",line2:"4隅の導電性銀トランスファードット"},{label:"スゴい工夫",line1:"3.2μmファイバースペーサー混入＆",line2:"Au導電微粒子で上下ガラスを低抵抗接続"},{label:"撮影メリット",line1:"真冬の乾燥した指先で触れても",line2:"静電気ムラが起きず長期気密も万全"}]});case"lcd_upper_diffuser_film":return l({badge:"D77",title:"上部光学拡散保護シート（トップディフューザー）",analogy:"尖ったプリズムの山を守りシマシマ干渉（モアレ）を消す「優しいすりガラスベール」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"上部ディフューザー(D77) vs 下部ディフューザー(D39) の決定的な違い","#475569")}
          <!-- Stack showing D39 Bottom -> V-BEF/H-BEF -> D77 Top Diffuser -> IPS -->
          <rect x="64" y="114" width="340" height="28" rx="4" fill="#1e293b"/>
          <text x="234" y="132" text-anchor="middle" font-size="10.2" font-weight="800" fill="#f8fafc">IPS液晶セル＋背面偏光板 / DBEF</text>
          <!-- Highlighted D77 Top Diffuser -->
          <rect x="64" y="152" width="340" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/>
          <text x="234" y="168" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0369a1">★ D77 上部トップディフューザー（低ヘイズ 25〜45% / 透過&gt;90%）</text>
          <text x="234" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">微細ビーズ保護層：プリズム頂点の傷防止＋画素モアレ消去</text>
          <!-- Delicate 90-deg Prism peaks below -->
          <path d="M 64 218 L 80 194 L 96 218 L 112 194 L 128 218 L 144 194 L 160 218 L 176 194 L 192 218 L 208 194 L 224 218 L 240 194 L 256 218 L 272 194 L 288 218 L 304 194 L 320 218 L 336 194 L 352 218 L 368 194 L 384 218 L 404 194" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="234" y="236" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">D78/D79 V-BEF・H-BEF 尖った90°プリズム頂点（傷に超弱い）</text>
          <!-- D39 Bottom Diffuser -->
          <rect x="64" y="250" width="340" height="30" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          <text x="234" y="269" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">D39 下部ディフューザー（高ヘイズ 85〜95%：導光板ドット隠し）</text>
          ${t(456,82,236,248,"なぜ上下2枚必要なの？","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">役割が180°異なる2枚の拡散板</text>
          <text x="472" y="156" font-size="9.8" font-weight="700" fill="#475569">• 下部(D39): 強力拡散でLGPの</text>
          <text x="472" y="172" font-size="9.8" font-weight="700" fill="#475569">  印刷ドット粒を完全にぼかす</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#0284c7">• 上部(D77): 弱い拡散でBEFの</text>
          <text x="472" y="214" font-size="9.8" font-weight="700" fill="#0284c7">  正面輝度を殺さず傷＆モアレ除去</text>
          <text x="472" y="242" font-size="9.8" font-weight="600" fill="#059669">• 斜め45°の輝度急落も滑らか化</text>
          ${i(470,282,208,"プリズム保護＋モアレ完全ゼロ",!0)}
        `,cards:[{label:"どんなシート？",line1:"BEFプリズム直上に重ねる",line2:"低ヘイズ(25-45%)上部拡散保護膜"},{label:"スゴい工夫",line1:"下部拡散板(D39)より光を散らさず",line2:"集光輝度を保ちつつモアレと傷を防ぐ"},{label:"撮影メリット",line1:"画面を強くタッチしても白点傷が",line2:"つかず斜め視野の明るさも自然"}]});case"lcd_v_bef_prism_film":return l({badge:"D78",title:"垂直軸マイクロプリズム集光フィルム（V-BEF：頂角90°・24μm）",analogy:"上下に逃げる光を正面へギュッと集め直す「上下方向の光のメガホン」",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"頂角90°三角プリズム 屈折集光＋全反射(TIR)リサイクル光学図","#d97706")}
          <!-- Enlarged 90-deg prism teeth cross-section -->
          <polygon points="64,250 144,170 224,250 304,170 384,250" fill="#fef08a" fill-opacity="0.72" stroke="#d97706" stroke-width="2.2"/>
          <rect x="64" y="250" width="320" height="20" fill="#fde68a" stroke="#d97706"/>
          <text x="224" y="264" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">PETベース基材（ピッチ 24 μm / n ≈ 1.59 高屈折アクリルプリズム）</text>
          <!-- Ray 1: Within +-35 deg -> refracted straight up to viewer! -->
          <polyline points="116,304 128,224 144,114" fill="none" stroke="#059669" stroke-width="2.6" marker-end="url(#d78-arrGreen)"/>
          <text x="144" y="108" text-anchor="middle" font-size="10.2" font-weight="900" fill="#059669">正面へ集束！ (+55–60%)</text>
          <!-- Ray 2: Steep off-axis ray -> TIR double bounce back down to ESR mirror and recycled! -->
          <polyline points="264,304 286,216 322,216 336,304" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#d78-arrRed)"/>
          <text x="342" y="156" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">90°頂角で2回全反射(TIR)</text>
          <text x="342" y="170" text-anchor="middle" font-size="9.2" font-weight="700" fill="#be123c">→ 下のESR鏡へ戻し再循環！</text>
          <!-- ESR reflector line at bottom -->
          <line x1="64" y1="308" x2="384" y2="308" stroke="#64748b" stroke-width="4"/>
          <text x="224" y="322" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">下部 ESR高反射ミラー（角度を変えて何度でも正面へリサイクル）</text>
          ${t(456,82,236,248,"V-BEF 単層ゲインの威力","#0284c7")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">3.2型短辺に約 1,900 本の稜線</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 水平方向に走る微細プリズムが</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  上下方向の逃散光を±35°へ集光</text>
          <rect x="472" y="194" width="204" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="574" y="218" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">単層ゲイン ≈ 1.58×</text>
          <text x="574" y="238" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">電力そのまま明るさ +58%！</text>
          <text x="574" y="254" text-anchor="middle" font-size="9.2" font-weight="600" fill="#78350f">先端微細R加工で欠け耐性も強化</text>
          ${i(470,282,208,"上下方向の無電力・光学輝度増幅",!0)}
        `,cards:[{label:"どんなフィルム？",line1:"頂角90°・24μmピッチの水平配列",line2:"垂直軸集光マイクロプリズム(V-BEF)"},{label:"スゴい工夫",line1:"正面光は屈折集束し斜め光は",line2:"90°全反射でESR鏡へ戻し再循環"},{label:"撮影メリット",line1:"1枚で正面輝度が約1.6倍に向上",line2:"バッテリー消費ゼロ増で屋外鮮明"}]});case"lcd_h_bef_prism_film":return l({badge:"D79",title:"水平軸直交マイクロプリズムフィルム（H-BEF：クロス+115%）",analogy:"V-BEFと90°十字に重ねて上下左右すべての光を正面へ集め「明るさ2.15倍」にする相棒",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          ${t(28,82,412,248,"V-BEF × H-BEF 90°直交（Crossed BEF）2軸輝度ブースト図","#ea580c")}
          <!-- Bottom V-BEF horizontal ridges -->
          <rect x="64" y="232" width="160" height="72" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          ${[246,258,270,282,294].map(e=>`<line x1="72" y1="${e}" x2="216" y2="${e}" stroke="#d97706" stroke-width="2"/>`).join("")}
          <text x="144" y="224" text-anchor="middle" font-size="10.2" font-weight="800" fill="#b45309">D78 V-BEF (横稜線＝上下集光)</text>
          <!-- Plus sign -->
          <text x="242" y="274" text-anchor="middle" font-size="22" font-weight="900" fill="#ea580c">×</text>
          <!-- Top H-BEF vertical ridges -->
          <rect x="260" y="232" width="160" height="72" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
          ${[278,296,314,332,350,368,386,404].map(e=>`<line x1="${e}" y1="240" x2="${e}" y2="296" stroke="#ea580c" stroke-width="2"/>`).join("")}
          <text x="340" y="224" text-anchor="middle" font-size="10.2" font-weight="900" fill="#c2410c">★ D79 H-BEF (縦稜線＝左右集光)</text>
          <!-- Combined luminance bar comparison -->
          <text x="64" y="132" font-size="10.2" font-weight="800" fill="#475569">LED単体 (1.00×)</text>
          <rect x="190" y="120" width="66" height="16" rx="4" fill="#94a3b8"/>
          <text x="64" y="158" font-size="10.2" font-weight="800" fill="#d97706">V-BEF 1枚 (1.58×)</text>
          <rect x="190" y="146" width="104" height="16" rx="4" fill="#f59e0b"/>
          <text x="64" y="184" font-size="10.2" font-weight="900" fill="#ea580c">V+H クロス (2.15×!)</text>
          <rect x="190" y="172" width="144" height="16" rx="4" fill="#ea580c"/>
          <text x="342" y="184" font-size="10.5" font-weight="900" fill="#ea580c">+115%!</text>
          ${t(456,82,236,248,"DBEF(D38)との3段掛け算","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">合計 3.4倍超の光学リサイクル！</text>
          <text x="472" y="158" font-size="10" font-weight="700" fill="#b45309">V-BEF (1.55×) × H-BEF (1.40×)</text>
          <text x="472" y="176" font-size="10" font-weight="700" fill="#4f46e5">× DBEF偏光再生 (1.60×)</text>
          <text x="472" y="200" font-size="12.5" font-weight="900" fill="#059669">= 実効輝度 約 3.47 倍！</text>
          <text x="472" y="232" font-size="9.6" font-weight="600" fill="#334155">裏面アンチウェットアウト処理で</text>
          <text x="472" y="248" font-size="9.6" font-weight="600" fill="#334155">2枚間のニュートンリングも防止</text>
          ${i(470,282,208,"屋外晴天1,000nitを省電力実現",!0)}
        `,cards:[{label:"どんなフィルム？",line1:"V-BEFと90°直交積層する",line2:"水平軸集光マイクロプリズム(H-BEF)"},{label:"スゴい工夫",line1:"2枚クロスで+115%増幅し、さらに",line2:"DBEFと合算し実効輝度3.4倍超"},{label:"撮影メリット",line1:"NP-FZ100の電池消費を半減しつつ",line2:"真夏ピーカンでもクッキリ確認"}]});case"lcd_lgp_vgroove_edge_tape":return l({badge:"D80",title:"導光板(LGP)入光端マイクロV溝＆3辺白色高反射エッジテープ",analogy:"LEDの粒ムラを入り口のギザギザ溝で混ぜ合わせ、端の白い鏡テープで光を逃がさない構造",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"PMMA導光板 平面光学ミキシング＆3辺リターン反射図","#0284c7")}
          <!-- 3-side White TiO2 Reflective Tape border -->
          <rect x="74" y="114" width="320" height="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
          <rect x="74" y="114" width="12" height="156" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
          <rect x="382" y="114" width="12" height="156" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
          <text x="234" y="108" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">3辺高反射白色エッジテープ（R &gt; 97%：端から逃げる光を全折り返し）</text>
          <!-- PMMA LGP active region -->
          <rect x="86" y="126" width="296" height="134" fill="#e0f2fe" fill-opacity="0.55" stroke="#7dd3fc"/>
          <!-- Micro-V-Groove serrated light-incident bottom edge -->
          <path d="M 86 260 L 98 272 L 110 260 L 122 272 L 134 260 L 146 272 L 158 260 L 170 272 L 182 260 L 194 272 L 206 260 L 218 272 L 230 260 L 242 272 L 254 260 L 266 272 L 278 260 L 290 272 L 302 260 L 314 272 L 326 260 L 338 272 L 350 260 L 362 272 L 382 260" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Side-view LEDs beneath V-groove -->
          ${[122,194,266,338].map(e=>`
            <rect x="${e-12}" y="284" width="24" height="14" rx="2" fill="#f59e0b" stroke="#92400e"/>
            <line x1="${e}" y1="282" x2="${e-26}" y2="210" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#d80-arrAmber)"/>
            <line x1="${e}" y1="282" x2="${e+26}" y2="210" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#d80-arrAmber)"/>`).join("")}
          <!-- Ray bouncing off top & right edge tapes -->
          <polyline points="292,208 380,156 318,128 242,172" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#d80-arrGreen)"/>
          <text x="234" y="316" text-anchor="middle" font-size="10.2" font-weight="800" fill="#b45309">入光端マイクロV溝がLED間(6mmピッチ)の光を瞬時に横拡散ミキシング！</text>
          ${t(456,82,236,248,"ホットスポット解消効果","#059669")}
          ${i(470,122,208,"平滑端面: 下端に明暗の粒ムラ",!1)}
          <text x="474" y="164" font-size="9.6" font-weight="600" fill="#881337">LEDの真正面だけ明るく間が暗い</text>
          <text x="474" y="180" font-size="9.6" font-weight="600" fill="#881337">ホットスポットが画面下端に出現</text>
          ${i(470,202,208,"V溝＋3辺鏡: ミキシング<2.5mm",!0)}
          <text x="474" y="244" font-size="9.8" font-weight="700" fill="#065f46">• 入光効率 η &gt; 88%</text>
          <text x="474" y="262" font-size="9.8" font-weight="700" fill="#065f46">• 端からの光漏れ(ライトブリード)</text>
          <text x="474" y="278" font-size="9.8" font-weight="700" fill="#065f46">  もゼロで狭額縁全面が均一発光！</text>
        `,cards:[{label:"どんな細部？",line1:"LGP入光端の微細V溝セレーションと",line2:"残り3辺を囲む反射率97%白色テープ"},{label:"スゴい工夫",line1:"2.5mm以内でLED粒ムラを均一化し",line2:"端面抜け光を内部へ徹底折り返し"},{label:"撮影メリット",line1:"画面の四隅や下端がムラなく均一",line2:"ベゼル際からの白浮き光漏れゼロ"}]});case"lcd_blu_metal_back_bezel":return l({badge:"D81",title:"プレス成形ステンレスBLUバックシャーシ＆ESR鏡面固定粘着層",analogy:"バックライト光学シート全部を1枚にまとめて爪でロックする「ステンレス製お盆トレー」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"LCM独立モジュール保持構造（0.25mm SUS304＋折曲げ爪×6）","#475569")}
          <!-- U-shaped stamped SUS304 metal tray wrapping white mold frame & optical stack -->
          <path d="M 64 148 L 80 148 L 80 264 L 388 264 L 388 148 L 404 148 L 404 282 L 64 282 Z" fill="url(#d81-steel)" stroke="#334155" stroke-width="2"/>
          <!-- Fold-over locking clips at top left & right -->
          <rect x="64" y="138" width="28" height="12" rx="2" fill="#475569"/>
          <rect x="376" y="138" width="28" height="12" rx="2" fill="#475569"/>
          <!-- White mold frame inside walls -->
          <rect x="82" y="152" width="18" height="108" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="368" y="152" width="18" height="108" fill="#f8fafc" stroke="#94a3b8"/>
          <!-- Optical stack inside tray -->
          <rect x="102" y="160" width="264" height="24" fill="#fef3c7" stroke="#d97706"/>
          <text x="234" y="176" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">DBEF / 上部拡散 / V-BEF / H-BEF / 下部拡散</text>
          <rect x="102" y="190" width="264" height="32" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="234" y="210" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">PMMA導光板(LGP) ＋ LEDバー熱接触</text>
          <rect x="102" y="228" width="264" height="18" fill="#ffffff" stroke="#64748b"/>
          <text x="234" y="241" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">3M ESR 高反射多層ポリマーミラー (R=98.5%)</text>
          <!-- ESR double-sided perimeter PSA -->
          <rect x="102" y="250" width="264" height="12" fill="#fcd34d" stroke="#b45309"/>
          <text x="234" y="259" text-anchor="middle" font-size="8.8" font-weight="900" fill="#78350f">ESR固定用 無黄変両面PSA粘着フレーム（浮き・シワ防止）</text>
          <text x="234" y="302" text-anchor="middle" font-size="10.4" font-weight="900" fill="#1e293b">SUS304 0.25mm プレス底面トレー（平面度 &lt; 0.08 mm 維持）</text>
          ${t(456,82,236,248,"1枚で3役のマルチ構造体","#0284c7")}
          <rect x="470" y="122" width="208" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="482" y="142" font-size="10.5" font-weight="800" fill="#0f172a">① 光学シート一体ロック</text>
          <text x="482" y="160" font-size="9.5" font-weight="600" fill="#334155">6か所の折曲げ爪でズレ・浮きゼロ</text>
          <rect x="470" y="180" width="208" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="482" y="200" font-size="10.5" font-weight="800" fill="#ea580c">② LED一次放熱ヒートスプレッダ</text>
          <text x="482" y="218" font-size="9.5" font-weight="600" fill="#334155">LEDバーの熱を背面全面へ即拡散</text>
          <rect x="470" y="238" width="208" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="482" y="258" font-size="10.5" font-weight="800" fill="#0284c7">③ EMI金属ファラデーシールド</text>
          <text x="482" y="276" font-size="9.5" font-weight="600" fill="#334155">背面基板ノイズからIPSセルを遮蔽</text>
        `,cards:[{label:"どんな部品？",line1:"0.25mm厚SUS304プレス絞り成形の",line2:"BLU金属バックトレー＆ESR粘着層"},{label:"スゴい工夫",line1:"平面度0.08mm未満の剛性保持と",line2:"LED放熱・EMI遮蔽を1枚で兼任"},{label:"撮影メリット",line1:"長年の振動でも光学シートがズレず",line2:"画面中央の輝度ムラやノイズを防止"}]});case"lcd_led_mcpcb_ntc":return l({badge:"D82",title:"LEDバー高熱伝導アルミMCPCB・バランス抵抗＆NTCサーミスタ",analogy:"真夏1,000nitのLED発熱をアルミ板で逃がしつつ中央の「温度計チップ」で守る仕組み",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"アルミ金属コア基板(MCPCB)＋NTCサーマルフォールドバック回路","#d97706")}
          <!-- Aluminum MCPCB cross-section bar -->
          <rect x="52" y="206" width="364" height="30" rx="4" fill="url(#d82-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="234" y="225" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">高熱伝導アルミニウム金属コア板 (k &gt; 2.0 W/mK → BLU枠へ即放熱)</text>
          <rect x="52" y="192" width="364" height="14" fill="#ffffff" stroke="#cbd5e1"/>
          <!-- 8 Side-view LEDs + Balance resistors + Center red NTC thermistor -->
          ${[76,118,160,202,266,308,350,392].map(e=>`
            <rect x="${e-10}" y="172" width="20" height="20" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
            <line x1="${e}" y1="168" x2="${e}" y2="146" stroke="#f59e0b" stroke-width="2" marker-end="url(#d82-arrAmber)"/>`).join("")}
          <!-- Center NTC thermistor -->
          <rect x="220" y="168" width="28" height="24" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <text x="234" y="184" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">NTC</text>
          ${n(234,168,234,122,1,"10kΩ NTCサーミスタ","T_j > 85℃で自動電流保護","#e11d48","middle")}
          <!-- Thermal flow arrows downward -->
          ${[110,234,358].map(e=>`<line x1="${e}" y1="238" x2="${e}" y2="274" stroke="#ea580c" stroke-width="2.4" marker-end="url(#d82-arrRed)"/>`).join("")}
          <text x="234" y="294" text-anchor="middle" font-size="10.4" font-weight="800" fill="#c2410c">熱をSUSバックシャーシへ逃がしKSF赤蛍光体の温度消光（色ズレ）を防止！</text>
          ${t(456,82,236,248,"温度保護カーブ（フォールドバック）","#e11d48")}
          <!-- Graph axes -->
          <line x1="484" y1="254" x2="670" y2="254" stroke="#64748b" stroke-width="1.4"/>
          <line x1="484" y1="132" x2="484" y2="254" stroke="#64748b" stroke-width="1.4"/>
          <text x="577" y="272" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">LED温度 T_j (℃) →</text>
          <text x="476" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569" transform="rotate(-90 476 192)">LED電流 %</text>
          <!-- Foldback knee curve -->
          <polyline points="484,152 586,152 658,232" fill="none" stroke="#ea580c" stroke-width="3"/>
          <line x1="586" y1="132" x2="586" y2="254" stroke="#e11d48" stroke-dasharray="3 2"/>
          <text x="586" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e11d48">85℃保護開始</text>
          <text x="536" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">100% フル発光</text>
          ${i(470,286,208,"白点6500K維持＋熱劣化ガード",!0)}
        `,cards:[{label:"どんな部品？",line1:"アルミ金属基板MCPCBに並んだLEDと",line2:"均光バランス抵抗＋10kΩ NTC温度計"},{label:"スゴい工夫",line1:"金属コアで熱を逃がしつつ85℃超で",line2:"自動フォールドバックし色ズレを防止"},{label:"撮影メリット",line1:"真夏の炎天下に高輝度モードで",line2:"撮り続けても画面色がズレず長寿命"}]});case"lcd_boost_schottky_rset":return l({badge:"D83",title:"28V LED昇圧コンバータ（40V MOSFET・ショットキー・R_set）",analogy:"7.2V電池を1秒に120万回汲み上げて28V定電流を作る「超音波・電気ポンプ」",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          ${t(28,82,424,248,"TPS61165級 1.2 MHz 定電流LEDブースト回路ブロック図","#ea580c")}
          <!-- Circuit schematic: Vin -> Inductor L -> Diode D -> 10x LED string -> Rset -> GND -->
          <rect x="46" y="144" width="54" height="32" rx="6" fill="#0284c7"/>
          <text x="73" y="164" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">電池7.2V</text>
          <!-- Inductor coils -->
          <path d="M 100 160 L 116 160 Q 124 142 132 160 Q 140 142 148 160 Q 156 142 164 160 L 182 160" fill="none" stroke="#475569" stroke-width="3"/>
          <text x="140" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">L (10–22μH)</text>
          <!-- 40V MOSFET switch to GND -->
          <rect x="166" y="206" width="68" height="44" rx="6" fill="#1e293b" stroke="#ea580c" stroke-width="1.8"/>
          <text x="200" y="226" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fdba74">40V MOSFET</text>
          <text x="200" y="241" text-anchor="middle" font-size="8.8" font-weight="700" fill="#f8fafc">1.2 MHz SW</text>
          <line x1="182" y1="160" x2="182" y2="206" stroke="#ea580c" stroke-width="2.2"/>
          <!-- Fast Schottky Diode -->
          <polygon points="214,148 214,172 238,160" fill="#ea580c"/>
          <path d="M 238 148 L 238 172 L 244 172 M 238 148 L 232 148" fill="none" stroke="#9a3412" stroke-width="2.4"/>
          <text x="228" y="138" text-anchor="middle" font-size="9.2" font-weight="800" fill="#c2410c">40Vショットキー</text>
          <line x1="182" y1="160" x2="214" y2="160" stroke="#475569" stroke-width="2.2"/>
          <line x1="238" y1="160" x2="296" y2="160" stroke="#ea580c" stroke-width="2.4"/>
          <text x="274" y="150" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">28 V!</text>
          <!-- 10-LED series string -->
          <rect x="296" y="136" width="132" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="362" y="158" text-anchor="middle" font-size="10.2" font-weight="900" fill="#b45309">直列 LED 8〜10灯</text>
          <text x="362" y="174" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">(定電流 I_LED 駆動)</text>
          <!-- Precision Rset shunt feedback -->
          <line x1="362" y1="184" x2="362" y2="220" stroke="#059669" stroke-width="2.2"/>
          <rect x="318" y="220" width="88" height="30" rx="5" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
          <text x="362" y="239" text-anchor="middle" font-size="10" font-weight="900" fill="#065f46">R_set (200 mV)</text>
          <!-- Feedback line back to Boost IC -->
          <polyline points="318,235 234,235" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#d83-arrGreen)"/>
          <text x="276" y="274" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">FB = 200 mV 精密帰還 → 電池残量が変わっても明るさ一定！</text>
          <text x="234" y="308" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">38V OVP（オープンLED過電圧保護）内蔵で断線時も安全停止</text>
          ${t(466,82,226,248,"1.2 MHz超音波駆動の意味","#0284c7")}
          <text x="480" y="132" font-size="10.5" font-weight="800" fill="#0f172a">動画マイクへノイズを入れない！</text>
          <text x="480" y="158" font-size="9.8" font-weight="600" fill="#334155">• 人の耳・マイクの可聴域(20kHz)を</text>
          <text x="480" y="174" font-size="9.8" font-weight="600" fill="#334155">  はるかに超える1.2MHz駆動で</text>
          <text x="480" y="190" font-size="9.8" font-weight="600" fill="#334155">  「キーン」というコイル鳴きゼロ</text>
          <text x="480" y="220" font-size="9.8" font-weight="700" fill="#ea580c">• I_LED = 0.200 V / R_set</text>
          <text x="480" y="238" font-size="9.6" font-weight="600" fill="#334155">  極低200mV検出で電力ロス極小</text>
          ${i(478,282,202,"効率90%超＋完全無音昇圧",!0)}
        `,cards:[{label:"どんな回路？",line1:"7.2V電池から28V直列LEDを駆動する",line2:"TPS61165級 1.2MHz定電流昇圧回路"},{label:"スゴい工夫",line1:"200mV低損失R_set電流帰還＋",line2:"38V OVP保護＋超音波無音駆動"},{label:"撮影メリット",line1:"電池が減っても画面の明るさが安定",line2:"＆動画収録マイクにコイル鳴きゼロ"}]});case"lcd_tft_bias_pmic":return l({badge:"D84",title:"TFT液晶多系統バイアス電源PMIC＆チャージポンプMLCC群",analogy:"電池1つから4種類の正負高電圧を完璧な順番で作る「液晶電源の司令塔」",accent:"#059669",accentSoft:"#d1fae5",body:`
          ${t(28,82,412,248,"4系統バイアス電圧生成＆厳密電源投入シーケンス（TPS65148級）","#059669")}
          <!-- Center PMIC chip -->
          <rect x="64" y="160" width="96" height="96" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
          <text x="112" y="200" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">TFT BIAS</text>
          <text x="112" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="#6ee7b7">PMIC</text>
          <text x="112" y="236" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a7f3d0">QFN-32</text>
          <!-- 4 Output Rails with sequenced step numbers -->
          ${[[126,"② AVDD +10 V","ソース駆動アナログ電源","#0284c7"],[168,"② VNEG −7 V","負極性ソース電源","#4f46e5"],[210,"③ VGL −9 V","TFTゲート完全OFF負圧","#7c3aed"],[252,"④ VGH +18 V","TFTゲート高速ON高圧","#e11d48"]].map(([e,f,r,x])=>`
            <line x1="160" y1="${Number(e)+12}" x2="216" y2="${Number(e)+12}" stroke="${x}" stroke-width="2.4" marker-end="url(#d84-arrSlate)"/>
            <rect x="220" y="${e}" width="204" height="30" rx="6" fill="#ffffff" stroke="${x}" stroke-width="1.6"/>
            <text x="230" y="${Number(e)+14}" font-size="10.2" font-weight="900" fill="${x}">${f}</text>
            <text x="230" y="${Number(e)+25}" font-size="8.8" font-weight="600" fill="#475569">${r}</text>`).join("")}
          <text x="234" y="308" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">起動順序: ①DVDD(1.8V) → ②AVDD/VNEG → ③VGL → ④VGH（逆順禁止！）</text>
          ${t(456,82,236,248,"チャージポンプ＋XAO残像消去","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">フライングMLCC昇圧・反転</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 4個のセラミックコンデンサで</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  コイル不要のまま+18V/−9V生成</text>
          <text x="472" y="200" font-size="10.5" font-weight="800" fill="#e11d48">電源OFF時 XAO急速放電</text>
          <text x="472" y="220" font-size="9.8" font-weight="600" fill="#334155">• 電源を切った瞬間に全ゲートを</text>
          <text x="472" y="236" font-size="9.8" font-weight="600" fill="#334155">  全開にして画素の残留電荷を</text>
          <text x="472" y="252" font-size="9.8" font-weight="600" fill="#334155">  瞬時ゼロ化（消灯フラッシュ防止）</text>
          ${i(470,282,208,"4電源シーケンス＋残像消去",!0)}
        `,cards:[{label:"どんなIC？",line1:"AVDD/VNEG/VGH/VGLの4系統を",line2:"1チップ生成するTFTバイアスPMIC"},{label:"スゴい工夫",line1:"厳格な起動順序制御と電源断時の",line2:"XAO急速放電でパネル破壊・残像防止"},{label:"撮影メリット",line1:"電源ON/OFF時に画面が白く光らず",line2:"暗部階調も低リップルで美しい"}]});case"lcd_vcom_calibrator_dac":return l({badge:"D85",title:"デジタルVCOM共通電圧キャリブレーターDAC＆フリッカー除去",analogy:"＋電圧と−電圧のど真ん中を0.005V刻みで合わせてチラつきを消す「精密ゼロ調整つまみ」",accent:"#0891b2",accentSoft:"#cffafe",body:`
          ${t(28,82,326,248,"❌ VCOMズレ（キックバック未補正）","#e11d48","#fff1f2")}
          <!-- Asymmetric + / - pixel voltage around wrong VCOM -->
          <line x1="56" y1="200" x2="328" y2="200" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="192" y="192" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">ズレた VCOM 中心線</text>
          <rect x="78" y="138" width="90" height="62" fill="#fb7185" fill-opacity="0.45" stroke="#e11d48" stroke-width="1.6"/>
          <text x="123" y="174" text-anchor="middle" font-size="10" font-weight="800" fill="#881337">+フレーム大</text>
          <rect x="206" y="200" width="90" height="36" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.6"/>
          <text x="251" y="222" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">−フレーム小</text>
          <text x="192" y="264" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">明るさ差＝チラつき＆DC焼き付き発生！</text>
          ${i(66,284,250,"フリッカー・残像の原因",!1)}

          ${t(368,82,324,248,"✅ 10-bit デジタルVCOM校正済（5mV刻み）","#0891b2","#ecfeff")}
          <line x1="396" y1="196" x2="668" y2="196" stroke="#059669" stroke-width="2.4"/>
          <text x="532" y="188" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">最適 VCOM_opt = V_mid − ΔV_kickback</text>
          <rect x="418" y="148" width="90" height="48" fill="#34d399" fill-opacity="0.45" stroke="#059669" stroke-width="1.6"/>
          <text x="463" y="176" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">+フレーム等価</text>
          <rect x="546" y="196" width="90" height="48" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.6"/>
          <text x="591" y="224" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">−フレーム等価</text>
          <text x="532" y="264" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">±300mA高速バッファで水平クロストークゼロ！</text>
          ${i(406,284,250,"チラつきゼロ＆DC焼き付き防止",!0)}
        `,cards:[{label:"どんな回路？",line1:"10-bit I²C校正DAC＋不揮発メモリ＋",line2:"±300mA大電流VCOM基準バッファ"},{label:"スゴい工夫",line1:"工場で1台ずつ5mV精度で校正し",line2:"TFTキックバック電圧低下を完全相殺"},{label:"撮影メリット",line1:"長時間のピント確認でも目が疲れず",line2:"メニュー表示の焼き付きも防ぐ"}]});case"lcd_gamma_lut_eeprom":return l({badge:"D86",title:"工場個別校正 10-bitガンマLUT＆D65色域補正EEPROM IC",analogy:"出荷前に1枚ずつ測った「その個体だけの色のカルテ」を記憶している小さなメモリ",accent:"#7c3aed",accentSoft:"#f3e8ff",body:`
          ${t(28,82,412,248,"個体別 10-bit V-Tガンマ補正カーブ＆EVF色整合フロー","#7c3aed")}
          <!-- Gamma correction graph -->
          <line x1="66" y1="274" x2="262" y2="274" stroke="#64748b" stroke-width="1.5"/>
          <line x1="66" y1="126" x2="66" y2="274" stroke="#64748b" stroke-width="1.5"/>
          <text x="164" y="294" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">入力階調コード (10-bit 0..1023)</text>
          <!-- Raw non-linear S-curve -->
          <path d="M 66 274 C 122 270 156 164 256 132" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="118" y="198" font-size="9" font-weight="700" fill="#64748b">未校正パネル特性</text>
          <!-- Calibrated ideal Gamma 2.2 / S-Log3 curve -->
          <path d="M 66 274 Q 178 242 256 132" fill="none" stroke="#7c3aed" stroke-width="3"/>
          <text x="198" y="232" font-size="9.8" font-weight="900" fill="#7c3aed">10-bit LUT校正後</text>
          <!-- Right side chip + I2C link to BIONZ XR -->
          <rect x="292" y="128" width="128" height="64" rx="8" fill="#1e293b" stroke="#8b5cf6" stroke-width="1.8"/>
          <text x="356" y="154" text-anchor="middle" font-size="10.8" font-weight="900" fill="#f8fafc">EEPROM / OTP</text>
          <text x="356" y="172" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c4b5fd">D65 / DCI-P3 / LUT</text>
          <line x1="356" y1="194" x2="356" y2="232" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d86-arrBlue)"/>
          <rect x="292" y="236" width="128" height="46" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="356" y="256" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0369a1">BIONZ XR / T-CON</text>
          <text x="356" y="272" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">起動時に自動読込</text>
          ${t(456,82,236,248,"プロ基準の色一致 ΔE &lt; 2.0","#059669")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">EVFと背面LCDの色がピタリ一致</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• ファインダーを覗いた色と</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  背面モニターの色ズレを解消</text>
          <text x="472" y="198" font-size="9.8" font-weight="600" fill="#7c3aed">• RGB独立14〜22点のガンマ基準</text>
          <text x="472" y="214" font-size="9.8" font-weight="600" fill="#7c3aed">  電圧で人肌・青空も自然階調</text>
          <text x="472" y="242" font-size="9.8" font-weight="600" fill="#059669">• 修理交換時も個体データ付属</text>
          ${i(470,282,208,"工場全数キャリブレーション済",!0)}
        `,cards:[{label:"どんなメモリ？",line1:"パネル個別の色座標・10-bitガンマを",line2:"記憶するシリアルEEPROM/OTP IC"},{label:"スゴい工夫",line1:"起動時にBIONZ XRがI²C読込し",line2:"EVFと背面LCDの色差をΔE<2.0に整合"},{label:"撮影メリット",line1:"現場で正しいホワイトバランスと",line2:"S-Log3ガンマアシストを信頼できる"}]});case"lcd_mipi_cmc_choke":return l({badge:"D87",title:"MIPI-DSI 90Ω差動コモンモードチョークフィルタアレイ",analogy:"正しい映像信号だけをスッと通し、Wi-Fi妨害ノイズだけを磁石で止める「電波の関所」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"Murata DLM0NS / TDK TCM06U級 薄膜CMC動作原理（5ペア実装）","#0284c7")}
          <!-- Differential Signal (Opposite polarity) -> Flux cancels -> Passes cleanly! -->
          <rect x="46" y="118" width="376" height="86" rx="8" fill="#dcfce7" fill-opacity="0.55" stroke="#16a34a" stroke-width="1.5"/>
          <text x="60" y="136" font-size="10.5" font-weight="900" fill="#14532d">① 正規MIPI映像信号（差動 ± 逆向き）→ 磁束打消しで無劣化通過！(Z=90Ω)</text>
          <line x1="60" y1="158" x2="178" y2="158" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d87-arrBlue)"/>
          <line x1="178" y1="184" x2="60" y2="184" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d87-arrBlue)"/>
          <rect x="184" y="144" width="96" height="52" rx="6" fill="#334155" stroke="#0284c7" stroke-width="1.6"/>
          <text x="232" y="174" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">90Ω CMC</text>
          <line x1="284" y1="158" x2="404" y2="158" stroke="#059669" stroke-width="2.8" marker-end="url(#d87-arrGreen)"/>
          <line x1="404" y1="184" x2="284" y2="184" stroke="#059669" stroke-width="2.8" marker-end="url(#d87-arrGreen)"/>
          <!-- Common-mode Noise (Same polarity) -> Flux adds -> Blocked! -->
          <rect x="46" y="216" width="376" height="94" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
          <text x="60" y="234" font-size="10.5" font-weight="900" fill="#9f1239">② 不要放射ノイズ（同相 同じ向き）→ 磁束強め合いで強力遮断！(−20dB超)</text>
          <line x1="60" y1="258" x2="176" y2="258" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d87-arrRed)"/>
          <line x1="60" y1="284" x2="176" y2="284" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d87-arrRed)"/>
          <rect x="184" y="246" width="96" height="52" rx="6" fill="#334155" stroke="#e11d48" stroke-width="1.8"/>
          <text x="232" y="276" text-anchor="middle" font-size="10" font-weight="900" fill="#fda4af">高抵抗ブロック</text>
          <text x="344" y="276" text-anchor="middle" font-size="11" font-weight="900" fill="#059669">Wi-Fi帯ノイズ消滅！</text>
          ${t(456,82,236,248,"5ペア一括EMI対策","#4f46e5")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">データ4本＋クロック1本</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 2.5 Gbps超の高速映像線が</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  ヒンジ部でアンテナ化するのを防ぐ</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#0284c7">• 差動通過帯域 f_c &gt; 5 GHz</text>
          <text x="472" y="216" font-size="9.8" font-weight="700" fill="#e11d48">• 2.4/5 GHz同相減衰 &gt; 20 dB</text>
          <text x="472" y="242" font-size="9.6" font-weight="600" fill="#334155">• スマホ転送Wi-Fiや無線マイクの</text>
          <text x="472" y="258" font-size="9.6" font-weight="600" fill="#334155">  感度低下(デセンス)を徹底回避</text>
          ${i(470,282,208,"高速映像無劣化＋Wi-Fi快適通信",!0)}
        `,cards:[{label:"どんな部品？",line1:"MIPI 5ペアに直列配置された",line2:"90Ω薄膜コモンモードチョーク"},{label:"スゴい工夫",line1:"逆向き差動映像は透過(5GHz超)し",line2:"同相のGHz放射ノイズだけ−20dB減衰"},{label:"撮影メリット",line1:"ライブビュー表示中でもWi-Fi転送や",line2:"ワイヤレスマイク受信が途切れない"}]});case"lcd_ddic_silicon_arch":return l({badge:"D88",title:"COGディスプレイ駆動IC（T-CON/DDIC）内部シリコン機能図",analogy:"ガラス下端の細長いチップに詰まった「映像受信→メモ帳→色変換→2,000本出力工場」",accent:"#2563eb",accentSoft:"#dbeafe",body:`
          ${t(28,82,664,248,"細長ベアシリコンダイ（約 22×2.5 mm）内部機能アーキテクチャ＆金バンプ2,000+配列","#2563eb")}
          <!-- Top Au bump row (2000+ Source outputs to IPS panel) -->
          ${Array.from({length:28}).map((e,f)=>`<rect x="${56+f*22}" y="122" width="12" height="14" rx="2" fill="#eab308"/>`).join("")}
          <text x="360" y="116" text-anchor="middle" font-size="10" font-weight="900" fill="#b45309">▲ IPSパネル列へ直結する Au金バンプ 2,000+ チャネル（ピッチ 15〜20 μm） ▲</text>
          <!-- Silicon die body with 5 clear color-coded blocks -->
          <rect x="44" y="140" width="632" height="130" rx="8" fill="#0f172a" stroke="#2563eb" stroke-width="2"/>
          ${[[56,114,"#1d4ed8","① MIPI D-PHY","4-Lane 2.5Gbps","高速シリアル受信"],[180,122,"#0f766e","② SRAM GRAM","内蔵フレームBUF","PSR静止省電力"],[312,118,"#6d28d9","③ 10-bit LUT","抵抗ラダーDAC","+FRC滑らか階調"],[440,108,"#b45309","④ CABC / SRE","屋外視認性強調","輝度協調DSP"],[558,106,"#be123c","⑤ 2,000ch Amp","高速ソース駆動","セトリング&lt;1μs"]].map(([e,f,r,x,d,h])=>`
            <rect x="${e}" y="152" width="${f}" height="106" rx="6" fill="${r}" fill-opacity="0.88" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="${Number(e)+Number(f)/2}" y="182" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">${x}</text>
            <text x="${Number(e)+Number(f)/2}" y="206" text-anchor="middle" font-size="9.4" font-weight="700" fill="#e2e8f0">${d}</text>
            <text x="${Number(e)+Number(f)/2}" y="228" text-anchor="middle" font-size="9" font-weight="700" fill="#fde047">${h}</text>`).join("")}
          <!-- Flow arrows between blocks -->
          ${[170,302,430,548].map(e=>`<line x1="${e}" y1="205" x2="${e+10}" y2="205" stroke="#ffffff" stroke-width="2.4"/>`).join("")}
          <text x="360" y="302" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1e3a8a">毎秒 2.58 Gbps（1024×700×RGB×10bit×120Hz）を1μs未満で全列アナログ電圧変換！</text>
        `,cards:[{label:"どんなチップ？",line1:"TFTガラス下端へ直載される",line2:"22mm細長ベアシリコン駆動IC"},{label:"スゴい工夫",line1:"内蔵GRAMで静止時の本体負荷を削減",line2:"FRCディザリングで10-bit相当階調"},{label:"撮影メリット",line1:"青空のグラデーションに縞が出ず",line2:"120Hz高速連写も遅延なく追従"}]});case"lcd_micro_coax_4layer":return l({badge:"D89",title:"AWG44–46 極細同軸4層同心構造＆I-PEX一括グランドバー",analogy:"直径わずか0.2mmの中に4層構造が全部詰まった「超ミクロのテレビアンテナ線」",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,424,248,"AWG44（外径 0.20 mm）4層ステップ剥離断面＆CABLINE-CX II終端","#d97706")}
          <!-- Stepped concentric cutaway of a micro-coaxial cable -->
          <!-- Layer 4: Outer FEP Jacket -->
          <rect x="48" y="156" width="110" height="72" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <text x="103" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">④ FEP外被</text>
          <!-- Layer 3: >=90% Spiral Copper Shield -->
          <rect x="158" y="166" width="96" height="52" fill="url(#d89-copper)" stroke="#7c2d12" stroke-width="1.5"/>
          <text x="206" y="196" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">③ 銅横巻シールド</text>
          <!-- Layer 2: PFA Fluoropolymer Dielectric -->
          <rect x="254" y="176" width="76" height="32" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>
          <text x="292" y="196" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">② PFA絶縁</text>
          <!-- Layer 1: Silver-Plated Copper Alloy Center Conductor -->
          <rect x="330" y="185" width="78" height="14" fill="url(#d89-steel)" stroke="#334155" stroke-width="1.3"/>
          <!-- I-PEX Laser-soldered Ground Bar & 0.25mm Pitch Plug -->
          <rect x="184" y="132" width="44" height="34" rx="4" fill="url(#d89-gold)" stroke="#92400e" stroke-width="1.5"/>
          <text x="206" y="124" text-anchor="middle" font-size="9.5" font-weight="900" fill="#b45309">レーザー溶接一括GNDバー</text>
          <rect x="394" y="148" width="42" height="88" rx="6" fill="#334155" stroke="#eab308" stroke-width="2"/>
          <text x="415" y="196" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fde047" transform="rotate(-90 415 196)">I-PEX 0.25mm</text>
          ${n(368,192,326,280,1,"① 銀メッキ銅合金芯線","AWG44 7本撚り(0.05mm)高耐屈曲","#334155","middle")}
          ${t(466,82,226,248,"なぜFPCより極細同軸？","#0284c7")}
          <text x="480" y="132" font-size="10.5" font-weight="800" fill="#0f172a">360°捻じれ＋完全50Ω整合</text>
          <text x="480" y="156" font-size="9.6" font-weight="600" fill="#334155">• 270°捻じれ回転するヒンジ軸に</text>
          <text x="480" y="172" font-size="9.6" font-weight="600" fill="#334155">  36本束ねて通しても断線しない</text>
          <text x="480" y="198" font-size="9.6" font-weight="700" fill="#d97706">• PFA低誘電(ε=2.1)＋90%シールド</text>
          <text x="480" y="214" font-size="9.6" font-weight="700" fill="#d97706">  でGHz映像のクロストーク極小</text>
          <text x="480" y="242" font-size="9.6" font-weight="600" fill="#059669">• 跳ね上げ式メカニカルロックバー</text>
          <text x="480" y="258" font-size="9.6" font-weight="600" fill="#059669">  で落下時のコネクタ抜けを防止</text>
          ${i(478,282,202,"10万回捻じれ＋完全EMI遮蔽",!0)}
        `,cards:[{label:"線材4層構造",line1:"銀メッキ芯線/PFA/銅横巻シールド/",line2:"FEP外被が外径0.2mmに凝縮"},{label:"スゴい工夫",line1:"I-PEX CABLINE-CX IIで全36本の",line2:"シールドを一括GNDバー＆ロック"},{label:"撮影メリット",line1:"10万回の自撮り回転でも切れず",line2:"高速映像とWi-Fiを完全分離"}]});default:return null}}function u(o){switch(o){case"lcd_esd_tvs_pi_filter":return l({badge:"D90",title:"±15kV ESD保護TVSダイオードアレイ＆フェライトπフィルタ",analogy:"15,000Vの静電気を10億分の1秒で地面へ逃がす「超高速避雷針＆ノイズろ過網」",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          ${t(28,82,412,248,"IEC 61000-4-2 ±15 kV 静電気クランプ＆π型フィルタ回路図","#e11d48")}
          <!-- Finger ESD zap coming in from left -->
          <rect x="46" y="138" width="70" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
          <text x="81" y="158" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">⚡ ±15 kV</text>
          <text x="81" y="173" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9f1239">指先静電気</text>
          <line x1="116" y1="160" x2="188" y2="160" stroke="#e11d48" stroke-width="3"/>
          <!-- Ultra-low-cap TVS shunt to GND -->
          <rect x="166" y="196" width="56" height="50" rx="6" fill="#1e293b" stroke="#e11d48" stroke-width="1.8"/>
          <text x="194" y="218" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fda4af">TVS</text>
          <text x="194" y="234" text-anchor="middle" font-size="8.5" font-weight="700" fill="#f8fafc">0.30 pF</text>
          <line x1="194" y1="160" x2="194" y2="196" stroke="#e11d48" stroke-width="2.4" marker-end="url(#d90-arrRed)"/>
          <line x1="194" y1="246" x2="194" y2="278" stroke="#0f766e" stroke-width="2.4"/>
          <line x1="180" y1="278" x2="208" y2="278" stroke="#0f766e" stroke-width="2.4"/>
          <text x="194" y="294" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f766e">筐体GND (&lt;0.5nH)</text>
          <!-- Clean clamped line continuing through Pi-Filter to DDIC / BIONZ XR -->
          <line x1="194" y1="160" x2="262" y2="160" stroke="#0284c7" stroke-width="2.4"/>
          <rect x="262" y="144" width="52" height="32" rx="5" fill="#475569" stroke="#0284c7" stroke-width="1.5"/>
          <text x="288" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">FB 600Ω</text>
          <line x1="314" y1="160" x2="346" y2="160" stroke="#059669" stroke-width="2.6" marker-end="url(#d90-arrGreen)"/>
          <rect x="350" y="132" width="76" height="58" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
          <text x="388" y="156" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">DDIC / XR</text>
          <text x="388" y="174" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">&lt; 12 V安全!</text>
          <text x="318" y="218" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">C−L−C π型ローパスフィルタ</text>
          <text x="318" y="234" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">昇圧ノイズの本体逆流を遮断</text>
          ${t(456,82,236,248,"0.5ナノ秒の超高速応答","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">高速信号には「透明」な保護素子</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 接合容量 C_j ≈ 0.30 pF で</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  2 Gbps MIPI波形を一切鈍らせない</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#e11d48">• 15,000 V の静電気到来時のみ</text>
          <text x="472" y="214" font-size="9.8" font-weight="700" fill="#e11d48">  0.5 ns で瞬時導通→12 V以下制限</text>
          ${i(470,282,208,"真冬の静電気破壊を完全阻止",!0)}
        `,cards:[{label:"どんな保護？",line1:"0.3pF超低容量TVSダイオードと",line2:"600Ωフェライトビーズπフィルタ"},{label:"スゴい工夫",line1:"0.5ナノ秒で±15kVを12V以下へ逃がし",line2:"通常時はMIPI高速波形の邪魔ゼロ"},{label:"撮影メリット",line1:"乾燥した冬に画面へバチッと触れても",line2:"故障・再起動や音声ノイズが起きない"}]});case"lcd_cabc_pwm_dimmer":return l({badge:"D91",title:"25kHz超ハイブリッドDC/PWM調光＆CABC省電力コントローラ",analogy:"暗所でもチラつきゼロの「無点滅DC調光」と自動で節電する「賢い明るさ頭脳」",accent:"#ca8a04",accentSoft:"#fef9c3",body:`
          ${t(28,82,412,248,"中〜高輝度DC連続調光 ＋ 極低輝度 &gt;25 kHz PWM切替マップ","#ca8a04")}
          <!-- Brightness bar from 1 nit (starry night) to 1000 nit (sunny) -->
          <rect x="52" y="132" width="110" height="44" rx="6" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.6"/>
          <text x="107" y="152" text-anchor="middle" font-size="9.6" font-weight="900" fill="#e0e7ff">1〜50 nit (星景)</text>
          <text x="107" y="167" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a5b4fc">&gt;25 kHz 超高周波PWM</text>
          <rect x="166" y="132" width="250" height="44" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="291" y="152" text-anchor="middle" font-size="10.2" font-weight="900" fill="#854d0e">50〜1,000 nit (通常〜屋外晴天)</text>
          <text x="291" y="167" text-anchor="middle" font-size="9.2" font-weight="800" fill="#a16207">完全無点滅 定電流 DCアナログ調光！</text>
          <!-- Waveforms comparison -->
          <text x="54" y="212" font-size="9.8" font-weight="800" fill="#e11d48">❌ 安価な 240Hz PWM:</text>
          <polyline points="196,216 196,196 226,196 226,216 256,216 256,196 286,196 286,216 316,216 316,196 346,196 346,216" fill="none" stroke="#e11d48" stroke-width="2"/>
          <text x="356" y="212" font-size="9.2" font-weight="800" fill="#be123c">目疲れ・縞発生</text>
          <text x="54" y="254" font-size="9.8" font-weight="800" fill="#059669">✅ ハイブリッド DC:</text>
          <line x1="196" y1="246" x2="346" y2="246" stroke="#059669" stroke-width="3.2"/>
          <text x="356" y="252" font-size="9.2" font-weight="900" fill="#065f46">完全フラット!</text>
          <text x="234" y="298" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0284c7">1,000 : 1 超広ダイナミック調光（炎天下1,000 nit ↔ 星空1 nit）</text>
          ${t(456,82,236,248,"CABCコンテンツ適応制御","#059669")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">見た目そのまま電池だけ節約！</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• 暗い絵柄ではLED輝度を−30%絞り</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  同時に液晶透過率を+30%補正</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#0284c7">• 厳密な露出判定・撮影プレビュー</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#0284c7">  時は自動でCABCをバイパス！</text>
          <text x="472" y="242" font-size="9.6" font-weight="600" fill="#334155">• 25kHz超なので内蔵マイクにも</text>
          <text x="472" y="258" font-size="9.6" font-weight="600" fill="#334155">  PWM可聴ノイズが一切入らない</text>
          ${i(470,282,208,"完全フリッカーフリー＆省電力",!0)}
        `,cards:[{label:"どんな制御？",line1:"無点滅DC調光＋25kHz超PWM切替",line2:"＆CABC省電力調光コントローラ"},{label:"スゴい工夫",line1:"1,000:1の超広範囲調光を実現し",line2:"露出確認時はCABCを自動解除"},{label:"撮影メリット",line1:"星空撮影の暗所でも目が疲れず",line2:"別カメラ撮影時のフリッカー帯ゼロ"}]});case"lcd_dcut_hollow_shaft":return l({badge:"D92",title:"中空鍛造ステンレスDカット回り止めシャフト＆Eリング固定具",analogy:"摩擦板を空回りさせず固定しつつ中心の空洞を36本の配線が通る「中空の芯棒」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"ダブルDカット断面（回り止めキー結合）＆中空ボア配線挿通図","#475569")}
          <!-- Cross section of double-D hollow shaft on left -->
          <g transform="translate(132, 206)">
            <!-- Outer torque washer ring with D-cut hole -->
            <circle cx="0" cy="0" r="64" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
            <!-- Double-D shaft profile -->
            <path d="M -32 -32 L 32 -32 A 45 45 0 0 1 32 32 L -32 32 A 45 45 0 0 1 -32 -32 Z" fill="url(#d92-steel)" stroke="#0f172a" stroke-width="2.2"/>
            <!-- Hollow center cable bore -->
            <circle cx="0" cy="0" r="22" fill="#0f172a"/>
            <!-- Micro-coax strands inside bore -->
            <circle cx="-7" cy="-6" r="4.2" fill="#f59e0b"/>
            <circle cx="7" cy="-6" r="4.2" fill="#f59e0b"/>
            <circle cx="0" cy="7" r="4.2" fill="#38bdf8"/>
            <text x="0" y="-74" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">ダブルDカット正面断面</text>
            <text x="0" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">D平面で摩擦板と完全キー結合</text>
          </g>
          <!-- Side elevation showing E-ring groove retaining preload -->
          <rect x="240" y="176" width="166" height="58" rx="4" fill="url(#d92-steel)" stroke="#334155" stroke-width="1.8"/>
          <rect x="240" y="194" width="166" height="22" fill="#1e293b"/>
          <text x="323" y="209" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">中空ボア φ2.8mm (36本同軸)</text>
          <!-- E-ring groove on left end -->
          <rect x="256" y="160" width="12" height="90" rx="3" fill="#e11d48" stroke="#881337" stroke-width="1.5"/>
          ${n(262,160,326,134,1,"ばね鋼Eリング","皿ばね予圧を10万回保持","#e11d48","middle")}
          ${t(456,82,236,248,"中空シャフトの力学メリット","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">軽くて強い「中空ねじり断面」</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• ねじり応力は軸の外周が担うため</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  中空にしても強度はほぼ落ちない</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#0284c7">• SUS420J2 焼入れ鍛造鋼採用</text>
          <text x="472" y="218" font-size="9.8" font-weight="600" fill="#334155">• 内面入口を滑らかR研磨し</text>
          <text x="472" y="234" font-size="9.8" font-weight="600" fill="#334155">  同軸ケーブル被覆の擦れを防止</text>
          ${i(470,282,208,"高トルク伝達＋中心配線保護",!0)}
        `,cards:[{label:"どんな部品？",line1:"焼入れSUS420J2製ダブルDカット",line2:"中空トルクシャフト＆ばね鋼Eリング"},{label:"スゴい工夫",line1:"外周D面で摩擦板を回り止め固定し",line2:"中心φ2.8mm穴を36本同軸が貫通"},{label:"撮影メリット",line1:"10万回の回転でもトルク抜けせず",line2:"内部ケーブルの捻じれ負担も最小"}]});case"lcd_sintered_bronze_bush":return l({badge:"D93",title:"含油焼結青銅すべり軸受ブッシュ（SAE 841 / PTFEライナー）",analogy:"動くとミクロの穴からオイルが滲み出し、止まると吸い込む「自己潤滑青銅スポンジ」",accent:"#b45309",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"多孔質焼結青銅（気孔率20%）自己潤滑オイル循環メカニズム","#b45309")}
          <!-- Stainless rotating shaft inside sintered bronze bushing -->
          <rect x="64" y="138" width="340" height="44" rx="4" fill="url(#d93-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="234" y="164" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0f172a">回転するステンレスヒンジ軸（SUS420J2）</text>
          <!-- Micro hydro-oil film between shaft & bronze -->
          <rect x="64" y="182" width="340" height="14" fill="#38bdf8" fill-opacity="0.65"/>
          <text x="234" y="193" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0c4a6e">← 自己供給オイル膜＋PTFEライナー (μ ≈ 0.08 / かじりゼロ!) →</text>
          <!-- Porous sintered bronze bushing with oil pores -->
          <rect x="64" y="196" width="340" height="70" rx="6" fill="url(#d93-copper)" stroke="#7c2d12" stroke-width="1.8"/>
          ${[90,130,170,210,250,290,330,370].map(e=>`
            <circle cx="${e}" cy="222" r="6" fill="#0284c7" stroke="#fef08a" stroke-width="1.2"/>
            <circle cx="${e+14}" cy="246" r="5" fill="#0284c7" stroke="#fef08a" stroke-width="1.2"/>
            <line x1="${e}" y1="214" x2="${e}" y2="196" stroke="#e0f2fe" stroke-width="1.6" marker-end="url(#d93-arrBlue)"/>`).join("")}
          <text x="234" y="286" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">SAE 841 焼結青銅（気孔率約20%のミクロ空孔に合成油を真空含浸）</text>
          <text x="234" y="306" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">回転熱で油が滲み出て油膜形成 → 静止すると毛細管力で空孔へ自動帰還！</text>
          ${t(456,82,236,248,"なぜ異種金属ベアリング？","#e11d48")}
          ${i(470,122,208,"SUS×SUS直擦れ: 金属かじり固着",!1)}
          <text x="474" y="164" font-size="9.6" font-weight="600" fill="#881337">同種ステンレス同士は酸化膜が</text>
          <text x="474" y="180" font-size="9.6" font-weight="600" fill="#881337">破れると溶着(Galling)して破損</text>
          ${i(470,204,208,"焼結青銅＋PTFE: 10万回無給油",!0)}
          <text x="474" y="246" font-size="9.6" font-weight="700" fill="#065f46">• フランジ部が軸方向ガタも吸収</text>
          <text x="474" y="264" font-size="9.6" font-weight="700" fill="#065f46">• 極寒−20℃でも油切れ・異音ゼロ</text>
        `,cards:[{label:"どんな軸受？",line1:"気孔率20%の多孔質焼結青銅",line2:"(SAE 841)＋PTFE低摩擦ライナー"},{label:"スゴい工夫",line1:"毛細管ポンプ作用でオイルが出入り",line2:"一生無給油でステンレスかじり防止"},{label:"撮影メリット",line1:"10万回ヒンジを動かしても",line2:"キーキー鳴らずガタも出ない"}]});case"lcd_pfpe_dimple_grease":return l({badge:"D94",title:"レーザーマイクロディンプル摩擦板＆PFPEダンピンググリス膜",analogy:"高級機特有の「ヌルッと吸い付く動き」を−20℃〜+60℃で保つ宇宙級フッ素グリス",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"マイクロディンプル油溜まり加工＆PFPEフッ素グリス断面","#0284c7")}
          <!-- Top friction disc -->
          <rect x="64" y="124" width="340" height="32" rx="4" fill="url(#d94-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="234" y="144" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">対向ステンレス摩擦板（相対回転 →）</text>
          <!-- PFPE high-viscosity damping grease layer -->
          <rect x="64" y="156" width="340" height="26" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.4"/>
          <text x="234" y="173" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0369a1">PFPEパーフルオロポリエーテル高粘度ダンピンググリス膜</text>
          <!-- Bottom phosphor-bronze friction disc with laser micro-dimple pits! -->
          <path d="M 64 182 L 100 182 Q 116 212 132 182 L 180 182 Q 196 212 212 182 L 260 182 Q 276 212 292 182 L 340 182 Q 356 212 372 182 L 404 182 L 404 236 L 64 236 Z" fill="url(#d94-gold)" stroke="#92400e" stroke-width="1.8"/>
          <text x="234" y="226" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">レーザーマイクロディンプル油溜まり加工リン青銅板（面積率12%）</text>
          <!-- Filled grease pools inside dimples -->
          ${[116,196,276,356].map(e=>`<path d="M ${e-14} 182 Q ${e} 206 ${e+14} 182 Z" fill="#0ea5e9" fill-opacity="0.72"/>`).join("")}
          <text x="234" y="268" text-anchor="middle" font-size="10.5" font-weight="900" fill="#059669">静摩擦 / 動摩擦 比 ≈ 1.02 → 動き出しのカクつき（スティックスリップ）消滅！</text>
          <text x="234" y="290" text-anchor="middle" font-size="9.6" font-weight="700" fill="#475569">窪みにグリスが留まり押し出されないため10年スパンでトルク劣化防止</text>
          ${t(456,82,236,248,"−20℃〜+60℃ 全天候安定","#0f766e")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">なぜ高価なPFPEフッ素グリス？</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• 普通グリスは冬にガチガチ硬化し</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  夏は垂れて樹脂カバーを割る</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#0284c7">• PFPEは蒸気圧ゼロ・化学不活性</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#0284c7">  ゴム/樹脂を一切侵さず極寒も滑らか</text>
          ${i(470,282,208,"雪山でも砂漠でも同じ上質トルク",!0)}
        `,cards:[{label:"どんな工夫？",line1:"レーザー微小油溜まりディンプル板と",line2:"PFPEフッ素系ダンピンググリス膜"},{label:"スゴい工夫",line1:"μ_s/μ_k≈1.02で動き出しの引っかかり",line2:"を消し、樹脂や防水ゴムも傷めない"},{label:"撮影メリット",line1:"真冬の寒冷地でもヒンジが硬くならず",line2:"しっとり滑らかな動画チルトが可能"}]});case"lcd_stepped_rivet_washers":return l({badge:"D95",title:"段付き精密ステンレスリベット・POM座金＆カムガイドブッシュ",analogy:"4軸アームを絶対に緩めず繋ぐ「段付きピン」と無音にする「白いツルツル樹脂輪」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"4軸パンタグラフ支点 スピンカシメ段付きリベット断面","#475569")}
          <!-- Stepped CNC rivet shaft joining Link Arm A and Cradle Frame -->
          <rect x="64" y="168" width="26" height="84" rx="4" fill="url(#d95-steel)" stroke="#334155" stroke-width="1.6"/>
          <rect x="90" y="186" width="168" height="48" fill="url(#d95-steel)" stroke="#334155" stroke-width="1.6"/>
          <!-- Spun riveted flared tail on right -->
          <path d="M 258 186 L 282 174 L 282 246 L 258 234 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Link arm 1 & Link arm 2 -->
          <rect x="106" y="128" width="48" height="58" rx="4" fill="#334155"/>
          <rect x="106" y="234" width="48" height="58" rx="4" fill="#334155"/>
          <rect x="176" y="128" width="54" height="58" rx="4" fill="#475569"/>
          <rect x="176" y="234" width="54" height="58" rx="4" fill="#475569"/>
          <!-- White POM thrust washer between metal arms! -->
          <rect x="156" y="136" width="18" height="50" rx="2" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <rect x="156" y="234" width="18" height="50" rx="2" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <!-- Bronze cam guide roller on right -->
          <rect x="292" y="164" width="76" height="92" rx="8" fill="url(#d95-copper)" stroke="#7c2d12" stroke-width="1.8"/>
          <text x="330" y="214" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">カムガイド</text>
          ${n(165,138,224,114,1,"POMスラスト座金 (t=0.3mm)","金属擦れ・きしみ音を完全消音","#0284c7")}
          ${n(270,240,290,294,2,"スピンカシメ締結","ネジ緩みゼロ＋公差±5μm維持","#334155")}
          ${t(456,82,236,248,"動画撮影時の無音品質","#059669")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">全数サーボプレス軸力管理</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 4支点それぞれのカシメ軸力を</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  サーボプレスで波形監視し</text>
          <text x="472" y="188" font-size="9.8" font-weight="600" fill="#334155">  左右均等の滑らかチルトを保証</text>
          <text x="472" y="216" font-size="9.8" font-weight="700" fill="#0284c7">• POM (μ≈0.12) が動画録音中の</text>
          <text x="472" y="232" font-size="9.8" font-weight="700" fill="#0284c7">  チルト操作きしみ音をシャットアウト</text>
          ${i(470,282,208,"緩みゼロ×無音×左右均等チルト",!0)}
        `,cards:[{label:"どんな部品？",line1:"CNC段付きSUSスピンリベットと",line2:"POMスラスト座金・カムガイド"},{label:"スゴい工夫",line1:"ネジを使わず±5μm公差カシメ固定",line2:"金属間に0.3mm POMを挟み無音化"},{label:"撮影メリット",line1:"動画収録中に画面角度を変えても",line2:"マイクにギシギシ音が入らない"}]});case"lcd_rain_drain_labyrinth":return l({badge:"D96",title:"背面ポケット雨水ドレン溝・毛細管遮断ラビリンス＆EMI接地ばね",analogy:"モニター裏の水を逃がす「排水溝＋段差トラップ」と電波ノイズを逃がす「金のアース爪」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"毛細管遮断段差（キャピラリーブレイク）＋下縁排水ドレン断面","#0284c7")}
          <!-- Recessed pocket bottom lip cutaway -->
          <path d="M 52 132 L 106 132 L 106 236 L 178 236 L 178 206 L 242 206 L 242 268 L 408 268 L 408 294 L 52 294 Z" fill="url(#d96-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Rainwater entering narrow gap, stopped at sudden wide capillary-break trench, drained out bottom -->
          ${a(134,152,.9)}
          <path d="M 134 166 L 134 224 L 210 224 L 210 256 L 340 256 L 386 286" fill="none" stroke="#0284c7" stroke-width="3" marker-end="url(#d96-arrBlue)"/>
          <text x="142" y="256" font-size="9.5" font-weight="900" fill="#ffffff">毛細管遮断溝 (d拡大)</text>
          <text x="322" y="246" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">下縁ウィープ排水口×3 → 外部排出!</text>
          <!-- Gold BeCu EMI grounding spring finger touching stowed LCD -->
          <rect x="274" y="134" width="124" height="22" rx="4" fill="#334155"/>
          <text x="336" y="149" text-anchor="middle" font-size="9.2" font-weight="800" fill="#f8fafc">収納時モニター背面金属殻</text>
          <path d="M 304 204 Q 332 158 366 158" fill="none" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
          ${n(346,160,290,114,1,"BeCu金メッキEMIばね×4","収納時に<20mΩで筐体最短接地","#b45309","middle")}
          ${t(456,82,236,248,"毛細管現象を物理で破る","#0f766e")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">h = 2γ cosθ / (ρ·g·d)</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• 0.5mmの狭い隙間は重力に逆らい</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  雨水を奥の基板へ吸い上げる</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#0284c7">• 段差溝で隙間 d を2mm超へ</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#0284c7">  急拡大して吸い上げ力を断ち切る！</text>
          <text x="472" y="242" font-size="9.6" font-weight="600" fill="#b45309">• 4点アースばねでRFノイズも低減</text>
          ${i(470,282,208,"水たまりゼロ＋最短RFアース",!0)}
        `,cards:[{label:"どんな機構？",line1:"背面ポケットの毛細管遮断溝・",line2:"下縁排水ドレン＆BeCu金アース爪"},{label:"スゴい工夫",line1:"隙間を急拡大する段差で水の吸上げ",line2:"を断ち、4点ばねでEMI最短接地"},{label:"撮影メリット",line1:"豪雨撮影後もモニター裏に水が",line2:"溜まらず腐食や電波ノイズを防止"}]});case"lcd_micro_screw_threadlock":return l({badge:"D97",title:"M1.4/M1.7 精密ブラックオキサイド小ねじ＆マイクロカプセル緩み止め",analogy:"締めた瞬間に青い粒がプチッと弾けて固まる「絶対に緩まない真っ黒な精密ネジ」",accent:"#2563eb",accentSoft:"#dbeafe",body:`
          ${t(28,82,412,248,"M1.4 / M1.7 精密十字小ねじ プレコート緩み止め拡大断面","#2563eb")}
          <!-- Enlarged screw silhouette -->
          <path d="M 88 152 Q 88 130 132 130 L 160 130 L 160 278 L 132 278 Q 88 278 88 256 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <!-- Phillips #0 cross slot -->
          <rect x="88" y="194" width="38" height="20" fill="#475569"/>
          <!-- Threaded shank -->
          <rect x="160" y="176" width="212" height="56" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Thread ridges -->
          ${Array.from({length:11}).map((e,f)=>`<line x1="${174+f*18}" y1="170" x2="${184+f*18}" y2="238" stroke="#94a3b8" stroke-width="3"/>`).join("")}
          <!-- Blue micro-encapsulated threadlock band! -->
          <rect x="224" y="170" width="94" height="68" rx="4" fill="#2563eb" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="2"/>
          ${[238,256,274,292,308].map(e=>`<circle cx="${e}" cy="204" r="5" fill="#60a5fa" stroke="#ffffff" stroke-width="1.2"/>`).join("")}
          ${n(272,170,272,122,1,"青色マイクロカプセル嫌気性樹脂","締付せん断で弾けて硬化→振動緩み完全ロック","#2563eb","middle")}
          ${n(124,276,176,296,2,"低反射ブラックオキサイド皮膜","防錆・迷光防止・ガルバニック腐食抑制","#0f172a")}
          ${t(456,82,236,248,"0.10 N·m 精密トルク管理","#059669")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">10万回交番荷重に耐える締結</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• ヒンジネジは開閉のたびに</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  正逆のせん断力を毎回受ける</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#2563eb">• 工場で0.08〜0.14 N·m全数管理</text>
          <text x="472" y="218" font-size="9.8" font-weight="600" fill="#334155">• 戻しトルク &gt; 1.5×通常トルク</text>
          <text x="472" y="244" font-size="9.6" font-weight="600" fill="#b45309">※ 修理分解時は再使用せず</text>
          <text x="472" y="260" font-size="9.6" font-weight="600" fill="#b45309">  新品プレコートネジ交換が鉄則</text>
          ${i(470,282,208,"ヒンジのガタ・緩みを一生防止",!0)}
        `,cards:[{label:"どんなネジ？",line1:"M1.4/M1.7 黒色酸化防錆処理の",line2:"精密十字小ねじ＋青色緩み止め剤"},{label:"スゴい工夫",line1:"マイクロカプセル嫌気性樹脂が",line2:"締付瞬間に硬化し振動緩みをロック"},{label:"撮影メリット",line1:"長年のフィールド運用や移動振動でも",line2:"4軸ヒンジがグラつかず剛性を維持"}]});case"lcd_tally_rec_lightpipe":return l({badge:"D98",title:"録画中赤枠強調表示連動＆背面タリーLED導光ライトパイプ",analogy:"REC押し忘れを防ぐ「画面真っ赤枠」と極小LED光を縁まで運ぶ「透明な光の管」",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          ${t(28,82,412,248,"全反射(TIR)ポリカーボネート導光ライトパイプ＋赤枠REC連動図","#e11d48")}
          <!-- Monitor with glowing red frame emphasis -->
          <rect x="64" y="120" width="184" height="122" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="5"/>
          <text x="156" y="168" text-anchor="middle" font-size="12" font-weight="900" fill="#ef4444">● REC 00:14:28</text>
          <text x="156" y="192" text-anchor="middle" font-size="9.8" font-weight="700" fill="#e2e8f0">録画中強調表示（赤枠）</text>
          <text x="156" y="212" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fca5a5">自撮り180°反転時も一目で判明!</text>
          <!-- Optical TIR Light-Pipe zoom on right -->
          <rect x="272" y="128" width="144" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
          <rect x="276" y="140" width="18" height="20" rx="3" fill="#ef4444"/>
          <!-- Total Internal Reflection zigzag ray -->
          <polyline points="294,150 322,130 354,170 386,130 412,150" fill="none" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d98-arrRed)"/>
          <text x="344" y="190" text-anchor="middle" font-size="9.6" font-weight="900" fill="#be123c">全反射ライトパイプ (n=1.58)</text>
          <text x="344" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">臨界角 θ_c=39.2° 低損失導光</text>
          <text x="344" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">出口マット拡散で眩しすぎず均一</text>
          <text x="234" y="288" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0f172a">前面タリー＋背面タリー＋画面赤枠の「3重録画確認」でワンオペ動画ミス撲滅！</text>
          ${t(456,82,236,248,"Cinema Line譲りの安心設計","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">「撮れてなかった！」を完全ゼロへ</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 0603極小深赤LED(630nm)を</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  基板奥に安全配置したまま、光だけ</text>
          <text x="472" y="188" font-size="9.8" font-weight="600" fill="#334155">  透明樹脂管でベゼル端まで運ぶ</text>
          <text x="472" y="216" font-size="9.8" font-weight="700" fill="#e11d48">• ジンバル遠隔操作や自撮りVlogで</text>
          <text x="472" y="232" font-size="9.8" font-weight="700" fill="#e11d48">  離れていても録画状態が一目瞭然</text>
          ${i(470,282,208,"ワンオペ動画のRECミス完全防止",!0)}
        `,cards:[{label:"どんな光学系？",line1:"ポリカーボネートTIR導光ライトパイプ",line2:"＋630nm赤色LED＋画面赤枠強調"},{label:"スゴい工夫",line1:"基板上の極小LED光を全反射で",line2:"防滴を保ったまま縁まで低損失誘導"},{label:"撮影メリット",line1:"自撮りやジンバル撮影時でも",line2:"REC押し忘れの悲劇をゼロにする"}]});case"lcd_imu_vertical_link":return l({badge:"D99",title:"6軸MEMS姿勢IMU縦位置自動回転リンク＆4軸UI制御",analogy:"縦に構えた瞬間にスマホのように文字や設定をクルッと回す「カメラの三半規管」",accent:"#059669",accentSoft:"#d1fae5",body:`
          ${t(28,82,412,248,"6軸MEMS IMU × D05ホールセンサー フュージョン姿勢制御図","#059669")}
          <!-- Sensor Fusion inputs -> UI rotation output -->
          <rect x="46" y="122" width="144" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
          <text x="118" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#065f46">6軸 MEMS IMU</text>
          <text x="118" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">3軸加速度 g＋3軸ジャイロ</text>
          <text x="118" y="174" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">精度 ±0.1° (水準器共用)</text>

          <rect x="46" y="204" width="144" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
          <text x="118" y="226" text-anchor="middle" font-size="10.2" font-weight="900" fill="#312e81">D05 ホールセンサー</text>
          <text x="118" y="242" text-anchor="middle" font-size="9" font-weight="700" fill="#4338ca">収納 / 横開き / 180°反転</text>

          <line x1="190" y1="152" x2="238" y2="188" stroke="#059669" stroke-width="2.4" marker-end="url(#d99-arrGreen)"/>
          <line x1="190" y1="232" x2="238" y2="196" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#d99-arrPurple)"/>

          <!-- Vertical Portrait UI display output -->
          <rect x="246" y="122" width="174" height="148" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="333" y="148" text-anchor="middle" font-size="10.5" font-weight="900" fill="#34d399">縦位置UI 90°自動回転!</text>
          <rect x="278" y="160" width="110" height="78" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="333" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">1/1000  F1.2  ISO100</text>
          <text x="333" y="204" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7dd3fc">電子水準器・メニュー正立</text>
          <text x="333" y="224" text-anchor="middle" font-size="9" font-weight="700" fill="#fde047">180°自撮り時は鏡像反転</text>
          <text x="234" y="302" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">カルマンフィルタ融合＋ヒステリシス制御で真上・真下撮影時もUIがバタつかない！</text>
          ${t(456,82,236,248,"ポートレート・SNS縦動画に革命","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">縦構えで首を傾げなくてOK！</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• 従来機は縦構え時に設定数値が</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  横倒しになって読みにくかった</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#059669">• α7R V / α1 II 世代ではF値・SS・</text>
          <text x="472" y="214" font-size="9.8" font-weight="700" fill="#059669">  ヒストグラム・タッチ操作まで連動</text>
          ${i(470,282,208,"縦位置撮影＆自撮りUI完全自動",!0)}
        `,cards:[{label:"どんな仕組み？",line1:"6軸MEMS加速度・ジャイロIMUと",line2:"D05ホールセンサーの姿勢フュージョン"},{label:"スゴい工夫",line1:"カルマンフィルタとヒステリシスで",line2:"俯瞰・天体撮影時の誤回転を防止"},{label:"撮影メリット",line1:"縦位置ポートレートやSNS縦動画で",line2:"設定値とメニューが直感的に読める"}]});case"lcd_rear_bezel_shock_rib":return l({badge:"D100",title:"マグネシウム殻内部ハニカム耐衝撃リブ＆4隅エラストマー緩衝材",analogy:"一番割れやすい「ガラスの4つの角」を軟質シリコンで包み裏側を蜂の巣筋交いで守る鎧",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,412,248,"背面マグネシウム内壁 斜交トラスリブ＋4隅コーナー緩衝構造","#475569")}
          <!-- Rear shell interior view with diagonal honeycomb ribs & 4 cyan corner shock bumpers -->
          <rect x="64" y="122" width="340" height="184" rx="14" fill="url(#d100-mg)" stroke="#0f172a" stroke-width="2"/>
          <!-- Diagonal honeycomb truss ribs -->
          ${[114,174,234,294,354].map(e=>`
            <line x1="${e-36}" y1="138" x2="${e+36}" y2="290" stroke="#94a3b8" stroke-width="3.5" opacity="0.65"/>
            <line x1="${e+36}" y1="138" x2="${e-36}" y2="290" stroke="#94a3b8" stroke-width="3.5" opacity="0.65"/>`).join("")}
          <!-- 4 Corner Elastomer drop-buffer blocks -->
          ${[[68,126],[360,126],[68,266],[360,266]].map(([e,f])=>`<rect x="${e}" y="${f}" width="40" height="36" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>`).join("")}
          <text x="234" y="216" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">斜交ハニカム薄肉トラスリブ</text>
          <text x="234" y="236" text-anchor="middle" font-size="9.8" font-weight="700" fill="#bae6fd">ねじり剛性 約 3.2 倍アップ（色ムラ防止）</text>
          ${n(88,144,170,108,1,"4隅エラストマー緩衝ブロック","Shore A45粘弾性材で落下Gを半減","#0284c7")}
          ${t(456,82,236,248,"角落ち衝撃への物理防衛","#0284c7")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">G_peak = v / Δt_elastomer</text>
          <text x="472" y="156" font-size="9.8" font-weight="600" fill="#334155">• ガラスが割れる最大原因は</text>
          <text x="472" y="172" font-size="9.8" font-weight="600" fill="#334155">  四隅コーナーへの局所打撃</text>
          <text x="472" y="198" font-size="9.8" font-weight="700" fill="#0284c7">• 軟質シリコーンブロックが衝突時間</text>
          <text x="472" y="214" font-size="9.8" font-weight="700" fill="#0284c7">  Δt を延ばして瞬間加速度を半減！</text>
          <text x="472" y="242" font-size="9.6" font-weight="600" fill="#334155">• リブ空洞が断熱空気層にもなる</text>
          ${i(470,282,208,"薄肉高剛性＋4隅割れガード",!0)}
        `,cards:[{label:"どんな構造？",line1:"背面Mg殻内壁の斜交トラスリブと",line2:"4隅シリコーン衝撃緩衝ブロック"},{label:"スゴい工夫",line1:"ねじり剛性3.2倍化で液晶歪みを防ぎ",line2:"4隅エラストマーで落下Gを劇的緩和"},{label:"撮影メリット",line1:"モニターを開いたまま岩場や機材に",line2:"コツンと当ててもガラスが割れにくい"}]});case"lcd_nano_texture_glass":return l({badge:"D101",title:"2026次世代 ナノテクスチャ微細エッチング超低反射ガラス",analogy:"フィルムを貼らずガラス自体をナノ彫刻し、太陽映り込みだけを無色拡散する未来ガラス",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(28,82,326,248,"❌ 従来マットAGフィルム（粒状ギラつき）","#e11d48","#fff1f2")}
          ${k(84,134,10)}
          <line x1="98" y1="146" x2="178" y2="210" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#d101-arrAmber)"/>
          <!-- Coarse bumpy film causing hazy white washout -->
          <path d="M 52 212 Q 72 198 92 212 T 132 212 T 172 212 T 212 212 T 252 212 T 292 212 T 332 212" fill="none" stroke="#94a3b8" stroke-width="4"/>
          <rect x="52" y="216" width="280" height="44" fill="#cbd5e1"/>
          <text x="192" y="242" text-anchor="middle" font-size="10.2" font-weight="800" fill="#64748b">白っぽく曇る・ピント山がボケる</text>
          ${i(64,284,254,"スパークル(ギラつき)・黒浮き発生",!1)}

          ${t(368,82,324,248,"✅ 2026 ナノテクスチャ直接エッチングガラス","#0284c7","#f0f9ff")}
          ${k(424,134,10)}
          <line x1="438" y1="146" x2="520" y2="206" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#d101-arrAmber)"/>
          <!-- Tiny sub-wavelength nano-etched cones scattering glare softly -->
          ${Array.from({length:24}).map((e,f)=>`<polygon points="${392+f*11.5},216 ${397.5+f*11.5},204 ${403+f*11.5},216" fill="#38bdf8" stroke="#0284c7" stroke-width="0.9"/>`).join("")}
          <!-- Diffuse soft low-energy scattered rays -->
          <line x1="520" y1="204" x2="484" y2="156" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="520" y1="204" x2="532" y2="146" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="520" y1="204" x2="578" y2="160" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <rect x="392" y="216" width="276" height="44" fill="#0f172a"/>
          <text x="530" y="242" text-anchor="middle" font-size="10.5" font-weight="900" fill="#38bdf8">鏡面反射 &lt; 0.25%！深い黒＆鮮鋭ピント！</text>
          ${i(404,284,254,"剥がれゼロ×直射日光無反射×超高精細",!0)}
        `,cards:[{label:"次世代技術",line1:"ガラス母材へ100〜300nm周期で",line2:"直接ナノエッチングを施した超低反射面"},{label:"スゴい工夫",line1:"画素より遙かに細かいナノ粗面で",line2:"鏡面反射<0.25%かつスパークル極小"},{label:"撮影メリット",line1:"真夏のピーカン直射日光の下でも",line2:"画面が映り込まずMFピントが一発決定"}]});case"lcd_qdef_quantum_dot":return l({badge:"D102",title:"カドミウムフリー InP量子ドット波長変換フィルム（QDEF）",analogy:"青い光を粒径2.8nm/5.5nmの半導体ナノ粒でレーザー級の純緑・純赤へ変身させる魔法膜",accent:"#db2777",accentSoft:"#fce7f3",body:`
          ${t(28,82,412,248,"量子閉じ込め効果（粒径サイズによる純色スペクトル変換）","#db2777")}
          <!-- Blue LED -> QDEF Film with small Green QDs & larger Red QDs -> Sharp RGB Peaks -->
          <rect x="48" y="138" width="54" height="136" rx="6" fill="#0284c7"/>
          <text x="75" y="206" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff" transform="rotate(-90 75 206)">青色GaN LED (450nm)</text>
          <line x1="104" y1="170" x2="150" y2="170" stroke="#38bdf8" stroke-width="3" marker-end="url(#d102-arrBlue)"/>
          <line x1="104" y1="208" x2="150" y2="208" stroke="#38bdf8" stroke-width="3" marker-end="url(#d102-arrBlue)"/>
          <line x1="104" y1="244" x2="150" y2="244" stroke="#38bdf8" stroke-width="3" marker-end="url(#d102-arrBlue)"/>
          <!-- QDEF film body with SiOx barrier walls -->
          <rect x="156" y="128" width="102" height="156" rx="6" fill="#312e81" stroke="#ec4899" stroke-width="2"/>
          <!-- Small Green InP QD (2.8nm) -->
          <circle cx="206" cy="170" r="10" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.8"/>
          <text x="206" y="192" text-anchor="middle" font-size="8.6" font-weight="800" fill="#86efac">2.8nm → 530nm緑</text>
          <!-- Larger Red InP QD (5.5nm) -->
          <circle cx="206" cy="236" r="16" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.8"/>
          <text x="206" y="266" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fda4af">5.5nm → 630nm赤</text>
          <!-- Sharp RGB output spectrum on right -->
          <line x1="280" y1="274" x2="424" y2="274" stroke="#64748b" stroke-width="1.4"/>
          <path d="M 290 274 Q 306 130 322 274" fill="#3b82f6" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M 332 274 Q 350 124 368 274" fill="#22c55e" fill-opacity="0.75" stroke="#15803d" stroke-width="1.8"/>
          <path d="M 378 274 Q 396 132 414 274" fill="#ef4444" fill-opacity="0.75" stroke="#b91c1c" stroke-width="1.8"/>
          <text x="352" y="116" text-anchor="middle" font-size="10" font-weight="900" fill="#be185d">半値幅 FWHM ≈ 25 nm の超鋭峰!</text>
          <text x="352" y="294" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">450nm(B) / 530nm(G) / 630nm(R)</text>
          ${t(456,82,236,248,"圧倒的な色域と環境適合","#059669")}
          <text x="472" y="132" font-size="10.8" font-weight="800" fill="#0f172a">シネマ＆HDR広色域カバー</text>
          <text x="472" y="158" font-size="10.2" font-weight="900" fill="#db2777">• DCI-P3 ≈ 99%</text>
          <text x="472" y="178" font-size="10.2" font-weight="900" fill="#059669">• Adobe RGB ≈ 98%</text>
          <text x="472" y="198" font-size="10.2" font-weight="900" fill="#2563eb">• BT.2020 ≈ 90%</text>
          <text x="472" y="228" font-size="9.6" font-weight="600" fill="#334155">• 有害カドミウム完全フリー(InP)</text>
          <text x="472" y="246" font-size="9.6" font-weight="600" fill="#334155">• 両面SiOxガスバリアで耐湿封止</text>
          ${i(470,282,208,"花・夕焼けの純色を忠実再現",!0)}
        `,cards:[{label:"次世代技術",line1:"CdフリーInP/ZnSeS半導体ナノ結晶",line2:"量子ドット波長変換シート(QDEF)"},{label:"スゴい工夫",line1:"粒子径(2.8/5.5nm)の量子効果で",line2:"半値幅25nmの純RGBスペクトル発光"},{label:"撮影メリット",line1:"DCI-P3 99%・AdobeRGB 98%で",line2:"色飽和しやすい花や夕景も正確確認"}]});case"lcd_miniled_fald_matrix":return l({badge:"D103",title:"2Dローカルディミング Mini-LEDマトリクス＆AM駆動IC",analogy:"星だけ2,000nitで光らせ、夜空の部分はLEDごと完全消灯できる「碁盤目HDR光源」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"数百ゾーン独立 2D FALD（Full-Array Local Dimming）マトリクス","#0284c7")}
          <!-- 8 x 5 Mini-LED zone grid simulating night sky with bright star peak! -->
          ${Array.from({length:8}).flatMap((e,f)=>Array.from({length:5}).map((r,x)=>{const d=Math.hypot(f-4.5,x-1.8),h=d<1.1?1:d<2.2?.45:.04,c=h>.8?"#38bdf8":h>.3?"#0369a1":"#0f172a",s=h>.8?"#fde047":"#334155";return`<rect x="${56+f*44}" y="${124+x*34}" width="40" height="30" rx="4" fill="${c}" stroke="${s}" stroke-width="${h>.8?2:1}"/>
                <circle cx="${76+f*44}" cy="${139+x*34}" r="${h>.8?5:2.5}" fill="${h>.8?"#ffffff":h>.3?"#7dd3fc":"#1e293b"}"/>`})).join("")}
          <text x="234" y="310" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0369a1">ハイライト部だけ 2,000 nit 集中発光 ＋ 暗部ゾーンは完全消灯 (0.001 nit)！</text>
          ${t(456,82,236,248,"エッジライト vs 2D Mini-LED","#4f46e5")}
          <text x="472" y="130" font-size="10" font-weight="800" fill="#64748b">従来エッジライトIPS</text>
          <text x="472" y="148" font-size="9.5" font-weight="700" fill="#e11d48">• コントラスト比 ≈ 1,200 : 1</text>
          <text x="472" y="164" font-size="9.5" font-weight="700" fill="#e11d48">• 暗所で黒浮き(IPSグロー)発生</text>
          <rect x="470" y="182" width="208" height="84" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="574" y="204" text-anchor="middle" font-size="10.8" font-weight="900" fill="#0369a1">2D FALD Mini-LED</text>
          <text x="574" y="224" text-anchor="middle" font-size="10.2" font-weight="900" fill="#059669">CR &gt; 100,000 : 1 !</text>
          <text x="574" y="242" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0c4a6e">ピーク輝度 2,000 nit HDR</text>
          <text x="574" y="258" text-anchor="middle" font-size="9.2" font-weight="700" fill="#4f46e5">焼き付きリスクは完全ゼロ！</text>
          ${i(470,282,208,"外付け不要の2,000nit HDR確認",!0)}
        `,cards:[{label:"次世代光源",line1:"100-200μm極小GaN Mini-LEDを",line2:"背面全面へ2D配列＋AM駆動IC"},{label:"スゴい工夫",line1:"12-bitゾーン別局所消灯でIPS黒浮き",line2:"を消し焼き付きゼロのまま2,000nit"},{label:"撮影メリット",line1:"炎天下でも外部HDRモニターなしで",line2:"S-Log3/HLGハイライトを正確判定"}]});case"lcd_miniled_white_cavity":return l({badge:"D104",title:"Mini-LED高反射マイクロ光学リフレクターカップ＆ハロー抑制ドーム",analogy:"極小LEDを1つずつ「白いパラボラお椀とドーム」で仕切り、隣への光滲みを止める隔壁",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          ${t(28,82,412,248,"光学距離 OD &lt; 0.6 mm バットウィング配光＋隔壁遮光断面","#0284c7")}
          <!-- 3 adjacent Mini-LED optical cavities (Center ON, Left/Right OFF!) -->
          <rect x="48" y="254" width="372" height="22" rx="3" fill="#e2e8f0" stroke="#64748b"/>
          <text x="234" y="269" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">Mini-LED 2Dマトリクス基板</text>
          <!-- Parabolic white TiO2 reflector cup walls -->
          ${[112,234,356].map((e,f)=>{const r=f===1;return`
                <polygon points="${e-56},176 ${e-34},254 ${e+34},254 ${e+56},176" fill="${r?"#fef08a":"#1e293b"}" fill-opacity="${r?.65:.85}" stroke="#94a3b8" stroke-width="2.2"/>
                <rect x="${e-10}" y="242" width="20" height="12" rx="2" fill="${r?"#0284c7":"#475569"}"/>
                <path d="M ${e-22} 242 Q ${e} 214 ${e+22} 242 Z" fill="${r?"#bae6fd":"#64748b"}" fill-opacity="0.7" stroke="#0284c7"/>`}).join("")}
          <!-- Batwing rays bouncing off walls evenly inside center zone ONLY -->
          <polyline points="234,232 204,200 204,162" fill="none" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#d104-arrAmber)"/>
          <polyline points="234,232 264,200 264,162" fill="none" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#d104-arrAmber)"/>
          <!-- Diffuser top sheet -->
          <rect x="48" y="148" width="372" height="16" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
          <text x="112" y="218" text-anchor="middle" font-size="10" font-weight="900" fill="#94a3b8">隣接OFF(漆黒)</text>
          <text x="356" y="218" text-anchor="middle" font-size="10" font-weight="900" fill="#94a3b8">隣接OFF(漆黒)</text>
          ${n(178,186,178,114,1,"TiO₂白色パラボラ隔壁 (R>97%)","隣ゾーンへのハロー光漏れを物理遮断","#0284c7","middle")}
          <text x="234" y="302" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">バットウィング配光ドームが OD=0.6mm 極薄でも粒ムラゼロで均一拡散！</text>
          ${t(456,82,236,248,"ハロー(ブルーミング)対策","#4f46e5")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">星空・白文字のキレを守る</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• 隔壁なしMini-LEDは黒い背景の</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  フォーカスピーキング周囲が白く滲む</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#0284c7">• パラボラ反射カップ＋配光ドームで</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#0284c7">  薄さ0.6mmのまま輪郭クッキリ！</text>
          ${i(470,282,208,"超薄OD 0.6mm×ハロー大幅抑制",!0)}
        `,cards:[{label:"どんなマイクロ光学？",line1:"TiO₂白色パラボラ隔壁カップと",line2:"バットウィング配光シリコーンドーム"},{label:"スゴい工夫",line1:"光学距離0.6mm以下の超薄型で",line2:"LED粒ムラと隣接ハローを同時解決"},{label:"撮影メリット",line1:"夜空の星や暗所メニュー文字の",line2:"周りが白く滲まず精確なピント確認"}]});case"lcd_tandem_oled_stack":return l({badge:"D105",title:"2026フラッグシップ タンデム2層積層RGB OLED発光ユニット",analogy:"発光層を「2階建て」にして半分の負担で2倍の明るさと3倍以上の長寿命を実現",accent:"#9333ea",accentSoft:"#f3e8ff",body:`
          ${t(28,82,398,248,"単層OLED vs 2026 タンデム2層直列スタック構造比較","#9333ea")}
          <!-- Single Stack on left -->
          <rect x="52" y="172" width="112" height="58" rx="6" fill="#475569" stroke="#334155"/>
          <text x="108" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">従来 単層OLED</text>
          <text x="108" y="214" text-anchor="middle" font-size="9" font-weight="700" fill="#cbd5e1">電流 J → 光子 1個</text>
          <text x="108" y="252" text-anchor="middle" font-size="9.2" font-weight="800" fill="#e11d48">高輝度で焼き付きやすい</text>
          <!-- Tandem Dual-Stack on right -->
          <rect x="206" y="122" width="194" height="44" rx="6" fill="url(#d105-rgb)" stroke="#581c87" stroke-width="1.8"/>
          <text x="303" y="148" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">★ 2階: RGB発光スタック 2</text>
          <rect x="206" y="172" width="194" height="24" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
          <text x="303" y="188" text-anchor="middle" font-size="9.5" font-weight="900" fill="#78350f">D106 電荷生成層 CGL (ロス&lt;5%)</text>
          <rect x="206" y="202" width="194" height="44" rx="6" fill="url(#d105-rgb)" stroke="#581c87" stroke-width="1.8"/>
          <text x="303" y="228" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">★ 1階: RGB発光スタック 1</text>
          <text x="303" y="270" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">電子1個で2回発光 → 輝度 2× / 負担 J/2!</text>
          <text x="303" y="290" text-anchor="middle" font-size="9.6" font-weight="800" fill="#059669">全画面 1,000 nit / ピーク 2,000 nit / CR ∞:1</text>
          ${t(442,82,250,248,"カメラモニターの弱点完全克服","#059669")}
          <text x="458" y="132" font-size="10.5" font-weight="800" fill="#0f172a">Lifetime ∝ (1 / J)^1.8</text>
          <text x="458" y="156" font-size="9.8" font-weight="700" fill="#059669">• 電流密度 J を半分にできるため</text>
          <text x="458" y="172" font-size="9.8" font-weight="700" fill="#059669">  固定UI・グリッド線の焼き付き寿命</text>
          <text x="458" y="188" font-size="10.5" font-weight="900" fill="#9333ea">  約 3.5 倍へ飛躍！</text>
          <text x="458" y="218" font-size="9.8" font-weight="600" fill="#334155">• 応答速度 &lt; 0.1 ms：−20℃極寒でも</text>
          <text x="458" y="234" font-size="9.8" font-weight="600" fill="#334155">  液晶のような低温残像ゼロ！</text>
          <text x="458" y="256" font-size="9.8" font-weight="600" fill="#0284c7">• EVFと完全同一の漆黒・色再現</text>
          ${i(458,282,218,"2倍輝度×3.5倍長寿命×完全黒",!0)}
        `,cards:[{label:"2026年本命",line1:"2つのRGB OLED発光ユニットを",line2:"縦に直列積層するタンデム構造"},{label:"スゴい工夫",line1:"同輝度なら電流半減で焼き付き寿命",line2:"3.5倍、最大駆動で2,000nit HDR"},{label:"撮影メリット",line1:"極寒−20℃でも残像ゼロ＆EVFと",line2:"完全に同じ漆黒で現場確認できる"}]});case"lcd_tandem_cgl_layer":return l({badge:"D106",title:"タンデムOLED超低損失チャージ生成層（CGL：光学ロス<5%）",analogy:"2階建てOLEDの1階と2階の間で、光を邪魔せず電子と正孔を生む「量子トンネル発電膜」",accent:"#d97706",accentSoft:"#fef3c7",body:`
          ${t(28,82,412,248,"n-CGL / p-CGL 量子トンネル接合 キャリアペア生成図","#d97706")}
          <!-- Stack 2 Top -> p-CGL -> Tunnel interface -> n-CGL -> Stack 1 Bottom -->
          <rect x="64" y="116" width="340" height="44" rx="6" fill="#4f46e5" fill-opacity="0.82"/>
          <text x="234" y="142" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff">上部 OLED発光ユニット (Stack 2) ← 正孔 h⁺ 注入！</text>
          <!-- p-CGL -->
          <rect x="64" y="166" width="340" height="28" rx="4" fill="#fb7185" fill-opacity="0.45" stroke="#e11d48" stroke-width="1.6"/>
          <text x="234" y="184" text-anchor="middle" font-size="10" font-weight="900" fill="#881337">p-CGL（高仕事関数 HAT-CN / MoO₃ 正孔生成膜）</text>
          <!-- Tunnel interface sparks -->
          <line x1="64" y1="196" x2="404" y2="196" stroke="#eab308" stroke-width="3" stroke-dasharray="6 3"/>
          <!-- n-CGL -->
          <rect x="64" y="200" width="340" height="28" rx="4" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.6"/>
          <text x="234" y="218" text-anchor="middle" font-size="10" font-weight="900" fill="#0c4a6e">n-CGL（アルカリドープ電子注入膜）</text>
          <!-- Stack 1 Bottom -->
          <rect x="64" y="234" width="340" height="44" rx="6" fill="#0f766e" fill-opacity="0.85"/>
          <text x="234" y="260" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff">下部 OLED発光ユニット (Stack 1) ← 電子 e⁻ 注入！</text>
          <!-- Upward h+ and downward e- arrows -->
          <line x1="124" y1="192" x2="124" y2="156" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d106-arrRed)"/>
          <line x1="344" y1="202" x2="344" y2="238" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d106-arrBlue)"/>
          <text x="234" y="302" text-anchor="middle" font-size="10.2" font-weight="900" fill="#b45309">可視光吸収ロス &lt; 5% ＋ マイクロキャビティ干渉整合で2層光を強め合い！</text>
          ${t(456,82,236,248,"400+ ppi高精細での難題突破","#7c3aed")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">横方向リーク混色を防ぐ設計</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• CGLの導電性が高すぎると</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  隣のRGB画素へ横漏れして混色</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#7c3aed">• 2026世代は縦方向だけトンネル</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#7c3aed">  導通し横方向は高抵抗に制御！</text>
          <text x="472" y="242" font-size="9.6" font-weight="600" fill="#059669">• 外部量子効率 EQE ≈ EQE₁+EQE₂</text>
          ${i(470,282,208,"光学ロス<5%＋400ppi混色ゼロ",!0)}
        `,cards:[{label:"どんな薄膜？",line1:"2層タンデムOLEDの中間に挟む",line2:"n-CGL / p-CGL量子トンネル生成層"},{label:"スゴい工夫",line1:"光学損失5%未満で電子/正孔対を生み",line2:"横リーク抑制で高精細RGB混色ゼロ"},{label:"撮影メリット",line1:"低電圧・低発熱のまま2倍の発光効率",line2:"で3.2型高精細タンデムOLEDを成立"}]});case"lcd_ltpo_igzo_vrr":return l({badge:"D107",title:"LTPOハイブリッド酸化物（IGZO＋LTPS）1–120Hz可変リフレッシュ",analogy:"静止時は1Hz超省エネの「IGZO」＋連写時は120Hz爆速の「LTPS」ハイブリッド駆動",accent:"#0891b2",accentSoft:"#cffafe",body:`
          ${t(28,82,412,248,"1画素内ハイブリッド構成（LTPS駆動TFT ＋ IGZOスイッチTFT）","#0891b2")}
          <!-- Two transistor boxes inside 1 pixel -->
          <rect x="52" y="122" width="174" height="92" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <text x="139" y="144" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0369a1">LTPS 駆動トランジスタ</text>
          <text x="139" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">高移動度 μ ≈ 100 cm²/Vs</text>
          <text x="139" y="182" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">120 Hz 高速連写・動体追従</text>
          <text x="139" y="200" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">スポーツカーの高速エンジン</text>

          <rect x="242" y="122" width="178" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="331" y="144" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b45309">IGZO 酸化物スイッチTFT</text>
          <text x="331" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">オフ漏れ電流 ≈ 10⁻¹⁸ A!</text>
          <text x="331" y="182" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">1 Hz 静止画・メニュー保持</text>
          <text x="331" y="200" text-anchor="middle" font-size="8.8" font-weight="700" fill="#78350f">1秒間電圧を完全ロック！</text>

          <!-- Dynamic VRR frequency bar -->
          <rect x="52" y="232" width="368" height="44" rx="8" fill="#0f172a" stroke="#22d3ee" stroke-width="1.6"/>
          <text x="98" y="258" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fde047">1 Hz (静止)</text>
          <text x="234" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="#34d399">↔ 24/48/72 Hz (映画同期) ↔</text>
          <text x="372" y="258" text-anchor="middle" font-size="10.5" font-weight="900" fill="#38bdf8">120 Hz (連写)</text>
          <text x="234" y="302" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">カメラ稼働の過半を占める待機・確認表示を1–10Hz化して消費電力40〜50%削減！</text>
          ${t(456,82,236,248,"24p映画ジャダー完全ゼロ","#4f46e5")}
          <text x="472" y="132" font-size="10.5" font-weight="800" fill="#0f172a">フレームレート完全整数倍同期</text>
          <text x="472" y="156" font-size="9.6" font-weight="600" fill="#334155">• 60Hz固定パネルで24p動画を</text>
          <text x="472" y="172" font-size="9.6" font-weight="600" fill="#334155">  見ると3:2プルダウンでカクつく</text>
          <text x="472" y="198" font-size="9.6" font-weight="700" fill="#0891b2">• LTPOなら24p→48/72/96Hzへ</text>
          <text x="472" y="214" font-size="9.6" font-weight="700" fill="#0891b2">  25p→50/100Hzへ瞬時同期！</text>
          <text x="472" y="242" font-size="9.6" font-weight="700" fill="#059669">• シャッター半押しで即120Hz復帰</text>
          ${i(470,282,208,"省電力半減×120Hz×24p無ジャダー",!0)}
        `,cards:[{label:"次世代バックプレーン",line1:"高速LTPS＋超低リークIGZOを",line2:"1画素内へ混載するLTPO基板"},{label:"スゴい工夫",line1:"IGZOの10⁻¹⁸A極小リークにより",line2:"チラつきゼロで1Hz↔120Hz自在切替"},{label:"撮影メリット",line1:"メニュー確認時の電池消耗を半減し",line2:"24p映画も120fps連写も完璧追従"}]});case"lcd_utvc_vapor_chamber":return l({badge:"D108",title:"0.3mm超薄型 焼結銅メッシュウィック・ベイパーチャンバー（UTVC）",analogy:"紙3枚分の銅の封筒の中で純水が蒸発・還流する「ミクロの地球水循環ヒートシンク」",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          ${t(28,82,412,248,"総厚 0.30 mm 真空二相潜熱ループ断面（実効熱伝導率 3,000–5,000 W/mK）","#ea580c")}
          <!-- Ultra-thin copper hermetic vapor chamber envelope -->
          <rect x="52" y="136" width="364" height="126" rx="14" fill="url(#d108-copper)" stroke="#7c2d12" stroke-width="2.2"/>
          <!-- Inner vacuum vapor channel -->
          <rect x="66" y="150" width="336" height="98" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
          <!-- Sintered copper capillary mesh wick lining bottom & top -->
          <rect x="68" y="228" width="332" height="18" fill="url(#d108-hatch)" stroke="#9a3412"/>
          <text x="234" y="241" text-anchor="middle" font-size="9" font-weight="900" fill="#7c2d12">焼結銅メッシュ毛細管ウィック（360°重力無視で液還流 ←）</text>
          <!-- Evaporator hotspot on left -> fast vapor arrows right -> Condenser cooling right -->
          <rect x="74" y="266" width="94" height="22" rx="4" fill="#ef4444"/>
          <text x="121" y="281" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">LED/IC 発熱点</text>
          <!-- Vapor flow (gas) moving rapidly right -->
          <path d="M 116 222 Q 124 176 176 176 L 348 176 Q 378 176 378 220" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 3" marker-end="url(#d108-arrRed)"/>
          <text x="254" y="168" text-anchor="middle" font-size="10" font-weight="900" fill="#e11d48">純水蒸気（潜熱 2,260 kJ/kg 音速級拡散 →）</text>
          <!-- Liquid return along wick left -->
          <line x1="354" y1="236" x2="112" y2="236" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d108-arrBlue)"/>
          <text x="234" y="308" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">レーザー気密溶接＋内部ディンプル支柱で真空0.3mm厚でも潰れない！</text>
          ${t(456,82,236,248,"圧倒的な面内均熱スピード","#0284c7")}
          <text x="472" y="130" font-size="9.8" font-weight="800" fill="#64748b">純銅シート (400 W/mK)</text>
          <rect x="472" y="138" width="24" height="12" rx="3" fill="#ea580c"/>
          <text x="472" y="168" font-size="9.8" font-weight="800" fill="#475569">グラファイト (1,500 W/mK)</text>
          <rect x="472" y="176" width="76" height="12" rx="3" fill="#334155"/>
          <text x="472" y="206" font-size="10" font-weight="900" fill="#e11d48">0.3mm UTVC (4,500 W/mK!)</text>
          <rect x="472" y="214" width="198" height="16" rx="4" fill="#e11d48"/>
          <text x="472" y="252" font-size="9.6" font-weight="700" fill="#059669">4軸360°逆さでも毛細管還流持続</text>
          ${i(470,282,208,"純銅10倍の均熱力でHDR持続",!0)}
        `,cards:[{label:"次世代放熱",line1:"総厚0.30mmのレーザー溶接銅製",line2:"焼結メッシュウィック・ベイパーチャンバー"},{label:"スゴい工夫",line1:"減圧純水の気化潜熱と毛細管還流で",line2:"純銅約10倍の4,500W/mK均熱を実現"},{label:"撮影メリット",line1:"炎天下2,000nit HDRや8K収録でも",line2:"輝度制限(サーマル低下)を大幅遅延"}]});case"lcd_pcm_thermal_buffer":return l({badge:"D109",title:"潜熱蓄熱PCM＆シリカエアロゲル断熱バリアシート",analogy:"本体8K熱を宇宙級断熱材で遮りつつ、氷が溶ける原理で熱ピークを飲み込む2層盾",accent:"#db2777",accentSoft:"#fce7f3",body:`
          ${t(28,82,412,248,"熱ダイオード2層防衛構造（PCM 42℃潜熱蓄熱 ＋ エアロゲル超断熱）","#db2777")}
          <!-- LCD panel on top -->
          <rect x="54" y="116" width="360" height="30" rx="5" fill="#0f172a"/>
          <text x="234" y="135" text-anchor="middle" font-size="10.2" font-weight="800" fill="#38bdf8">液晶セル / タンデムOLED（熱変色・寿命劣化から守りたい！）</text>
          <!-- Layer 1: PCM Phase-Change Buffer (42C) -->
          <rect x="54" y="154" width="360" height="44" rx="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
          <text x="234" y="173" text-anchor="middle" font-size="10.5" font-weight="900" fill="#9d174d">① マイクロカプセルPCM潜熱蓄熱層（融点 42℃ / 潜熱 200 J/g）</text>
          <text x="234" y="190" text-anchor="middle" font-size="9.2" font-weight="700" fill="#be185d">固体→液体への相変化で温度上昇を42℃付近に15〜30分ピタリと足止め！</text>
          <!-- Layer 2: Silica Aerogel ultra-insulation (k=0.018) -->
          <rect x="54" y="206" width="360" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="234" y="224" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0369a1">② シリカエアロゲル超断熱層（k = 0.018 W/mK &lt; 静止空気！）</text>
          <text x="234" y="240" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0c4a6e">カメラ本体からの8K 60℃熱逆流をナノ多孔質壁で完全ブロック</text>
          <!-- Hot camera body below -->
          <rect x="54" y="264" width="360" height="32" rx="5" fill="#ef4444" fill-opacity="0.88"/>
          <text x="234" y="284" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">🔥 カメラ本体背面（8K 60p長時間収録 55〜60℃熱源）</text>
          ${[120,234,348].map(e=>`<line x1="${e}" y1="262" x2="${e}" y2="248" stroke="#dc2626" stroke-width="2.6" marker-end="url(#d109-arrRed)"/>`).join("")}
          ${t(456,82,236,248,"42℃温度プラトー（足止め効果）","#0284c7")}
          <!-- Time vs Temp graph showing PCM flat plateau -->
          <line x1="484" y1="256" x2="670" y2="256" stroke="#64748b" stroke-width="1.4"/>
          <line x1="484" y1="130" x2="484" y2="256" stroke="#64748b" stroke-width="1.4"/>
          <polyline points="484,244 544,148 662,134" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="540" y="142" font-size="9" font-weight="800" fill="#e11d48">PCMなし急昇温</text>
          <polyline points="484,244 532,196 626,196 664,168" fill="none" stroke="#db2777" stroke-width="3"/>
          <text x="580" y="188" text-anchor="middle" font-size="9.5" font-weight="900" fill="#db2777">42℃プラトー!</text>
          <text x="577" y="274" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">8K連続収録時間 →</text>
          ${i(470,286,208,"液漏れゼロ気密パウチ＋超断熱",!0)}
        `,cards:[{label:"次世代熱隔離",line1:"静止空気より断熱するエアロゲルと",line2:"42℃融解潜熱PCMの2層複合シート"},{label:"スゴい工夫",line1:"8K本体の熱逆流を遮断しつつ",line2:"PCM相転移で液晶温度を42℃に釘付け"},{label:"撮影メリット",line1:"モニターを閉じた8K長時間収録でも",line2:"液晶の熱黒変・OLED劣化を防止"}]});case"lcd_hdr_waveform_tcon":return l({badge:"D110",title:"10-bit HDR（HLG/PQ/3D LUT）ウェーブフォーム内蔵T-CON SoC",analogy:"外付けシネマモニターのプロ露出計測機能を丸ごとチップ内蔵した「次世代表示頭脳」",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          ${t(28,82,664,248,"BGA-144 次世代スマートT-CON SoC リアルタイムHDR・シネマ計測パイプライン（遅延 &lt; 4 ms）","#4f46e5")}
          <!-- Input -> 3D LUT -> Parallel Scopes + Mini-LED Co-Proc -> Display -->
          <rect x="46" y="156" width="114" height="82" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="103" y="182" text-anchor="middle" font-size="10" font-weight="900" fill="#7dd3fc">BIONZ XR2</text>
          <text x="103" y="200" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">10-bit S-Log3</text>
          <text x="103" y="218" text-anchor="middle" font-size="9" font-weight="700" fill="#94a3b8">HLG / PQ 入力</text>

          <line x1="160" y1="197" x2="188" y2="197" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#d110-arrPurple)"/>

          <!-- Core SoC Block -->
          <rect x="192" y="114" width="322" height="174" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
          <text x="353" y="134" text-anchor="middle" font-size="10.8" font-weight="900" fill="#312e81">★ D110 スマートT-CON SoC (24MHz TCXO同期)</text>

          <rect x="206" y="144" width="140" height="58" rx="6" fill="#4f46e5"/>
          <text x="276" y="168" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">33³ 3D LUTエンジン</text>
          <text x="276" y="186" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c7d2fe">10-bit 四面体補間</text>

          <rect x="358" y="144" width="142" height="58" rx="6" fill="#059669"/>
          <text x="429" y="168" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">HWウェーブフォーム</text>
          <text x="429" y="186" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a7f3d0">フォルスカラー/RGBパレード</text>

          <rect x="206" y="212" width="294" height="62" rx="6" fill="#0f172a" stroke="#0284c7" stroke-width="1.5"/>
          <!-- Mini waveform trace art inside! -->
          <path d="M 220 260 Q 248 224 282 246 T 346 232 T 410 250 T 484 226" fill="none" stroke="#22c55e" stroke-width="2.2"/>
          <path d="M 220 264 Q 256 236 292 252 T 360 242 T 428 258 T 484 238" fill="none" stroke="#38bdf8" stroke-width="1.8" opacity="0.8"/>
          <text x="353" y="228" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fde047">2D Mini-LED FALD調光 ＋ LTPO VRR 協調プロセッサ</text>

          <line x1="514" y1="197" x2="542" y2="197" stroke="#059669" stroke-width="2.6" marker-end="url(#d110-arrGreen)"/>

          <rect x="546" y="146" width="130" height="104" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="611" y="176" text-anchor="middle" font-size="10.2" font-weight="900" fill="#34d399">カメラ背面のみで</text>
          <text x="611" y="196" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">シネマ露出完結!</text>
          <text x="611" y="218" text-anchor="middle" font-size="9" font-weight="700" fill="#7dd3fc">外部SDIモニター</text>
          <text x="611" y="234" text-anchor="middle" font-size="9" font-weight="700" fill="#7dd3fc">不要の超軽量装備</text>

          <text x="360" y="314" text-anchor="middle" font-size="10.4" font-weight="900" fill="#312e81">BIONZ負荷ゼロ＋4 ms未満の超低遅延でシネマ3D LUT・露出解析・HDR駆動を一括実行！</text>
        `,cards:[{label:"次世代頭脳",line1:"BGA-144 10-bit HDR対応の",line2:"ハードウェア計測内蔵T-CON SoC"},{label:"スゴい工夫",line1:"33³ 3D LUT・ウェーブフォーム・",line2:"FALD調光を4ms未満で並列演算"},{label:"撮影メリット",line1:"重たい外付けモニターなしでプロ級",line2:"S-Log3/HDR露出管理が背面で完結"}]});default:return null}}function p(o){switch(o){case"lcd_pva_iodine_core":return l({badge:"D111",title:"延伸ヨウ素染色PVA二色性偏光コア層（~20 μm＋ホウ酸架橋）",analogy:"ランダムな光を1方向だけ通す「分子レベルの極細ブラインド（すだれ）」",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          ${t(24,80,326,254,"① 5〜6倍一軸延伸 PVA鎖 ＋ ポリヨウ素錯体（I₃⁻/I₅⁻）","#4f46e5","#f8fafc")}
          <!-- Unpolarized light waves entering from left -->
          <g transform="translate(46, 175)">
            <circle cx="16" cy="0" r="18" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
            <line x1="2" y1="0" x2="30" y2="0" stroke="#e11d48" stroke-width="2"/>
            <line x1="16" y1="-14" x2="16" y2="14" stroke="#0284c7" stroke-width="2"/>
            <line x1="6" y1="-10" x2="26" y2="10" stroke="#16a34a" stroke-width="1.5"/>
            <line x1="6" y1="10" x2="26" y2="-10" stroke="#7c3aed" stroke-width="1.5"/>
            <text x="16" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">自然光（全方向）</text>
          </g>
          <line x1="88" y1="175" x2="124" y2="175" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#d111-arrAmber)"/>
          <!-- Stretched PVA core slab with horizontal iodine absorber rods -->
          <rect x="130" y="116" width="128" height="122" rx="8" fill="#1e1b4b" stroke="#4f46e5" stroke-width="2"/>
          <g stroke="#818cf8" stroke-width="2.2" stroke-linecap="round">
            <line x1="142" y1="132" x2="246" y2="132"/>
            <line x1="142" y1="148" x2="246" y2="148"/>
            <line x1="142" y1="164" x2="246" y2="164"/>
            <line x1="142" y1="180" x2="246" y2="180"/>
            <line x1="142" y1="196" x2="246" y2="196"/>
            <line x1="142" y1="212" x2="246" y2="212"/>
            <line x1="142" y1="226" x2="246" y2="226"/>
          </g>
          <!-- Boric acid cross-link nodes -->
          <g fill="#38bdf8">
            <circle cx="168" cy="140" r="3"/><circle cx="212" cy="156" r="3"/>
            <circle cx="176" cy="172" r="3"/><circle cx="222" cy="188" r="3"/>
            <circle cx="164" cy="204" r="3"/><circle cx="210" cy="220" r="3"/>
          </g>
          <text x="194" y="256" text-anchor="middle" font-size="9.6" font-weight="800" fill="#4f46e5">延伸軸（水平）＝ 吸収軸（99.99%遮断）</text>
          <line x1="264" y1="175" x2="296" y2="175" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d111-arrBlue)"/>
          <!-- Vertically polarized clean output -->
          <g transform="translate(302, 175)">
            <circle cx="18" cy="0" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <line x1="18" y1="-13" x2="18" y2="13" stroke="#0284c7" stroke-width="3"/>
            <text x="18" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">直線偏光</text>
          </g>
          ${i(44,294,286,"偏光度 P ≥ 99.98% / コントラスト &gt; 10,000:1",!0)}

          ${t(366,80,330,254,"② ホウ酸架橋（Boric Cross-Link）の高温耐熱構造","#0284c7","#ffffff")}
          <!-- Cross-linked PVA molecular diagram -->
          <rect x="386" y="116" width="290" height="104" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
          <line x1="406" y1="142" x2="656" y2="142" stroke="#4f46e5" stroke-width="3.5"/>
          <line x1="406" y1="194" x2="656" y2="194" stroke="#4f46e5" stroke-width="3.5"/>
          <g stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 2">
            <line x1="454" y1="142" x2="454" y2="194"/>
            <line x1="532" y1="142" x2="532" y2="194"/>
            <line x1="610" y1="142" x2="610" y2="194"/>
          </g>
          <g fill="#0284c7">
            <circle cx="454" cy="168" r="10"/><circle cx="532" cy="168" r="10"/><circle cx="610" cy="168" r="10"/>
          </g>
          <g fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">
            <text x="454" y="171.5">B</text><text x="532" y="171.5">B</text><text x="610" y="171.5">B</text>
          </g>
          <text x="532" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#312e81">PVA高分子鎖 (–CH₂–CH(OH)–)ₙ</text>
          <text x="532" y="212" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">ホウ酸イオン架橋が85℃炎天下での熱収縮（黒浮き）を防止</text>
          ${n(532,178,400,260,1,"厚さわずか 15–20 μm","単体透過率 ~43% と深い黒を両立","#4f46e5")}
          ${n(610,194,400,304,2,"85℃ / 85%RH 500h クリア","熱収縮率 &lt; 0.2% の高耐久架橋網","#0284c7")}
        `,cards:[{label:"どんな仕組み？",line1:"ヨウ素錯体を染めたPVAを5倍延伸し",line2:"平行な光を吸収・垂直光のみ透過"},{label:"ホウ酸架橋の役割",line1:"分子鎖を網目結合して真夏85℃でも",line2:"偏光板の熱収縮・白抜けを防止"},{label:"撮影でのメリット",line1:"クロス透過率0.005%未満で締まった黒",line2:"夜景の暗部ノイズを正確にチェック"}]});case"lcd_tac_uv_psa_barrier":return l({badge:"D112",title:"両面保護TACフィルム（UV遮断剤入）＆光学アクリルPSA粘着層",analogy:"繊細な偏光コアを挟む「日焼け止め付の透明鎧」＋「気泡ゼロの光学両面テープ」",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
          ${t(24,80,412,254,"偏光板5層サンドイッチ断面（総厚 ~130 μm）","#7c3aed","#ffffff")}
          <!-- Sun emitting UV + Visible -->
          ${k(58,122,12)}
          <line x1="78" y1="118" x2="140" y2="132" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#d112-arrPurple)"/>
          <text x="108" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#7c3aed">UV &lt;380nm</text>
          <line x1="78" y1="130" x2="140" y2="160" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d112-arrBlue)"/>
          <text x="108" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#0284c7">可視光</text>

          <!-- Sandwich stack -->
          <rect x="148" y="118" width="268" height="32" rx="4" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="282" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#4c1d95">前面 UV吸収TAC保護膜（40–60 μm） 🛡 UV 99%カット</text>

          <rect x="148" y="154" width="268" height="24" rx="4" fill="#312e81" stroke="#4f46e5" stroke-width="1.5"/>
          <text x="282" y="170" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">延伸ヨウ素PVAコア（D111：~20 μm）</text>

          <rect x="148" y="182" width="268" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="282" y="202" text-anchor="middle" font-size="10.5" font-weight="800" fill="#075985">背面 ゼロ位相差TAC / COP保護膜（R_e &lt; 2 nm）</text>

          <rect x="148" y="218" width="268" height="28" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="282" y="236" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">光学アクリルPSA粘着層（~20 μm・応力緩和クッション）</text>

          <rect x="148" y="250" width="268" height="26" rx="4" fill="url(#d112-glass)" stroke="#0284c7" stroke-width="1.4"/>
          <text x="282" y="267" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0c4a6e">IPS液晶セル CFガラス基板（EAGLE XG）</text>

          ${i(44,294,372,"UV遮断 &gt; 99%（液晶黄変防止）＋ PSA応力緩和（四隅Mura防止）",!0)}

          ${t(452,80,244,254,"紫外線遮断スペクトル＆応力緩和","#059669","#f8fafc")}
          <!-- UV cutoff curve -->
          <line x1="482" y1="204" x2="676" y2="204" stroke="#475569" stroke-width="1.4"/>
          <line x1="482" y1="124" x2="482" y2="204" stroke="#475569" stroke-width="1.4"/>
          <rect x="483" y="126" width="54" height="77" fill="#ede9fe" opacity="0.8"/>
          <path d="M 484 202 L 530 202 C 538 202 544 134 556 132 L 672 132" fill="none" stroke="#7c3aed" stroke-width="2.8"/>
          <text x="510" y="144" text-anchor="middle" font-size="9" font-weight="800" fill="#6d28d9">UV遮断</text>
          <text x="510" y="156" text-anchor="middle" font-size="8.8" font-weight="700" fill="#6d28d9">&lt;380nm</text>
          <text x="615" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">可視光 透過 &gt;92%</text>
          <text x="578" y="220" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">波長 λ (300 → 700 nm)</text>
          ${n(540,180,478,258,1,"ゼロ複屈折TAC","偏光軸を乱さず高純度透過","#7c3aed")}
          ${n(580,200,478,304,2,"粘弾性PSA吸収","PVAの伸縮応力を四隅で逃がす","#d97706")}
        `,cards:[{label:"日焼け止めTAC",line1:"380nm以下の紫外線を99%超カット",line2:"炎天下での液晶分子劣化・黄変を防止"},{label:"ゼロ位相差の秘密",line1:"面内位相差 R_e &lt; 2 nm の等方フィルム",line2:"揃えた偏光を乱さず高コントラスト維持"},{label:"光学PSAの役割",line1:"熱によるPVA伸縮応力を粘弾性で吸収",line2:"画面四隅の白浮き（コーナーMura）抑制"}]});case"lcd_ips_ac_comp_film":return l({badge:"D113",title:"IPS広視野角 +A/+C 二軸位相差補償フィルム（IPSグロー撲滅）",analogy:"斜め45°から覗いた時の「偏光軸のズレ」を逆方向に打ち消す光学メガネ",accent:"#06b6d4",accentSoft:"#ecfeff",body:`
          ${t(24,80,326,254,"❌ 補償なしIPS（斜め45°でIPSグロー発生）","#e11d48","#fff1f2")}
          <!-- Crossed axes spread > 90 deg at 45° oblique view -->
          <g transform="translate(186, 190)">
            <circle cx="0" cy="0" r="64" fill="#1e293b" stroke="#fda4af" stroke-width="2"/>
            <!-- Greyish black glow haze -->
            <circle cx="0" cy="0" r="56" fill="#94a3b8" opacity="0.45"/>
            <line x1="-54" y1="-22" x2="54" y2="22" stroke="#f43f5e" stroke-width="2.8"/>
            <line x1="-22" y1="54" x2="22" y2="-54" stroke="#f43f5e" stroke-width="2.8"/>
            <path d="M 16 -12 A 20 20 0 0 1 20 12" fill="none" stroke="#fde047" stroke-width="2.2"/>
            <text x="34" y="4" font-size="10" font-weight="800" fill="#fde047">&gt;90°ズレ!</text>
            <text x="0" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">斜め60°・45°方位：黒浮き（CR &lt; 10:1）</text>
          </g>
          ${i(44,294,286,"斜め視角で黒が白っぽく光る「IPSグロー」",!1)}

          ${t(366,80,330,254,"✅ +A (138nm) ＋ +C (-86nm) 光学補償IPS","#0891b2","#ffffff")}
          <!-- Stacked +A and +C films restoring exact 90 deg orthogonality -->
          <rect x="386" y="114" width="128" height="28" rx="5" fill="#cffafe" stroke="#0891b2" stroke-width="1.6"/>
          <text x="450" y="132" text-anchor="middle" font-size="9.8" font-weight="800" fill="#155e75">+A-Plate (138 nm)</text>
          <rect x="386" y="148" width="128" height="28" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="450" y="166" text-anchor="middle" font-size="9.8" font-weight="800" fill="#075985">+C-Plate (-86 nm)</text>
          <line x1="518" y1="146" x2="554" y2="176" stroke="#0891b2" stroke-width="2.4" marker-end="url(#d113-arrBlue)"/>
          <g transform="translate(616, 190)">
            <circle cx="0" cy="0" r="62" fill="#020617" stroke="#06b6d4" stroke-width="2.2"/>
            <line x1="-52" y1="0" x2="52" y2="0" stroke="#38bdf8" stroke-width="2.6"/>
            <line x1="0" y1="-52" x2="0" y2="52" stroke="#38bdf8" stroke-width="2.6"/>
            <rect x="0" y="-12" width="12" height="12" fill="none" stroke="#34d399" stroke-width="2"/>
            <text x="0" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">厳密90°直交回復!</text>
          </g>
          ${n(450,176,396,232,1,"斜めCR 8〜10倍向上","極角60°でも CR &gt; 80:1–100:1","#0891b2")}
          ${i(386,294,290,"4軸ロー/ハイアングルでも真っ黒を死守！",!0)}
        `,cards:[{label:"なぜIPSグローが起きる？",line1:"斜め45°から見ると直交偏光板の",line2:"見かけの角度が90°超に開いて光漏れ"},{label:"+A/+C補償の原理",line1:"面内+A膜と厚み+C膜でポアンカレ球の",line2:"偏光軌跡を逆回転させて直交点へ復元"},{label:"4軸モニターでの威力",line1:"ローアングル・縦位置ハイアングルでも",line2:"暗部の露出と黒締まりを正確に判断"}]});case"lcd_im_ito_matching":return l({badge:"D114",title:"屈折率整合 IM-ITO 不可視タッチ電極コート（8.5nm Nb₂O₅＋49nm SiO₂）",analogy:"タッチ電極の「ひし形模様（骨見え）」を光干渉マジックで完全透明化",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
          ${t(24,80,326,254,"❌ 通常ITO（反射率差5%で「骨見え」発生）","#e11d48","#fff1f2")}
          <!-- Standard ITO vs bare glass gap -->
          <rect x="44" y="218" width="286" height="32" rx="4" fill="url(#d114-glass)" stroke="#0284c7"/>
          <text x="187" y="238" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">タッチ基板ガラス（n = 1.52）</text>
          <rect x="52" y="196" width="118" height="22" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
          <text x="111" y="211" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">ITO電極 (n=1.95)</text>
          <text x="244" y="211" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">エッチング隙間</text>
          <!-- Unequal reflected rays -->
          <line x1="111" y1="194" x2="111" y2="124" stroke="#e11d48" stroke-width="4.2" marker-end="url(#d114-arrRed)"/>
          <text x="111" y="116" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">強い反射 R ≈ 9%</text>
          <line x1="244" y1="216" x2="244" y2="148" stroke="#64748b" stroke-width="1.8" marker-end="url(#d114-arrSlate)"/>
          <text x="244" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">弱い反射 R ≈ 4%</text>
          ${i(44,294,286,"反射差 ΔR ≈ 5% → 日光下で電極模様が透ける",!1)}

          ${t(366,80,330,254,"✅ IM-ITO（Nb₂O₅ 8.5nm ＋ SiO₂ 49nm 整合）","#0284c7","#ffffff")}
          <rect x="386" y="232" width="290" height="24" rx="4" fill="url(#d114-glass)" stroke="#0284c7"/>
          <text x="531" y="248" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">ガラス基板（n = 1.52）</text>
          <!-- Optical matching bilayer -->
          <rect x="386" y="216" width="290" height="16" fill="#0ea5e9"/>
          <text x="531" y="227.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">Nb₂O₅ 高屈折率層（8.5 nm, n = 2.32）</text>
          <rect x="386" y="198" width="290" height="18" fill="#e0f2fe" stroke="#38bdf8"/>
          <text x="531" y="210.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">SiO₂ 低屈折率バッファ層（49 nm, n = 1.46）</text>
          <rect x="394" y="178" width="122" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <text x="455" y="191.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">ITO電極 (140Ω/□)</text>
          <!-- Equalized minimal reflections -->
          <line x1="455" y1="176" x2="455" y2="128" stroke="#059669" stroke-width="2.2" marker-end="url(#d114-arrGreen)"/>
          <line x1="596" y1="196" x2="596" y2="128" stroke="#059669" stroke-width="2.2" marker-end="url(#d114-arrGreen)"/>
          <text x="526" y="118" text-anchor="middle" font-size="10.2" font-weight="900" fill="#047857">反射率完全一致！ ΔR &lt; 0.2% / 透過率 97%</text>
          ${i(386,294,290,"直射日光下でもタッチ電極パターン完全不可視！",!0)}
        `,cards:[{label:"骨見えの原因",line1:"ITO電極(n=1.95)と隙間(n=1.52)の",line2:"屈折率差で反射率が5%も違ってしまう"},{label:"ナノ2層整合",line1:"8.5nm Nb₂O₅ と 49nm SiO₂ の多重干渉で",line2:"電極有無の反射率差を0.2%未満に統一"},{label:"画質への貢献",line1:"可視光透過率97%・MF拡大時の細部も",line2:"電極の網目ノイズゼロでクリアに視認"}]});case"lcd_chevron_ips_slit":return l({badge:"D115",title:"デュアルドメイン・シェブロン（±10° くの字）IPSサブ画素スリット電極",analogy:"1画素を上下2部屋に折り曲げ「青ズレと黄ズレ」を逆回転で打ち消す仕組み",accent:"#ec4899",accentSoft:"#fdf2f8",body:`
          ${t(24,80,396,254,"RGB各サブ画素内の ±10° シェブロン（V字屈曲）スリット電極","#ec4899","#0f172a")}
          <!-- Three RGB sub-pixel cells with ±10° chevron slits -->
          ${[{x:48,col:"#ef4444",bg:"#450a0a",lbl:"R"},{x:168,col:"#22c55e",bg:"#052e16",lbl:"G"},{x:288,col:"#3b82f6",bg:"#172554",lbl:"B"}].map(e=>`
              <rect x="${e.x}" y="114" width="106" height="178" rx="6" fill="${e.bg}" stroke="${e.col}" stroke-width="1.8"/>
              <text x="${e.x+53}" y="130" text-anchor="middle" font-size="11" font-weight="900" fill="${e.col}">${e.lbl} サブ画素</text>
              <!-- 4 chevron ITO slits -->
              <g fill="none" stroke="${e.col}" stroke-width="2.6" stroke-linecap="round">
                <polyline points="${e.x+24},140 ${e.x+14},204 ${e.x+24},278"/>
                <polyline points="${e.x+48},140 ${e.x+38},204 ${e.x+48},278"/>
                <polyline points="${e.x+72},140 ${e.x+62},204 ${e.x+72},278"/>
                <polyline points="${e.x+94},140 ${e.x+84},204 ${e.x+94},278"/>
              </g>
              <!-- Domain divider dashed line -->
              <line x1="${e.x+4}" y1="204" x2="${e.x+102}" y2="204" stroke="#f8fafc" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"/>
              <text x="${e.x+53}" y="168" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">Domain 1 (-10°)</text>
              <text x="${e.x+53}" y="246" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7dd3fc">Domain 2 (+10°)</text>
            `).join("")}
          <text x="222" y="318" text-anchor="middle" font-size="9.6" font-weight="800" fill="#f9a8d4">電極幅 w≈3μm / 間隔 g≈4–8μm / プレチルト 2°</text>

          ${t(436,80,260,254,"斜め視角での色シフト相殺メカニズム","#0284c7","#ffffff")}
          <!-- Domain 1 blue shift + Domain 2 yellow shift -> neutral white -->
          <rect x="454" y="116" width="106" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <text x="507" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">上半分（時計回り）</text>
          <text x="507" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">わずかに青シフト</text>

          <rect x="574" y="116" width="106" height="62" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/>
          <text x="627" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#a16207">下半分（反時計）</text>
          <text x="627" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">わずかに黄シフト</text>

          <line x1="507" y1="180" x2="556" y2="214" stroke="#2563eb" stroke-width="2" marker-end="url(#d115-arrBlue)"/>
          <line x1="627" y1="180" x2="578" y2="214" stroke="#d97706" stroke-width="2" marker-end="url(#d115-arrAmber)"/>

          <rect x="466" y="218" width="202" height="54" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="567" y="241" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">光学平均で色ズレ完全相殺！</text>
          <text x="567" y="260" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">色変化 Δu'v' を1/2〜1/4へ低減</text>

          ${i(452,294,228,"178°どの角度でも正確な肌色・白点",!0)}
        `,cards:[{label:"シェブロン形状とは",line1:"サブ画素内のITOスリットを中央で",line2:"±10°の「くの字」に折り返した構造"},{label:"色ズレ相殺の原理",line1:"上下ドメインで液晶分子が逆向き回転し",line2:"斜め視角の青変と黄変を互いに相殺"},{label:"撮影現場のメリット",line1:"ハイ/ローアングルや複数人での確認でも",line2:"ポートレート肌色やWBが転ばない"}]});case"lcd_neg_nematic_lc":return l({badge:"D116",title:"負誘電率異方性（Δε &lt; 0）フッ素系ネマティック液晶＆キラル剤",analogy:"フッ素の耳で分子が「真っ平らに回転」し、明るく速く夏も溶けない液晶",accent:"#14b8a6",accentSoft:"#f0fdfa",body:`
          ${t(24,80,326,254,"分子構造：側方ジフルオロ（-F, -F）負型液晶","#0d9488","#ffffff")}
          <!-- Molecular rod with lateral -F, -F dipole arrows -->
          <g transform="translate(186, 174)">
            <!-- Rod backbone (cyclohexane + difluorobenzene rings) -->
            <rect x="-110" y="-16" width="220" height="32" rx="16" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.2"/>
            <polygon points="-64,-12 -46,-12 -38,0 -46,12 -64,12 -72,0" fill="#0d9488" opacity="0.22" stroke="#0f766e" stroke-width="1.6"/>
            <polygon points="-14,-12 4,-12 12,0 4,12 -14,12 -22,0" fill="#0d9488" opacity="0.22" stroke="#0f766e" stroke-width="1.6"/>
            <polygon points="36,-12 54,-12 62,0 54,12 36,12 28,0" fill="#14b8a6" opacity="0.35" stroke="#0f766e" stroke-width="1.8"/>
            <!-- Lateral F atoms creating transverse dipole (Δε = -3.74) -->
            <line x1="40" y1="-12" x2="40" y2="-36" stroke="#e11d48" stroke-width="2.2"/>
            <circle cx="40" cy="-42" r="11" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
            <text x="40" y="-38.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#be123c">F</text>
            <line x1="56" y1="-12" x2="56" y2="-36" stroke="#e11d48" stroke-width="2.2"/>
            <circle cx="56" cy="-42" r="11" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
            <text x="56" y="-38.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#be123c">F</text>
            <text x="48" y="-60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">横向き双極子（Δε = −3.74）</text>
            <text x="0" y="38" text-anchor="middle" font-size="9.8" font-weight="800" fill="#115e59">電界に対し分子長軸が常に水平維持 → 透過率 +5.5%</text>
          </g>
          ${i(44,294,286,"高透明点 T_NI ≈ 93℃（真夏の炎天下黒変防止）",!0)}

          ${t(366,80,330,254,"正型（Δε &gt; 0）vs 負型（Δε &lt; 0）FFS挙動比較","#0284c7","#f8fafc")}
          <!-- Positive LC tilts up over electrode (light loss) -->
          <rect x="384" y="114" width="294" height="72" rx="8" fill="#fff1f2" stroke="#fda4af"/>
          <text x="396" y="132" font-size="9.8" font-weight="800" fill="#be123c">従来 正型液晶 (Δε &gt; 0)：電極上で斜めに立ち上がる</text>
          <g fill="#f43f5e">
            <rect x="424" y="146" width="24" height="7" rx="3.5" transform="rotate(-38 436 150)"/>
            <rect x="494" y="146" width="24" height="7" rx="3.5" transform="rotate(-48 506 150)"/>
            <rect x="564" y="146" width="24" height="7" rx="3.5" transform="rotate(-38 576 150)"/>
          </g>
          <text x="640" y="160" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">光ロスあり</text>

          <!-- Negative LC stays flat in-plane -->
          <rect x="384" y="196" width="294" height="82" rx="8" fill="#ecfdf5" stroke="#34d399" stroke-width="1.6"/>
          <text x="396" y="214" font-size="9.8" font-weight="800" fill="#065f46">最新 負型液晶 (Δε &lt; 0)：基板平行のまま水平回転！</text>
          <g fill="#0d9488">
            <rect x="420" y="234" width="28" height="8" rx="4"/>
            <rect x="490" y="234" width="28" height="8" rx="4"/>
            <rect x="560" y="234" width="28" height="8" rx="4"/>
          </g>
          <text x="530" y="264" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">応答 τ_d ≈ 9.5 ms / フリッカー −17.6→−47.0 改善</text>
          ${i(386,294,290,"透過率 +3.1–5.5% ＆ 低イオン高VHR長寿命",!0)}
        `,cards:[{label:"なぜ負型(Δε&lt;0)？",line1:"電極直上でも液晶分子が縦に立たず",line2:"完全水平回転して光の損失を最小化"},{label:"夏も冬も強い化学設計",line1:"透明点 T_NI 85〜95℃で炎天下黒変を防ぎ",line2:"低回転粘度 γ₁ 配合で常温9.5ms応答"},{label:"画質・省電力効果",line1:"同バックライトで画面が+5%明るく",line2:"低イオン精製で焼付き・フリッカー極減"}]});case"lcd_anti_newton_spacer":return l({badge:"D117",title:"アンチニュートンリング（ANR）微細シリカビーズ干渉縞防止コート",analogy:"目に見えない透明ビーズで極小の凹凸を作り「油膜のような虹色リング」を消す",accent:"#38bdf8",accentSoft:"#f0f9ff",body:`
          ${t(24,80,326,254,"❌ 平滑面密着（ニュートンリング虹色干渉）","#e11d48","#fff1f2")}
          <!-- Concentric rainbow interference rings -->
          <g transform="translate(186, 190)">
            <ellipse cx="0" cy="0" rx="92" ry="52" fill="none" stroke="#ef4444" stroke-width="4" opacity="0.7"/>
            <ellipse cx="0" cy="0" rx="74" ry="41" fill="none" stroke="#f59e0b" stroke-width="4" opacity="0.75"/>
            <ellipse cx="0" cy="0" rx="56" ry="31" fill="none" stroke="#22c55e" stroke-width="4" opacity="0.75"/>
            <ellipse cx="0" cy="0" rx="38" ry="21" fill="none" stroke="#3b82f6" stroke-width="4" opacity="0.75"/>
            <ellipse cx="0" cy="0" rx="20" ry="11" fill="none" stroke="#8b5cf6" stroke-width="4" opacity="0.8"/>
            <text x="0" y="72" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">2·n·t = m·λ の光干渉で虹色ムラ出現！</text>
          </g>
          ${i(44,294,286,"ガラスとフィルムが密着し画面に虹色同心円",!1)}

          ${t(366,80,330,254,"✅ ANR微細シリカビーズ分散コート断面","#0284c7","#ffffff")}
          <!-- Upper film + ANR resin layer with embedded silica micro-beads + lower glass -->
          <rect x="386" y="128" width="290" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="531" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#075985">上部光学フィルム／保護ガラス</text>
          <!-- UV Resin binder with dispersed 1-3um silica beads -->
          <rect x="386" y="156" width="290" height="32" fill="#f0f9ff" stroke="#38bdf8"/>
          <g fill="#ffffff" stroke="#0284c7" stroke-width="1.6">
            <circle cx="412" cy="184" r="7"/><circle cx="458" cy="182" r="6"/>
            <circle cx="508" cy="185" r="7.5"/><circle cx="560" cy="183" r="6.5"/>
            <circle cx="608" cy="184" r="7"/><circle cx="652" cy="182" r="6"/>
          </g>
          <rect x="386" y="194" width="290" height="28" rx="4" fill="url(#d117-glass)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="531" y="212" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">下部ITO基板／光学シート</text>
          ${n(508,185,396,254,1,"1–3 μm 球状シリカ微粒子","空間コヒーレンスを崩し干渉条件を破壊","#0284c7")}
          ${i(386,294,290,"ヘイズ &lt; 2% で鮮鋭度維持＋ニュートンリングゼロ",!0)}
        `,cards:[{label:"虹色リングの正体",line1:"平坦面同士が光の波長級の隙間で",line2:"接近すると反射光が干渉し虹色縞に"},{label:"微細ビーズの技",line1:"1–3 μmシリカ粒子が点接触スペーサとなり",line2:"可干渉な極薄空気層を物理的に解消"},{label:"ピント鮮鋭度も死守",line1:"曇り度（ヘイズ）を1–2%未満に制御し",line2:"MFピント拡大の微細ディテールを損なわない"}]});case"lcd_cog_tuffy_resin":return l({badge:"D118",title:"COGガラス張り出し部 UVシリコーン防湿封止（Tuffy耐腐食ビード）",analogy:"むき出しの極細配線を1滴の結露腐食から守る「超高純度防水シリコーン鎧」",accent:"#f59e0b",accentSoft:"#fffbeb",body:`
          ${t(24,80,412,254,"TFT単板ガラス3mm張り出し部（COG）断面解剖","#d97706","#ffffff")}
          <!-- TFT glass ledge -->
          <rect x="42" y="226" width="376" height="30" rx="4" fill="url(#d118-glass)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="230" y="245" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">TFTアレイ下ガラス基板（CFガラスより約3mm突出）</text>
          <!-- CF Glass on left -->
          <rect x="42" y="176" width="126" height="38" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <text x="105" y="199" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1e293b">CF上ガラス側</text>
          <!-- Exposed ITO fan-out trace line -->
          <rect x="168" y="218" width="234" height="8" fill="#eab308"/>
          <!-- Bare DDIC chip -->
          <rect x="232" y="184" width="94" height="32" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
          <text x="279" y="204" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">COG DDICダイ</text>
          <!-- FPC on right -->
          <rect x="352" y="206" width="66" height="12" rx="2" fill="url(#d118-kapton)" stroke="#b45309"/>
          <!-- Tuffy UV silicone dome beads covering BOTH gaps -->
          <path d="M 168 218 Q 200 162 232 192 L 232 218 Z" fill="#fde68a" fill-opacity="0.88" stroke="#d97706" stroke-width="2"/>
          <path d="M 326 192 Q 344 168 364 206 L 364 218 L 326 218 Z" fill="#fde68a" fill-opacity="0.88" stroke="#d97706" stroke-width="2"/>
          ${a(196,134,1.1)}
          ${a(344,144,1)}
          <text x="270" y="130" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">結露・湿気を完全ブロック！</text>
          ${n(200,198,56,134,1,"Tuffy UVシリコーン封止","Na⁺/Cl⁻ &lt; 10ppm 超高純度","#d97706")}
          ${i(42,294,376,"85℃/85%RHでも絶縁 &gt; 10¹² Ω → 電食縦線を根絶",!0)}

          ${t(452,80,244,254,"防湿封止がない場合の「電食」故障","#e11d48","#fff1f2")}
          <rect x="470" y="118" width="208" height="74" rx="8" fill="#ffffff" stroke="#fda4af"/>
          <line x1="490" y1="138" x2="658" y2="138" stroke="#eab308" stroke-width="4"/>
          <line x1="490" y1="172" x2="658" y2="172" stroke="#eab308" stroke-width="4"/>
          <text x="574" y="159" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e11d48">⚡ 10V電位差 × 結露水 ＝ 陽極酸化溶断!</text>
          <text x="574" y="216" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">わずか数時間で画面に</text>
          <text x="574" y="234" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">致命的な「縦スジ線」発生</text>
          <rect x="474" y="252" width="200" height="32" rx="6" fill="#ecfdf5" stroke="#10b981"/>
          <text x="574" y="272" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">弾性ゴム状で熱衝撃割れも吸収</text>
          ${i(466,294,216,"雨天・雪山ロケの生命線ビード",!0)}
        `,cards:[{label:"COG張り出しの弱点",line1:"ソース配線が十数μm間隔でむき出しになり",line2:"わずかな結露で電食断線しやすい"},{label:"Tuffy封止の条件",line1:"不純物イオン&lt;10ppmのUV硬化シリコーンで",line2:"隙間ゼロに覆い10¹²Ω超の絶縁を維持"},{label:"過酷ロケの信頼性",line1:"−20℃〜+70℃の寒暖差結露や雨天撮影でも",line2:"縦線欠陥ゼロの長期耐久を実現"}]});case"lcd_dummy_pixel_ring":return l({badge:"D119",title:"パネル外周ダミー画素ガードリング（非表示4〜8列・画質均一化帯）",analogy:"食パンの「耳」のように外周4〜8列をダミーにして端1pxまで中央と同画質化",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          ${t(24,80,396,254,"パネル角部拡大マップ：シール剤〜ダミー画素帯〜有効画素","#475569","#ffffff")}
          <!-- Outer ODF Seal -->
          <rect x="44" y="114" width="356" height="172" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
          <text x="222" y="130" text-anchor="middle" font-size="9.2" font-weight="800" fill="#334155">ODF周辺メインシール剤（端面不純物・セル厚段差領域）</text>
          <!-- Dummy pixel guard ring (BM hidden) -->
          <rect x="64" y="138" width="316" height="132" rx="5" fill="#1e293b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="222" y="154" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fde047">非表示ダミー画素ガードリング（全周 4〜8行/列・BM下隠蔽）</text>
          <!-- Active display area -->
          <rect x="94" y="164" width="256" height="88" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
          <text x="222" y="202" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">有効表示エリア（3.2型 210万ドット）</text>
          <text x="222" y="224" text-anchor="middle" font-size="9.6" font-weight="700" fill="#e0f2fe">端の1列目から中央まで電界・セル厚 100%均一！</text>
          ${i(44,294,356,"セルギャップ誤差 Δd &lt; ±0.03 μm（フレームMura撲滅）",!0)}

          ${t(436,80,260,254,"3つの境界乱れをダミー帯で全吸収","#0284c7","#f8fafc")}
          <rect x="454" y="116" width="224" height="48" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="466" y="136" font-size="10.2" font-weight="800" fill="#0f172a">① セル厚（ギャップ）遷移吸収</text>
          <text x="466" y="153" font-size="9.2" font-weight="600" fill="#475569">シール際の微小段差を有効画面外へ逃がす</text>

          <rect x="454" y="174" width="224" height="48" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="466" y="194" font-size="10.2" font-weight="800" fill="#0f172a">② 寄生容量・電界フリンジ対称化</text>
          <text x="466" y="211" font-size="9.2" font-weight="600" fill="#475569">1列目の画素が隣と全く同じ電気環境になる</text>

          <rect x="454" y="232" width="224" height="48" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="466" y="252" font-size="10.2" font-weight="800" fill="#0f172a">③ 微量シール溶出イオン捕獲</text>
          <text x="466" y="269" font-size="9.2" font-weight="600" fill="#475569">VCOM定電位ダミーがイオンを吸着保護</text>
          ${i(452,294,228,"画面四隅UI・ヒストグラムも色ムラゼロ",!0)}
        `,cards:[{label:"なぜダミー画素が必要？",line1:"画面端の1列目はすぐ外がシール剤で",line2:"液晶の厚みと電界が乱れやすいため"},{label:"ブラックマトリクス下",line1:"4〜8列のダミー画素を黒枠の下に隠し",line2:"境界の乱れをすべてダミー側で吸収"},{label:"撮影UIでのメリット",line1:"四隅の露出ゲージやヒストグラム際でも",line2:"額縁状の白浮き（フレームMura）が皆無"}]});case"lcd_laser_repair_ring":return l({badge:"D120",title:"工場歩留まり救済 レーザーリペア冗長バスリング＆ESD短絡バー",analogy:"断線した配線を「外周バイパス高速道路」へ顕微鏡レーザーで迂回接続して救済！",accent:"#ef4444",accentSoft:"#fef2f2",body:`
          ${t(24,80,412,254,"データ線断線を救う 532nmレーザー溶着バイパス迂回","#ef4444","#ffffff")}
          <!-- Active matrix box -->
          <rect x="68" y="136" width="324" height="122" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
          <!-- Redundant repair ring surrounding active area -->
          <rect x="46" y="116" width="368" height="162" rx="10" fill="none" stroke="#eab308" stroke-width="4"/>
          <text x="230" y="110" text-anchor="middle" font-size="9.6" font-weight="900" fill="#a16207">外周 レーザーリペア冗長バスリング（Mo/Al/Mo）</text>
          <!-- Normal data lines -->
          <g stroke="#64748b" stroke-width="1.4">
            <line x1="112" y1="136" x2="112" y2="258"/><line x1="156" y1="136" x2="156" y2="258"/>
            <line x1="286" y1="136" x2="286" y2="258"/><line x1="336" y1="136" x2="336" y2="258"/>
          </g>
          <!-- Broken data line at x=220 -->
          <line x1="220" y1="116" x2="220" y2="188" stroke="#ef4444" stroke-width="2.8"/>
          <line x1="220" y1="208" x2="220" y2="278" stroke="#ef4444" stroke-width="2.8"/>
          <text x="220" y="202" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">✕ 断線</text>
          <!-- Laser weld points at top and bottom crossings -->
          <circle cx="220" cy="116" r="7" fill="#22c55e" stroke="#ffffff" stroke-width="2"/>
          <circle cx="220" cy="278" r="7" fill="#22c55e" stroke="#ffffff" stroke-width="2"/>
          <!-- Detour arrows around right loop -->
          <path d="M 228 116 L 414 116 L 414 278 L 228 278" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6 3" marker-end="url(#d120-arrGreen)"/>
          <text x="342" y="272" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">下端から迂回給電で完全復旧!</text>
          ${i(44,294,372,"532nmレーザー溶着でライン欠陥の 90–95%以上を良品救済",!0)}

          ${t(452,80,244,254,"355nm暗点修復＆ESD短絡バー","#7c3aed","#f8fafc")}
          <rect x="468" y="116" width="212" height="72" rx="8" fill="#ffffff" stroke="#ddd6fe"/>
          <text x="480" y="136" font-size="10.2" font-weight="800" fill="#5b21b6">① 355nm UVレーザー切断</text>
          <text x="480" y="154" font-size="9.2" font-weight="600" fill="#334155">常時点灯する「輝点」TFTを切断し</text>
          <text x="480" y="170" font-size="9.2" font-weight="600" fill="#334155">目立たない暗点へ精密修復</text>

          <rect x="468" y="198" width="212" height="76" rx="8" fill="#ffffff" stroke="#bae6fd"/>
          <text x="480" y="218" font-size="10.2" font-weight="800" fill="#0369a1">② 製造中 ESD短絡バー</text>
          <text x="480" y="236" font-size="9.2" font-weight="600" fill="#334155">数kVの工場静電気から全配線を</text>
          <text x="480" y="252" font-size="9.2" font-weight="600" fill="#334155">等電位保護→分断時に切り離し</text>
          ${i(466,294,216,"αフラッグシップ「無輝点」品質の要",!0)}
        `,cards:[{label:"外周バイパスリング",line1:"2,880本中1本が断線しても外周リングへ",line2:"532nmレーザー溶着して反対側から給電"},{label:"輝点ゼロへの執念",line1:"355nm UVレーザーで不良TFTを精密切断",line2:"画面に目立つ常時点灯ドットを撲滅"},{label:"ESD短絡バー",line1:"工程中の静電気からゲート絶縁膜を守り",line2:"ガラス分断工程で綺麗に切り離す"}]});case"lcd_side_led_anatomy":return l({badge:"D121",title:"0.4 mm超薄サイドビュー白色LED内部解剖（InGaNダイ/金線/EMC/Cuリード）",analogy:"名刺2枚分の薄さの中に「青い宝石チップ＋純金線＋白い反射お椀」を封入",accent:"#f59e0b",accentSoft:"#fffbeb",body:`
          ${t(24,80,444,254,"3806型（3.8 × 0.6 × 0.4 mm）サイドビューLED 内部断面拡大","#d97706","#ffffff")}
          <!-- Silver-plated Cu leadframe left/right -->
          <rect x="42" y="218" width="90" height="26" rx="3" fill="url(#d121-steel)" stroke="#64748b" stroke-width="1.6"/>
          <text x="87" y="235" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">Anode Cuリード</text>
          <rect x="358" y="218" width="90" height="26" rx="3" fill="url(#d121-steel)" stroke="#64748b" stroke-width="1.6"/>
          <text x="403" y="235" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">Cathode Cuリード</text>

          <!-- White EMC reflector cup (high reflectivity >95%) -->
          <path d="M 102 248 L 102 146 L 146 146 L 166 214 L 324 214 L 344 146 L 388 146 L 388 248 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
          <!-- Phosphor silicone cavity fill -->
          <polygon points="148,154 342,154 324,214 166,214" fill="#fde047" fill-opacity="0.72" stroke="#eab308" stroke-width="1.6"/>
          <!-- Red KSF + green β-SiAlON phosphor speckles -->
          <g>
            <circle cx="182" cy="176" r="3.2" fill="#e11d48"/><circle cx="218" cy="168" r="3.0" fill="#16a34a"/>
            <circle cx="246" cy="182" r="3.4" fill="#e11d48"/><circle cx="276" cy="170" r="3.2" fill="#16a34a"/>
            <circle cx="308" cy="178" r="3.2" fill="#e11d48"/><circle cx="198" cy="194" r="3.0" fill="#16a34a"/>
          </g>
          <!-- Dual Blue 450nm InGaN Chips -->
          <rect x="192" y="196" width="36" height="18" rx="2" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/>
          <rect x="262" y="196" width="36" height="18" rx="2" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/>
          <!-- Gold 20um wirebond loops -->
          <path d="M 148 220 Q 168 168 202 196" fill="none" stroke="#eab308" stroke-width="2.2"/>
          <path d="M 224 196 Q 245 170 266 196" fill="none" stroke="#eab308" stroke-width="2.2"/>
          <path d="M 294 196 Q 320 168 342 220" fill="none" stroke="#eab308" stroke-width="2.2"/>

          <!-- Outgoing white light arrows toward LGP edge -->
          <line x1="210" y1="150" x2="188" y2="112" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d121-arrBlue)"/>
          <line x1="245" y1="150" x2="245" y2="110" stroke="#0284c7" stroke-width="2.8" marker-end="url(#d121-arrBlue)"/>
          <line x1="280" y1="150" x2="302" y2="112" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d121-arrBlue)"/>

          ${n(210,205,58,128,1,"450nm InGaN青ダイ","2チップ直列高輝度","#2563eb")}
          ${n(346,178,356,126,2,"白色EMC反射カップ","反射率&gt;95%・耐黄変","#475569")}
          ${i(44,294,404,"20μm純金線 ＋ β-SiAlON(緑) / KSF(赤) でDCI-P3純白発光",!0)}

          ${t(484,80,212,254,"RGB 3波長スペクトル","#0284c7","#f8fafc")}
          <line x1="502" y1="232" x2="678" y2="232" stroke="#475569" stroke-width="1.4"/>
          <!-- Narrow Blue 450nm, Green 535nm, Narrow Red KSF 630nm -->
          <path d="M 508 232 Q 524 232 532 132 Q 540 232 554 232" fill="#3b82f6" fill-opacity="0.35" stroke="#2563eb" stroke-width="2.4"/>
          <path d="M 556 232 Q 576 232 588 158 Q 604 232 622 232" fill="#22c55e" fill-opacity="0.35" stroke="#16a34a" stroke-width="2.4"/>
          <path d="M 626 232 Q 638 232 646 124 Q 654 232 668 232" fill="#ef4444" fill-opacity="0.38" stroke="#e11d48" stroke-width="2.4"/>
          <text x="532" y="248" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1d4ed8">450nm</text>
          <text x="588" y="248" text-anchor="middle" font-size="8.8" font-weight="800" fill="#15803d">535nm</text>
          <text x="646" y="248" text-anchor="middle" font-size="8.8" font-weight="800" fill="#be123c">630nm</text>
          <text x="590" y="272" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">鋭い赤KSFピークで色純度UP</text>
          ${i(498,294,184,"厚み0.4mm・指向角120°",!0)}
        `,cards:[{label:"0.4mm極薄構造",line1:"白色EMC高反射お椀の中に450nm青ダイと",line2:"20μm純金ワイヤを収めた精密パッケージ"},{label:"耐黄変＆高放熱",line1:"銀メッキ銅リードが熱の90%をMCPCBへ逃がし",line2:"EMC樹脂で炎天下の色温度ズレを抑制"},{label:"広色域スペクトル",line1:"β-SiAlON緑＋KSF狭帯域赤(630nm)蛍光体で",line2:"DCI-P3広色域の鮮やかな赤・緑を再現"}]});case"lcd_lgp_dot_gradient":return l({badge:"D122",title:"導光板底面 レーザー微細ドット密度勾配パターン（疎 → 密 均光設計）",analogy:"LEDの近くは小ドット疎ら、遠くの上端はデカドット密に彫って全面同じ明るさに！",accent:"#0284c7",accentSoft:"#f0f9ff",body:`
          ${t(24,80,424,254,"PMMA導光板（n=1.49）側面断面：全反射伝播と疎→密ドット抽出","#0284c7","#ffffff")}
          <!-- Side-view LED on left -->
          <rect x="40" y="168" width="24" height="44" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="52" y="194" text-anchor="middle" font-size="9" font-weight="900" fill="#713f12">LED</text>
          <!-- PMMA LGP slab -->
          <rect x="68" y="166" width="360" height="48" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Total internal reflection zig-zag ray inside LGP -->
          <polyline points="68,188 122,168 176,210 238,168 298,210 362,168 410,210" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 2"/>
          <!-- Bottom laser micro-dots growing from sparse/tiny on left to dense/large on right -->
          <g fill="#0369a1">
            <circle cx="96" cy="214" r="2.2"/><circle cx="136" cy="214" r="2.8"/>
            <circle cx="176" cy="214" r="3.4"/><circle cx="210" cy="214" r="3.8"/>
            <circle cx="242" cy="214" r="4.2"/><circle cx="272" cy="214" r="4.6"/>
            <circle cx="298" cy="214" r="5.0"/><circle cx="322" cy="214" r="5.3"/>
            <circle cx="344" cy="214" r="5.6"/><circle cx="366" cy="214" r="5.8"/>
            <circle cx="388" cy="214" r="6.0"/><circle cx="410" cy="214" r="6.2"/>
          </g>
          <!-- Uniform upward extracted light arrows! -->
          ${[108,162,216,270,324,378].map(e=>`<line x1="${e}" y1="164" x2="${e}" y2="122" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d122-arrBlue)"/>`).join("")}
          <text x="248" y="114" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0369a1">正面出射輝度が端から端まで均一！（9点均一性 88–92%）</text>
          <text x="112" y="238" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">入光側：疎（5–10%）</text>
          <text x="372" y="238" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">遠端側：密（50–70%）</text>
          <line x1="160" y1="234" x2="318" y2="234" stroke="#0284c7" stroke-width="1.8" marker-end="url(#d122-arrBlue)"/>
          ${i(44,294,384,"全反射臨界角 θ_c = 42.1° を微細ドット密度勾配で精密制御",!0)}

          ${t(464,80,232,254,"輝度分布：均等化カーブ","#059669","#f8fafc")}
          <line x1="484" y1="224" x2="678" y2="224" stroke="#475569" stroke-width="1.4"/>
          <line x1="484" y1="124" x2="484" y2="224" stroke="#475569" stroke-width="1.4"/>
          <!-- Uniform dot decay curve vs density curve -->
          <path d="M 488 134 Q 560 176 672 212" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="536" y="198" font-size="8.8" font-weight="800" fill="#be123c">内部光束（減衰）</text>
          <path d="M 488 214 Q 586 196 672 134" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <text x="614" y="190" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">ドット密度（増加）</text>
          <line x1="488" y1="146" x2="672" y2="146" stroke="#059669" stroke-width="3.2"/>
          <text x="582" y="138" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">積 ＝ 画面輝度フラット！</text>
          <text x="580" y="248" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">ドット径 20〜120 μm レーザー加工</text>
          ${i(478,294,204,"画面上下の露出誤認を防止",!0)}
        `,cards:[{label:"なぜ疎→密にする？",line1:"LEDから離れるほど導光板内の光が減衰",line2:"遠端ほどドットを密にして出力を均一化"},{label:"全反射(TIR)の破断",line1:"通常は内部で反射し続ける光をドット面で",line2:"臨界角42.1°未満に曲げて正面へ抽出"},{label:"カメラ画質の要",line1:"3.2型全面で88〜92%の輝度均一性",line2:"空と地面の露出判断が画面位置で狂わない"}]});case"lcd_lgp_matte_esd":return l({badge:"D123",title:"導光板上面ブラスト微細マット処理＆BLU帯電防止（ESD）防塵コート",analogy:"シート同士の「水濡れ張り付き」と「静電気ホコリ黒点」をWブロック！",accent:"#64748b",accentSoft:"#f8fafc",body:`
          ${t(24,80,326,254,"① 微細マット凹凸でウェットアウト（張り付き）防止","#0284c7","#ffffff")}
          <rect x="44" y="126" width="286" height="32" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
          <text x="187" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">下拡散シート（D39：PET樹脂）</text>
          <!-- Micro-textured matte peaks on top of LGP -->
          <path d="M 44 176 L 62 162 L 80 176 L 98 162 L 116 176 L 134 162 L 152 176 L 170 162 L 188 176 L 206 162 L 224 176 L 242 162 L 260 176 L 278 162 L 296 176 L 314 162 L 330 176 L 330 220 L 44 220 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <text x="187" y="204" text-anchor="middle" font-size="10" font-weight="800" fill="#075985">導光板上面 パウダーブラスト微細マット層</text>
          ${n(134,162,58,256,1,"点接触エアギャップ維持","衝撃や高温でも密着シミ（濡れムラ）ゼロ","#0284c7")}
          ${i(44,294,286,"透過損失 &lt; 0.5% でシート張り付きを根絶",!0)}

          ${t(366,80,330,254,"② BLU帯電防止（ESD）コートでミクロゴミ遮断","#059669","#f8fafc")}
          <!-- Electrostatic charge draining to GND -->
          <rect x="386" y="156" width="240" height="38" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="506" y="179" text-anchor="middle" font-size="10.2" font-weight="800" fill="#065f46">ESD帯電防止コート（10⁹–10¹⁰ Ω/□）</text>
          <!-- Static charges flowing safely to chassis GND -->
          <text x="412" y="144" font-size="11" font-weight="900" fill="#f59e0b">⚡ + + +</text>
          <line x1="628" y1="175" x2="664" y2="175" stroke="#059669" stroke-width="2.6" marker-end="url(#d123-arrGreen)"/>
          <g transform="translate(674, 175)">
            <line x1="0" y1="-12" x2="0" y2="6" stroke="#0f172a" stroke-width="2.2"/>
            <line x1="-10" y1="6" x2="10" y2="6" stroke="#0f172a" stroke-width="2.2"/>
            <line x1="-6" y1="11" x2="6" y2="11" stroke="#0f172a" stroke-width="2"/>
            <line x1="-2" y1="16" x2="2" y2="16" stroke="#0f172a" stroke-width="1.8"/>
          </g>
          <!-- Dust particle repelled -->
          <circle cx="492" cy="122" r="5" fill="#64748b"/>
          <path d="M 492 128 Q 510 144 536 118" fill="none" stroke="#e11d48" stroke-width="1.8" marker-end="url(#d123-arrRed)"/>
          <text x="572" y="124" font-size="9.5" font-weight="800" fill="#be123c">10μm繊維ゴミ吸着防止！</text>
          <text x="530" y="226" text-anchor="middle" font-size="9.8" font-weight="800" fill="#047857">静電気減衰時間 τ &lt; 0.1 秒</text>
          <text x="530" y="246" text-anchor="middle" font-size="9.4" font-weight="600" fill="#475569">クリーンルーム組立時の黒点異物不良を激減</text>
          ${i(386,294,290,"画面内の永久ホコリ黒点＆静電張り付きを防止",!0)}
        `,cards:[{label:"ウェットアウト防止",line1:"鏡面シート同士が密着する水たまりムラを",line2:"LGP上面の微細マット点接触で完全防止"},{label:"帯電防止コート",line1:"10⁹〜10¹⁰Ω/□の極薄導電コートで",line2:"摩擦帯電を0.1秒未満でフレームGNDへ逃がす"},{label:"クリーンな白画面",line1:"バックライト内に10μmゴミが吸い付かず",line2:"真っ白な雪原・青空撮影でも黒点ゼロ"}]});case"lcd_lcm_shading_tape":return l({badge:"D124",title:"液晶セル〜BLU間 黒色全周遮光両面テープ（白裏反射＋黒表遮光）",analogy:"表は真っ黒で光漏れを止め、裏は真っ白で光を中に跳ね返す「二面遮光シール」",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          ${t(24,80,424,254,"液晶セル端面〜BLUモールド枠 境界断面構造","#1e293b","#ffffff")}
          <!-- IPS Cell on top -->
          <rect x="64" y="114" width="346" height="36" rx="4" fill="url(#d124-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="237" y="136" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0c4a6e">IPS液晶セル（背面偏光板外周）</text>

          <!-- Dual-face Shading Tape (Black top OD>=4 + White bottom R>=85%) -->
          <rect x="48" y="154" width="134" height="18" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
          <text x="115" y="166.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#f8fafc">黒色遮光層 (OD≥4.0)</text>
          <rect x="48" y="172" width="134" height="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
          <text x="115" y="182" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">白色高反射裏層 (R≥85%)</text>

          <!-- BLU White Mold Frame & LGP -->
          <rect x="48" y="190" width="66" height="68" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
          <text x="81" y="226" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">BLU枠</text>
          <rect x="118" y="206" width="292" height="44" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <text x="264" y="232" text-anchor="middle" font-size="10" font-weight="800" fill="#075985">導光板（LGP）＋ プリズムシート群</text>

          <!-- Stray light blocked by black top & bounced back by white bottom -->
          <path d="M 152 204 L 146 188 L 198 204" fill="none" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#d124-arrAmber)"/>
          <text x="282" y="182" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">端の迷光を白裏面が内側へリサイクル反射！</text>
          <!-- Blocked light leak arrow -->
          <line x1="94" y1="152" x2="94" y2="112" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="94" y="106" text-anchor="middle" font-size="9.2" font-weight="900" fill="#e11d48">✕ ベゼル光漏れ 0.01%未満</text>
          ${i(44,294,384,"総厚わずか 0.10 mm で遮光・光リサイクル・防塵の1石3鳥",!0)}

          ${t(464,80,232,254,"テープ有無の夜景画面比較","#0284c7","#f8fafc")}
          <rect x="482" y="114" width="196" height="66" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
          <text x="580" y="144" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">❌ 浮き・欠けあり</text>
          <text x="580" y="162" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fef08a">フチから白い光漏れ発生</text>

          <rect x="482" y="196" width="196" height="66" rx="6" fill="#020617" stroke="#334155" stroke-width="2.4"/>
          <text x="580" y="226" text-anchor="middle" font-size="9.8" font-weight="800" fill="#34d399">✅ 全周遮光テープ完全密閉</text>
          <text x="580" y="244" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a7f3d0">夜景・星空撮影も四辺漆黒</text>
          ${i(478,294,204,"BLU内部へのホコリ侵入も封印",!0)}
        `,cards:[{label:"黒白2層PET構造",line1:"表：OD≥4.0の黒色遮光層（漏れ&lt;0.01%）",line2:"裏：反射率≥85%の白色リサイクル層"},{label:"エッジ光漏れ対策",line1:"LED至近の下辺や四隅の隙間を全周封印し",line2:"夜景ライブビュー時のフチ白光りを撲滅"},{label:"防塵・固定の兼務",line1:"IPSセルとBLU枠を弾性固定しつつ",line2:"プリズムシートへの微細ホコリ侵入を遮断"}]});case"lcd_lcm_qr_fiducial":return l({badge:"D125",title:"LCM背面 工場トレーサビリティQR銘板＆AOI光学基準マーク",analogy:"パネル1枚ずつの「マイナンバー（色・ロット紐付け）」＋「ロボットの目の的」",accent:"#475569",accentSoft:"#f8fafc",body:`
          ${t(24,80,396,254,"LCMステンレス背面シャーシ：QR銘板＆4隅フィデューシャル","#475569","#ffffff")}
          <!-- Stainless back chassis outline -->
          <rect x="52" y="116" width="340" height="162" rx="10" fill="url(#d125-steel)" stroke="#475569" stroke-width="2"/>
          <!-- 4 Corner gold AOI optical fiducial bullseyes -->
          ${[[74,138],[370,138],[74,256],[370,256]].map(([e,f])=>`
              <circle cx="${e}" cy="${f}" r="9" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
              <circle cx="${e}" cy="${f}" r="4" fill="#d97706"/>
              <line x1="${e-12}" y1="${f}" x2="${e+12}" y2="${f}" stroke="#dc2626" stroke-width="1"/>
              <line x1="${e}" y1="${f-12}" x2="${e}" y2="${f+12}" stroke="#dc2626" stroke-width="1"/>
            `).join("")}
          <!-- Factory DataMatrix QR Label in center -->
          <rect x="136" y="144" width="172" height="104" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Mini QR Matrix -->
          <rect x="148" y="156" width="52" height="52" fill="#0f172a"/>
          <rect x="154" y="162" width="12" height="12" fill="#ffffff"/><rect x="172" y="168" width="10" height="10" fill="#ffffff"/>
          <rect x="164" y="182" width="14" height="14" fill="#ffffff"/><rect x="184" y="158" width="10" height="16" fill="#ffffff"/>
          <text x="210" y="170" font-size="9.4" font-weight="900" fill="#0f172a">SONY LCM-32H</text>
          <text x="210" y="186" font-size="8.6" font-weight="700" fill="#334155">LOT: G6-2548B</text>
          <text x="210" y="201" font-size="8.6" font-weight="700" fill="#334155">VCOM: 0x4A</text>
          <text x="222" y="232" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284c7">SN: 8A4F-9021-D65CAL</text>
          ${i(44,294,356,"4点光学基準マークでロボットOCA貼合精度 ±10 μm",!0)}

          ${t(436,80,260,254,"工場トレーサビリティ連携フロー","#0284c7","#f8fafc")}
          <rect x="454" y="116" width="224" height="44" rx="7" fill="#ffffff" stroke="#0284c7"/>
          <text x="566" y="135" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369a1">1. マザーガラス座標＆ロット記録</text>
          <text x="566" y="151" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">第6世代大判ガラスの切出し位置まで追跡</text>

          <line x1="566" y1="162" x2="566" y2="178" stroke="#0284c7" stroke-width="2" marker-end="url(#d125-arrBlue)"/>
          <rect x="454" y="180" width="224" height="44" rx="7" fill="#ffffff" stroke="#059669"/>
          <text x="566" y="199" text-anchor="middle" font-size="9.8" font-weight="800" fill="#047857">2. 光学検査データ（D65/γ/VCOM）紐付</text>
          <text x="566" y="215" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">個体別色補正値をメイン基板へ自動転送</text>

          <line x1="566" y1="226" x2="566" y2="242" stroke="#059669" stroke-width="2" marker-end="url(#d125-arrGreen)"/>
          <rect x="454" y="244" width="224" height="40" rx="7" fill="#ecfdf5" stroke="#10b981"/>
          <text x="566" y="268" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">3. サービス修理時も色精度を完全継承</text>
          ${i(452,294,228,"全数デジタルID管理・高品質保証",!0)}
        `,cards:[{label:"2DシリアルQR",line1:"マザーガラス切出し座標・ロット・検査値を",line2:"1枚単位で紐付ける工場データベース鍵"},{label:"4隅フィデューシャル",line1:"AOIカメラと貼合ロボットが認識する",line2:"±10μm精度の金色光学アライメント的"},{label:"個体差ゼロの秘密",line1:"QRと色実測テーブルを自動照合し",line2:"どの個体でも均一なソニー発色を実現"}]});case"lcd_a1m2_hinge_rev2":return l({badge:"D126",title:"Sony α1 II 強化4軸ヒンジコア（A-5069-244-A）＆α9 III改訂モールドB",analogy:"第1世代4軸をプロ連写機向けに鍛え上げた「第2世代・高剛性無音ナックル」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          ${t(24,80,412,254,"α1 II (ILCE-1M2) / α9 III (ILCE-9M3) 純正4軸ヒンジコア解剖","#334155","#ffffff")}
          <!-- Magnesium forged hinge body -->
          <rect x="64" y="122" width="164" height="148" rx="10" fill="url(#d126-mg)" stroke="#0f172a" stroke-width="2"/>
          <text x="146" y="198" text-anchor="middle" font-size="11" font-weight="900" fill="#f8fafc">A-5069-244-A</text>
          <text x="146" y="216" text-anchor="middle" font-size="9.2" font-weight="700" fill="#cbd5e1">α1 II 強化4軸コア</text>
          <!-- Twin reinforced stainless bosses -->
          <circle cx="226" cy="154" r="24" fill="url(#d126-steel)" stroke="#334155" stroke-width="2"/>
          <circle cx="226" cy="154" r="10" fill="#0f172a"/>
          <circle cx="226" cy="238" r="24" fill="url(#d126-steel)" stroke="#334155" stroke-width="2"/>
          <circle cx="226" cy="238" r="10" fill="#0f172a"/>
          <!-- Rev.2 Mold B low-friction GF liner -->
          <rect x="274" y="128" width="136" height="136" rx="8" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
          <text x="342" y="168" text-anchor="middle" font-size="10.2" font-weight="900" fill="#075985">5-036-109-02</text>
          <text x="342" y="188" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">MA HINGE BACK</text>
          <text x="342" y="204" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">MOLD B (Rev.2)</text>
          <text x="342" y="232" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e3a8a">POM-GF 低騒音ライナー</text>
          <line x1="252" y1="196" x2="272" y2="196" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d126-arrBlue)"/>
          ${i(44,294,372,"50,000回開閉後も初期トルク85%超維持＆無音動作",!0)}

          ${t(452,80,244,254,"第1世代(α7R V) → 第2世代進化点","#059669","#f8fafc")}
          <rect x="468" y="116" width="212" height="52" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="480" y="136" font-size="9.8" font-weight="800" fill="#0f172a">① ツイン軸受け圧入剛性UP</text>
          <text x="480" y="154" font-size="8.8" font-weight="600" fill="#475569">片手タッチ操作時のたわみ・反動を低減</text>

          <rect x="468" y="176" width="212" height="52" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="480" y="196" font-size="9.8" font-weight="800" fill="#0f172a">② 改訂モールドB (5-036-109-02)</text>
          <text x="480" y="214" font-size="8.8" font-weight="600" fill="#475569">金属擦れノイズを抑え動画マイク収録対応</text>

          <rect x="468" y="236" width="212" height="46" rx="7" fill="#ecfdf5" stroke="#10b981"/>
          <text x="574" y="256" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">保持トルク ≥ 自重モーメント 1.6倍</text>
          <text x="574" y="272" text-anchor="middle" font-size="8.8" font-weight="700" fill="#047857">超望遠振り回しでも角度ズレゼロ</text>
          ${i(466,294,216,"実在Sony純正フラッグシップ品番",!0)}
        `,cards:[{label:"実在OEM品番",line1:"α1 II純正 A-5069-244-A ヒンジAssyと",line2:"α9 III改訂 5-036-109-02 モールドB"},{label:"剛性＆静音強化",line1:"ステンレス軸受けボス圧入剛性を高め",line2:"POM-GFライナーで展開時の擦れ音を除去"},{label:"プロ過酷現場対応",line1:"5万回開閉耐久＆片手タッチでもグラつかず",line2:"スポーツ・報道連写の激しい動きに耐える"}]});case"lcd_rs1029_rear_board":return l({badge:"D127",title:"Sony α9 III / α1 II 背面キャビネット中継基板＆マウント（RS-1029）",analogy:"メイン基板・背面ボタン・4軸液晶ケーブルを整然と繋ぐ「背面駅の乗り換えハブ」",accent:"#10b981",accentSoft:"#ecfdf5",body:`
          ${t(24,80,672,254,"ボディ内部 信号＆整備経路：メイン基板 ⇄ RS-1029中継基板 ⇄ 4軸モニター","#059669","#ffffff")}
          <!-- Mainboard block -->
          <rect x="44" y="138" width="144" height="114" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
          <text x="116" y="182" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">本体メイン基板</text>
          <text x="116" y="202" text-anchor="middle" font-size="9.4" font-weight="700" fill="#a7f3d0">BIONZ XR / 電源</text>
          <text x="116" y="220" text-anchor="middle" font-size="9" font-weight="600" fill="#6ee7b7">MIPI + 電源出力</text>

          <line x1="190" y1="194" x2="246" y2="194" stroke="#059669" stroke-width="3" marker-end="url(#d127-arrGreen)"/>
          <text x="218" y="184" text-anchor="middle" font-size="8.8" font-weight="800" fill="#047857">FPC幹線</text>

          <!-- RS-1029 Relay PCB + Stainless Mount -->
          <rect x="252" y="118" width="214" height="156" rx="10" fill="url(#d127-pcb)" stroke="#047857" stroke-width="2.2"/>
          <rect x="264" y="128" width="190" height="22" rx="4" fill="url(#d127-steel)" stroke="#475569"/>
          <text x="359" y="143" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">RS-1029 専用ステンレス剛性マウント</text>
          <text x="359" y="176" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">RS-1029 / RS-1026</text>
          <text x="359" y="194" text-anchor="middle" font-size="9.4" font-weight="700" fill="#d1fae5">背面キャビネット中継リジッドフレキ</text>
          <!-- Dual 0.35mm B2B connectors -->
          <rect x="272" y="212" width="80" height="26" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
          <text x="312" y="229" text-anchor="middle" font-size="8.8" font-weight="800" fill="#78350f">0.35mm B2B</text>
          <rect x="366" y="212" width="80" height="26" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
          <text x="406" y="229" text-anchor="middle" font-size="8.8" font-weight="800" fill="#78350f">背面SW/操作系</text>
          <text x="359" y="262" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fef08a">差動100Ω±8% / 損失 &lt; 0.4 dB</text>

          <line x1="468" y1="194" x2="526" y2="194" stroke="#d97706" stroke-width="3" marker-end="url(#d127-arrAmber)"/>
          <text x="497" y="184" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b45309">40芯同軸</text>

          <!-- 4-Axis LCD Monitor -->
          <rect x="532" y="138" width="144" height="114" rx="10" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
          <text x="604" y="182" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">4軸LCDモニター</text>
          <text x="604" y="202" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7dd3fc">PD-1072 / タッチ</text>
          <text x="604" y="220" text-anchor="middle" font-size="9" font-weight="600" fill="#bae6fd">独立脱着・迅速修理</text>

          ${i(116,294,488,"背面カバー分解時にモニター系を安全分離 → 細線同軸破損を防止＆高速整備",!0)}
        `,cards:[{label:"実在Sony純正基板",line1:"α9 III / α1 IIのリアキャビネット内側",line2:"RS-1029フレキ＆専用マウント（α7RV:1026）"},{label:"信号品質と分離",line1:"0.35mm狭ピッチB2Bで100Ω差動を維持し",line2:"背面操作ボタン群と映像線をノイズ分離"},{label:"プロのサービス整備性",line1:"メイン基板を触らずリアパネル側だけで",line2:"LCDヒンジ／モニター交換が安全に完了"}]});case"lcd_torsion_assist_spring":return l({badge:"D128",title:"4軸チルト自重キャンセル・カムフォロワ補助トーションスプリング",analogy:"モニターの重さをバネの押し上げ力で相殺し「上下同じ軽さ」で動く魔法バネ",accent:"#64748b",accentSoft:"#f8fafc",body:`
          ${t(24,80,346,254,"重力モーメント vs 補助バネ復元トルクのつり合い","#475569","#ffffff")}
          <!-- Pivot & tilted monitor beam -->
          <circle cx="118" cy="210" r="24" fill="url(#d128-steel)" stroke="#334155" stroke-width="2.2"/>
          <circle cx="118" cy="210" r="14" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
          <!-- Monitor arm tilted -->
          <line x1="118" y1="210" x2="294" y2="146" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
          <circle cx="230" cy="170" r="7" fill="#ef4444"/>
          <text x="230" y="154" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">重心 CG (~120g)</text>
          <!-- Downward gravity arrow -->
          <line x1="230" y1="178" x2="230" y2="234" stroke="#e11d48" stroke-width="2.8" marker-end="url(#d128-arrRed)"/>
          <text x="276" y="226" font-size="9.6" font-weight="800" fill="#be123c">重力 m·g·L·cosθ</text>
          <!-- Upward spring assist curved arrow -->
          <path d="M 148 228 A 42 42 0 0 0 166 172" fill="none" stroke="#059669" stroke-width="3.2" marker-end="url(#d128-arrGreen)"/>
          <text x="118" y="256" text-anchor="middle" font-size="9.6" font-weight="900" fill="#047857">トーションバネ上向補助 τ_spring</text>
          ${i(44,294,306,"正味トルク τ_net ≈ 0 → 指1本で無重力チルト！",!0)}

          ${t(386,80,310,254,"ツインSUS304-WPBバネ＆0°格納引き込み","#0284c7","#f8fafc")}
          <!-- Spring coil schematic -->
          <rect x="410" y="148" width="262" height="14" rx="7" fill="url(#d128-steel)" stroke="#475569"/>
          ${[444,456,468,480,492,580,592,604,616,628].map(e=>`<rect x="${e}" y="132" width="7" height="46" rx="3.5" fill="#94a3b8" stroke="#334155" stroke-width="1.3"/>`).join("")}
          <text x="541" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">左右対称ツインねじりコイル（偏荷重ゼロ）</text>
          <rect x="406" y="198" width="270" height="76" rx="8" fill="#ffffff" stroke="#bae6fd"/>
          <text x="420" y="218" font-size="10" font-weight="800" fill="#0f172a">① 上向き／下向きの操作荷重を対称均一化</text>
          <text x="420" y="238" font-size="10" font-weight="800" fill="#0f172a">② 0°格納直前のカム谷で「カチッ」と引き込み</text>
          <text x="420" y="258" font-size="9.2" font-weight="700" fill="#475569">SUS304-WPBばね鋼：10万回開閉高疲労限度</text>
          ${i(406,294,270,"軽やかな操作感とピタッと止まる保持力を両立",!0)}
        `,cards:[{label:"重力キャンセル",line1:"120gのモニターが下に垂れる力を",line2:"ねじりバネの復元トルクで正確に相殺"},{label:"ツイン対称設計",line1:"ヒンジ軸の左右両端に同軸バネを配置し",line2:"片側だけのこじれや偏摩耗を防止"},{label:"高級カメラの触感",line1:"上にも下にも同じ軽さでスッと動き",line2:"閉じる直前は吸い込まれるように格納"}]});case"lcd_torque_preload_shims":return l({badge:"D129",title:"ヒンジ軸方向プリロード微調整シムワッシャー群（0.05–0.10 mm）",analogy:"高級腕時計のように「髪の毛1本刻み」でヒンジの開閉トルクを調律するリング",accent:"#d97706",accentSoft:"#fffbeb",body:`
          ${t(24,80,424,254,"選択嵌合スタック断面：皿ばね予圧を 0.05 mm 刻みで精密調律","#d97706","#ffffff")}
          <!-- Central shaft -->
          <rect x="44" y="176" width="384" height="32" rx="4" fill="url(#d129-steel)" stroke="#475569" stroke-width="1.6"/>
          <!-- Hinge knuckle left -->
          <rect x="74" y="136" width="54" height="112" rx="6" fill="url(#d129-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <text x="101" y="196" text-anchor="middle" font-size="9" font-weight="800" fill="#f8fafc">ボス</text>
          <!-- Stacked calibration shims (SUS301 + Phosphor Bronze alternating) -->
          <rect x="134" y="144" width="12" height="96" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
          <rect x="150" y="144" width="16" height="96" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <rect x="170" y="144" width="20" height="96" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
          <rect x="194" y="144" width="14" height="96" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>
          <!-- Disc spring (Belleville) -->
          <polygon points="222,144 246,158 246,226 222,240 232,226 232,158" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="268,144 248,158 248,226 268,240 258,226 258,158" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Lock nut on right -->
          <rect x="280" y="144" width="44" height="96" rx="5" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
          <text x="302" y="196" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">締結</text>
          <!-- Compression arrows -->
          <line x1="364" y1="192" x2="328" y2="192" stroke="#dc2626" stroke-width="2.6" marker-end="url(#d129-arrRed)"/>
          <text x="378" y="176" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">予圧 F_N</text>
          ${n(158,144,152,114,1,"0.05 / 0.08 / 0.10 mm 調律シム","SUS301＋リン青銅 異種金属交互","#b45309")}
          ${i(44,294,384,"軸クリアランス公差を吸収し全数トルク ±10%以内へ調律",!0)}

          ${t(464,80,232,254,"シム調律による個体差収束","#059669","#f8fafc")}
          <!-- Bell curve narrow vs wide -->
          <line x1="480" y1="226" x2="680" y2="226" stroke="#475569" stroke-width="1.4"/>
          <path d="M 484 226 Q 530 220 580 184 Q 630 220 676 226" fill="#fecdd3" fill-opacity="0.55" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 2"/>
          <path d="M 538 226 Q 564 220 580 128 Q 596 220 622 226" fill="#bbf7d0" fill-opacity="0.7" stroke="#059669" stroke-width="2.8"/>
          <text x="580" y="120" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">シム調律後（±10%）</text>
          <text x="524" y="182" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">調律前(±35%)</text>
          <text x="580" y="246" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">目標トルク 0.18 N·m 中央値</text>
          <text x="580" y="268" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">異種金属で焼き付き・かじり防止</text>
          ${i(478,294,204,"硬すぎ・緩すぎの個体ハズレゼロ",!0)}
        `,cards:[{label:"0.05mm刻みの調律",line1:"皿ばねは0.05mmズレると予圧が20%変動",line2:"最適シム枚数を選択挿入して均一トルク化"},{label:"異種金属交互スタック",line1:"SUS301ステンレスとリン青銅を交互配置し",line2:"高面圧下の金属かじり・きしみ音を撲滅"},{label:"所有満足の品質",line1:"どの個体を買っても同じ「しっとり滑らか」な",line2:"αフラッグシップ基準の開閉フィーリング"}]});case"lcd_pantograph_end_dampers":return l({badge:"D130",title:"4軸パンタグラフ終端 静音シリコーンラバーダンパー（打音吸収ストップ）",analogy:"動画収録中にモニターを畳んでも「カチン！」と鳴らない高減衰シリコーン座布団",accent:"#334155",accentSoft:"#f1f5f9",body:`
          ${t(24,80,346,254,"リブ付 Shore 50A シリコーン緩衝クッション断面","#334155","#ffffff")}
          <!-- Moving tilt arm approaching damper -->
          <rect x="52" y="118" width="290" height="24" rx="5" fill="url(#d130-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <text x="197" y="134" text-anchor="middle" font-size="9.6" font-weight="800" fill="#f8fafc">4軸パンタグラフ／チルトフレーム終端アーム</text>
          <line x1="197" y1="146" x2="197" y2="176" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d130-arrRed)"/>
          <!-- Progressive ribbed Shore 50A silicone damper pad -->
          <g fill="#475569" stroke="#0f172a" stroke-width="1.5">
            <rect x="86" y="180" width="22" height="22" rx="6"/>
            <rect x="134" y="180" width="22" height="22" rx="6"/>
            <rect x="186" y="180" width="22" height="22" rx="6"/>
            <rect x="238" y="180" width="22" height="22" rx="6"/>
            <rect x="286" y="180" width="22" height="22" rx="6"/>
            <rect x="64" y="198" width="266" height="32" rx="6" fill="#334155"/>
          </g>
          <text x="197" y="218" text-anchor="middle" font-size="9.8" font-weight="800" fill="#f8fafc">高減衰ブチル／シリコーン（Shore 50A, tan δ &gt; 0.35）</text>
          <rect x="52" y="232" width="290" height="24" rx="4" fill="url(#d130-steel)" stroke="#64748b"/>
          <text x="197" y="248" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e293b">リアボディ・フレーム受け座面（4か所配置）</text>
          ${i(44,294,306,"先端リブが衝撃初期をソフト着地 → 確実に停止",!0)}

          ${t(386,80,310,254,"動画マイク拾い打音・衝撃波形比較","#0284c7","#f8fafc")}
          <!-- Impact vibration trace: metal-on-metal vs silicone damped -->
          <line x1="406" y1="178" x2="678" y2="178" stroke="#94a3b8" stroke-width="1.2"/>
          <!-- Hard metal click spike -->
          <polyline points="412,178 446,178 456,116 468,236 480,136 492,216 506,154 520,198 536,168 552,186 572,178" fill="none" stroke="#e11d48" stroke-width="2.2"/>
          <text x="488" y="114" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">❌ 金属直当たり（コツン打音）</text>
          <!-- Smooth silicone damped curve -->
          <path d="M 412 178 L 570 178 Q 596 154 622 178 Q 642 186 672 178" fill="none" stroke="#059669" stroke-width="3.2"/>
          <text x="614" y="148" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">✅ 静音吸収 (−18 dB)</text>
          <rect x="406" y="244" width="270" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="541" y="266" text-anchor="middle" font-size="9.4" font-weight="800" fill="#334155">落下・強開閉時の同期ギア（D51）歯欠けも保護</text>
          ${i(406,294,270,"シネマ・野鳥動画収録中の無音チルト操作を実現",!0)}
        `,cards:[{label:"非線形リブ緩衝",line1:"先端リブが最初に柔らかく潰れて減速し",line2:"後半で確実に98°/-40°終端をピタリと止める"},{label:"マイク打音−18dB",line1:"高損失エラストマー（tan δ&gt;0.35）が",line2:"筐体伝搬ノイズを吸収し収録音声を守る"},{label:"耐衝撃バンパー",line1:"バッグ内圧迫や誤操作の強い閉め込みから",line2:"ギア歯欠けとガラス割れを未然にガード"}]});default:return null}}function $(o){switch(o){case"lcd_coax_strain_sleeve":return l({badge:"D131",title:"ヒンジ出口 細線同軸アンチキンク（折損防止）シリコーンスリーブ＆保持クリップ",analogy:"充電ケーブルの根元折れを防ぐ「蛇腹保護ブーツ」を4軸ヒンジ出口へ完全実装",accent:"#f97316",accentSoft:"#fff7ed",body:`
          ${t(24,80,326,254,"❌ スリーブなし（金属エッジでキンク折損）","#e11d48","#fff1f2")}
          <rect x="44" y="138" width="94" height="102" rx="6" fill="url(#d131-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="91" y="193" text-anchor="middle" font-size="9.6" font-weight="800" fill="#f8fafc">金属ヒンジ穴</text>
          <!-- Sharp kink bend -->
          <path d="M 138 188 L 154 188 L 166 246 L 310 246" fill="none" stroke="#ea580c" stroke-width="6" stroke-linejoin="miter"/>
          <circle cx="154" cy="196" r="14" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="3 2"/>
          <text x="234" y="162" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">曲げ半径 R &lt; 1.0 mm!</text>
          <text x="234" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">AWG44極細素線が応力集中で破断</text>
          ${i(44,294,286,"角度によって画面チラつき・ブラックアウト故障",!1)}

          ${t(366,80,330,254,"✅ 8段テーパー蛇腹シリコーン＋SUS Cクリップ","#ea580c","#ffffff")}
          <rect x="386" y="138" width="76" height="102" rx="6" fill="url(#d131-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="424" y="193" text-anchor="middle" font-size="9.2" font-weight="800" fill="#f8fafc">ヒンジ肩</text>
          <!-- SUS C-clip lock -->
          <rect x="458" y="162" width="12" height="52" rx="3" fill="url(#d131-steel)" stroke="#334155" stroke-width="1.6"/>
          <!-- Corrugated tapered anti-kink silicone sleeve -->
          ${[0,1,2,3,4,5,6].map(e=>`<rect x="${474+e*14}" y="${168+e*2.5}" width="10" height="${42-e*3.5}" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="1.3"/>`).join("")}
          <!-- Smooth wide bend radius coax exiting sleeve -->
          <path d="M 462 188 L 570 188 Q 624 188 648 238 L 678 248" fill="none" stroke="#d97706" stroke-width="5.5" stroke-linecap="round"/>
          ${n(464,162,488,122,1,"SUS C型抜け止めクリップ","引張応力をコネクタへ伝えない","#475569")}
          ${n(540,178,520,256,2,"最小曲げ半径 R ≥ 3.0 mm 保証","金属疲労歪み ε ≤ 0.3% に抑制","#c2410c")}
          ${i(386,294,290,"40芯極細同軸 50,000回 4軸屈曲断線ゼロ！",!0)}
        `,cards:[{label:"段階テーパー蛇腹",line1:"根元から先端へ徐々に柔らかくなる構造で",line2:"曲げ剛性を連続変化させキンク折れを分散"},{label:"SUS C保持クリップ",line1:"180°バリアングル回転時のケーブル引張りを",line2:"ヒンジ肩で受け止めB2Bコネクタ脱落を防止"},{label:"長期断線プロテクト",line1:"AWG44（φ50μm）極細導体を弾性域に保ち",line2:"何年使い込んでも映像途切れゼロを維持"}]});case"lcd_rear_bay_eptfe_vent":return l({badge:"D132",title:"背面ベイ防水透湿 ePTFE 圧力平衡ベント膜（IP68結露・気圧差対策）",analogy:"雨粒は100%弾き、空気と水蒸気だけ通す「ゴアテックス式カメラ呼吸窓」",accent:"#06b6d4",accentSoft:"#ecfeff",body:`
          ${t(24,80,412,254,"孔径 0.2 μm 延伸ePTFE 3D微多孔膜の分子サイズ選別原理","#0891b2","#ffffff")}
          <!-- External rain & dust side -->
          <rect x="40" y="114" width="122" height="162" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
          <text x="101" y="132" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">屋外（雨・気圧変化）</text>
          ${a(84,178,1.5)}
          ${a(126,212,1.2)}
          <text x="101" y="256" text-anchor="middle" font-size="9" font-weight="800" fill="#0284c7">水滴 φ100–2000 μm</text>

          <!-- Microporous ePTFE membrane slab in center -->
          <rect x="172" y="114" width="112" height="162" rx="6" fill="#f8fafc" stroke="#0891b2" stroke-width="2.4"/>
          <!-- 3D PTFE fibril web -->
          <g stroke="#0891b2" stroke-width="1.4" opacity="0.65">
            <line x1="180" y1="130" x2="276" y2="152"/><line x1="180" y1="156" x2="276" y2="132"/>
            <line x1="180" y1="176" x2="276" y2="198"/><line x1="180" y1="202" x2="276" y2="178"/>
            <line x1="180" y1="222" x2="276" y2="244"/><line x1="180" y1="248" x2="276" y2="224"/>
          </g>
          <text x="228" y="268" text-anchor="middle" font-size="9.2" font-weight="900" fill="#155e75">ePTFE 孔径 ~0.2μm</text>

          <!-- Air & Vapor molecules passing freely both ways -->
          <line x1="146" y1="150" x2="314" y2="150" stroke="#059669" stroke-width="2.6" marker-end="url(#d132-arrGreen)"/>
          <line x1="314" y1="224" x2="146" y2="224" stroke="#059669" stroke-width="2.6" marker-end="url(#d132-arrGreen)"/>
          <!-- Water drop bounced back -->
          <path d="M 140 190 L 170 190 L 148 206" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#d132-arrRed)"/>

          <!-- Camera internal dry chamber -->
          <rect x="294" y="114" width="124" height="162" rx="6" fill="#ecfdf5" stroke="#10b981"/>
          <text x="356" y="132" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">カメラ背面ベイ内部</text>
          <text x="356" y="176" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">空気・水蒸気</text>
          <text x="356" y="194" text-anchor="middle" font-size="9.2" font-weight="700" fill="#047857">(φ 0.0004 μm)</text>
          <text x="356" y="216" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">双方向フリー通過!</text>
          ${i(44,294,372,"IP67/IP68防水（侵入圧&gt;100 kPa）＋ 通気量 2,000 mL/min/cm²",!0)}

          ${t(452,80,244,254,"ベント膜がないと起きる「負圧吸い込み」","#e11d48","#fff1f2")}
          <rect x="468" y="116" width="212" height="72" rx="8" fill="#ffffff" stroke="#fda4af"/>
          <text x="480" y="136" font-size="9.8" font-weight="800" fill="#be123c">🔥 炎天下60℃ → 🌧 急な夕立15℃</text>
          <text x="480" y="156" font-size="9.2" font-weight="700" fill="#334155">内部空気収縮で −15 kPa の負圧発生！</text>
          <text x="480" y="174" font-size="9.2" font-weight="700" fill="#be123c">パッキン隙間から雨水を吸い込む危険</text>

          <rect x="468" y="198" width="212" height="78" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
          <text x="480" y="218" font-size="9.8" font-weight="800" fill="#065f46">✅ ePTFE瞬時圧力平衡</text>
          <text x="480" y="238" font-size="9.2" font-weight="700" fill="#047857">飛行機・高山・急冷でも内外気圧差ゼロ</text>
          <text x="480" y="256" font-size="9.2" font-weight="700" fill="#047857">撥油コート付で皮脂目詰まりも防止</text>
          ${i(466,294,216,"防塵防滴シールの寿命と結露ゼロを死守",!0)}
        `,cards:[{label:"0.2μm超疎水孔",line1:"雨滴(100μm以上)は100kPaでも完全遮断し",line2:"気体分子(0.0004μm)だけを瞬時に透過"},{label:"負圧のワナを防ぐ",line1:"急な夕立や飛行機移動の気圧差を逃がし",line2:"パッキンからの雨水吸い込み事故を根絶"},{label:"結露＆カビ対策",line1:"内部湿気の滞留を透湿排出するため",line2:"背面基板や液晶裏の結露・腐食を抑制"}]});case"lcd_magnetic_glare_loupe":return l({badge:"D133",title:"マグネット着脱式 3.2型屋外サンシェード遮光フード／±3D光学ルーペIF",analogy:"画面を塞がない極薄磁石フレームで「1秒着脱の暗室フード／3倍ルーペ」を実現",accent:"#334155",accentSoft:"#f1f5f9",body:`
          ${t(24,80,396,254,"4隅N52ネオジム磁気フレーム ⇄ 遮光フード／3倍±3Dルーペ","#334155","#ffffff")}
          ${k(68,124,12)}
          <line x1="88" y1="128" x2="152" y2="152" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#d133-arrAmber)"/>
          <text x="114" y="114" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">直射日光 10万lux</text>
          <!-- Monitor with magnetic open bezel + snap-on velvet hood -->
          <rect x="262" y="130" width="24" height="134" rx="4" fill="url(#d133-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="274" y="200" text-anchor="middle" font-size="9" font-weight="800" fill="#f8fafc" transform="rotate(-90 274 200)">3.2型LCD</text>
          <!-- Open-aperture N52 magnetic frame -->
          <rect x="248" y="130" width="12" height="24" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>
          <rect x="248" y="240" width="12" height="24" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>
          <!-- Collapsible velvet glare hood / ±3D optical loupe funnel -->
          <polygon points="154,148 246,130 246,264 154,246" fill="#0f172a" stroke="#475569" stroke-width="2"/>
          <ellipse cx="152" cy="197" rx="10" ry="48" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <text x="200" y="192" text-anchor="middle" font-size="9.6" font-weight="900" fill="#f8fafc">植毛ベルベット</text>
          <text x="200" y="208" text-anchor="middle" font-size="9" font-weight="700" fill="#7dd3fc">反射率 &lt; 0.4%</text>
          <!-- Eye viewing cleanly through 3x ±3D loupe -->
          <ellipse cx="86" cy="197" rx="22" ry="12" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <circle cx="92" cy="197" r="6" fill="#0284c7"/>
          <line x1="112" y1="197" x2="140" y2="197" stroke="#059669" stroke-width="2.4" marker-end="url(#d133-arrGreen)"/>
          <text x="86" y="224" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">3倍拡大・±3D視度</text>
          ${n(254,142,310,126,1,"4隅N52磁石枠","表示領域100%非遮蔽","#0284c7")}
          ${i(44,294,356,"外光を98%物理遮断 → 炎天下でも暗室並みの映像確認！",!0)}

          ${t(436,80,260,254,"炎天下（10万lux）実効コントラスト ACR比較","#059669","#f8fafc")}
          <!-- Bar chart comparing bare 1000-nit vs Hooded ACR -->
          <rect x="466" y="218" width="66" height="44" rx="5" fill="#fda4af" stroke="#e11d48" stroke-width="1.6"/>
          <text x="499" y="208" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">約 4 : 1</text>
          <text x="499" y="276" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9f1239">裸画面 (1000nit)</text>

          <rect x="576" y="124" width="66" height="138" rx="5" fill="#34d399" stroke="#059669" stroke-width="1.8"/>
          <text x="609" y="116" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">&gt; 150 : 1</text>
          <text x="609" y="276" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">磁気フード/ルーペ</text>
          ${i(452,294,228,"電池消耗ゼロで真夏のMFピント精度激増",!0)}
        `,cards:[{label:"物理遮光の威力",line1:"直射日光10万luxの反射光(318nit)を遮り",line2:"実効コントラストを4:1→150:1超へ回復"},{label:"1秒マグネット着脱",line1:"4隅N52磁石枠は画面を一切隠さず",line2:"磁気シールド連携で反転センサ誤動作ゼロ"},{label:"動画・風景プロの必需品",line1:"3倍±3DルーペでシネマMFやS-Log露出を",line2:"真夏の雪原・ビーチでも暗室並みに確認"}]});case"lcd_hybrid_wet_touch_afe":return l({badge:"D134",title:"相互容量＋自己容量ハイブリッド 濡れ指＆冬グローブ対応タッチAFE",analogy:"2種の静電スキャンを瞬時切替「雨粒は完全無視、手袋越しの指はバッチリ反応」",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
          ${t(24,80,326,254,"① 雨粒誤動作の完全却下（符号判別物理）","#0284c7","#ffffff")}
          <!-- Raindrop (floating conductor -> +ΔCm) vs Grounded Finger (-ΔCm) -->
          <rect x="44" y="206" width="286" height="22" rx="4" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="187" y="221" text-anchor="middle" font-size="9.5" font-weight="800" fill="#075985">X / Y ITOタッチ電極マトリクス</text>
          <!-- Raindrop left -->
          ${a(112,182,1.5)}
          <text x="112" y="142" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0284c7">雨粒（非接地）</text>
          <text x="112" y="158" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">結合増加：+ΔC_m</text>
          <text x="112" y="248" text-anchor="middle" font-size="9.5" font-weight="900" fill="#e11d48">→ 自動無視（却下）</text>

          <!-- Finger right -->
          <rect x="236" y="140" width="38" height="62" rx="18" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
          <text x="255" y="128" text-anchor="middle" font-size="9.8" font-weight="900" fill="#c2410c">人体指（GND接地）</text>
          <text x="255" y="248" text-anchor="middle" font-size="9.5" font-weight="900" fill="#059669">電界吸収：−ΔC_m → 有効！</text>
          ${i(44,294,286,"豪雨ロケでも水滴による勝手な設定変更ゼロ",!0)}

          ${t(366,80,330,254,"② 冬用厚手グローブ対応（自己容量＋負性容量AFE）","#059669","#f8fafc")}
          <!-- Thick glove over glass -> weak signal boosted to SNR > 43.2 dB -->
          <rect x="386" y="124" width="128" height="44" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
          <text x="450" y="144" text-anchor="middle" font-size="9.8" font-weight="800" fill="#f8fafc">冬用厚手グローブ</text>
          <text x="450" y="160" text-anchor="middle" font-size="8.8" font-weight="700" fill="#cbd5e1">厚さ 1.5〜3.0 mm (ΔC 1/10)</text>

          <line x1="518" y1="146" x2="548" y2="146" stroke="#059669" stroke-width="2.4" marker-end="url(#d134-arrGreen)"/>
          <rect x="552" y="116" width="128" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="616" y="138" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">負性容量補償AFE</text>
          <text x="616" y="156" text-anchor="middle" font-size="9.2" font-weight="800" fill="#047857">Self-Cap高感度切替</text>
          <text x="616" y="172" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">SNR &gt; 43.2 dB!</text>

          <rect x="386" y="198" width="294" height="74" rx="8" fill="#ffffff" stroke="#bae6fd"/>
          <text x="400" y="218" font-size="9.8" font-weight="800" fill="#0f172a">周波数ホッピングノイズ回避スキャン：</text>
          <text x="400" y="238" font-size="9.2" font-weight="600" fill="#334155">LCD VCOM反転・PWMノイズ帯を避け 120–240 Hz 駆動</text>
          <text x="400" y="256" font-size="9.2" font-weight="700" fill="#0284c7">EVF覗き中の「タッチパッドAF」でもジッター皆無</text>
          ${i(386,294,290,"雪山グローブ装着のままタッチトラッキングAF自在",!0)}
        `,cards:[{label:"雨粒vs指の物理判別",line1:"非接地の水滴は+ΔC、接地の指は−ΔCと",line2:"容量変化の符号差＋自己容量で99.9%識別"},{label:"厚手グローブ高SNR",line1:"負性容量AFEと高電圧Txマルチ積算で",line2:"SNR 43.2 dB超・3mm厚グローブ越しでも反応"},{label:"過酷ロケ操作性",line1:"氷点下の雪山や雨天スポーツ撮影でも",line2:"手袋を外さず瞬時にAF枠移動・設定変更"}]});case"lcd_efuse_ovp_ocp_switch":return l({badge:"D135",title:"メイン基板側 表示電源スマート eFuse（OVP/OCP/SCP マイクロ秒遮断）",analogy:"ヒンジ配線ショートを100万分の1秒で切り離し、カメラ本体と記録データを救う電子ブレーカー",accent:"#f43f5e",accentSoft:"#fff1f2",body:`
          ${t(24,80,672,254,"3段階ハードウェア瞬断保護アーキテクチャ（検知 → &lt;2μs MOSFET遮断 → 本体救済）","#e11d48","#ffffff")}
          <!-- Battery / Mainboard power rail left -->
          <rect x="44" y="138" width="128" height="114" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="108" y="176" text-anchor="middle" font-size="10.5" font-weight="900" fill="#065f46">本体メイン電源</text>
          <text x="108" y="196" text-anchor="middle" font-size="9.4" font-weight="700" fill="#047857">3.3V / 5.0V レール</text>
          <text x="108" y="218" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">BIONZ / EVF / CFx</text>
          <text x="108" y="236" text-anchor="middle" font-size="9.2" font-weight="900" fill="#047857">🛡 電圧降下ゼロ保護</text>

          <line x1="174" y1="194" x2="218" y2="194" stroke="#059669" stroke-width="3" marker-end="url(#d135-arrGreen)"/>

          <!-- Smart eFuse IC core -->
          <rect x="224" y="116" width="244" height="156" rx="10" fill="#1e293b" stroke="#f43f5e" stroke-width="2.4"/>
          <text x="346" y="138" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fda4af">スマート eFuse ロードスイッチIC</text>
          <!-- Internal sub-blocks -->
          <rect x="240" y="150" width="98" height="44" rx="5" fill="#334155" stroke="#38bdf8"/>
          <text x="289" y="169" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7dd3fc">低R_DS(on) MOSFET</text>
          <text x="289" y="185" text-anchor="middle" font-size="8.6" font-weight="700" fill="#e2e8f0">35–80 mΩ / ソフト開始</text>

          <rect x="352" y="150" width="100" height="44" rx="5" fill="#334155" stroke="#fbbf24"/>
          <text x="402" y="169" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">OVP / OCP / SCP</text>
          <text x="402" y="185" text-anchor="middle" font-size="8.6" font-weight="700" fill="#e2e8f0">1.6×I_LIM 即時比較</text>

          <rect x="240" y="206" width="212" height="52" rx="6" fill="#881337" stroke="#fb7185"/>
          <text x="346" y="227" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">⚡ 短絡検知 → &lt; 2 μs ゲート遮断!</text>
          <text x="346" y="246" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fecdd3">従来溶断ヒューズの1,000倍高速・逆流防止内蔵</text>

          <!-- Severed output to faulted hinge cable -->
          <line x1="470" y1="194" x2="528" y2="194" stroke="#e11d48" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="499" y="182" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">✂ 遮断</text>

          <rect x="532" y="138" width="144" height="114" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="604" y="176" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">異常発生：LCD側</text>
          <text x="604" y="198" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">ヒンジ衝撃ショート</text>
          <text x="604" y="218" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">または水濡れ漏電</text>
          <text x="604" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#e11d48">安全に完全切り離し</text>

          ${i(102,294,516,"万が一モニター配線が短絡してもEVFで撮影続行＆録画中ファイル破損ゼロ！",!0)}
        `,cards:[{label:"2μs超高速遮断",line1:"定格1.6倍超の短絡電流を検知した瞬間",line2:"2マイクロ秒未満でMOSFETを完全オフ"},{label:"ソフトスタート保護",line1:"dv/dtスルーレート制御で起動時の",line2:"コンデンサ突入電流と電圧ディップを抑制"},{label:"撮影データ救済",line1:"メイン基板・バッテリー・CFexpressを無傷保護",line2:"緊急時はEVFのみで撮影を最後まで完遂可能"}]});case"lcd_mipi_redriver_eq":return l({badge:"D136",title:"2.5 Gbps MIPI D-PHY 1.2 シグナルリドライバ＆プリエンファシス等化IC",analogy:"長いヒンジ細線同軸で丸まった超高速映像波形をシャキッと研ぎ澄ます再生アンプ",accent:"#6366f1",accentSoft:"#eef2ff",body:`
          ${t(24,80,672,254,"4レーン×2.5 Gbps（計10 Gbps級）アイパターン回復メカニズム","#4f46e5","#ffffff")}
          <!-- Closed eye diagram before ReDriver -->
          <rect x="42" y="116" width="166" height="148" rx="8" fill="#fff1f2" stroke="#fda4af" stroke-width="1.6"/>
          <text x="125" y="135" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">リドライバ前（同軸減衰）</text>
          <!-- Smeared closed eye -->
          <path d="M 60 194 Q 125 166 190 194 Q 125 222 60 194" fill="#fecdd3" stroke="#e11d48" stroke-width="2.2"/>
          <path d="M 60 194 Q 125 182 190 194 Q 125 206 60 194" fill="none" stroke="#9f1239" stroke-width="1.4" stroke-dasharray="3 2"/>
          <text x="125" y="246" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">符号間干渉(ISI)でアイ閉塞</text>

          <line x1="212" y1="190" x2="254" y2="190" stroke="#4f46e5" stroke-width="2.8" marker-end="url(#d136-arrPurple)"/>

          <!-- PI2MEQX2505Q-class ReDriver IC block -->
          <rect x="260" y="116" width="200" height="148" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="2.2"/>
          <text x="360" y="138" text-anchor="middle" font-size="10.4" font-weight="900" fill="#c7d2fe">MIPI D-PHY 1.2 ReDriver</text>
          <rect x="276" y="150" width="76" height="46" rx="5" fill="#312e81" stroke="#818cf8"/>
          <text x="314" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Rx CTLE</text>
          <text x="314" y="186" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a5b4fc">高域ブーストEQ</text>
          <line x1="354" y1="173" x2="366" y2="173" stroke="#38bdf8" stroke-width="2"/>
          <rect x="368" y="150" width="76" height="46" rx="5" fill="#312e81" stroke="#38bdf8"/>
          <text x="406" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Tx Pre-Emp</text>
          <text x="406" y="186" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7dd3fc">エッジ強調出力</text>
          <rect x="276" y="208" width="168" height="42" rx="5" fill="#0f172a" stroke="#10b981"/>
          <text x="360" y="226" text-anchor="middle" font-size="9" font-weight="800" fill="#34d399">ULPS / LP 自動省電力遷移</text>
          <text x="360" y="242" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a7f3d0">100Ω差動CML 4Data + 1Clk</text>

          <line x1="464" y1="190" x2="506" y2="190" stroke="#059669" stroke-width="2.8" marker-end="url(#d136-arrGreen)"/>

          <!-- Wide open clean eye diagram after ReDriver -->
          <rect x="512" y="116" width="166" height="148" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
          <text x="595" y="135" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">リドライバ後（完全再生）</text>
          <path d="M 528 194 Q 595 144 662 194 Q 595 244 528 194" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/>
          <circle cx="595" cy="194" r="14" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="595" y="197.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0369a1">WIDE EYE</text>
          <text x="595" y="248" text-anchor="middle" font-size="9.2" font-weight="800" fill="#047857">BER &lt; 10⁻¹² 砂嵐ゼロ!</text>

          ${i(114,294,492,"4軸ヒンジ長尺AWG44細線同軸経由でも 120 fps 10-bit 映像を完全無劣化伝送",!0)}
        `,cards:[{label:"なぜ必要？",line1:"4軸ヒンジの長い極細同軸と2コネクタで",line2:"2.5Gbps高周波エッジが丸まりエラー増"},{label:"Rx等化＋Tx強調",line1:"受信CTLEで減衰高域を持ち上げ、送信",line2:"プリエンファシスで次段損失を先読み補償"},{label:"省電力ULPS対応",line1:"MIPI LP/ULPSスリープを自動検知して",line2:"待機時はマイクロワット級へ自動節電"}]});case"lcd_sre_sunlight_engine":return l({badge:"D137",title:"リアルタイム太陽光視認性強化（SRE）局所トーンマッピング＆ヒステリシス制御",analogy:"炎天下で潰れる暗部だけ「人間の視覚関数（DICOM）」に合わせて瞬間救出する頭脳",accent:"#f59e0b",accentSoft:"#fffbeb",body:`
          ${t(24,80,354,254,"外光照度連動 動的ガンマ適応カーブ（γ 2.2 → 1.58）","#d97706","#ffffff")}
          <!-- Gamma curve graph -->
          <line x1="66" y1="256" x2="350" y2="256" stroke="#475569" stroke-width="1.6"/>
          <line x1="66" y1="118" x2="66" y2="256" stroke="#475569" stroke-width="1.6"/>
          <!-- Standard Gamma 2.2 (crushed under sunlight) -->
          <path d="M 66 256 Q 220 250 344 126" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="5 3"/>
          <text x="278" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#64748b">室内標準 γ = 2.2</text>
          <!-- Sunlight SRE Gamma 1.58 (lifted dark detail) -->
          <path d="M 66 256 Q 166 208 344 126" fill="none" stroke="#f59e0b" stroke-width="3.4"/>
          <text x="174" y="166" text-anchor="middle" font-size="10.2" font-weight="900" fill="#d97706">炎天下SRE γ ≈ 1.58</text>
          <!-- Highlight arrow lifting dark shadow region above JND floor -->
          <rect x="68" y="222" width="106" height="32" fill="#fee2e2" opacity="0.7"/>
          <text x="121" y="242" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b91c1c">太陽反射で潰れる帯域</text>
          <line x1="142" y1="224" x2="142" y2="196" stroke="#059669" stroke-width="2.6" marker-end="url(#d137-arrGreen)"/>
          <text x="208" y="274" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">入力階調（0:黒 → 255:白）</text>
          ${i(44,294,314,"電力ゼロ増で直射日光10万lux下の暗部JNDを確保！",!0)}

          ${t(394,80,302,254,"木漏れ日ちらつき防止：外光ヒステリシス制御","#0284c7","#f8fafc")}
          ${k(434,132,11)}
          <text x="562" y="130" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">環境光センサ（D24）→ 遅延1フレーム未満(&lt;8ms)</text>
          <!-- Hysteresis loop diagram -->
          <rect x="424" y="156" width="244" height="114" rx="8" fill="#ffffff" stroke="#bae6fd"/>
          <path d="M 446 244 L 544 244 L 598 180 L 650 180" fill="none" stroke="#ea580c" stroke-width="2.8"/>
          <path d="M 650 180 L 548 180 L 494 244 L 446 244" fill="none" stroke="#0284c7" stroke-width="2.8"/>
          <text x="588" y="228" font-size="8.8" font-weight="800" fill="#c2410c">暗→明（高速応答）</text>
          <text x="488" y="176" font-size="8.8" font-weight="800" fill="#0369a1">明→暗（緩やか復帰）</text>
          <text x="546" y="214" text-anchor="middle" font-size="9.4" font-weight="900" fill="#475569">不感帯ヒステリシス</text>
          ${i(414,294,262,"雲・木陰の通過で画面がチカチカ暴れない",!0)}
        `,cards:[{label:"DICOM視覚補正",line1:"10万lux下で潰れる低階調をγ2.2→1.58へ",line2:"動的リフトして暗部ディテールを視認可能に"},{label:"省電力の切り札",line1:"バックライト出力を無理に上げず視認性UP",line2:"炎天下の発熱抑制とバッテリー延長に貢献"},{label:"ヒステリシス平滑",line1:"上昇は素早く・下降は滑らかな非対称応答で",line2:"木漏れ日や手影による煩わしい明滅を防止"}]});case"lcd_psr_frame_buffer":return l({badge:"D138",title:"パネルセルフリフレッシュ（PSR）内蔵SRAMフレームバッファ＆電源ゲーティング",analogy:"静止画確認・メニュー中はパネル記憶メモリへ任せ、本体送信回路を丸ごと昼寝させる！",accent:"#22c55e",accentSoft:"#f0fdf4",body:`
          ${t(24,80,672,254,"PSR動作モード比較：通常動画ライブビュー vs 静止画面（メニュー／再生確認）節電","#16a34a","#ffffff")}
          <!-- Top row: Active Video mode -->
          <rect x="42" y="114" width="636" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="54" y="132" font-size="9.8" font-weight="800" fill="#334155">▶ 動画／ライブビュー中（60/120 fps 連続送信）</text>
          <rect x="56" y="140" width="124" height="36" rx="6" fill="#0284c7"/>
          <text x="118" y="162" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">BIONZ DMA 稼働</text>
          <line x1="184" y1="158" x2="292" y2="158" stroke="#0284c7" stroke-width="3" marker-end="url(#d138-arrBlue)"/>
          <text x="238" y="150" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">MIPI HS フル転送</text>
          <rect x="298" y="140" width="146" height="36" rx="6" fill="#0284c7"/>
          <text x="371" y="162" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">DDIC 直結パススルー</text>
          <line x1="448" y1="158" x2="508" y2="158" stroke="#0284c7" stroke-width="3" marker-end="url(#d138-arrBlue)"/>
          <rect x="514" y="140" width="148" height="36" rx="6" fill="#0f172a"/>
          <text x="588" y="162" text-anchor="middle" font-size="9.6" font-weight="800" fill="#38bdf8">LCD 60–120Hz表示</text>

          <!-- Bottom row: PSR Power-Gating sleep mode -->
          <rect x="42" y="196" width="636" height="84" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
          <text x="54" y="214" font-size="10" font-weight="900" fill="#065f46">💤 静止表示（再生確認・メニュー）：PSR自律リフレッシュ発動！</text>
          <rect x="56" y="224" width="124" height="44" rx="6" fill="#94a3b8"/>
          <text x="118" y="244" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">ホストDMA 停止</text>
          <text x="118" y="260" text-anchor="middle" font-size="8.4" font-weight="700" fill="#f1f5f9">電源ゲーティング OFF</text>

          <line x1="184" y1="246" x2="292" y2="246" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 4"/>
          <text x="238" y="238" text-anchor="middle" font-size="9" font-weight="900" fill="#15803d">MIPI ULPS スリープ</text>

          <rect x="298" y="224" width="166" height="44" rx="6" fill="#16a34a" stroke="#065f46" stroke-width="1.6"/>
          <text x="381" y="243" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">内蔵SRAM RFB (4–6MB)</text>
          <text x="381" y="259" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dcfce7">キャッシュから自律再描画!</text>

          <line x1="468" y1="246" x2="508" y2="246" stroke="#16a34a" stroke-width="3" marker-end="url(#d138-arrGreen)"/>
          <rect x="514" y="224" width="148" height="44" rx="6" fill="#064e3b"/>
          <text x="588" y="243" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">LCD 10–60Hz自律維持</text>
          <text x="588" y="259" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a7f3d0">操作検知 &lt;8ms即復帰</text>

          ${i(126,294,468,"静止表示時の表示システム消費電力を 35〜55% 劇的削減＆発熱低減！",!0)}
        `,cards:[{label:"内蔵SRAMキャッシュ",line1:"DDIC内の4〜6MB高速フレームバッファ(RFB)に",line2:"最新の1枚を保持しパネル自身で再描画"},{label:"リンク丸ごと休止",line1:"BIONZ側DMA・MIPI PHY・リドライバを",line2:"ULPS電源ゲーティングして−35〜55%節電"},{label:"違和感ゼロの即復帰",line1:"シャッター半押し・ダイヤル操作から",line2:"1フレーム(&lt;8ms)未満で通常駆動へ瞬間復帰"}]});case"lcd_cold_od_thermal_lut":return l({badge:"D139",title:"多点NTC温度センサ網＆極寒−20℃液晶オーバードライブ（OD）動的LUT",analogy:"雪山でハチミツのように硬くなった液晶へ「最初の1コマだけ強電圧キック」で残像撃退！",accent:"#38bdf8",accentSoft:"#f0f9ff",body:`
          ${t(24,80,326,254,"① 3点分散NTC温度監視＆アレニウス粘度急増","#0284c7","#ffffff")}
          <!-- Panel outline with 3 distributed NTC points -->
          <rect x="52" y="118" width="270" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <circle cx="90" cy="146" r="10" fill="#f43f5e" stroke="#ffffff" stroke-width="2"/>
          <text x="150" y="150" font-size="9.2" font-weight="800" fill="#be123c">NTC1: DDIC近傍</text>
          <circle cx="186" cy="190" r="10" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
          <text x="186" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">NTC2: セル中央 (実効温度 T)</text>
          <circle cx="282" cy="242" r="10" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
          <text x="210" y="246" text-anchor="end" font-size="9.2" font-weight="800" fill="#b45309">NTC3: LEDバー端</text>
          ${i(44,294,286,"−10℃で液晶粘度は常温の約10倍 → 温度連動必須",!0)}

          ${t(366,80,330,254,"② 低温オーバードライブ（OD）電圧キック波形","#059669","#f8fafc")}
          <!-- Step response comparison -->
          <line x1="394" y1="242" x2="676" y2="242" stroke="#475569" stroke-width="1.4"/>
          <line x1="394" y1="122" x2="394" y2="242" stroke="#475569" stroke-width="1.4"/>
          <!-- Target luminance level -->
          <line x1="394" y1="168" x2="672" y2="168" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="646" y="160" text-anchor="middle" font-size="8.6" font-weight="800" fill="#475569">目標階調</text>
          <!-- Overdrive Voltage Kick Pulse (Frame 1) -->
          <polyline points="424,242 424,126 476,126 476,168 672,168" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="4 2"/>
          <text x="450" y="120" text-anchor="middle" font-size="9" font-weight="900" fill="#d97706">1フレーム強電圧キック!</text>
          <!-- Fast OD optical response -->
          <path d="M 424 242 C 446 210 462 170 492 168 L 672 168" fill="none" stroke="#059669" stroke-width="3.2"/>
          <text x="540" y="154" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">✅ OD有 (~28 ms)</text>
          <!-- Sluggish non-OD cold response -->
          <path d="M 424 242 C 488 236 560 202 668 174" fill="none" stroke="#e11d48" stroke-width="2.4"/>
          <text x="574" y="222" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">❌ OD無 (&gt;100 ms 残像)</text>
          ${i(386,294,290,"高温時はODを自動ゼロ復帰 → 逆残像も完全回避",!0)}
        `,cards:[{label:"極寒の物理の壁",line1:"25℃→−10℃で液晶粘度γ₁が約10倍に増え",line2:"通常駆動では応答100ms超の激しい残像に"},{label:"3D温度連動OD-LUT",line1:"前階調×目標階調×温度Tから最適キック電圧",line2:"V_ODを1フレーム印加し応答を約1/4へ短縮"},{label:"厳冬ロケの戦力",line1:"雪山スポーツ・オーロラ・冬野鳥撮影でも",line2:"動き回る被写体をクッキリ追尾可能"}]});case"lcd_edid_color_handshake":return l({badge:"D140",title:"パネル個体識別EDID／工場3×3色校正マトリクス＆セキュリティ認証IF",analogy:"工場で1台ずつ測った「その画面だけの色補正レシピ」を起動時に自動ロード！",accent:"#a855f7",accentSoft:"#faf5ff",body:`
          ${t(24,80,672,254,"電源ON起動シーケンス：個体EEPROM色行列＆パネル安全認証ハンドシェイク","#7c3aed","#ffffff")}
          <!-- Panel EEPROM / OTP block left -->
          <rect x="44" y="122" width="212" height="146" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="150" y="144" text-anchor="middle" font-size="10.6" font-weight="900" fill="#5b21b6">LCM内蔵 OTP / EEPROM</text>
          <rect x="60" y="156" width="180" height="28" rx="5" fill="#ffffff" stroke="#c4b5fd"/>
          <text x="150" y="174" text-anchor="middle" font-size="9.2" font-weight="800" fill="#4c1d95">① EDID解像度・電圧プロファイル</text>
          <rect x="60" y="190" width="180" height="28" rx="5" fill="#ffffff" stroke="#c4b5fd"/>
          <text x="150" y="208" text-anchor="middle" font-size="9.2" font-weight="800" fill="#4c1d95">② 工場実測 D65白点＆3×3色行列</text>
          <rect x="60" y="224" width="180" height="28" rx="5" fill="#ffffff" stroke="#c4b5fd"/>
          <text x="150" y="242" text-anchor="middle" font-size="9.2" font-weight="800" fill="#4c1d95">③ 純正シリアル暗号認証鍵</text>

          <!-- Handshake bidirectional arrows -->
          <line x1="262" y1="176" x2="354" y2="176" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#d140-arrPurple)"/>
          <line x1="354" y1="214" x2="262" y2="214" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d140-arrBlue)"/>
          <text x="308" y="166" text-anchor="middle" font-size="8.8" font-weight="800" fill="#6d28d9">I²C / MIPI LP読出</text>
          <text x="308" y="232" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">安全電圧確定OK</text>

          <!-- BIONZ XR 3D LUT Color Engine right -->
          <rect x="360" y="122" width="316" height="146" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="518" y="144" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7dd3fc">BIONZ XR リアルタイム3D-LUT色変換</text>
          <rect x="378" y="158" width="280" height="44" rx="6" fill="#1e293b" stroke="#6366f1"/>
          <text x="518" y="177" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">[R_cal, G_cal, B_cal]ᵀ = M₃ₓ₃(SN) · [R, G, B]ᵀ</text>
          <text x="518" y="194" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c7d2fe">LED蛍光体・CFロットの色度クセ (±0.008) をゼロ化</text>
          <rect x="378" y="212" width="132" height="40" rx="6" fill="#064e3b" stroke="#10b981"/>
          <text x="444" y="230" text-anchor="middle" font-size="9.4" font-weight="900" fill="#6ee7b7">EVF ↔ LCD色一致</text>
          <text x="444" y="245" text-anchor="middle" font-size="8.6" font-weight="700" fill="#d1fae5">ΔE₂₀₀₀ &lt; 1.5 達成</text>
          <rect x="524" y="212" width="134" height="40" rx="6" fill="#1e3a8a" stroke="#38bdf8"/>
          <text x="591" y="230" text-anchor="middle" font-size="9.4" font-weight="900" fill="#bae6fd">誤駆動プロテクト</text>
          <text x="591" y="245" text-anchor="middle" font-size="8.6" font-weight="700" fill="#e0f2fe">最適VGH/VGL自動設定</text>

          ${i(120,294,480,"全数工場キャリブレーションでEVFと背面LCDの肌色・S-Log発色が完全一致！",!0)}
        `,cards:[{label:"個体別3×3色行列",line1:"1台ずつ工場測色したD65白点・色行列を",line2:"パネル内メモリへ焼き込み起動時に適用"},{label:"EVF↔LCD色統一",line1:"ファインダーと背面モニターを行き来しても",line2:"ΔE&lt;1.5の高精度で肌色・WBがズレない"},{label:"安全シーケンス認証",line1:"パネル世代と駆動電圧プロファイルを自動照合",line2:"誤電圧印加による液晶セル破壊を完全防止"}]});case"lcd_coe_polless_oled":return l({badge:"D141",title:"【2026+】偏光板レスOLED COE（封止上カラーフィルタ＋黒色PDL）",analogy:"光の55%を捨てる円偏光板を全廃！画素の間に真っ黒な壁を立てて光量を+33%爆増",accent:"#ec4899",accentSoft:"#fdf2f8",body:`
          ${t(24,80,326,254,"❌ 従来OLED（円偏光板が光の55%を吸収ロス）","#64748b","#f8fafc")}
          <rect x="44" y="122" width="286" height="32" rx="4" fill="#334155" stroke="#0f172a"/>
          <text x="187" y="142" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fde047">円偏光板＋PSA (~120μm) → 透過率 44%!</text>
          <rect x="44" y="164" width="286" height="22" rx="3" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="187" y="179" text-anchor="middle" font-size="9.2" font-weight="800" fill="#075985">TFE 薄膜封止</text>
          <rect x="44" y="196" width="286" height="44" rx="4" fill="#1e293b"/>
          <rect x="64" y="206" width="58" height="24" rx="4" fill="#ef4444"/>
          <rect x="158" y="206" width="58" height="24" rx="4" fill="#22c55e"/>
          <rect x="252" y="206" width="58" height="24" rx="4" fill="#3b82f6"/>
          <text x="187" y="260" text-anchor="middle" font-size="9.5" font-weight="800" fill="#be123c">作った光の半分以上が熱に消えて大損！</text>
          ${i(44,294,286,"高発熱・電池消耗・厚み増のボトルネック",!1)}

          ${t(366,80,330,254,"✅ 2026 偏光板レス COE（BPDL＋封止上CF）","#db2777","#ffffff")}
          <!-- No polarizer! Direct RGB CF + Pitch-Black PDL on TFE -->
          <rect x="386" y="124" width="290" height="34" rx="4" fill="#090d16" stroke="#ec4899" stroke-width="1.8"/>
          <rect x="404" y="130" width="60" height="22" rx="4" fill="#ef4444"/>
          <rect x="500" y="130" width="60" height="22" rx="4" fill="#22c55e"/>
          <rect x="596" y="130" width="60" height="22" rx="4" fill="#3b82f6"/>
          <text x="531" y="116" text-anchor="middle" font-size="9.6" font-weight="900" fill="#be185d">円偏光板全廃！封止上RGB CF ＋ 漆黒BPDL</text>
          <rect x="386" y="164" width="290" height="20" rx="3" fill="#bae6fd" stroke="#0284c7"/>
          <text x="531" y="178" text-anchor="middle" font-size="9" font-weight="800" fill="#075985">TFE 多層薄膜封止（D142）</text>
          <rect x="386" y="190" width="290" height="44" rx="4" fill="#05070b"/>
          <rect x="404" y="200" width="60" height="24" rx="4" fill="#ef4444"/>
          <rect x="500" y="200" width="60" height="24" rx="4" fill="#22c55e"/>
          <rect x="596" y="200" width="60" height="24" rx="4" fill="#3b82f6"/>
          <!-- High throughput upward arrows -->
          <line x1="434" y1="200" x2="434" y2="104" stroke="#ef4444" stroke-width="2.6" marker-end="url(#d141-arrRed)"/>
          <line x1="530" y1="200" x2="530" y2="104" stroke="#16a34a" stroke-width="2.6" marker-end="url(#d141-arrGreen)"/>
          <line x1="626" y1="200" x2="626" y2="104" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d141-arrBlue)"/>
          <text x="531" y="256" text-anchor="middle" font-size="9.8" font-weight="900" fill="#047857">透過率 +33% / 消費電力 −25% / 厚さ −20%！</text>
          ${i(386,294,290,"真夏2,000nit OLEDを低発熱＆長寿命で実現",!0)}
        `,cards:[{label:"円偏光板を全廃",line1:"透過率44%の偏光板を外し、TFE直上に",line2:"RGBカラーフィルタ＋漆黒BPDLを形成"},{label:"外光反射も低反射",line1:"非発光部を黒BPDLで埋め、各色CFが",line2:"異色の外光を吸収して鏡面反射を抑制"},{label:"カメラの3大恩恵",line1:"輝度効率+33%・消費電力−25%・薄さ−20%",line2:"OLEDの焼付き寿命も大幅に延長"}]});case"lcd_tfe_ald_barrier":return l({badge:"D142",title:"【2026+】OLED多層薄膜封止 TFE（ALD Al₂O₃/SiNₓ＋有機・WVTR &lt; 10⁻⁶）",analogy:"原子1層ずつの無機鎧＋有機クッションのミルフィーユで水分を10年間1滴も通さない",accent:"#06b6d4",accentSoft:"#ecfeff",body:`
          ${t(24,80,424,254,"総厚わずか 10 μm：無機/有機/無機 3層デカップリング防湿断面","#0891b2","#ffffff")}
          ${a(96,114,1)}
          ${a(230,114,1)}
          ${a(364,114,1)}
          <text x="230" y="138" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0284c7">水蒸気 H₂O / 酸素 O₂（OLEDの大敵）</text>

          <!-- Upper Inorganic ALD Al2O3/SiNx Barrier #2 -->
          <rect x="44" y="146" width="384" height="22" rx="3" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/>
          <text x="236" y="161" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">無機バリア層②：ALD Al₂O₃ / PECVD SiNₓ（緻密 0.8 μm）</text>

          <!-- Organic IJP Acrylic Planarization Layer encapsulating a dust particle! -->
          <rect x="44" y="168" width="384" height="44" fill="#dbeafe" stroke="#38bdf8" stroke-width="1.4"/>
          <circle cx="154" cy="198" r="11" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <text x="276" y="194" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1e40af">有機IJPアクリル平坦化層（5–8 μm）</text>
          <text x="276" y="207" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">← 1μm微細異物を丸ごと埋め殺し平坦化！</text>

          <!-- Lower Inorganic Barrier #1 -->
          <rect x="44" y="212" width="384" height="22" rx="3" fill="#0891b2" stroke="#164e63" stroke-width="1.5"/>
          <text x="236" y="227" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">無機バリア層①：低温 (&lt;85℃) ALD Al₂O₃ / SiNₓ</text>

          <!-- OLED emitter stack protected underneath -->
          <rect x="44" y="238" width="384" height="32" rx="4" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.6"/>
          <text x="236" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="#fde047">タンデムOLED有機発光層（10年間ダークスポットゼロ！）</text>
          ${i(44,294,384,"WVTR &lt; 10⁻⁶ g/m²/day（厚さガラス封止の 1/50）",!0)}

          ${t(464,80,232,254,"TFEが切り拓く2026次世代構造","#7c3aed","#f8fafc")}
          <rect x="480" y="116" width="200" height="46" rx="7" fill="#ffffff" stroke="#ddd6fe"/>
          <text x="580" y="135" text-anchor="middle" font-size="9.6" font-weight="800" fill="#5b21b6">① 上にCOE(D141)を直描可能</text>
          <text x="580" y="152" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">偏光板レスの土台となる平坦面</text>

          <rect x="480" y="172" width="200" height="46" rx="7" fill="#ffffff" stroke="#bae6fd"/>
          <text x="580" y="191" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">② 上にY-OCTA(D148)を直描</text>
          <text x="580" y="208" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">外付けタッチ板が丸ごと不要に</text>

          <rect x="480" y="228" width="200" height="48" rx="7" fill="#ecfdf5" stroke="#10b981"/>
          <text x="580" y="248" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">③ 低温Spatial ALD (&lt;85℃)</text>
          <text x="580" y="265" text-anchor="middle" font-size="8.6" font-weight="600" fill="#047857">下層の有機ELを熱劣化ゼロで封止</text>
          ${i(478,294,204,"極薄・耐衝撃・10年超防湿気密",!0)}
        `,cards:[{label:"10⁻⁶の超気密",line1:"1m²に1日100万分の1g未満しか水を通さず",line2:"ガラス瓶並みの防湿をわずか10μmで達成"},{label:"ピンホール封殺",line1:"有機IJP層が微細ゴミを完全に埋め込み",line2:"上下ALD無機膜で水分侵入経路を完全遮断"},{label:"次世代統合の要",line1:"この極薄TFEの真上へCOE色フィルタや",line2:"Y-OCTAタッチ電極を直接積層できる"}]});case"lcd_mla_dome_extractor":return l({badge:"D143",title:"【2026+】OLED マイクロレンズアレイ MLA 光取り出しドーム層（+30%高輝度）",analogy:"ガラス内に閉じ込められていた75%の迷子光を「ミクロの凸レンズ海」で一斉救出！",accent:"#38bdf8",accentSoft:"#f0f9ff",body:`
          ${t(24,80,326,254,"❌ 平坦OLED（70–80%の光が内部全反射で消滅）","#e11d48","#fff1f2")}
          <rect x="44" y="168" width="286" height="46" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="44" y="214" width="286" height="28" rx="4" fill="#1e1b4b"/>
          <text x="187" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">OLED発光層（n ≈ 1.75）</text>
          <!-- Only steep center ray escapes -->
          <line x1="187" y1="212" x2="187" y2="116" stroke="#059669" stroke-width="2.6" marker-end="url(#d143-arrGreen)"/>
          <text x="187" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">脱出わずか 22%!</text>
          <!-- Oblique rays trapped by TIR -->
          <polyline points="187,212 126,168 78,212" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#d143-arrRed)"/>
          <polyline points="187,212 248,168 296,212" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#d143-arrRed)"/>
          <text x="187" y="264" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">臨界角超えの斜め光が横へ全反射消滅</text>
          ${i(44,294,286,"外部光取り出し効率 η_out ≈ 20〜25% 止まり",!1)}

          ${t(366,80,330,254,"✅ 2026 MLA 凸型マイクロレンズドーム配列","#0284c7","#ffffff")}
          <!-- Row of convex micro-lens domes on top of substrate -->
          <path d="M 386 176 Q 410 144 434 176 Q 458 144 482 176 Q 506 144 530 176 Q 554 144 578 176 Q 602 144 626 176 Q 650 144 676 176 L 676 214 L 386 214 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <rect x="386" y="214" width="290" height="28" rx="4" fill="#1e1b4b"/>
          <text x="531" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">OLED発光層（同じ電流・同じ発熱！）</text>
          <!-- Previously trapped oblique rays now exit cleanly upward! -->
          <polyline points="530,212 458,158 446,112" fill="none" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d143-arrBlue)"/>
          <line x1="530" y1="212" x2="530" y2="110" stroke="#059669" stroke-width="2.8" marker-end="url(#d143-arrGreen)"/>
          <polyline points="530,212 602,158 614,112" fill="none" stroke="#0284c7" stroke-width="2.6" marker-end="url(#d143-arrBlue)"/>
          <text x="531" y="264" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0369a1">全反射光を救出 → 電力ゼロ増で +30% 高輝度！</text>
          ${i(386,294,290,"ピーク輝度 +30% ＆ 斜め視野角 +30% 同時達成",!0)}
        `,cards:[{label:"75%の光ロス救出",line1:"平坦OLEDでは大半の光が全反射で消滅",line2:"曲面ドームが臨界角未満に変えて外へ放出"},{label:"電力・熱ゼロ増",line1:"電流を増やさず光学構造だけで明るくするため",line2:"バッテリー持ちもOLED焼付き寿命も悪化しない"},{label:"視野角も+30%拡大",line1:"六方最密の極小ドーム群（MLP/META）が",line2:"4軸斜め視角での明るさと色を美しく維持"}]});case"lcd_blue_pholed_hf":return l({badge:"D144",title:"【2026+】青色燐光 PHOLED／MR-TADF ハイパーフルオレッセンス 100% IQE",analogy:"OLED最後の壁「青色25%効率」を打ち破り、三重項75%も全部光に変える量子革命！",accent:"#3b82f6",accentSoft:"#eff6ff",body:`
          ${t(24,80,326,254,"❌ 従来の青色蛍光OLED（IQE 25%の壁）","#64748b","#f8fafc")}
          <!-- Singlet 25% -> Blue Photon; Triplet 75% -> Waste Heat -->
          <rect x="48" y="122" width="118" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
          <text x="107" y="142" text-anchor="middle" font-size="10" font-weight="900" fill="#1d4ed8">一重項 S₁ (25%)</text>
          <text x="107" y="159" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">→ 🔵 青色発光</text>

          <rect x="184" y="122" width="144" height="122" rx="8" fill="#fee2e2" stroke="#e11d48" stroke-width="1.8"/>
          <text x="256" y="158" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">三重項 T₁ (75%)</text>
          <text x="256" y="182" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">🔥 すべて熱へ消滅!</text>
          <text x="256" y="204" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">大電流必須→青色焼付き</text>
          <text x="256" y="224" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">黄変・高発熱の元凶</text>
          ${i(44,294,286,"赤・緑は100%なのに青だけ25%の宿命",!1)}

          ${t(366,80,330,254,"✅ 2026 青色PHOLED / MR-TADF ハイパー蛍光","#2563eb","#ffffff")}
          <!-- Jablonski RISC + FRET to narrowband ν-DABNA emitter -->
          <rect x="386" y="122" width="128" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="450" y="142" text-anchor="middle" font-size="9.8" font-weight="900" fill="#1e40af">一重項 S₁ (25%)</text>
          <text x="450" y="158" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">TADFアシストホスト</text>

          <rect x="386" y="206" width="128" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
          <text x="450" y="226" text-anchor="middle" font-size="9.8" font-weight="900" fill="#5b21b6">三重項 T₁ (75%)</text>
          <text x="450" y="242" text-anchor="middle" font-size="8.6" font-weight="700" fill="#6d28d9">熱活性化RISC汲上!</text>

          <!-- Upward RISC arrow -->
          <line x1="450" y1="204" x2="450" y2="172" stroke="#7c3aed" stroke-width="3" marker-end="url(#d144-arrPurple)"/>
          <text x="488" y="191" font-size="8.8" font-weight="900" fill="#6d28d9">RISC 100%</text>

          <!-- FRET arrow to ν-DABNA deep blue emitter -->
          <line x1="518" y1="145" x2="554" y2="168" stroke="#0284c7" stroke-width="2.8" marker-end="url(#d144-arrBlue)"/>
          <rect x="558" y="132" width="122" height="106" rx="10" fill="#1d4ed8" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="619" y="160" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">純青 462 nm</text>
          <text x="619" y="180" text-anchor="middle" font-size="9.2" font-weight="800" fill="#bae6fd">ν-DABNA / Ir錯体</text>
          <text x="619" y="200" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">IQE ≈ 100%!</text>
          <text x="619" y="220" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dbeafe">FWHM &lt; 20 nm 広色域</text>

          ${i(386,294,290,"青色効率最大4倍 → 白UI・青空焼付き＆発熱を根絶",!0)}
        `,cards:[{label:"75%の三重項を収穫",line1:"これまで熱になっていた三重項励起子を",line2:"Ir/Pt燐光やTADFのRISCで光へ完全変換"},{label:"純青FWHM&lt;20nm",line1:"ハイパーフルオレッセンス(ν-DABNA)なら",line2:"BT.2020級の鋭い純青色と高効率を両立"},{label:"OLED弱点の克服",line1:"白文字UIや青空ライブビュー長時間表示の",line2:"青色劣化・消費電力を劇的に引き下げる"}]});case"lcd_microled_gan_array":return l({badge:"D145",title:"【2026+】無機 GaN RGB MicroLED マストランスファー画素アレイ",analogy:"髪の毛1/10（10μm）の本物の無機LEDを数百万粒並べた「焼付き永久ゼロ・3,000nit究極画面」",accent:"#f43f5e",accentSoft:"#fff1f2",body:`
          ${t(24,80,412,254,"10 μm無機単結晶RGB MicroLEDチップ配列（開口10%・漆黒BM 90%）","#e11d48","#05080f")}
          <!-- Pitch-black light-absorbing matrix with glowing micro RGB chips -->
          ${[0,1,2].map(e=>[0,1,2,3].map(f=>{const r=56+f*92,x=122+e*54;return`
                    <rect x="${r}" y="${x}" width="76" height="40" rx="5" fill="#0f172a" stroke="#334155" stroke-width="1"/>
                    <rect x="${r+12}" y="${x+10}" width="12" height="20" rx="2" fill="#fb7185"/>
                    <rect x="${r+32}" y="${x+10}" width="12" height="20" rx="2" fill="#34d399"/>
                    <rect x="${r+52}" y="${x+10}" width="12" height="20" rx="2" fill="#38bdf8"/>
                    <rect x="${r+15}" y="${x+15}" width="6" height="10" fill="#ffffff" opacity="0.7"/>
                    <rect x="${r+35}" y="${x+15}" width="6" height="10" fill="#ffffff" opacity="0.7"/>
                    <rect x="${r+55}" y="${x+15}" width="6" height="10" fill="#ffffff" opacity="0.7"/>
                  `}).join("")).join("")}
          <text x="230" y="286" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fde047">周囲90%が超低反射ブラックマトリクス → 炎天下でも驚異の黒締まり!</text>
          ${i(44,298,372,"バックライト不要・液晶不要・有機劣化ゼロの最終形態",!0)}

          ${t(452,80,244,254,"LCD vs OLED vs 2026 MicroLED","#0284c7","#f8fafc")}
          <rect x="468" y="114" width="212" height="36" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="478" y="130" font-size="9.2" font-weight="800" fill="#0f172a">ピーク輝度：&gt; 3,000–5,000 nit</text>
          <text x="478" y="144" font-size="8.4" font-weight="600" fill="#475569">真夏の直射日光を圧倒するHDR輝度</text>

          <rect x="468" y="156" width="212" height="36" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="478" y="172" font-size="9.2" font-weight="800" fill="#0f172a">応答速度：&lt; 10 ナノ秒 (ns)</text>
          <text x="478" y="186" font-size="8.4" font-weight="600" fill="#475569">液晶の100万倍高速・−40℃残像ゼロ</text>

          <rect x="468" y="198" width="212" height="36" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="478" y="214" font-size="9.2" font-weight="800" fill="#0f172a">焼付き耐性：無機GaN 永久ゼロ</text>
          <text x="478" y="228" font-size="8.4" font-weight="600" fill="#475569">固定UI・ヒストグラム10万時間表示OK</text>

          <rect x="468" y="240" width="212" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
          <text x="478" y="256" font-size="9.2" font-weight="800" fill="#065f46">転写技術：LIFTレーザー一括転写</text>
          <text x="478" y="270" font-size="8.4" font-weight="600" fill="#047857">毎秒数万チップを超精密マストランスファー</text>
          ${i(466,294,216,"カメラ用リアモニターの到達点",!0)}
        `,cards:[{label:"無機半導体の最強性能",line1:"単結晶GaN/AlGaInP 10μm自発光チップで",line2:"3,000 nit超輝度・∞:1黒・10ns応答を実現"},{label:"焼付き永久ゼロ",line1:"有機材料を使わないため固定カメラUIや",line2:"グリッド線を何万時間出しても劣化なし"},{label:"極限環境オール対応",line1:"−40℃〜+100℃の広温度動作と90%黒枠で",line2:"極寒雪山から真夏砂漠まで完璧な視認性"}]});case"lcd_microled_cucu_bond":return l({badge:"D146",title:"【2026+】MicroLED画素直結 Cu-Cu ハイブリッドボンディング接続層",analogy:"ハンダを使わず銅と銅を原子レベルで直接くっつける「ソニーセンサー直伝の2μm直結」",accent:"#ea580c",accentSoft:"#fff7ed",body:`
          ${t(24,80,424,254,"2–5 μm ピッチ Cu-Cu 直接拡散ハイブリッド接合断面（ハンダ完全レス）","#ea580c","#ffffff")}
          <!-- Upper GaN MicroLED die wafer -->
          <rect x="44" y="114" width="384" height="44" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <text x="236" y="133" text-anchor="middle" font-size="10.2" font-weight="900" fill="#f8fafc">GaN MicroLED 発光ダイ層（R / G / B サブ画素）</text>
          <text x="236" y="149" text-anchor="middle" font-size="8.8" font-weight="700" fill="#7dd3fc">各サブ画素直下に超平坦 CMP 銅マイクロパッド</text>

          <!-- Upper SiO2 dielectric + Cu pads -->
          <rect x="44" y="158" width="384" height="24" fill="#e0f2fe" stroke="#0284c7"/>
          <!-- Bonding seam dashed line -->
          <line x1="36" y1="182" x2="436" y2="182" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 3"/>
          <text x="412" y="176" text-anchor="end" font-size="8.6" font-weight="900" fill="#e11d48">接合界面</text>
          <!-- Lower SiO2 dielectric -->
          <rect x="44" y="182" width="384" height="24" fill="#dbeafe" stroke="#0284c7"/>

          <!-- Direct Cu-Cu bonded pillars spanning across seam! -->
          ${[90,152,214,276,338].map(e=>`
              <rect x="${e}" y="158" width="28" height="48" rx="2" fill="url(#d146-copper)" stroke="#9a3412" stroke-width="1.5"/>
              <line x1="${e+14}" y1="164" x2="${e+14}" y2="200" stroke="#fef3c7" stroke-width="1.4" stroke-dasharray="2 2"/>
            `).join("")}

          <!-- Lower CMOS / LTPS Backplane -->
          <rect x="44" y="206" width="384" height="50" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="1.8"/>
          <text x="236" y="228" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">CMOS / LTPS 画素駆動バックプレーン回路</text>
          <text x="236" y="246" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a7f3d0">抵抗 &lt; 0.1 Ω / 銅直結熱伝導 κ ≈ 400 W/(m·K)</text>
          ${i(44,294,384,"ハンダ流出ショートを原理根絶 → 高PPI 3.2型MicroLEDを実現",!0)}

          ${t(464,80,232,254,"2ステップ低温接合プロセス","#0284c7","#f8fafc")}
          <rect x="480" y="116" width="200" height="62" rx="7" fill="#ffffff" stroke="#bae6fd"/>
          <text x="492" y="135" font-size="9.6" font-weight="800" fill="#0369a1">Step 1：常温 SiO₂ 親水接合</text>
          <text x="492" y="152" font-size="8.6" font-weight="600" fill="#334155">CMP原子平坦化した絶縁膜同士を</text>
          <text x="492" y="167" font-size="8.6" font-weight="600" fill="#334155">常温で隙間ゼロ仮固定</text>

          <rect x="480" y="188" width="200" height="62" rx="7" fill="#fff7ed" stroke="#f97316"/>
          <text x="492" y="207" font-size="9.6" font-weight="800" fill="#c2410c">Step 2：200℃ Cu膨張拡散結合</text>
          <text x="492" y="224" font-size="8.6" font-weight="600" fill="#334155">熱膨張したCuパッド同士が接触し</text>
          <text x="492" y="239" font-size="8.6" font-weight="600" fill="#334155">一体の単一銅配線へ完全金属融合</text>
          <text x="580" y="274" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">Exmor T積層センサー技術の水平展開</text>
          ${i(478,294,204,"2μm超微細ピッチ＆最強放熱パス",!0)}
        `,cards:[{label:"なぜハンダ不可？",line1:"2–5μmピッチではリフローハンダやACFが",line2:"隣へ流れ出してブリッジ短絡してしまう"},{label:"Cu-Cu原子融合",line1:"SiO₂常温接合＋200℃Cu膨張拡散で",line2:"ハンダゼロ・抵抗0.1Ω未満の一括直結"},{label:"ソニー技術の強み",line1:"Exmor RS/Tイメージセンサー量産で培った",line2:"Cu-Cuハイブリッド接合をディスプレイへ応用"}]});case"lcd_cop_folded_bezel":return l({badge:"D147",title:"【2026+】COP（Chip-on-Plastic）180°折返しポリイミド極狭ベゼル・ゼロ顎実装",analogy:"画面下端の太い黒いフチ（顎）を「180°裏へクルッと折り畳んで隠す」全画面マジック！",accent:"#d97706",accentSoft:"#fffbeb",body:`
          ${t(24,80,326,254,"❌ 従来ガラスCOG（硬く曲がらず顎5mm残存）","#64748b","#f8fafc")}
          <!-- Rigid flat glass with bottom DDIC chin -->
          <rect x="48" y="168" width="276" height="24" rx="3" fill="url(#d147-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="54" y="152" width="170" height="16" rx="2" fill="#0f172a"/>
          <text x="139" y="163" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8">有効表示エリア</text>
          <rect x="242" y="148" width="66" height="20" rx="3" fill="#334155" stroke="#0f172a"/>
          <text x="275" y="161" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">DDIC</text>
          <!-- Dimension bracket showing 5mm wasted chin -->
          <line x1="226" y1="210" x2="322" y2="210" stroke="#e11d48" stroke-width="2.4" marker-start="url(#d147-arrRed)" marker-end="url(#d147-arrRed)"/>
          <text x="274" y="230" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">太い下辺顎 ~5.0 mm</text>
          <text x="187" y="258" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">ボディ寸法の制約で3.2型以上に広げにくい</text>
          ${i(44,294,286,"硬質ガラスは曲げられず非表示領域が前面に露出",!1)}

          ${t(366,80,330,254,"✅ 2026 COP（ポリイミド180°U字折返し）","#d97706","#ffffff")}
          <!-- Active screen all the way to the right edge + 180° U-bend tucking DDIC behind! -->
          <rect x="392" y="132" width="234" height="20" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="509" y="145.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#38bdf8">画面表示が端ギリギリまで拡大 (+20%!)</text>
          <!-- Flexible polyimide substrate U-bend (R=0.6mm) -->
          <path d="M 392 156 L 634 156 A 24 24 0 0 1 634 204 L 460 204" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
          <!-- BPL Neutral-plane stress coat along bend -->
          <path d="M 634 150 A 30 30 0 0 1 634 210" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="4 2"/>
          <!-- COP DDIC tucked cleanly behind display -->
          <rect x="478" y="208" width="92" height="24" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <text x="524" y="224" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fde047">DDICを背面隠蔽!</text>
          ${n(658,180,560,258,1,"曲げ半径 R ≈ 0.6 mm","BPL中立面樹脂で断線ゼロ","#059669")}
          <text x="646" y="124" text-anchor="middle" font-size="9.4" font-weight="900" fill="#059669">極狭額縁 1.3mm</text>
          ${i(386,294,290,"同じカメラ外寸のまま 3.2型 → 3.5型級へ大画面化！",!0)}
        `,cards:[{label:"180°背面折りたたみ",line1:"柔軟なポリイミド基板にDDICを直載し",line2:"曲げ半径0.6mmで画面裏側へU字格納"},{label:"中立面BPL保護",line1:"曲げ応力ゼロの中立面に金属配線を合わせ",line2:"極小曲率でもクラック・断線を完全防止"},{label:"大画面カメラへの道",line1:"下辺ベゼルを5mm→1.3mmへ極限圧縮",line2:"同ボディ寸法のまま表示面積を約+20%拡大"}]});case"lcd_yocta_toe_mesh":return l({badge:"D148",title:"【2026+】封止上直描 Y-OCTA / TOE 薄膜メタルメッシュ・タッチ一体構造",analogy:"外付けタッチ板と糊を丸ごと捨て、封止膜の真上へ極細金属網を直接描く究極薄型化！",accent:"#14b8a6",accentSoft:"#f0fdfa",body:`
          ${t(24,80,326,254,"❌ 従来外付け（Add-on）タッチ積層（厚く重い）","#64748b","#f8fafc")}
          <rect x="46" y="118" width="282" height="24" rx="4" fill="url(#d148-glass)" stroke="#0284c7"/>
          <text x="187" y="134" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">カバーガラス</text>
          <rect x="46" y="146" width="282" height="20" rx="3" fill="#fef3c7" stroke="#d97706"/>
          <text x="187" y="160" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">光学OCA糊① (50–100μm)</text>
          <rect x="46" y="170" width="282" height="26" rx="3" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/>
          <text x="187" y="187" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">別体ITOタッチ基板フィルム (~100μm)</text>
          <rect x="46" y="200" width="282" height="20" rx="3" fill="#fef3c7" stroke="#d97706"/>
          <text x="187" y="214" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">光学OCA糊② (50μm)</text>
          <rect x="46" y="224" width="282" height="32" rx="4" fill="#1e293b"/>
          <text x="187" y="244" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">OLED + TFE 薄膜封止</text>
          ${i(44,294,286,"余分な支持板＆OCA 2層で +150〜200μm 厚い",!1)}

          ${t(366,80,330,254,"✅ 2026 Y-OCTA / TOE（TFE直上メタルメッシュ）","#0d9488","#ffffff")}
          <rect x="388" y="134" width="286" height="24" rx="4" fill="url(#d148-glass)" stroke="#0284c7"/>
          <text x="531" y="150" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">カバーガラス ＋ OCA 1層のみ！</text>
          <!-- Direct Ti/Al/Ti metal mesh patterned right onto TFE -->
          <rect x="388" y="166" width="286" height="26" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
          <text x="531" y="183" text-anchor="middle" font-size="9.6" font-weight="900" fill="#115e59">⚡ Ti/Al/Ti極細メタルメッシュ直描（&lt;5Ω/□）</text>
          <rect x="388" y="196" width="286" height="22" rx="3" fill="#bae6fd" stroke="#0284c7"/>
          <text x="531" y="211" text-anchor="middle" font-size="9" font-weight="800" fill="#075985">TFE 薄膜封止（10 μm）</text>
          <rect x="388" y="222" width="286" height="32" rx="4" fill="#1e293b"/>
          <text x="531" y="242" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">OLED発光層（画素間BPDL真上にメッシュ整列）</text>
          <text x="531" y="274" text-anchor="middle" font-size="9.4" font-weight="900" fill="#047857">積層厚 −150 μm / コスト −30% / 開口率損失 0%!</text>
          ${i(386,294,290,"低抵抗メッシュで240Hz高速タッチ＆軽量4軸化",!0)}
        `,cards:[{label:"外付けタッチ全廃",line1:"TFE薄膜封止の真上へ直接タッチ回路を形成",line2:"タッチ支持フィルムとOCA層を丸ごと削減"},{label:"Ti/Al/Ti極細金属網",line1:"シート抵抗&lt;5Ω/□（ITOの1/25以下）で",line2:"画素の隙間BPDL上を通るため光遮断ゼロ"},{label:"軽量・高画質化",line1:"総厚−150μm・コスト−30%・界面反射減で",line2:"4軸ヒンジ負担軽減とクリアな表示を両立"}]});case"lcd_piezo_local_haptics":return l({badge:"D149",title:"【2026+】画面裏 圧電（ピエゾ）局所ハプティクス触覚アクチュエータ",analogy:"タッチした指先だけに1ミリ秒で「物理ボタンのカチッ！」を返す極薄セラミック振動板",accent:"#eab308",accentSoft:"#fefce8",body:`
          ${t(24,80,396,254,"画面裏ツイン積層PZT＋真鍮シンバル変位拡大構造（PowerHap級）","#ca8a04","#ffffff")}
          <!-- Glass screen top -->
          <rect x="44" y="138" width="356" height="22" rx="4" fill="url(#d149-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="222" y="153" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0c4a6e">タッチパネル＋OLED表示面（局所曲げ振動伝播）</text>
          <!-- Finger touching left button zone -->
          <rect x="114" y="96" width="28" height="40" rx="14" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
          <text x="194" y="120" font-size="9.6" font-weight="900" fill="#c2410c">👆 「カチッ！」1ms 鋭いクリック感</text>
          <!-- Brass cymbal dome amplifying PZT lateral contraction into crisp Z click -->
          <polygon points="84,196 108,164 152,164 176,196" fill="url(#d149-gold)" stroke="#a16207" stroke-width="1.8"/>
          <rect x="92" y="196" width="76" height="24" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <text x="130" y="212" text-anchor="middle" font-size="9" font-weight="800" fill="#fef08a">積層PZT①</text>

          <polygon points="244,196 268,164 312,164 336,196" fill="url(#d149-gold)" stroke="#a16207" stroke-width="1.8"/>
          <rect x="252" y="196" width="76" height="24" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <text x="290" y="212" text-anchor="middle" font-size="9" font-weight="800" fill="#fef08a">積層PZT②</text>

          <!-- Stainless carrier plate -->
          <rect x="44" y="224" width="356" height="18" rx="3" fill="url(#d149-steel)" stroke="#475569"/>
          <text x="222" y="236.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e293b">ステンレス反力ベースキャリア ＋ 60V昇圧ピエゾドライバ</text>
          <text x="222" y="264" text-anchor="middle" font-size="9.4" font-weight="800" fill="#854d0e">逆圧電：触覚返答（&lt;1ms） ＆ 正圧電：強押し感圧センサ兼用!</text>
          ${i(44,294,356,"変位 10–35 μm / 発生力 &gt; 5 N / 静音無音ロケ対応",!0)}

          ${t(436,80,260,254,"応答波形：従来LRA vs ピエゾ(PZT)","#0284c7","#f8fafc")}
          <line x1="454" y1="168" x2="678" y2="168" stroke="#94a3b8" stroke-width="1.2"/>
          <!-- Sluggish LRA motor ringing -->
          <path d="M 458 168 L 486 168 Q 502 150 516 184 Q 530 144 546 190 Q 562 152 578 182 Q 594 160 610 174 L 668 168" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="4 2"/>
          <text x="580" y="136" text-anchor="middle" font-size="9.2" font-weight="800" fill="#64748b">従来LRA：立ち上がり 20ms（鈍い）</text>
          <!-- Crisp 1ms Piezo click pulse -->
          <polyline points="458,236 490,236 496,192 504,264 512,236 668,236" fill="none" stroke="#ca8a04" stroke-width="3.2"/>
          <text x="586" y="218" text-anchor="middle" font-size="9.8" font-weight="900" fill="#a16207">✅ ピエゾ：&lt;1.0 ms 単発クリック!</text>
          <text x="566" y="274" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">1/3 EVスライダー＆2段タッチシャッター</text>
          ${i(452,294,228,"暗所でも画面を見ず確かな指先クリック",!0)}
        `,cards:[{label:"1msの超俊敏クリック",line1:"従来モーター(20ms)の15倍速い1ms応答で",line2:"本物の物理スイッチそっくりの単発クリック感"},{label:"感圧＋触覚の1台2役",line1:"ピエゾ素子が押す力(正圧電)も同時検知し",line2:"誤タッチ防止の「強押しシャッター」を実現"},{label:"カメラ操作の革新",line1:"ISO/絞りタッチスライダーの1/3EV刻み感や",line2:"無音動画収録中の確かな操作フィードバック"}]});case"lcd_switchable_privacy_lc":return l({badge:"D150",title:"【2026+】電子視野角切替（ステルス／プライバシー ⇔ ワイド178°）液晶シャッター",analogy:"ボタン1つで「透明ブラインド」が立ち、正面だけ鮮明・左右からは真っ暗になるステルス画面！",accent:"#8b5cf6",accentSoft:"#f5f3ff",body:`
          ${t(24,80,326,254,"0 V OFF：ワイド共有モード（178° 広視野角）","#0284c7","#ffffff")}
          <!-- Display panel emitting wide 178° rays -->
          <rect x="52" y="226" width="270" height="22" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="187" y="241" text-anchor="middle" font-size="9.4" font-weight="800" fill="#7dd3fc">表示パネル本体</text>
          <!-- Transparent 0V LC louver layer -->
          <rect x="52" y="198" width="270" height="24" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="187" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">0V 液晶ルーバー（完全透明・無損失透過）</text>
          <!-- Wide emission fan arrows -->
          <line x1="187" y1="196" x2="78" y2="122" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d150-arrBlue)"/>
          <line x1="187" y1="196" x2="187" y2="112" stroke="#0284c7" stroke-width="3" marker-end="url(#d150-arrBlue)"/>
          <line x1="187" y1="196" x2="296" y2="122" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d150-arrBlue)"/>
          <text x="187" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0369a1">178° 全員で構図・色確認OK</text>
          ${i(44,294,286,"クライアント立会い・ハイ/ローアングル共有モード",!0)}

          ${t(366,80,330,254,"5 V ON：ステルス／プライバシーモード（±30°限定）","#7c3aed","#ffffff")}
          <rect x="394" y="226" width="274" height="22" rx="4" fill="#0f172a" stroke="#a855f7" stroke-width="1.6"/>
          <text x="531" y="241" text-anchor="middle" font-size="9.4" font-weight="800" fill="#d8b4fe">表示パネル本体</text>
          <!-- Active 5V dark vertical LC louver blades -->
          <rect x="394" y="198" width="274" height="24" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
          ${[414,438,462,486,510,534,558,582,606,630,650].map(e=>`<rect x="${e}" y="199" width="6" height="22" fill="#3b0764"/>`).join("")}
          <!-- Center passes cleanly; oblique ±45° rays blocked <2%! -->
          <line x1="531" y1="196" x2="531" y2="112" stroke="#7c3aed" stroke-width="3.2" marker-end="url(#d150-arrPurple)"/>
          <text x="531" y="106" text-anchor="middle" font-size="9.8" font-weight="900" fill="#5b21b6">正面の撮影者のみ鮮明 (±30°)</text>
          <line x1="486" y1="196" x2="436" y2="156" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="424" y="148" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">✕ 45°遮断(&lt;2%)</text>
          <line x1="576" y1="196" x2="626" y2="156" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="638" y="148" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">✕ 45°遮断(&lt;2%)</text>
          ${i(386,294,290,"切替 &lt;20ms：暗い劇場・舞台・夜間野生撮影の光漏れ撲滅",!0)}
        `,cards:[{label:"0V⇔5V電子切替",line1:"通常は完全透明で178°画質をそのまま通し",line2:"5V印加で20ms未満に縦液晶ルーバー起動"},{label:"斜め45°輝度&lt;2%",line1:"暗いコンサート・舞台・夜間動物撮影で",line2:"横の観客や動物へ漏れる画面光を完全遮断"},{label:"貼るフィルタ不要",line1:"物理覗き見防止シートの常時暗さから解放",line2:"カスタムボタン1押しでプロ現場へ即応"}]});default:return null}}function L(o){return b(o)??z(o)??u(o)??p(o)??$(o)}export{L as renderLcdHdSchematicSvg};
