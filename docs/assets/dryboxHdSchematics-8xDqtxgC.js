const k="'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', system-ui, -apple-system, sans-serif";function e(f){const l=f.badge.toLowerCase().replace(/[^a-z0-9]/g,""),[n,x,h]=f.cards,a=(d,g,y,m)=>{const w=d.accent||m;return`
      <g transform="translate(${g}, 356)">
        <rect x="0" y="0" width="222" height="102" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <rect x="0" y="0" width="222" height="27" rx="10" fill="${w}" fill-opacity="0.10"/>
        <rect x="0" y="18" width="222" height="9" fill="${w}" fill-opacity="0.10"/>
        <line x1="0" y1="27" x2="222" y2="27" stroke="${w}" stroke-opacity="0.22" stroke-width="1"/>
        <text x="10" y="18.5" font-size="11" font-weight="800" fill="${w}">${y} ${d.label}</text>
        <text x="10" y="54" font-size="10.0" font-weight="600" fill="#1e293b">${d.line1}</text>
        <text x="10" y="76" font-size="10.0" font-weight="600" fill="#334155">${d.line2}</text>
      </g>`},c=f.title.length>34?11.2:f.title.length>28?12.2:13.2,s=f.stepTag.length>16?8.3:9.2;return`<svg class="evf-hd-svg" data-drybox-hd="1" viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" style="font-family:${k};">
  <defs>
    <pattern id="${l}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="0.65" opacity="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <pattern id="${l}-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3" opacity="0.35"/>
    </pattern>
    <linearGradient id="${l}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
      <stop offset="50%" stop-color="#bae6fd" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="${l}-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="48%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
    <linearGradient id="${l}-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="${l}-copper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="50%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${l}-pem" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="${l}-mof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="${l}-uv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="${l}-heat" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="100%" stop-color="#f97316"/>
    </linearGradient>
    <marker id="${l}-arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="${l}-arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="${l}-arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="${l}-arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#059669"/>
    </marker>
    <marker id="${l}-arrPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed"/>
    </marker>
    <marker id="${l}-arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569"/>
    </marker>
    ${f.defsExtra||""}
  </defs>

  <!-- Outer sheet -->
  <rect x="0" y="0" width="720" height="470" rx="14" fill="#f8fafc"/>

  <!-- Zone 1: Editorial Header Banner -->
  <rect x="12" y="10" width="696" height="50" rx="11" fill="${f.accentSoft}" stroke="${f.accent}" stroke-opacity="0.34" stroke-width="1.2"/>
  <rect x="20" y="18" width="54" height="34" rx="8" fill="${f.accent}"/>
  <text x="47" y="40" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff">${f.badge}</text>
  <text x="84" y="32" font-size="${c}" font-weight="800" fill="#0f172a">${f.title}</text>
  <text x="84" y="51" font-size="10.2" font-weight="700" fill="${f.accent}">💡 たとえると：${f.analogy}</text>
  <rect x="554" y="16" width="146" height="22" rx="11" fill="#ffffff" stroke="${f.accent}" stroke-opacity="0.45" stroke-width="1"/>
  <text x="627" y="30.5" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f.accent}">${f.stepTag}</text>

  <!-- Zone 2: Ultra-HD Technical Artboard (696 x 278) -->
  <rect x="12" y="68" width="696" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <rect x="13" y="69" width="694" height="276" rx="11" fill="url(#${l}-grid)"/>
  ${f.body}

  <!-- Zone 3: 3-Column Beginner-to-Engineer Summary Cards -->
  ${a(n,12,"🔍",f.accent)}
  ${a(x,249,"⚙️","#0284c7")}
  ${a(h,486,"📸","#e11d48")}
</svg>`}function o(f,l,n,x,h,a,c="",s="#0f172a",d="start"){const g=d==="end"?n+12:d==="middle"?n:n-12,y=d==="end"?n-2:d==="middle"?n:n+2;return`
    <g>
      <polyline points="${f},${l} ${g},${x}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${f},${l} ${g},${x}" fill="none" stroke="${s}" stroke-width="1.5" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${f}" cy="${l}" r="3.4" fill="${s}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${g}" cy="${x}" r="9.0" fill="${s}" stroke="#ffffff" stroke-width="1.6"/>
      <text x="${g}" y="${x+3.5}" text-anchor="middle" font-size="10.0" font-weight="800" fill="#ffffff">${h}</text>
      <text x="${y}" y="${x+(c?-1:4)}" text-anchor="${d}" font-size="10.8" font-weight="800" fill="#0f172a">${a}</text>
      ${c?`<text x="${y}" y="${x+12.2}" text-anchor="${d}" font-size="9.5" font-weight="600" fill="#475569">${c}</text>`:""}
    </g>`}function r(f,l,n,x,h){const a=h?"#dcfce7":"#ffe4e6",c=h?"#16a34a":"#e11d48",s=h?"#14532d":"#881337",d=h?"✅":"❌";return`
    <g transform="translate(${f}, ${l})">
      <rect x="0" y="0" width="${n}" height="24" rx="12" fill="${a}" stroke="${c}" stroke-width="1.3"/>
      <text x="${n/2}" y="15.6" text-anchor="middle" font-size="10.2" font-weight="800" fill="${s}">${d} ${x}</text>
    </g>`}function t(f,l,n,x,h,a,c,s){return`
    <g transform="translate(${f}, ${l})">
      <rect x="0" y="0" width="${n}" height="${x}" rx="9" fill="#ffffff" stroke="${s}" stroke-width="1.4"/>
      <rect x="0" y="0" width="${n}" height="21" rx="9" fill="${s}" fill-opacity="0.12"/>
      <rect x="0" y="13" width="${n}" height="8" fill="${s}" fill-opacity="0.12"/>
      <text x="${n/2}" y="14.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="${s}">${h}</text>
      <text x="${n/2}" y="${x*.62}" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f172a">${a}</text>
      <text x="${n/2}" y="${x-8}" text-anchor="middle" font-size="9.2" font-weight="600" fill="#475569">${c}</text>
    </g>`}function i(f,l,n,x,h,a,c){return`
    <g transform="translate(${f}, ${l})">
      <rect x="0" y="0" width="${n}" height="${x}" rx="10" fill="${c}" stroke="${a}" stroke-width="1.5"/>
      <rect x="0" y="0" width="${n}" height="26" rx="10" fill="${a}"/>
      <rect x="0" y="18" width="${n}" height="8" fill="${a}"/>
      <text x="${n/2}" y="17.5" text-anchor="middle" font-size="11.0" font-weight="800" fill="#ffffff">${h}</text>
    </g>`}function b(f){switch(f){case"db_door_alu_frame":return e({badge:"DB01",stepTag:"A6063-T5 / 平面度 ≤0.25mm",title:"CNCアルミ押出ドアフレーム ＆ フラッシュハンドル断面構造",analogy:"絶対にねじれない特注アルミの額縁で、ガラスとパッキンを360°密着",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: Hollow Box Extrusion Cross-Section -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="320" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="160" y="21" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">中空ボックス断面 ＆ 一体フラッシュハンドル（水平断面）</text>
            <!-- Hollow aluminum extrusion profile -->
            <path d="M 38 66 L 210 66 L 210 112 L 246 112 L 246 156 L 178 156 L 178 140 L 194 140 L 194 112 L 38 112 Z" fill="url(#db01-dark)" stroke="#0f172a" stroke-width="1.6"/>
            <!-- Hollow closed cells -->
            <rect x="52" y="76" width="60" height="26" rx="3" fill="#ffffff" stroke="#64748b"/>
            <rect x="122" y="76" width="64" height="26" rx="3" fill="#ffffff" stroke="#64748b"/>
            <!-- Glass inset inside rebate -->
            <rect x="38" y="114" width="108" height="22" rx="2" fill="url(#db01-glass)" stroke="#0284c7" stroke-width="1.4"/>
            <text x="92" y="129" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">強化ガラス 4mm</text>
            <!-- Flush finger recess -->
            <path d="M 218 112 Q 230 132 214 148" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="3 2"/>
            <text x="252" y="136" font-size="9.5" font-weight="800" fill="#0284c7">指掛かり溝</text>
            <text x="252" y="149" font-size="8.8" font-weight="600" fill="#475569">突起ゼロ安全</text>
            <!-- EPDM gasket behind frame -->
            <rect x="50" y="140" width="90" height="14" rx="4" fill="#334155"/>
            <text x="95" y="150.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">気密パッキン密着面</text>
            ${o(82,88,72,192,1,"中空閉断面リブ","ねじり剛性 4倍超","#0f172a")}
            ${o(158,76,210,192,2,"15µm 硬質アルマイト","手汗腐食＆傷防止","#0284c7")}
            <text x="160" y="236" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">45°マイター角＋SUS304内部L字キー圧入で20年反りゼロ</text>
          </g>

          <!-- Right: Torsion Comparison -->
          <g transform="translate(362, 82)">
            ${i(0,0,330,118,"✅ 中空押出アルミ枠（本機 DB01）","#16a34a","#f0fdf4")}
            <rect x="20" y="42" width="136" height="58" rx="4" fill="none" stroke="#1e293b" stroke-width="6"/>
            <line x1="18" y1="42" x2="158" y2="42" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 2"/>
            <text x="172" y="56" font-size="10.2" font-weight="800" fill="#14532d">片手開閉でも対角が浮かない</text>
            <text x="172" y="74" font-size="9.4" font-weight="600" fill="#166534">平面度 ≤ 0.25mm/m 維持</text>
            <text x="172" y="92" font-size="9.4" font-weight="600" fill="#166534">→ 全周パッキン圧縮が均一!</text>

            ${i(0,130,330,120,"❌ 従来の薄い折曲鉄板・樹脂枠","#e11d48","#fff1f2")}
            <polygon points="24,174 152,166 156,228 20,232" fill="none" stroke="#9f1239" stroke-width="4" stroke-dasharray="4 2"/>
            <text x="172" y="184" font-size="10.2" font-weight="800" fill="#881337">長年の開閉で角が歪む</text>
            <text x="172" y="202" font-size="9.4" font-weight="600" fill="#9f1239">パッキンに 1mm の隙間発生</text>
            <text x="172" y="220" font-size="9.4" font-weight="600" fill="#9f1239">→ 外の湿気が常時流入!</text>
          </g>
        `,cards:[{label:"核心構造",line1:"A6063-T5 中空ボックス押出枠",line2:"SUS304 L字コーナーキー圧入"},{label:"物理的メリット",line1:"片手で引いてもねじり歪みゼロ",line2:"突起ゼロの一体型フラッシュ溝"},{label:"カメラを守る意味",line1:"扉の反り＝気密崩壊の最大原因",line2:"20年間スキマゼロ密閉を土台支え"}]});case"db_door_lowe_glass":return e({badge:"DB02",stepTag:"UV-400 ≥99.5% / Low-E",title:"Low-E 銀スパッタ遮熱 ＋ UV-400カット強化ガラスの波長選択光学",analogy:"見える光だけスッと通し、夏の熱線とゴムを痛める紫外線を鏡のように弾く盾",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Cross-section of 4mm Tempered Glass + Low-E Ag Stack -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="440" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="220" y="21" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">波長別スペクトル遮断メカニズム（左：部屋外 → 右：防湿庫内）</text>

            <!-- Tempered Glass Slab -->
            <rect x="196" y="42" width="46" height="176" rx="4" fill="url(#db02-glass)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="219" y="134" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e" transform="rotate(-90 219 134)">熱強化ガラス 4.0mm</text>
            <!-- Low-E Silver Sputter Coating on inner face -->
            <rect x="242" y="44" width="7" height="172" fill="#cbd5e1" stroke="#475569"/>
            <!-- UV-400 Blocking Film -->
            <rect x="189" y="44" width="7" height="172" fill="#7c3aed" fill-opacity="0.45" stroke="#6d28d9"/>

            <!-- Ray 1: UV-A / UV-B (<=400nm) Blocked! -->
            <line x1="28" y1="74" x2="184" y2="74" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#db02-arrPurple)"/>
            <text x="34" y="66" font-size="9.8" font-weight="800" fill="#6d28d9">紫外線 UV (280–400nm)</text>
            <text x="150" y="90" font-size="9.2" font-weight="800" fill="#e11d48">99.5% 遮断!</text>

            <!-- Ray 2: Visible Light (400-700nm) Passes cleanly! -->
            <line x1="28" y1="130" x2="412" y2="130" stroke="#059669" stroke-width="3.0" marker-end="url(#db02-arrGreen)"/>
            <text x="34" y="122" font-size="9.8" font-weight="800" fill="#047857">可視光 (400–700nm)</text>
            <text x="276" y="122" font-size="9.8" font-weight="800" fill="#047857">クリア透過（機材を確認）</text>

            <!-- Ray 3: Long-wave Thermal IR Reflected by Low-E Ag! -->
            <polyline points="28,176 238,176 92,208" fill="none" stroke="#e11d48" stroke-width="2.8" marker-end="url(#db02-arrRed)"/>
            <text x="34" y="168" font-size="9.8" font-weight="800" fill="#be123c">熱線 赤外線 IR (＞2500nm)</text>
            <text x="268" y="182" font-size="9.5" font-weight="800" fill="#be123c">Low-E 銀層が反射!</text>
            <text x="268" y="196" font-size="8.8" font-weight="600" fill="#475569">庫内への輻射熱を遮断</text>

            <text x="220" y="236" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">表面圧縮応力 ≈ 100 MPa の熱強化ガラスで耐衝撃性は通常ガラスの 4–5 倍</text>
          </g>

          <!-- Right: KPI Stack -->
          <g transform="translate(480, 82)">
            ${t(0,0,212,76,"紫外線 UV-400 遮断率","≥ 99.5%","ゴムグリップ・本革の劣化防止","#7c3aed")}
            ${t(0,87,212,76,"Low-E 放射率 ε","≤ 0.08","熱貫流率を大幅カット・防露","#e11d48")}
            ${t(0,174,212,76,"熱強化ガラス強度","4〜5×","耐衝撃・飛散抑制安全ガラス","#0284c7")}
          </g>
        `,cards:[{label:"Low-E の正体",line1:"真空スパッタ極薄 銀(Ag)多層膜",line2:"可視光は通し熱波(IR)だけ反射"},{label:"UV-400 防御",line1:"UV-A/B を 99.5% 以上カット",line2:"ゴム硬化・レンズ鏡筒退色を阻止"},{label:"結露への貢献",line1:"日射・暖房による庫内温度乱れを",line2:"ガラス扉面でシャットアウト!"}]});case"db_door_ar_esd_coat":return e({badge:"DB03",stepTag:"AR <0.8% / ITO ≤10⁸Ω",title:"博物館級 低反射AR ＆ 透明導電ITO帯電防止コート（二重ナノ薄膜）",analogy:"顔が映らない美術館ガラス＋ホコリを跳ね返す透明な静電気の逃げ道",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Left: Optical Destructive Interference (AR) -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="324" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="162" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">① 光学干渉 ARコート（反射率 4% → 0.8%未満）</text>
            <!-- Layers -->
            <rect x="28" y="138" width="268" height="22" fill="#bae6fd" stroke="#0284c7"/>
            <text x="162" y="153" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">SiO₂ / Nb₂O₅ 多層AR膜（膜厚 λ/4）</text>
            <rect x="28" y="160" width="268" height="44" fill="url(#db03-glass)" stroke="#0284c7"/>
            <text x="162" y="186" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0c4a6e">強化ガラス母材</text>
            <!-- Incoming ray -->
            <line x1="62" y1="44" x2="128" y2="138" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db03-arrBlue)"/>
            <!-- Reflected waves cancelling out -->
            <path d="M 128 138 Q 144 104 160 88 Q 176 72 192 50" fill="none" stroke="#e11d48" stroke-width="2.0"/>
            <path d="M 148 160 Q 164 126 180 100 Q 196 84 212 58" fill="none" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="4 2"/>
            <rect x="194" y="42" width="112" height="42" rx="7" fill="#dcfce7" stroke="#16a34a"/>
            <text x="250" y="59" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">逆位相で打ち消し!</text>
            <text x="250" y="74" text-anchor="middle" font-size="9.0" font-weight="700" fill="#166534">ギラつき 1/5 以下</text>
            ${r(46,214,232,"庫内の愛機が美術館のように鮮明",!0)}
          </g>

          <!-- Right: Transparent ESD-ITO Static Bleed -->
          <g transform="translate(366, 82)">
            <rect x="0" y="0" width="326" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="163" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">② 透明導電ITO膜（静電気＆ホコリ吸塵ブロック）</text>
            <!-- ITO layer + perimeter gold busbar -->
            <rect x="30" y="88" width="236" height="26" rx="4" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.6"/>
            <text x="148" y="105" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">透明ITO導電膜 (R_s ≤ 10⁸ Ω/sq)</text>
            <!-- Static charges flowing to right busbar -> ground -->
            <circle cx="62" cy="70" r="8" fill="#f59e0b"/>
            <text x="62" y="73.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">−</text>
            <circle cx="122" cy="70" r="8" fill="#f59e0b"/>
            <text x="122" y="73.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">−</text>
            <line x1="72" y1="101" x2="254" y2="101" stroke="#059669" stroke-width="2.4" marker-end="url(#db03-arrGreen)"/>
            <!-- Busbar + BeCu spring -->
            <rect x="266" y="74" width="28" height="54" rx="4" fill="#eab308" stroke="#854d0e"/>
            <text x="280" y="104" text-anchor="middle" font-size="8.5" font-weight="800" fill="#422006" transform="rotate(-90 280 104)">銀バス</text>
            <line x1="280" y1="128" x2="280" y2="174" stroke="#059669" stroke-width="2.4" marker-end="url(#db03-arrGreen)"/>
            <text x="240" y="188" font-size="9.5" font-weight="800" fill="#047857">筐体アースへ安全逃がし</text>
            <!-- Dust particles repelled -->
            <circle cx="72" cy="148" r="5" fill="#64748b"/>
            <circle cx="104" cy="162" r="4" fill="#64748b"/>
            <path d="M 80 144 Q 112 128 142 152" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
            <text x="42" y="182" font-size="9.4" font-weight="700" fill="#334155">帯電しない＝ホコリが張り付かない!</text>
            ${r(44,214,238,"IEC 61340-5-1 ESD安全基準クリア",!0)}
          </g>
        `,cards:[{label:"低反射 AR膜",line1:"SiO₂/Nb₂O₅ 干渉コート",line2:"片面反射率 4% → 0.8% 未満"},{label:"帯電防止 ITO",line1:"表面抵抗 ≤ 10⁸ Ω/sq 拡散帯",line2:"銀バス＋バネ接点でアース放電"},{label:"撮影者への恩恵",line1:"冬にクロスで拭いても静電ゼロ",line2:"チリ・カビ胞子の吸着を根本防止"}]});case"db_magnetic_epdm_gasket":return e({badge:"DB04",stepTag:"無硫黄EPDM / 2重リップ",title:"マグネット内蔵 デュアルリップEPDM気密パッキン断面",analogy:"冷蔵庫の磁気ドアシールを2重迷路にした「湿気シャットアウトの門番」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Magnified Cross-Section of Magnetic Dual-Lip Gasket -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="410" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="205" y="21" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">ドア閉鎖時の磁力圧着＆2重リップ気密断面図</text>
            <!-- Steel Cabinet Flange (Right) -->
            <rect x="292" y="42" width="36" height="174" rx="3" fill="url(#db04-steel)" stroke="#475569" stroke-width="1.4"/>
            <text x="310" y="130" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b" transform="rotate(-90 310 130)">SPCC鋼板フランジ</text>
            <!-- Aluminum Door Frame (Left) -->
            <rect x="52" y="42" width="44" height="174" rx="3" fill="url(#db04-dark)" stroke="#0f172a"/>
            <text x="74" y="130" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc" transform="rotate(-90 74 130)">アルミドア枠</text>
            <!-- EPDM Hollow Bellows Body -->
            <path d="M 96 76 L 198 64 L 290 64 L 290 116 L 198 116 L 198 144 L 290 144 L 290 184 L 96 184 Z" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
            <!-- Hollow Air Cushion Chamber -->
            <rect x="116" y="92" width="66" height="72" rx="8" fill="#f1f5f9" stroke="#64748b"/>
            <text x="149" y="132" text-anchor="middle" font-size="9.0" font-weight="800" fill="#334155">中空クッション</text>
            <!-- Embedded Ferrite Magnet Strip -->
            <rect x="212" y="72" width="66" height="36" rx="4" fill="#dc2626" stroke="#7f1d1d"/>
            <text x="245" y="94" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">フェライト磁石</text>
            <!-- Magnetic Pull Arrows -->
            <line x1="278" y1="84" x2="296" y2="84" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#db04-arrAmber)"/>
            <line x1="278" y1="98" x2="296" y2="98" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#db04-arrAmber)"/>
            <!-- Blocked humid air arrow from outside -->
            <path d="M 244 36 L 244 58" stroke="#0284c7" stroke-width="2.5" marker-end="url(#db04-arrBlue)"/>
            <text x="190" y="49" font-size="9.2" font-weight="800" fill="#0284c7">外気の湿気</text>
            <text x="348" y="88" font-size="9.4" font-weight="800" fill="#dc2626">第1主リップ</text>
            <text x="348" y="168" font-size="9.4" font-weight="800" fill="#059669">第2補助リップ</text>
            <text x="205" y="236" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">無硫黄・プラチナ硬化配合のため金属接点を黒ずませるガス発生ゼロ</text>
          </g>

          <!-- Right: Material & Performance Comparison -->
          <g transform="translate(452, 82)">
            ${t(0,0,240,76,"水蒸気侵入低減","−65%","従来単リップ比の気密改善","#0284c7")}
            ${t(0,87,240,76,"加硫アウトガス","無硫黄","銀/金レンズ接点の硫化黒化ゼロ","#16a34a")}
            ${t(0,174,240,76,"全周圧着方式","360°磁力","段差を中空蛇腹が自動追従吸収","#d97706")}
          </g>
        `,cards:[{label:"2重リップ迷路",line1:"主リップ＋補助リップの二重壁",line2:"湿気拡散距離を2倍以上に延長"},{label:"無硫黄エラストマー",line1:"安価な硫黄加硫ゴムを不使用",line2:"電子接点の腐食・白濁をゼロ化"},{label:"省エネ効果",line1:"外気漏れが極小だからこそ",line2:"平均0.5–1.5Wの超省エネが実現!"}]});case"db_concealed_damp_hinge":return e({badge:"DB05",stepTag:"180°開閉 / 油圧ソフトクローズ",title:"180°多関節コンシールド ＆ 油圧ロータリーダンパー丁番",analogy:"高級キッチンのように「スゥーッ…ピタッ」と無衝撃で閉まる蝶番",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: 7-Bar Articulated Kinematics + Hydraulic Damper -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">7節多関節リンク ＆ 油圧ロータリーダンパー減衰軌道</text>
            <!-- Cabinet corner -->
            <rect x="44" y="130" width="76" height="72" rx="4" fill="url(#db05-steel)" stroke="#475569"/>
            <text x="82" y="170" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">本体側カップ</text>
            <!-- Articulated scissor links -->
            <line x1="94" y1="138" x2="176" y2="96" stroke="#0f172a" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="94" y1="158" x2="188" y2="112" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Hydraulic Damper Cylinder -->
            <circle cx="136" cy="128" r="16" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
            <text x="136" y="131" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">OIL</text>
            <!-- Door Swing Arc 0 -> 180 deg -->
            <path d="M 192 174 A 96 96 0 0 0 186 56" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#db05-arrBlue)"/>
            <!-- Soft close zone highlight (0-25 deg) -->
            <path d="M 206 168 A 96 96 0 0 0 232 132" fill="none" stroke="#16a34a" stroke-width="5.5" opacity="0.7"/>
            <text x="234" y="84" font-size="10.0" font-weight="800" fill="#0284c7">最大 180° 開口</text>
            <text x="234" y="98" font-size="8.8" font-weight="600" fill="#475569">大型望遠も干渉ゼロ</text>
            <text x="238" y="156" font-size="9.6" font-weight="800" fill="#15803d">25°以下で油圧減速</text>
            <text x="238" y="170" font-size="8.8" font-weight="600" fill="#166534">ソフトクローズ領域</text>
            <text x="178" y="232" text-anchor="middle" font-size="9.4" font-weight="700" fill="#475569">閉鎖時は外から一切見えない完全コンシールド（隠蔽）構造</text>
          </g>

          <!-- Right: Shock Acceleration Graph -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="148" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">閉扉時の棚上ショック加速度 比較</text>
            <line x1="36" y1="186" x2="274" y2="186" stroke="#64748b" stroke-width="1.2"/>
            <line x1="36" y1="42" x2="36" y2="186" stroke="#64748b" stroke-width="1.2"/>
            <!-- Conventional Slam Spike -->
            <path d="M 42 184 L 116 184 L 128 54 L 142 184 L 154 148 L 166 184 L 268 184" fill="none" stroke="#e11d48" stroke-width="2.4"/>
            <text x="146" y="64" font-size="9.5" font-weight="800" fill="#be123c">従来丁番：バタン! 衝撃大</text>
            <text x="146" y="78" font-size="8.6" font-weight="600" fill="#9f1239">IBIS・レンズ転がり危険</text>
            <!-- Hydraulic Soft Close Flat Curve -->
            <path d="M 42 184 Q 130 180 180 174 Q 220 180 268 184" fill="none" stroke="#16a34a" stroke-width="3.2"/>
            <text x="128" y="164" font-size="9.8" font-weight="800" fill="#15803d">本機：衝撃 90% 以上カット!</text>
            ${r(34,206,228,"10万回開閉試験・扉垂れ下がりゼロ",!0)}
          </g>
        `,cards:[{label:"7節コンシールド",line1:"閉鎖時は金具が外から見えない",line2:"180°全開で長玉出し入れ快適"},{label:"油圧ソフトクローズ",line1:"25°以下でシリコーン粘性減速",line2:"τ = c·ω で勢いを優しく吸収"},{label:"光学機材保護",line1:"扉を閉めるショック振動を90%減",line2:"IBISユニットやレンズのズレ防止"}]});case"db_biometric_fingerprint_pad":return e({badge:"DB06",stepTag:"508 dpi 3D生体 + NFC",title:"静電容量式3D生体指紋 ＆ ISO 14443 NFCスマート認証モジュール",analogy:"鍵探しゼロ！0.3秒で「生きている本物の指」だけを見抜くスマート解錠",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          <!-- Left: Sub-dermal Capacitive + RF Liveness Diagram -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">表皮凹凸（静電容量）＋ 真皮RF生体検知の二重チェック</text>
            <!-- Finger skin ridges -->
            <path d="M 52 52 Q 178 36 304 52 L 304 92 Q 286 106 270 92 Q 252 108 234 92 Q 216 108 198 92 Q 180 108 162 92 Q 144 108 126 92 Q 108 108 90 92 Q 72 106 52 92 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.4"/>
            <text x="178" y="72" text-anchor="middle" font-size="10.0" font-weight="800" fill="#9a3412">生きている指の真皮層（微弱RF生体信号あり）</text>
            <!-- Gold bezel + protective sapphire coat -->
            <rect x="46" y="114" width="264" height="12" fill="#eab308" stroke="#854d0e"/>
            <!-- Semiconductor capacitive sensor array -->
            <rect x="46" y="126" width="264" height="32" rx="3" fill="#1e293b"/>
            ${[70,106,142,178,214,250,286].map(l=>`<rect x="${l-10}" y="131" width="20" height="22" rx="2" fill="#6366f1"/>`).join("")}
            <!-- Electric field lines -->
            <line x1="126" y1="100" x2="126" y2="126" stroke="#22c55e" stroke-width="2" stroke-dasharray="2 2"/>
            <line x1="162" y1="100" x2="162" y2="126" stroke="#22c55e" stroke-width="2" stroke-dasharray="2 2"/>
            <line x1="198" y1="100" x2="198" y2="126" stroke="#22c55e" stroke-width="2" stroke-dasharray="2 2"/>
            ${o(178,142,178,192,1,"508 dpi 半導体アレイ","山と谷の距離差を容量マップ化","#4f46e5","middle")}
            <text x="178" y="236" text-anchor="middle" font-size="9.4" font-weight="700" fill="#4338ca">シリコン偽造指紋や写真コピーは真皮RF反応ゼロで完全ブロック!</text>
          </g>

          <!-- Right: Local Secure Element + NFC Multi-User -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="148" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ローカル暗号照合 ＆ NFCマルチユーザー</text>
            ${t(14,34,128,72,"認証スピード","< 0.3 秒","触れるだけで即解錠","#4f46e5")}
            ${t(154,34,128,72,"登録キャパ","20指+10NFC","スタジオ共有も安心","#0284c7")}
            <rect x="14" y="120" width="268" height="62" rx="8" fill="#eef2ff" stroke="#6366f1"/>
            <text x="148" y="139" text-anchor="middle" font-size="10.2" font-weight="800" fill="#312e81">🔒 Secure Element 機内完結保存</text>
            <text x="148" y="156" text-anchor="middle" font-size="9.2" font-weight="600" fill="#4338ca">指紋データはクラウドへ一切送信しないため</text>
            <text x="148" y="170" text-anchor="middle" font-size="9.2" font-weight="600" fill="#4338ca">生体情報漏洩リスクゼロ・オフライン動作OK</text>
            ${r(28,200,240,"NFCタッチ開閉ログ（誰がいつ開閉か記録）",!0)}
          </g>
        `,cards:[{label:"生体検知技術",line1:"508 dpi 静電容量＋真皮RF判定",line2:"誤認識率 FAR < 0.001%"},{label:"プライバシー安全",line1:"内蔵セキュアエレメント完結照合",line2:"外部サーバーへ指紋データ不送信"},{label:"現場での便利さ",line1:"鍵を探すストレスゼロで0.3秒開錠",line2:"スタジオ複数スタッフはNFC管理"}]});case"db_solenoid_deadbolt_lock":return e({badge:"DB07",stepTag:"待機 0W / 非常2系統救済",title:"双安定電磁ソレノイド錠 ＆ 停電フェイルセキュア非常解錠構造",analogy:"動く一瞬だけ電気を使い、ロック中は磁石で0W保持する二重のカンヌキ",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Bi-Stable Latching Solenoid Mechanism -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="420" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="210" y="21" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">双安定（バイステーブル）ラッチングソレノイド動作図</text>
            <!-- Solenoid coil housing -->
            <rect x="44" y="64" width="136" height="80" rx="8" fill="#1e293b" stroke="#0f172a"/>
            <!-- Copper windings -->
            ${[58,76,94,112,130,148].map(l=>`<rect x="${l}" y="72" width="12" height="64" rx="2" fill="url(#db07-copper)"/>`).join("")}
            <!-- Permanent magnet holder -->
            <rect x="26" y="78" width="18" height="52" rx="3" fill="#dc2626"/>
            <text x="35" y="108" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff" transform="rotate(-90 35 108)">磁石</text>
            <!-- Hardened SUS304 Deadbolt Pin -->
            <rect x="180" y="88" width="124" height="32" rx="4" fill="url(#db07-steel)" stroke="#334155" stroke-width="1.5"/>
            <text x="242" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">SUS304 硬化カンヌキ</text>
            <!-- Door Strike Plate -->
            <rect x="304" y="54" width="26" height="100" rx="3" fill="#475569"/>
            <rect x="304" y="84" width="20" height="40" fill="#ffffff" stroke="#334155"/>
            <!-- Pulse Arrow -->
            <line x1="200" y1="68" x2="280" y2="68" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db07-arrBlue)"/>
            <text x="240" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">80ms パルスのみ通電</text>
            <!-- Emergency Mechanical Key + USB-C Jump below -->
            <rect x="44" y="168" width="166" height="58" rx="8" fill="#fffbeb" stroke="#d97706"/>
            <text x="127" y="187" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">🔑 隠し機械ディンプル錠</text>
            <text x="127" y="205" text-anchor="middle" font-size="8.8" font-weight="600" fill="#78350f">完全無電源でも手動解錠可能</text>
            <rect x="224" y="168" width="168" height="58" rx="8" fill="#eff6ff" stroke="#2563eb"/>
            <text x="308" y="187" text-anchor="middle" font-size="9.8" font-weight="800" fill="#1e40af">⚡ 外部USB-C 5V給電口</text>
            <text x="308" y="205" text-anchor="middle" font-size="8.8" font-weight="600" fill="#1d4ed8">モバイル電池で緊急指紋解錠</text>
          </g>

          <!-- Right: Security KPIs -->
          <g transform="translate(460, 82)">
            ${t(0,0,232,76,"施錠待機電力","0.00 W","永久磁石保持・コイル発熱ゼロ","#16a34a")}
            ${t(0,87,232,76,"停電時セキュリティ","施錠維持","フェイルセキュアで盗難防止","#4f46e5")}
            ${t(0,174,232,76,"非常開錠ルート","2系統冗長","物理キー ＋ 外部USB-C給電","#d97706")}
          </g>
        `,cards:[{label:"0Wラッチ機構",line1:"開閉の 80ms だけ電流パルス",line2:"常時発熱しないから庫内温度安定"},{label:"防犯フェイルセキュア",line1:"コンセントを抜かれても施錠保持",line2:"高価なレンズ資産をしっかり防御"},{label:"閉じ込めゼロ設計",line1:"万一の完全放電・故障時でも",line2:"物理ディンプル鍵＆USB-Cで救済"}]});case"db_eink_touch_bezel":return e({badge:"DB08",stepTag:"双安定 E-Ink / 停電時保持",title:"電子ペーパー（E-Ink）常時表示 ＋ 完全フラット静電タッチ操作部",analogy:"寝室でも眩しくなく、コンセントを抜いても文字が消えない紙のような計器",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- Top: Realistic Front Bezel Mockup -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="668" height="108" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.6"/>
            <!-- E-Ink Paper Window -->
            <rect x="20" y="16" width="380" height="76" rx="8" fill="#e8edf2" stroke="#64748b" stroke-width="1.4"/>
            <line x1="210" y1="24" x2="210" y2="84" stroke="#94a3b8" stroke-width="1.2"/>
            <!-- Upper Zone Readout -->
            <text x="34" y="34" font-size="9.5" font-weight="800" fill="#475569">UPPER CAMERA ZONE</text>
            <text x="34" y="64" font-size="24" font-weight="900" fill="#0f172a">40.2%</text>
            <text x="130" y="54" font-size="11.5" font-weight="800" fill="#0284c7">22.4°C</text>
            <text x="130" y="72" font-size="9.2" font-weight="700" fill="#059669">露点余裕 +14.2°C</text>
            <!-- Lower Zone Readout -->
            <text x="224" y="34" font-size="9.5" font-weight="800" fill="#475569">LOWER CINE / ARCHIVE</text>
            <text x="224" y="64" font-size="24" font-weight="900" fill="#0f172a">35.0%</text>
            <text x="320" y="54" font-size="11.5" font-weight="800" fill="#0284c7">21.9°C</text>
            <text x="320" y="72" font-size="9.2" font-weight="700" fill="#059669">VOC: 98 清浄</text>
            <!-- 4 Capacitive Touch Rings -->
            ${[{x:446,lbl:"RH −"},{x:506,lbl:"RH +"},{x:566,lbl:"LED"},{x:626,lbl:"BOOST"}].map(l=>`
              <circle cx="${l.x}" cy="54" r="21" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="${l.x}" y="58" text-anchor="middle" font-size="9.8" font-weight="800" fill="#e0f2fe">${l.lbl}</text>
            `).join("")}
          </g>

          <!-- Bottom: Microcapsule Electrophoresis Principle -->
          <g transform="translate(26, 202)">
            <rect x="0" y="0" width="424" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="212" y="20" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">電気泳動マイクロカプセル原理（画面維持＝0 W！）</text>
            <rect x="30" y="36" width="364" height="14" fill="#bae6fd" stroke="#0284c7"/>
            <text x="212" y="46.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">透明上部電極（反射光で見るから目が疲れず眩しくない）</text>
            ${[76,144,212,280,348].map((l,n)=>`
              <circle cx="${l}" cy="76" r="21" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
              <circle cx="${l-6}" cy="${n%2===0?66:84}" r="4.5" fill="#0f172a"/>
              <circle cx="${l+6}" cy="${n%2===0?68:86}" r="4.5" fill="#0f172a"/>
              <circle cx="${l-5}" cy="${n%2===0?84:66}" r="4.5" fill="#e2e8f0" stroke="#64748b"/>
              <circle cx="${l+6}" cy="${n%2===0?85:68}" r="4.5" fill="#e2e8f0" stroke="#64748b"/>
            `).join("")}
            <rect x="30" y="102" width="364" height="14" fill="#334155"/>
            <text x="212" y="112.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#f8fafc">下部画素電極：電気を切っても白黒粒子がその位置にピタッと留まる</text>
          </g>

          <g transform="translate(464, 202)">
            ${t(0,0,230,60,"表示維持電力・発熱","≈ 0 μW","寝室光害なし・熱持ち込みゼロ","#0f172a")}
            ${t(0,70,230,60,"停電時の視認性","永続保持","最後の温湿度が消えずに残る","#0284c7")}
          </g>
        `,cards:[{label:"紙のような視認性",line1:"視野角180°の反射型E-Ink表示",line2:"暗い寝室でも眩しく光らない"},{label:"停電履歴キープ",line1:"双安定粒子で電源断でも表示維持",line2:"異常発生時の最終湿度を一目確認"},{label:"完全フラット防湿",line1:"物理ボタン穴を廃した静電タッチ",line2:"操作部からの湿気侵入ルートゼロ"}]});case"db_sht45_upper_sensor":return e({badge:"DB09",stepTag:"±1.0% RH / ±0.1°C",title:"Sensirion SHT45-AD1F 第4世代CMOSens ＆ クリープ除去ヒーター",analogy:"誤差±1%のスイス製超精密頭脳＋自分で湿気ボケを焼き飛ばすマイクロヒーター",accent:"#0891b2",accentSoft:"#cffafe",body:`
          <!-- Left: SHT45 Chip Cutaway -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">SHT45-AD1F DFN-4 チップ内部断面（サイズ 1.5×1.5mm）</text>
            <!-- Protective PTFE Membrane Cap -->
            <rect x="74" y="48" width="208" height="16" rx="4" fill="#ffffff" stroke="#0891b2" stroke-width="1.6" stroke-dasharray="4 2"/>
            <text x="178" y="59.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0e7490">工場貼付 撥水PTFEフィルター膜（水蒸気のみ透過）</text>
            <!-- Polymer Capacitive Humidity Layer -->
            <rect x="94" y="76" width="168" height="28" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
            <text x="178" y="94" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0c4a6e">感湿ポリマー誘電体（水分子吸着で容量変化）</text>
            <!-- Integrated Creep-Mitigation Micro-Heater -->
            <rect x="94" y="106" width="168" height="16" rx="2" fill="url(#db09-heat)"/>
            <text x="178" y="117.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">オンチップ 自己診断・クリープ除去マイクロヒーター</text>
            <!-- CMOSens Silicon ASIC + ADC -->
            <rect x="64" y="124" width="228" height="46" rx="4" fill="#1e293b"/>
            <text x="178" y="144" text-anchor="middle" font-size="10.0" font-weight="800" fill="#38bdf8">CMOSens® ワンチップADC ＋ 温度バンドギャップ</text>
            <text x="178" y="160" text-anchor="middle" font-size="8.8" font-weight="600" fill="#cbd5e1">CRC-8 誤り検出付 デジタル I²C 出力</text>
            <!-- Leadframe gold pads -->
            <rect x="86" y="170" width="44" height="10" fill="#eab308"/>
            <rect x="226" y="170" width="44" height="10" fill="#eab308"/>
            <text x="178" y="204" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">定期ヒートパルス → 高湿クリープ（ズレ）を完全リセット!</text>
            ${r(54,214,248,"NISTトレーサブル校正済・長期ドリフト <0.2%/年",!0)}
          </g>

          <!-- Right: Accuracy Tolerance Comparison -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="148" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">湿度計タイプ別の測定誤差比較</text>
            <!-- Bar 1: Analog Bimetal -->
            <text x="18" y="54" font-size="9.5" font-weight="700" fill="#64748b">従来アナログ針式</text>
            <rect x="18" y="60" width="248" height="22" rx="4" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="142" y="75" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">誤差 ±5〜10% RH（経年でさらに狂う）</text>
            <!-- Bar 2: Generic Digital -->
            <text x="18" y="106" font-size="9.5" font-weight="700" fill="#475569">汎用デジタル湿度計</text>
            <rect x="18" y="112" width="146" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
            <text x="91" y="127" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">誤差 ±3〜5% RH</text>
            <!-- Bar 3: SHT45 -->
            <text x="18" y="158" font-size="9.8" font-weight="800" fill="#0e7490">本機 Sensirion SHT45</text>
            <rect x="18" y="164" width="54" height="24" rx="4" fill="#06b6d4"/>
            <text x="80" y="180" font-size="11.0" font-weight="900" fill="#0891b2">±1.0% RH / ±0.1°C!</text>
            <rect x="18" y="200" width="260" height="38" rx="7" fill="#ecfeff" stroke="#06b6d4"/>
            <text x="148" y="217" text-anchor="middle" font-size="9.2" font-weight="800" fill="#155e75">平均消費電流わずか 0.4 μA（自己発熱ゼロ）</text>
            <text x="148" y="231" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0e7490">だからカメラ室の真の湿度を正確に測れる!</text>
          </g>
        `,cards:[{label:"圧倒的な精度",line1:"Sensirion SHT45-AD1F 採用",line2:"標準 ±1.0% RH / ±0.1°C 精度"},{label:"クリープ自動消去",line1:"チップ内蔵マイクロヒーター搭載",line2:"高湿後の「湿気ボケ」を定期除去"},{label:"PTFE保護膜",line1:"ホコリや結露飛沫を弾く撥水膜",line2:"長年にわたり安定した計測を保証"}]});case"db_sht45_lower_sensor":return e({badge:"DB10",stepTag:"下段独立 / 露点予測計算",title:"下段独立SHT45センサー ＆ リアルタイム露点マージン監視プローブ",analogy:"「あと何℃冷えたら結露する？」を毎秒計算して先回り防御する下段の番人",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Thermal Stratification & Dew-Point Margin Chart -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="388" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="194" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">庫内温度成層と「露点安全マージン ΔT」の可視化</text>
            <!-- Psychrometric / Dew Point Bar -->
            <rect x="34" y="46" width="320" height="38" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
            <text x="46" y="69" font-size="10.2" font-weight="800" fill="#14532d">現在温度 T ＝ 22.0°C（下段金属棚プローブ）</text>
            <!-- Safe Margin Gap -->
            <line x1="194" y1="84" x2="194" y2="152" stroke="#0284c7" stroke-width="3.0" marker-start="url(#db10-arrBlue)" marker-end="url(#db10-arrBlue)"/>
            <rect x="114" y="104" width="160" height="28" rx="14" fill="#0284c7"/>
            <text x="194" y="122" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">安全余裕 ΔT ＝ +16.1°C!</text>
            <!-- Dew point Danger Zone -->
            <rect x="34" y="152" width="320" height="44" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
            <text x="46" y="171" font-size="10.2" font-weight="800" fill="#9f1239">結露開始ライン（露点 T_dew ＝ 5.9°C @ 35%RH）</text>
            <text x="46" y="187" font-size="8.8" font-weight="600" fill="#be123c">※ もし70%RHなら露点は16.3°Cまで上がり、少し冷えただけで即結露!</text>
            <text x="194" y="220" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">焼結ブロンズ先端プローブが金属シネマレンズ近傍の実温度を安定計測</text>
          </g>

          <!-- Right: Dual-Zone Stratification Explanation -->
          <g transform="translate(428, 82)">
            <rect x="0" y="0" width="264" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="132" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">なぜ「下段専用」センサーが必要？</text>
            <!-- Upper Zone -->
            <rect x="18" y="38" width="228" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
            <text x="132" y="57" text-anchor="middle" font-size="10.0" font-weight="800" fill="#1d4ed8">上段カメラ室（暖かい空気）</text>
            <text x="132" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">23.5°C ／ 40.0% RH</text>
            <text x="132" y="92" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">上段SHT45 (DB09) が管理</text>
            <!-- Divider -->
            <rect x="18" y="114" width="228" height="10" rx="3" fill="#64748b"/>
            <!-- Lower Zone -->
            <rect x="18" y="132" width="228" height="72" rx="8" fill="#ecfeff" stroke="#0891b2"/>
            <text x="132" y="151" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0e7490">下段シネマ室（冷気が溜まる）</text>
            <text x="132" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#155e75">21.5°C ／ 独立目標 35.0% RH</text>
            <text x="132" y="186" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0e7490">温度−2°CでRHが+5%跳ねる死角を監視</text>
            ${r(18,214,228,"冷気溜まり結露を先回り除湿で阻止",!0)}
          </g>
        `,cards:[{label:"露点マージン算出",line1:"Magnus-Tetens式で毎秒 T_dew 算出",line2:"余裕ΔTが狭まる前に先回り除湿"},{label:"温度成層の死角解消",line1:"冷たい空気は下に溜まり湿度上昇",line2:"下段独立計測で局所高湿ゼロ"},{label:"焼結ブロンズ先端",line1:"開閉時の気流渦ノイズを平滑化",line2:"金属製シネマレンズの結露を防止"}]});case"db_sgp41_voc_sensor":return e({badge:"DB11",stepTag:"MOx VOC / NOx ppb検知",title:"Sensirion SGP41 金属酸化物（MOx）アウトガス検知のしくみ",analogy:"ゴムの加水分解ガスやレンズを曇らせる見えないガスを嗅ぎ分ける電子の鼻",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: MOx Sensing Physics -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="368" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="184" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">密閉庫内の「光学汚染ガス」をppbレベルで嗅ぎ分ける</text>
            <!-- Gas Molecules floating into DFN-6 gold lid -->
            <g transform="translate(26, 40)">
              <rect x="0" y="0" width="100" height="32" rx="16" fill="#fef3c7" stroke="#d97706"/>
              <text x="50" y="19.5" text-anchor="middle" font-size="9.0" font-weight="800" fill="#92400e">ゴム可塑剤 VOC</text>
              <rect x="112" y="0" width="100" height="32" rx="16" fill="#ffe4e6" stroke="#e11d48"/>
              <text x="162" y="19.5" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9f1239">シロキサン曇り源</text>
              <rect x="224" y="0" width="94" height="32" rx="16" fill="#ede9fe" stroke="#7c3aed"/>
              <text x="271" y="19.5" text-anchor="middle" font-size="9.0" font-weight="800" fill="#5b21b6">酢酸 / NOx</text>
            </g>
            <!-- Downward arrows into aperture -->
            <line x1="110" y1="74" x2="170" y2="108" stroke="#d97706" stroke-width="2" marker-end="url(#db11-arrAmber)"/>
            <line x1="184" y1="74" x2="184" y2="106" stroke="#e11d48" stroke-width="2" marker-end="url(#db11-arrRed)"/>
            <line x1="258" y1="74" x2="198" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#db11-arrPurple)"/>
            <!-- SGP41 Gold Package -->
            <rect x="94" y="110" width="180" height="72" rx="6" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
            <rect x="156" y="110" width="56" height="10" fill="#ffffff"/>
            <!-- Dual MOx Pixels -->
            <rect x="114" y="132" width="60" height="32" rx="4" fill="#f59e0b"/>
            <text x="144" y="152" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">VOC画素</text>
            <rect x="194" y="132" width="60" height="32" rx="4" fill="#8b5cf6"/>
            <text x="224" y="152" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">NOx画素</text>
            <text x="184" y="202" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">300°C極小ホットプレート上のMOxナノ膜抵抗変化を計測</text>
            ${r(54,214,260,"シロキサン耐性強化で10年超の安定検知",!0)}
          </g>

          <!-- Right: Automated Purification Trigger Ladder -->
          <g transform="translate(408, 82)">
            <rect x="0" y="0" width="284" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="142" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">ガス指数連動・自動浄化アクション</text>
            <rect x="16" y="38" width="252" height="54" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="28" y="57" font-size="10.2" font-weight="800" fill="#14532d">VOC Index 1–120（清浄グリーン）</text>
            <text x="28" y="76" font-size="9.0" font-weight="600" fill="#166534">通常 12 dBA 静音循環で維持</text>

            <rect x="16" y="106" width="252" height="58" rx="8" fill="#fffbeb" stroke="#d97706"/>
            <text x="28" y="125" font-size="10.2" font-weight="800" fill="#92400e">VOC Index 150+（ガス蓄積検知）</text>
            <text x="28" y="143" font-size="9.0" font-weight="600" fill="#b45309">TiO₂光触媒(DB29)＋活性炭(DB30)</text>
            <text x="28" y="156" font-size="9.0" font-weight="600" fill="#b45309">強制ブースト浄化を自動起動!</text>

            <rect x="16" y="178" width="252" height="58" rx="8" fill="#fff1f2" stroke="#e11d48"/>
            <text x="28" y="197" font-size="10.2" font-weight="800" fill="#9f1239">VOC Index 250+（異常アラート）</text>
            <text x="28" y="215" font-size="9.0" font-weight="600" fill="#be123c">グリップ劣化・電池ガス漏れ疑い</text>
            <text x="28" y="228" font-size="9.0" font-weight="600" fill="#be123c">スマホ緊急通知 ＋ 充電ハブ遮断!</text>
          </g>
        `,cards:[{label:"湿度計の盲点解消",line1:"レンズ曇りの原因は湿気だけでなく",line2:"ゴムや接着剤のVOC/シロキサンガス"},{label:"2チャンネル検知",line1:"Sensirion SGP41 (VOC + NOx)",line2:"酢酸・腐食性ガスまでppb監視"},{label:"自動防御連動",line1:"光触媒・活性炭ブーストに加え",line2:"電池異常ガス検知で充電即カット"}]});default:return null}}function z(f){switch(f){case"db_hall_door_interlock":return e({badge:"DB12",stepTag:"応答 <1ms / 無接点安全",title:"磁気ホール効果ドア開閉センサー ＆ ハードウェアUV-C安全遮断",analogy:"扉が1ミリ開いた瞬間にUV殺菌を即停止し、検品ライトを優しく点ける安全スイッチ",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: Hall Effect Non-Contact Magnet Sensor -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="330" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="165" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">無接点ホール効果センサー 構造</text>
            <!-- Chassis side Hall IC -->
            <rect x="44" y="46" width="242" height="44" rx="6" fill="#14532d" stroke="#16a34a"/>
            <rect x="130" y="56" width="70" height="24" rx="4" fill="#0f172a" stroke="#34d399"/>
            <text x="165" y="72" text-anchor="middle" font-size="9.6" font-weight="800" fill="#34d399">Hall IC</text>
            <!-- Magnetic Flux Field Lines -->
            <path d="M 140 144 C 140 100 190 100 190 144" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 2"/>
            <path d="M 118 144 C 118 88 212 88 212 144" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Door side N52 magnet -->
            <rect x="116" y="144" width="49" height="28" fill="#2563eb"/>
            <rect x="165" y="144" width="49" height="28" fill="#e11d48"/>
            <text x="140" y="162" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">N</text>
            <text x="189" y="162" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">S</text>
            <text x="165" y="190" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">扉上端 N52トリガー磁石（非接触）</text>
            ${r(34,208,262,"機械スイッチ摩耗ゼロ・数百万回開閉耐久",!0)}
          </g>

          <!-- Right: 4 Simultaneous Actions on Door Open -->
          <g transform="translate(372, 82)">
            <rect x="0" y="0" width="320" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="160" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">扉オープン検知時の4大連動アクション</text>
            <rect x="16" y="36" width="288" height="44" rx="7" fill="#fff1f2" stroke="#e11d48"/>
            <text x="28" y="54" font-size="9.8" font-weight="800" fill="#9f1239">① UV-C殺菌LED 物理遮断（＜ 1 ms）</text>
            <text x="28" y="70" font-size="8.8" font-weight="600" fill="#be123c">マイコンを経由せずハード直結で目・肌を保護</text>

            <rect x="16" y="88" width="288" height="44" rx="7" fill="#fefce8" stroke="#ca8a04"/>
            <text x="28" y="106" font-size="9.8" font-weight="800" fill="#854d0e">② 検品Ra97 LEDバー 滑らかフェードON</text>
            <text x="28" y="122" font-size="8.8" font-weight="600" fill="#a16207">暗い部屋でもレンズのホコリが一目で視認可能</text>

            <rect x="16" y="140" width="288" height="44" rx="7" fill="#eff6ff" stroke="#2563eb"/>
            <text x="28" y="158" font-size="9.8" font-weight="800" fill="#1e40af">③ 除湿再生ポーズ ＆ 閉扉後ターボ待機</text>
            <text x="28" y="174" font-size="8.8" font-weight="600" fill="#1d4ed8">閉めた瞬間の湿気侵入をペルチェで急速回復</text>

            <rect x="16" y="192" width="288" height="44" rx="7" fill="#ecfdf5" stroke="#059669"/>
            <text x="28" y="210" font-size="9.8" font-weight="800" fill="#065f46">④ 60秒半ドア警報（ブザー＋スマホ通知）</text>
            <text x="28" y="226" font-size="8.8" font-weight="600" fill="#047857">うっかり閉め忘れによる湿気事故を根絶</text>
          </g>
        `,cards:[{label:"物理インターロック",line1:"開扉 1ms 未満でUV-C電源を直断",line2:"ソフト暴走時でも絶対に安全"},{label:"無接点ホール素子",line1:"磁石の磁束変化だけで非接触検知",line2:"カチッ音ゼロ・接点酸化ゼロ"},{label:"半ドア事故防止",line1:"60秒開けっ放しでスマホへ警告",line2:"梅雨時の閉め忘れトラブルを予防"}]});case"db_matter_thread_iot_soc":return e({badge:"DB13",stepTag:"Matter over Thread / PID",title:"Matter over Thread / Wi-Fi 6 トライラジオIoT ＆ 適応PID制御脳",analogy:"3つの除湿エンジンを自動で使い分け、専用アプリ不要でスマホ連携する司令塔",accent:"#2563eb",accentSoft:"#dbeafe",body:`
          <!-- System Architecture Flow Diagram -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="672" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="336" y="21" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">3系統ハイブリッド除湿 協調PID制御 ＆ Matterスマートホーム連携</text>

            <!-- Left Column: Inputs -->
            <rect x="18" y="40" width="166" height="44" rx="7" fill="#ecfeff" stroke="#0891b2"/>
            <text x="101" y="59" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e7490">上下 SHT45 (DB09/10)</text>
            <text x="101" y="74" text-anchor="middle" font-size="8.6" font-weight="600" fill="#155e75">±1% RH / 露点余裕 ΔT</text>

            <rect x="18" y="96" width="166" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
            <text x="101" y="115" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">SGP41 ガス (DB11)</text>
            <text x="101" y="130" text-anchor="middle" font-size="8.6" font-weight="600" fill="#b45309">VOC / NOx アウトガス</text>

            <rect x="18" y="152" width="166" height="44" rx="7" fill="#d1fae5" stroke="#059669"/>
            <text x="101" y="171" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">扉ホールスイッチ (DB12)</text>
            <text x="101" y="186" text-anchor="middle" font-size="8.6" font-weight="600" fill="#047857">開閉検知・安全ロック</text>

            <!-- Arrows Left -> Center -->
            <line x1="184" y1="62" x2="226" y2="102" stroke="#0284c7" stroke-width="2" marker-end="url(#db13-arrBlue)"/>
            <line x1="184" y1="118" x2="226" y2="118" stroke="#d97706" stroke-width="2" marker-end="url(#db13-arrAmber)"/>
            <line x1="184" y1="174" x2="226" y2="136" stroke="#059669" stroke-width="2" marker-end="url(#db13-arrGreen)"/>

            <!-- Center Brain -->
            <rect x="230" y="54" width="200" height="134" rx="10" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2"/>
            <text x="330" y="78" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff">トライラジオ IoT SoC</text>
            <text x="330" y="96" text-anchor="middle" font-size="9.2" font-weight="700" fill="#93c5fd">NXP RW612 / nRF54 級</text>
            <rect x="244" y="106" width="172" height="32" rx="6" fill="#2563eb"/>
            <text x="330" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">適応PID ±1.5%RH 制御</text>
            <rect x="244" y="144" width="172" height="32" rx="6" fill="#0f172a" stroke="#38bdf8"/>
            <text x="330" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#38bdf8">Matter over Thread + Wi-Fi 6</text>

            <!-- Arrows Center -> Right Outputs -->
            <line x1="430" y1="86" x2="474" y2="62" stroke="#0284c7" stroke-width="2" marker-end="url(#db13-arrBlue)"/>
            <line x1="430" y1="118" x2="474" y2="118" stroke="#16a34a" stroke-width="2" marker-end="url(#db13-arrGreen)"/>
            <line x1="430" y1="152" x2="474" y2="174" stroke="#7c3aed" stroke-width="2" marker-end="url(#db13-arrPurple)"/>

            <!-- Right Column: Outputs -->
            <rect x="478" y="40" width="176" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="566" y="59" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">PEM / MOF / ペルチェ切替</text>
            <text x="566" y="74" text-anchor="middle" font-size="8.6" font-weight="600" fill="#0c4a6e">省エネ巡航 ⇄ 急速回復</text>

            <rect x="478" y="96" width="176" height="44" rx="7" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="566" y="115" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">Apple / Google / HA 連携</text>
            <text x="566" y="130" text-anchor="middle" font-size="8.6" font-weight="600" fill="#166534">専用ハブ不要・ローカル暗号</text>

            <rect x="478" y="152" width="176" height="44" rx="7" fill="#f3e8ff" stroke="#7c3aed"/>
            <text x="566" y="171" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">365日ログ＆異常通知</text>
            <text x="566" y="186" text-anchor="middle" font-size="8.6" font-weight="600" fill="#6d28d9">外出先へ停電・高湿アラート</text>

            <text x="336" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e40af">2026年標準 Matter over Thread 対応だから、メーカークラウド終了リスクなしで10年以上スマート監視!</text>
          </g>
        `,cards:[{label:"ハイブリッド指揮官",line1:"定常＝PEM/MOF（超省エネ）",line2:"開扉スパイク＝ペルチェ急速起動"},{label:"Matter over Thread",line1:"Apple Home / Google Home直結",line2:"クラウド非依存でずっと安心運用"},{label:"365日テレメトリ",line1:"温湿度・露点・VOCを自動記録",line2:"旅行中でも異常をスマホ即通知"}]});case"db_spcc_steel_chassis":return e({badge:"DB14",stepTag:"1.2mm SPCC / TIG連続溶接",title:"1.2mm SPCC冷間圧延鋼板 モノコック溶接筐体（WVTR ＝ 0）",analogy:"湿気を1分子も通さず、100kgの機材を載せてもビクともしない鋼鉄のシェル",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: WVTR Comparison & Bending Stiffness t^3 -->
          <g transform="translate(26, 82)">
            ${i(0,0,326,250,"✅ 1.2mm 連続TIG溶接スチール（本機）","#0284c7","#f0f9ff")}
            <!-- Monocoque wall cutaway -->
            <rect x="26" y="42" width="274" height="72" rx="6" fill="url(#db14-steel)" stroke="#334155" stroke-width="2"/>
            <text x="163" y="72" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0f172a">SPCC 冷間圧延鋼板 1.2 mm</text>
            <text x="163" y="92" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e293b">角部はロボット連続TIG溶接（隙間ゼロ）</text>
            <!-- Water vapor blocked -->
            <line x1="74" y1="138" x2="74" y2="118" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db14-arrBlue)"/>
            <text x="116" y="135" font-size="9.6" font-weight="800" fill="#0369a1">水蒸気透過率 WVTR ＝ 0.00!</text>
            <!-- EMI Faraday shield -->
            <line x1="74" y1="164" x2="74" y2="146" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="3 2"/>
            <text x="116" y="162" font-size="9.6" font-weight="800" fill="#6d28d9">強磁性ファラデー電磁波遮蔽</text>
            ${t(22,178,134,58,"曲げ剛性比 (t³)","3.38×","0.8mm廉価板比","#0284c7")}
            ${t(168,178,134,58,"構造総耐荷重","120 kg+","超望遠レンズ満載OK","#16a34a")}
          </g>

          <!-- Right: Why Plastic Dry Boxes Fail Long-Term -->
          <g transform="translate(368, 82)">
            ${i(0,0,324,250,"❌ プラスチック衣装ケース・薄板リベット箱","#e11d48","#fff1f2")}
            <rect x="24" y="44" width="276" height="44" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-dasharray="5 3"/>
            <text x="162" y="70" text-anchor="middle" font-size="10.0" font-weight="800" fill="#881337">PP樹脂壁：分子の隙間から湿気がじわじわ透過</text>
            <path d="M 80 38 L 80 112 M 162 38 L 162 112 M 244 38 L 244 112" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#db14-arrBlue)"/>
            <rect x="24" y="122" width="276" height="54" rx="7" fill="#ffffff" stroke="#fda4af"/>
            <text x="162" y="142" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">薄い0.7mm鋼板＋リベット留めの弱点</text>
            <text x="162" y="160" text-anchor="middle" font-size="9.0" font-weight="600" fill="#be123c">重いレンズで箱が歪み → 扉パッキンに隙間!</text>
            ${r(32,198,260,"精密機材は連続溶接1.2mm鋼鉄シェル一択",!1)}
          </g>
        `,cards:[{label:"完全防湿壁",line1:"プラスチックと違い水蒸気透過 0",line2:"連続TIG溶接で角の隙間もゼロ"},{label:"t³ の剛性法則",line1:"0.8mm → 1.2mm で剛性 3.38 倍",line2:"120kg積載でも箱がゆがまない"},{label:"電磁波シールド",line1:"鋼板モノコックがファラデー籠化",line2:"カメラ基板やメモリカードを保護"}]});case"db_esd_powder_coat":return e({badge:"DB15",stepTag:"IEC 61340-5-1 / 10⁶–10⁸Ω",title:"IEC 61340-5-1 静電気拡散（ESD）粉体焼付塗装の抵抗帯設計",analogy:"「溜めすぎず、急に流しすぎない」絶妙な抵抗値で冬のパチッ静電気を消す塗装",accent:"#2563eb",accentSoft:"#dbeafe",body:`
          <!-- Surface Resistance Spectrum Scale -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="672" height="148" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="336" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">表面抵抗率 R_s（Ω/sq）と電子機器ESD安全ゾーン</text>
            <!-- Zone 1: Conductive (Too fast -> Spark!) -->
            <rect x="26" y="44" width="180" height="54" rx="6" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="116" y="64" text-anchor="middle" font-size="10.0" font-weight="800" fill="#9f1239">導体域（＜ 10⁴ Ω）</text>
            <text x="116" y="82" text-anchor="middle" font-size="9.0" font-weight="600" fill="#be123c">むき出し金属：大電流スパーク危険!</text>
            <!-- Zone 2: ESD Dissipative Sweet Spot! -->
            <rect x="216" y="38" width="240" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4"/>
            <text x="336" y="61" text-anchor="middle" font-size="11.0" font-weight="900" fill="#14532d">✅ ESD静電気拡散帯（本機）</text>
            <text x="336" y="80" text-anchor="middle" font-size="10.2" font-weight="800" fill="#15803d">10⁶ 〜 10⁸ Ω/sq（火花ゼロ安全逃がし）</text>
            <text x="336" y="95" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">減衰時間 τ ＜ 0.1 秒</text>
            <!-- Zone 3: Insulative (Builds up 10,000V!) -->
            <rect x="466" y="44" width="180" height="54" rx="6" fill="#fef3c7" stroke="#d97706"/>
            <text x="556" y="64" text-anchor="middle" font-size="10.0" font-weight="800" fill="#92400e">絶縁域（＞ 10¹¹ Ω）</text>
            <text x="556" y="82" text-anchor="middle" font-size="9.0" font-weight="600" fill="#b45309">一般塗装/樹脂：数千V帯電→バチッ!</text>
            <text x="336" y="130" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">導電性カーボンナノチューブ／酸化物フィラー分散・190°C無溶剤粉体焼付（膜厚 80µm）</text>
          </g>

          <!-- Bottom 3 Advantages -->
          <g transform="translate(24, 244)">
            ${t(0,0,214,88,"露出センサー保護","無スパーク","レンズ交換時の静電破壊ゼロ","#16a34a")}
            ${t(229,0,214,88,"無溶剤粉体焼付","VOC = 0","シンナー臭・レンズ曇りゼロ","#2563eb")}
            ${t(458,0,214,88,"耐食・耐傷アーマー","70–90 μm","20年赤サビ防止サテン仕上げ","#475569")}
          </g>
        `,cards:[{label:"黄金抵抗ゾーン",line1:"10⁶–10⁸ Ω/sq の静電気拡散塗膜",line2:"帯電も火花放電も起こさせない"},{label:"ゼロ溶剤焼付",line1:"液体塗料と違い有機溶剤ゼロ",line2:"新品開封直後から無臭＆安全"},{label:"センサー保護",line1:"乾燥した防湿庫内は静電気注意",line2:"露出CMOS・CFexpressを徹底防御"}]});case"db_silica_aerogel_liner":return e({badge:"DB16",stepTag:"2026白書 / λ=0.015 W/m·K",title:"メソ多孔質シリカエアロゲル超断熱ライナー（クヌーセン効果）",analogy:"空気の粒が動けない超極小迷路で「空気より熱を通さない」宇宙服断熱壁",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Knudsen Effect Nanoscale Physics -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">クヌーセン効果：なぜ静止空気より熱を通さないのか？</text>
            <!-- Nanopore silica pearl-necklace matrix -->
            <rect x="26" y="42" width="304" height="118" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
            ${[60,108,156,204,252,296].map((l,n)=>`
              <circle cx="${l}" cy="${74+n%2*20}" r="18" fill="#ffffff" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
              <circle cx="${l}" cy="${74+n%2*20}" r="3.5" fill="#0284c7"/>
              <circle cx="${l}" cy="${124-n%2*14}" r="16" fill="#ffffff" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
              <circle cx="${l}" cy="${124-n%2*14}" r="3.5" fill="#0284c7"/>
            `).join("")}
            <text x="178" y="180" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0c4a6e">細孔径 10〜50 nm ＜ 空気分子の平均自由行程 (68 nm)</text>
            <text x="178" y="198" text-anchor="middle" font-size="9.2" font-weight="600" fill="#475569">空気分子同士がぶつかって熱をリレーできない → 気体熱伝導を停止!</text>
            ${r(34,212,288,"メチル基(-CH₃)疎水率 >99% ＆ 不燃Class A1",!0)}
          </g>

          <!-- Right: Thermal Conductivity Comparison -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="148" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">断熱材の熱伝導率 λ 比較（低いほど高性能）</text>
            <g transform="translate(18, 42)">
              <text x="0" y="12" font-size="9.4" font-weight="700" fill="#475569">グラスウール / 発泡スチロール</text>
              <rect x="0" y="18" width="234" height="18" rx="4" fill="#cbd5e1"/>
              <text x="240" y="31" font-size="9.5" font-weight="800" fill="#475569">0.038</text>

              <text x="0" y="56" font-size="9.4" font-weight="700" fill="#475569">静止空気（理論限界の壁）</text>
              <rect x="0" y="62" width="162" height="18" rx="4" fill="#93c5fd"/>
              <text x="168" y="75" font-size="9.5" font-weight="800" fill="#1d4ed8">0.026</text>

              <text x="0" y="100" font-size="9.8" font-weight="800" fill="#0284c7">本機 シリカエアロゲル (DB16)</text>
              <rect x="0" y="106" width="94" height="22" rx="4" fill="#0284c7"/>
              <text x="102" y="121" font-size="11.0" font-weight="900" fill="#0369a1">0.015 W/m·K!</text>
            </g>
            <rect x="18" y="182" width="260" height="54" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="148" y="201" text-anchor="middle" font-size="9.6" font-weight="800" fill="#14532d">2026年白書実証：急冷防露 ＞ 5時間</text>
            <text x="148" y="218" text-anchor="middle" font-size="8.8" font-weight="600" fill="#166534">15°C・80%RHの冷風直撃でも表面結露ゼロ</text>
          </g>
        `,cards:[{label:"クヌーセン効果",line1:"10–50nmナノ穴で空気衝突を封鎖",line2:"λ=0.015（静止空気 0.026 以下!）"},{label:"超薄型・超撥水",line1:"数mm厚で収納容積を狭めない",line2:"疎水率>99%＆800°C不燃Class A1"},{label:"防露への威力",line1:"エアコン直撃や冬の急冷から",line2:"カメラ室の微気候を完全に隔離"}]});case"db_pcm_anticondense_panel":return e({badge:"DB17",stepTag:"PCM 22–28°C / 潜熱蓄熱",title:"相変化マイクロカプセル（PCM 22–28°C）結露防止内壁シート",analogy:"氷コップのように「溶けたり固まったり」して庫内温度の急変を止める熱のクッション",accent:"#7c3aed",accentSoft:"#f3e8ff",body:`
          <!-- Left: Temperature Flattening Curve (With vs Without PCM) -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="404" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="202" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">室温急変時の庫内温度カーブ（潜熱フライホイール効果）</text>
            <line x1="42" y1="204" x2="380" y2="204" stroke="#64748b" stroke-width="1.2"/>
            <line x1="42" y1="44" x2="42" y2="204" stroke="#64748b" stroke-width="1.2"/>
            <!-- PCM Phase Band 22-28C -->
            <rect x="43" y="96" width="336" height="44" fill="#a855f7" fill-opacity="0.16"/>
            <text x="372" y="112" text-anchor="end" font-size="8.8" font-weight="800" fill="#6b21a8">PCM相転移帯 (22–28°C)</text>
            <!-- Ambient wild swing curve -->
            <path d="M 46 138 Q 124 44 202 122 T 374 186" fill="none" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="5 3"/>
            <text x="128" y="60" font-size="9.2" font-weight="800" fill="#be123c">外気温の急騰・急冷</text>
            <!-- PCM Flat Safe Curve -->
            <path d="M 46 124 Q 124 104 202 118 T 374 128" fill="none" stroke="#7c3aed" stroke-width="3.2"/>
            <text x="218" y="92" font-size="9.8" font-weight="900" fill="#6d28d9">PCM内壁あり：温度が超フラット!</text>
            <!-- Dew point line -->
            <line x1="42" y1="180" x2="380" y2="180" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 3"/>
            <text x="52" y="196" font-size="8.8" font-weight="800" fill="#0369a1">危険ライン：露点温度（PCMが壁温をずっと上に維持）</text>
            <text x="202" y="232" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">金属キャビネット結露防止論文（PMC6723058）に基づく液状シリコーン＋PCM複合シート</text>
          </g>

          <!-- Right: Microcapsule Zoom -->
          <g transform="translate(444, 82)">
            <rect x="0" y="0" width="248" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="124" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">極小PCMカプセルの働き</text>
            <!-- Daytime: Absorb Heat -->
            <circle cx="64" cy="78" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="64" y="76" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">昼：吸熱</text>
            <text x="64" y="90" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">固体→液体</text>
            <text x="102" y="72" font-size="9.4" font-weight="800" fill="#92400e">夏・暖房時の熱吸収</text>
            <text x="102" y="88" font-size="8.6" font-weight="600" fill="#475569">グリス軟化を防止</text>
            <!-- Nighttime: Release Heat -->
            <circle cx="64" cy="152" r="28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="64" y="150" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">夜：放熱</text>
            <text x="64" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0c4a6e">液体→固体</text>
            <text x="102" y="146" font-size="9.4" font-weight="800" fill="#0369a1">夜間急冷の防露</text>
            <text x="102" y="162" font-size="8.6" font-weight="600" fill="#475569">壁温を露点以上に保持</text>
            ${t(18,192,212,48,"潜熱蓄熱密度 ΔH","160–200 J/g","無漏洩カプセル封入","#7c3aed")}
          </g>
        `,cards:[{label:"エアロゲルとの違い",line1:"DB16エアロゲル＝熱を通さない盾",line2:"DB17 PCM＝熱を出し入れする電池"},{label:"相変化の魔力",line1:"22–28°Cで固体⇔液体に相転移",line2:"停電中も庫内温度を平坦に保持"},{label:"完全無漏洩",line1:"液状シリコーン母材へカプセル封入",line2:"ベタつき・臭い・経年劣化ゼロ"}]});case"db_dualzone_divider_deck":return e({badge:"DB18",stepTag:"上段40% ∥ 下段35% RH",title:"上下デュアルゾーン気密断熱パーティション隔壁",analogy:"ワインセラーのように1台の中で2つの違う理想湿度を使い分ける気密中床",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Cabinet Split Cross-Section -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">1台で2つのマイクロクライメートを分離</text>
            <!-- Upper Zone -->
            <rect x="26" y="36" width="354" height="74" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
            <text x="42" y="57" font-size="10.8" font-weight="900" fill="#1d4ed8">上段：ミラーレス一眼・AFレンズ室</text>
            <text x="42" y="76" font-size="9.4" font-weight="700" fill="#1e40af">目標 38–42% RH（ゴム・電子接点・光学最適）</text>
            <text x="42" y="94" font-size="8.8" font-weight="600" fill="#475569">日常的に開け閉めしても下段の湿度を乱さない</text>
            <!-- Insulated Partition Deck -->
            <rect x="20" y="116" width="326" height="24" rx="4" fill="#334155"/>
            <rect x="34" y="122" width="298" height="12" rx="2" fill="#e2e8f0"/>
            <text x="183" y="131.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">鋼板外皮 ＋ エアロゲル断熱芯材（熱＆湿気遮断）</text>
            <!-- Front Silicone Lip Seal -->
            <rect x="346" y="116" width="34" height="24" rx="6" fill="#0284c7"/>
            <text x="363" y="131" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">リップ</text>
            <!-- Lower Zone -->
            <rect x="26" y="146" width="354" height="84" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
            <text x="42" y="167" font-size="10.8" font-weight="900" fill="#0e7490">下段：シネマレンズ・クラシック機・充電室</text>
            <text x="42" y="186" font-size="9.4" font-weight="700" fill="#155e75">目標 30–35% RH（長期アーカイブ・低露点保管）</text>
            <text x="42" y="204" font-size="8.8" font-weight="600" fill="#475569">※ 充電ドロワー(DB26)の微熱も断熱芯材で上段へ遮断!</text>
          </g>

          <!-- Right: Dual Zone Use-Cases -->
          <g transform="translate(446, 82)">
            ${t(0,0,246,76,"ゾーン間クロストーク","< 1.5% RH","前面リップ密着で空気混合防止","#0284c7")}
            ${t(0,87,246,76,"最大独立湿度差","15% RH","例：上45%（革/木）×下30%（光学）","#16a34a")}
            ${t(0,174,246,76,"下段充電熱ブロック","断熱分離","バッテリー充電廃熱をレンズから隔離","#dc2626")}
          </g>
        `,cards:[{label:"ハイブリッド撮影対応",line1:"写真カメラとシネマ/ヴィンテージを",line2:"1台の中で最適湿度へ個別設定"},{label:"前面シリコーンリップ",line1:"扉を閉めるとガラス内面へ密着",line2:"上下ゾーンの気流クロストーク防止"},{label:"熱的ゾーニング",line1:"最下段充電ベイの微かな発熱も",line2:"断熱中床が上段レンズから遮断"}]});case"db_eptfe_breather_vent":return e({badge:"DB19",stepTag:"ePTFE 0.2µm / 気圧平衡",title:"延伸PTFE（ePTFE）気圧平衡ブリーザーメンブレン弁",analogy:"ゴアテックスの親戚膜で「気圧のズレだけ逃がし、水とカビ胞子は通さない」呼吸口",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Microscopic ePTFE Node-and-Fibril Membrane -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">延伸PTFEナノ繊維膜の分子ふるい原理（孔径 ≈ 0.2 μm）</text>
            <!-- ePTFE Porous Barrier Vertical Band -->
            <rect x="176" y="42" width="54" height="170" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
            ${[56,78,100,122,144,166,188].map(l=>`
              <line x1="180" y1="${l}" x2="226" y2="${l+8}" stroke="#94a3b8" stroke-width="1.3"/>
              <line x1="180" y1="${l+10}" x2="226" y2="${l}" stroke="#cbd5e1" stroke-width="1.3"/>
            `).join("")}
            <!-- Left side: Outside Threats Blocked -->
            <circle cx="96" cy="76" r="18" fill="#38bdf8" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.6"/>
            <text x="96" y="80" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0c4a6e">水滴</text>
            <path d="M 122 76 L 164 76 L 148 64" fill="none" stroke="#e11d48" stroke-width="2"/>
            <text x="60" y="110" font-size="9.0" font-weight="800" fill="#be123c">疎水反発で100%遮断</text>

            <circle cx="110" cy="144" r="14" fill="#64748b"/>
            <text x="110" y="148" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">胞子</text>
            <text x="42" y="174" font-size="9.0" font-weight="800" fill="#475569">カビ胞子 2–10μm</text>
            <text x="42" y="188" font-size="8.8" font-weight="700" fill="#be123c">0.2μm穴は絶対通れない!</text>

            <!-- Gas Molecules Passing Freely for Pressure Balance -->
            <line x1="128" y1="196" x2="284" y2="196" stroke="#16a34a" stroke-width="2.6" marker-start="url(#db19-arrGreen)" marker-end="url(#db19-arrGreen)"/>
            <text x="314" y="106" text-anchor="middle" font-size="10.0" font-weight="800" fill="#15803d">乾燥空気分子</text>
            <text x="314" y="122" text-anchor="middle" font-size="9.0" font-weight="600" fill="#166534">(0.0003 μm)</text>
            <text x="314" y="142" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">気圧差 ΔP＝0</text>
            <text x="314" y="158" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">に自動バランス</text>
            <text x="203" y="234" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">台風通過・室温5°C急変時の「約80kgfの扉吸い付き力」を無害化!</text>
          </g>

          <!-- Right: KPI Stack -->
          <g transform="translate(446, 82)">
            ${t(0,0,246,76,"微細連通孔径","0.2 μm","カビ胞子(2–10µm)を99.99%遮断","#0284c7")}
            ${t(0,87,246,76,"防塵防水・難燃","IP67 / V-0","UL 94 V-0 焼結ePTFE膜","#16a34a")}
            ${t(0,174,246,76,"パッキン寿命保護","ΔP → 0 Pa","陰圧変形＆扉ロックを防止","#475569")}
          </g>
        `,cards:[{label:"なぜ呼吸口が必要？",line1:"完全密閉箱は5°C冷えるだけで",line2:"扉に約80kgの真空吸着力が発生"},{label:"0.2µm の精密ふるい",line1:"空気分子は通し、カビ胞子・ホコリ・",line2:"液滴は疎水撥水力で完全シャット"},{label:"パッキン保護",line1:"内外の圧力ストレスをゼロに保ち",line2:"いつも軽く開く＆気密長寿命化"}]});case"db_n2_purge_coupler":return e({badge:"DB20",stepTag:"N₂ 99.99% / J-STD-033思想",title:"ラボ仕様 乾燥窒素（N₂）クイックパージ ＆ 逆止弁ポート",analogy:"ポテチ袋に窒素を詰めるように、酸化の原因「酸素」と湿気を一気に追い出す注入口",accent:"#0d9488",accentSoft:"#ccfbf1",body:`
          <!-- Left: N2 Purge Schematic -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="414" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="207" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">乾燥窒素ガス（N₂）パージ＆スプリング逆止弁フロー</text>
            <!-- N2 Cylinder Icon on Left -->
            <rect x="22" y="66" width="52" height="122" rx="16" fill="#0d9488" stroke="#115e59" stroke-width="1.6"/>
            <text x="48" y="122" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">N₂</text>
            <text x="48" y="138" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ccfbf1">乾燥窒素</text>
            <text x="48" y="150" text-anchor="middle" font-size="7.8" font-weight="600" fill="#ccfbf1">露点-60°C</text>
            <!-- Quick Coupler + Check Valve -->
            <line x1="74" y1="112" x2="116" y2="112" stroke="#0d9488" stroke-width="3.2" marker-end="url(#db20-arrGreen)"/>
            <rect x="120" y="88" width="96" height="48" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
            <polygon points="154,98 182,112 154,126" fill="#b45309"/>
            <line x1="184" y1="98" x2="184" y2="126" stroke="#b45309" stroke-width="3"/>
            <text x="168" y="150" text-anchor="middle" font-size="9.0" font-weight="800" fill="#92400e">真鍮スプリング逆止弁</text>
            <text x="168" y="162" text-anchor="middle" font-size="8.4" font-weight="600" fill="#78350f">外すと瞬時に自動密閉</text>
            <!-- Micro Pressure Gauge -->
            <circle cx="168" cy="60" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="168" y1="60" x2="178" y2="52" stroke="#e11d48" stroke-width="2"/>
            <text x="208" y="64" font-size="8.8" font-weight="800" fill="#334155">微圧計 (+0〜5kPa)</text>
            <!-- Cabinet Interior Displacing O2 & H2O -->
            <line x1="216" y1="112" x2="254" y2="112" stroke="#0d9488" stroke-width="3.2" marker-end="url(#db20-arrGreen)"/>
            <rect x="258" y="54" width="136" height="142" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
            <text x="326" y="82" text-anchor="middle" font-size="10.0" font-weight="800" fill="#115e59">不活性 N₂ 置換空間</text>
            <text x="326" y="106" text-anchor="middle" font-size="9.0" font-weight="700" fill="#0f766e">O₂ 酸素 → 排出</text>
            <text x="326" y="124" text-anchor="middle" font-size="9.0" font-weight="700" fill="#0f766e">H₂O 湿気 → 急降下</text>
            <text x="326" y="152" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">真鍮鏡筒・銀接点・</text>
            <text x="326" y="166" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">フィルムの酸化停止!</text>
            <text x="207" y="232" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">※ 通常運用は窒素不要（全自動電気除湿）・長期アーカイブや雨天急乾時のみ任意接続</text>
          </g>

          <!-- Right: Exponential Displacement Curve -->
          <g transform="translate(454, 82)">
            ${t(0,0,238,76,"普段の窒素コスト","0 円","通常はPEM+MOF電気除湿で完結","#16a34a")}
            ${t(0,87,238,76,"パージ急速乾燥","数分で完了","雨天ロケ大量搬入時の緊急ブースト","#0d9488")}
            ${t(0,174,238,76,"ヴィンテージ保護","無酸素保存","真鍮・光学接着剤・金属の酸化抑制","#4f46e5")}
          </g>
        `,cards:[{label:"任意接続ラボ機構",line1:"普段は不要、必要な時だけワンタッチ",line2:"逆止弁でボンベ脱着時の逆流ゼロ"},{label:"酸化劣化まで停止",line1:"湿度だけでなく酸素(O₂)も置換",line2:"博物館級ヴィンテージ機を数十年保存"},{label:"緊急ドライ・ブースト",line1:"雨の撮影後に機材を一気に収納時",line2:"数分で庫内をドライ状態へ回復"}]});case"db_telescopic_ball_rails":return e({badge:"DB21",stepTag:"耐荷重25kg / 100%全開",title:"3段フルエクステンション・ソフトクローズ鋼球スライドレール",analogy:"重い600mm大砲レンズを載せたまま指1本で奥まで引き出せる精密ベアリング線路",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: 3-Stage Telescopic Cross-Section & Ball Cage -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="386" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="193" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">3段伸縮Cチャンネル ＆ 精密鋼球転がり軸受構造</text>
            <!-- Outer Channel (Cabinet side) -->
            <rect x="26" y="54" width="210" height="32" rx="4" fill="#64748b"/>
            <text x="96" y="74" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">① 外側レール（支柱固定）</text>
            <!-- Ball bearings row 1 -->
            ${[60,92,124,156,188,220].map(l=>`<circle cx="${l}" cy="92" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.4"/>`).join("")}
            <!-- Mid Channel -->
            <rect x="78" y="98" width="214" height="28" rx="4" fill="#94a3b8"/>
            <text x="185" y="116" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">② 中間伸縮スライダー</text>
            <!-- Ball bearings row 2 -->
            ${[112,144,176,208,240,272].map(l=>`<circle cx="${l}" cy="132" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.4"/>`).join("")}
            <!-- Inner Tray Rail -->
            <rect x="142" y="138" width="218" height="28" rx="4" fill="#0284c7"/>
            <text x="251" y="156" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">③ 内側トレイレール（100%全開!）</text>
            <!-- Hydraulic Soft Close End Piston -->
            <rect x="26" y="140" width="96" height="24" rx="12" fill="#ea580c"/>
            <text x="74" y="155.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">ソフトクローズ</text>
            <line x1="122" y1="152" x2="140" y2="152" stroke="#ea580c" stroke-width="3"/>
            <text x="193" y="196" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">転がり摩擦係数 μ ≈ 0.002（滑り摩擦の 1/100 以下!）</text>
            ${r(46,210,294,"無油・低アウトガス精密潤滑でレンズ汚染ゼロ",!0)}
          </g>

          <!-- Right: Ergonomic Advantage -->
          <g transform="translate(426, 82)">
            ${t(0,0,266,76,"1段あたり耐荷重","25 kg","600mm F4＋ボディ複数も余裕","#0284c7")}
            ${t(0,87,266,76,"引き出しストローク","100% 全開","最奥の単焦点も真上から安全取出","#16a34a")}
            ${t(0,174,266,76,"終端30mmソフト制動","反動ゼロ","押し戻し時のレンズ転がり事故防止","#ea580c")}
          </g>
        `,cards:[{label:"転がり軸受の軽さ",line1:"25kg積載でも操作力わずか0.5N",line2:"指1本で奥の機材までアクセス"},{label:"100%フル引き出し",line1:"手前のレンズを避ける手間ゼロ",line2:"接触落下・傷つけ事故を激減"},{label:"15mmピッチ調整",line1:"四隅ステンレス支柱で高さ自在",line2:"縦置き超望遠から薄型収納まで"}]});case"db_perforated_steel_trays":return e({badge:"DB22",stepTag:"開口率28% / 垂直層流",title:"ベンチレーション・スリット付き高剛性スライド鋼製棚板",analogy:"カメラの底に湿気を溜めさせない「空気の通り道つきスチール棚」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Top-Down + Side Airflow Visualization -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">CNC長円スリットによる垂直乾燥エア貫通メカニズム</text>
            <!-- Camera silhouette resting on tray -->
            <rect x="118" y="48" width="170" height="58" rx="8" fill="#1e293b"/>
            <rect x="174" y="34" width="58" height="16" rx="4" fill="#334155"/>
            <text x="203" y="81" text-anchor="middle" font-size="10.0" font-weight="800" fill="#f8fafc">保管中のカメラ＆レンズ</text>
            <!-- Perforated Steel Tray Cross-Section with Front/Rear Anti-Drop Lips -->
            <path d="M 38 92 L 38 122 L 368 122 L 368 92" fill="none" stroke="#475569" stroke-width="7" stroke-linejoin="round"/>
            <!-- Airflow Slots Cutouts -->
            ${[76,126,176,226,276,326].map(l=>`
              <rect x="${l-12}" y="118" width="24" height="8" fill="#e0f2fe"/>
              <line x1="${l}" y1="184" x2="${l}" y2="112" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db22-arrBlue)"/>
            `).join("")}
            <text x="203" y="202" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369a1">開口率 28% スリットでカメラ底面まで乾燥エアが貫通!</text>
            ${o(38,96,114,226,1,"前後 15mm 耐震リップ","地震の横揺れ落下を防止","#dc2626")}
            ${o(368,122,304,226,2,"ESD導電鋼板","たわみ<0.6mm＆静電接地","#059669","end")}
          </g>

          <!-- Right: Steel vs Plastic Tray Compare -->
          <g transform="translate(446, 82)">
            ${i(0,0,246,118,"✅ CNCスリット鋼板棚（本機）","#16a34a","#f0fdf4")}
            <text x="16" y="48" font-size="9.4" font-weight="800" fill="#14532d">• 25kgでもたわみ ＜ 0.6 mm</text>
            <text x="16" y="68" font-size="9.4" font-weight="700" fill="#166534">• 垂直気流で上下の湿度ムラゼロ</text>
            <text x="16" y="88" font-size="9.4" font-weight="700" fill="#166534">• レール経由で筐体ESDアース導通</text>
            <text x="16" y="106" font-size="9.0" font-weight="600" fill="#166534">• ガス放出ゼロ・経年割れなし</text>

            ${i(0,132,246,118,"❌ 無孔プラスチック・木製棚","#e11d48","#fff1f2")}
            <text x="16" y="180" font-size="9.4" font-weight="700" fill="#9f1239">• 空気滞留でカメラ底が高湿化</text>
            <text x="16" y="200" font-size="9.4" font-weight="700" fill="#9f1239">• 樹脂は静電気帯電＋経年たわみ</text>
            <text x="16" y="220" font-size="9.4" font-weight="700" fill="#9f1239">• 合板はホルムアルデヒド・酸放出</text>
          </g>
        `,cards:[{label:"通気と剛性の両立",line1:"開口率28%のCNC長円スリット",line2:"25kg荷重でもたわみ0.6mm未満"},{label:"耐震転落ガード",line1:"前後端15mm折り曲げリップ構造",line2:"揺れてもレンズが滑り落ちにくい"},{label:"ESD導通＆無ガス",line1:"レール経由で静電気を常時逃がす",line2:"接着剤・可塑剤ガス放出もゼロ"}]});default:return null}}function u(f){switch(f){case"db_archival_xpe_lens_cradle":return e({badge:"DB23",stepTag:"独立気泡XPE / 無硫黄",title:"無硫黄・独立気泡XPE/EVAウェーブレンズクレイドル（ESD仕様）",analogy:"水を吸わず粉にならず、丸い望遠レンズを優しく2点支持する美術館仕様ベッド",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Wave Cradle Holding Telephoto Lens -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">CNCサイン波クレイドル 2点支持 ＆ 独立気泡ミクロ構造</text>
            <!-- Wave foam silhouette -->
            <path d="M 24 148 Q 58 106 92 148 Q 126 184 160 148 Q 194 106 228 148 Q 262 184 296 148 Q 318 124 332 148 L 332 186 L 24 186 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Telephoto lens barrel cradled safely in valley 1 -->
            <circle cx="126" cy="124" r="36" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>
            <circle cx="126" cy="124" r="24" fill="url(#db23-glass)" stroke="#0284c7" stroke-width="1.4"/>
            <text x="126" y="128" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0c4a6e">70-200mm</text>
            <!-- Prime lens in valley 2 -->
            <circle cx="262" cy="134" r="28" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <circle cx="262" cy="134" r="18" fill="url(#db23-glass)" stroke="#0284c7"/>
            <text x="262" y="138" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0c4a6e">50mm</text>
            <!-- Contact support dots -->
            <circle cx="96" cy="144" r="4" fill="#10b981"/>
            <circle cx="156" cy="144" r="4" fill="#10b981"/>
            <text x="178" y="208" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">左右2点弾性保持 → 棚開閉・地震でもレンズが転がらない!</text>
            ${r(46,218,264,"無硫黄・無可塑剤（銀接点黒化＆曇りゼロ）",!0)}
          </g>

          <!-- Right: Closed-Cell XPE vs Cheap Open-Cell PU Foam -->
          <g transform="translate(396, 82)">
            ${i(0,0,296,118,"✅ 独立気泡XPEフォーム（本機）","#16a34a","#f0fdf4")}
            ${[34,62,90,118].map(l=>`<circle cx="${l}" cy="64" r="11" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>`).join("")}
            <text x="142" y="54" font-size="9.4" font-weight="800" fill="#14532d">気泡が完全独立</text>
            <text x="142" y="70" font-size="8.8" font-weight="600" fill="#166534">吸水率 ＜ 0.01 g/cm³</text>
            <text x="142" y="86" font-size="8.8" font-weight="600" fill="#166534">20年経っても加水分解・粉化ゼロ</text>
            <text x="142" y="102" font-size="8.8" font-weight="600" fill="#166534">ESD導電配合で静電対策済</text>

            ${i(0,132,296,118,"❌ 安価な連続気泡ウレタン(PU)","#e11d48","#fff1f2")}
            <path d="M 26 192 Q 44 172 62 192 Q 80 212 98 192 Q 116 172 134 192" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="142" y="182" font-size="9.4" font-weight="800" fill="#9f1239">湿気を吸ってカビ温床に</text>
            <text x="142" y="198" font-size="8.8" font-weight="600" fill="#be123c">数年でボロボロ黒い粉塵へ崩壊</text>
            <text x="142" y="214" font-size="8.8" font-weight="600" fill="#be123c">硫黄・可塑剤ガスがレンズ曇り源</text>
          </g>
        `,cards:[{label:"美術館アーカイブ素材",line1:"電子線架橋 独立気泡XPE/EVA",line2:"無硫黄・無可塑剤で長期安全"},{label:"粉化・加水分解ゼロ",line1:"安価ウレタンのように崩壊しない",line2:"20年先までセンサーへ粉塵飛散なし"},{label:"波型2点ホールド",line1:"円筒レンズを優しく転がり防止",line2:"ESD配合で脱着時の帯電も抑制"}]});case"db_cri97_inspection_led":return e({badge:"DB24",stepTag:"Ra≥97 / 5000K / UVゼロ",title:"高演色Ra97（5000K）フリッカーフリー美術館級 庫内検品LEDバー",analogy:"紫外線ゼロで機材を傷めず、太陽光そのままの色でレンズのホコリを見抜く照明",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Left: Spectral Power Distribution (Ra97 vs Cheap Ra75 Blue LED) -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">発光スペクトル比較：紫励起フルスペクトルRa97 vs 安価LED</text>
            <!-- Axes -->
            <line x1="36" y1="194" x2="380" y2="194" stroke="#64748b" stroke-width="1.2"/>
            <line x1="36" y1="44" x2="36" y2="194" stroke="#64748b" stroke-width="1.2"/>
            <!-- UV forbidden zone (<400nm) -->
            <rect x="37" y="46" width="44" height="147" fill="#f3e8ff" opacity="0.7"/>
            <text x="59" y="64" text-anchor="middle" font-size="8.2" font-weight="800" fill="#6b21a8">UV域</text>
            <text x="59" y="76" text-anchor="middle" font-size="8.0" font-weight="800" fill="#16a34a">0.0!</text>
            <!-- Cheap LED spiky spectrum with cyan & deep-red gaps -->
            <path d="M 82 192 L 106 58 L 128 168 Q 186 120 244 102 Q 290 124 328 188 L 368 192" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="134" y="164" font-size="8.4" font-weight="700" fill="#64748b">安価LED：シアン谷＆赤不足</text>
            <!-- Full-Spectrum Ra97 Smooth Curve -->
            <path d="M 82 192 Q 112 96 154 90 Q 214 82 276 74 Q 332 82 368 192" fill="none" stroke="#d97706" stroke-width="3.2"/>
            <text x="250" y="64" text-anchor="middle" font-size="9.8" font-weight="900" fill="#b45309">本機 Ra≥97 / R9＞90（太陽光近似!）</text>
            <text x="82" y="208" font-size="8.4" fill="#475569">400nm</text>
            <text x="198" y="208" font-size="8.4" fill="#475569">550nm</text>
            <text x="344" y="208" font-size="8.4" fill="#475569">700nm</text>
            <text x="203" y="232" text-anchor="middle" font-size="9.2" font-weight="700" fill="#854d0e">定電流DCドライブ（フリッカー0%）＋ 開扉連動ソフトフェードイン点灯</text>
          </g>

          <!-- Right: 26° Angled Lighting Layout -->
          <g transform="translate(446, 82)">
            <rect x="0" y="0" width="246" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="123" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">左右26°内向き斜め照射の理由</text>
            <!-- Top-down cabinet view -->
            <rect x="30" y="42" width="186" height="114" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
            <!-- Left & right angled LED bars -->
            <rect x="36" y="136" width="12" height="14" fill="#f59e0b" transform="rotate(-26 42 143)"/>
            <rect x="198" y="136" width="12" height="14" fill="#f59e0b" transform="rotate(26 204 143)"/>
            <!-- Light cones hitting center camera -->
            <polygon points="44,136 96,68 134,82" fill="#fde047" opacity="0.35"/>
            <polygon points="202,136 150,68 112,82" fill="#fde047" opacity="0.35"/>
            <circle cx="123" cy="84" r="18" fill="#1e293b"/>
            <text x="123" y="88" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff">レンズ</text>
            <text x="123" y="176" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">正面ガラスへの映り込みゼロ!</text>
            <text x="123" y="194" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">前玉の微細チリ・クモリ・羽根油を</text>
            <text x="123" y="208" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">取り出す前に一目で早期発見できる</text>
            ${r(20,218,206,"UV放射 0.0 μW/lm・低発熱アルミバー",!0)}
          </g>
        `,cards:[{label:"太陽光級の色再現",line1:"Ra ≥ 97 / R9 > 90 / 5,000K",line2:"レンズコートの微妙な曇りも視認"},{label:"完全フリッカーゼロ",line1:"PWM点滅なしの定電流DC駆動",line2:"紫外線ゼロでゴム・革を傷めない"},{label:"26°内向きツイン",line1:"前面ガラスへ反射せず奥まで均一",line2:"扉センサー連動で優しくフェードON"}]});case"db_camera_lens_showcase":return e({badge:"DB25",stepTag:"ISO 9022-11 / ZEISS指針",title:"カメラ＆レンズ保管の科学：なぜ「35–45% RH 黄金ゾーン」一択なのか？",analogy:"高すぎればカビがガラスを酸で溶かし、低すぎればゴムと接着剤がひび割れる！",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Full-Width Relative Humidity 0% -> 100% Scientific Danger/Safe Map -->
          <g transform="translate(22, 82)">
            <rect x="0" y="0" width="676" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="338" y="21" text-anchor="middle" font-size="11.4" font-weight="900" fill="#0f172a">相対湿度（0%〜100% RH）によるカメラ・光学レンズ劣化メカニズム完全マップ</text>

            <!-- Band 1: 0-30% Over-Dry Hazard -->
            <rect x="20" y="38" width="176" height="148" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <rect x="20" y="38" width="176" height="26" rx="8" fill="#d97706"/>
            <text x="108" y="55" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">⚠️ 過乾燥危険 ＜ 30% RH</text>
            <text x="30" y="84" font-size="9.2" font-weight="800" fill="#92400e">• ゴムグリップ硬化・割れ</text>
            <text x="30" y="104" font-size="9.2" font-weight="800" fill="#92400e">• レンズ貼合せ接着剤収縮</text>
            <text x="30" y="124" font-size="9.2" font-weight="800" fill="#92400e">• ヘリコイドグリス分離</text>
            <text x="30" y="144" font-size="9.2" font-weight="800" fill="#92400e">• 静電気(ESD)破壊リスク増</text>
            <text x="108" y="172" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b45309">ZEISS公式: 30%未満厳禁</text>

            <!-- Band 2: 35-45% GOLDEN ZONE! -->
            <rect x="208" y="32" width="204" height="160" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>
            <rect x="208" y="32" width="204" height="28" rx="10" fill="#16a34a"/>
            <text x="310" y="50" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">✨ 黄金ゾーン 35–45% RH</text>
            <text x="310" y="82" text-anchor="middle" font-size="10.4" font-weight="900" fill="#14532d">カビ胞子は完全休眠!</text>
            <text x="310" y="102" text-anchor="middle" font-size="9.4" font-weight="700" fill="#166534">発芽に必要な水分活性(Aw)不足</text>
            <text x="310" y="124" text-anchor="middle" font-size="9.4" font-weight="700" fill="#166534">ゴム・革・グリスも最適弾性</text>
            <text x="310" y="144" text-anchor="middle" font-size="9.4" font-weight="700" fill="#166534">金属接点の電気化学腐食停止</text>
            <rect x="226" y="156" width="168" height="24" rx="12" fill="#ffffff" stroke="#16a34a"/>
            <text x="310" y="172" text-anchor="middle" font-size="9.5" font-weight="900" fill="#15803d">本機目標：上40% / 下35%</text>

            <!-- Band 3: 60-100% Fungal & Corrosion Hazard -->
            <rect x="424" y="38" width="232" height="148" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <rect x="424" y="38" width="232" height="26" rx="8" fill="#e11d48"/>
            <text x="540" y="55" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">☠️ カビ・腐食領域 ＞ 60% RH</text>
            <text x="434" y="84" font-size="9.2" font-weight="800" fill="#9f1239">• 好乾性カビ発芽 (Aspergillus / Eurotium)</text>
            <text x="434" y="104" font-size="9.2" font-weight="800" fill="#9f1239">• シュウ酸・クエン酸がAR膜＆ガラスを</text>
            <text x="434" y="118" font-size="9.2" font-weight="800" fill="#be123c">  永久に腐食（拭いても消えない曇り!）</text>
            <text x="434" y="140" font-size="9.2" font-weight="800" fill="#9f1239">• 70%超×3日＋暗所＋皮脂ホコリで急繁殖</text>
            <text x="434" y="160" font-size="9.2" font-weight="800" fill="#9f1239">• 基板・接点のイオンマイグレーション腐食</text>

            <!-- Bottom Scale Bar -->
            <rect x="20" y="204" width="636" height="12" rx="6" fill="#e2e8f0"/>
            <rect x="20" y="204" width="176" height="12" rx="6" fill="#f59e0b"/>
            <rect x="208" y="204" width="204" height="12" fill="#16a34a"/>
            <rect x="424" y="204" width="232" height="12" rx="6" fill="#e11d48"/>
            <text x="24" y="232" font-size="9.0" font-weight="800" fill="#92400e">0%</text>
            <text x="190" y="232" font-size="9.0" font-weight="800" fill="#92400e">30%</text>
            <text x="304" y="232" font-size="9.6" font-weight="900" fill="#15803d">40% 最適</text>
            <text x="420" y="232" font-size="9.0" font-weight="800" fill="#be123c">60%</text>
            <text x="630" y="232" font-size="9.0" font-weight="800" fill="#be123c">100%</text>
          </g>
        `,cards:[{label:"レンズカビの正体",line1:"ガラス自体ではなくホコリ・皮脂を食べ",line2:"出す「有機酸」がAR膜を永久エッチング"},{label:"乾かしすぎもNG",line1:"30%未満でゴム割れ＆バルサム剥離",line2:"冬はPEM逆極性で30%割れをガード"},{label:"防湿庫の価値",line1:"カメラバッグや押し入れは70%超の危険地帯",line2:"年中40%固定で数十年の資産価値を守る"}]});case"db_fireproof_battery_bay":return e({badge:"DB26",stepTag:"VDMA 24994 / 耐熱1000°C",title:"VDMA 24994思想 耐火セラミック断熱 ＆ 熱膨張シール充電ドロワー",analogy:"160℃を超えると20倍に膨らんで炎と煙を閉じ込める「バッテリー専用小型耐火金庫」",accent:"#dc2626",accentSoft:"#fee2e2",body:`
          <!-- Left: Normal vs Thermal Runaway Containment -->
          <g transform="translate(26, 82)">
            ${i(0,0,326,250,"通常時（安全充電・保管モード）","#475569","#f8fafc")}
            <!-- Steel + Ceramic Drawer Cutaway -->
            <rect x="28" y="48" width="270" height="118" rx="6" fill="#475569"/>
            <rect x="38" y="56" width="250" height="100" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
            <!-- Intumescent unexpanded thin strip -->
            <rect x="28" y="42" width="270" height="8" fill="#1e293b"/>
            <text x="163" y="80" text-anchor="middle" font-size="9.6" font-weight="800" fill="#334155">不燃セラミック断熱ライナー（耐熱＞1000°C）</text>
            <rect x="78" y="96" width="70" height="44" rx="4" fill="#1e293b"/>
            <text x="113" y="122" text-anchor="middle" font-size="8.8" font-weight="800" fill="#34d399">NP-FZ100</text>
            <rect x="174" y="96" width="70" height="44" rx="4" fill="#1e293b"/>
            <text x="209" y="122" text-anchor="middle" font-size="8.8" font-weight="800" fill="#34d399">V-Mount</text>
            <text x="163" y="186" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">常温時は薄型パッキンで普通に開閉可能</text>
            ${r(34,206,258,"上段カメラ室とは断熱隔壁(DB18)で隔離",!0)}
          </g>

          <!-- Right: Emergency >160°C Intumescent Seal Activation -->
          <g transform="translate(368, 82)">
            ${i(0,0,324,250,"🔥 万一の熱暴走時（＞160°C 自動封鎖!）","#dc2626","#fff1f2")}
            <!-- Camera zone safely protected above -->
            <rect x="26" y="38" width="272" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
            <text x="162" y="59" text-anchor="middle" font-size="9.8" font-weight="900" fill="#14532d">✅ 上段カメラ・レンズ室は完全に無傷!</text>
            <!-- Expanded 20x Intumescent Graphite Barrier -->
            <path d="M 26 84 Q 60 72 94 84 Q 128 72 162 84 Q 196 72 230 84 Q 264 72 298 84 L 298 106 L 26 106 Z" fill="#1e293b" stroke="#dc2626" stroke-width="1.8"/>
            <text x="162" y="98" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fde047">黒鉛熱膨張シール 20倍発泡で隙間を完全密閉!</text>
            <!-- Fire trapped inside ceramic box -->
            <rect x="28" y="106" width="268" height="84" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="162" y="138" text-anchor="middle" font-size="11.0" font-weight="900" fill="#b91c1c">🔥 炎・高温ガスをセラミック室に封込</text>
            <text x="162" y="160" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">背面安全リリーフ弁へ圧力を逃がし爆発防止</text>
            ${r(28,206,268,"欧州2026基準 VDMA 24994 耐火保管思想",!0)}
          </g>
        `,cards:[{label:"1,000°C耐火断熱",line1:"内壁全面に無機セラミックボード",line2:"NMC熱暴走熱を上段へ伝えない"},{label:"20倍発泡黒鉛シール",line1:"160°C超で化学発泡し隙間を封鎖",line2:"有毒な煙・炎のレンズ汚染を阻止"},{label:"2026年の新常識",line1:"リチウム電池は隔離保管が世界標準",line2:"数百万の光学機材と安全に共存"}]});case"db_usbc_pd31_charge_hub":return e({badge:"DB27",stepTag:"PD 3.1 100W / 50%保管充電",title:"USB-C PD 3.1（100W PPS）＆ 独立NTC温度遮断・庫内充電ハブ",analogy:"休む日は電池寿命が2倍伸びる「50%充電」で止め、発熱したら即遮断する賢い充電器",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Battery Calendar Aging Curve (100% vs 50% Storage Charge) -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="376" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="188" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">リチウム電池の放置劣化比較（100%満充電 vs 50%保管）</text>
            <line x1="42" y1="186" x2="352" y2="186" stroke="#64748b" stroke-width="1.2"/>
            <line x1="42" y1="44" x2="42" y2="186" stroke="#64748b" stroke-width="1.2"/>
            <!-- 50% SoC Storage Curve (Flat & Long Life!) -->
            <path d="M 44 58 Q 190 66 346 82" fill="none" stroke="#16a34a" stroke-width="3.2"/>
            <text x="196" y="56" font-size="9.6" font-weight="900" fill="#15803d">50%保管モード (3.85V)：3年後も90%超!</text>
            <!-- 100% Full Charge Storage Curve (Rapid Drop!) -->
            <path d="M 44 58 Q 160 116 346 168" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="5 3"/>
            <text x="150" y="148" font-size="9.4" font-weight="800" fill="#be123c">100%満充電放置 (4.20V)：SEI成長で劣化＆膨張!</text>
            <text x="44" y="202" font-size="8.6" fill="#475569">新品 0年</text>
            <text x="184" y="202" font-size="8.6" fill="#475569">1.5年</text>
            <text x="326" y="202" font-size="8.6" fill="#475569">3年経過</text>
            ${r(34,214,308,"撮影前夜だけワンタップで100%急速満充電へ切替!",!0)}
          </g>

          <!-- Right: 4-Bay Per-Slot NTC + VOC Cutoff Architecture -->
          <g transform="translate(416, 82)">
            <rect x="0" y="0" width="276" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="138" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">4ベイ独立 NTC監視 ＆ 10ms安全遮断</text>
            ${[0,1,2,3].map(l=>`
              <rect x="${18+l*62}" y="42" width="54" height="72" rx="6" fill="#1e293b" stroke="${l<2?"#10b981":"#38bdf8"}" stroke-width="1.6"/>
              <text x="${45+l*62}" y="66" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">Bay ${l+1}</text>
              <text x="${45+l*62}" y="84" text-anchor="middle" font-size="8.0" font-weight="700" fill="${l<2?"#34d399":"#7dd3fc"}">${l<2?"50%保持":"PD3.1"}</text>
              <circle cx="${45+l*62}" cy="100" r="5" fill="#f97316"/>
            `).join("")}
            <text x="138" y="132" text-anchor="middle" font-size="9.0" font-weight="800" fill="#c2410c">● 各スロット密着 NTCサーミスタ</text>
            <rect x="18" y="146" width="240" height="88" rx="8" fill="#fff7ed" stroke="#ea580c"/>
            <text x="138" y="166" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9a3412">三重セーフティ・カットオフ</text>
            <text x="28" y="185" font-size="8.8" font-weight="700" fill="#7c2d12">① 電池温度 ＞ 45°C → 該当ベイ10ms遮断</text>
            <text x="28" y="202" font-size="8.8" font-weight="700" fill="#7c2d12">② SGP41電解液ガス検知 → 全充電即停止</text>
            <text x="28" y="219" font-size="8.8" font-weight="700" fill="#7c2d12">③ PPS細粒度制御で充電ロス発熱を最小化</text>
          </g>
        `,cards:[{label:"電池長寿命ストレージ",line1:"長期休止は 3.85V (50% SoC) 自動保持",line2:"膨張・容量低下を劇的に抑制"},{label:"PD 3.1 PPS 100W",line1:"4ポート独立電力配分＆低発熱",line2:"NP-FZ100からVマウントまで対応"},{label:"個別NTC＆eFuse",line1:"45°C超またはVOC異常で10ms遮断",line2:"耐火ドロワー内で安心して充電"}]});case"db_uvc_265_280_sterilizer":return e({badge:"DB28",stepTag:"265+280nm / オゾン0.000",title:"デュアル波長 深紫外AlGaN UV-C LED（265nm＋280nm）防カビ殺菌室",analogy:"「DNAを切断＋修復道具も破壊」する二重紫外線で、光漏れ＆オゾンゼロ殺菌",accent:"#7c3aed",accentSoft:"#f3e8ff",body:`
          <!-- Left: Light-Trapped Vortex Labyrinth Chamber -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">完全遮光シェブロン迷路 ＆ 265+280nm 照射断面</text>
            <!-- Dark Labyrinth Chamber -->
            <rect x="28" y="42" width="300" height="148" rx="8" fill="#1e1b4b" stroke="#4c1d95" stroke-width="2"/>
            <!-- Top & Bottom Chevron Optical Light Traps -->
            <polyline points="42,58 76,48 110,58 144,48 178,58 212,48 246,58 280,48 314,58" fill="none" stroke="#94a3b8" stroke-width="4"/>
            <polyline points="42,174 76,184 110,174 144,184 178,174 212,184 246,174 280,184 314,174" fill="none" stroke="#94a3b8" stroke-width="4"/>
            <!-- UV-C LEDs + Cones -->
            ${[88,148,208,268].map((l,n)=>`
              <polygon points="${l},72 ${l-26},158 ${l+26},158" fill="url(#db28-uv)"/>
              <rect x="${l-10}" y="66" width="20" height="10" rx="2" fill="${n%2===0?"#a855f7":"#6366f1"}"/>
              <text x="${l}" y="89" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">${n%2===0?"265":"280"}</text>
            `).join("")}
            <!-- Fungal spore flowing through and inactivated -->
            <circle cx="96" cy="128" r="8" fill="#f43f5e"/>
            <line x1="108" y1="128" x2="248" y2="128" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#db28-arrBlue)"/>
            <circle cx="264" cy="128" r="8" fill="#94a3b8" stroke="#cbd5e1" stroke-dasharray="2 2"/>
            <text x="178" y="152" text-anchor="middle" font-size="9.2" font-weight="800" fill="#e9d5ff">空気中の浮遊カビ胞子だけをダクト内で無力化!</text>
            <text x="178" y="208" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">迷路バッフルにより庫内レンズ・ゴムへのUV漏れ ＝ 0.0%!</text>
            ${r(48,218,260,"水銀フリーAlGaN LED：有害オゾン発生 0 ppm",!0)}
          </g>

          <!-- Right: Dual-Wavelength Synergy Action Mechanism -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="148" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">2024–2026論文：265＋280nm 相乗殺菌</text>
            <rect x="16" y="38" width="264" height="62" rx="8" fill="#f3e8ff" stroke="#8b5cf6" stroke-width="1.4"/>
            <text x="28" y="57" font-size="10.2" font-weight="900" fill="#5b21b6">① 265 nm（DNA吸収ピーク直撃）</text>
            <text x="28" y="75" font-size="9.0" font-weight="600" fill="#6d28d9">カビ胞子の核酸(DNA/RNA)にチミン二量体を</text>
            <text x="28" y="89" font-size="9.0" font-weight="600" fill="#6d28d9">形成し、発芽・増殖能力を瞬時に破壊</text>

            <rect x="16" y="110" width="264" height="62" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
            <text x="28" y="129" font-size="10.2" font-weight="900" fill="#312e81">② 280 nm（タンパク質・修復酵素破壊）</text>
            <text x="28" y="147" font-size="9.0" font-weight="600" fill="#4338ca">DNAを自分で直す酵素（光回復・暗回復）を</text>
            <text x="28" y="161" font-size="9.0" font-weight="600" fill="#4338ca">同時に破壊し、耐性カビの再発芽を完全封鎖</text>

            <rect x="16" y="184" width="264" height="52" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="148" y="204" text-anchor="middle" font-size="9.8" font-weight="800" fill="#14532d">❌ 従来185nm水銀灯はオゾンでゴム劣化</text>
            <text x="148" y="222" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">✅ 本機AlGaN LEDは完全オゾンゼロ!</text>
          </g>
        `,cards:[{label:"265+280nm 相乗効果",line1:"DNA破壊＋修復酵素ブロックの二重撃",line2:"耐性の強いAspergillus胞子にも有効"},{label:"完全オゾンゼロ",line1:"水銀灯と違い185nm線を出さない",line2:"カメラゴム・パッキン劣化リスクゼロ"},{label:"二重の光学安全",line1:"迷路光トラップでレンズへ一切非照射",line2:"開扉時はDB12が1ms未満で物理遮断"}]});case"db_tio2_photocatalyst_mesh":return e({badge:"DB29",stepTag:"可視光450nm / C,N-TiO₂",title:"可視光応答型 C/Nドープ二酸化チタン（TiO₂）光触媒 ＆ 青色LED",analogy:"安全な青いLEDが当たるだけで24時間「カビのエサと臭い」を水とCO₂に分解する網",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Photocatalytic Bandgap & Radical Oxidation Diagram -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="414" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="207" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">可視光（450nm青色LED）駆動 光触媒酸化分解メカニズム</text>
            <!-- 450nm Blue LED Bar -->
            <rect x="44" y="40" width="326" height="24" rx="12" fill="#0284c7"/>
            <text x="207" y="56" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">450 nm 可視青色LED（夜間も24時間常時照射・安全長寿命）</text>
            <!-- Blue photons raining down -->
            ${[92,150,207,264,322].map(l=>`<line x1="${l}" y1="64" x2="${l}" y2="104" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#db29-arrBlue)"/>`).join("")}
            <!-- TiO2 Coated Mesh Surface -->
            <rect x="34" y="108" width="346" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="207" y="128" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0c4a6e">C/Nドープ アナターゼ型 TiO₂ 焼付ハニカムメッシュ</text>
            <text x="207" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">光励起で電子(e⁻)と正孔(h⁺)生成 → 表面に強力ラジカル(·OH / O₂•⁻)発生!</text>
            <!-- Oxidation Reaction Result -->
            <rect x="34" y="168" width="150" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
            <text x="109" y="187" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">有機VOC・カビ栄養</text>
            <text x="109" y="202" text-anchor="middle" font-size="8.6" font-weight="600" fill="#b45309">革臭・防虫臭・有機ガス</text>
            <line x1="186" y1="190" x2="226" y2="190" stroke="#16a34a" stroke-width="3" marker-end="url(#db29-arrGreen)"/>
            <rect x="230" y="168" width="150" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
            <text x="305" y="187" text-anchor="middle" font-size="9.6" font-weight="900" fill="#14532d">無害な CO₂ ＋ H₂O</text>
            <text x="305" y="202" text-anchor="middle" font-size="8.6" font-weight="600" fill="#166534">へ完全酸化分解（無臭化）</text>
            <text x="207" y="234" text-anchor="middle" font-size="9.0" font-weight="700" fill="#475569">触媒は消費されないため交換不要・焼付被膜で粉落ちゼロ</text>
          </g>

          <!-- Right: Bandgap Shift Comparison -->
          <g transform="translate(454, 82)">
            ${t(0,0,238,76,"C/Nドープの革新","450 nm応答","紫外線不要で可視青色光で高活性","#0284c7")}
            ${t(0,87,238,76,"稼働サイクル","24h 連続","夜間も庫内をクリーン維持","#16a34a")}
            ${t(0,174,238,76,"消耗品コスト","交換不要","耐熱焼付メッシュで半永久触媒","#4f46e5")}
          </g>
        `,cards:[{label:"可視光C/Nドープ",line1:"従来TiO₂の3.2eV壁をC/Nドープで低減",line2:"安全な450nm青色LEDで連続反応"},{label:"UV-C(DB28)との分担",line1:"DB28＝カビ胞子のDNA殺菌担当",line2:"DB29＝カビのエサ＆臭気の化学分解"},{label:"メンテナンスフリー",line1:"光触媒は反応で減らず半永久稼働",line2:"24時間ずっと清浄な保管環境を維持"}]});case"db_voc_carbon_hepa_filter":return e({badge:"DB30",stepTag:"HEPA H13 + 添着活性炭",title:"ヤシ殻活性炭 ＋ 酸性ガス吸着 ＆ HEPA H13 複合カートリッジ",analogy:"「N95マスク（粒子）」と「ガスマスク（有毒ガス）」を合体させた二重防衛",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: 2-Stage Filtration Cutaway -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="420" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="210" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">物理捕集（HEPA H13）× 化学吸着（ヤシ殻炭）二層断面</text>
            <!-- Incoming dirty air -->
            <text x="58" y="64" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">開扉時流入エア</text>
            <circle cx="42" cy="96" r="6" fill="#64748b"/>
            <circle cx="62" cy="116" r="4" fill="#e11d48"/>
            <text x="58" y="138" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">ホコリ・カビ胞子</text>
            <text x="58" y="152" text-anchor="middle" font-size="8.4" font-weight="700" fill="#d97706">シロキサン・H₂S</text>
            <line x1="88" y1="112" x2="116" y2="112" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db30-arrBlue)"/>

            <!-- Layer 1: Pleated HEPA H13 -->
            <rect x="120" y="54" width="82" height="126" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
            <polyline points="128,64 194,76 128,88 194,100 128,112 194,124 128,136 194,148 128,160 194,172" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
            <text x="161" y="196" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0369a1">① HEPA H13</text>
            <text x="161" y="210" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">0.3μm 99.97%捕集</text>

            <!-- Layer 2: Honeycomb Activated Carbon -->
            <rect x="214" y="54" width="84" height="126" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
            ${[70,96,122,148,168].map(l=>`
              <circle cx="236" cy="${l}" r="6" fill="#334155" stroke="#64748b"/>
              <circle cx="258" cy="${l}" r="6" fill="#334155" stroke="#64748b"/>
              <circle cx="280" cy="${l}" r="6" fill="#334155" stroke="#64748b"/>
            `).join("")}
            <text x="256" y="196" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">② 添着ヤシ殻炭</text>
            <text x="256" y="210" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">比表面積＞1100m²/g</text>

            <!-- Clean Air Out -->
            <line x1="302" y1="112" x2="334" y2="112" stroke="#16a34a" stroke-width="3.0" marker-end="url(#db30-arrGreen)"/>
            <rect x="338" y="76" width="68" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
            <text x="372" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#14532d">クリーン</text>
            <text x="372" y="124" text-anchor="middle" font-size="9.6" font-weight="900" fill="#14532d">乾燥空気</text>
            <text x="210" y="236" text-anchor="middle" font-size="9.0" font-weight="700" fill="#334155">工具不要スライド式（SGP41ガス積算値からスマホへ最適な交換時期を通知）</text>
          </g>

          <!-- Right: Target Pollutants Trapped -->
          <g transform="translate(460, 82)">
            ${t(0,0,232,76,"微粒子・胞子捕集","99.97%","HEPA H13（レンズへのホコリ激減）","#0284c7")}
            ${t(0,87,232,76,"シロキサン・硫黄吸着","＞1100 m²/g","光触媒で砕けないSi系曇り源を捕獲","#1e293b")}
            ${t(0,174,232,76,"交換メンテナンス","12–18ヶ月","上タブを引くだけ工具不要交換","#d97706")}
          </g>
        `,cards:[{label:"物理＋化学の二段",line1:"HEPAが粒子(胞子・ホコリ)を止め",line2:"活性炭が気体(曇り・腐食ガス)を吸着"},{label:"シロキサン対策",line1:"光触媒では分解できないSi系ガスを",line2:"ヤシ殻炭のナノ細孔が確実に捕捉"},{label:"スマート交換通知",line1:"SGP41のVOC累積データから計算",line2:"飽和する前にスマホで交換をお知らせ"}]});case"db_maglev_circulation_fan":return e({badge:"DB31",stepTag:"12 dBA / 磁気浮上10万h",title:"磁気浮上（マグレブ）超静音マイクロ循環ファン（12 dBA）",analogy:"軸が宙に浮いて擦れないから「ほぼ無音・油飛びゼロ」で湿気溜まりを消す扇風機",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Maglev Non-Contact Bearing Cutaway -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="376" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="188" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">マグレブ磁気浮上ローター ＆ 無油構造断面</text>
            <!-- Fan Shroud & Swept Blades -->
            <circle cx="122" cy="126" r="64" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
            ${[0,40,80,120,160,200,240,280,320].map(l=>`
              <path d="M 122 126 Q 138 92 122 68" fill="none" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round" transform="rotate(${l} 122 126)"/>
            `).join("")}
            <circle cx="122" cy="126" r="22" fill="#0284c7" stroke="#0f172a" stroke-width="1.6"/>
            <text x="122" y="130" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">浮上軸</text>
            <!-- Maglev Repulsion Zoom Box -->
            <rect x="208" y="54" width="150" height="142" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="283" y="74" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">軸受 拡大図</text>
            <rect x="234" y="88" width="98" height="18" rx="3" fill="#2563eb"/>
            <text x="283" y="100.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">ローター磁石 (N)</text>
            <text x="283" y="122" text-anchor="middle" font-size="9.0" font-weight="900" fill="#e11d48">↕ 磁力反発浮上!</text>
            <rect x="234" y="130" width="98" height="18" rx="3" fill="#2563eb"/>
            <text x="283" y="142.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">固定側磁石 (N)</text>
            <text x="283" y="168" text-anchor="middle" font-size="8.8" font-weight="800" fill="#15803d">機械摩擦 ＝ ゼロ!</text>
            <text x="283" y="182" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">グリス不要＝油飛びゼロ</text>
            ${r(44,212,288,"9枚後退翼が 0.15 m/s の静かな層流循環を供給",!0)}
          </g>

          <!-- Right: Noise Level Scale & Dead-Air Prevention -->
          <g transform="translate(416, 82)">
            <rect x="0" y="0" width="276" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="138" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">騒音レベル比較 ＆ デッドエア解消</text>
            <g transform="translate(18, 42)">
              <text x="0" y="12" font-size="9.2" font-weight="700" fill="#475569">一般的な図書館・深夜住宅街</text>
              <rect x="0" y="18" width="210" height="16" rx="4" fill="#cbd5e1"/>
              <text x="216" y="30" font-size="9.0" font-weight="800" fill="#475569">30–40 dBA</text>

              <text x="0" y="54" font-size="9.2" font-weight="700" fill="#475569">木の葉の触れ合う音</text>
              <rect x="0" y="60" width="126" height="16" rx="4" fill="#93c5fd"/>
              <text x="132" y="72" font-size="9.0" font-weight="800" fill="#1d4ed8">20 dBA</text>

              <text x="0" y="96" font-size="9.6" font-weight="900" fill="#0284c7">本機マグレブファン (DB31)</text>
              <rect x="0" y="102" width="76" height="20" rx="4" fill="#0284c7"/>
              <text x="84" y="116" font-size="10.6" font-weight="900" fill="#0369a1">≤ 12 dBA!</text>
            </g>
            ${t(18,176,114,60,"庫内湿度ムラ","±1.5%以内","隅の湿気溜まりゼロ","#16a34a")}
            ${t(144,176,114,60,"設計寿命 L₁₀","100,000 h","連続 11 年以上稼働","#0284c7")}
          </g>
        `,cards:[{label:"デッドエア撲滅",line1:"止まった空気は55%でもカビ温床",line2:"0.15m/s微風で隅々まで±1.5%均一"},{label:"無油・無接触寿命",line1:"マグレブ浮上で軸受摩耗ゼロ",line2:"レンズを汚すグリス飛散も完全ゼロ"},{label:"寝室置きの静音性",line1:"木の葉の音より静かな ≤ 12 dBA",line2:"深夜の録音室・寝室でも無音感覚"}]});case"db_laminar_air_plenum":return e({badge:"DB32",stepTag:"比例ダンパー / 閉ループ層流",title:"背面デュアルゾーン層流エアダクト ＆ 電動ダンパー分配プレナム",analogy:"乾いた清潔エアを上段と下段へ必要な分だけ自動振り分けする空調ダクト",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Side Cutaway of Cabinet Closed-Loop Laminar Airflow -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="430" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="215" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">側面断面：1基の除湿エンジンから上下独立2ゾーンへ比例配分</text>
            <!-- Rear Air Plenum Tower (Left of diagram = Rear of cabinet) -->
            <rect x="34" y="38" width="54" height="192" rx="5" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
            <text x="61" y="96" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8" transform="rotate(-90 61 96)">層流プレナム</text>
            <!-- Stepper Proportioning Damper Flap at center divider -->
            <line x1="42" y1="142" x2="80" y2="122" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
            <circle cx="61" cy="132" r="6" fill="#eab308" stroke="#0f172a"/>
            <!-- Upper Zone Airflow Loops -->
            <rect x="92" y="38" width="314" height="88" rx="6" fill="#eff6ff" stroke="#2563eb"/>
            <text x="250" y="56" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1d4ed8">上段カメラ室（40% RH 目標）</text>
            <path d="M 88 72 L 352 72 Q 378 72 378 92 Q 378 112 104 112" fill="none" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db32-arrBlue)"/>
            <text x="242" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">傾斜ルーバー吹出 → 棚スリット通過 → 還気</text>
            <!-- Divider Deck -->
            <rect x="92" y="130" width="314" height="10" fill="#64748b"/>
            <!-- Lower Zone Airflow Loops -->
            <rect x="92" y="144" width="314" height="86" rx="6" fill="#ecfeff" stroke="#0891b2"/>
            <text x="250" y="162" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e7490">下段シネマ室（35% RH 目標）</text>
            <path d="M 88 180 L 352 180 Q 378 180 378 198 Q 378 216 104 216" fill="none" stroke="#0891b2" stroke-width="2.6" marker-end="url(#db32-arrBlue)"/>
            <text x="242" y="202" text-anchor="middle" font-size="8.8" font-weight="700" fill="#155e75">下段開扉時はダンパー開度UPで80%集中送風!</text>
          </g>

          <!-- Right: Key Engineering Benefits -->
          <g transform="translate(470, 82)">
            ${t(0,0,222,76,"ステッパー比例羽根","0〜90°制御","上下の湿度偏差で自動配分","#d97706")}
            ${t(0,87,222,76,"完全閉ループ循環","外気混入 0","庫内空気だけを浄化＆除湿","#0284c7")}
            ${t(0,174,222,76,"薄型背面ダクト","省奥行設計","大口径望遠レンズの奥行を確保","#475569")}
          </g>
        `,cards:[{label:"1機2役デュアル配分",line1:"ステッパー駆動の比例ダンパーが",line2:"上段40%・下段35%を同時に維持"},{label:"閉ループ層流",line1:"傾斜ルーバー→棚スリット→吸気",line2:"外気を入れず庫内全体を均一化"},{label:"薄型スペース効率",line1:"背面壁に沿わせたスリム設計",line2:"レンズ収納の奥行を犠牲にしない"}]});case"db_pem_nafion_membrane":return e({badge:"DB33",stepTag:"PEM Nafion-117 / 3V DC",title:"固体高分子電解質膜（PEM / Nafion-117）無音・無排水 電解除湿コア",analogy:"3Vの電気で水分子だけを水素イオンに変え、壁の向こうへワープさせる魔法の膜",accent:"#0891b2",accentSoft:"#cffafe",body:`
          <!-- Full Electrochemical Membrane Cutaway -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="466" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="233" y="21" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0f172a">PEM固体高分子電解除湿 分子輸送メカニズム（左：庫内 → 右：庫外）</text>

            <!-- Interior Humid Air Zone -->
            <rect x="18" y="40" width="136" height="162" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
            <text x="86" y="58" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1d4ed8">庫内（陽極・除湿側）</text>
            <text x="86" y="84" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0284c7">2 H₂O (湿気)</text>
            <text x="86" y="106" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">↓ 3.0V 電気分解</text>
            <text x="86" y="130" text-anchor="middle" font-size="9.6" font-weight="800" fill="#059669">O₂↑ (庫内へ返却)</text>
            <text x="86" y="150" text-anchor="middle" font-size="9.8" font-weight="900" fill="#dc2626">＋ 4 H⁺ ＋ 4 e⁻</text>
            <text x="86" y="184" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">水滴(液体)ゼロ!</text>

            <!-- Anode Mesh -->
            <rect x="158" y="42" width="14" height="158" fill="#eab308" stroke="#854d0e"/>
            <!-- Nafion-117 Solid Polymer Membrane -->
            <rect x="172" y="42" width="122" height="158" fill="url(#db33-pem)" stroke="#0e7490" stroke-width="1.8"/>
            <text x="233" y="64" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">Nafion-117 固体膜</text>
            <text x="233" y="80" text-anchor="middle" font-size="8.4" font-weight="700" fill="#cffafe">(-SO₃⁻ プロトン通路)</text>
            <!-- H+ Protons crossing membrane -->
            ${[104,134,164].map(l=>`
              <line x1="176" y1="${l}" x2="288" y2="${l}" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#db33-arrRed)"/>
              <circle cx="233" cy="${l}" r="10" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>
              <text x="233" y="${l+3.5}" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">H⁺</text>
            `).join("")}
            <!-- Cathode Mesh -->
            <rect x="294" y="42" width="14" height="158" fill="#eab308" stroke="#854d0e"/>

            <!-- Exterior Discharge Zone -->
            <rect x="312" y="40" width="136" height="162" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="380" y="58" text-anchor="middle" font-size="9.6" font-weight="800" fill="#15803d">庫外（陰極・排気側）</text>
            <text x="380" y="86" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e293b">4 H⁺ ＋ O₂ ＋ 4 e⁻</text>
            <text x="380" y="108" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">↓ 外気酸素と再結合</text>
            <text x="380" y="136" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0284c7">2 H₂O (純水蒸気)</text>
            <text x="380" y="160" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">気体のまま静かに放出!</text>
            <text x="380" y="184" text-anchor="middle" font-size="8.6" font-weight="700" fill="#047857">ドレン水・タンク一切不要</text>

            <!-- Reverse Polarity Callout -->
            ${r(34,212,398,"💡 冬の30%割れ時：3V極性を反転すれば「逆向き微加湿」も可能!",!0)}
          </g>

          <!-- Right: KPI Stack -->
          <g transform="translate(502, 82)">
            ${t(0,0,192,76,"可動部品・騒音","0 dBA","完全固体素子・無振動","#0891b2")}
            ${t(0,87,192,76,"定常維持電力","0.8–1.8 W","3.0V DC 超低消費電力","#16a34a")}
            ${t(0,174,192,76,"双方向調湿","除湿⇄微加湿","極性反転で冬期過乾燥防止","#7c3aed")}
          </g>
        `,cards:[{label:"分子ワープ除湿",line1:"H₂OをH⁺へ分解して固体膜を横断",line2:"外側で再び気体H₂Oに戻し無排水排気"},{label:"完全無音・無振動",line1:"コンプレッサー・ファン・ドレン不要",line2:"2026年11月最新研究の電解除湿核"},{label:"冬期過乾燥ガード",line1:"真冬に30%未満へ下がりそうな時は",line2:"3V極性を反転して優しく微加湿!"}]});default:return null}}function p(f){switch(f){case"db_pem_ptir_electrodes":return e({badge:"DB34",stepTag:"Pt/IrO₂触媒 / 焼結Tiメッシュ",title:"白金・イリジウム（Pt/Ir）多孔質ガス拡散触媒電極 ＆ チタン給電網",analogy:"乾電池2本分（3V）の弱い電気で水をスムーズに分解し10年サビない貴金属の触媒網",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Left: MEA 5-Layer Catalyst & Faraday Control -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">MEA（膜電極接合体）5層サンドイッチ ＆ 触媒過電圧低減</text>
            <!-- 5 Vertical Sandwich Layers -->
            <rect x="34" y="46" width="54" height="128" rx="4" fill="url(#db34-steel)" stroke="#475569"/>
            <text x="61" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e293b" transform="rotate(-90 61 110)">焼結Tiメッシュ(+)</text>

            <rect x="92" y="46" width="58" height="128" rx="4" fill="#eab308" stroke="#854d0e"/>
            <text x="121" y="110" text-anchor="middle" font-size="8.8" font-weight="900" fill="#422006" transform="rotate(-90 121 110)">IrO₂ 陽極触媒層</text>

            <rect x="154" y="46" width="98" height="128" rx="4" fill="url(#db34-pem)" stroke="#0e7490"/>
            <text x="203" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">Nafion-117</text>
            <text x="203" y="124" text-anchor="middle" font-size="8.4" font-weight="700" fill="#cffafe">強酸プロトン膜</text>

            <rect x="256" y="46" width="58" height="128" rx="4" fill="#facc15" stroke="#854d0e"/>
            <text x="285" y="110" text-anchor="middle" font-size="8.8" font-weight="900" fill="#422006" transform="rotate(-90 285 110)">Pt 陰極触媒層</text>

            <rect x="318" y="46" width="54" height="128" rx="4" fill="url(#db34-steel)" stroke="#475569"/>
            <text x="345" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e293b" transform="rotate(-90 345 110)">焼結Tiメッシュ(−)</text>

            <text x="203" y="196" text-anchor="middle" font-size="9.5" font-weight="800" fill="#854d0e">ファラデー法則：除湿量 m ∝ 電流 I（1 mA単位で精密調湿！）</text>
            ${r(44,210,318,"焼結チタン不動態皮膜：強酸膜でも10万時間サビゼロ",!0)}
          </g>

          <!-- Right: Overpotential Reduction & Durability -->
          <g transform="translate(446, 82)">
            ${t(0,0,246,76,"動作電圧の低下","2.5–3.0 V DC","IrO₂ナノ触媒で過電圧を劇的低減","#ca8a04")}
            ${t(0,87,246,76,"連続耐用寿命","100,000 h+","約11年以上メンテナンスフリー","#16a34a")}
            ${t(0,174,246,76,"耐腐食給電網","焼結チタン","ステンレスと違い金属溶出ゼロ","#475569")}
          </g>
        `,cards:[{label:"陽極IrO₂ / 陰極Pt",line1:"水の分解と水蒸気再結合の反応壁を",line2:"貴金属ナノ粒子が劇的に引き下げる"},{label:"ファラデー精密制御",line1:"電流値に厳密比例して水分子を移動",line2:"乾かしすぎないデジタル調湿の鍵"},{label:"焼結チタンの強度",line1:"強酸性のNafion膜に接しても不腐食",line2:"10万時間超の長期安定動作を保証"}]});case"db_mof_zeolite_rotor_bed":return e({badge:"DB35",stepTag:"2026 RSC論文 / 0.80 g/g",title:"次世代Zr-MOF（NU-1008-SC-TFS）＋ ゼオライト4A ハイブリッド吸着床",analogy:"角砂糖1個でサッカー場なみの表面積！停電しても湿気を吸い続ける原子スポンジ",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: Hierarchical MOF Lattice + Zeolite 4A Dual Bed -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="386" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="193" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">2026年RSC論文 NU-1008-SC-TFS ＆ ゼオライト4A 二層構造</text>
            <!-- Top Layer: Zr-MOF Crystal Hexagonal Channels -->
            <rect x="24" y="38" width="338" height="84" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
            <text x="38" y="56" font-size="9.8" font-weight="900" fill="#065f46">上層：Zr-MOF 単結晶（NU-1008-SC-TFS）</text>
            <!-- Hexagonal pore illustration -->
            ${[64,112,160].map(l=>`<polygon points="${l},68 ${l+14},76 ${l+14},92 ${l},100 ${l-14},92 ${l-14},76" fill="#34d399" fill-opacity="0.35" stroke="#047857" stroke-width="1.5"/>`).join("")}
            <text x="190" y="78" font-size="8.8" font-weight="800" fill="#047857">1nm微細孔 ＋ 3nmメソ孔</text>
            <text x="190" y="94" font-size="8.6" font-weight="700" fill="#065f46">TFS配位子パッチで高耐久</text>
            <text x="190" y="110" font-size="8.8" font-weight="900" fill="#059669">容量 0.80 g/g・速度 0.34 mg/g·s</text>

            <!-- Bottom Layer: Molecular Sieve Zeolite 4A -->
            <rect x="24" y="132" width="338" height="68" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
            <text x="38" y="151" font-size="9.8" font-weight="900" fill="#1e293b">下層：合成ゼオライト4A（分子ふるい）</text>
            ${[52,82,112,142].map(l=>`<circle cx="${l}" cy="174" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`).join("")}
            <text x="168" y="172" font-size="8.8" font-weight="700" fill="#334155">細孔径 0.4 nm ＝ 水分子(0.28nm)選択捕捉</text>
            <text x="168" y="188" font-size="8.6" font-weight="700" fill="#0284c7">低湿度域(30–40%RH)でも強力吸着!</text>
            ${r(34,212,318,"停電時でも無電源で72時間以上 50%RH未満を維持",!0)}
          </g>

          <!-- Right: Water Uptake Capacity Bar Chart -->
          <g transform="translate(426, 82)">
            <rect x="0" y="0" width="266" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="133" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">吸着材の水分貯蔵力 比較 (g/g)</text>
            <g transform="translate(18, 44)">
              <text x="0" y="12" font-size="9.2" font-weight="700" fill="#64748b">従来ゼオライト単体</text>
              <rect x="0" y="18" width="68" height="18" rx="4" fill="#cbd5e1"/>
              <text x="74" y="31" font-size="9.2" font-weight="800" fill="#475569">0.22 g/g</text>

              <text x="0" y="56" font-size="9.2" font-weight="700" fill="#475569">シリカゲル（乾燥剤袋）</text>
              <rect x="0" y="62" width="96" height="18" rx="4" fill="#93c5fd"/>
              <text x="102" y="75" font-size="9.2" font-weight="800" fill="#1d4ed8">0.32 g/g</text>

              <text x="0" y="100" font-size="9.6" font-weight="900" fill="#059669">2026 Zr-MOF (NU-1008-SC-TFS)</text>
              <rect x="0" y="106" width="222" height="24" rx="4" fill="url(#db35-mof)"/>
              <text x="111" y="122" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">0.80 g/g（2.5倍超!）</text>
            </g>
            ${t(18,180,230,58,"反復サイクル安定性","97.7% 維持","RSC Chem. Sci. 2026 (d5sc10222g)","#059669")}
          </g>
        `,cards:[{label:"2026最新MOF論文実装",line1:"NU-1008-SC-TFS（SALI配位子補強）",line2:"シリカゲルの2.5倍超の圧倒的吸湿力"},{label:"低温再生＆長寿命",line1:"90–110°Cの低温で素早く水放出",line2:"反復再生で半永久的に買い替え不要"},{label:"停電パッシブ砦",line1:"万一の長期停電で電気が切れても",line2:"MOF＋ゼオライトが湿気を吸い続ける"}]});case"db_niti_sma_shutter":return e({badge:"DB36",stepTag:"NiTi形状記憶 / 10万回耐久",title:"ニチノール（NiTi）形状記憶合金 無モーター・デュアルシャッター",analogy:"温まると元の形を思い出して縮む不思議な金属バネが、無音で吸湿/排気を切替",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Left: Mode A - Adsorbing Inside (Room Temp Martensite) -->
          <g transform="translate(26, 82)">
            ${i(0,0,326,250,"① 吸湿モード（室温 ＜45°C：マルテンサイト相）","#0284c7","#f0f9ff")}
            <!-- Sorbent Box -->
            <rect x="108" y="64" width="110" height="92" rx="6" fill="url(#db36-mof)" stroke="#047857" stroke-width="1.6"/>
            <text x="163" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">Zr-MOF +</text>
            <text x="163" y="122" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">ゼオライト床</text>
            <!-- Inner shutter OPEN (Left) -->
            <line x1="100" y1="64" x2="72" y2="148" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
            <text x="54" y="60" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0369a1">庫内側：開!</text>
            <!-- Moist air entering -->
            <line x1="34" y1="110" x2="100" y2="110" stroke="#0284c7" stroke-width="2.8" marker-end="url(#db36-arrBlue)"/>
            <!-- Outer shutter CLOSED (Right) -->
            <line x1="226" y1="64" x2="226" y2="156" stroke="#1e293b" stroke-width="7"/>
            <text x="272" y="114" text-anchor="middle" font-size="9.2" font-weight="800" fill="#475569">外気側：密閉</text>
            <!-- Relaxed NiTi Spring -->
            <path d="M 116 178 Q 126 168 136 178 Q 146 188 156 178 Q 166 168 176 178 Q 186 188 196 178 Q 206 168 216 178" fill="none" stroke="#f43f5e" stroke-width="2.6"/>
            <text x="163" y="204" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0369a1">NiTiバネが柔らかい → バイアスバネで庫内吸湿</text>
            <text x="163" y="226" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">停電時も自動で「外気遮断側」へ戻る安全設計</text>
          </g>

          <!-- Right: Mode B - Regenerating Outside (>65°C Austenite) -->
          <g transform="translate(368, 82)">
            ${i(0,0,324,250,"② 再生排気モード（加熱 ＞65°C：オーステナイト相）","#e11d48","#fff1f2")}
            <!-- Heated Sorbent Box -->
            <rect x="106" y="64" width="110" height="92" rx="6" fill="url(#db36-heat)" stroke="#991b1b" stroke-width="1.6"/>
            <text x="161" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">PTC加熱再生</text>
            <text x="161" y="122" text-anchor="middle" font-size="9.0" font-weight="800" fill="#fef08a">(約 95–110°C)</text>
            <!-- Inner shutter CLOSED (Left) -->
            <line x1="98" y1="64" x2="98" y2="156" stroke="#1e293b" stroke-width="7"/>
            <text x="52" y="114" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9f1239">庫内側：密閉!</text>
            <!-- Outer shutter OPEN (Right) -->
            <line x1="224" y1="64" x2="254" y2="148" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
            <text x="272" y="60" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">外気側：開!</text>
            <!-- Vapor exiting outside -->
            <line x1="222" y1="110" x2="294" y2="110" stroke="#e11d48" stroke-width="2.8" marker-end="url(#db36-arrRed)"/>
            <!-- Contracted strong NiTi Spring -->
            <path d="M 134 178 Q 140 166 146 178 Q 152 190 158 178 Q 164 166 170 178 Q 176 190 182 178 Q 188 166 194 178" fill="none" stroke="#e11d48" stroke-width="3.6"/>
            <text x="162" y="204" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">NiTiバネが記憶形状へ強力収縮 → 自動切替!</text>
            <text x="162" y="226" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9f1239">モーター0個・ギア0個・動作音 0 dBA・10万回耐久</text>
          </g>
        `,cards:[{label:"日本発の天才機構",line1:"1982年東洋リビング初実用化の傑作",line2:"熱だけで動く無モーター相変態駆動"},{label:"逆流ゼロの気密",line1:"再生時は庫内側シャッターを完全封鎖",line2:"熱い湿気がカメラ室へ一切戻らない"},{label:"10万回超の信頼性",line1:"モーター焼損やギア摩耗が構造上ゼロ",line2:"数十年単位の故障知らずを支える"}]});case"db_batio3_ptc_heater":return e({badge:"DB37",stepTag:"BaTiO₃ キュリー点110°C",title:"チタン酸バリウム（BaTiO₃）自己温度制御PTCセラミック再生ヒーター",analogy:"110℃になると自動で電気を絞る「物理法則上絶対に燃えないセラミックヒーター」",accent:"#dc2626",accentSoft:"#fee2e2",body:`
          <!-- Left: PTC Resistance-Temperature Steep Curie Curve -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="406" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="203" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">BaTiO₃ キュリー温度（T_c ≈ 110°C）での10,000倍抵抗急増カーブ</text>
            <line x1="46" y1="196" x2="378" y2="196" stroke="#64748b" stroke-width="1.3"/>
            <line x1="46" y1="42" x2="46" y2="196" stroke="#64748b" stroke-width="1.3"/>
            <!-- Curie Vertical Threshold -->
            <line x1="226" y1="44" x2="226" y2="196" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="232" y="58" font-size="9.6" font-weight="900" fill="#dc2626">キュリー点 T_c ≈ 110°C</text>
            <!-- Resistance Log Curve -->
            <path d="M 52 178 L 194 172 Q 222 170 232 132 L 266 56 L 368 52" fill="none" stroke="#dc2626" stroke-width="3.4"/>
            <text x="122" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">低抵抗：素早く加熱</text>
            <text x="306" y="78" text-anchor="middle" font-size="9.4" font-weight="900" fill="#991b1b">抵抗 10⁴ 倍急増!</text>
            <text x="306" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b91c1c">P = V²/R → 発熱自動停止</text>
            <text x="18" y="122" font-size="8.6" font-weight="700" fill="#475569" transform="rotate(-90 18 122)">電気抵抗 R (対数)</text>
            <text x="212" y="212" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">素子温度 T (°C) →</text>
            ${r(44,218,318,"制御マイコンが故障しても絶対に過熱発火しない本質安全!",!0)}
          </g>

          <!-- Right: Power & Efficiency KPIs -->
          <g transform="translate(446, 82)">
            ${t(0,0,246,76,"1日平均消費電力","0.5–1.2 W","間欠再生のため年間電気代数百円!","#16a34a")}
            ${t(0,87,246,76,"再生温度の低温化","90–110°C","2026 Zr-MOF採用で従来比35%省エネ","#dc2626")}
            ${t(0,174,246,76,"結晶相転移安全","正方→立方晶","サーモスタット接点摩耗ゼロ","#d97706")}
          </g>
        `,cards:[{label:"本質安全セラミック",line1:"BaTiO₃がキュリー点で結晶転移",line2:"110°C超で抵抗1万倍→発火不能"},{label:"超省エネ間欠再生",line1:"数時間に1回だけ短時間加熱",line2:"平均0.5–1.2W（電気代月数十円）"},{label:"Zr-MOFとの黄金タッグ",line1:"低温脱着できるZr-MOF(DB35)により",line2:"従来150°C超から110°Cへ大幅省エネ"}]});case"db_peltier_tec_module":return e({badge:"DB38",stepTag:"Bi₂Te₃ / 20分急速回復",title:"急速回復用 テルル化ビスマス（Bi₂Te₃）ペルチェ熱電冷却ブースター",analogy:"扉を開けて湿気が入った時だけ起動し、20分以内に40%へ戻したらすぐ寝るターボ除湿",accent:"#2563eb",accentSoft:"#dbeafe",body:`
          <!-- Left: Bi2Te3 N/P Thermoelectric Couple + Pull-Down Curve -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Bi₂Te₃ ペルチェ半導体チップ 熱ポンピング断面</text>
            <!-- Cold Ceramic Side (Top/Interior) -->
            <rect x="38" y="42" width="280" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
            <text x="178" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0c4a6e">❄ 吸熱・冷却面（庫内側：約 6–8°C で結露捕集）</text>
            <!-- N-Type & P-Type Bi2Te3 Pillars -->
            ${[68,124,180,236,292].map((l,n)=>`
              <rect x="${l-16}" y="72" width="32" height="58" rx="3" fill="${n%2===0?"#2563eb":"#ea580c"}"/>
              <text x="${l}" y="106" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">${n%2===0?"N":"P"}</text>
              <line x1="${l}" y1="74" x2="${l}" y2="128" stroke="#ffffff" stroke-width="1.4" opacity="0.5"/>
            `).join("")}
            <!-- Hot Ceramic Side (Bottom/Exterior) -->
            <rect x="38" y="136" width="280" height="24" rx="4" fill="#fecdd3" stroke="#e11d48" stroke-width="1.6"/>
            <text x="178" y="152" text-anchor="middle" font-size="9.6" font-weight="900" fill="#9f1239">🔥 放熱面（庫外側：約 38–42°C → スカイブドフィンへ）</text>
            <text x="178" y="186" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e40af">2026論文(Int. J. Thermofluids)準拠：冷面 ＞2.5°C 着霜防止PID</text>
            ${r(38,206,280,"開扉スパイク時(RH＞52%)だけ一瞬ブースト起動!",!0)}
          </g>

          <!-- Right: Recovery Speed Curve after Door Opening -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="148" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">扉開閉後（65%→40% RH）回復スピード比較</text>
            <line x1="36" y1="186" x2="274" y2="186" stroke="#64748b"/>
            <line x1="36" y1="42" x2="36" y2="186" stroke="#64748b"/>
            <!-- 40% target line -->
            <line x1="36" y1="154" x2="274" y2="154" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4 2"/>
            <text x="270" y="148" text-anchor="end" font-size="8.6" font-weight="800" fill="#15803d">目標 40% RH</text>
            <!-- Slow desiccant-only curve -->
            <path d="M 40 58 Q 148 92 268 144" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="4 3"/>
            <text x="176" y="88" font-size="8.8" font-weight="700" fill="#64748b">乾燥剤単独：2〜3時間</text>
            <!-- Fast Hybrid Peltier Boost curve -->
            <path d="M 40 58 Q 74 148 118 154 L 268 154" fill="none" stroke="#2563eb" stroke-width="3.2"/>
            <text x="108" y="132" font-size="9.6" font-weight="900" fill="#1d4ed8">本機ターボ：＜ 20分!</text>
            <rect x="20" y="198" width="256" height="38" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
            <text x="148" y="215" text-anchor="middle" font-size="9.0" font-weight="800" fill="#1e40af">40%到達後はペルチェ自動スリープ (0W)!</text>
            <text x="148" y="229" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1d4ed8">定常維持はPEM＋Zr-MOFに任せて超省エネ</text>
          </g>
        `,cards:[{label:"ハイブリッドの極意",line1:"ペルチェの「速さ」とPEM/MOFの",line2:"「超省エネ・冬期強さ」をいいとこ取り"},{label:"20分スピード回復",line1:"梅雨のレンズ交換で65%に上がっても",line2:"カビが動く前に20分以内で40%復帰"},{label:"冬期凍結ゼロ制御",line1:"冷面温度を常に2.5°C以上に動的制限",line2:"従来ペルチェ機の霜付き故障を根絶"}]});case"db_hydrophilic_wick_drain":return e({badge:"DB39",stepTag:"無排水・タンクレス気化",title:"親水微細溝アルミ凝縮板 ＆ 毛細管PTFEウィック無排水気化機構",analogy:"ランプの芯のように水滴を裏側の温かい放熱板へ吸い出して勝手に蒸発させる仕組み",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Cross-Section of Tankless Capillary Drainage & Evaporation -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="672" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="336" y="21" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0f172a">完全無排水（水捨てタンク不要）毛細管ウィック輸送・自動気化プロセス</text>

            <!-- Step 1: Hydrophilic V-Groove Cold Plate (Interior) -->
            <rect x="26" y="42" width="166" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="109" y="61" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0c4a6e">① 親水V溝凝縮板（庫内）</text>
            ${[58,84,110,136,162].map(l=>`<line x1="${l}" y1="74" x2="${l}" y2="148" stroke="#0284c7" stroke-width="2.2"/>`).join("")}
            <circle cx="84" cy="112" r="5" fill="#0284c7"/>
            <circle cx="136" cy="134" r="5" fill="#0284c7"/>
            <rect x="42" y="156" width="134" height="22" rx="4" fill="#1e293b"/>
            <text x="109" y="170.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8">集水トラフ（接触角＜15°）</text>

            <!-- Step 2: Capillary PTFE Wick passing through Thermal Wall -->
            <rect x="220" y="42" width="196" height="148" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
            <text x="318" y="61" text-anchor="middle" font-size="9.8" font-weight="900" fill="#1e293b">② 断熱壁貫通 毛細管ウィック</text>
            <path d="M 176 167 C 228 167 248 167 272 132 C 296 96 344 96 446 96" fill="none" stroke="#0ea5e9" stroke-width="10" stroke-linecap="round"/>
            <path d="M 176 167 C 228 167 248 167 272 132 C 296 96 344 96 446 96" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 4"/>
            <text x="318" y="148" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">毛細管圧 ΔP = 2γcosθ / r</text>
            <text x="318" y="166" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">ポンプ不要・無電力で自動吸上!</text>
            <text x="318" y="182" text-anchor="middle" font-size="8.2" font-weight="600" fill="#059669">抗菌銀イオン担持焼結繊維</text>

            <!-- Step 3: Warm Exterior Heatsink Evaporation -->
            <rect x="444" y="42" width="202" height="148" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
            <text x="545" y="61" text-anchor="middle" font-size="9.8" font-weight="900" fill="#9f1239">③ 背面蒸発パッド（庫外 40°C）</text>
            <rect x="464" y="76" width="162" height="44" rx="6" fill="#fecdd3" stroke="#e11d48"/>
            <text x="545" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#881337">ペルチェ排熱で即座に気化!</text>
            <!-- Vapor wavy lines rising -->
            ${[490,526,562,598].map(l=>`<path d="M ${l} 168 Q ${l-8} 152 ${l} 138 Q ${l+8} 126 ${l} 122" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db39-arrBlue)"/>`).join("")}
            <text x="545" y="182" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">見えない水蒸気で自然消散</text>

            ${r(116,208,440,"365日 水捨て作業ゼロ・水漏れ事故ゼロ・抗菌10年ノーメンテ!",!0)}
          </g>
        `,cards:[{label:"親水V溝のスピード",line1:"接触角<15°コートで水滴が即流下",line2:"冷面の熱抵抗悪化を防いで高効率"},{label:"無電力毛細管輸送",line1:"ヤング・ラプラス圧で自動吸い上げ",line2:"排水ポンプなし＝騒音も故障もゼロ"},{label:"排熱リサイクル気化",line1:"ペルチェ裏の排熱で蒸発させるため",line2:"専用蒸発ヒーター電力も一切不要"}]});case"db_rear_skived_heatsink":return e({badge:"DB40",stepTag:"A1050スカイブド / 無音対流",title:"背面スカイブド・アルミ放熱フィン ＆ 排湿ルーバーカウリング",analogy:"アルミの塊から継ぎ目なく削り出した剣山が、無音の煙突上昇気流で熱と湿気を逃がす",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          <!-- Left: CNC Skiving Monolithic Cross-Section -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="386" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="193" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">一体削り起こし CNCスカイブドフィン ＆ 自然煙突対流</text>
            <!-- Monolithic Skived Fin Profile -->
            <rect x="38" y="156" width="310" height="22" rx="3" fill="url(#db40-steel)" stroke="#334155" stroke-width="1.5"/>
            <text x="193" y="171" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">A1050 純アルミベース（界面熱抵抗 R_int ＝ 0!）</text>
            ${Array.from({length:12},(l,n)=>`<rect x="${50+n*25}" y="66" width="7" height="92" rx="1.5" fill="url(#db40-steel)" stroke="#475569"/>`).join("")}
            <!-- Rising Natural Convection Arrows -->
            ${[82,158,234,310].map(l=>`<line x1="${l}" y1="146" x2="${l}" y2="42" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#db40-arrRed)"/>`).join("")}
            <text x="193" y="54" text-anchor="middle" font-size="9.6" font-weight="900" fill="#dc2626">↑ ファンレス自然上昇気流（煙突効果 0 dBA）</text>
            <text x="193" y="200" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">PEM排湿 ＋ Zr-MOF再生排気 ＋ ペルチェ＆ウィック放熱を一括処理</text>
            ${r(46,214,294,"保護カウリングが壁際30mmの通風隙間を自動確保",!0)}
          </g>

          <!-- Right: 3-Engine Exhaust Integration -->
          <g transform="translate(426, 82)">
            ${t(0,0,266,76,"界面熱抵抗 R_int","0.00 K/W","接着剤なし一体削り起こし純アルミ","#475569")}
            ${t(0,87,266,76,"ペルチェ高温側低減","−8°C 改善","COP向上＆毛細管ウィック即気化","#e11d48")}
            ${t(0,174,266,76,"背面冷却騒音","0 dBA","完全ファンレス自然対流放熱","#16a34a")}
          </g>
        `,cards:[{label:"スカイブド一体加工",line1:"1枚の純アルミから薄フィンを削出",line2:"接合面の熱ロスゼロで抜群の放熱"},{label:"完全ファンレス無音",line1:"縦長高密度フィンが煙突気流を生成",line2:"ホコリ詰まりや背面ファン故障ゼロ"},{label:"壁ベタ付け対策",line1:"外周カウリングで30mm空間を確保",line2:"設置ミスによる排湿阻害を防止"}]});case"db_gan_power_supply":return e({badge:"DB41",stepTag:"GaN >93% / 雷サージ4kV",title:"窒化ガリウム（GaN）マルチレベル電源 ＆ 4kV雷サージ保護基板",analogy:"365日つけっぱなしでも熱くならず電気代が激安で、落雷も入り口で防ぐ最新電源",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Light-Load Efficiency Comparison (GaN vs Legacy Silicon) -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="386" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="193" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">軽負荷（1〜3W 定常待機時）の電源変換効率比較</text>
            <line x1="42" y1="186" x2="360" y2="186" stroke="#64748b"/>
            <line x1="42" y1="44" x2="42" y2="186" stroke="#64748b"/>
            <!-- GaN Flat High Curve -->
            <path d="M 46 62 Q 160 52 352 50" fill="none" stroke="#16a34a" stroke-width="3.4"/>
            <text x="198" y="48" text-anchor="middle" font-size="9.6" font-weight="900" fill="#15803d">本機 GaN マルチレベル：1Wでも ＞93% 高効率!</text>
            <!-- Legacy Silicon Drop at Light Load -->
            <path d="M 46 154 Q 124 104 352 84" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3"/>
            <text x="198" y="138" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">従来シリコン電源：軽負荷で60%へ急落（発熱ロス大）</text>
            <text x="54" y="202" font-size="8.6" fill="#475569">1W (定常)</text>
            <text x="184" y="202" font-size="8.6" fill="#475569">20W (再生)</text>
            <text x="314" y="202" font-size="8.6" fill="#475569">100W (充電)</text>
            ${r(34,214,318,"Fraunhofer IAF GaN高効率変換思想を常時家電へ適用",!0)}
          </g>

          <!-- Right: 4 Isolated Power Rails + 4kV Lightning Protection -->
          <g transform="translate(426, 82)">
            <rect x="0" y="0" width="266" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="133" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">4系統強化絶縁 ＆ 雷サージ防御</text>
            <rect x="18" y="38" width="230" height="44" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="133" y="56" text-anchor="middle" font-size="9.8" font-weight="900" fill="#92400e">⚡ AC 100–240V 入口：MOV+GDT</text>
            <text x="133" y="72" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">4 kV 落雷サージを入り口で即時クランプ</text>

            <rect x="18" y="94" width="110" height="62" rx="7" fill="#ecfeff" stroke="#0891b2"/>
            <text x="73" y="114" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0e7490">3.0V 定電流</text>
            <text x="73" y="132" text-anchor="middle" font-size="8.4" font-weight="600" fill="#155e75">PEM膜専用</text>

            <rect x="138" y="94" width="110" height="62" rx="7" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="193" y="114" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">3.3V 低雑音</text>
            <text x="193" y="132" text-anchor="middle" font-size="8.4" font-weight="600" fill="#166534">SHT45 / IoT</text>

            <rect x="18" y="168" width="110" height="62" rx="7" fill="#eff6ff" stroke="#2563eb"/>
            <text x="73" y="188" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1d4ed8">12V/24V 動力</text>
            <text x="73" y="206" text-anchor="middle" font-size="8.4" font-weight="600" fill="#1e40af">ペルチェ/LED</text>

            <rect x="138" y="168" width="110" height="62" rx="7" fill="#fff7ed" stroke="#ea580c"/>
            <text x="193" y="188" text-anchor="middle" font-size="9.4" font-weight="800" fill="#c2410c">100W PD3.1</text>
            <text x="193" y="206" text-anchor="middle" font-size="8.4" font-weight="600" fill="#9a3412">充電ハブ分離</text>
          </g>
        `,cards:[{label:"軽負荷に強いGaN",line1:"24時間稼働の1–3W帯で効率93%超",line2:"電源の発熱を抑え庫内温度も安定"},{label:"落雷サージ防御",line1:"MOV＋GDTで4kV異常電圧を吸収",line2:"充電中カメラ電池や基板を保護"},{label:"4系統ノイズ分離",line1:"100W充電のスイッチング雑音を",line2:"精密SHT45センサー系から完全絶縁"}]});case"db_supercap_backup_pack":return e({badge:"DB42",stepTag:"EDLC + LiFePO₄ / 72h",title:"スーパーキャパシタ ＆ LiFePO₄（リン酸鉄）停電バックアップ電源",analogy:"停電の瞬間にスマホへ通報を飛ばし、72時間ずっと記録と解錠を守る非常電源",accent:"#16a34a",accentSoft:"#dcfce7",body:`
          <!-- Outage Resilience Timeline (0ms -> 72h) -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="672" height="156" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="336" y="21" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0f172a">停電発生から 72 時間までの無停止フェイルセーフ・タイムライン</text>

            <!-- T=0ms: Power Cut -->
            <rect x="20" y="40" width="144" height="98" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="92" y="60" text-anchor="middle" font-size="10.0" font-weight="900" fill="#9f1239">⚡ t = 0 ms</text>
            <text x="92" y="80" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">AC停電・断線検知</text>
            <text x="92" y="100" text-anchor="middle" font-size="8.6" font-weight="600" fill="#881337">EDLCキャパシタが</text>
            <text x="92" y="114" text-anchor="middle" font-size="8.6" font-weight="600" fill="#881337">瞬断ゼロで引き継ぎ</text>

            <line x1="164" y1="88" x2="188" y2="88" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db42-arrBlue)"/>

            <!-- T=1s: Emergency Push Alert -->
            <rect x="192" y="40" width="148" height="98" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
            <text x="266" y="60" text-anchor="middle" font-size="10.0" font-weight="900" fill="#1d4ed8">📱 t = 1 秒</text>
            <text x="266" y="80" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e40af">スマホ緊急通知送信</text>
            <text x="266" y="100" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1d4ed8">EDLCの瞬発大電流で</text>
            <text x="266" y="114" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1d4ed8">Wi-Fi/Matterアラート</text>

            <line x1="340" y1="88" x2="364" y2="88" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db42-arrGreen)"/>

            <!-- T=0..72h: LFP Continuous Logging & Biometrics -->
            <rect x="368" y="40" width="144" height="98" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="440" y="60" text-anchor="middle" font-size="10.0" font-weight="900" fill="#14532d">🔋 0〜72 時間</text>
            <text x="440" y="80" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">LiFePO₄ 省電力継続</text>
            <text x="440" y="100" text-anchor="middle" font-size="8.6" font-weight="600" fill="#166534">SHT45記録・E-Ink更新</text>
            <text x="440" y="114" text-anchor="middle" font-size="8.6" font-weight="600" fill="#166534">＆指紋ロック解錠OK!</text>

            <line x1="512" y1="88" x2="534" y2="88" stroke="#059669" stroke-width="2.6" marker-end="url(#db42-arrGreen)"/>

            <!-- Passive MOF Backup -->
            <rect x="538" y="40" width="116" height="98" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
            <text x="596" y="60" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">🛡️ 同時稼働</text>
            <text x="596" y="80" text-anchor="middle" font-size="9.2" font-weight="800" fill="#047857">Zr-MOF 吸湿</text>
            <text x="596" y="100" text-anchor="middle" font-size="8.4" font-weight="600" fill="#065f46">無電源のまま庫内</text>
            <text x="596" y="114" text-anchor="middle" font-size="8.4" font-weight="600" fill="#065f46">50%未満をキープ</text>
          </g>

          <!-- Bottom Safety Comparison -->
          <g transform="translate(24, 250)">
            ${t(0,0,214,82,"LFP 熱暴走閾値","＞ 270°C","通常Li-Po(210°C)比で圧倒的安全","#16a34a")}
            ${t(229,0,214,82,"フロート待機寿命","10年+ / 無膨張","3,000回充放電・ガス膨張ゼロ","#0284c7")}
            ${t(458,0,214,82,"EDLC 瞬発切替","＜ 1 ms","データ破損＆通知失敗を完全防止","#7c3aed")}
          </g>
        `,cards:[{label:"瞬発EDLC＋持久LFP",line1:"EDLCが停電直後の緊急通信を担い",line2:"LFPが72時間の記録と解錠を継続"},{label:"膨らまないリン酸鉄",line1:"Li-Poのように数年で膨張・発火せず",line2:"24時間満充電待機に最適な安全化学"},{label:"完全な停電対策",line1:"電子制御はDB42、除湿はDB35 MOF",line2:"災害時もカメラ資産を確実に防衛"}]});case"db_esd_copper_ground_bus":return e({badge:"DB43",stepTag:"1MΩ安全抵抗 / C1100銅",title:"1MΩ安全保護抵抗内蔵 銅アースバスバー ＆ 等電位ボンディング",analogy:"集めた静電気は一瞬で逃がし、万一の感電電流は完全にせき止める銅の排水管",accent:"#b45309",accentSoft:"#fef3c7",body:`
          <!-- Equipotential Grounding Circuit Diagram -->
          <g transform="translate(24, 82)">
            <rect x="0" y="0" width="672" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="336" y="21" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0f172a">IEC 61340-5-1 等電位ボンディング ＆ 1MΩ人体安全制限回路</text>

            <!-- 4 Bonded Cabinet Subsystems on Left -->
            <rect x="22" y="42" width="168" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="106" y="63" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0c4a6e">ガラスITO導電膜 (DB03)</text>

            <rect x="22" y="84" width="168" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/>
            <text x="106" y="105" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e40af">ESD粉体塗膜 (DB15)</text>

            <rect x="22" y="126" width="168" height="34" rx="6" fill="#f1f5f9" stroke="#475569"/>
            <text x="106" y="147" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e293b">鋼球レール＆棚板 (DB21/22)</text>

            <rect x="22" y="168" width="168" height="34" rx="6" fill="#e2e8f0" stroke="#334155"/>
            <text x="106" y="189" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">XPE導電マット (DB23)</text>

            <!-- Vertical C1100 Copper Busbar -->
            <line x1="190" y1="59" x2="236" y2="59" stroke="#d97706" stroke-width="2.6"/>
            <line x1="190" y1="101" x2="236" y2="101" stroke="#d97706" stroke-width="2.6"/>
            <line x1="190" y1="143" x2="236" y2="143" stroke="#d97706" stroke-width="2.6"/>
            <line x1="190" y1="185" x2="236" y2="185" stroke="#d97706" stroke-width="2.6"/>
            <rect x="236" y="42" width="24" height="162" rx="4" fill="url(#db43-copper)" stroke="#9a3412" stroke-width="1.5"/>
            <text x="248" y="124" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff" transform="rotate(-90 248 124)">C1100 銅バスバー</text>

            <!-- 1 MΩ Safety Current-Limiting Resistor -->
            <line x1="260" y1="122" x2="300" y2="122" stroke="#d97706" stroke-width="3.2"/>
            <rect x="300" y="96" width="142" height="52" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
            <text x="371" y="118" text-anchor="middle" font-size="11.0" font-weight="900" fill="#92400e">安全抵抗 1.0 MΩ</text>
            <text x="371" y="136" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">高耐圧モールド内蔵</text>
            <line x1="442" y1="122" x2="482" y2="122" stroke="#16a34a" stroke-width="3.2" marker-end="url(#db43-arrGreen)"/>

            <!-- Earth Ground Symbol + Safety Calculation Box -->
            <rect x="486" y="44" width="166" height="158" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
            <!-- Ground symbol -->
            <line x1="569" y1="58" x2="569" y2="82" stroke="#15803d" stroke-width="2.8"/>
            <line x1="546" y1="82" x2="592" y2="82" stroke="#15803d" stroke-width="2.8"/>
            <line x1="554" y1="90" x2="584" y2="90" stroke="#15803d" stroke-width="2.4"/>
            <line x1="562" y1="98" x2="576" y2="98" stroke="#15803d" stroke-width="2.0"/>
            <text x="569" y="120" text-anchor="middle" font-size="10.0" font-weight="900" fill="#14532d">地球アース端子</text>
            <text x="569" y="142" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">静電気放電：＜ 1 ms!</text>
            <text x="569" y="160" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">万一100V接触しても</text>
            <text x="569" y="176" text-anchor="middle" font-size="9.4" font-weight="900" fill="#047857">0.1 mA（人体無感安全）</text>

            <text x="336" y="230" text-anchor="middle" font-size="9.4" font-weight="700" fill="#92400e">庫内の全部品を同じ電位へ結ぶことで、カメラと棚の間のパチッ電位差スパークを完全に消去!</text>
          </g>
        `,cards:[{label:"等電位ボンディング",line1:"扉ガラス・塗膜・棚板・マットを",line2:"1本の純銅バーで同電位化"},{label:"1MΩの魔法の役割",line1:"静電気は1ms未満で素早く逃がしつつ",line2:"万一の感電電流は0.1mA以下に制限"},{label:"冬場の安心感",line1:"乾燥した防湿庫からカメラを出す際",line2:"CMOSや電子接点のESD破損を防止"}]});case"db_seismic_gel_feet_anchor":return e({badge:"DB44",stepTag:"震度7制振 / tan δ >0.6",title:"制振粘弾性ゲル内蔵 耐震アジャスター脚 ＆ 壁面転倒防止アンカー",analogy:"震度7の揺れを吸収する青いゲル脚＋箱のゆがみを直す水平ネジ＋倒れない壁の命綱",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Seismic Gel Foot Cutaway + Hysteresis Damping -->
          <g transform="translate(26, 82)">
            <rect x="0" y="0" width="356" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
            <text x="178" y="21" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">耐震アジャスター脚 内部構造（4隅設置）</text>
            <!-- Cabinet Bottom Deck -->
            <rect x="64" y="42" width="228" height="20" rx="3" fill="url(#db44-steel)" stroke="#334155"/>
            <!-- M10 Stainless Leveling Screw -->
            <rect x="162" y="62" width="32" height="40" fill="#94a3b8" stroke="#334155"/>
            <rect x="140" y="96" width="76" height="16" rx="3" fill="#1e293b"/>
            <!-- Viscoelastic Blue Seismic Gel Puck -->
            <rect x="114" y="112" width="128" height="32" rx="8" fill="#0ea5e9" fill-opacity="0.78" stroke="#0284c7" stroke-width="2"/>
            <text x="178" y="132" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">粘弾性制振ゲル (tan δ＞0.6)</text>
            <!-- High-friction floor shoe -->
            <rect x="104" y="144" width="148" height="14" rx="4" fill="#334155"/>
            <!-- Floor & Seismic Wave -->
            <line x1="28" y1="160" x2="328" y2="160" stroke="#475569" stroke-width="2.2"/>
            <path d="M 42 178 Q 62 164 82 178 Q 102 192 122 178 Q 142 164 162 178" fill="none" stroke="#e11d48" stroke-width="2.4"/>
            <text x="234" y="182" font-size="9.2" font-weight="800" fill="#be123c">地震波エネルギー → ゲル内部で熱減衰!</text>
            ${o(178,82,82,92,1,"M10 水平ネジ","±12mm 床傾き補正","#0f172a","end")}
            ${r(34,206,288,"床の傾き補正 ＝ 筐体のねじれ解消 → 扉気密UP!",!0)}
          </g>

          <!-- Right: Wall Anti-Tip Anchor & Triple Seismic Defense -->
          <g transform="translate(396, 82)">
            <rect x="0" y="0" width="296" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="148" y="21" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">上部背面 壁面L字アンカー ＆ 三重耐震</text>
            <!-- Wall & Cabinet Top Schematic -->
            <rect x="28" y="42" width="32" height="114" fill="#cbd5e1" stroke="#64748b"/>
            <text x="44" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#334155" transform="rotate(-90 44 102)">壁面間柱</text>
            <rect x="86" y="72" width="176" height="84" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
            <text x="174" y="118" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0f172a">防湿庫 上部天面</text>
            <!-- Heavy Stainless L-Bracket -->
            <path d="M 60 48 L 60 72 L 128 72" fill="none" stroke="#dc2626" stroke-width="6.5" stroke-linejoin="round"/>
            <circle cx="60" cy="56" r="3.5" fill="#ffffff"/>
            <circle cx="110" cy="72" r="3.5" fill="#ffffff"/>
            <text x="180" y="58" text-anchor="middle" font-size="9.4" font-weight="900" fill="#dc2626">SUS304 耐震L字金具 ×2</text>
            <rect x="18" y="170" width="260" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
            <text x="148" y="190" text-anchor="middle" font-size="9.6" font-weight="800" fill="#14532d">日本の大地震に備える三重防衛</text>
            <text x="28" y="208" font-size="8.6" font-weight="700" fill="#166534">① 粘弾性ゲル脚で横揺れ・突き上げを吸収</text>
            <text x="28" y="224" font-size="8.6" font-weight="700" fill="#166534">② 壁アンカーで転倒防止 ＋ ③ 棚リップ(DB22)</text>
          </g>
        `,cards:[{label:"高減衰ゲル制振",line1:"損失係数 tan δ > 0.6 の粘弾性ゲル",line2:"震度7の揺れを熱に変えて機材保護"},{label:"水平出しと気密",line1:"4隅M10ネジで±12mmの精密調整",line2:"箱の歪みを消して扉パッキン最適化"},{label:"壁面転倒防止",line1:"背面上部SUS304耐震L字金具2基",line2:"背の高い大容量機でも前倒れゼロ"}]});default:return null}}function C(f){switch(f){case"db_glazing_uchannel_blocks":return e({badge:"DB45",stepTag:"EPDM Shore A 80",title:"EPDMグレージングUチャネル ＆ セッティングブロックの強化ガラス保護断面",analogy:"重い強化ガラスをアルミ枠から宙に浮かせて守る、硬めスニーカーの中敷き＆全周ゴム緩衝材",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- Left: Glazing Cross Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="336" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="168" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">下枠グレージング断面（金属直接接触ゼロ構造）</text>
            <!-- Aluminum frame U-pocket -->
            <path d="M 62 190 L 62 84 L 96 84 L 96 164 L 222 164 L 222 84 L 256 84 L 256 190 Z" fill="url(#db45-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <!-- EPDM U-channel gasket -->
            <path d="M 98 86 L 116 86 L 116 146 L 202 146 L 202 86 L 220 86 L 220 162 L 98 162 Z" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
            <!-- Multi-lip fins -->
            <path d="M 116 98 L 126 102 L 116 108 M 116 120 L 126 124 L 116 130" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
            <path d="M 202 98 L 192 102 L 202 108 M 202 120 L 192 124 L 202 130" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
            <!-- Shore A 80 Setting Block -->
            <rect x="118" y="132" width="82" height="16" rx="3" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.3"/>
            <text x="159" y="143" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff">Shore A 80 ブロック</text>
            <!-- 4mm Tempered Glass -->
            <rect x="128" y="42" width="62" height="90" rx="2" fill="url(#db45-glass)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="159" y="88" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">強化ガラス</text>
            <text x="159" y="101" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">4.0 mm</text>
            <!-- Thermal expansion arrows -->
            <line x1="128" y1="62" x2="108" y2="62" stroke="#d97706" stroke-width="1.6" marker-end="url(#db45-arrAmber)"/>
            <line x1="190" y1="62" x2="210" y2="62" stroke="#d97706" stroke-width="1.6" marker-end="url(#db45-arrAmber)"/>
            <text x="159" y="36" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b45309">熱膨張差をリップが吸収</text>
            ${o(159,140,224,214,1,"セッティングブロック","最小厚3mm・自重支持","#0284c7")}
            ${o(106,128,108,214,2,"EPDM Uチャネル","全周金属接触ゼロ","#334155","end")}
            <text x="168" y="244" text-anchor="middle" font-size="9.0" font-weight="700" fill="#475569">アルミ(23.4) vs ガラス(8.5×10⁻⁶/K) の伸縮差を安全に逃がす</text>
          </g>

          <!-- Right: Quarter-Span Placement & Comparison -->
          <g transform="translate(372, 80)">
            ${i(0,0,322,134,"✅ 国際規格 1/4スパン 2点支持（SANS 10137準拠）","#0284c7","#f0f9ff")}
            <rect x="44" y="40" width="234" height="62" rx="4" fill="url(#db45-glass)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="161" y="75" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0c4a6e">強化ガラス扉 自重分散（均一荷重）</text>
            <!-- 2 Setting blocks at 1/4 span -->
            <rect x="86" y="102" width="32" height="10" rx="2" fill="#0369a1"/>
            <rect x="204" y="102" width="32" height="10" rx="2" fill="#0369a1"/>
            <text x="102" y="124" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">1/4点</text>
            <text x="220" y="124" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">3/4点</text>

            ${i(0,144,322,110,"❌ 金属直置き（安価フレームの破損原因）","#e11d48","#fff1f2")}
            <rect x="26" y="182" width="106" height="52" rx="3" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <path d="M 78 234 L 68 214 L 84 202 L 72 186 M 78 234 L 94 218 L 110 208" fill="none" stroke="#e11d48" stroke-width="1.8"/>
            <circle cx="78" cy="234" r="4" fill="#e11d48"/>
            <text x="148" y="198" font-size="9.8" font-weight="800" fill="#881337">アルミ角とガラス端面が接触</text>
            <text x="148" y="216" font-size="9.0" font-weight="600" fill="#9f1239">微小欠け → 圧縮応力解放</text>
            <text x="148" y="234" font-size="9.0" font-weight="800" fill="#e11d48">→ 突然の全面粉砕リスク!</text>
          </g>
        `,cards:[{label:"核心パーツ",line1:"EPDM U字溝 ＋ Shore A 80座",line2:"硫黄フリー過酸化物架橋ゴム"},{label:"物理的メリット",line1:"金属直接接触・エッジ割れゼロ",line2:"1/4スパン支持で枠歪み分散"},{label:"カメラを守る意味",line1:"20年開閉しても強化ガラス安全",line2:"低アウトガスでレンズ曇りゼロ"}]});case"db_miter_corner_cleats":return e({badge:"DB46",stepTag:"SUS304 / ±0.05°",title:"45°マイター角SUS304 L字クリート ＆ くさび引き寄せ機構",analogy:"アルミ枠の空洞内に隠れた鉄骨のL字カギ爪で、四隅を90.0°ピッタリにロック",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Miter Cutaway Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="380" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="190" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">アルミ中空枠 45°コーナー内部透視図</text>
            <!-- Vertical hollow aluminum extrusion -->
            <polygon points="56,50 132,50 132,226 56,226" fill="url(#db46-dark)" opacity="0.22" stroke="#334155" stroke-width="1.6"/>
            <!-- Horizontal hollow aluminum extrusion -->
            <polygon points="56,50 296,50 296,126 132,126" fill="url(#db46-dark)" opacity="0.22" stroke="#334155" stroke-width="1.6"/>
            <!-- 45 degree miter seam -->
            <line x1="56" y1="50" x2="132" y2="126" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>
            <!-- SUS304 Internal L-Cleat -->
            <path d="M 74 68 L 246 68 L 246 108 L 114 108 L 114 206 L 74 206 Z" fill="url(#db46-steel)" stroke="#0f172a" stroke-width="1.8"/>
            <!-- Tapered hex set screws -->
            <circle cx="176" cy="88" r="9" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="222" cy="88" r="9" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="94" cy="146" r="9" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="94" cy="184" r="9" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <!-- Pull-together arrows -->
            <line x1="162" y1="58" x2="128" y2="58" stroke="#059669" stroke-width="2.2" marker-end="url(#db46-arrGreen)"/>
            <line x1="64" y1="158" x2="64" y2="122" stroke="#059669" stroke-width="2.2" marker-end="url(#db46-arrGreen)"/>
            <text x="218" y="44" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">くさび引き寄せ力 ≥ 1,200 N</text>
            ${o(176,88,224,154,1,"M4 斜面セットスクリュー","締込むほど角が密着","#0284c7")}
            ${o(94,184,224,198,2,"SUS304 削り出しL字クリート","熱歪みゼロ機械結合","#0f172a")}
            <text x="190" y="242" text-anchor="middle" font-size="9.0" font-weight="700" fill="#475569">溶接熱による反り＆アルマイト変色ゼロで90.0°±0.05°維持</text>
          </g>

          <!-- Right: KPI & Benefit Panel -->
          <g transform="translate(416, 80)">
            ${t(0,0,134,78,"直角度公差","±0.05°","45°継ぎ目隙間ゼロ","#0284c7")}
            ${t(144,0,134,78,"コーナー耐力","1,200 N","10万回開閉も無緩み","#059669")}
            ${i(0,90,278,164,"なぜ「溶接」ではなく「内部クリート」？","#334155","#f8fafc")}
            <text x="14" y="136" font-size="9.6" font-weight="800" fill="#0f172a">1. 溶接熱歪みが 0.00 mm</text>
            <text x="22" y="152" font-size="8.8" font-weight="600" fill="#475569">扉の平面度 ≤ 0.25 mm を損なわない</text>
            <text x="14" y="176" font-size="9.6" font-weight="800" fill="#0f172a">2. 硬質アルマイト発色が均一</text>
            <text x="22" y="192" font-size="8.8" font-weight="600" fill="#475569">溶接ビードの黒変・腐食跡が残らない</text>
            <text x="14" y="216" font-size="9.6" font-weight="800" fill="#0f172a">3. 将来の微調整・ガラス交換が可能</text>
            <text x="22" y="232" font-size="8.8" font-weight="600" fill="#475569">イモネジ脱着で10年後も分解保守OK</text>
          </g>
        `,cards:[{label:"核心構造",line1:"SUS304 L字内部圧入クリート",line2:"くさび引き寄せM4イモネジ×8"},{label:"物理的メリット",line1:"溶接熱歪みゼロで90.0°維持",line2:"1,200 N超の強固コーナー結合"},{label:"カメラを守る意味",line1:"扉四隅の段差・反りを根絶",line2:"20年開閉しても気密隙間ゼロ"}]});case"db_emergency_key_usbc_jump":return e({badge:"DB47",stepTag:"非常解錠 99.9999%",title:"緊急ディンプルキーシリンダー ＆ 5V USB-C非常給電の二重フェイルセーフ",analogy:"撮影の朝に電池切れでも「スマホ電池で3秒復活」or「物理ディンプル鍵」で100%開く命綱",accent:"#b45309",accentSoft:"#fef3c7",body:`
          <!-- Left: Dual Override Paths -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#78350f">停電・電池完全放電・電子故障を想定した 2系統独立解錠ルート</text>

            <!-- Route 1: USB-C Jump Start -->
            <rect x="16" y="34" width="392" height="94" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
            <text x="28" y="52" font-size="10.0" font-weight="800" fill="#0369a1">ルート①：外部 5V USB-C 非常給電（電池切れ・長期停電時）</text>
            <rect x="28" y="64" width="84" height="48" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
            <text x="70" y="84" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0c4a6e">モバイル電池</text>
            <text x="70" y="99" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">5V / 1A</text>
            <line x1="112" y1="88" x2="152" y2="88" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db47-arrBlue)"/>
            <rect x="156" y="64" width="102" height="48" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.2"/>
            <text x="207" y="84" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0c4a6e">逆流防止ダイオード</text>
            <text x="207" y="99" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">密閉キャップ内蔵</text>
            <line x1="258" y1="88" x2="294" y2="88" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db47-arrBlue)"/>
            <rect x="298" y="64" width="98" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
            <text x="347" y="84" text-anchor="middle" font-size="9.0" font-weight="800" fill="#14532d">1.5秒で復帰</text>
            <text x="347" y="99" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">指紋認証で解錠!</text>

            <!-- Route 2: Physical Dimple Key -->
            <rect x="16" y="140" width="392" height="98" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
            <text x="28" y="158" font-size="10.0" font-weight="800" fill="#92400e">ルート②：物理真鍮ディンプルキー（電子回路全損・電気0W時）</text>
            <rect x="28" y="170" width="94" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
            <text x="75" y="191" text-anchor="middle" font-size="9.0" font-weight="800" fill="#78350f">12ピン多方向</text>
            <text x="75" y="207" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b45309">ディンプル錠</text>
            <line x1="122" y1="196" x2="160" y2="196" stroke="#d97706" stroke-width="2.2" marker-end="url(#db47-arrAmber)"/>
            <rect x="164" y="170" width="106" height="52" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
            <text x="217" y="191" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">直結機械カム</text>
            <text x="217" y="207" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">二重Oリング防湿</text>
            <line x1="270" y1="196" x2="304" y2="196" stroke="#d97706" stroke-width="2.2" marker-end="url(#db47-arrAmber)"/>
            <rect x="308" y="170" width="88" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
            <text x="352" y="191" text-anchor="middle" font-size="9.0" font-weight="800" fill="#14532d">直接開放</text>
            <text x="352" y="207" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">電気一切不要!</text>
          </g>

          <!-- Right: Airtight Sealing Detail -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"ロックアウト防止信頼度","99.9999%","電気系×機械系の完全独立並列冗長","#b45309")}
            ${i(0,90,234,164,"鍵穴からの「湿気漏れ」も完全封鎖","#0284c7","#f0f9ff")}
            <circle cx="54" cy="162" r="24" fill="url(#db47-copper)" stroke="#78350f" stroke-width="1.5"/>
            <circle cx="54" cy="162" r="29" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
            <text x="54" y="166" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">真鍮錠</text>
            <text x="98" y="146" font-size="9.2" font-weight="800" fill="#0c4a6e">デュアルOリング内蔵</text>
            <text x="98" y="162" font-size="8.6" font-weight="600" fill="#334155">シリンダー軸周りを</text>
            <text x="98" y="176" font-size="8.6" font-weight="600" fill="#334155">2重ゴム輪で密閉</text>
            <text x="16" y="214" font-size="9.2" font-weight="800" fill="#0f172a">＋ 外側シリコーン防塵プラグ</text>
            <text x="16" y="232" font-size="8.6" font-weight="600" fill="#475569">普段はUSB-Cと鍵穴を一体蓋で保護</text>
          </g>
        `,cards:[{label:"核心構造",line1:"真鍮ディンプル錠＋5V USB-C口",line2:"逆流防止回路＆二重Oリング密閉"},{label:"物理的メリット",line1:"汎用モバイル電池で1.5秒復活",line2:"電子全損でも物理鍵で直接開放"},{label:"カメラを守る意味",line1:"撮影当日の「開かない」事故ゼロ",line2:"鍵穴からの湿気侵入も完全防止"}]});case"db_ferritic430_strike_plate":return e({badge:"DB48",stepTag:"SUS430 BCC強磁性",title:"フェライト系SUS430強磁性ドアストライクプレートの磁気閉回路",analogy:"普通のステンレスは磁石が着かない！錆びずに磁石がガチッと吸い付く特別な鉄レシピ",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Magnetic Flux Circuit -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="350" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="175" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">パッキン磁石 × SUS430ストライク 磁気閉回路</text>
            <!-- Door Magnet Gasket (Left) -->
            <rect x="34" y="64" width="84" height="122" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
            <rect x="76" y="84" width="36" height="40" fill="#e11d48"/>
            <text x="94" y="108" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">N</text>
            <rect x="76" y="126" width="36" height="40" fill="#0284c7"/>
            <text x="94" y="150" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">S</text>
            <text x="76" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#334155">扉マグネット(DB04)</text>

            <!-- SUS430 Strike Plate (Right) -->
            <rect x="148" y="58" width="54" height="134" rx="4" fill="url(#db48-steel)" stroke="#0f172a" stroke-width="1.8"/>
            <text x="175" y="118" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">SUS430</text>
            <text x="175" y="133" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">BCC結晶</text>
            <text x="175" y="146" text-anchor="middle" font-size="8.0" font-weight="700" fill="#475569">Cr 17%</text>

            <!-- Closed Magnetic Flux Lines -->
            <path d="M 112 100 C 166 96 168 154 112 150" fill="none" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db48-arrGreen)"/>
            <path d="M 112 92 C 188 86 190 164 112 158" fill="none" stroke="#16a34a" stroke-width="2.0" stroke-dasharray="4 2"/>
            <!-- Force arrows -->
            <line x1="142" y1="125" x2="120" y2="125" stroke="#e11d48" stroke-width="2.8" marker-end="url(#db48-arrRed)"/>
            <text x="272" y="102" text-anchor="middle" font-size="10.2" font-weight="900" fill="#15803d">強力吸着</text>
            <text x="272" y="120" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0f172a">25–35 N</text>
            <text x="272" y="138" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">磁束密度 1.5 T</text>
            <text x="272" y="156" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0284c7">赤錆ゼロ不動態膜</text>
            <text x="175" y="226" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">F = B²·A / (2μ₀) を最大化して全周25%圧縮キープ</text>
            <text x="175" y="242" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">塗装剥がれによる吸着力低下が起きない無塗装研磨受け座</text>
          </g>

          <!-- Right: Metallurgy 3-Way Comparison -->
          <g transform="translate(386, 80)">
            ${i(0,0,308,254,"金属材料の「磁石のつきやすさ × 錆びにくさ」比較","#334155","#ffffff")}
            <!-- SUS430 -->
            <rect x="14" y="38" width="280" height="60" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="26" y="57" font-size="10.4" font-weight="900" fill="#14532d">✅ SUS430（フェライト系・本機採用）</text>
            <text x="26" y="75" font-size="9.0" font-weight="700" fill="#166534">BCC結晶 → 強磁性（ガチッと吸着！）</text>
            <text x="26" y="90" font-size="8.8" font-weight="600" fill="#15803d">Cr 16–18% 不動態膜 → 梅雨でも錆びない</text>
            <!-- SUS304 -->
            <rect x="14" y="108" width="280" height="60" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
            <text x="26" y="127" font-size="10.2" font-weight="800" fill="#78350f">△ SUS304（オーステナイト系）</text>
            <text x="26" y="145" font-size="9.0" font-weight="700" fill="#92400e">FCC結晶 → 非磁性（磁石がほぼ付かない！）</text>
            <text x="26" y="160" font-size="8.8" font-weight="600" fill="#b45309">錆びないがマグネットパッキンが浮く</text>
            <!-- Plain Steel -->
            <rect x="14" y="178" width="280" height="62" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
            <text x="26" y="197" font-size="10.2" font-weight="800" fill="#881337">❌ 塗装軟鉄（安価な防湿庫）</text>
            <text x="26" y="215" font-size="9.0" font-weight="700" fill="#9f1239">塗膜の厚みで磁力減衰 ＋ 傷から赤錆発生</text>
            <text x="26" y="230" font-size="8.8" font-weight="600" fill="#be123c">錆の膨れでパッキン密着面が凸凹に</text>
          </g>
        `,cards:[{label:"核心材質",line1:"フェライト系 SUS430（Cr 17%）",line2:"体心立方（BCC）強磁性ステンレス"},{label:"物理的メリット",line1:"飽和磁束 1.5 T で全周強力吸着",line2:"不動態皮膜で赤錆・塗膜剥離ゼロ"},{label:"カメラを守る意味",line1:"扉がピタッと閉まり隙間風ゼロ",line2:"20年開閉しても吸着力が衰えない"}]});case"db_door_swing_stopper_ptfe":return e({badge:"DB49",stepTag:"120°停止 / PTFE μ=0.05",title:"120°開度リミッター ＆ 無給油PTFEヒンジスラスト軸受構造",analogy:"扉の壁激突を防ぐブレーキ付きストッパーと、黒い金属粉・油ミストを出さないテフロン座金",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Top-Down 120° Swing Sector -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="330" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="165" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">上面視：120°ソフトストップ開度リミッター</text>
            <!-- Cabinet body corner -->
            <rect x="76" y="138" width="160" height="90" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
            <text x="156" y="188" text-anchor="middle" font-size="10.0" font-weight="800" fill="#f8fafc">防湿庫キャビネット</text>
            <!-- Adjacent Wall on Left -->
            <rect x="18" y="40" width="16" height="196" fill="url(#db49-hatch)" stroke="#64748b" stroke-width="1.2"/>
            <text x="26" y="138" text-anchor="middle" font-size="9.0" font-weight="800" fill="#475569" transform="rotate(-90 26 138)">隣接の壁・家具</text>
            <!-- Hinge pivot -->
            <circle cx="76" cy="138" r="7" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <!-- Closed Door (0 deg) -->
            <line x1="76" y1="138" x2="232" y2="138" stroke="#94a3b8" stroke-width="4" stroke-dasharray="5 3"/>
            <text x="218" y="128" font-size="8.6" font-weight="700" fill="#64748b">閉 0°</text>
            <!-- 120 deg Safe Stop Sector -->
            <path d="M 76 138 L 194 138 A 118 118 0 0 0 18 82 Z" fill="#0284c7" fill-opacity="0.14"/>
            <!-- Open Door at 120 deg -->
            <line x1="76" y1="138" x2="48" y2="48" stroke="#0284c7" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="48" cy="48" r="5" fill="#16a34a"/>
            <!-- Danger collision zone -->
            <path d="M 48 48 A 94 94 0 0 0 34 110" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="128" y="74" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">最大 120°停止</text>
            <text x="128" y="90" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">ウレタン緩衝パッドで</text>
            <text x="128" y="104" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">壁・筐体激突を防止!</text>
          </g>

          <!-- Right: PTFE Thrust Washer Exploded Hinge Stack -->
          <g transform="translate(366, 80)">
            <rect x="0" y="0" width="328" height="254" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
            <text x="164" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0c4a6e">ヒンジ軸スラスト断面：純PTFEドライ軸受</text>
            <!-- Hinge Pin -->
            <rect x="92" y="42" width="24" height="156" rx="4" fill="url(#db49-steel)" stroke="#334155" stroke-width="1.4"/>
            <!-- Upper Door Knuckle (5-7kg down) -->
            <rect x="52" y="64" width="104" height="34" rx="5" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
            <text x="104" y="85" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">扉側ナックル (6kg)</text>
            <!-- PTFE Thrust Washer -->
            <rect x="56" y="102" width="96" height="14" rx="3" fill="#f8fafc" stroke="#0284c7" stroke-width="2.0"/>
            <text x="104" y="112.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0369a1">純PTFE座金</text>
            <!-- Lower Cabinet Knuckle -->
            <rect x="52" y="120" width="104" height="34" rx="5" fill="#64748b" stroke="#0f172a" stroke-width="1.4"/>
            <text x="104" y="141" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">筐体側ナックル</text>
            <!-- Weight Arrow -->
            <line x1="104" y1="36" x2="104" y2="60" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db49-arrRed)"/>
            ${o(152,109,186,86,1,"動摩擦 μ ≈ 0.05","無給油・金属粉ゼロ","#0284c7")}
            ${o(156,136,186,140,2,"扉タレ下がり ≤0.2mm","10万回開閉耐久","#059669")}
            ${r(24,212,280,"グリス不使用＝揮発油分によるレンズ汚染ゼロ!",!0)}
          </g>
        `,cards:[{label:"核心構造",line1:"120°機械リミッター＋軟質パッド",line2:"無給油 純PTFEスラストワッシャー"},{label:"物理的メリット",line1:"動摩擦係数 0.05 のドライ潤滑",line2:"壁衝突によるガラス破損を防止"},{label:"カメラを守る意味",line1:"金属摩耗粉・油ミスト放出ゼロ",line2:"10万回開閉後も扉のタレ防止"}]});case"db_pa66_thermal_break_bead":return e({badge:"DB50",stepTag:"EN 14024 / 1/533断熱",title:"PA66-GF25ポリアミド断熱サーマルブレイクの熱橋遮断メカニズム",analogy:"アルミ枠の内外を「超強力グラス強化ナイロン」で分断し、冬の朝の縁結露をピタッと止める関所",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Thermal Break Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="384" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="192" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">扉アルミ枠の熱橋遮断断面（上：外気 ／ 下：防湿庫内）</text>
            <!-- Outer Warm/Cold Aluminum -->
            <rect x="44" y="44" width="296" height="44" rx="5" fill="#fb923c" fill-opacity="0.35" stroke="#ea580c" stroke-width="1.6"/>
            <text x="192" y="70" text-anchor="middle" font-size="10.0" font-weight="800" fill="#9a3412">部屋側アルミ枠（A6063：λ = 160 W/m·K）</text>
            <!-- PA66-GF25 Thermal Break Strips with Knurled Crimp -->
            <rect x="64" y="88" width="54" height="58" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="266" y="88" width="54" height="58" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
            <text x="91" y="114" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">PA66</text>
            <text x="91" y="128" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">GF25</text>
            <text x="293" y="114" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">PA66</text>
            <text x="293" y="128" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">GF25</text>
            <!-- Dead air insulating chamber between strips -->
            <rect x="122" y="92" width="140" height="50" rx="4" fill="#e0f2fe" stroke="#38bdf8" stroke-dasharray="4 2"/>
            <text x="192" y="114" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0369a1">静止空気断熱室</text>
            <text x="192" y="130" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0284c7">熱伝達を 1/533 へ遮断</text>
            <!-- Inner Dry Cabinet Aluminum -->
            <rect x="44" y="146" width="296" height="44" rx="5" fill="#bae6fd" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.6"/>
            <text x="192" y="172" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0c4a6e">庫内側アルミ枠（室温安定・縁結露ゼロ!）</text>
            <!-- Blocked Heat Arrows -->
            <line x1="91" y1="36" x2="91" y2="82" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db50-arrRed)"/>
            <text x="91" y="101" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ef4444">✕</text>
            ${o(64,92,134,214,1,"0.6mm ローレット圧着","EN 14024 Q_LT ≥ 20 N/mm","#0f172a")}
            <text x="192" y="244" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">線膨張係数 26×10⁻⁶/K がアルミ(23.4)と一致 → 20年剥離なし</text>
          </g>

          <!-- Right: Conductivity Bar Chart & KPIs -->
          <g transform="translate(420, 80)">
            ${t(0,0,132,78,"断熱性能比","533倍","アルミ160 vs 0.30 W/m·K","#d97706")}
            ${t(142,0,132,78,"せん断圧着強度","≥20 N/mm","EN 14024 Type A 準拠","#0284c7")}
            ${i(0,90,274,164,"熱伝導率 λ の圧倒的な差（低いほど断熱）","#d97706","#fffbeb")}
            <text x="14" y="134" font-size="9.2" font-weight="800" fill="#9a3412">A6063 アルミ枠単体：160 W/(m·K)</text>
            <rect x="14" y="142" width="244" height="16" rx="4" fill="#ef4444"/>
            <text x="14" y="182" font-size="9.2" font-weight="800" fill="#14532d">PA66-GF25 断熱層：0.30 W/(m·K)</text>
            <rect x="14" y="190" width="8" height="16" rx="3" fill="#16a34a"/>
            <text x="30" y="202" font-size="9.0" font-weight="800" fill="#15803d">わずか 0.19% の熱しか通さない!</text>
            <text x="14" y="232" font-size="8.8" font-weight="700" fill="#78350f">冬場の暖房ON/OFFでも扉縁の汗(結露)ゼロ</text>
          </g>
        `,cards:[{label:"核心素材",line1:"PA66-GF25 強化ポリアミド樹脂",line2:"熱伝導率 0.30 W/m·K（1/533）"},{label:"物理的メリット",line1:"EN 14024 ローレット機械圧着",line2:"アルミと膨張率整合で剥離ゼロ"},{label:"カメラを守る意味",line1:"冬の朝に扉枠内側の結露を防止",line2:"Low-Eガラスと両輪で完全断熱"}]});case"db_chassis_corner_gussets":return e({badge:"DB51",stepTag:"耐震 0.8G / 剛性3.4倍",title:"筐体内側コーナー三角ガセット補強板 ＆ 対角ブレースの耐震トラス力学",analogy:"地震で四角い鉄の箱が「ひし形」に歪むのを防ぐ、木造住宅の筋交いと同じ8隅トラス補強",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Seismic Racking Comparison -->
          <g transform="translate(24, 80)">
            ${i(0,0,324,254,"✅ 三角ガセット×8 ＋ Xブレース（本機 DB51）","#16a34a","#f0fdf4")}
            <!-- Cabinet Frame -->
            <rect x="78" y="46" width="168" height="148" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
            <!-- 4 Corner Triangular Gussets -->
            <polygon points="81,49 116,49 81,84" fill="#059669"/>
            <polygon points="243,49 208,49 243,84" fill="#059669"/>
            <polygon points="81,191 116,191 81,156" fill="#059669"/>
            <polygon points="243,191 208,191 243,156" fill="#059669"/>
            <!-- Rear X Diagonal Brace -->
            <line x1="84" y1="52" x2="240" y2="188" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
            <line x1="240" y1="52" x2="84" y2="188" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
            <!-- Seismic horizontal load arrow -->
            <line x1="24" y1="68" x2="70" y2="68" stroke="#e11d48" stroke-width="3" marker-end="url(#db51-arrRed)"/>
            <text x="44" y="58" text-anchor="middle" font-size="8.8" font-weight="900" fill="#e11d48">地震 0.8G</text>
            <text x="162" y="124" text-anchor="middle" font-size="10.0" font-weight="900" fill="#14532d">対角差 ≤ 0.5 mm</text>
            <text x="162" y="216" text-anchor="middle" font-size="9.4" font-weight="800" fill="#166534">横揺れを三角形の「軸力」に変換して吸収</text>
            <text x="162" y="236" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">→ 扉が外れず気密平面度も完全キープ!</text>
          </g>

          <!-- Right: Unreinforced Failure & KPIs -->
          <g transform="translate(362, 80)">
            ${i(0,0,332,162,"❌ ガセット無しの薄い四角キャビネット","#e11d48","#fff1f2")}
            <!-- Skewed Parallelogram -->
            <polygon points="96,46 254,46 226,144 68,144" fill="#ffffff" stroke="#be123c" stroke-width="4" stroke-dasharray="5 3"/>
            <line x1="34" y1="62" x2="84" y2="62" stroke="#e11d48" stroke-width="3" marker-end="url(#db51-arrRed)"/>
            <text x="162" y="92" text-anchor="middle" font-size="10.0" font-weight="900" fill="#9f1239">ひし形変形（ラッキング）</text>
            <text x="162" y="110" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">扉の角が浮き気密崩壊・ガラス破損!</text>

            ${t(0,174,160,80,"面内せん断剛性","3.4倍","2.0mm SPCC 8隅スポット溶接","#0284c7")}
            ${t(172,174,160,80,"開口対角精度","≤0.5 mm","200kg積載＆震度6強相当耐力","#059669")}
          </g>
        `,cards:[{label:"核心構造",line1:"2.0 mm SPCC 三角ガセット×8隅",line2:"背面X型対角トラスブレース溶接"},{label:"物理的メリット",line1:"ひし形歪み剛性を約3.4倍へ強化",line2:"キャスター移動時のねじれ分散"},{label:"カメラを守る意味",line1:"大地震でも扉脱落・気密崩壊ゼロ",line2:"大口径レンズ満載でも箱が歪まない"}]});case"db_inner_silicone_airlock":return e({badge:"DB52",stepTag:"二重エアロック気密",title:"庫内インナーリップ・シリコーン二次気密エアロックの二段拡散遮断",analogy:"宇宙ステーションの二重ハッチ！磁石パッキンの奥にもう一枚のやわらか関所を配置",accent:"#0891b2",accentSoft:"#cffafe",body:`
          <!-- Left: Dual-Stage Airlock Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">外側マグネット(DB04) ＋ 内側ウィングリップ(DB52) 二段気密断面</text>
            <!-- Outside Humid Air -->
            <rect x="16" y="40" width="96" height="162" rx="6" fill="#ffe4e6" stroke="#fda4af"/>
            <text x="64" y="102" text-anchor="middle" font-size="10.0" font-weight="900" fill="#9f1239">梅雨の外気</text>
            <text x="64" y="122" text-anchor="middle" font-size="11.0" font-weight="900" fill="#e11d48">80% RH</text>
            <!-- Stage 1: Magnetic Gasket -->
            <rect x="120" y="54" width="38" height="134" rx="8" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
            <text x="139" y="124" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff" transform="rotate(-90 139 124)">第1関所：磁石パッキン</text>
            <!-- Dead Airlock Buffer Chamber -->
            <rect x="164" y="54" width="76" height="134" rx="6" fill="#fef9c3" stroke="#eab308" stroke-dasharray="4 2" stroke-width="1.4"/>
            <text x="202" y="106" text-anchor="middle" font-size="9.4" font-weight="900" fill="#854d0e">エアロック</text>
            <text x="202" y="122" text-anchor="middle" font-size="9.0" font-weight="800" fill="#a16207">静止緩衝室</text>
            <text x="202" y="140" text-anchor="middle" font-size="8.4" font-weight="700" fill="#854d0e">圧力差を分割</text>
            <!-- Stage 2: Inner Silicone Wing Lip (DB52) -->
            <path d="M 246 58 L 274 58 Q 290 120 274 184 L 246 184 Q 260 120 246 58 Z" fill="#06b6d4" stroke="#0e7490" stroke-width="1.6"/>
            <text x="262" y="124" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff" transform="rotate(-90 262 124)">第2関所：DB52</text>
            <!-- Inside Dry Air -->
            <rect x="292" y="40" width="116" height="162" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
            <text x="350" y="102" text-anchor="middle" font-size="10.0" font-weight="900" fill="#0c4a6e">庫内ドライ空間</text>
            <text x="350" y="122" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0284c7">40% RH</text>
            <text x="350" y="142" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">湿気侵入 −80%超</text>
            <!-- Vapor Diffusion Attenuation Arrow -->
            <line x1="94" y1="216" x2="342" y2="216" stroke="#0891b2" stroke-width="2.2" marker-end="url(#db52-arrBlue)"/>
            <text x="218" y="236" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0e7490">直列二段拡散抵抗 R₁ + R₂ により停電時の湿度上昇を極限遅延</text>
          </g>

          <!-- Right: Material & KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"追加水蒸気リーク削減","−80% 超","単一パッキン構造比（二段エアロック）","#0891b2")}
            ${t(0,88,112,74,"ゴム硬度","Shore A 35","超ソフト追従","#0284c7")}
            ${t(122,88,112,74,"圧縮永久歪","&lt; 12%","20年弾性キープ","#059669")}
            ${i(0,172,234,82,"白金付加硬化（プラチナキュア）採用","#0f766e","#f0fdfa")}
            <text x="12" y="216" font-size="9.0" font-weight="800" fill="#134e4a">医療グレード低シロキサン・シリコーン</text>
            <text x="12" y="236" font-size="8.6" font-weight="600" fill="#115e59">レンズ表面の白濁ガス放出を極限抑制</text>
          </g>
        `,cards:[{label:"核心構造",line1:"Shore A 35 中空ウィングリップ",line2:"DB04と組む二重エアロック室"},{label:"物理的メリット",line1:"水蒸気拡散リークを80%以上削減",line2:"プラチナキュアで低アウトガス"},{label:"カメラを守る意味",line1:"停電しても乾燥状態を長期維持",line2:"除湿機の稼働回数を減らし省エネ"}]});case"db_engine_service_flange":return e({badge:"DB53",stepTag:"15分交換 / 独立気泡",title:"背面除湿ユニット着脱フランジ ＆ 独立気泡シリコーン角ガスケット",analogy:"箱は30年そのまま使い続け、10年後に心臓部だけをドライバー1本で新品交換できる気密窓枠",accent:"#0369a1",accentSoft:"#e0f2fe",body:`
          <!-- Left: Modular Flange Exploded View -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="386" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="193" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">モジュラー背面サービス開口 3層気密締結構造</text>
            <!-- Layer 1: Steel Cabinet Rear Wall -->
            <rect x="34" y="48" width="44" height="156" rx="4" fill="url(#db53-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="34" y="88" width="44" height="76" fill="#ffffff" stroke="#64748b" stroke-dasharray="3 2"/>
            <text x="56" y="130" text-anchor="middle" font-size="8.6" font-weight="800" fill="#334155">開口部</text>
            <text x="56" y="220" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">筐体背面</text>
            <!-- Layer 2: Closed-Cell Silicone Gasket -->
            <rect x="116" y="54" width="28" height="144" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
            <circle cx="130" cy="72" r="3.5" fill="#ffffff"/><circle cx="130" cy="96" r="3.5" fill="#ffffff"/>
            <circle cx="130" cy="156" r="3.5" fill="#ffffff"/><circle cx="130" cy="180" r="3.5" fill="#ffffff"/>
            <text x="130" y="220" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">独立気泡ゴム</text>
            <!-- Layer 3: ADC12 Service Flange + Compression Limiter -->
            <rect x="184" y="46" width="52" height="160" rx="6" fill="url(#db53-steel)" stroke="#334155" stroke-width="1.6"/>
            <text x="210" y="130" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a" transform="rotate(-90 210 130)">ADC12 アルミフランジ</text>
            <!-- Compression limiter collars & M5 Bolts -->
            <line x1="78" y1="68" x2="262" y2="68" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="4 2"/>
            <line x1="78" y1="184" x2="262" y2="184" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="4 2"/>
            <rect x="256" y="61" width="16" height="14" rx="2" fill="#475569"/>
            <rect x="256" y="177" width="16" height="14" rx="2" fill="#475569"/>
            <text x="322" y="72" text-anchor="middle" font-size="9.0" font-weight="800" fill="#334155">M5×10本均等締結</text>
            <text x="322" y="106" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">圧縮リミッター内蔵</text>
            <text x="322" y="122" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">常に25–35%最適圧縮</text>
            <text x="322" y="156" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">除湿コア丸ごと</text>
            <text x="322" y="172" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">15分アップグレード!</text>
            <text x="193" y="244" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">EUエコデザイン「修理する権利（Right to Repair）」完全準拠</text>
          </g>

          <!-- Right: Open-cell vs Closed-cell -->
          <g transform="translate(422, 80)">
            ${i(0,0,272,122,"✅ 独立気泡（クローズドセル）","#16a34a","#f0fdf4")}
            <circle cx="42" cy="70" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
            <circle cx="68" cy="64" r="9" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
            <circle cx="54" cy="92" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
            <circle cx="84" cy="88" r="9" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
            <text x="110" y="64" font-size="9.4" font-weight="800" fill="#14532d">泡が1つずつ完全密閉</text>
            <text x="110" y="82" font-size="8.8" font-weight="600" fill="#166534">空気・湿気を通さない</text>
            <text x="110" y="100" font-size="8.8" font-weight="800" fill="#15803d">→ IP65超の完璧な防湿!</text>

            ${i(0,132,272,122,"❌ 一般的な連続気泡スポンジ","#e11d48","#fff1f2")}
            <path d="M 28 192 Q 46 172 64 192 T 98 192" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db53-arrRed)"/>
            <text x="110" y="186" font-size="9.4" font-weight="800" fill="#881337">泡同士がつながっている</text>
            <text x="110" y="204" font-size="8.8" font-weight="600" fill="#9f1239">スポンジ内部を湿気が通過</text>
            <text x="110" y="222" font-size="8.8" font-weight="800" fill="#e11d48">→ 背面からジワジワ漏湿!</text>
          </g>
        `,cards:[{label:"核心構造",line1:"ADC12フランジ＋独立気泡ゴム",line2:"M5×10点締結＆圧縮リミッター"},{label:"物理的メリット",line1:"25–35%最適圧縮で潰れ劣化防止",line2:"15分で除湿エンジン丸ごと交換"},{label:"カメラを守る意味",line1:"鉄筐体は30年・心臓部は常に最新",line2:"大型サービス開口の気密ゼロ漏れ"}]});case"db_ip68_hermetic_glands":return e({badge:"DB54",stepTag:"IP68 二段バリア密閉",title:"IP68二段ダイアフラム・シリコーン気密ケーブルグランド断面",analogy:"潜水艦のケーブル貫通栓！電源線のスキマを二段階のゴム膜で360°ギュッと締めて湿気遮断",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Cross-section of Dual-Diaphragm Cable Gland -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="442" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="221" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">IP68 二段ダイアフラム気密グランド 縦断面図</text>
            <!-- Cabinet Wall -->
            <rect x="208" y="38" width="22" height="178" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
            <text x="219" y="232" text-anchor="middle" font-size="8.8" font-weight="800" fill="#334155">筐体背面壁</text>
            <!-- Brass Gland Body -->
            <rect x="116" y="70" width="176" height="114" rx="8" fill="url(#db54-steel)" stroke="#334155" stroke-width="1.6"/>
            <!-- Outer O-Ring against wall -->
            <circle cx="204" cy="76" r="6" fill="#0f172a"/>
            <circle cx="204" cy="178" r="6" fill="#0f172a"/>
            <!-- Stage 1: Compression Silicone Ring -->
            <rect x="128" y="84" width="38" height="86" rx="5" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.3"/>
            <!-- Stage 2: Inner Secondary Barrier Diaphragm -->
            <rect x="242" y="88" width="26" height="78" rx="4" fill="#06b6d4" stroke="#0e7490" stroke-width="1.3"/>
            <!-- Power / PD Cable running through center -->
            <rect x="24" y="112" width="394" height="30" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
            <text x="221" y="131" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fde047">電源・USB-PD充電・外部センサーケーブル（Ø4.0–8.5mm）</text>
            <!-- 360 compression arrows -->
            <line x1="147" y1="60" x2="147" y2="82" stroke="#e11d48" stroke-width="2.0" marker-end="url(#db54-arrRed)"/>
            <line x1="147" y1="194" x2="147" y2="172" stroke="#e11d48" stroke-width="2.0" marker-end="url(#db54-arrRed)"/>
            ${o(147,94,72,54,1,"第1シール圧縮リング","360°均等締付＆引張耐力","#0284c7","end")}
            ${o(255,96,312,54,2,"第2バリア膜","圧力変動でも気密維持","#0891b2")}
            ${o(204,178,308,206,3,"壁面Oリング","ネジ山の微細漏湿遮断","#0f172a")}
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(478, 80)">
            ${t(0,0,216,78,"保護気密等級","IP68","水深2m相当・差圧20kPa無漏洩","#0284c7")}
            ${t(0,88,216,74,"ストレインリリーフ","IEC 62444","コード引張抜け・断線防止","#059669")}
            ${i(0,172,216,82,"ニッケル真鍮ボディの利点","#334155","#f8fafc")}
            <text x="12" y="216" font-size="9.0" font-weight="800" fill="#0f172a">樹脂グランドと違い割れない</text>
            <text x="12" y="236" font-size="8.6" font-weight="600" fill="#475569">編組シールドの筐体接地も兼用</text>
          </g>
        `,cards:[{label:"核心構造",line1:"二段シリコーン膜＋ニッケル真鍮",line2:"360°圧縮コレット＆壁面Oリング"},{label:"物理的メリット",line1:"IP68完全気密（差圧20 kPa適合）",line2:"コード引っ張り耐力＆EMI接地"},{label:"カメラを守る意味",line1:"庫内充電配線からの湿気侵入ゼロ",line2:"背面の隠れたリーク経路を完封"}]});case"db_rear_hatch_butyl_cld":return e({badge:"DB55",stepTag:"CLD制振 30倍減衰",title:"ブチルゴム＋アルミ箔 拘束層制振（CLD）デッドニングのせん断消音原理",analogy:"高級車のドアと同じ静音シート！鉄板の太鼓みたいな共鳴音をゴムの横ズレ摩擦で熱に変えて消す",accent:"#6366f1",accentSoft:"#eef2ff",body:`
          <!-- Left: CLD Shear Strain Physics -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="388" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="194" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">拘束層制振（CLD）3層サンドイッチの振動エネルギー熱変換</text>
            <!-- Curved bending steel panel -->
            <path d="M 38 148 Q 194 114 350 148 L 350 174 Q 194 140 38 174 Z" fill="url(#db55-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="194" y="160" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">キャビネット鋼板（振動発生源）</text>
            <!-- Viscoelastic Butyl Rubber Layer undergoing strong shear -->
            <path d="M 38 112 Q 194 78 350 112 L 350 146 Q 194 112 38 146 Z" fill="#6366f1" fill-opacity="0.72" stroke="#4338ca" stroke-width="1.4"/>
            <!-- Shear angle lines inside butyl -->
            <line x1="90" y1="138" x2="106" y2="102" stroke="#fde047" stroke-width="2.0"/>
            <line x1="142" y1="128" x2="152" y2="94" stroke="#fde047" stroke-width="2.0"/>
            <line x1="246" y1="128" x2="236" y2="94" stroke="#fde047" stroke-width="2.0"/>
            <line x1="298" y1="138" x2="282" y2="102" stroke="#fde047" stroke-width="2.0"/>
            <text x="194" y="114" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">ブチルゴム粘弾性層 (1.8mm)</text>
            <!-- Stiff Aluminum Foil Constraining Layer -->
            <path d="M 38 96 Q 194 62 350 96 L 350 110 Q 194 76 38 110 Z" fill="url(#db55-steel)" stroke="#334155" stroke-width="1.6"/>
            <text x="194" y="84" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">硬質アルミ拘束箔 (0.15mm・伸びない!)</text>
            <!-- Heat dissipation wave -->
            <text x="194" y="54" text-anchor="middle" font-size="9.8" font-weight="900" fill="#e11d48">横ズレせん断ひずみ γ → 微小熱として振動消滅!</text>
            ${o(102,118,126,206,1,"強いせん断変形","損失正接 tan δ 最大化","#4338ca","end")}
            ${o(288,92,244,206,2,"アルミ全面バリア","ゴム臭気・VOC完全封止","#0284c7")}
            <text x="194" y="242" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">2026年 宇宙科学実験キャビネット制振研究（DLR準拠）を応用</text>
          </g>

          <!-- Right: Acoustic Resonance Graph -->
          <g transform="translate(424, 80)">
            <rect x="0" y="0" width="270" height="164" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="1.3"/>
            <text x="135" y="20" text-anchor="middle" font-size="10.4" font-weight="800" fill="#312e81">パネル共鳴ノイズ低減スペクトル</text>
            <!-- Axes -->
            <line x1="34" y1="134" x2="252" y2="134" stroke="#475569" stroke-width="1.4"/>
            <line x1="34" y1="36" x2="34" y2="134" stroke="#475569" stroke-width="1.4"/>
            <!-- Un-damped steel peak -->
            <path d="M 38 122 Q 86 116 114 48 Q 142 118 190 72 Q 218 120 248 124" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2"/>
            <!-- CLD damped curve -->
            <path d="M 38 128 Q 114 106 144 122 Q 190 112 248 130" fill="none" stroke="#16a34a" stroke-width="2.8"/>
            <text x="150" y="54" font-size="8.8" font-weight="800" fill="#e11d48">未対策鉄板（太鼓共鳴）</text>
            <text x="152" y="102" font-size="9.0" font-weight="800" fill="#15803d">CLD貼付（−14 dB以上）</text>
            <text x="142" y="152" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">周波数 (50 Hz 〜 1,000 Hz)</text>

            ${t(0,174,130,80,"制振効率比","約 30倍","非拘束ゴムシート比","#6366f1")}
            ${t(140,174,130,80,"夜間静音性","&lt; 20 dBA","寝室・録音室でも無音","#059669")}
          </g>
        `,cards:[{label:"核心構造",line1:"0.15 mmアルミ箔＋1.8 mmブチル",line2:"拘束層制振（CLD）3層複合シート"},{label:"物理的メリット",line1:"せん断ひずみで非拘束比30倍制振",line2:"パネル共振ピークを −14 dB 低減"},{label:"カメラを守る意味",line1:"寝室・録音スタジオでも完全静音",line2:"アルミ全面被覆で庫内VOCゼロ"}]});case"db_analog_hair_hygrometer":return e({badge:"DB56",stepTag:"電源 0W / 機械基準計",title:"ゼロ電源 合成毛髪アナログ基準湿度計の機械拡大メカニズム",analogy:"湿気で伸びる繊維のチカラだけで動くドイツ式機械時計！停電でもデジタル異常でも一生見守る",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Dial Face -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="280" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="140" y="20" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">高視認アナログ基準メーター（正面）</text>
            <circle cx="140" cy="134" r="88" fill="#ffffff" stroke="#334155" stroke-width="5"/>
            <circle cx="140" cy="134" r="78" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
            <!-- Safe Camera Zone 35-50% RH green arc -->
            <path d="M 104 72 A 72 72 0 0 1 176 72" fill="none" stroke="#16a34a" stroke-width="12" stroke-linecap="butt"/>
            <!-- Dry Zone <30% amber -->
            <path d="M 74 114 A 72 72 0 0 1 102 74" fill="none" stroke="#f59e0b" stroke-width="10"/>
            <!-- Mold Zone >60% red -->
            <path d="M 178 74 A 72 72 0 0 1 206 114" fill="none" stroke="#e11d48" stroke-width="10"/>
            <text x="140" y="88" text-anchor="middle" font-size="9.0" font-weight="900" fill="#15803d">カメラ最適 40–50%</text>
            <text x="82" y="138" text-anchor="middle" font-size="8.4" font-weight="800" fill="#b45309">過乾燥</text>
            <text x="198" y="138" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">カビ域</text>
            <!-- Pointer at 42% -->
            <line x1="140" y1="134" x2="128" y2="68" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="140" cy="134" r="7" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Lower mini bimetal thermometer -->
            <path d="M 108 178 A 40 40 0 0 0 172 178" fill="none" stroke="#0284c7" stroke-width="4"/>
            <line x1="140" y1="184" x2="148" y2="162" stroke="#0284c7" stroke-width="2.2"/>
            <text x="140" y="204" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">22.5°C バイメタル温度計</text>
            <text x="140" y="242" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">停電中もガラス越しに0.1秒で安全確認!</text>
          </g>

          <!-- Right: Internal Synthetic Hair Mechanism -->
          <g transform="translate(316, 80)">
            <rect x="0" y="0" width="378" height="162" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/>
            <text x="189" y="20" text-anchor="middle" font-size="10.8" font-weight="800" fill="#78350f">背面内部：合成毛髪繊維の2.5%伸縮を数十倍拡大</text>
            <!-- Anchor + Trim Screw -->
            <rect x="24" y="54" width="38" height="32" rx="4" fill="#d97706"/>
            <text x="43" y="74" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">校正ネジ</text>
            <!-- Synthetic Hair Bundle -->
            <line x1="62" y1="64" x2="218" y2="64" stroke="#0284c7" stroke-width="2.4"/>
            <line x1="62" y1="70" x2="218" y2="70" stroke="#0284c7" stroke-width="2.4"/>
            <line x1="62" y1="76" x2="218" y2="76" stroke="#0284c7" stroke-width="2.4"/>
            <text x="140" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">合成毛髪繊維束（ΔL/L = 2.5%）</text>
            <!-- Brass Lever & Phosphor Bronze Hairspring -->
            <polygon points="218,52 246,70 218,124" fill="url(#db56-copper)" stroke="#78350f" stroke-width="1.3"/>
            <circle cx="298" cy="86" r="24" fill="none" stroke="#b45309" stroke-width="2.2" stroke-dasharray="5 3"/>
            <line x1="246" y1="70" x2="298" y2="86" stroke="#0f172a" stroke-width="2.2"/>
            <text x="298" y="128" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">リン青銅ひげゼンマイ</text>
            <text x="189" y="148" text-anchor="middle" font-size="8.8" font-weight="700" fill="#78350f">天然毛髪と異なり低湿・低温(−10°C)でも狂わない合成繊維採用</text>

            ${t(0,174,184,80,"消費電力","0.00 W","電池不要・永久機械動作","#d97706")}
            ${t(194,174,184,80,"デジタル相互監視","±3% RH","SHT45ドリフト異常の独立照合","#0284c7")}
          </g>
        `,cards:[{label:"核心素子",line1:"合成毛髪繊維＋バイメタル温度計",line2:"リン青銅ひげゼンマイ拡大機構"},{label:"物理的メリット",line1:"完全0W動作・−10°C低温対応",line2:"背面トリムネジで現場校正可能"},{label:"カメラを守る意味",line1:"長期停電でも一目で湿度確認",line2:"デジタル計器の嘘を見抜く第2の目"}]});default:return null}}function S(f){switch(f){case"db_pilaster_shelf_clips":return e({badge:"DB57",stepTag:"25mmピッチ / 40kgf耐荷重",title:"25 mmピッチ SUS304ピラスター柱 ＆ 防振抜け止め爪クリップ構造",analogy:"レンズの背丈に合わせて棚の高さを2.5 cm刻みで自在調整＆ゴム靴でビビり音ゼロの支柱",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Pilaster & Clip Interlock Detail -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="380" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="190" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">SUS304 ピラスター × 抜け止めクリップ 拡大断面</text>
            <!-- Vertical Pilaster Channel -->
            <rect x="52" y="38" width="40" height="196" rx="4" fill="url(#db57-steel)" stroke="#334155" stroke-width="1.6"/>
            <!-- 25mm Pitch Slots -->
            <rect x="65" y="52" width="14" height="16" rx="2" fill="#0f172a"/>
            <rect x="65" y="88" width="14" height="16" rx="2" fill="#0f172a"/>
            <rect x="65" y="124" width="14" height="16" rx="2" fill="#0f172a"/>
            <rect x="65" y="160" width="14" height="16" rx="2" fill="#0f172a"/>
            <rect x="65" y="196" width="14" height="16" rx="2" fill="#0f172a"/>
            <!-- Pitch Dimension -->
            <line x1="36" y1="60" x2="36" y2="96" stroke="#0284c7" stroke-width="1.6"/>
            <text x="22" y="82" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0284c7" transform="rotate(-90 22 82)">25 mm</text>
            <!-- Shelf Clip Hooked into Slot -->
            <path d="M 70 96 L 92 96 L 92 142 L 182 142 L 182 158 L 92 158 L 92 172 L 70 172 L 70 162 L 82 162 L 82 106 L 70 106 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.4"/>
            <!-- Silicone Vibration Pad on top of clip -->
            <rect x="102" y="132" width="76" height="10" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="1.2"/>
            <!-- Shelf Rail sitting on Silicone Pad -->
            <rect x="108" y="106" width="150" height="24" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
            <text x="183" y="122" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">スライド棚フレーム</text>
            <!-- Load arrow -->
            <line x1="183" y1="74" x2="183" y2="102" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db57-arrRed)"/>
            <text x="234" y="86" font-size="9.2" font-weight="800" fill="#e11d48">垂直荷重 → 柱へ逃がす</text>
            ${o(142,136,224,184,1,"Shore A 60 防振パッド","金属びびり＆床振動絶縁","#16a34a")}
            ${o(76,168,224,222,2,"下部アップリフト爪","地震突き上げ脱落阻止","#0284c7")}
          </g>

          <!-- Right: Layout Flexibility & KPIs -->
          <g transform="translate(416, 80)">
            ${t(0,0,134,78,"段ピッチ","25 mm","全32段・無駄隙間ゼロ","#0284c7")}
            ${t(144,0,134,78,"1段許容荷重","40 kgf","4点支持・大口径満載OK","#059669")}
            ${i(0,90,278,164,"機材背丈に合わせた自在レイアウト例","#334155","#ffffff")}
            <rect x="16" y="132" width="246" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="139" y="149" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">上段：ミラーレス＋標準ズーム（高さ 200mm）</text>
            <rect x="16" y="166" width="246" height="36" rx="4" fill="#dcfce7" stroke="#16a34a"/>
            <text x="139" y="188" text-anchor="middle" font-size="9.2" font-weight="800" fill="#14532d">中段：70-200mm F2.8縦置き（高さ 275mm）</text>
            <rect x="16" y="210" width="246" height="32" rx="4" fill="#fef3c7" stroke="#d97706"/>
            <text x="139" y="230" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">下段：電池充電＆シネマ機材（高さ 250mm）</text>
          </g>
        `,cards:[{label:"核心構造",line1:"SUS304 25mmピッチ柱 × 4本",line2:"抜け止めロック＆防振パッド爪"},{label:"物理的メリット",line1:"1段40 kgfの高強度せん断支持",line2:"地震突き上げによる棚脱落防止"},{label:"カメラを守る意味",line1:"機材買い替え時も棚を自在再配置",line2:"床振動と金属ビビり音をシャットアウト"}]});case"db_antiroll_rail_detent":return e({badge:"DB58",stepTag:"耐震 18N デテント保持",title:"耐震ストッパーバー（転落防止柵）＆ スプリングボール飛び出し防止機構",analogy:"地震の横揺れでスライド棚が勝手に飛び出して前面ガラスを割るのを防ぐ、自動ロック＆安全柵",accent:"#dc2626",accentSoft:"#ffe4e6",body:`
          <!-- Left: Side Profile of Shelf Guard & Rear Ball Detent -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">側面断面：地震横揺れ時のダブル転落ブロック構造</text>
            <!-- Front Tempered Glass Door -->
            <rect x="36" y="42" width="14" height="174" rx="2" fill="url(#db58-glass)" stroke="#0284c7" stroke-width="1.5"/>
            <text x="24" y="130" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1" transform="rotate(-90 24 130)">強化ガラス扉</text>
            <!-- Sliding Shelf Plate -->
            <rect x="74" y="160" width="290" height="16" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
            <!-- Front Red Anti-Roll Guard Bar (14mm high) -->
            <rect x="76" y="128" width="14" height="34" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.4"/>
            <!-- Round Telephoto Lens resting safely behind guard -->
            <circle cx="136" cy="126" r="32" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
            <circle cx="136" cy="126" r="18" fill="#0284c7" fill-opacity="0.4" stroke="#38bdf8"/>
            <text x="136" y="130" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">望遠レンズ</text>
            <!-- Rear Spring-Ball Detent Mechanism -->
            <rect x="336" y="146" width="56" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
            <circle cx="364" cy="166" r="9" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
            <path d="M 364 176 L 358 180 L 370 184 L 364 188" fill="none" stroke="#0f172a" stroke-width="1.8"/>
            <!-- Seismic Shake Arrow -->
            <line x1="258" y1="98" x2="194" y2="98" stroke="#dc2626" stroke-width="2.6" marker-end="url(#db58-arrRed)"/>
            <text x="234" y="88" text-anchor="middle" font-size="9.4" font-weight="900" fill="#dc2626">地震の横G!</text>
            ${o(83,134,108,62,1,"14mm ソフト安全柵","レンズの転がり・衝突停止","#dc2626")}
            ${o(364,166,276,214,2,"SUS440C ボールデテント","18N保持・棚の勝手な飛び出し阻止","#b45309","end")}
          </g>

          <!-- Right: Operation & Threshold -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"デテント初期保持力","18 N","押し込むだけで「カチッ」と自動係合","#dc2626")}
            ${i(0,88,234,166,"人間には軽く・地震には強い絶妙バランス","#0f172a","#ffffff")}
            <text x="14" y="132" font-size="9.6" font-weight="800" fill="#15803d">● 地震の慣性力（10kg × 0.18G）</text>
            <text x="24" y="148" font-size="8.8" font-weight="600" fill="#475569">保持力 18 N 未満 → 棚が飛び出さない!</text>
            <text x="14" y="176" font-size="9.6" font-weight="800" fill="#0284c7">● 普段の取り出し（手引き 20 N〜）</text>
            <text x="24" y="192" font-size="8.8" font-weight="600" fill="#475569">ツマミ解除不要でスッと引き出せる</text>
            ${r(14,214,206,"締め忘れゼロの無意識耐震!",!0)}
          </g>
        `,cards:[{label:"核心構造",line1:"14 mm ソフト被覆ガードバー",line2:"SUS440C ボールプランジャーデテント"},{label:"物理的メリット",line1:"押し込むだけで18 N自動耐震係合",line2:"引き抜き解除に面倒なツマミ不要"},{label:"カメラを守る意味",line1:"地震で棚が飛び出しガラス破損防止",line2:"丸いレンズの転がり落下を完全阻止"}]});case"db_telephoto_vcradle_dividers":return e({badge:"DB59",stepTag:"XLPE 非加水分解フォーム",title:"大口径超望遠レンズ専用 V字ウェーブクレードル ＆ 面圧分散設計",analogy:"200万円クラスの白いバズーカレンズを転がさず、20年ボロボロ粉が出ない専用低反発まくら",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: V-Cradle Contact Stress Comparison -->
          <g transform="translate(24, 80)">
            ${i(0,0,344,254,"✅ 45°V字ウェーブクレードル（本機 DB59）","#0284c7","#f0f9ff")}
            <!-- Telephoto Barrel Cross-Section -->
            <circle cx="172" cy="108" r="56" fill="#f8fafc" stroke="#334155" stroke-width="3.5"/>
            <circle cx="172" cy="108" r="42" fill="#0284c7" fill-opacity="0.18" stroke="#0284c7" stroke-width="1.5"/>
            <text x="172" y="105" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">400mm F2.8</text>
            <text x="172" y="120" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Ø 65–165 mm 対応</text>
            <!-- XLPE V-Groove Cradle -->
            <path d="M 64 118 L 118 118 L 146 164 L 198 164 L 226 118 L 280 118 L 280 198 L 64 198 Z" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
            <!-- Ventilation Air Channels underneath -->
            <rect x="148" y="172" width="18" height="24" rx="2" fill="#38bdf8"/>
            <rect x="178" y="172" width="18" height="24" rx="2" fill="#38bdf8"/>
            <!-- Distributed Contact Arrows -->
            <line x1="126" y1="146" x2="140" y2="136" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db59-arrGreen)"/>
            <line x1="218" y1="146" x2="204" y2="136" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db59-arrGreen)"/>
            <text x="172" y="218" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0c4a6e">接触面積 約8倍 → 鏡筒・リング局所圧力 1/8!</text>
            <text x="172" y="238" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">底面通気スリットがレンズ下側の湿気溜まりも解消</text>
          </g>

          <!-- Right: XLPE vs Cheap PU Foam -->
          <g transform="translate(382, 80)">
            ${i(0,0,312,122,"✅ 独立気泡 XLPE（架橋ポリエチレン）","#16a34a","#f0fdf4")}
            <text x="16" y="54" font-size="9.6" font-weight="800" fill="#14532d">20年以上 加水分解ゼロ（粉・ベタつき無し）</text>
            <text x="16" y="74" font-size="9.0" font-weight="700" fill="#166534">吸水率 &lt; 0.01 g/cm³ → 除湿の邪魔をしない</text>
            <text x="16" y="94" font-size="9.0" font-weight="700" fill="#166534">可変ディバイダー2枚でレンズ長にピッタリ</text>
            <text x="16" y="112" font-size="8.6" font-weight="600" fill="#15803d">博物館・精密光学輸送ケースと同等アーカイブ材</text>

            ${i(0,132,312,122,"❌ 一般的な軟質ウレタンフォーム","#e11d48","#fff1f2")}
            <text x="16" y="184" font-size="9.6" font-weight="800" fill="#881337">5–10年で加水分解 → 黄色くボロボロ崩壊</text>
            <text x="16" y="204" font-size="9.0" font-weight="700" fill="#9f1239">黒い粘着粉が鏡筒・センサーへ付着汚染!</text>
            <text x="16" y="224" font-size="9.0" font-weight="700" fill="#9f1239">湿気を吸ってカビの温床になりやすい</text>
            <text x="16" y="242" font-size="8.6" font-weight="600" fill="#be123c">平面置きは転がり落下＆一点荷重のリスク</text>
          </g>
        `,cards:[{label:"核心素材",line1:"アーカイブ級 独立気泡XLPEフォーム",line2:"CNC切削45°V字ウェーブ＋仕切り板"},{label:"物理的メリット",line1:"接触面圧 1/8・吸水率 &lt;0.01 g/cm³",line2:"20年以上加水分解・劣化粉ゼロ"},{label:"カメラを守る意味",line1:"大口径超望遠レンズの転がり防止",line2:"ピントリング・手ブレ機構を無負担保護"}]});case"db_esd_card_filter_tray":return e({badge:"DB60",stepTag:"ESD 10⁵–10⁸ Ω / 小物整理",title:"ESD導電フォーム内蔵 CFexpressカード ＆ 光学フィルター専用小引出し",analogy:"静電気一発でデータが飛ぶメモリーカードと円形フィルターを迷子ゼロで守る導電宝石箱",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Left: Top-Down CNC Tray Layout -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="394" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="197" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">上面レイアウト：カーボン分散ESDフォーム CNCポケット加工</text>
            <!-- Aluminum Slim Drawer Frame -->
            <rect x="22" y="34" width="350" height="176" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
            <!-- CFexpress Type A/B Slots (6) -->
            <g transform="translate(38, 48)">
              <text x="72" y="12" text-anchor="middle" font-size="9.0" font-weight="800" fill="#38bdf8">CFexpress Type A/B ×6</text>
              <rect x="0" y="20" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <rect x="50" y="20" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <rect x="100" y="20" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <rect x="0" y="82" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <rect x="50" y="82" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <rect x="100" y="82" width="42" height="52" rx="4" fill="#0284c7" stroke="#bae6fd"/>
              <text x="21" y="50" text-anchor="middle" font-size="7.6" font-weight="800" fill="#ffffff">CFx</text>
              <text x="71" y="50" text-anchor="middle" font-size="7.6" font-weight="800" fill="#ffffff">CFx</text>
              <text x="121" y="50" text-anchor="middle" font-size="7.6" font-weight="800" fill="#ffffff">CFx</text>
            </g>
            <!-- SD Card Slots (4) -->
            <g transform="translate(198, 48)">
              <text x="28" y="12" text-anchor="middle" font-size="9.0" font-weight="800" fill="#fde047">SD ×4</text>
              <rect x="0" y="20" width="56" height="22" rx="3" fill="#ca8a04" stroke="#fef08a"/>
              <rect x="0" y="50" width="56" height="22" rx="3" fill="#ca8a04" stroke="#fef08a"/>
              <rect x="0" y="80" width="56" height="22" rx="3" fill="#ca8a04" stroke="#fef08a"/>
              <rect x="0" y="110" width="56" height="22" rx="3" fill="#ca8a04" stroke="#fef08a"/>
            </g>
            <!-- Vertical Optical Filter Slots (4) -->
            <g transform="translate(274, 48)">
              <text x="42" y="12" text-anchor="middle" font-size="9.0" font-weight="800" fill="#34d399">Ø82mmフィルター</text>
              <rect x="6" y="24" width="72" height="14" rx="7" fill="#059669" stroke="#a7f3d0"/>
              <rect x="6" y="52" width="72" height="14" rx="7" fill="#059669" stroke="#a7f3d0"/>
              <rect x="6" y="80" width="72" height="14" rx="7" fill="#059669" stroke="#a7f3d0"/>
              <rect x="6" y="108" width="72" height="14" rx="7" fill="#059669" stroke="#a7f3d0"/>
            </g>
            <!-- ESD Grounding Path -->
            <line x1="197" y1="210" x2="197" y2="232" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db60-arrGreen)"/>
            <text x="197" y="245" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">導電レール → 1 MΩ ESDアース(DB43)へ静電気を安全放電</text>
          </g>

          <!-- Right: ESD Decay Explanation -->
          <g transform="translate(430, 80)">
            ${t(0,0,264,78,"カーボンESD表面抵抗","10⁵–10⁸ Ω/sq","スパークせず静電気を緩やかに逃がす","#0ea5e9")}
            ${i(0,88,264,166,"低湿度35% RH保管庫の落とし穴対策","#0f172a","#ffffff")}
            <text x="14" y="130" font-size="9.4" font-weight="800" fill="#e11d48">低湿度ほど静電気が溜まりやすい!</text>
            <text x="14" y="148" font-size="8.6" font-weight="600" fill="#475569">通常の絶縁プラスチックケースでは</text>
            <text x="14" y="164" font-size="8.6" font-weight="600" fill="#475569">数kV放電でNANDメモリ破損の危険</text>
            <text x="14" y="190" font-size="9.4" font-weight="800" fill="#15803d">✅ 導電XLPEフォームの減衰効果</text>
            <text x="14" y="208" font-size="8.6" font-weight="700" fill="#166534">減衰時間 τ &lt; 0.1秒で安全ゼロ電位化</text>
            <text x="14" y="226" font-size="8.6" font-weight="700" fill="#0369a1">フィルターも垂直縁支持でARコート無傷</text>
          </g>
        `,cards:[{label:"核心構造",line1:"カーボン分散ESD導電XLPEポケット",line2:"CFx×6・SD×4・Ø82mmフィルター×4"},{label:"物理的メリット",line1:"体積抵抗 10⁵–10⁸ Ω で緩徐放電",line2:"フィルターガラス面の非接触縦収納"},{label:"カメラを守る意味",line1:"大切な撮影データを静電気破壊から防護",line2:"小物の迷子とフィルター傷を根絶"}]});case"db_saturated_salt_cal_port":return e({badge:"DB61",stepTag:"ISO 483 / ASTM E104",title:"ISO 483 飽和塩法（MgCl₂ / NaCl）現場校正用密閉テストポート",analogy:"温度計の「氷水＝0℃」と同じ！塩と水の物理法則だけで湿度センサーを国家基準級に自己校正",accent:"#0d9488",accentSoft:"#ccfbf1",body:`
          <!-- Left: 2-Point Salt Calibration Curve -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="386" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="193" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ISO 483 2点飽和塩リニア校正カーブ（25°C基準）</text>
            <!-- Graph Axes -->
            <line x1="56" y1="204" x2="358" y2="204" stroke="#334155" stroke-width="1.6"/>
            <line x1="56" y1="42" x2="56" y2="204" stroke="#334155" stroke-width="1.6"/>
            <!-- Drifted Sensor Line (Dashed Red) -->
            <line x1="66" y1="184" x2="342" y2="62" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="5 3"/>
            <!-- Calibrated True Line (Solid Teal) -->
            <line x1="66" y1="196" x2="342" y2="54" stroke="#0d9488" stroke-width="3.0"/>
            <!-- Point 1: MgCl2 32.8% -->
            <circle cx="152" cy="152" r="7" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
            <text x="152" y="182" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0369a1">定点① MgCl₂</text>
            <text x="152" y="195" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">32.8% RH</text>
            <!-- Point 2: NaCl 75.3% -->
            <circle cx="286" cy="83" r="7" fill="#0d9488" stroke="#ffffff" stroke-width="2"/>
            <text x="286" y="64" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f766e">定点② NaCl (食塩)</text>
            <text x="286" y="106" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0d9488">75.3% RH</text>
            <!-- Camera Optimal Zone Highlight -->
            <rect x="166" y="46" width="54" height="156" fill="#16a34a" fill-opacity="0.10"/>
            <text x="193" y="58" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">カメラ保管域</text>
            <text x="193" y="238" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f766e">物理定数でズレを自動補正 → ±1.0% RH 精度を自宅で回復!</text>
          </g>

          <!-- Right: Test Port Docking Anatomy -->
          <g transform="translate(422, 80)">
            <rect x="0" y="0" width="272" height="164" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.4"/>
            <text x="136" y="20" text-anchor="middle" font-size="10.4" font-weight="800" fill="#115e59">密閉校正ポート＆飽和塩カプセル</text>
            <!-- Sensor above chamber -->
            <rect x="90" y="34" width="92" height="26" rx="5" fill="#1e293b"/>
            <text x="136" y="51" text-anchor="middle" font-size="8.8" font-weight="800" fill="#38bdf8">SHT45 センサー</text>
            <!-- Sealed Micro Chamber -->
            <rect x="78" y="60" width="116" height="86" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
            <!-- Salt Slurry at Bottom -->
            <rect x="86" y="114" width="100" height="24" rx="4" fill="#99f6e4" stroke="#0f766e"/>
            <text x="136" y="130" text-anchor="middle" font-size="8.8" font-weight="900" fill="#134e4a">飽和塩スラリー</text>
            <!-- Equilibrium Vapor Arrows -->
            <line x1="114" y1="110" x2="114" y2="72" stroke="#0284c7" stroke-width="1.8" marker-end="url(#db61-arrBlue)"/>
            <line x1="158" y1="72" x2="158" y2="110" stroke="#0d9488" stroke-width="1.8" marker-end="url(#db61-arrGreen)"/>
            <text x="136" y="96" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f766e">熱力学平衡</text>
            <!-- FKM O-ring label -->
            <text x="136" y="158" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">通常時はSUS316L栓＋FKM Oリングで完全密閉</text>

            ${t(0,174,130,80,"再現精度","±0.2% RH","Greenspan / ISO 483","#0d9488")}
            ${t(142,174,130,80,"工場返送","不要!","自宅でプロ級2点校正","#0284c7")}
          </g>
        `,cards:[{label:"核心規格",line1:"ISO 483 / ASTM 飽和塩定点",line2:"MgCl₂ 32.8% / NaCl 75.3%"},{label:"物理的メリット",line1:"再現性 ±0.2% RH の絶対物理基準",line2:"SUS316L＋FKM栓で日常気密ゼロ漏れ"},{label:"カメラを守る意味",line1:"重い防湿庫を工場へ送らず精度維持",line2:"センサー経年ドリフトによるカビ防止"}]});case"db_flickerfree_led_driver":return e({badge:"DB62",stepTag:"CCR + ≥28kHz T-PWM",title:"25 kHz超T-PWM＋CCRハイブリッド 無フリッカーLED定電流ドライバー",analogy:"カメラの1/8000秒電子シャッターで庫内を撮っても黒い横ジマが一切出ない放送スタジオ級電源",accent:"#ca8a04",accentSoft:"#fef9c3",body:`
          <!-- Left: Waveform Comparison -->
          <g transform="translate(24, 80)">
            ${i(0,0,386,122,"✅ 本機 DB62：CCR完全直流（10–100%）＋ 28 kHz T-PWM","#16a34a","#f0fdf4")}
            <line x1="20" y1="88" x2="366" y2="88" stroke="#94a3b8" stroke-width="1"/>
            <!-- Flat DC Current Line -->
            <line x1="24" y1="56" x2="362" y2="56" stroke="#16a34a" stroke-width="3.6"/>
            <text x="193" y="48" text-anchor="middle" font-size="9.4" font-weight="900" fill="#14532d">リップル &lt; 1% の完全フラット定電流（点滅ゼロ！）</text>
            <text x="193" y="108" text-anchor="middle" font-size="9.0" font-weight="800" fill="#15803d">IEEE 1789 NOEL（無影響域）適合 → 高速電子シャッター縞ゼロ!</text>

            ${i(0,132,386,122,"❌ 一般的な安価LED防湿庫：低周波 400 Hz PWM調光","#e11d48","#fff1f2")}
            <line x1="20" y1="220" x2="366" y2="220" stroke="#94a3b8" stroke-width="1"/>
            <!-- Square wave blinking -->
            <polyline points="24,220 24,174 62,174 62,220 112,220 112,174 150,174 150,220 200,220 200,174 238,174 238,220 288,220 288,174 326,174 326,220" fill="none" stroke="#e11d48" stroke-width="2.6"/>
            <text x="193" y="242" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9f1239">カメラのローリングシャッターと干渉 → 黒い横ジマ発生＆眼精疲労</text>
          </g>

          <!-- Right: Dimming Curve & KPIs -->
          <g transform="translate(422, 80)">
            ${t(0,0,132,78,"フリッカー率","&lt; 0.1%","CCR完全直流調光域","#ca8a04")}
            ${t(140,0,132,78,"低輝度PWM","≥ 28 kHz","1–10%域も完全不可視","#0284c7")}
            ${i(0,90,272,164,"開扉連動 0.8秒ソフトフェードイン","#334155","#ffffff")}
            <line x1="24" y1="214" x2="248" y2="214" stroke="#64748b" stroke-width="1.3"/>
            <line x1="24" y1="136" x2="24" y2="214" stroke="#64748b" stroke-width="1.3"/>
            <path d="M 24 214 C 66 212 92 146 144 146 L 244 146" fill="none" stroke="#ca8a04" stroke-width="3"/>
            <text x="136" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="#854d0e">ふわっと点灯（眩惑＆突入電流ゼロ）</text>
            <text x="136" y="236" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">同期整流効率 &gt; 93% で庫内発熱を極小化</text>
          </g>
        `,cards:[{label:"核心回路",line1:"CCR直流定電流＋28 kHz T-PWM",line2:"変換効率 93%超 同期整流降圧"},{label:"物理的メリット",line1:"IEEE 1789 NOEL 無フリッカー適合",line2:"0.8秒ソフトフェード開扉連動点灯"},{label:"カメラを守る意味",line1:"庫内機材撮影で横縞バンディングゼロ",line2:"発熱極小で庫内温度・湿度を乱さない"}]});case"db_battery_h2co_offgas_sensor":return e({badge:"DB63",stepTag:"熱暴走 5–15分前遮断",title:"リチウム電池早期熱暴走検知 H₂／CO オフガスセンサーの予兆遮断タイムライン",analogy:"バッテリーが煙を吹く5〜15分前の「最初のひと吹きガス」を嗅ぎ取り、0.5秒で充電を止める警報犬",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Top: Thermal Runaway Timeline (April 2026 J. Energy Storage) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="670" height="162" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
            <text x="335" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#881337">リチウムイオン電池 異常進行タイムライン（J. Energy Storage 2026年4月号 準拠）</text>
            <!-- Timeline Spine -->
            <line x1="42" y1="84" x2="628" y2="84" stroke="#64748b" stroke-width="3.2"/>
            <!-- Stage 1: Safe Early H2/CO Vent (DB63 Triggers Here!) -->
            <rect x="56" y="38" width="166" height="92" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
            <circle cx="139" cy="84" r="9" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>
            <text x="139" y="57" text-anchor="middle" font-size="9.8" font-weight="900" fill="#14532d">★ DB63 ここで強制遮断!</text>
            <text x="139" y="72" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">t = −15〜−5 分（初期ベント）</text>
            <text x="139" y="106" text-anchor="middle" font-size="8.8" font-weight="800" fill="#14532d">H₂ 50 ppm / CO 放出検知</text>
            <text x="139" y="121" text-anchor="middle" font-size="8.4" font-weight="700" fill="#15803d">0.5秒で充電MOSFET切断!</text>

            <!-- Stage 2: Surface Temp Rise (Too Late) -->
            <rect x="256" y="46" width="166" height="76" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
            <circle cx="339" cy="84" r="7" fill="#d97706"/>
            <text x="339" y="64" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">従来：表面温度センサー</text>
            <text x="339" y="104" text-anchor="middle" font-size="8.4" font-weight="700" fill="#92400e">t = −2〜−1 分（発熱加速）</text>
            <text x="339" y="117" text-anchor="middle" font-size="8.0" font-weight="600" fill="#b45309">セル内部は既に連鎖反応開始</text>

            <!-- Stage 3: Smoke / Fire -->
            <rect x="456" y="46" width="166" height="76" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <circle cx="539" cy="84" r="7" fill="#e11d48"/>
            <text x="539" y="64" text-anchor="middle" font-size="9.2" font-weight="900" fill="#881337">従来：煙感知器・発火</text>
            <text x="539" y="104" text-anchor="middle" font-size="8.4" font-weight="800" fill="#e11d48">t = 0 分（熱暴走・発煙）</text>
            <text x="539" y="117" text-anchor="middle" font-size="8.0" font-weight="700" fill="#9f1239">庫内機材すべてに甚大被害</text>

            <text x="335" y="150" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">水素爆発下限界 LEL = 41,000 ppm に対し、わずか 50 ppm（1/820）で先制インターロック!</text>
          </g>

          <!-- Bottom 3 KPIs -->
          <g transform="translate(24, 252)">
            ${t(0,0,214,82,"早期予兆リードタイム","5–15 分前","温度・煙センサーより圧倒的に早い","#e11d48")}
            ${t(228,0,214,82,"ハードウェア遮断応答","&lt; 500 ms","DB27充電電源カット＋赤灯＋ブザー","#0284c7")}
            ${t(456,0,214,82,"学術実証ベース","2025–2026","J. Energy Storage / Frontiers in Physics","#059669")}
          </g>
        `,cards:[{label:"核心センサー",line1:"H₂ / CO 選択ハイブリッドMEMS",line2:"充電ドック直上天井ピンポイント配置"},{label:"物理的メリット",line1:"発火5–15分前の初期ベントガス検知",line2:"H₂ LELの1/820濃度で充電強制遮断"},{label:"カメラを守る意味",line1:"庫内バッテリー充電の火災リスク極小化",line2:"高額機材と自宅を二重で守護"}]});case"db_battery_flame_arrestor":return e({badge:"DB64",stepTag:"焼結316L / 20μm消炎",title:"SUS316L焼結多孔質メタル・フレームアレスターの消炎クエンチング原理",analogy:"炭鉱ランプの超ハイテク版！内圧ガスだけを逃がし、炎の熱は金属スポンジが一瞬で奪って消火",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Quenching Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">異常ベント時の 20 μm 多孔質SUS316L 消炎（クエンチング）断面</text>
            <!-- Inside Battery Bay (Left: High Temp Flame) -->
            <rect x="18" y="42" width="122" height="162" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
            <text x="79" y="72" text-anchor="middle" font-size="9.6" font-weight="900" fill="#9a3412">異常充電室側</text>
            <path d="M 46 138 Q 74 88 124 122 Q 86 144 124 162 Q 70 176 46 138 Z" fill="#ef4444" fill-opacity="0.75" stroke="#b91c1c"/>
            <text x="82" y="138" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">高温ガス・炎</text>
            <!-- Rupture Membrane (15 kPa) -->
            <line x1="146" y1="48" x2="146" y2="198" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
            <text x="146" y="218" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">15kPa気密膜</text>
            <!-- Sintered SUS316L Porous Disk (20 um) -->
            <rect x="160" y="46" width="102" height="154" rx="6" fill="url(#db64-steel)" stroke="#334155" stroke-width="2"/>
            <!-- Sintered Metal Spheres Matrix -->
            <g fill="#475569" opacity="0.55">
              <circle cx="178" cy="68" r="8"/><circle cx="202" cy="68" r="8"/><circle cx="226" cy="68" r="8"/><circle cx="246" cy="68" r="8"/>
              <circle cx="190" cy="92" r="8"/><circle cx="214" cy="92" r="8"/><circle cx="238" cy="92" r="8"/>
              <circle cx="178" cy="116" r="8"/><circle cx="202" cy="116" r="8"/><circle cx="226" cy="116" r="8"/><circle cx="246" cy="116" r="8"/>
              <circle cx="190" cy="140" r="8"/><circle cx="214" cy="140" r="8"/><circle cx="238" cy="140" r="8"/>
              <circle cx="178" cy="164" r="8"/><circle cx="202" cy="164" r="8"/><circle cx="226" cy="164" r="8"/><circle cx="246" cy="164" r="8"/>
            </g>
            <rect x="166" y="106" width="90" height="34" rx="5" fill="#0f172a" fill-opacity="0.86"/>
            <text x="211" y="121" text-anchor="middle" font-size="8.8" font-weight="900" fill="#fde047">SUS316L焼結</text>
            <text x="211" y="134" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">孔径 20 μm</text>
            <!-- Safe Cooled Gas Exhaust (Right) -->
            <rect x="274" y="42" width="132" height="162" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="278" y1="98" x2="368" y2="98" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db64-arrGreen)"/>
            <line x1="278" y1="138" x2="368" y2="138" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db64-arrGreen)"/>
            <text x="340" y="76" text-anchor="middle" font-size="9.6" font-weight="900" fill="#14532d">背面外部（安全）</text>
            <text x="340" y="122" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">冷却ガスのみ排気</text>
            <text x="340" y="164" text-anchor="middle" font-size="9.4" font-weight="900" fill="#16a34a">炎の通過 0%!</text>
            <text x="212" y="242" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">平常時は15kPaラプチャー膜が外気湿気を100%ブロック</text>
          </g>

          <!-- Right: MESG Safety Margin -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"水素MESG比 安全率","14.5倍","孔径 20 μm ≪ 水素 MESG 290 μm","#ea580c")}
            ${i(0,88,234,166,"なぜ20 μmの金属迷路で炎が消える？","#334155","#ffffff")}
            <text x="12" y="130" font-size="9.2" font-weight="800" fill="#0f172a">水素 Group IIC 消炎限界</text>
            <rect x="12" y="138" width="208" height="16" rx="3" fill="#fecdd3" stroke="#e11d48"/>
            <text x="116" y="150" text-anchor="middle" font-size="8.4" font-weight="800" fill="#9f1239">MESG = 290 μm</text>
            <text x="12" y="176" font-size="9.2" font-weight="800" fill="#14532d">本機 SUS316L 焼結孔径</text>
            <rect x="12" y="184" width="24" height="16" rx="3" fill="#16a34a"/>
            <text x="44" y="196" font-size="8.8" font-weight="900" fill="#15803d">わずか 20 μm (ISO 4003)</text>
            <text x="12" y="226" font-size="8.6" font-weight="700" fill="#475569">金属骨格が熱を瞬時に奪い</text>
            <text x="12" y="242" font-size="8.6" font-weight="700" fill="#475569">燃焼連鎖反応を物理停止させる</text>
          </g>
        `,cards:[{label:"核心素子",line1:"SUS316L 20 μm 焼結多孔質ディスク",line2:"15 kPa 気密ラプチャー膜内蔵"},{label:"物理的メリット",line1:"水素MESGの1/14以下の消炎迷路",line2:"過圧ガスのみ排気し火炎を遮断"},{label:"カメラを守る意味",line1:"万一の電池異常でも内圧破裂ゼロ",line2:"周囲の住宅・機材への延焼を阻止"}]});case"db_pem_bipolar_flowplates":return e({badge:"DB65",stepTag:"Ti-Gr2 / 1.2MPa定圧",title:"チタン製サーペンタイン流路板 ＆ ベルビル皿バネ定圧クランプ構造",analogy:"繊細なPEM電解膜を「ちょうど良い1.2MPaの力」で10年間ずっと均等に挟み続けるチタン製サンドイッチ",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Serpentine Flow Plate Face -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="290" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="145" y="20" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0f172a">Ptコート純チタン サーペンタイン流路</text>
            <rect x="44" y="38" width="202" height="172" rx="10" fill="url(#db65-steel)" stroke="#334155" stroke-width="1.8"/>
            <!-- Serpentine channels -->
            <path d="M 66 56 L 224 56 L 224 80 L 66 80 L 66 104 L 224 104 L 224 128 L 66 128 L 66 152 L 224 152 L 224 176 L 66 176 L 66 194 L 224 194" fill="none" stroke="#0284c7" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- 4 Corner Tie-Rod Holes -->
            <circle cx="56" cy="48" r="5" fill="#0f172a"/><circle cx="234" cy="48" r="5" fill="#0f172a"/>
            <circle cx="56" cy="198" r="5" fill="#0f172a"/><circle cx="234" cy="198" r="5" fill="#0f172a"/>
            <text x="145" y="228" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">強酸性Nafion膜に触れても腐食ゼロ</text>
            <text x="145" y="244" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">蛇行マイクロ溝で膜全面へ均一に湿気供給</text>
          </g>

          <!-- Right: Belleville Disc-Spring Clamping Stack -->
          <g transform="translate(326, 80)">
            <rect x="0" y="0" width="368" height="164" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
            <text x="184" y="20" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0c4a6e">断面：SUS301 ベルビル皿バネ積層による定圧追従</text>
            <!-- PEM Stack Center -->
            <rect x="112" y="54" width="144" height="18" rx="3" fill="url(#db65-steel)" stroke="#334155"/>
            <rect x="112" y="72" width="144" height="14" fill="url(#db65-pem)" stroke="#0284c7"/>
            <rect x="112" y="86" width="144" height="18" rx="3" fill="url(#db65-steel)" stroke="#334155"/>
            <text x="184" y="83" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">PEM電解膜</text>
            <!-- Tie Rod + Belleville Springs Left & Right -->
            <line x1="126" y1="36" x2="126" y2="128" stroke="#0f172a" stroke-width="3.5"/>
            <line x1="242" y1="36" x2="242" y2="128" stroke="#0f172a" stroke-width="3.5"/>
            <!-- Disc Springs (cone pairs <>) -->
            <polygon points="114,42 138,42 132,48 120,48" fill="#d97706" stroke="#78350f"/>
            <polygon points="120,48 132,48 138,54 114,54" fill="#f59e0b" stroke="#78350f"/>
            <polygon points="230,42 254,42 248,48 236,48" fill="#d97706" stroke="#78350f"/>
            <polygon points="236,48 248,48 254,54 230,54" fill="#f59e0b" stroke="#78350f"/>
            ${o(248,48,286,62,1,"皿バネ積層","クリープ自動吸収","#d97706")}
            <text x="184" y="148" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">10年経っても接触抵抗増大ゼロ・最適 1.2 MPa を均一キープ</text>

            ${t(0,174,178,80,"最適スタック面圧","1.0–1.5 MPa","電気抵抗最小×ガス漏れゼロ","#0284c7")}
            ${t(190,174,178,80,"電極耐食仕様","Ti-Gr2 + Pt","酸性PEM環境で10年無腐食","#059669")}
          </g>
        `,cards:[{label:"核心構造",line1:"Ptコート純チタン蛇行流路板",line2:"SUS301 ベルビル皿バネ定圧締結"},{label:"物理的メリット",line1:"最適 1.2 MPa を10年間均一維持",line2:"樹脂膜クリープ・熱伸縮を自動吸収"},{label:"カメラを守る意味",line1:"PEM除湿レートと寿命を2倍超へ",line2:"腐食ゼロで無メンテナンス長期稼働"}]});case"db_pem_hbridge_driver_pcb":return e({badge:"DB66",stepTag:"3.0V / フォールドバック",title:"PEM専用 3.0 V定電圧フォールドバック電流制限ドライバーのVI特性",analogy:"高湿起動時の「10倍大食い電流」を優しく制限しつつ、除湿が止まらない2.0V以上を守る専用電源",accent:"#0891b2",accentSoft:"#cffafe",body:`
          <!-- Left: V-I Foldback Characteristic Curve -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="396" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="198" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PEMドライバー 電圧(V)−電流(I) フォールドバック保護曲線</text>
            <!-- Axes -->
            <line x1="56" y1="204" x2="366" y2="204" stroke="#334155" stroke-width="1.6"/>
            <line x1="56" y1="40" x2="56" y2="204" stroke="#334155" stroke-width="1.6"/>
            <text x="210" y="224" text-anchor="middle" font-size="9.0" font-weight="800" fill="#475569">PEM駆動電流 I (mA) → 高湿起動時ほど増加</text>
            <text x="26" y="122" text-anchor="middle" font-size="9.0" font-weight="800" fill="#475569" transform="rotate(-90 26 122)">電極電圧 V (V)</text>
            <!-- 2.0V Electrolysis Floor Line -->
            <line x1="56" y1="126" x2="362" y2="126" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="5 3"/>
            <text x="358" y="120" text-anchor="end" font-size="8.6" font-weight="800" fill="#e11d48">最低電解フロア V_floor = 2.0 V</text>
            <!-- Regulated 3.0V Constant-Voltage + Foldback Curve -->
            <polyline points="56,66 286,66 286,126 244,200" fill="none" stroke="#0284c7" stroke-width="3.6" stroke-linejoin="round"/>
            <!-- Steady Operating Point (50mA, 3.0V) -->
            <circle cx="106" cy="66" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>
            <text x="134" y="54" font-size="9.0" font-weight="900" fill="#14532d">定常維持：3.0V / 50mA (0.15W)</text>
            <!-- High-Humidity Inrush Limit Point -->
            <circle cx="286" cy="96" r="7" fill="#d97706" stroke="#ffffff" stroke-width="2"/>
            <text x="280" y="92" text-anchor="end" font-size="8.8" font-weight="800" fill="#b45309">高湿起動クリップ</text>
            <text x="280" y="106" text-anchor="end" font-size="8.4" font-weight="700" fill="#92400e">10倍突入電流を安全制限</text>
            <text x="198" y="244" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">乾燥が進むと自動で3.0V / 0.15W超省エネ域へ滑らか復帰</text>
          </g>

          <!-- Right: Architecture & KPIs -->
          <g transform="translate(432, 80)">
            ${t(0,0,126,78,"定常消費電力","0.15 W","3.0V × 50mA 超省エネ","#16a34a")}
            ${t(136,0,126,78,"電圧フロア","≥ 2.0 V","除湿停止しない下限保証","#0284c7")}
            ${i(0,88,262,166,"専用回路が「単なる抵抗制限」に勝る理由","#0891b2","#f0fdfa")}
            <text x="12" y="130" font-size="9.2" font-weight="800" fill="#0f172a">1. 同期整流バック電源でロス −65%</text>
            <text x="20" y="146" font-size="8.4" font-weight="600" fill="#475569">リニア方式の無駄発熱を徹底排除</text>
            <text x="12" y="172" font-size="9.2" font-weight="800" fill="#0f172a">2. 高湿起動でも電解電圧 ≥2.0V維持</text>
            <text x="20" y="188" font-size="8.4" font-weight="600" fill="#475569">梅雨の開扉直後からフル除湿が止まらない</text>
            <text x="12" y="214" font-size="9.2" font-weight="800" fill="#0f172a">3. Hブリッジ極性リフレッシュ診断</text>
            <text x="20" y="230" font-size="8.4" font-weight="600" fill="#475569">膜インピーダンス監視で寿命を早期把握</text>
          </g>
        `,cards:[{label:"核心回路",line1:"3.0 V定電圧＋フォールドバック制限",line2:"シャント電流帰還＆同期整流降圧"},{label:"物理的メリット",line1:"10倍起動突入電流からPEM膜保護",line2:"電解しきい値2.0V以上を常時死守"},{label:"カメラを守る意味",line1:"0.15Wの極小電力で365日安定除湿",line2:"膜焼損ゼロで10年長寿命を実現"}]});case"db_mof_mesh_ptfe_cage":return e({badge:"DB67",stepTag:"ePTFE 0.2μm / 99.995%",title:"SUS316 400メッシュ＋ePTFE撥水膜のZr-MOF粉塵完全封止メカニズム",analogy:"水蒸気分子だけスイスイ通し、センサーの大敵「除湿剤のミクロ粉」は1粒も漏らさない防護ネット",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: Molecular Size Sieving Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">サイズ選択バリア：4桁のスケール差で粉塵 100% 封じ込め</text>
            <!-- MOF Bed Side (Left) -->
            <rect x="16" y="42" width="134" height="164" rx="6" fill="#d1fae5" stroke="#059669" stroke-width="1.4"/>
            <text x="83" y="62" text-anchor="middle" font-size="9.4" font-weight="900" fill="#065f46">Zr-MOF 吸着床側</text>
            <!-- Large MOF Dust Particles (1-50 um) blocked -->
            <circle cx="54" cy="108" r="13" fill="#047857" stroke="#064e3b"/><text x="54" y="111" text-anchor="middle" font-size="7.2" font-weight="800" fill="#ffffff">MOF粉</text>
            <circle cx="114" cy="144" r="14" fill="#047857" stroke="#064e3b"/><text x="114" y="147" text-anchor="middle" font-size="7.2" font-weight="800" fill="#ffffff">≥1μm</text>
            <circle cx="62" cy="168" r="11" fill="#047857" stroke="#064e3b"/>
            <!-- Layer 1: SUS316 400-Mesh (37 um) -->
            <rect x="162" y="42" width="38" height="164" rx="4" fill="url(#db67-steel)" stroke="#334155" stroke-width="1.6"/>
            <text x="181" y="124" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a" transform="rotate(-90 181 124)">SUS316 400メッシュ</text>
            <!-- Layer 2: ePTFE 0.2 um Membrane -->
            <rect x="210" y="42" width="38" height="164" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2.0" stroke-dasharray="4 2"/>
            <text x="229" y="124" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0369a1" transform="rotate(-90 229 124)">ePTFE 孔径 0.2μm</text>
            <!-- Camera Air Side (Right) -->
            <rect x="260" y="42" width="146" height="164" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="333" y="62" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">カメラ保管室（清浄）</text>
            <!-- Tiny H2O Molecules Passing Through -->
            <line x1="358" y1="96" x2="132" y2="96" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db67-arrBlue)"/>
            <text x="333" y="88" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">水蒸気 H₂O (0.27 nm)</text>
            <text x="333" y="114" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0284c7">← 孔径の1/740で自由通過</text>
            <!-- Blocked Dust Bounce -->
            <path d="M 130 144 L 158 144 L 146 156" fill="none" stroke="#e11d48" stroke-width="2.2"/>
            <text x="333" y="156" text-anchor="middle" font-size="9.4" font-weight="900" fill="#15803d">粉塵漏れ 0.005%未満</text>
            <text x="333" y="174" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">イメージセンサー級クリーン</text>
            <text x="212" y="236" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">H₂O 0.27 nm ≪ ePTFE孔 200 nm ≪ MOF微粉 ≥ 1,000 nm</text>
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"微粒子捕捉率","≥ 99.995%","ISO Class 5 クリーンルーム相当防塵","#059669")}
            ${t(0,88,112,74,"連続耐熱","200°C","110°C再生無劣化","#d97706")}
            ${t(122,88,112,74,"超疎水撥水","液滴遮断","水蒸気相のみ透過","#0284c7")}
            ${i(0,172,234,82,"2026年MOF実用化の最後の壁を突破","#065f46","#ecfdf5")}
            <text x="12" y="216" font-size="8.8" font-weight="800" fill="#065f46">10万回熱サイクルでも粉塵飛散ゼロ</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#047857">ミラーレス開放センサーも完全安全</text>
          </g>
        `,cards:[{label:"核心構造",line1:"SUS316 400メッシュ＋ePTFE膜",line2:"孔径 0.2 μm 超疎水透湿ケージ"},{label:"物理的メリット",line1:"水蒸気は通し微粉を99.995%捕集",line2:"200°C耐熱で10万回再生に耐える"},{label:"カメラを守る意味",line1:"除湿剤粉塵のセンサー付着を完全阻止",line2:"先端Zr-MOFを光学安全に実用化"}]});case"db_bimetal_thermal_fuse138":return e({badge:"DB68",stepTag:"IEC 60335 二重保護",title:"120°Cバイメタルサーモ ＋ 138°C非復帰温度ヒューズの二重過熱保護",analogy:"コンピュータがフリーズしても絶対に火事にしない、2段階の完全物理ブレーカー階段",accent:"#dc2626",accentSoft:"#ffe4e6",body:`
          <!-- Left: 3-Tier Temperature Safety Ladder -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">IEC 60335-1 準拠：温度階段式ハードウェア二重独立保護</text>
            <!-- Temperature Scale Bar -->
            <rect x="34" y="42" width="28" height="190" rx="14" fill="url(#db68-heat)" stroke="#7f1d1d" stroke-width="1.4"/>
            <!-- Tier 3: 138°C Fuse (Top) -->
            <rect x="86" y="42" width="320" height="54" rx="8" fill="#ffe4e6" stroke="#dc2626" stroke-width="2.0"/>
            <text x="98" y="61" font-size="10.0" font-weight="900" fill="#991b1b">第2段【138°C】非復帰型 合金温度ヒューズ (TCO)</text>
            <text x="98" y="80" font-size="8.8" font-weight="700" fill="#b91c1c">万一バイメタル溶着時も内部合金が永久溶断 → 絶対不燃!</text>
            <line x1="62" y1="68" x2="86" y2="68" stroke="#dc2626" stroke-width="2.4"/>
            <!-- Tier 2: 120°C Bimetal (Mid) -->
            <rect x="86" y="108" width="320" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="98" y="127" font-size="10.0" font-weight="900" fill="#92400e">第1段【120°C】スナップディスク バイメタルサーモ</text>
            <text x="98" y="146" font-size="8.8" font-weight="700" fill="#b45309">皿状二層金属がパチンと反転開放（マイコン暴走時即遮断）</text>
            <line x1="62" y1="135" x2="86" y2="135" stroke="#d97706" stroke-width="2.4"/>
            <!-- Tier 1: Normal PTC Regen 105°C (Bottom) -->
            <rect x="86" y="174" width="320" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="98" y="193" font-size="10.0" font-weight="900" fill="#14532d">定常運転【105°C】PTCヒーター自己温度制御＋MCU監視</text>
            <text x="98" y="212" font-size="8.8" font-weight="700" fill="#166534">通常はキュリー点自己制限で105°C以下に安全キープ</text>
            <line x1="62" y1="201" x2="86" y2="201" stroke="#16a34a" stroke-width="2.4"/>
          </g>

          <!-- Right: Series Circuit Diagram -->
          <g transform="translate(460, 80)">
            <rect x="0" y="0" width="234" height="164" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
            <text x="117" y="20" text-anchor="middle" font-size="10.2" font-weight="800" fill="#991b1b">主回路 直列ハードウェア配線</text>
            <!-- Series chain -->
            <rect x="26" y="38" width="182" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
            <text x="117" y="56" text-anchor="middle" font-size="9.0" font-weight="800" fill="#92400e">120°C バイメタル接点</text>
            <line x1="117" y1="66" x2="117" y2="82" stroke="#0f172a" stroke-width="2.2"/>
            <rect x="26" y="82" width="182" height="28" rx="6" fill="#ffe4e6" stroke="#dc2626" stroke-width="1.4"/>
            <text x="117" y="100" text-anchor="middle" font-size="9.0" font-weight="800" fill="#991b1b">138°C 永久温度ヒューズ</text>
            <line x1="117" y1="110" x2="117" y2="126" stroke="#0f172a" stroke-width="2.2"/>
            <rect x="26" y="126" width="182" height="28" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
            <text x="117" y="144" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">PTC再生ヒーター (DB37)</text>

            ${t(0,174,234,80,"安全規格認証","IEC 60335 / PSE","ソフト非依存・365日無人運転対応","#dc2626")}
          </g>
        `,cards:[{label:"核心構造",line1:"120°Cバイメタル＋138°C温度ヒューズ",line2:"アルミ伝熱ブラケット直結・主回路直列"},{label:"物理的メリット",line1:"マイコン・リレー暴走時も物理遮断",line2:"発火温度(>250°C)の手前で完全断電"},{label:"カメラを守る意味",line1:"留守中・就寝中の24時間運転も安心",line2:"万一の過熱火災リスクを理論ゼロ化"}]});default:return null}}function P(f){switch(f){case"db_exhaust_check_labyrinth":return e({badge:"DB69",stepTag:"15Pa逆止弁 / 3段迷路",title:"シリコーン逆止弁フラップ ＋ 防虫・防塵ラビリンス排気フード断面",analogy:"再生湿気を吐き出す瞬間だけフワッと開き、外の湿気と小さな虫は絶対に入れない一方通行の扉",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Active Regen Exhaust vs Standby Sealed Comparison -->
          <g transform="translate(24, 80)">
            ${i(0,0,328,122,"✅ 再生排気時（差圧 ≥ 15 Pa で自動開放）","#0284c7","#f0f9ff")}
            <!-- Cabinet Exhaust Duct -->
            <rect x="20" y="54" width="76" height="44" fill="#cbd5e1" stroke="#334155" stroke-width="1.3"/>
            <!-- Open Silicone Flap -->
            <line x1="96" y1="54" x2="128" y2="38" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
            <!-- 3-Stage Labyrinth Baffles -->
            <rect x="148" y="34" width="160" height="78" rx="6" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>
            <line x1="188" y1="34" x2="188" y2="86" stroke="#475569" stroke-width="3"/>
            <line x1="230" y1="58" x2="230" y2="112" stroke="#475569" stroke-width="3"/>
            <line x1="270" y1="34" x2="270" y2="86" stroke="#475569" stroke-width="3"/>
            <!-- Vapor Path through Labyrinth -->
            <path d="M 32 76 L 166 76 L 166 100 L 208 100 L 208 48 L 250 48 L 250 100 L 298 100" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db69-arrBlue)"/>
            <text x="58" y="80" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0c4a6e">蒸気排出</text>

            ${i(0,132,328,122,"✅ 待機・停電時（15°傾斜座面へ密着閉鎖）","#16a34a","#f0fdf4")}
            <rect x="20" y="186" width="76" height="44" fill="#cbd5e1" stroke="#334155" stroke-width="1.3"/>
            <!-- Closed Silicone Flap -->
            <line x1="96" y1="184" x2="108" y2="232" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Blocked Outside Humidity & Insect -->
            <line x1="246" y1="208" x2="124" y2="208" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#db69-arrRed)"/>
            <text x="116" y="213" font-size="13" font-weight="900" fill="#e11d48">✕</text>
            <text x="220" y="196" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9f1239">梅雨の高湿外気・逆流風</text>
            <text x="220" y="226" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15803d">60メッシュ防虫網＋自重密着で完封!</text>
          </g>

          <!-- Right: Key Specs & Performance -->
          <g transform="translate(364, 80)">
            ${t(0,0,158,78,"開放クラッキング圧","15 Pa","無電力で蒸気圧のみ反応","#0284c7")}
            ${t(170,0,158,78,"停電時キープ延長","+30%","背面バックディフュージョン遮断","#16a34a")}
            ${i(0,90,328,164,"3重の背面保護ディフェンス構造","#334155","#ffffff")}
            <text x="16" y="134" font-size="9.6" font-weight="800" fill="#0f172a">第1壁：SUS304 60メッシュ防虫スクリーン</text>
            <text x="24" y="150" font-size="8.6" font-weight="600" fill="#475569">チャタテムシ・ホコリの座面噛み込みを防止</text>
            <text x="16" y="176" font-size="9.6" font-weight="800" fill="#0f172a">第2壁：3段屈曲ラビリンス迷路フード</text>
            <text x="24" y="192" font-size="8.6" font-weight="600" fill="#475569">エアコン直接風によるフラップばたつきを吸収</text>
            <text x="16" y="218" font-size="9.6" font-weight="800" fill="#0f172a">第3壁：0.25 mm 低粘着シリコーン逆止弁</text>
            <text x="24" y="234" font-size="8.6" font-weight="600" fill="#475569">SMAシャッター(DB36)下流の二重逆流防止</text>
          </g>
        `,cards:[{label:"核心構造",line1:"0.25 mmシリコーン逆止フラップ",line2:"3段屈曲ラビリンス＋60メッシュ網"},{label:"物理的メリット",line1:"15 Pa微圧で無電力一方通行排気",line2:"停電時の湿度維持時間を+30%延長"},{label:"カメラを守る意味",line1:"排気口からの湿気逆流・虫侵入ゼロ",line2:"工具不要スナップ清掃で長期清潔"}]});case"db_tec_graphite_peek_mount":return e({badge:"DB70",stepTag:"PGS + PEEK + RTV封止",title:"熱分解グラファイト(TIM)＋PEEK断熱ブッシュ＆RTV防湿ポッティング実装",analogy:"ペルチェ冷却素子の「熱の道・断熱の壁・防水シール」を1ミリ単位で仕上げる三種の神器",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: TEC Precision Mounting Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">テレコム級 Bi₂Te₃ ペルチェ素子 精密実装断面</text>
            <!-- Hot Heatsink (Bottom) -->
            <rect x="44" y="176" width="336" height="32" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
            <text x="212" y="196" text-anchor="middle" font-size="9.4" font-weight="800" fill="#991b1b">高温側 放熱ヒートシンク（+42°C）</text>
            <!-- Pyrolytic Graphite Sheet TIM (Bottom) -->
            <rect x="116" y="168" width="192" height="8" fill="#1e293b"/>
            <!-- Bi2Te3 TEC Pellet Core -->
            <rect x="118" y="112" width="188" height="56" rx="3" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
            <rect x="134" y="122" width="22" height="36" fill="#0284c7"/><rect x="166" y="122" width="22" height="36" fill="#ef4444"/>
            <rect x="198" y="122" width="22" height="36" fill="#0284c7"/><rect x="230" y="122" width="22" height="36" fill="#ef4444"/>
            <rect x="262" y="122" width="22" height="36" fill="#0284c7"/>
            <!-- Neutral RTV Silicone Moisture Potting on Both Edges -->
            <rect x="104" y="112" width="14" height="56" rx="4" fill="#06b6d4" stroke="#0e7490" stroke-width="1.3"/>
            <rect x="306" y="112" width="14" height="56" rx="4" fill="#06b6d4" stroke="#0e7490" stroke-width="1.3"/>
            <!-- Pyrolytic Graphite Sheet TIM (Top) -->
            <rect x="116" y="104" width="192" height="8" fill="#1e293b"/>
            <!-- Cold Plate (Top) -->
            <rect x="44" y="72" width="336" height="32" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
            <text x="212" y="92" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0c4a6e">低温側 凝縮冷却板（+4°C）</text>
            <!-- Left & Right Clamp Bolts with PEEK Thermal-Break Bushings -->
            <rect x="64" y="64" width="20" height="152" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.4"/>
            <rect x="70" y="54" width="8" height="164" fill="#64748b"/>
            <rect x="340" y="64" width="20" height="152" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.4"/>
            <rect x="346" y="54" width="8" height="164" fill="#64748b"/>
            ${o(74,134,28,46,1,"PEEK断熱ブッシュ","ネジ経由の熱短絡遮断","#d97706")}
            ${o(196,108,224,46,2,"熱分解グラファイト(PGS)","ポンプアウトゼロ TIM","#0f172a")}
            ${o(313,140,294,232,3,"中性RTV防湿封止","Bi₂Te₃結露腐食を根絶","#0891b2","end")}
          </g>

          <!-- Right: 3-Element Impact KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"TEC実効COP効率向上","+18%","PGS低熱抵抗＋PEEK熱短絡遮断","#d97706")}
            ${t(0,88,112,74,"PEEK熱伝導","0.25 W/mK","鋼ネジ比 1/200","#0284c7")}
            ${t(122,88,112,74,"PGS流出率","0.0%","グリス劣化ゼロ","#059669")}
            ${i(0,172,234,82,"なぜ「中性アルコキシRTV」？","#0891b2","#ecfeff")}
            <text x="12" y="216" font-size="8.8" font-weight="800" fill="#155e75">酢酸ガスを出さない無腐食ポッティング</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#0e7490">結露水による銅配線腐食を10年以上防止</text>
          </g>
        `,cards:[{label:"核心実装",line1:"PGSグラファイト＋PEEKブッシュ",line2:"無腐食中性アルコキシRTV全周封止"},{label:"物理的メリット",line1:"ネジ熱短絡 &lt;0.08W・グリス流出0%",line2:"TEC冷温差効率 +18% ＆ 10年寿命"},{label:"カメラを守る意味",line1:"低電力で素早く結露除湿を完了",line2:"ペルチェ故障による除湿停止を防止"}]});case"db_tec_coldplate_ntc_probe":return e({badge:"DB71",stepTag:"±0.1°C 露点PID制御",title:"ペルチェ冷却板直結 NTC高精度サーミスタの霜付きゼロ制御窓",analogy:"冷却板の肌に貼り付き「露点より冷たいけど絶対に凍らない+2.5℃」を0.1℃刻みで死守する番人",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Optimal Anti-Frost Condensation Window Graph -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">適応露点トラッキングPID：凍結ゼロ・最大凝縮スイートスポット</text>
            <!-- Temperature Bands -->
            <!-- Top Band: Above Dew Point (No condensation) -->
            <rect x="48" y="38" width="354" height="52" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="225" y="60" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">T_cold ＞ 露点 T_dp（結露しない ＝ 除湿できない領域）</text>
            <text x="225" y="76" text-anchor="middle" font-size="8.4" font-weight="600" fill="#b45309">例：庫内 22°C / 45% RH のとき露点 T_dp = +9.5°C</text>

            <!-- Middle Sweet Spot: +2.0°C to T_dp - 2.5°C -->
            <rect x="48" y="92" width="354" height="72" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="225" y="112" text-anchor="middle" font-size="10.0" font-weight="900" fill="#14532d">★ DB71 PID 最適制御窓（+2.0°C 〜 T_dp − 2.5°C）</text>
            <!-- PID Trace oscillating tightly inside sweet spot -->
            <path d="M 60 132 Q 116 122 172 134 T 284 130 T 392 132" fill="none" stroke="#0284c7" stroke-width="3.0"/>
            <text x="225" y="154" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">冷却板実測 T_cold ≈ +4.5°C（液滴凝縮MAX・霜ゼロ!）</text>

            <!-- Bottom Band: Freezing Zone <= 0°C -->
            <rect x="48" y="166" width="354" height="54" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="225" y="188" text-anchor="middle" font-size="9.4" font-weight="900" fill="#9f1239">T_cold ≤ 0.0°C 凍結・着霜危険域（氷が断熱壁＆融解水漏れ!）</text>
            <text x="225" y="206" text-anchor="middle" font-size="8.4" font-weight="700" fill="#be123c">→ 下限 +2.0°C 到達時は自動パルス除霜／PEM単独運転へ即切替</text>

            <text x="212" y="240" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">SHT45理論露点 × 冷却板直結NTC実測（応答 &lt;2秒）の毎秒閉ループ制御</text>
          </g>

          <!-- Right: Probe Specs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"NTC計測精度","±0.1°C","ガラス封止 10kΩ（B=3977K ±0.5%）","#0284c7")}
            ${t(0,88,112,74,"熱応答速度","&lt; 2.0 秒","エポキシ直結埋設","#059669")}
            ${t(122,88,112,74,"凍結下限","+2.0°C","冬場着霜を完全禁止","#e11d48")}
            ${i(0,172,234,82,"真冬の寒い部屋(室温5°C)でも安心","#0f172a","#f8fafc")}
            <text x="12" y="216" font-size="8.8" font-weight="800" fill="#0f172a">冷却板が凍結限界へ近づくと自動検知</text>
            <text x="12" y="236" font-size="8.4" font-weight="700" fill="#0284c7">PEM＋Zr-MOF除湿へ無縫自動バトンタッチ</text>
          </g>
        `,cards:[{label:"核心センサー",line1:"ガラス封止 10kΩ NTCサーミスタ",line2:"SUSカプセル冷却板エポキシ直結"},{label:"物理的メリット",line1:"±0.1°C精度・2秒応答の露点PID",line2:"+2.0°Cロックで着霜と水漏れ防止"},{label:"カメラを守る意味",line1:"冬場の氷結トラブルを構造的に排除",line2:"常に最大効率で安全な液滴除湿"}]});case"db_ceramic_metasurface_evap":return e({badge:"DB72",stepTag:"2025論文 / 3D Al₂O₃",title:"3D造形ハニカム多孔質アルミナ(Al₂O₃) メタサーフェス無タンク蒸発器",analogy:"ミシガン大×千葉工大2025年論文を実装！ミクロ六角セラミックが水を極薄膜にして一瞬で気化",accent:"#0891b2",accentSoft:"#cffafe",body:`
          <!-- Left: Hexagonal Porous Alumina Metasurface Micro-Structure -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="388" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="194" y="20" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">3D光造形 Al₂O₃ ハニカム多孔メタサーフェス拡大断面</text>
            <!-- Heated Rear Heatsink Base -->
            <rect x="28" y="182" width="332" height="32" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
            <text x="194" y="202" text-anchor="middle" font-size="9.2" font-weight="800" fill="#991b1b">背面ヒートシンク排熱利用（追加ヒーター電力 0 W!）</text>
            <!-- Porous Alumina Hex Struts (150 um struts, 375 um thick) -->
            <rect x="28" y="128" width="332" height="54" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
            <!-- Hexagonal Capillary Meniscus Cells -->
            <g stroke="#0891b2" stroke-width="2" fill="#e0f2fe">
              <path d="M 46 182 L 46 134 Q 68 148 90 134 L 90 182 Z"/>
              <path d="M 106 182 L 106 134 Q 128 148 150 134 L 150 182 Z"/>
              <path d="M 166 182 L 166 134 Q 188 148 210 134 L 210 182 Z"/>
              <path d="M 226 182 L 226 134 Q 248 148 270 134 L 270 182 Z"/>
              <path d="M 286 182 L 286 134 Q 308 148 330 134 L 330 182 Z"/>
            </g>
            <!-- High-Flux Vapor Plumes Rising from Thin-Film Meniscus -->
            <path d="M 68 134 Q 62 104 68 74" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db72-arrBlue)"/>
            <path d="M 128 134 Q 122 104 128 74" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db72-arrBlue)"/>
            <path d="M 188 134 Q 182 104 188 74" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db72-arrBlue)"/>
            <path d="M 248 134 Q 242 104 248 74" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db72-arrBlue)"/>
            <path d="M 308 134 Q 302 104 308 74" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db72-arrBlue)"/>
            <text x="194" y="42" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0369a1">極薄メニスカス気液界面 → 超高速タンクレス気化排出!</text>
            <rect x="28" y="50" width="154" height="20" rx="5" fill="#ffffff" fill-opacity="0.92" stroke="#334155" stroke-width="1.0"/>
            <text x="105" y="63.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">① 支柱 150 μm（Al₂O₃焼結）</text>
            <rect x="196" y="50" width="164" height="20" rx="5" fill="#ffffff" fill-opacity="0.92" stroke="#0891b2" stroke-width="1.0"/>
            <text x="278" y="63.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0e7490">② ウィック厚 375 μm（毛細管圧）</text>
            <text x="194" y="242" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0e7490">Int. J. Heat Mass Transfer 246 (2025) 127041（ミシガン大＋千葉工大）実装</text>
          </g>

          <!-- Right: Paper Comparison & KPIs -->
          <g transform="translate(424, 80)">
            ${t(0,0,130,78,"ハニカム支柱","150 μm","3D光造形アルミナ","#0891b2")}
            ${t(140,0,130,78,"追加蒸発電力","0 W","排熱100%再利用","#16a34a")}
            ${i(0,88,270,166,"紙シート／水皿 vs 3D多孔Al₂O₃","#0e7490","#ecfeff")}
            <text x="14" y="130" font-size="9.4" font-weight="900" fill="#14532d">✅ 3D造形 Al₂O₃ メタサーフェス</text>
            <text x="20" y="148" font-size="8.6" font-weight="700" fill="#15803d">高親水＋高熱伝導 30 W/(m·K)</text>
            <text x="20" y="164" font-size="8.6" font-weight="700" fill="#15803d">無機セラミック＝腐敗・カビ・目詰りゼロ</text>
            <text x="14" y="192" font-size="9.4" font-weight="800" fill="#9f1239">❌ 従来の紙ウィック・蒸発皿</text>
            <text x="20" y="210" font-size="8.6" font-weight="600" fill="#be123c">梅雨時に溢水・雑菌ぬめり・悪臭発生</text>
            <text x="20" y="228" font-size="8.6" font-weight="600" fill="#be123c">数年で硬化・交換メンテナンスが必要</text>
          </g>
        `,cards:[{label:"最先端学術ベース",line1:"2025年 IJHMT (127041) 論文",line2:"ミシガン大×千葉工大 Al₂O₃技術"},{label:"物理的メリット",line1:"150 μm支柱×375 μm厚の強毛細管",line2:"排熱利用の0W超高速薄液膜気化"},{label:"カメラを守る意味",line1:"満水タンクの水捨て作業を完全ゼロ",line2:"無機セラミックで10年無臭・無腐敗"}]});case"db_heatsink_thermal_break":return e({badge:"DB73",stepTag:"熱逆流 &gt;95%遮断",title:"放熱ヒートシンク〜筐体間 シリコーン気密断熱ガスケットの熱逆流遮断",analogy:"外へ追い出した排熱が鉄板を伝って庫内へUターンするのを防ぐ、厚さ3.5 mmの断熱座布団",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Thermal Loop Elimination Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">背面放熱モジュール接合部：熱還流（サーマルループ）遮断断面</text>
            <!-- Left: Dry Cabinet Interior -->
            <rect x="18" y="42" width="122" height="168" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="79" y="114" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0c4a6e">庫内ドライ空間</text>
            <text x="79" y="132" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0284c7">22.0°C 安定</text>
            <!-- Steel Cabinet Rear Wall -->
            <rect x="148" y="42" width="22" height="168" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
            <text x="159" y="128" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff" transform="rotate(-90 159 128)">鋼板壁 (50 W/mK)</text>
            <!-- DB73 Closed-Cell Foamed Silicone Thermal Break (3.5mm) -->
            <rect x="174" y="42" width="44" height="168" rx="5" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
            <text x="196" y="128" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff" transform="rotate(-90 196 128)">DB73 断熱層 3.5mm</text>
            <!-- Right: Hot Rear Heatsink (+45°C) -->
            <rect x="224" y="54" width="178" height="144" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="313" y="84" text-anchor="middle" font-size="9.6" font-weight="900" fill="#9f1239">放熱ヒートシンク (+45°C)</text>
            <!-- Heat Rejected Outward (Right) -->
            <line x1="286" y1="118" x2="386" y2="118" stroke="#ea580c" stroke-width="3.0" marker-end="url(#db73-arrRed)"/>
            <line x1="286" y1="146" x2="386" y2="146" stroke="#ea580c" stroke-width="3.0" marker-end="url(#db73-arrRed)"/>
            <text x="334" y="176" text-anchor="middle" font-size="9.2" font-weight="900" fill="#c2410c">95%超を外気へ確実放熱!</text>
            <!-- Blocked Heat U-turn (Leftward) -->
            <line x1="242" y1="130" x2="216" y2="130" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="3 2"/>
            <text x="208" y="135" font-size="14" font-weight="900" fill="#7f1d1d">✕</text>
            <text x="212" y="236" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9a3412">熱伝導率 λ = 0.08 W/(m·K)（鋼板の 1/625）で熱のUターンを完全遮断</text>
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"筐体熱逆流カット率","&gt; 95%","排熱サーマルループを根絶","#ea580c")}
            ${t(0,88,112,74,"熱抵抗 R_th","0.044","m²·K/W (3.5mm厚)","#0284c7")}
            ${t(122,88,112,74,"鋼板比較","1 / 625","0.08 vs 50 W/m·K","#16a34a")}
            ${i(0,172,234,82,"副次効果：防振 ＋ 360°外周気密","#334155","#f8fafc")}
            <text x="12" y="216" font-size="8.8" font-weight="800" fill="#0f172a">独立気泡発泡シリコーンの弾性クッション</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#475569">ヒートシンク共振絶縁と防湿シールを兼用</text>
          </g>
        `,cards:[{label:"核心構造",line1:"3.5 mm 独立気泡発泡シリコーン枠",line2:"熱伝導率 0.08 W/(m·K) の断熱壁"},{label:"物理的メリット",line1:"鋼板比 1/625 の熱遮断（逆流&lt;5%）",line2:"放熱部の振動絶縁と外周気密を兼用"},{label:"カメラを守る意味",line1:"排熱の庫内還流による温度上昇防止",line2:"除湿エンジンの実効省エネ性を底上げ"}]});case"db_uvc_fused_silica_cavity":return e({badge:"DB74",stepTag:"265nm透過≥92% / R≥85%",title:"合成溶融石英UV透過窓 ＋ 鏡面アルミ多重反射UV-C殺菌キャビティ",analogy:"普通のガラスだと消える深紫外線を92%通し、鏡の部屋で何度もピンボール反射させてカビ胞子を一掃",accent:"#7c3aed",accentSoft:"#ede9fe",body:`
          <!-- Left: Multi-Bounce UV-C Optical Cavity -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ダクト内蔵 完全遮光 UV-C 多重反射殺菌リアクター断面</text>
            <!-- Polished 99.99% Al Mirror Cavity Box -->
            <rect x="34" y="42" width="356" height="162" rx="10" fill="#f5f3ff" stroke="#475569" stroke-width="4.5"/>
            <text x="212" y="58" text-anchor="middle" font-size="8.8" font-weight="900" fill="#5b21b6">99.99% 電解研磨アルミ鏡面内壁（UV-C反射率 ≥ 85%）</text>
            <!-- UV-C LED Array on Left Wall -->
            <rect x="42" y="90" width="22" height="66" rx="3" fill="#7c3aed"/>
            <text x="53" y="126" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff" transform="rotate(-90 53 126)">265nm LED</text>
            <!-- Synthetic Fused Silica Protection Window -->
            <rect x="74" y="68" width="16" height="110" rx="2" fill="url(#db74-glass)" stroke="#0284c7" stroke-width="1.8"/>
            <!-- Multi-bounce Ray Tracing hitting Mold Spores -->
            <polyline points="64,106 168,64 252,196 334,64 382,124" fill="none" stroke="#8b5cf6" stroke-width="2.4" marker-end="url(#db74-arrPurple)"/>
            <polyline points="64,140 144,196 230,64 316,196 382,134" fill="none" stroke="#a855f7" stroke-width="2.0" stroke-dasharray="5 3"/>
            <!-- Mold Spores Inactivated -->
            <circle cx="198" cy="116" r="10" fill="#16a34a" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.6"/>
            <text x="198" y="119" text-anchor="middle" font-size="7.6" font-weight="900" fill="#5b21b6">胞子✕</text>
            <circle cx="288" cy="144" r="10" fill="#16a34a" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.6"/>
            <text x="288" y="147" text-anchor="middle" font-size="7.6" font-weight="900" fill="#5b21b6">胞子✕</text>
            ${o(82,168,122,224,1,"合成溶融石英窓 (SiO₂)","265nm透過 ≥92%","#0284c7")}
            <text x="318" y="236" text-anchor="middle" font-size="8.8" font-weight="900" fill="#15803d">カメラ室へのUV漏れ 0.0 μW/cm²!</text>
          </g>

          <!-- Right: Window Material Transmission Comparison -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"実効UV-C線量増幅","約 3.5倍","鏡面アルミ多重反射リアクター効果","#7c3aed")}
            ${i(0,88,234,166,"265 nm 深紫外線の透過率比較","#5b21b6","#ffffff")}
            <text x="14" y="132" font-size="9.2" font-weight="900" fill="#14532d">✅ 合成溶融石英（本機 DB74）</text>
            <rect x="14" y="140" width="194" height="16" rx="4" fill="#7c3aed"/>
            <text x="112" y="152" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">透過率 ≥ 92% @ 265 nm</text>
            <text x="14" y="178" font-size="9.2" font-weight="800" fill="#9f1239">❌ 普通ソーダガラス / アクリル</text>
            <rect x="14" y="186" width="10" height="16" rx="3" fill="#e11d48"/>
            <text x="32" y="198" font-size="8.6" font-weight="800" fill="#e11d48">透過率 &lt; 1%（ほぼ全吸収!）</text>
            <text x="14" y="226" font-size="8.4" font-weight="700" fill="#475569">PMC11510117 / 2026年深紫外光学</text>
            <text x="14" y="242" font-size="8.4" font-weight="700" fill="#475569">材料基準に準拠した石英＋Al設計</text>
          </g>
        `,cards:[{label:"核心光学材",line1:"合成溶融石英窓（265nm ≥92%）",line2:"99.99% 電解研磨Al鏡面（R≥85%）"},{label:"物理的メリット",line1:"多重内部反射で殺菌線量 約3.5倍",line2:"LED保護＆ソラリゼーション耐性"},{label:"カメラを守る意味",line1:"循環空気中のカビ胞子DNAを破壊",line2:"カメラゴムへUV-C漏れ 0.0 μW/cm²"}]});case"db_uvc_sic_monitor_pd":return e({badge:"DB75",stepTag:"4H-SiC 可視光盲監視",title:"ソーラーブラインド SiC（炭化ケイ素）UV-C照度監視フォトダイオード",analogy:"目に見えない殺菌UV-Cだけを正確に測る特殊な炭化ケイ素の目！劣化も自動補正＆お知らせ",accent:"#6d28d9",accentSoft:"#ede9fe",body:`
          <!-- Left: Spectral Responsivity Curve (SiC vs Si) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="406" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="203" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">分光感度スペクトル：4H-SiC（太陽盲） vs 従来シリコン(Si)</text>
            <!-- Axes -->
            <line x1="48" y1="196" x2="380" y2="196" stroke="#334155" stroke-width="1.5"/>
            <line x1="48" y1="40" x2="48" y2="196" stroke="#334155" stroke-width="1.5"/>
            <!-- UV-C Target Band Highlight (200-280 nm) -->
            <rect x="66" y="42" width="76" height="154" fill="#8b5cf6" fill-opacity="0.16"/>
            <text x="104" y="56" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5b21b6">UV-C 殺菌帯</text>
            <!-- Visible Light Noise Band (400-700 nm) -->
            <rect x="196" y="42" width="136" height="154" fill="#fde047" fill-opacity="0.18"/>
            <text x="264" y="56" text-anchor="middle" font-size="8.6" font-weight="800" fill="#854d0e">庫内LED可視光ノイズ</text>
            <!-- 4H-SiC Solar-Blind Curve (Purple Solid) -->
            <path d="M 64 196 Q 104 54 140 162 Q 158 194 174 196 L 372 196" fill="none" stroke="#6d28d9" stroke-width="3.4"/>
            <!-- Regular Si Photodiode Curve (Dashed Red) -->
            <path d="M 86 196 Q 212 132 344 58 L 374 128" fill="none" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="5 3"/>
            <text x="116" y="106" font-size="9.0" font-weight="900" fill="#5b21b6">4H-SiC</text>
            <text x="274" y="116" font-size="8.8" font-weight="800" fill="#e11d48">普通Siは可視光で誤反応!</text>
            <text x="104" y="212" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">265 nm</text>
            <text x="264" y="212" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">550 nm (可視)</text>
            <text x="356" y="212" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">850 nm</text>
            <text x="203" y="240" text-anchor="middle" font-size="8.8" font-weight="800" fill="#5b21b6">バンドギャップ 3.26 eV → 380nm以上の光に一切反応しない可視光盲!</text>
          </g>

          <!-- Right: Closed-Loop Fluence Control -->
          <g transform="translate(442, 80)">
            ${t(0,0,122,78,"可視光除去比","&gt; 10⁴ : 1","LED照明誤検知ゼロ","#6d28d9")}
            ${t(130,0,122,78,"耐UV劣化","10年超","TO-46石英窓ハーメチック","#0284c7")}
            ${i(0,88,252,166,"定線量（Constant-Fluence）自動補償","#4c1d95","#f5f3ff")}
            <text x="12" y="130" font-size="9.0" font-weight="800" fill="#3b0764">① SiC PDが実照射強度(mW/cm²)を計測</text>
            <text x="12" y="156" font-size="9.0" font-weight="800" fill="#3b0764">② UV-C LEDの経年低下を検知</text>
            <text x="12" y="182" font-size="9.0" font-weight="800" fill="#15803d">③ 定電流ブーストで殺菌力を自動維持</text>
            <text x="12" y="208" font-size="9.0" font-weight="800" fill="#e11d48">④ 寿命限界時はMatterアプリへ通知!</text>
            <text x="12" y="236" font-size="8.2" font-weight="700" fill="#5b21b6">J. Mater. Chem. C (Jul 2026) 準拠</text>
          </g>
        `,cards:[{label:"核心半導体",line1:"4H-SiC ワイドバンドギャップ受光",line2:"Eg 3.26eV / TO-46石英気密缶"},{label:"物理的メリット",line1:"可視光除去比 10,000倍超の太陽盲",line2:"定線量クローズドループ自動補正"},{label:"カメラを守る意味",line1:"「効いてないUV殺菌」を完全防止",line2:"10年間確実にカビ胞子殺菌を保証"}]});case"db_honeycomb_flow_grid":return e({badge:"DB76",stepTag:"L/D=3.75 / 乱流−80%",title:"アルミ製ハニカム層流整流グリッドの風洞整流メカニズム",analogy:"扇風機の渦巻き風を「細かい六角ストローの束」に通して、棚の隅々まで届く穏やかな直進風に整える",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Turbulent Swirl -> Honeycomb -> Laminar Straight Jet -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="440" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="220" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">流体整流シミュレーション：旋回乱流 → ハニカム通過 → 均一層流</text>
            <!-- Left: Swirl/Turbulence from Fan -->
            <rect x="16" y="42" width="126" height="164" rx="6" fill="#ffe4e6" stroke="#fda4af"/>
            <text x="79" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9f1239">ファン直後（旋回渦）</text>
            <path d="M 30 96 C 54 70 90 124 122 92" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db76-arrRed)"/>
            <path d="M 34 148 C 66 184 94 118 124 156" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db76-arrRed)"/>
            <circle cx="76" cy="126" r="14" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 2"/>
            <!-- Center: Aluminum Hexagonal Honeycomb Grid (L=12mm, D=3.2mm) -->
            <rect x="154" y="42" width="68" height="164" rx="4" fill="url(#db76-steel)" stroke="#0f172a" stroke-width="1.8"/>
            <g stroke="#334155" stroke-width="1.4">
              <line x1="154" y1="64" x2="222" y2="64"/>
              <line x1="154" y1="86" x2="222" y2="86"/>
              <line x1="154" y1="108" x2="222" y2="108"/>
              <line x1="154" y1="130" x2="222" y2="130"/>
              <line x1="154" y1="152" x2="222" y2="152"/>
              <line x1="154" y1="174" x2="222" y2="174"/>
            </g>
            <rect x="160" y="106" width="56" height="34" rx="4" fill="#0f172a" fill-opacity="0.86"/>
            <text x="188" y="121" text-anchor="middle" font-size="8.0" font-weight="900" fill="#38bdf8">L = 12 mm</text>
            <text x="188" y="134" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ffffff">D = 3.2 mm</text>
            <!-- Right: Clean Straight Laminar Flow into Shelves -->
            <rect x="234" y="42" width="190" height="164" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
            <text x="329" y="60" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">整流後（真っ直ぐ均一層流）</text>
            <line x1="244" y1="84" x2="408" y2="84" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db76-arrBlue)"/>
            <line x1="244" y1="112" x2="408" y2="112" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db76-arrBlue)"/>
            <line x1="244" y1="140" x2="408" y2="140" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db76-arrBlue)"/>
            <line x1="244" y1="168" x2="408" y2="168" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db76-arrBlue)"/>
            <text x="329" y="194" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">棚の四隅までデッドゾーンゼロ!</text>
            <text x="220" y="236" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">風洞設計基準 L/D = 3.75 ・ 開孔率 92% で圧損ほぼゼロのまま渦を消去</text>
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(476, 80)">
            ${t(0,0,218,78,"横方向乱流渦の減衰","−80%","ショートサーキット気流を防止","#0284c7")}
            ${t(0,88,104,74,"開孔率","92%","静音圧損レス","#16a34a")}
            ${t(114,88,104,74,"湿度偏差","±1.0%","庫内全段均一","#0891b2")}
            ${i(0,172,218,82,"副次効果：異物ガード ＋ EMI遮蔽","#334155","#f8fafc")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#0f172a">レンズキャップ等のダクト落下防止</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#475569">アルミ格子が導波管EMI遮蔽も兼用</text>
          </g>
        `,cards:[{label:"核心構造",line1:"A3003 極薄アルミ六角ハニカム",line2:"3.2mmセル×厚12mm (L/D 3.75)"},{label:"物理的メリット",line1:"開孔率 92% で横方向乱流 −80%",line2:"吹き出し短絡を防ぎ隅々まで送風"},{label:"カメラを守る意味",line1:"庫内全段の湿度ムラを ±1% 以内へ",line2:"小部品のダクト落下事故も防止"}]});case"db_n2_auto_solenoid_valve":return e({badge:"DB77",stepTag:"自動N₂パージ −80%節約",title:"自動比例制御 N₂窒素パージ電磁弁 ＆ 3 kPa過圧安全リリーフ弁",analogy:"扉を閉めた直後だけ窒素ガスをシュッと自動で送り、酸化と湿気を80%省ガスで追い出す賢い弁",accent:"#0369a1",accentSoft:"#e0f2fe",body:`
          <!-- Left: Automated N2 Pneumatic Control Loop -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="434" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="217" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">SHT45湿度連動 オンデマンド N₂ パージ＆過圧保護回路</text>
            <!-- N2 Cylinder Input -->
            <rect x="18" y="72" width="76" height="72" rx="8" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/>
            <text x="56" y="102" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">外部 N₂</text>
            <text x="56" y="118" text-anchor="middle" font-size="8.2" font-weight="700" fill="#bae6fd">窒素ガス源</text>
            <line x1="94" y1="108" x2="132" y2="108" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db77-arrBlue)"/>
            <!-- Proportional Solenoid Valve -->
            <rect x="136" y="64" width="114" height="88" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.0"/>
            <text x="193" y="86" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">比例N₂電磁弁</text>
            <text x="193" y="104" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0284c7">DC 24V 省電力</text>
            <text x="193" y="122" text-anchor="middle" font-size="8.2" font-weight="700" fill="#15803d">目標RH到達で</text>
            <text x="193" y="136" text-anchor="middle" font-size="8.2" font-weight="900" fill="#16a34a">自動完全遮断!</text>
            <line x1="250" y1="108" x2="294" y2="108" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db77-arrBlue)"/>
            <!-- Cabinet Positive Pressure Chamber -->
            <rect x="298" y="54" width="118" height="106" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
            <text x="357" y="82" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">庫内 微陽圧室</text>
            <text x="357" y="102" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0284c7">+30〜80 Pa</text>
            <text x="357" y="122" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0369a1">O₂・湿気を押し出す</text>
            <text x="357" y="142" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f766e">SHT45 帰還監視</text>
            <!-- Parallel 3 kPa Safety Relief Valve -->
            <line x1="274" y1="108" x2="274" y2="178" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db77-arrRed)"/>
            <rect x="176" y="182" width="234" height="44" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <text x="293" y="201" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9f1239">並列 3.0 kPa 過圧安全リリーフ弁</text>
            <text x="293" y="217" text-anchor="middle" font-size="8.2" font-weight="700" fill="#be123c">減圧弁故障時も即排気 → 強化ガラス破損を絶対防止</text>
            <text x="217" y="245" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">Totech AN2-03 / Bossmen 産業用自動N₂制御規格に準拠</text>
          </g>

          <!-- Right: Gas Savings & Specs -->
          <g transform="translate(470, 80)">
            ${t(0,0,224,78,"N₂ 窒素ガス消費削減","−80%","常時流しっぱなし方式比（自動遮断）","#0369a1")}
            ${t(0,88,108,74,"過圧リリーフ","3.0 kPa","ガラス破損防止","#e11d48")}
            ${t(116,88,108,74,"接ガス材質","SUS316L","超クリーン防錆","#059669")}
            ${i(0,172,224,82,"ヴィンテージ光学・フィルムの酸化防止","#0c4a6e","#f0f9ff")}
            <text x="12" y="216" font-size="8.8" font-weight="800" fill="#0c4a6e">普段は電気除湿・必要時だけN₂接続OK</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#0369a1">銀塩フィルムやバルサムレンズも不活性保護</text>
          </g>
        `,cards:[{label:"核心バルブ",line1:"DC 24V 比例N₂パージ電磁弁",line2:"並列 3.0 kPa 過圧安全リリーフ弁"},{label:"物理的メリット",line1:"湿度連動オンデマンドでN₂ −80%節約",line2:"+30–80 Pa 微陽圧でO₂・湿気を排斥"},{label:"カメラを守る意味",line1:"銀塩フィルム・希少レンズの酸化防止",line2:"ボンベ異常高圧でもガラス扉を保護"}]});case"db_stepper_butterfly_damper":return e({badge:"DB78",stepTag:"0.9°比例 / &lt;18 dBA",title:"ステッピングモーター駆動 上下ゾーン独立バタフライ比例風量ダンパー",analogy:"上段40%・下段35%の2つの湿度を1台のエンジンで作り分ける、エアコン風向フラップの超精密版",accent:"#0d9488",accentSoft:"#ccfbf1",body:`
          <!-- Left: Dual-Zone Plenum Split Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">デュアルゾーン分岐プレナム：バタフライ弁 0°–90° 比例配分</text>
            <!-- Dry Air Feed From Hybrid Core (Left) -->
            <rect x="20" y="96" width="110" height="58" rx="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/>
            <text x="75" y="121" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">ハイブリッド</text>
            <text x="75" y="137" text-anchor="middle" font-size="8.4" font-weight="800" fill="#bae6fd">乾燥空気供給</text>
            <!-- Y-Split Duct -->
            <path d="M 130 108 L 220 74 L 274 74" fill="none" stroke="#0d9488" stroke-width="26" stroke-linecap="round"/>
            <path d="M 130 142 L 220 176 L 274 176" fill="none" stroke="#0284c7" stroke-width="26" stroke-linecap="round"/>
            <!-- Butterfly Disk Upper (Partially Open 65°) -->
            <circle cx="206" cy="80" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="194" y1="86" x2="218" y2="74" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>
            <!-- Butterfly Disk Lower (Open 35°) -->
            <circle cx="206" cy="170" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="196" y1="160" x2="216" y2="180" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/>
            <!-- Upper Zone Box -->
            <rect x="278" y="42" width="130" height="72" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
            <text x="343" y="66" text-anchor="middle" font-size="9.4" font-weight="900" fill="#134e4a">上段カメラゾーン</text>
            <text x="343" y="86" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f766e">40% RH 維持</text>
            <text x="343" y="102" text-anchor="middle" font-size="8.0" font-weight="700" fill="#115e59">ゴム・革を過乾燥させない</text>
            <!-- Lower Zone Box -->
            <rect x="278" y="138" width="130" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="343" y="162" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">下段レンズ・電子域</text>
            <text x="343" y="182" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">35% RH 維持</text>
            <text x="343" y="198" text-anchor="middle" font-size="8.0" font-weight="700" fill="#0284c7">フィルム・基板に超ドライ</text>
            <text x="212" y="238" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">上段開扉直後は自動で上段へ風量85%集中 → 高速リカバリー!</text>
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,112,78,"角度分解能","0.9°","0°–90° 比例制御","#0d9488")}
            ${t(122,0,112,78,"動作静音性","&lt; 18 dBA","マイクロステップ","#0284c7")}
            ${i(0,88,234,166,"ON/OFFソレノイド式との決定的な差","#0f766e","#f0fdfa")}
            <text x="12" y="130" font-size="9.2" font-weight="900" fill="#14532d">✅ マイクロステップ比例バタフライ弁</text>
            <text x="18" y="148" font-size="8.4" font-weight="700" fill="#15803d">「バタン！」衝撃音ゼロ・無音回転</text>
            <text x="18" y="164" font-size="8.4" font-weight="700" fill="#15803d">外周シリコーンリムで0°時クロストーク遮断</text>
            <text x="18" y="180" font-size="8.4" font-weight="700" fill="#15803d">湿度ハンチング（波打ち）±1.5%以内</text>
            <text x="12" y="210" font-size="9.0" font-weight="800" fill="#9f1239">❌ 従来の電磁開閉シャッター</text>
            <text x="18" y="228" font-size="8.4" font-weight="600" fill="#be123c">開閉のたびに金属音＆急激な湿度波打ち</text>
          </g>
        `,cards:[{label:"核心機構",line1:"静音ステッピング駆動バタフライ弁",line2:"0°–90°（分解能 0.9°）＋密着リム"},{label:"物理的メリット",line1:"動作音 18 dBA 未満・衝撃音ゼロ",line2:"上下2室の乾燥風量を連続PID配分"},{label:"カメラを守る意味",line1:"革・ゴム(40%)と精密レンズ(35%)を両立",line2:"開扉した段だけ即座に集中リカバリー"}]});case"db_iec_c14_emi_inlet":return e({badge:"DB79",stepTag:"V-Lock / IEC 60939",title:"V-Lock付 IEC C14インレット ＆ 二段π型EMIノイズフィルター",analogy:"掃除機が当たっても絶対に抜けない電源口と、雷サージ＆電気ノイズを濾過する医療級二段浄水器",accent:"#ca8a04",accentSoft:"#fef9c3",body:`
          <!-- Left: Dual-Stage Pi EMI Filter Schematic -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="440" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="220" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">二段π型 双方向EMIノイズフィルター内部等価回路（IEC 60939-3）</text>
            <!-- AC Line L & N rails -->
            <line x1="24" y1="74" x2="416" y2="74" stroke="#dc2626" stroke-width="2.4"/>
            <line x1="24" y1="166" x2="416" y2="166" stroke="#0284c7" stroke-width="2.4"/>
            <line x1="24" y1="208" x2="416" y2="208" stroke="#16a34a" stroke-width="2.0" stroke-dasharray="6 3"/>
            <text x="30" y="64" font-size="8.6" font-weight="900" fill="#dc2626">AC Live (L)</text>
            <text x="30" y="158" font-size="8.6" font-weight="900" fill="#0284c7">AC Neutral (N)</text>
            <text x="30" y="200" font-size="8.6" font-weight="900" fill="#15803d">PE アース接地</text>
            <!-- Dual Fuse Block -->
            <rect x="64" y="64" width="38" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="83" y="77.5" text-anchor="middle" font-size="7.8" font-weight="900" fill="#92400e">FUSE</text>
            <!-- Stage 1 Cx & Common-Mode Choke L1 -->
            <rect x="122" y="102" width="18" height="36" rx="2" fill="#fde047" stroke="#ca8a04"/>
            <line x1="131" y1="74" x2="131" y2="102" stroke="#334155" stroke-width="1.6"/>
            <line x1="131" y1="138" x2="131" y2="166" stroke="#334155" stroke-width="1.6"/>
            <text x="131" y="124" text-anchor="middle" font-size="7.6" font-weight="900" fill="#713f12">Cx1</text>
            <rect x="164" y="60" width="54" height="28" rx="6" fill="#0f172a"/>
            <rect x="164" y="152" width="54" height="28" rx="6" fill="#0f172a"/>
            <text x="191" y="78" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fde047">第1チョーク</text>
            <text x="191" y="170" text-anchor="middle" font-size="8.2" font-weight="800" fill="#38bdf8">コモンモード</text>
            <!-- Stage 2 Common-Mode Choke L2 + Cy Capacitors to PE -->
            <rect x="262" y="60" width="54" height="28" rx="6" fill="#0f172a"/>
            <rect x="262" y="152" width="54" height="28" rx="6" fill="#0f172a"/>
            <text x="289" y="78" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fde047">第2チョーク</text>
            <text x="289" y="170" text-anchor="middle" font-size="8.2" font-weight="800" fill="#38bdf8">1MHz&gt;40dB</text>
            <!-- Cy Caps to Earth -->
            <rect x="348" y="96" width="22" height="22" rx="3" fill="#bae6fd" stroke="#0284c7"/>
            <text x="359" y="110.5" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0c4a6e">Cy</text>
            <line x1="359" y1="74" x2="359" y2="96" stroke="#334155" stroke-width="1.6"/>
            <line x1="359" y1="118" x2="359" y2="208" stroke="#16a34a" stroke-width="1.6"/>
            <text x="392" y="122" text-anchor="middle" font-size="8.6" font-weight="900" fill="#15803d">GaN電源へ</text>
            <text x="220" y="238" text-anchor="middle" font-size="9.0" font-weight="800" fill="#854d0e">スタジオ録音マイクへのノイズ逆流＆家電サージ侵入を双方向ブロック</text>
          </g>

          <!-- Right: V-Lock & Leakage Specs -->
          <g transform="translate(476, 80)">
            ${t(0,0,218,78,"V-Lock コード抜去耐力","&gt; 100 N","掃除機衝突でのうっかり抜けゼロ","#ca8a04")}
            ${t(0,88,104,74,"EMI減衰量","&gt; 40 dB","@ 1 MHz 二段π型","#0284c7")}
            ${t(114,88,104,74,"低漏洩電流","&lt;0.75 mA","医療・録音室安全","#16a34a")}
            ${i(0,172,218,82,"サイレント電源抜け悲劇を根絶","#854d0e","#fefce8")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#713f12">黄色のV-Lockラッチがカチッと機械固定</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#854d0e">ツメ解除を押さない限り絶対に抜けない!</text>
          </g>
        `,cards:[{label:"核心パーツ",line1:"V-Lock付 IEC C14＋二段π型EMI",line2:"FN9255E級・デュアルヒューズ"},{label:"物理的メリット",line1:"引抜耐力 &gt;100N・1MHz &gt;40dB減衰",line2:"漏洩電流 &lt;0.75 mA の低ハム設計"},{label:"カメラを守る意味",line1:"掃除中の電源抜け→放置カビを防止",line2:"録音スタジオ併設でも電源ノイズゼロ"}]});default:return null}}function D(f){switch(f){case"db_tvs_esd_galvanic_iso":return e({badge:"DB80",stepTag:"±30kV TVS / 2.5kV絶縁",title:"±30 kV TVS静電気保護 ＆ 2.5 kVrms I²Cガルバニック絶縁",analogy:"冬のドアノブ静電気を10億分の1秒で地面へ逃がす避雷針チップと、電気ノイズを切る絶縁の橋",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual-Stage ESD + Galvanic Isolation Schematic -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="440" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="220" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">人体静電気 ±30 kV 侵入に対する 二段ディフェンス保護経路</text>
            <!-- User Touch Port (Left) -->
            <rect x="18" y="64" width="90" height="72" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <text x="63" y="88" text-anchor="middle" font-size="9.0" font-weight="900" fill="#9f1239">指紋 / E-Ink</text>
            <text x="63" y="106" text-anchor="middle" font-size="10.2" font-weight="900" fill="#e11d48">⚡ ±30 kV</text>
            <text x="63" y="122" text-anchor="middle" font-size="8.0" font-weight="700" fill="#be123c">乾燥冬の静電気</text>
            <!-- Signal Bus -->
            <line x1="108" y1="100" x2="328" y2="100" stroke="#0284c7" stroke-width="3.0"/>
            <!-- Stage 1: Ultra-Fast TVS Clamp Diode Array -->
            <rect x="136" y="74" width="76" height="52" rx="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.6"/>
            <text x="174" y="96" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">TVS避雷針</text>
            <text x="174" y="114" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fde047">&lt; 1 ns 応答</text>
            <!-- Surge Drain to Earth -->
            <line x1="174" y1="126" x2="174" y2="188" stroke="#16a34a" stroke-width="3.0" marker-end="url(#db80-arrGreen)"/>
            <rect x="116" y="192" width="116" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="174" y="209" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">ESDアースへ瞬時逃がし</text>
            <!-- Stage 2: 2.5 kVrms Capacitive Digital Isolator -->
            <rect x="234" y="66" width="78" height="68" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.0" stroke-dasharray="4 2"/>
            <text x="273" y="92" text-anchor="middle" font-size="8.8" font-weight="900" fill="#5b21b6">SiO₂ 絶縁障壁</text>
            <text x="273" y="110" text-anchor="middle" font-size="9.2" font-weight="900" fill="#7c3aed">2.5 kVrms</text>
            <text x="273" y="124" text-anchor="middle" font-size="7.8" font-weight="700" fill="#6d28d9">I²C双方向絶縁</text>
            <!-- Protected MCU Core (Right) -->
            <rect x="332" y="64" width="92" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="378" y="92" text-anchor="middle" font-size="9.2" font-weight="900" fill="#14532d">頭脳 MCU</text>
            <text x="378" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">クランプ &lt;9V</text>
            <text x="378" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#15803d">無傷・フリーズ0</text>
            <text x="220" y="242" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">超低寄生容量 &lt; 0.5 pF により USB-C・I²C デジタル信号波形も劣化ゼロ</text>
          </g>

          <!-- Right: KPIs -->
          <g transform="translate(476, 80)">
            ${t(0,0,218,78,"IEC 61000-4-2 耐量","±30 kV","Level 4 (15kV) の2倍安全余裕","#0284c7")}
            ${t(0,88,104,74,"クランプ速度","&lt; 1 ns","10億分の1秒","#16a34a")}
            ${t(114,88,104,74,"絶縁耐圧","2.5 kVrms","ループノイズ遮断","#7c3aed")}
            ${i(0,172,218,82,"なぜ防湿庫は静電気対策が命？","#0c4a6e","#f0f9ff")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#0c4a6e">乾燥環境では人体が容易に20kV帯電</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#0369a1">産業PLC級の保護で10年連続稼働保証</text>
          </g>
        `,cards:[{label:"核心デバイス",line1:"±30 kV TVSアレイ（&lt;0.5 pF）",line2:"2.5 kVrms I²Cガルバニック絶縁IC"},{label:"物理的メリット",line1:"1 ns未満で静電気を9V以下へクランプ",line2:"パワー系〜センサー間の地絡ループ遮断"},{label:"カメラを守る意味",line1:"冬の静電気による指紋錠・基板破損ゼロ",line2:"センサー誤読と制御フリーズを根絶"}]});case"db_ideal_diode_oring_bms":return e({badge:"DB81",stepTag:"無瞬断 &lt;10μs",title:"N-MOSFET理想ダイオードORing回路（無瞬断UPS切替＆損失−96%）",analogy:"停電から100分の1ミリ秒で内蔵電池へバトンタッチし、時計もWi-Fiも除湿も一瞬たりとも止めない切替係",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: Active Ideal-Diode ORing Architecture -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">TI LM74500級 デュアルN-MOSFET 理想ダイオードORing合流回路</text>
            <!-- Top Input: Main GaN PSU -->
            <rect x="20" y="46" width="96" height="54" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="68" y="69" text-anchor="middle" font-size="9.0" font-weight="900" fill="#78350f">主電源 GaN</text>
            <text x="68" y="86" text-anchor="middle" font-size="8.4" font-weight="800" fill="#b45309">DC 12.0 V</text>
            <!-- Bottom Input: LiFePO4 UPS -->
            <rect x="20" y="138" width="96" height="54" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="68" y="161" text-anchor="middle" font-size="9.0" font-weight="900" fill="#14532d">内蔵 LiFePO₄</text>
            <text x="68" y="178" text-anchor="middle" font-size="8.4" font-weight="800" fill="#15803d">UPS 12.8 V</text>
            <!-- Ideal Diode MOSFET Switches -->
            <line x1="116" y1="73" x2="152" y2="73" stroke="#d97706" stroke-width="2.6"/>
            <rect x="152" y="50" width="110" height="46" rx="6" fill="#0f172a" stroke="#059669" stroke-width="1.6"/>
            <text x="207" y="70" text-anchor="middle" font-size="8.8" font-weight="900" fill="#34d399">N-MOSFET #1</text>
            <text x="207" y="86" text-anchor="middle" font-size="8.0" font-weight="700" fill="#ffffff">R_DS(on) &lt; 8 mΩ</text>

            <line x1="116" y1="165" x2="152" y2="165" stroke="#16a34a" stroke-width="2.6"/>
            <rect x="152" y="142" width="110" height="46" rx="6" fill="#0f172a" stroke="#059669" stroke-width="1.6"/>
            <text x="207" y="162" text-anchor="middle" font-size="8.8" font-weight="900" fill="#34d399">N-MOSFET #2</text>
            <text x="207" y="178" text-anchor="middle" font-size="8.0" font-weight="700" fill="#ffffff">逆流遮断 &lt;10 μs</text>
            <!-- ORing Junction to System Load -->
            <polyline points="262,73 296,73 296,119 322,119" fill="none" stroke="#059669" stroke-width="2.8"/>
            <polyline points="262,165 296,165 296,119" fill="none" stroke="#059669" stroke-width="2.8"/>
            <rect x="322" y="84" width="88" height="70" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="366" y="110" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">無瞬断バス</text>
            <text x="366" y="128" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">PEM / MCU</text>
            <text x="366" y="142" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">指紋錠 / IoT</text>
            <text x="212" y="218" text-anchor="middle" font-size="9.2" font-weight="900" fill="#065f46">停電検出 → 10 μs（10万分の1秒）でUPSへ自動切替・再起動ゼロ!</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">データセンター冗長電源（TI SLVAE57B）同等のBMSバランス保護統合</text>
          </g>

          <!-- Right: Power Loss Comparison -->
          <g transform="translate(460, 80)">
            ${t(0,0,112,78,"無瞬断切替","&lt; 10 μs","ブラウンアウト0","#059669")}
            ${t(122,0,112,78,"発熱ロス削減","−96%","0.04W vs 1.2W","#0284c7")}
            ${i(0,88,234,166,"ショットキーダイオード vs 理想ダイオード","#065f46","#ecfdf5")}
            <text x="12" y="130" font-size="9.0" font-weight="900" fill="#14532d">✅ N-MOSFET 理想ダイオード</text>
            <rect x="12" y="138" width="16" height="15" rx="3" fill="#16a34a"/>
            <text x="36" y="149" font-size="8.6" font-weight="800" fill="#15803d">電圧降下 16 mV（損失 0.04 W）</text>
            <text x="12" y="176" font-size="9.0" font-weight="800" fill="#9f1239">❌ 従来ショットキーダイオード</text>
            <rect x="12" y="184" width="206" height="15" rx="3" fill="#e11d48"/>
            <text x="115" y="195" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">電圧降下 500 mV（常時無駄発熱 1.2 W!）</text>
            <text x="12" y="226" font-size="8.4" font-weight="700" fill="#065f46">LiFePO₄ セルバランス充電で10年スタンバイ</text>
            <text x="12" y="242" font-size="8.4" font-weight="700" fill="#065f46">停電中もPEM除湿と記録ロガーを継続稼働</text>
          </g>
        `,cards:[{label:"核心回路",line1:"N-MOSFET 理想ダイオードORing",line2:"R_DS &lt; 8 mΩ ＋ LiFePO₄ BMS"},{label:"物理的メリット",line1:"10 μs未満の完全無瞬断UPS切替",line2:"従来ダイオード比で導通発熱 −96%"},{label:"カメラを守る意味",line1:"停電の瞬間もログ欠損・再起動ゼロ",line2:"災害時も指紋認証＆PEM除湿を継続"}]});case"db_external_rf_radome_ant":return e({badge:"DB82",stepTag:"2.4GHz / +3.2dBi外部化",title:"外付け2.4 GHzセラミックRFレドームアンテナ ＆ ファラデー遮蔽バイパス",analogy:"頑丈な鉄の箱は「電波の牢屋」になるため、屋根の上へ小さなレーダードームを出してスマホ通信バリ3に",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Faraday Cage vs External Radome Bypass -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">鋼板キャビネットのファラデーケージ遮蔽を突破する外部同軸RF構造</text>
            <!-- Top External RF Radome Dome on Roof -->
            <path d="M 164 88 A 48 38 0 0 1 260 88 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
            <rect x="198" y="64" width="28" height="24" rx="3" fill="#0284c7"/>
            <text x="212" y="80" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">2.4G</text>
            <!-- Strong External Radio Waves -->
            <path d="M 152 62 A 64 50 0 0 1 272 62" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>
            <path d="M 134 52 A 84 62 0 0 1 290 52" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5 3"/>
            <text x="344" y="62" text-anchor="middle" font-size="9.4" font-weight="900" fill="#15803d">全方向 +3.2 dBi</text>
            <text x="344" y="77" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">Matter / Wi-Fi 安定!</text>
            <!-- Steel Roof Ground Plane -->
            <rect x="44" y="88" width="336" height="14" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
            <text x="108" y="99" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fde047">鉄天板＝理想グランドプレーン</text>
            <!-- Hermetic Coaxial Feedthrough + O-Ring -->
            <rect x="204" y="86" width="16" height="22" rx="2" fill="#d97706" stroke="#78350f"/>
            <!-- Inside Faraday Steel Box -->
            <rect x="54" y="102" width="316" height="114" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>
            <!-- 50 Ohm Coax down to Matter IoT SoC -->
            <path d="M 212 108 L 212 154 L 274 154" fill="none" stroke="#0284c7" stroke-width="3.0"/>
            <rect x="274" y="134" width="84" height="44" rx="6" fill="#1e293b"/>
            <text x="316" y="154" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8">Matter SoC</text>
            <text x="316" y="168" text-anchor="middle" font-size="7.8" font-weight="700" fill="#ffffff">(DB13)</text>
            <!-- Bad Internal Antenna Blocked inside steel box -->
            <rect x="74" y="134" width="98" height="48" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-dasharray="4 2"/>
            <text x="123" y="154" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9f1239">内蔵アンテナ(✕)</text>
            <text x="123" y="170" text-anchor="middle" font-size="8.2" font-weight="800" fill="#e11d48">−40〜100 dB 遮断!</text>
            ${o(212,98,294,232,1,"気密50Ω同軸フィードスルー","FKM Oリングで防湿完璧","#d97706","end")}
          </g>

          <!-- Right: RF Link Budget KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"鋼板ファラデー遮蔽損失","40–100 dB","鉄箱内は電波が 1/10,000 以下へ減衰","#e11d48")}
            ${t(0,88,112,74,"外部アンテナ利得","+3.2 dBi","VSWR &lt; 1.5 整合","#16a34a")}
            ${t(122,88,112,74,"対応プロトコル","2.4 GHz","Thread/Wi-Fi/BLE","#0284c7")}
            ${i(0,172,234,82,"RF透過ポリカーボネート・レドーム","#0c4a6e","#f0f9ff")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#0c4a6e">再送電力ロス削減＆通信切断ゼロ</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#0369a1">緊急H₂ガス警報も確実にスマホへ届く!</text>
          </g>
        `,cards:[{label:"核心構造",line1:"天面外部セラミックRFレドーム",line2:"50Ω気密同軸フィードスルー＋Oリング"},{label:"物理的メリット",line1:"鉄箱の40–100 dB電波遮蔽をバイパス",line2:"金属天板を反射板に +3.2 dBi 利得"},{label:"カメラを守る意味",line1:"遠隔湿度監視＆異常アラートが途切れない",line2:"無線再送による発熱・消費電力も削減"}]});case"db_tcxo_rtc_fram_logger":return e({badge:"DB83",stepTag:"±2ppm / FRAM 10¹⁴回",title:"±2 ppm温度補償水晶(TCXO) RTC ＆ 100兆回書換FRAM 監査データロガー",analogy:"飛行機のフライトレコーダー！10年分の温湿度と開扉履歴を1分も狂わず1ビットも消さず記録",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          <!-- Left: Endurance & Accuracy Comparison -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">メモリ書換耐久比較（対数スケール）：FRAM は EEPROM の 1億倍!</text>
            <!-- FRAM Bar -->
            <text x="22" y="56" font-size="9.4" font-weight="900" fill="#312e81">✅ 強誘電体 FRAM（本機 DB83）：10¹⁴ 回（100兆回）</text>
            <rect x="22" y="64" width="380" height="24" rx="5" fill="#4f46e5"/>
            <text x="212" y="80" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">毎秒書き込んでも 300万年以上無劣化・停電破損ゼロ!</text>
            <!-- EEPROM Bar -->
            <text x="22" y="116" font-size="9.2" font-weight="800" fill="#b45309">△ 従来 EEPROM：10⁶ 回（100万回）</text>
            <rect x="22" y="124" width="110" height="20" rx="4" fill="#f59e0b"/>
            <text x="140" y="138" font-size="8.4" font-weight="700" fill="#92400e">毎分ログで数年以内に寿命＆書込時停電破損</text>
            <!-- NAND Flash Bar -->
            <text x="22" y="168" font-size="9.2" font-weight="800" fill="#9f1239">❌ 安価 NAND Flash：10⁴ 回（1万回）</text>
            <rect x="22" y="176" width="38" height="20" rx="4" fill="#e11d48"/>
            <text x="68" y="190" font-size="8.4" font-weight="700" fill="#be123c">ページ消去の摩耗で長期アーカイブ記録に不適</text>
            <!-- TCXO Accuracy Footnote -->
            <rect x="22" y="210" width="380" height="32" rx="6" fill="#eef2ff" stroke="#6366f1"/>
            <text x="212" y="230" text-anchor="middle" font-size="9.0" font-weight="900" fill="#3730a3">DS32C35級 TCXO内蔵RTC：0–40°Cで精度 ±2 ppm（年間誤差 ≤ 63秒）</text>
          </g>

          <!-- Right: Audit Trail Output -->
          <g transform="translate(460, 80)">
            ${t(0,0,112,78,"時計精度","±2 ppm","年誤差 ≤ 1分","#4f46e5")}
            ${t(122,0,112,78,"停電データ保持","10年以上","PZT強誘電分極","#059669")}
            ${i(0,88,234,166,"ISO 18920 博物館・保険監査証跡","#312e81","#ffffff")}
            <text x="14" y="130" font-size="9.0" font-weight="800" fill="#0f172a">● 1分間隔で欠損ゼロ自動記録</text>
            <text x="22" y="146" font-size="8.4" font-weight="600" fill="#475569">上下段 温湿度・露点・VOC・開閉</text>
            <text x="14" y="172" font-size="9.0" font-weight="800" fill="#0f172a">● 改ざん検知ハッシュ付き出力</text>
            <text x="22" y="188" font-size="8.4" font-weight="600" fill="#475569">スマホからCSV / PDF証明書発行</text>
            ${r(14,212,206,"5年超の長期保管証明を本体内蔵!",!0)}
          </g>
        `,cards:[{label:"核心IC",line1:"±2 ppm 温度補償水晶（TCXO）RTC",line2:"強誘電体不揮発メモリ FRAM"},{label:"物理的メリット",line1:"書換耐久 10¹⁴回（EEPROMの1億倍）",line2:"ナノ秒書込で停電ファイル破損ゼロ"},{label:"カメラを守る意味",line1:"博物館・保険基準の保管証明ログ",line2:"過去5年の開扉・湿度履歴を常時保存"}]});case"db_astm595_ptfe_harness":return e({badge:"DB84",stepTag:"NASA ASTM E595適合",title:"NASA ASTM E595準拠 低アウトガスPTFE/FEP被覆・庫内シールドハーネス",analogy:"安い電線から出る「レンズを曇らせる見えない可塑剤ガス」をゼロにした宇宙衛星グレードの配線束",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          <!-- Left: Cable Cross-Section & Outgassing Physics -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="388" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="194" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">宇宙光学衛星グレード PTFE/FEP シールドケーブル断面</text>
            <!-- Concentric Cable Cutaway -->
            <circle cx="152" cy="134" r="76" fill="#ffffff" stroke="#0f766e" stroke-width="5"/>
            <circle cx="152" cy="134" r="60" fill="url(#db84-hatch)" stroke="#475569" stroke-width="3"/>
            <circle cx="152" cy="134" r="44" fill="#f0fdfa" stroke="#0284c7" stroke-width="3"/>
            <circle cx="136" cy="126" r="11" fill="url(#db84-copper)" stroke="#9a3412"/>
            <circle cx="168" cy="126" r="11" fill="url(#db84-copper)" stroke="#9a3412"/>
            <circle cx="152" cy="152" r="11" fill="url(#db84-copper)" stroke="#9a3412"/>
            ${o(216,86,256,62,1,"FEPフッ素外被","可塑剤0%・CVCM&lt;0.01%","#0f766e")}
            ${o(204,134,256,124,2,"85%銅編組シールド","EMIノイズ完全遮蔽","#475569")}
            ${o(172,146,256,184,3,"銀メッキ銅芯＋PTFE","低抵抗＆金接点ロック","#d97706")}
            <text x="194" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#134e4a">結束バンドまでPTFE統一 → 密閉庫内の化学汚染源を一掃!</text>
          </g>

          <!-- Right: ASTM E595 Comparison -->
          <g transform="translate(424, 80)">
            ${t(0,0,130,78,"NASA基準 CVCM","&lt; 0.1%","実測 PTFE &lt; 0.01%","#0f766e")}
            ${t(140,0,130,78,"NASA基準 TML","&lt; 1.0%","実測 PTFE ≈ 0.02%","#0284c7")}
            ${i(0,88,270,166,"密閉箱内の「レンズ曇り」アウトガス比較","#0f766e","#ffffff")}
            <text x="12" y="130" font-size="9.2" font-weight="900" fill="#14532d">✅ PTFE / FEP 被覆（NASA ASTM E595）</text>
            <text x="18" y="148" font-size="8.4" font-weight="700" fill="#15803d">125°C真空24h試験でも凝縮揮発物 &lt;0.01%</text>
            <text x="18" y="164" font-size="8.4" font-weight="700" fill="#15803d">レンズAR膜・センサーへの曇り付着ゼロ!</text>
            <text x="12" y="194" font-size="9.2" font-weight="800" fill="#9f1239">❌ 安価な塩ビ（PVC）電線被覆</text>
            <text x="18" y="212" font-size="8.4" font-weight="600" fill="#be123c">フタル酸系可塑剤が長期揮発（CVCM &gt;1%）</text>
            <text x="18" y="228" font-size="8.4" font-weight="600" fill="#be123c">密閉空間でレンズ表面がうっすら白濁!</text>
          </g>
        `,cards:[{label:"核心規格",line1:"NASA ASTM E595 宇宙光学基準",line2:"PTFE/FEP被覆＋85%銅編組シールド"},{label:"物理的メリット",line1:"凝縮性揮発物 CVCM &lt; 0.01%",line2:"可塑剤ゼロ＆耐振動ロックコネクタ"},{label:"カメラを守る意味",line1:"電線由来のレンズ曇り(フォギング)根絶",line2:"センサー通信ノイズと断線も防止"}]});case"db_piezo_alarm_lightpipe":return e({badge:"DB85",stepTag:"全反射導光 / 82dB警報",title:"圧電セラミック異常警報ブザー ＆ PMMA気密導光ライトパイプ",analogy:"「扉が半開きだよ！」を離れた部屋からでも82dBの音と色つきランプで即座に教えてくれる見張り番",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: TIR Optical Light-Pipe Path -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="396" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="198" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PMMAライトパイプ全反射（TIR）導光 ＆ 気密一体モールド断面</text>
            <!-- Internal PCB + RGB LED -->
            <rect x="24" y="136" width="84" height="58" rx="6" fill="#065f46" stroke="#064e3b" stroke-width="1.5"/>
            <text x="66" y="162" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">制御基板</text>
            <text x="66" y="177" text-anchor="middle" font-size="8.0" font-weight="700" fill="#a7f3d0">RGB LED</text>
            <circle cx="106" cy="160" r="8" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
            <!-- Bent Acrylic Light Pipe Passing Through Airtight Front Header -->
            <path d="M 114 146 L 234 146 Q 262 146 262 118 L 262 92 L 336 92 L 336 122 L 292 122 Q 292 176 234 176 L 114 176 Z" fill="#bae6fd" fill-opacity="0.65" stroke="#0284c7" stroke-width="1.8"/>
            <!-- Total Internal Reflection Zigzag Ray -->
            <polyline points="114,160 168,148 214,174 268,144 277,104 332,107" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#db85-arrGreen)"/>
            <!-- Front Bezel Window Glow -->
            <rect x="336" y="88" width="16" height="38" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="1.4"/>
            <text x="364" y="102" font-size="8.8" font-weight="900" fill="#15803d">視認窓</text>
            <text x="364" y="116" font-size="8.0" font-weight="700" fill="#475569">気密一体</text>
            <!-- TIR Critical Angle Note -->
            <text x="198" y="64" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0369a1">PMMA屈折率 n=1.49 → 全反射臨界角 θ_c = 42.2°</text>
            <text x="198" y="218" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">基板を扉縁へ近づけず光だけ気密運搬 → 漏湿＆静電気ゼロ!</text>
            <text x="198" y="238" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">緑：正常 ／ 黄：再生回復中 ／ 赤点滅：扉開60秒超・異常警報</text>
          </g>

          <!-- Right: Piezo Alarm & Modes -->
          <g transform="translate(432, 80)">
            ${t(0,0,126,78,"警報音圧","82 dB","@ 1m / 4.0kHz共鳴","#d97706")}
            ${t(136,0,126,78,"鳴動消費電力","15 mW","ヘルムホルツ共鳴腔","#059669")}
            ${i(0,88,262,166,"3色ステータス ＆ 鳴動トリガー","#92400e","#fffbeb")}
            <circle cx="24" cy="130" r="7" fill="#16a34a"/>
            <text x="38" y="134" font-size="9.0" font-weight="800" fill="#14532d">ソフトグリーン：湿度35–45%正常</text>
            <circle cx="24" cy="160" r="7" fill="#f59e0b"/>
            <text x="38" y="164" font-size="9.0" font-weight="800" fill="#92400e">アンバー：MOF再生・急速除湿中</text>
            <circle cx="24" cy="190" r="7" fill="#dc2626"/>
            <text x="38" y="194" font-size="9.0" font-weight="900" fill="#991b1b">赤点滅＋82dB：扉開60秒 / 異常検知</text>
            <text x="16" y="226" font-size="8.4" font-weight="700" fill="#78350f">※夜間ミュート（アプリ設定・光警報のみ）対応</text>
          </g>
        `,cards:[{label:"核心部品",line1:"気密一体PMMA全反射ライトパイプ",line2:"4.0 kHz ヘルムホルツ共鳴圧電ブザー"},{label:"物理的メリット",line1:"臨界角42.2°全反射で低損失導光",line2:"わずか15 mWで82 dBの高視認警報"},{label:"カメラを守る意味",line1:"うっかり扉半開き放置を60秒で警告",line2:"離れた部屋からでも異常に即気づく"}]});case"db_locking_pu_casters":return e({badge:"DB86",stepTag:"耐荷重270kg / 双輪ロック",title:"耐荷重270 kg デュアルロック・ポリウレタン静音双輪キャスター機構",analogy:"機材満載100kgの防湿庫を床を傷めず軽く動かせ、設置後は回転も首振りも同時固定する足回り",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: Twin-Wheel Dual-Lock Cutaway -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="388" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="194" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">トータルロック双輪PUキャスター ＆ 防振脚(DB44)協調構造</text>
            <!-- Cabinet Base Plate -->
            <rect x="34" y="42" width="320" height="20" rx="3" fill="#334155"/>
            <text x="194" y="56" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">高剛性スチールベースプレート</text>
            <!-- Swivel Double Ball Race -->
            <rect x="116" y="62" width="76" height="22" rx="4" fill="url(#db86-steel)" stroke="#0f172a" stroke-width="1.4"/>
            <circle cx="132" cy="73" r="4" fill="#0284c7"/><circle cx="154" cy="73" r="4" fill="#0284c7"/><circle cx="176" cy="73" r="4" fill="#0284c7"/>
            <!-- Heavy Steel Fork -->
            <path d="M 122 84 L 186 84 L 178 156 L 130 156 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Twin Polyurethane Wheels -->
            <circle cx="154" cy="166" r="44" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
            <circle cx="154" cy="166" r="32" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
            <circle cx="154" cy="166" r="12" fill="#cbd5e1" stroke="#0f172a"/>
            <!-- Red Dual-Lock Foot Pedal -->
            <path d="M 186 112 L 246 126 L 242 142 L 180 128 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
            <text x="218" y="114" text-anchor="middle" font-size="8.6" font-weight="900" fill="#dc2626">トータルロックペダル</text>
            <!-- Floor Line -->
            <line x1="24" y1="210" x2="364" y2="210" stroke="#475569" stroke-width="2.5"/>
            ${o(154,73,256,78,1,"360°首振り同時固定","ダブル玉軸受＋歯止め","#0284c7")}
            ${o(188,182,256,178,2,"非マーキング PU双輪","Shore A 90・床傷ゼロ","#0f172a")}
            <text x="194" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#15803d">設置後はDB44アジャスター脚を降ろして完全耐震固定!</text>
          </g>

          <!-- Right: Differential Twin-Wheel & Load KPIs -->
          <g transform="translate(424, 80)">
            ${t(0,0,130,78,"4輪静耐荷重","270 kg","600 lb / 安全率2.5倍","#1e293b")}
            ${t(140,0,130,78,"ロック方式","全輪二重","車輪＋旋回同時固定","#dc2626")}
            ${i(0,88,270,166,"なぜ「双輪（ツインホイール）」？","#334155","#ffffff")}
            <text x="14" y="130" font-size="9.2" font-weight="900" fill="#14532d">✅ 左右2輪の差動回転</text>
            <text x="20" y="148" font-size="8.4" font-weight="700" fill="#15803d">その場旋回でも左右が逆回転し</text>
            <text x="20" y="164" font-size="8.4" font-weight="700" fill="#15803d">フローリングの擦り傷・黒ずみを防止!</text>
            <text x="14" y="194" font-size="9.2" font-weight="800" fill="#0284c7">✅ 掃除・模様替えが機材入りのままOK</text>
            <text x="20" y="212" font-size="8.4" font-weight="600" fill="#475569">カメラを全撤去せずスッと動かして</text>
            <text x="20" y="228" font-size="8.4" font-weight="600" fill="#475569">背面清掃や配線メンテが1人で完結</text>
          </g>
        `,cards:[{label:"核心足回り",line1:"双輪ポリウレタン（Shore A 90）",line2:"全4輪トータルロック（回転＋旋回）"},{label:"物理的メリット",line1:"4輪合計 270 kg の高安全率耐荷重",line2:"差動双輪でフローリング擦り傷ゼロ"},{label:"カメラを守る意味",line1:"機材満載でも1人で安全移動・掃除",line2:"DB44防振脚と併用し設置後は不動固定"}]});case"db_bullseye_spirit_level":return e({badge:"DB87",stepTag:"360°水平 / ±0.25°",title:"筐体天面埋め込み 360°ブルズアイ気泡水準器による無歪み設置",analogy:"家の床のわずかな傾きを見抜き、泡を真ん中の黒丸に入れるだけで扉の隙間ゼロ設置が3分で完了",accent:"#16a34a",accentSoft:"#dcfce7",body:`
          <!-- Left: Bullseye Spirit Level Dial -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="290" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="145" y="20" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">天面フラッシュ埋込 ブルズアイ水準器</text>
            <!-- Outer CNC Aluminum Bezel -->
            <circle cx="145" cy="130" r="82" fill="#334155" stroke="#0f172a" stroke-width="3"/>
            <!-- Fluorescent Green Fluid Dome -->
            <circle cx="145" cy="130" r="68" fill="#86efac" stroke="#15803d" stroke-width="2"/>
            <!-- Crosshairs & Concentric Target Rings -->
            <line x1="77" y1="130" x2="213" y2="130" stroke="#14532d" stroke-width="1.2" opacity="0.6"/>
            <line x1="145" y1="62" x2="145" y2="198" stroke="#14532d" stroke-width="1.2" opacity="0.6"/>
            <circle cx="145" cy="130" r="42" fill="none" stroke="#14532d" stroke-width="1.2" stroke-dasharray="3 2"/>
            <circle cx="145" cy="130" r="20" fill="none" stroke="#0f172a" stroke-width="2.2"/>
            <!-- Centered Air Bubble -->
            <circle cx="145" cy="130" r="14" fill="#ffffff" fill-opacity="0.88" stroke="#16a34a" stroke-width="1.8"/>
            <ellipse cx="141" cy="125" rx="4" ry="2.5" fill="#dcfce7"/>
            <text x="145" y="232" text-anchor="middle" font-size="9.4" font-weight="900" fill="#15803d">気泡が中央リング内 ＝ 傾き ≤ ±0.25°!</text>
          </g>

          <!-- Right: Why Leveling Matters for a Dry Box -->
          <g transform="translate(326, 80)">
            ${t(0,0,178,78,"水準器感度","30′ / 2 mm","X・Y直交2軸を同時視覚化","#16a34a")}
            ${t(190,0,178,78,"推奨設置精度","≤ ±0.25°","DB44 4本脚で3分精密調整","#0284c7")}
            ${i(0,88,368,166,"水平出しが防湿庫の「3大性能」を左右する理由","#14532d","#f0fdf4")}
            <text x="16" y="130" font-size="9.4" font-weight="900" fill="#14532d">1. 筐体のねじれ（ツイスト）をゼロに</text>
            <text x="24" y="146" font-size="8.6" font-weight="700" fill="#166534">床の凹凸による箱の歪み → 扉上部パッキン浮きを完全防止</text>
            <text x="16" y="174" font-size="9.4" font-weight="900" fill="#0369a1">2. 扉ヒンジ軸の完全鉛直化</text>
            <text x="24" y="190" font-size="8.6" font-weight="700" fill="#0c4a6e">重い強化ガラス扉が勝手に開く／閉まる偏荷重を解消</text>
            <text x="16" y="218" font-size="9.4" font-weight="900" fill="#b45309">3. 凝縮水ドレイン勾配の適正維持</text>
            <text x="24" y="234" font-size="8.6" font-weight="700" fill="#92400e">ペルチェ水受け〜ウィック(DB39)の設計流路が正しく機能</text>
          </g>
        `,cards:[{label:"核心計器",line1:"360°ブルズアイ円形気泡水準器",line2:"CNCアルミベゼル天面フラッシュ埋込"},{label:"物理的メリット",line1:"前後左右2軸を同時に ±0.25° 調整",line2:"−20〜+60°C対応 UV耐性蛍光液"},{label:"カメラを守る意味",line1:"床の傾きによるパッキン隙間を根絶",line2:"扉自重バランス＆ドレイン排水最適化"}]});case"db_rear_50mm_wall_bumpers":return e({badge:"DB88",stepTag:"背面 50mm 強制空間",title:"背面50 mm強制放熱クリアランス確保 衝撃吸収ウォールバンパー",analogy:"壁にベタ付けして放熱フィンが窒息するのを物理的に防ぐ、後ろ4隅の5 cm突っ張りクッション",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Side View Showing 50mm Convection Chimney & Cable Radius -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">側面断面：50 mm 強制煙突対流チャンネル ＆ 配線保護スペース</text>
            <!-- Cabinet Rear Body (Left) -->
            <rect x="24" y="42" width="166" height="176" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
            <text x="107" y="134" text-anchor="middle" font-size="10.0" font-weight="900" fill="#ffffff">防湿庫 背面</text>
            <!-- Rear Heatsink protruding slightly -->
            <rect x="190" y="76" width="24" height="82" rx="2" fill="#ea580c" stroke="#9a3412"/>
            <text x="202" y="120" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff" transform="rotate(-90 202 120)">放熱フィン</text>
            <!-- Top & Bottom 50mm Wall Bumpers -->
            <rect x="190" y="50" width="100" height="18" rx="4" fill="#64748b" stroke="#0f172a"/>
            <rect x="282" y="47" width="18" height="24" rx="5" fill="#cbd5e1" stroke="#475569"/>
            <rect x="190" y="188" width="100" height="18" rx="4" fill="#64748b" stroke="#0f172a"/>
            <rect x="282" y="185" width="18" height="24" rx="5" fill="#cbd5e1" stroke="#475569"/>
            <!-- Safe AC Power Cord Bend -->
            <path d="M 190 168 Q 248 168 248 214" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
            <!-- Rising Natural Convection Plume in 50mm Gap -->
            <path d="M 244 176 L 244 74" fill="none" stroke="#0284c7" stroke-width="3.0" marker-end="url(#db88-arrBlue)"/>
            <path d="M 264 176 L 264 74" fill="none" stroke="#ea580c" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#db88-arrRed)"/>
            <!-- Room Wall (Right) -->
            <rect x="300" y="38" width="32" height="184" fill="url(#db88-hatch)" stroke="#475569" stroke-width="1.5"/>
            <text x="316" y="130" text-anchor="middle" font-size="9.4" font-weight="900" fill="#334155" transform="rotate(-90 316 130)">部屋の壁（クロス）</text>
            <!-- 50mm Dimension Callout -->
            <line x1="190" y1="228" x2="300" y2="228" stroke="#0284c7" stroke-width="2"/>
            <text x="245" y="244" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0369a1">強制クリアランス L = 50.0 mm</text>
            <text x="378" y="96" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">非移行性</text>
            <text x="378" y="112" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">シリコーン</text>
            <text x="378" y="128" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">壁紙に黒色</text>
            <text x="378" y="142" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">移りゼロ!</text>
          </g>

          <!-- Right: Thermal Impact KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"放熱フィン温度抑制","−14°C","壁ベタ付け窒息比の煙突効果","#ea580c")}
            ${t(0,88,112,74,"先端材質","非移行ゴム","Shore A 55 壁保護","#0284c7")}
            ${t(122,88,112,74,"フールプルーフ","説明書不要","置くだけで最適距離","#16a34a")}
            ${i(0,172,234,82,"ACコード＆N₂配管の折れ断線防止","#334155","#f8fafc")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#0f172a">最小曲げ半径 R ≥ 40 mm を自動確保</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#475569">地震時に箱が壁を叩く衝撃も吸収!</text>
          </g>
        `,cards:[{label:"核心構造",line1:"背面4隅 50 mmアルミスタンドオフ",line2:"非移行性グレー・シリコーン先端"},{label:"物理的メリット",line1:"煙突対流確保で放熱温度 −14°C",line2:"電源コード・N₂管の鋭角折れ防止"},{label:"カメラを守る意味",line1:"壁ベタ付けによる除湿力低下ゼロ",line2:"壁紙の色移り・地震壁打ちも防止"}]});case"db_copper_ion_esd_mat":return e({badge:"DB89",stepTag:"Cu²⁺ 99.9%抗カビ+ESD",title:"銅イオン(Cu²⁺)抗カビ ＆ ESD帯電防止 3層カメラ室デッキマット",analogy:"10円玉の抗菌パワー×静電気アース×傷防止クッションを重ねた上段カメラ室の高機能カーペット",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          <!-- Left: 3-Layer Functional Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">厚さ 3.0 mm トリプル機能TPEマット 積層断面メカニズム</text>
            <!-- Camera Base Plate Resting on Top -->
            <rect x="116" y="40" width="192" height="32" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
            <text x="212" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">カメラボディ底面 / 三脚プレート</text>
            <!-- Layer 1: Copper-Ion Antimicrobial Embossed Surface -->
            <rect x="34" y="82" width="356" height="36" rx="5" fill="#0f766e" stroke="#134e4a" stroke-width="1.5"/>
            <text x="212" y="104" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">第1層：銅イオン（Cu²⁺）ゼオライト抗カビ表層＋キャップ置き皿</text>
            <!-- Layer 2: ESD Carbon Conductive Layer -->
            <rect x="34" y="122" width="356" height="34" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
            <text x="212" y="143" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">第2層：ESD導電層（10⁶–10⁸ Ω/sq）＋ 10 mm真鍮スナップ端子</text>
            <!-- Layer 3: Plasticizer-Free TPE Cushion Base -->
            <rect x="34" y="160" width="356" height="36" rx="5" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.5"/>
            <text x="212" y="182" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">第3層：無可塑剤クリーンTPE緩衝ベース（塗装貼り付きゼロ）</text>
            <!-- ESD Drain Arrow to Cabinet Floor -->
            <line x1="212" y1="196" x2="212" y2="224" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db89-arrGreen)"/>
            <text x="212" y="242" text-anchor="middle" font-size="9.0" font-weight="800" fill="#15803d">筐体アース(DB43)へ静電気を安全連続放電 ＆ 水洗い清掃OK!</text>
          </g>

          <!-- Right: Oligodynamic Effect & Specs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"ISO 22196 抗菌抗カビ","99.9%抑制","抗菌活性値 R ≥ 3.0（Cu²⁺効果）","#0f766e")}
            ${t(0,88,112,74,"ESD表面抵抗","10⁶–10⁸ Ω","静電気を緩徐放電","#0284c7")}
            ${t(122,88,112,74,"可塑剤移行","0.0%","ボディ塗装無変色","#16a34a")}
            ${i(0,172,234,82,"なぜカメラ室ベース床に敷く？","#134e4a","#f0fdfa")}
            <text x="12" y="216" font-size="8.6" font-weight="800" fill="#134e4a">重力でホコリや胞子が最も溜まる場所</text>
            <text x="12" y="236" font-size="8.4" font-weight="600" fill="#115e59">雨天撮影帰りの仮置きでも繁殖を阻止!</text>
          </g>
        `,cards:[{label:"核心素材",line1:"Cu²⁺銅イオン担持＋導電ESD＋TPE",line2:"キャップ皿＆真鍮スナップ接地付"},{label:"物理的メリット",line1:"ISO 22196 抗カビ活性値 R ≥ 3.0",line2:"微細エンボスでアルカプレート固着ゼロ"},{label:"カメラを守る意味",line1:"底面の傷・静電気・カビ定着を3重防御",line2:"丸ごと取り外して水洗い・除菌清拭OK"}]});case"db_nist_nfc_cal_plate":return e({badge:"DB90",stepTag:"ISO 17025 / オンメタルNFC",title:"NISTトレーサブル校正レーザー銘板 ＆ オンメタルNFCデジタルタグ",analogy:"高級時計のクロノメーター証明書！スマホをかざすだけで校正証明PDFと交換部品表が一瞬で開く",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Laser-Etched Calibration Plate + On-Metal NFC Stack -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="406" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="203" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">個体別 レーザー刻印校正銘板（正面）＆ オンメタルNFC断面</text>
            <!-- Black Hard-Anodized Laser Plate -->
            <rect x="24" y="36" width="358" height="106" rx="8" fill="#0f172a" stroke="#475569" stroke-width="2"/>
            <text x="40" y="58" font-size="9.4" font-weight="900" fill="#38bdf8">NIST / ISO 17025 TRACEABLE CALIBRATION</text>
            <text x="40" y="78" font-size="8.6" font-weight="700" fill="#e2e8f0">S/N: DB2026-JP-004821  |  SHT45 OFFSET: +0.12% RH</text>
            <text x="40" y="96" font-size="8.6" font-weight="700" fill="#cbd5e1">CHILLED-MIRROR REF VERIFIED: ±0.8% RH PASS</text>
            <text x="40" y="118" font-size="8.4" font-weight="800" fill="#34d399">EU DPP 2026 READY  •  NTAG424 DNA SIGNED</text>
            <!-- NFC Icon Badge on Right of Plate -->
            <rect x="308" y="48" width="60" height="82" rx="6" fill="#0284c7" stroke="#bae6fd" stroke-width="1.4"/>
            <text x="338" y="84" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">NFC</text>
            <text x="338" y="100" text-anchor="middle" font-size="7.6" font-weight="800" fill="#e0f2fe">13.56MHz</text>
            <text x="338" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="#fde047">スマホ読取</text>

            <!-- Bottom: On-Metal Ferrite Layer Cross-Section -->
            <rect x="24" y="156" width="358" height="84" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
            <text x="203" y="174" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">鉄箱の上でもNFCが確実に読める「フェライト吸収層」構造</text>
            <rect x="48" y="182" width="310" height="14" rx="2" fill="#0284c7"/><text x="203" y="192.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#ffffff">13.56 MHz NFCアンテナコイル（NTAG424 DNA暗号）</text>
            <rect x="48" y="198" width="310" height="14" rx="2" fill="#7c3aed"/><text x="203" y="208.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#ffffff">高透磁率 0.2mm フェライトシート（金属渦電流を遮断!）</text>
            <rect x="48" y="214" width="310" height="16" rx="2" fill="#475569"/><text x="203" y="225.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#e2e8f0">防湿庫 金属フレーム（通常タグは渦電流で読取不能）</text>
          </g>

          <!-- Right: Digital Product Passport KPIs -->
          <g transform="translate(442, 80)">
            ${t(0,0,252,78,"出荷校正トレーサビリティ","ISO 17025","鏡面冷却露点計照合 ±0.8% RH保証","#0284c7")}
            ${i(0,88,252,166,"スマホをかざすだけで開く4大情報","#0c4a6e","#f0f9ff")}
            <text x="14" y="130" font-size="9.0" font-weight="800" fill="#0f172a">1. 個体別 NIST 校正証明書 PDF</text>
            <text x="14" y="156" font-size="9.0" font-weight="800" fill="#0f172a">2. 飽和塩(DB61) 2点校正ガイド</text>
            <text x="14" y="182" font-size="9.0" font-weight="800" fill="#0f172a">3. 交換除湿コア・部品ダイレクト発注</text>
            <text x="14" y="208" font-size="9.0" font-weight="800" fill="#0f172a">4. NTAG424 DNA 正規品暗号証明</text>
            <text x="14" y="236" font-size="8.2" font-weight="700" fill="#0369a1">EUデジタルプロダクトパスポート(DPP 2026)先取り</text>
          </g>
        `,cards:[{label:"核心仕様",line1:"レーザー永久刻印アルミ校正銘板",line2:"フェライト層付 オンメタルNFCタグ"},{label:"物理的メリット",line1:"金属渦電流を遮断し確実にスマホ読取",line2:"鏡面露点計照合 ±0.8% RH個体保証"},{label:"カメラを守る意味",line1:"20年保守・部品交換・校正履歴を一元化",line2:"リセール時も品質・正規品証明が可能"}]});default:return null}}function B(f){switch(f){case"db_structural_glazing_tape":return e({badge:"DB91",stepTag:"SSG VHB / 650°C焼成",title:"構造用アクリルVHBテープ ＋ 窯焼成黒縁セラミックフリット",analogy:"車のフロントガラス黒縁と同じく、日光UVから超強力クッション接着剤を20年守る日傘構造",accent:"#0f172a",accentSoft:"#e2e8f0",body:`
          <!-- Left: Structural Glazing Cross-Section (UV Blocked by Ceramic Frit) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">扉ガラス外周 ストラクチュラル・グレージング断面図</text>
            <!-- Outdoor UV Rays hitting Glass -->
            <line x1="36" y1="74" x2="108" y2="74" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#db91-arrPurple)"/>
            <line x1="36" y1="106" x2="108" y2="106" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#db91-arrPurple)"/>
            <text x="64" y="58" text-anchor="middle" font-size="9.2" font-weight="800" fill="#6d28d9">屋外UV光</text>
            <text x="64" y="130" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7c3aed">UV透過 &lt;0.01%</text>
            <!-- Low-E Tempered Glass -->
            <rect x="114" y="42" width="42" height="178" rx="4" fill="url(#db91-glass)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="135" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0c4a6e" transform="rotate(-90 135 136)">強化ガラス DB02</text>
            <!-- Kiln-Fired Black Ceramic Frit (650°C fused onto rear face) -->
            <rect x="156" y="42" width="14" height="122" fill="#0b0f17" stroke="#334155" stroke-width="1"/>
            <!-- Gradient halftone stress-relief dots -->
            <circle cx="163" cy="171" r="3.4" fill="#0b0f17"/>
            <circle cx="163" cy="182" r="2.6" fill="#0b0f17"/>
            <circle cx="163" cy="192" r="1.8" fill="#0b0f17"/>
            <!-- Viscoelastic Structural VHB Acrylic Foam Tape -->
            <rect x="170" y="48" width="24" height="110" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.2"/>
            <text x="182" y="104" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ffffff" transform="rotate(-90 182 104)">VHB 1.6mm</text>
            <!-- Aluminum Door Frame DB01 -->
            <rect x="194" y="42" width="38" height="128" rx="4" fill="url(#db91-steel)" stroke="#475569" stroke-width="1.5"/>
            <text x="213" y="106" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a" transform="rotate(-90 213 106)">アルミ枠 DB01</text>
            <!-- Pins on right half of artboard -->
            ${o(163,72,258,72,1,"650°C窯焼き黒フリット","UV劣化を完全遮断","#0f172a","start")}
            ${o(182,118,258,126,2,"構造用VHB粘弾性層","衝撃・熱膨張差を吸収","#0284c7","start")}
            ${o(163,182,258,180,3,"ドット漸減グラデーション","急な温度差熱割れ防止","#d97706","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">面全体で気密＋構造保持し、重い強化ガラスの自重ズレを20年ゼロ化</text>
          </g>
          <!-- Right: KPIs & Comparison -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"構造VHB 粘弾性剪断強度","480 kPa+","ASTM C1401 構造グレージング","#0f172a")}
            ${t(0,88,112,74,"フリット焼成","650°C","ガラス表面へ永久融着","#7c3aed")}
            ${t(122,88,112,74,"対応温度差","-30〜90°C","伸縮追従・剥がれ0","#0284c7")}
            ${i(0,172,234,82,"フリット有無の長期耐久性","#334155","#f8fafc")}
            ${r(12,204,210,"黒縁フリット有り：UV劣化ゼロ20年",!0)}
            ${r(12,229,210,"無し：UV酸化で黄変・剥離リスク",!1)}
          </g>
        `,cards:[{label:"核心メカニズム",line1:"650°C窯焼成黒色セラミック帯",line2:"1.6mm粘弾性VHBフォーム面接着"},{label:"物理的メリット",line1:"UV透過0.01%未満で接着剤保護",line2:"アルミとガラスの熱膨張差を吸収"},{label:"カメラを守る意味",line1:"扉開閉衝撃によるガラスズレ根絶",line2:"隙間からの梅雨湿気侵入を永久封止"}]});case"db_glass_shatter_laminate_film":return e({badge:"DB92",stepTag:"ANSI Z97.1 / P6B",title:"光学ポリウレタン飛散防止・防犯ラミネート膜（200 μm）",analogy:"万一ガラスが粉砕しても破片を1枚のシートに留め、カメラへ1粒も落とさない透明シールド",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Impact & Shatter Containment Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">小口衝撃・NiS自然破損時のガラス破片完全拘束構造</text>
            <!-- Top & Bottom Aluminum Frame Rabbet Anchor -->
            <rect x="132" y="34" width="66" height="26" rx="4" fill="url(#db92-steel)" stroke="#475569" stroke-width="1.4"/>
            <rect x="132" y="196" width="66" height="26" rx="4" fill="url(#db92-steel)" stroke="#475569" stroke-width="1.4"/>
            <!-- Wet-glaze silicone anchor locking film into aluminum frame -->
            <rect x="172" y="42" width="18" height="18" rx="3" fill="#0ea5e9"/>
            <rect x="172" y="196" width="18" height="18" rx="3" fill="#0ea5e9"/>
            <!-- Shattered Tempered Glass (held together!) -->
            <rect x="142" y="60" width="28" height="136" fill="url(#db92-glass)" stroke="#0284c7" stroke-width="1.5"/>
            <path d="M 142 84 L 170 96 M 142 118 L 170 108 M 142 138 L 170 156 M 142 168 L 170 162" stroke="#0c4a6e" stroke-width="1.2" opacity="0.75"/>
            <!-- 200um Tear-Resistant Optical PU/PVB Film -->
            <rect x="170" y="44" width="10" height="168" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
            <!-- External Impact Arrow -->
            <line x1="36" y1="128" x2="136" y2="128" stroke="#e11d48" stroke-width="3.2" marker-end="url(#db92-arrRed)"/>
            <text x="80" y="114" text-anchor="middle" font-size="9.4" font-weight="900" fill="#be123c">三脚衝突 / 打撃</text>
            <text x="80" y="146" text-anchor="middle" font-size="8.4" font-weight="700" fill="#9f1239">貫通・飛散を阻止</text>
            <!-- Safe Camera Zone on Right -->
            <rect x="206" y="70" width="198" height="114" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="305" y="96" text-anchor="middle" font-size="10.2" font-weight="900" fill="#14532d">庫内カメラ保護エリア</text>
            <text x="305" y="118" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">破片落下 = 0 粒！</text>
            <text x="305" y="140" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">センサー・前玉への</text>
            <text x="305" y="156" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">ガラス片キズを100%回避</text>
            <text x="212" y="240" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">四隅フレーム・ウェットアンカー固定でハンマー打撃でも枠から脱落せず</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"耐引裂光学フィルム厚","200 μm","8 mil 多層脂肪族PU/PVB","#0284c7")}
            ${t(0,88,112,74,"破断伸び率","&gt; 120%","衝撃を面で吸収","#16a34a")}
            ${t(122,88,112,74,"光学ヘイズ","&lt; 0.8%","黄変ゼロ・高透明","#7c3aed")}
            ${i(0,172,234,82,"適合安全・防犯クラス","#0c4a6e","#f0f9ff")}
            <text x="14" y="216" font-size="8.8" font-weight="800" fill="#0c4a6e">• ANSI Z97.1 / EN 12600 1B1 適合</text>
            <text x="14" y="238" font-size="8.6" font-weight="700" fill="#0369a1">• EN 356 P6B 相当の防犯貫通遅延</text>
          </g>
        `,cards:[{label:"多層フィルム構造",line1:"200 μm 光学脂肪族PU／PVB膜",line2:"四隅アルミ枠ウェットアンカー固定"},{label:"物理的メリット",line1:"破断伸び120%超で衝撃エネルギー吸収",line2:"ヘイズ0.8%未満で鑑賞性を維持"},{label:"カメラを守る意味",line1:"強化ガラス自然破損でも破片落下0",line2:"打ち破り空き巣侵入を大幅遅延"}]});case"db_hinge_side_dogbolts":return e({badge:"DB93",stepTag:"EN 1627 / HRC 60",title:"焼入れ鋼ヒンジ側こじ開け防止ドッグボルト（かんぬきピン）",analogy:"もし泥棒が左側のヒンジを全部切り落としても、扉を1ミリも外させない隠し鉄杭",accent:"#475569",accentSoft:"#e2e8f0",body:`
          <!-- Left: Engaged Hinge-Side Dog Bolt Mechanism -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">扉閉鎖時：ヒンジ側ドッグボルト ＆ 鋼鉄ポケット係合断面</text>
            <!-- Cabinet Frame Steel Pillar (Left) -->
            <rect x="28" y="48" width="126" height="152" rx="6" fill="url(#db93-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="64" y="70" text-anchor="middle" font-size="9.0" font-weight="800" fill="#cbd5e1">筐体フレーム</text>
            <!-- Hardened Steel Receiver Pocket Sleeve -->
            <rect x="82" y="96" width="74" height="56" rx="4" fill="url(#db93-steel)" stroke="#94a3b8" stroke-width="1.6"/>
            <!-- PTFE Silent Center Guide Ring -->
            <rect x="148" y="96" width="10" height="56" rx="2" fill="#f8fafc" stroke="#0284c7" stroke-width="1.4"/>
            <!-- Door Side Flange + HRC 60 Tapered Dog Bolt -->
            <rect x="180" y="54" width="32" height="140" rx="4" fill="url(#db93-steel)" stroke="#334155" stroke-width="1.5"/>
            <path d="M 180 108 L 106 108 L 92 117 L 92 131 L 106 140 L 180 140 Z" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
            <text x="140" y="127" text-anchor="middle" font-size="8.4" font-weight="900" fill="#f8fafc">HRC 60 鋼ピン</text>
            <!-- Attack Attempt (Cut Hinge) -->
            <rect x="220" y="58" width="184" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
            <text x="312" y="77" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9f1239">仮にヒンジ DB05 が切断されても</text>
            <text x="312" y="93" text-anchor="middle" font-size="8.4" font-weight="700" fill="#be123c">上下中3本の鋼鉄杭が扉を完全拘束！</text>
            <!-- Pins -->
            ${o(153,148,250,148,1,"PTFE静粛ガイド環","金属擦れ音・ガタゼロ","#0284c7","start")}
            ${o(126,138,250,192,2,"12 kN × 3本 = 36 kN","約3.67トンf 剪断耐力","#0f172a","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">右側ソレノイド錠(DB07)＋左側ドッグボルト3本で扉全周を金庫級ロック</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"合計剪断耐力（3点分散）","36 kN","約 3.67 トンf の引き抜き耐性","#334155")}
            ${t(0,88,112,74,"表面焼入れ","HRC 60","SCM435 浸炭硬化","#0f172a")}
            ${t(122,88,112,74,"配置点数","縦 3 本","上・中・下 均等分散","#0284c7")}
            ${i(0,172,234,82,"欧州防犯扉規格 EN 1627 思想","#1e293b","#f8fafc")}
            ${r(12,204,210,"両側拘束：ヒンジ破壊でも開扉不可",!0)}
            ${r(12,229,210,"片側錠のみ：蝶番破壊で扉ごと外れる",!1)}
          </g>
        `,cards:[{label:"防犯構造",line1:"HRC 60 浸炭焼入れ鋼かんぬき×3",line2:"本体側 鋼鉄ポケットへ自動係合"},{label:"静粛性の工夫",line1:"先端テーパー＆PTFEガイドリング",line2:"毎日の開閉で擦れ音・ガタなし"},{label:"カメラを守る意味",line1:"3.67トン級のこじ開け耐力",line2:"高価なレンズ資産を物理盗難防御"}]});case"db_3d_eccentric_hinge_cam":return e({badge:"DB94",stepTag:"3軸 ±2.0 mm校正",title:"3軸偏心カム式ヒンジ微調整プレート（X / Y / Z 気密校正）",analogy:"経年で扉がわずかに垂れても、3本の偏心ネジを回すだけで気密パッキン密着を0.1mm復活",accent:"#b45309",accentSoft:"#fef3c7",body:`
          <!-- Left: 3-Axis Eccentric Cam Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">真鍮製 3軸独立偏心カム・ヒンジベースプレート構造</text>
            <!-- Cruciform Base Plate -->
            <rect x="76" y="46" width="110" height="162" rx="8" fill="url(#db94-steel)" stroke="#475569" stroke-width="1.6"/>
            <rect x="94" y="64" width="74" height="126" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
            <!-- Cam 1: X-Axis (Lateral Gap) -->
            <circle cx="131" cy="84" r="14" fill="#d4a137" stroke="#78350f" stroke-width="1.6"/>
            <line x1="121" y1="84" x2="141" y2="84" stroke="#78350f" stroke-width="2.4"/>
            <text x="52" y="88" text-anchor="end" font-size="9.0" font-weight="900" fill="#0284c7">X 左右</text>
            <line x1="58" y1="84" x2="112" y2="84" stroke="#0284c7" stroke-width="1.8" marker-end="url(#db94-arrBlue)"/>
            <!-- Cam 2: Y-Axis (Vertical Sag) -->
            <circle cx="131" cy="127" r="14" fill="#d4a137" stroke="#78350f" stroke-width="1.6"/>
            <line x1="131" y1="117" x2="131" y2="137" stroke="#78350f" stroke-width="2.4"/>
            <text x="52" y="131" text-anchor="end" font-size="9.0" font-weight="900" fill="#059669">Y 上下</text>
            <line x1="58" y1="127" x2="112" y2="127" stroke="#059669" stroke-width="1.8" marker-end="url(#db94-arrGreen)"/>
            <!-- Cam 3: Z-Axis (Gasket Compression) -->
            <circle cx="131" cy="170" r="15" fill="#f43f5e" stroke="#881337" stroke-width="1.6"/>
            <line x1="123" y1="162" x2="139" y2="178" stroke="#ffffff" stroke-width="2.4"/>
            <text x="52" y="174" text-anchor="end" font-size="9.0" font-weight="900" fill="#e11d48">Z 気密圧</text>
            <line x1="58" y1="170" x2="112" y2="170" stroke="#e11d48" stroke-width="1.8" marker-end="url(#db94-arrRed)"/>
            <!-- Right explanation callouts -->
            ${o(146,84,224,78,1,"X軸カム（左右 ±2 mm）","扉チリ隙間を均等補正","#0284c7","start")}
            ${o(146,127,224,127,2,"Y軸カム（上下 ±2 mm）","自重垂れと錠芯ズレ解消","#059669","start")}
            ${o(146,170,224,176,3,"Z軸カム（前後 ±2 mm）","パッキン圧縮率28%維持","#e11d48","start")}
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">カム変位 δ(θ) = e・sin(θ) により、ドライバー1本で工場出荷時の気密を復元</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"3軸独立 調整ストローク","±2.0 mm","X(幅)・Y(高さ)・Z(密着度)","#b45309")}
            ${t(0,88,112,74,"最適圧縮率","25〜30%","EPDMパッキン密着","#059669")}
            ${t(122,88,112,74,"カム材質","C3604真鍮","精密旋削・無ガタ","#0284c7")}
            ${i(0,172,234,82,"10年運用時のメンテナンス差","#78350f","#fffbeb")}
            <text x="14" y="216" font-size="8.8" font-weight="800" fill="#78350f">• 扉を外さず現場で3軸精密再校正</text>
            <text x="14" y="238" font-size="8.6" font-weight="700" fill="#92400e">• DB04/DB52二重パッキン寿命を倍増</text>
          </g>
        `,cards:[{label:"調整メカニズム",line1:"3軸真鍮偏心カム＋ダブテール案内",line2:"上中下3基のヒンジを個別微調整"},{label:"物理的メリット",line1:"全周パッキン圧縮率を最適28%維持",line2:"経年の扉垂れ・ソレノイド擦れゼロ"},{label:"カメラを守る意味",line1:"何年経っても新品時の超高気密持続",line2:"片当たりによる湿気リークを根絶"}]});case"db_3axis_tamper_seismic_mems":return e({badge:"DB95",stepTag:"ADXL367 / 0.89μA",title:"超低消費電力 3軸タンパー＆地震検知MEMSセンサー（ADXL367）",analogy:"耳の三半規管のように揺れと衝撃を3軸で聞き分け、停電中でも数ヶ月見張り続ける超省電力チップ",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Left: Frequency Discrimination & Action Flowchart -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ADXL367 3軸14-bit MEMS 振動スペクトル自動判別ロジック</text>
            <!-- Central MEMS Chip -->
            <rect x="24" y="84" width="98" height="82" rx="8" fill="#0f172a" stroke="#e11d48" stroke-width="1.8"/>
            <text x="73" y="108" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">ADXL367</text>
            <text x="73" y="126" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fda4af">3軸 X / Y / Z</text>
            <text x="73" y="143" text-anchor="middle" font-size="8.0" font-weight="700" fill="#34d399">常時 0.89 μA</text>
            <text x="73" y="158" text-anchor="middle" font-size="7.6" font-weight="600" fill="#cbd5e1">0.25 mg/LSB</text>
            <!-- Branch 1: Seismic Low-Freq Wave (Top) -->
            <line x1="122" y1="104" x2="162" y2="76" stroke="#d97706" stroke-width="2.2" marker-end="url(#db95-arrAmber)"/>
            <rect x="166" y="42" width="240" height="72" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
            <text x="286" y="61" text-anchor="middle" font-size="9.4" font-weight="900" fill="#92400e">🌏 地震波（0.5〜5 Hz・≧ 0.25 G）</text>
            <path d="M 182 82 Q 198 68 214 82 T 246 82 T 278 82" fill="none" stroke="#d97706" stroke-width="2.0"/>
            <text x="342" y="82" text-anchor="middle" font-size="8.2" font-weight="800" fill="#b45309">PD充電 即安全停止</text>
            <text x="286" y="102" text-anchor="middle" font-size="8.0" font-weight="700" fill="#78350f">DB27充電遮断 ＋ ピークGをFRAM(DB83)永久記録</text>
            <!-- Branch 2: Tamper / Crowbar High-Freq Shock (Bottom) -->
            <line x1="122" y1="146" x2="162" y2="174" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db95-arrRed)"/>
            <rect x="166" y="136" width="240" height="74" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="286" y="155" text-anchor="middle" font-size="9.4" font-weight="900" fill="#9f1239">🚨 こじ開け・打撃（&gt; 20 Hz 急峻パルス）</text>
            <polyline points="182,178 192,164 198,186 206,160 214,184 222,172 240,178" fill="none" stroke="#e11d48" stroke-width="2.0"/>
            <text x="336" y="177" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">警報ブザー＆即通知</text>
            <text x="286" y="198" text-anchor="middle" font-size="8.0" font-weight="700" fill="#881337">圧電ブザー(DB85)＋Matterスマホ通知＋BMS接点(DB124)</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">筐体剛性ガセットへアルミ直結し、微細な破壊振動も1:1高感度キャプチャ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"常時監視 消費電流","0.89 μA","100 Hz自律ウェイクアップ動作","#e11d48")}
            ${t(0,88,112,74,"ADC分解能","14-bit","0.25 mg/LSB","#0284c7")}
            ${t(122,88,112,74,"計測レンジ","±2/4/8 g","地震〜打撃網羅","#d97706")}
            ${i(0,172,234,82,"停電時UPS連動の強み","#881337","#fff1f2")}
            <text x="14" y="216" font-size="8.8" font-weight="800" fill="#881337">• 停電中でも数ヶ月間 防犯・地震監視</text>
            <text x="14" y="238" font-size="8.6" font-weight="700" fill="#be123c">• 留守中の地震ショック有無も事後確認</text>
          </g>
        `,cards:[{label:"搭載デバイス",line1:"Analog Devices ADXL367 MEMS",line2:"14-bit 3軸加速度・0.89 μA動作"},{label:"波形インテリジェンス",line1:"低周波の地震と高周波の打撃を識別",line2:"0.25 G以上で充電安全カットオフ"},{label:"カメラを守る意味",line1:"空き巣のこじ開けを1秒で警報通知",line2:"大地震後の機材点検ログを永久保存"}]});case"db_door_slam_cushion_vent":return e({badge:"DB96",stepTag:"+40 Pa 一方弁",title:"扉閉鎖エアクッション逃がし・ワンウェイ微圧レリーフ弁",analogy:"高気密扉を閉める瞬間だけ余分な空気を音もなく逃がし、跳ね返り半開きをゼロにする傘型弁",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Left: Two-State Valve Physics (Door Closing vs Sealed Standby) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">シリコーン傘型チェック弁 2状態動作（閉鎖瞬間 vs 密閉待機）</text>
            <!-- Top Panel: Door Closing (+40 Pa Open) -->
            <rect x="16" y="34" width="392" height="92" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
            <text x="26" y="52" font-size="9.4" font-weight="900" fill="#0c4a6e">① 扉を閉じる瞬間（庫内圧 +40〜+200 Pa → 弁がフワッと開く）</text>
            <!-- Valve seat + lifted umbrella -->
            <rect x="148" y="62" width="16" height="54" fill="#d4a137" stroke="#78350f"/>
            <rect x="128" y="68" width="20" height="42" rx="3" fill="#9ca3af" stroke="#475569"/>
            <path d="M 176 68 Q 198 89 176 110" fill="none" stroke="#0ea5e9" stroke-width="4.2" stroke-linecap="round"/>
            <line x1="60" y1="89" x2="122" y2="89" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db96-arrBlue)"/>
            <line x1="194" y1="74" x2="244" y2="66" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db96-arrBlue)"/>
            <line x1="194" y1="104" x2="244" y2="112" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db96-arrBlue)"/>
            <text x="326" y="83" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">圧縮空気を瞬時排気</text>
            <text x="326" y="100" text-anchor="middle" font-size="8.0" font-weight="700" fill="#0c4a6e">焼結316Lでシュー音消音</text>
            <!-- Bottom Panel: Sealed Standby (0 Pa / Reverse Pressure Closed) -->
            <rect x="16" y="136" width="392" height="90" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <text x="26" y="154" font-size="9.4" font-weight="900" fill="#14532d">② 閉鎖完了後（大気圧＋ばねで密着 → 外気湿気の逆流 0！）</text>
            <rect x="148" y="162" width="16" height="54" fill="#d4a137" stroke="#78350f"/>
            <rect x="128" y="168" width="20" height="42" rx="3" fill="#9ca3af" stroke="#475569"/>
            <line x1="166" y1="164" x2="166" y2="214" stroke="#16a34a" stroke-width="5.0" stroke-linecap="round"/>
            <line x1="238" y1="189" x2="182" y2="189" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#db96-arrRed)"/>
            <text x="322" y="184" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">外気高湿の侵入を遮断</text>
            <text x="322" y="201" text-anchor="middle" font-size="8.0" font-weight="700" fill="#166534">逆流リーク &lt; 0.01 sccm</text>
            <text x="212" y="242" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">高気密扉特有の「空気バネ跳ね返り（半開き事故）」を無電源で完全解消</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"開弁クラッキング差圧","+40 Pa","閉鎖時の瞬間正圧のみ開放","#0ea5e9")}
            ${t(0,88,112,74,"逆圧リーク","&lt;0.01 sccm","梅雨湿気侵入ゼロ","#16a34a")}
            ${t(122,88,112,74,"排気騒音","&lt; 15 dBA","焼結316L消音帽","#475569")}
            ${i(0,172,234,82,"高気密キャビネットの落とし穴","#0c4a6e","#f0f9ff")}
            ${r(12,204,210,"レリーフ弁有：軽く押すだけでピタ閉",!0)}
            ${r(12,229,210,"無し：空気反発で半開き・湿気流入",!1)}
          </g>
        `,cards:[{label:"バルブ機構",line1:"超軽量シリコーン傘型逆止弁",line2:"微小戻しばね＋焼結316L消音器"},{label:"物理的メリット",line1:"+40 Pa正圧のみ逃がし逆流完全遮断",line2:"パッキン吸着と施錠の確実性向上"},{label:"カメラを守る意味",line1:"うっかり半開きによる高湿事故防止",line2:"扉を勢いよく閉めてもソフト着座"}]});case"db_door_braided_earth_strap":return e({badge:"DB97",stepTag:"IEC 61340-5-1",title:"扉・筐体間 錫メッキ銅編組アースボンディングストラップ",analogy:"PTFE樹脂ワッシャーで絶縁されたガラス扉の静電気を、柔らかい銅の編み紐で確実にアースへ渡す橋",accent:"#16a34a",accentSoft:"#dcfce7",body:`
          <!-- Left: Bypassing PTFE-Insulated Hinge to Ground Door ITO Glass -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PTFE絶縁ヒンジを跨ぐ IEC 61340-5-1 等電位ボンディング経路</text>
            <!-- Left Block: Glass Door ITO + Frame -->
            <rect x="20" y="48" width="112" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="76" y="74" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">ガラス扉側</text>
            <text x="76" y="94" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">ITO導電膜 DB03</text>
            <text x="76" y="112" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">アルミ枠 DB01</text>
            <text x="76" y="136" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">⚡人体接触帯電</text>
            <!-- Top Path: Hinge with PTFE Washer (BLOCKED!) -->
            <rect x="164" y="54" width="96" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4 2"/>
            <text x="212" y="73" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9f1239">ヒンジ DB05/49</text>
            <text x="212" y="89" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e11d48">PTFE絶縁 &gt;10⁹ Ω</text>
            <line x1="132" y1="76" x2="162" y2="76" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
            <line x1="262" y1="76" x2="292" y2="76" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
            <!-- Bottom Path: Tinned-Copper Braided Strap (BYPASS!) -->
            <path d="M 122 158 C 166 196, 258 124, 302 158" fill="none" stroke="#ea580c" stroke-width="9" stroke-linecap="round"/>
            <path d="M 122 158 C 166 196, 258 124, 302 158" fill="none" stroke="#cbd5e1" stroke-width="5.5" stroke-dasharray="4 3"/>
            <circle cx="122" cy="158" r="7" fill="#eab308" stroke="#713f12" stroke-width="1.5"/>
            <circle cx="302" cy="158" r="7" fill="#eab308" stroke="#713f12" stroke-width="1.5"/>
            <text x="212" y="196" text-anchor="middle" font-size="9.2" font-weight="900" fill="#15803d">錫メッキ銅平編組ストラップ（R &lt; 0.05 Ω）</text>
            <text x="212" y="212" text-anchor="middle" font-size="8.0" font-weight="700" fill="#166534">星形歯付き座金が塗装を貫通し母材へ直接導通</text>
            <!-- Right Block: Chassis ESD Bus DB43 -->
            <rect x="292" y="48" width="112" height="148" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="348" y="74" text-anchor="middle" font-size="9.4" font-weight="900" fill="#14532d">本体アース側</text>
            <text x="348" y="96" text-anchor="middle" font-size="8.4" font-weight="800" fill="#15803d">SPCC筐体 DB14</text>
            <text x="348" y="116" text-anchor="middle" font-size="8.4" font-weight="800" fill="#15803d">1MΩバス DB43</text>
            <text x="348" y="142" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">⏚ 安全大地接地</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">扉の「電気的浮き（フローティング）」を解消し、180°開閉10万回無断線</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"ボンディング導通抵抗","&lt; 0.05 Ω","4.0 mm² 錫メッキ軟銅平編組","#16a34a")}
            ${t(0,88,112,74,"屈曲耐久","10万回+","φ0.12mm極細線","#ea580c")}
            ${t(122,88,112,74,"準拠規格","IEC61340","EPA静電気対策","#0284c7")}
            ${i(0,172,234,82,"なぜ銅編組バイパスが必要？","#14532d","#f0fdf4")}
            <text x="14" y="216" font-size="8.8" font-weight="800" fill="#14532d">• ヒンジのグリス・PTFEは絶縁体</text>
            <text x="14" y="238" font-size="8.6" font-weight="700" fill="#166534">• 編組線で扉ITO膜を常時0Vへ固定</text>
          </g>
        `,cards:[{label:"導体仕様",line1:"φ0.12 mm 錫メッキ軟銅 平編組線",line2:"星形歯付き座金＋IEC緑黄スリーブ"},{label:"物理的メリット",line1:"PTFE絶縁ヒンジを0.05 Ω未満で跨ぐ",line2:"180°開閉10万回でも金属疲労ゼロ"},{label:"カメラを守る意味",line1:"扉ITO膜の静電気除去効果を100%発揮",line2:"冬の扉開閉バチッ＆ホコリ吸着根絶"}]});case"db_security_tether_shackle":return e({badge:"DB98",stepTag:"HRC 60 / 15 kN",title:"背面 焼入れ鋼アンカー＆ワイヤーシャックル（丸ごと盗難防止）",analogy:"箱ごと抱えて車で持ち去る空き巣と大地震の転倒を、1本の極太鋼ワイヤーで壁へ繋いで防ぐ鎖",accent:"#334155",accentSoft:"#e2e8f0",body:`
          <!-- Left: Wall Anchor + HRC 60 D-Ring + Dual Role -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">背面6 mm補強鋼板貫通アンカー ＆ 建築構造壁テザー連結図</text>
            <!-- Dry Cabinet Rear Wall (Right) -->
            <rect x="256" y="42" width="146" height="162" rx="8" fill="url(#db98-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="336" y="72" text-anchor="middle" font-size="9.4" font-weight="900" fill="#f8fafc">防湿庫 背面下部</text>
            <!-- Internal 6mm Steel Backing Flange -->
            <rect x="266" y="88" width="16" height="72" rx="2" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.2"/>
            <text x="342" y="114" text-anchor="middle" font-size="8.2" font-weight="700" fill="#cbd5e1">庫内6mm厚</text>
            <text x="342" y="130" text-anchor="middle" font-size="8.2" font-weight="700" fill="#cbd5e1">補強鋼板＋</text>
            <text x="342" y="146" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fde047">ワンウェイ錠</text>
            <!-- Forged HRC 60 D-Ring Eyelet -->
            <path d="M 256 106 C 216 106, 216 142, 256 142" fill="none" stroke="#475569" stroke-width="8.5" stroke-linecap="round"/>
            <!-- Braided 8mm Steel Tether Cable -->
            <path d="M 222 124 C 176 124, 154 156, 98 148" fill="none" stroke="#64748b" stroke-width="6.5" stroke-linecap="round"/>
            <path d="M 222 124 C 176 124, 154 156, 98 148" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-dasharray="5 3"/>
            <!-- Building Wall Stud Anchor (Left) -->
            <rect x="24" y="42" width="66" height="162" rx="6" fill="url(#db98-hatch)" stroke="#475569" stroke-width="1.5"/>
            <text x="57" y="72" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a">建築壁柱</text>
            <rect x="74" y="132" width="24" height="32" rx="4" fill="#334155"/>
            <!-- Dual Role Badges -->
            ${o(222,108,174,70,1,"HRC 60 鍛造Dリング","クリッパー切断困難","#0f172a","middle")}
            ${o(158,146,158,192,2,"φ8mm 編組ワイヤー","破断荷重 15 kN","#0284c7","middle")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">盗難時の筐体持ち去り防御 ＋ 震度7大地震時の前方転倒防止を1本で兼用</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"スチールケーブル破断荷重","15 kN+","約 1.53 トンf（φ8mm 7×19）","#334155")}
            ${t(0,88,112,74,"Dリング硬度","HRC 60","浸炭焼入れ鍛造鋼","#0f172a")}
            ${t(122,88,112,74,"締結ボルト","外部解除不可","庫内ナット固定","#e11d48")}
            ${i(0,172,234,82,"キャスター付き防湿庫の必須対策","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.8" font-weight="800" fill="#1e293b">• 扉が開かなくても丸ごと搬出を阻止</text>
            <text x="14" y="238" font-size="8.6" font-weight="700" fill="#475569">• 制振ゲル脚(DB44)と二重耐震保護</text>
          </g>
        `,cards:[{label:"物理構造",line1:"HRC 60鍛造Dリング＋6mm裏当て板",line2:"φ8mm PVC被覆 7×19鋼ワイヤー"},{label:"二重の防護価値",line1:"筐体丸ごとの持ち去り盗難を阻止",line2:"震度7級地震での前方転倒テザー"},{label:"カメラを守る意味",line1:"プロスタジオ・レンタル庫の安心保管",line2:"キャスター移動性と高防犯を両立"}]});case"db_vinegar_acid_scavenger":return e({badge:"DB99",stepTag:"IPI A-D + K₂CO₃",title:"IPI A-D酸度インジケーター ＋ 炭酸カリウム酢酸スカベンジャー",analogy:"古いフィルムから出る「お酢ガス（ビネガー病）」を色の変化で早期発見し、安全な塩へ無害化",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: IPI A-D Colorimetric Scale + K2CO3 Chemical Neutralization -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">IPI A-D比色レベル判定 ＆ K₂CO₃分子篩による酢酸中和反応</text>
            <!-- Top Row: IPI A-D Color Strip Scale -->
            <rect x="18" y="34" width="388" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="212" y="51" text-anchor="middle" font-size="9.0" font-weight="800" fill="#334155">IPI A-D ストリップ比色窓（扉越し目視・電源不要）</text>
            <rect x="30" y="60" width="112" height="36" rx="6" fill="#0284c7"/>
            <text x="86" y="76" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">Level 0：青色</text>
            <text x="86" y="90" text-anchor="middle" font-size="7.6" font-weight="700" fill="#e0f2fe">健全（酸ガスなし）</text>
            <rect x="156" y="60" width="112" height="36" rx="6" fill="#10b981"/>
            <text x="212" y="76" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">Level 1：緑色</text>
            <text x="212" y="90" text-anchor="middle" font-size="7.6" font-weight="700" fill="#ecfdf5">初期劣化・隔離推奨</text>
            <rect x="282" y="60" width="112" height="36" rx="6" fill="#eab308"/>
            <text x="338" y="76" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">Level 2-3：黄色</text>
            <text x="338" y="90" text-anchor="middle" font-size="7.6" font-weight="700" fill="#422006">ビネガー危機！交換</text>
            <!-- Bottom Row: Acetic Acid Neutralization Chamber -->
            <rect x="18" y="118" width="118" height="96" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="77" y="142" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9f1239">酢酸ガス発生</text>
            <text x="77" y="162" text-anchor="middle" font-size="10.0" font-weight="900" fill="#e11d48">2 CH₃COOH</text>
            <text x="77" y="182" text-anchor="middle" font-size="7.8" font-weight="700" fill="#be123c">フィルム・接着剤</text>
            <text x="77" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#be123c">自己触媒劣化</text>
            <line x1="138" y1="166" x2="174" y2="166" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db99-arrRed)"/>
            <rect x="178" y="118" width="104" height="96" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="230" y="142" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">アルカリ分子篩</text>
            <text x="230" y="164" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0284c7">+ K₂CO₃</text>
            <text x="230" y="184" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0369a1">4A/13X 複合床</text>
            <text x="230" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0369a1">化学中和捕獲</text>
            <line x1="284" y1="166" x2="314" y2="166" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db99-arrGreen)"/>
            <rect x="318" y="118" width="88" height="96" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="362" y="144" text-anchor="middle" font-size="8.8" font-weight="900" fill="#14532d">無害な固体塩</text>
            <text x="362" y="166" text-anchor="middle" font-size="9.0" font-weight="900" fill="#15803d">CH₃COOK</text>
            <text x="362" y="186" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">再揮発ゼロ</text>
            <text x="362" y="200" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">伝染遮断！</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">美術館フィルムアーカイブ標準のIPI監視＋化学スカベンジャーを1基へ統合</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"酢酸ガス化学中和","K₂CO₃分子篩","不揮発性酢酸カリウムへ固定","#0284c7")}
            ${t(0,88,112,74,"目視診断","青→緑→黄","IPI A-D 準拠","#10b981")}
            ${t(122,88,112,74,"消費電力","0 W","完全パッシブ動作","#475569")}
            ${i(0,172,234,82,"ビネガーシンドロームの恐怖","#9f1239","#fff1f2")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#9f1239">• 1本の劣化フィルムが隣の機材を侵食</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• 銀塩フィルムとデジタル機材の安全同居</text>
          </g>
        `,cards:[{label:"アーカイブ科学",line1:"IPI A-D比色酸度インジケーター窓",line2:"K₂CO₃添着 4A/13X分子篩中和床"},{label:"化学的メリット",line1:"揮発性酢酸を不揮発の塩へ永久固定",line2:"自己触媒劣化の伝染連鎖を断つ"},{label:"カメラを守る意味",line1:"フィルムとオールドレンズ鏡筒を保護",line2:"金属腐食・塗装軟化を未然回避"}]});case"db_corrosion_intercept_strip":return e({badge:"DB100",stepTag:"無揮発・反応銅LDPE",title:"反応性銅結合ポリマー「コロージョン・インターセプト」脱硫帯",analogy:"油や防錆ガスを一切出さず、接点を黒く錆びさせる硫黄ガスだけを永遠に食べ尽くす化学の盾",accent:"#b45309",accentSoft:"#fef3c7",body:`
          <!-- Left: Zero-Outgassing Reactive Copper LDPE vs Toxic Oil VCI -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ベル研特許 反応性銅ポリマー（左）vs 光学厳禁の一般VCI（右）</text>
            <!-- Left Half: Corrosion Intercept (SAFE) -->
            <rect x="16" y="34" width="192" height="176" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
            <text x="112" y="54" text-anchor="middle" font-size="9.4" font-weight="900" fill="#78350f">✅ Corrosion Intercept</text>
            <!-- Polymer strip with reactive Cu nanoparticles -->
            <rect x="34" y="68" width="156" height="44" rx="6" fill="url(#db100-copper)" stroke="#78350f" stroke-width="1.3"/>
            <text x="112" y="88" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">反応性Cu粒子結合 LDPE</text>
            <text x="112" y="103" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fef3c7">揮発ガス・油分 = 0 μg/g</text>
            <!-- Corrosive gases sucked IN -->
            <line x1="60" y1="146" x2="60" y2="116" stroke="#dc2626" stroke-width="2.2" marker-end="url(#db100-arrRed)"/>
            <line x1="112" y1="146" x2="112" y2="116" stroke="#dc2626" stroke-width="2.2" marker-end="url(#db100-arrRed)"/>
            <line x1="164" y1="146" x2="164" y2="116" stroke="#dc2626" stroke-width="2.2" marker-end="url(#db100-arrRed)"/>
            <text x="112" y="164" text-anchor="middle" font-size="8.6" font-weight="900" fill="#991b1b">H₂S・SO₂・Cl₂・O₃ を吸引固定</text>
            <text x="112" y="182" text-anchor="middle" font-size="8.0" font-weight="800" fill="#15803d">Cu + H₂S → Cu₂S（永久中和）</text>
            <text x="112" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">レンズ曇りゼロ・金接点ピカピカ</text>
            <!-- Right Half: Standard VCI (BAD FOR OPTICS!) -->
            <rect x="218" y="34" width="190" height="176" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="313" y="54" text-anchor="middle" font-size="9.4" font-weight="900" fill="#9f1239">❌ 一般的な気化性防錆(VCI)</text>
            <rect x="242" y="68" width="142" height="44" rx="6" fill="#fda4af" stroke="#e11d48" stroke-width="1.3"/>
            <text x="313" y="88" text-anchor="middle" font-size="8.6" font-weight="900" fill="#881337">アミン・油系 VCI紙</text>
            <text x="313" y="103" text-anchor="middle" font-size="7.6" font-weight="700" fill="#9f1239">防錆ガスを庫内へ放出</text>
            <line x1="274" y1="114" x2="274" y2="146" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db100-arrRed)"/>
            <line x1="352" y1="114" x2="352" y2="146" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db100-arrRed)"/>
            <text x="313" y="166" text-anchor="middle" font-size="8.6" font-weight="900" fill="#be123c">レンズ前玉へ再凝縮！</text>
            <text x="313" y="184" text-anchor="middle" font-size="8.0" font-weight="700" fill="#881337">白い油膜曇り（ヘイズ）発生</text>
            <text x="313" y="199" text-anchor="middle" font-size="7.8" font-weight="700" fill="#881337">光学機器には絶対使用禁止</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">大英博物館・ボストン美術館CAMEO推奨の「無揮発・犠牲銅」技術を採用</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"揮発アウトガス放出","0 μg/g","アミン・シリコーン完全ゼロ","#16a34a")}
            ${t(0,88,112,74,"捕集ガス","H₂S/SO₂/Cl₂","硫化黒変を阻止","#b45309")}
            ${t(122,88,112,74,"交換サイン","赤銅→黒褐","目視で寿命判定","#334155")}
            ${i(0,172,234,82,"カメラ接点への決定的な差","#78350f","#fffbeb")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#78350f">• マウント電子接点の硫化通信エラー防止</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#92400e">• 銀蒸着ミラー・真鍮鏡筒の黒変根絶</text>
          </g>
        `,cards:[{label:"ベル研特許素材",line1:"反応性銅粒子結合LDPEポリマー",line2:"揮発成分ゼロ（レンズ曇りゼロ）"},{label:"化学的メカニズム",line1:"大気ppb級のH₂S・SO₂を優先捕獲",line2:"消費が進むと赤銅→黒褐色へ変色"},{label:"カメラを守る意味",line1:"マウント金接点・電池端子の錆防止",line2:"美術館レベルの長期金属防食保護"}]});default:return null}}function L(f){switch(f){case"db_cobaltfree_hic_card":return e({badge:"DB101",stepTag:"JEDEC / CoCl₂フリー",title:"EU R49/R46・JEDEC準拠 コバルトフリーCuCl₂湿度カード",analogy:"電気もバネも不要！発がん性コバルトを使わずに「茶→青」の色変化だけで湿度を裏付ける化学湿度計",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          <!-- Left: 3-Spot Cobalt-Free HIC Card & Coordination Chemistry -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">3点可逆 塩化銅(CuCl₂) HICカード（40% RH 最適状態の目視例）</text>
            <!-- Aluminum Viewing Card Holder -->
            <rect x="26" y="38" width="152" height="176" rx="10" fill="url(#db101-steel)" stroke="#475569" stroke-width="1.5"/>
            <rect x="38" y="48" width="128" height="156" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="102" y="64" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">COBALT-FREE HIC</text>
            <!-- Spot 30% (Azure = >30% RH) -->
            <circle cx="72" cy="92" r="17" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/>
            <text x="128" y="90" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">30% RH</text>
            <text x="128" y="102" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">青（30%超）</text>
            <!-- Spot 40% (Teal transition = 40% RH Sweet Spot) -->
            <circle cx="72" cy="134" r="17" fill="#0f766e" stroke="#134e4a" stroke-width="1.5"/>
            <text x="128" y="132" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f766e">40% RH</text>
            <text x="128" y="144" text-anchor="middle" font-size="7.6" font-weight="800" fill="#0d9488">青緑（最適！）</text>
            <!-- Spot 50% (Brown = Dry <50% RH) -->
            <circle cx="72" cy="176" r="17" fill="#92400e" stroke="#451a03" stroke-width="1.5"/>
            <text x="128" y="174" text-anchor="middle" font-size="9.4" font-weight="900" fill="#78350f">50% RH</text>
            <text x="128" y="186" text-anchor="middle" font-size="7.6" font-weight="700" fill="#92400e">茶（50%未満）</text>
            <!-- Right Side: Chemistry + Triple Check -->
            <rect x="196" y="42" width="212" height="78" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.4"/>
            <text x="302" y="61" text-anchor="middle" font-size="9.2" font-weight="900" fill="#134e4a">可逆配位水和反応（0 W）</text>
            <text x="302" y="81" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">[CuCl₄]²⁻（茶：乾燥）</text>
            <text x="302" y="96" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">⇅ + 6 H₂O（可逆往復）</text>
            <text x="302" y="111" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284c7">[Cu(H₂O)₆]²⁺（青：湿潤）</text>
            <rect x="196" y="130" width="212" height="84" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="302" y="149" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">トリプル独立クロスチェック体制</text>
            <text x="208" y="168" font-size="8.4" font-weight="700" fill="#0284c7">① 電子式：SHT45 デジタル（DB09）</text>
            <text x="208" y="185" font-size="8.4" font-weight="700" fill="#475569">② 機械式：合成毛髪指針計（DB56）</text>
            <text x="208" y="202" font-size="8.4" font-weight="900" fill="#0f766e">③ 化学式：CuCl₂ HICカード（DB101）</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">発がん懸念の塩化コバルト(CoCl₂)完全ゼロ！欧州REACH＆半導体JEDEC準拠</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"3点判定精度（23°C）","±5% RH","30% / 40% / 50% RH 直読","#0f766e")}
            ${t(0,88,112,74,"消費電力","0 W","停電・故障と無縁","#16a34a")}
            ${t(122,88,112,74,"環境規制","CoCl₂ 0%","EU R49/R46適合","#0284c7")}
            ${i(0,172,234,82,"半導体JEDEC J-STD-033D基準","#134e4a","#f0fdfa")}
            ${r(12,204,210,"CuCl₂式：安全・可逆・何度でも判定",!0)}
            ${r(12,229,210,"旧CoCl₂式：SVHC懸念物質に指定",!1)}
          </g>
        `,cards:[{label:"化学呈色方式",line1:"コバルト完全フリー CuCl₂錯体カード",line2:"30 / 40 / 50% RH の3点可逆変色"},{label:"物理的メリット",line1:"電子故障や針固着と無縁の熱力学原理",line2:"扉を閉めたまま1秒で湿度を裏付け"},{label:"カメラを守る意味",line1:"センサーのドリフト異常を即座に発見",line2:"安全物質のみで機材と人体に無害"}]});case"db_seam_epoxy_hermetic_caulk":return e({badge:"DB102",stepTag:"12辺全周 / 低VOC",title:"庫内12辺全周 低VOCエポキシ／変成シリコーン気密フィレット",analogy:"水族館の水槽の角のように、鉄板溶接の極小ピンホールを12辺すべて塗り潰す完全気密目止め",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Isometric 12-Edge Cube + Magnified Weld Corner Fillet -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">筐体12辺連続シーミング ＆ 溶接コーナー R3 mm フィレット断面</text>
            <!-- Wireframe 12-Edge Isometric Cabinet Highlighting Blue Sealed Edges -->
            <g transform="translate(30, 48)">
              <rect x="34" y="16" width="102" height="136" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="6 3"/>
              <rect x="10" y="36" width="102" height="136" fill="none" stroke="#0ea5e9" stroke-width="3.8"/>
              <line x1="10" y1="36" x2="34" y2="16" stroke="#0284c7" stroke-width="3.4"/>
              <line x1="112" y1="36" x2="136" y2="16" stroke="#0284c7" stroke-width="3.4"/>
              <line x1="10" y1="172" x2="34" y2="152" stroke="#0284c7" stroke-width="3.4"/>
              <line x1="112" y1="172" x2="136" y2="152" stroke="#0284c7" stroke-width="3.4"/>
              <circle cx="10" cy="36" r="4.5" fill="#0284c7"/>
              <circle cx="112" cy="36" r="4.5" fill="#0284c7"/>
              <circle cx="10" cy="172" r="4.5" fill="#0284c7"/>
              <circle cx="112" cy="172" r="4.5" fill="#0284c7"/>
              <text x="72" y="106" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">全12辺</text>
              <text x="72" y="122" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0369a1">8隅三面交点</text>
              <text x="72" y="136" text-anchor="middle" font-size="8.0" font-weight="700" fill="#0369a1">連続シーム封止</text>
            </g>
            <!-- Right Detail: Magnified Weld Seam Corner -->
            <g transform="translate(206, 46)">
              <rect x="0" y="0" width="202" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="101" y="18" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">溶接角 拡大断面（R 3.0 mm）</text>
              <!-- Steel plates meeting at 90 deg -->
              <rect x="26" y="34" width="20" height="106" fill="url(#db102-steel)" stroke="#475569"/>
              <rect x="26" y="120" width="144" height="20" fill="url(#db102-steel)" stroke="#475569"/>
              <!-- Smooth Concave MS-Polymer Fillet sealing pinhole -->
              <path d="M 46 80 L 46 120 L 86 120 Q 54 114 46 80 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
              <!-- Blocked Moisture Arrow from outside corner -->
              <line x1="10" y1="154" x2="36" y2="132" stroke="#e11d48" stroke-width="2.4" marker-end="url(#db102-arrRed)"/>
              <text x="98" y="158" text-anchor="middle" font-size="8.0" font-weight="800" fill="#be123c">20〜100μm溶接針穴リーク遮断</text>
              <text x="128" y="64" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0284c7">脱シロキサン</text>
              <text x="128" y="79" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">低VOCフィレット</text>
              <text x="128" y="96" text-anchor="middle" font-size="7.6" font-weight="700" fill="#16a34a">角の拭き掃除も容易</text>
            </g>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">光学クリーンルーム仕様の無酢酸・脱シロキサン処方でレンズ曇りゼロ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"静的透湿リーク削減","-60% 以上","溶接ピンホール毛細管漏れ封止","#0284c7")}
            ${t(0,88,112,74,"N₂ガス節約","-45%","パージ気密向上","#16a34a")}
            ${t(122,88,112,74,"シロキサン","完全ゼロ","接点曇り防止","#7c3aed")}
            ${i(0,172,234,82,"建築用コーキングとの決定的差","#0c4a6e","#f0f9ff")}
            ${r(12,204,210,"脱シロキサンMS樹脂：光学安全",!0)}
            ${r(12,229,210,"市販シリコーン：酢酸＆白曇り害",!1)}
          </g>
        `,cards:[{label:"気密施工範囲",line1:"SPCC筐体 内側12辺＋8隅完全封止",line2:"R 3 mm凹フィレットでホコリ溜り0"},{label:"材料科学",line1:"無溶剤・脱シロキサン低VOC樹脂",line2:"溶接点間の20μm針穴リーク遮断"},{label:"カメラを守る意味",line1:"停電時の湿度キープ時間を大幅延長",line2:"除湿機の稼働率＆消費電力を削減"}]});case"db_bayonet_mount_parking_dock":return e({badge:"DB103",stepTag:"耐転倒 0.65 G",title:"シリコーン緩衝POMバヨネット垂直レンズパーキングドック",analogy:"単焦点レンズを立てたまま棚を動かしても絶対倒れず、底の通気穴で後玉も乾かす専用台座",accent:"#334155",accentSoft:"#e2e8f0",body:`
          <!-- Left: Vertical Lens Dock Cross-Section with Dry-Air Flow -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">単焦点レンズ垂直ドッキング断面 ＆ 後玉ブリーザー乾燥気流</text>
            <!-- Stylized Upright Prime Lens Silhouette -->
            <rect x="86" y="42" width="84" height="106" rx="8" fill="url(#db103-dark)" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="96" y="48" width="64" height="14" rx="3" fill="url(#db103-glass)" stroke="#0284c7"/>
            <text x="128" y="96" text-anchor="middle" font-size="9.0" font-weight="800" fill="#f8fafc">50mm F1.2 GM</text>
            <text x="128" y="112" text-anchor="middle" font-size="7.8" font-weight="700" fill="#94a3b8">垂直立て置き</text>
            <!-- Rear Mount / Cap sitting inside Dock -->
            <rect x="98" y="148" width="60" height="22" rx="3" fill="url(#db103-steel)" stroke="#475569" stroke-width="1.3"/>
            <!-- Outer POM Guide Collar + Inner Silicone Cushion Ring -->
            <rect x="74" y="142" width="18" height="36" rx="3" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <rect x="164" y="142" width="18" height="36" rx="3" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <rect x="90" y="148" width="8" height="24" rx="2" fill="#0ea5e9"/>
            <rect x="158" y="148" width="8" height="24" rx="2" fill="#0ea5e9"/>
            <!-- Base Plate with Central 20mm Dry-Air Breather Aperture -->
            <rect x="52" y="178" width="58" height="16" rx="3" fill="#334155"/>
            <rect x="146" y="178" width="58" height="16" rx="3" fill="#334155"/>
            <!-- Upward Dry Air Stream through Central Aperture -->
            <line x1="128" y1="218" x2="128" y2="174" stroke="#06b6d4" stroke-width="2.8" marker-end="url(#db103-arrBlue)"/>
            <text x="128" y="232" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0284c7">φ20 mm 後玉乾燥ブリーザー孔（DB22連動）</text>
            <!-- Pins -->
            ${o(173,150,232,74,1,"低摩擦POMガイド環","鏡筒・塗装へ無傷フィット","#334155","start")}
            ${o(162,160,232,126,2,"Shore A 45 シリコーン座","衝撃吸収＆0.65 G耐転倒","#0ea5e9","start")}
            ${o(128,190,232,178,3,"中央乾燥気流ブリーザー","最もカビやすい後玉を通気","#059669","start")}
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"耐転倒水平加速度","0.65 G+","裸立て置き比 2.8倍の安定性","#334155")}
            ${t(0,88,112,74,"収納密度","約 1.8倍","単焦点レンズ最適","#0284c7")}
            ${t(122,88,112,74,"後玉通気","φ20 mm孔","湿気滞留ゼロ","#16a34a")}
            ${i(0,172,234,82,"他クッション部品との役割分担","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#1e293b">• DB23波型／DB59 V字：横置きズーム用</text>
            <text x="14" y="238" font-size="8.6" font-weight="800" fill="#0284c7">• DB103垂直ドック：単焦点高密度縦置</text>
          </g>
        `,cards:[{label:"二層ホールド構造",line1:"自己潤滑POM外輪＋シリコーン内座",line2:"赤色位置合わせ指標ドット付き"},{label:"物理的メリット",line1:"0.65 G引き出し衝撃でも転倒ゼロ",line2:"φ20 mm中央通気孔で後玉防カビ"},{label:"カメラを守る意味",line1:"単焦点レンズの接触・落下事故防止",line2:"限られた棚面積へ1.8倍スマート収納"}]});case"db_leather_strap_hanger_bar":return e({badge:"DB104",stepTag:"天然リネン調湿緩衝",title:"多孔ステンレス革ストラップハンガー ＋ 50% RHリネンスリーブ",analogy:"汗を吸った本革ストラップを吊るして360°通気し、天然リネン布でひび割れも防ぐ専用バー",accent:"#92400e",accentSoft:"#fef3c7",body:`
          <!-- Left: Suspended Perforated Bar + Linen Micro-Climate Buffer -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">360°通気多孔SUS304バー ＆ 天然リネン吸放湿バッファー構造</text>
            <!-- Top Ceiling Brackets -->
            <rect x="52" y="36" width="16" height="44" fill="url(#db104-steel)" stroke="#475569"/>
            <rect x="356" y="36" width="16" height="44" fill="url(#db104-steel)" stroke="#475569"/>
            <!-- Perforated SUS304 Horizontal Pipe -->
            <rect x="44" y="72" width="336" height="22" rx="11" fill="url(#db104-steel)" stroke="#475569" stroke-width="1.5"/>
            <!-- Breathable Natural Linen Sleeve around Center -->
            <rect x="116" y="66" width="192" height="34" rx="8" fill="#d6cfc2" stroke="#92400e" stroke-width="1.6"/>
            <text x="212" y="87" text-anchor="middle" font-size="9.0" font-weight="900" fill="#451a03">無漂白 天然リネン緩衝スリーブ（42〜50% RH）</text>
            <!-- Silicone Spacer Rings -->
            <rect x="102" y="68" width="8" height="30" rx="3" fill="#1e293b"/>
            <rect x="314" y="68" width="8" height="30" rx="3" fill="#1e293b"/>
            <!-- Hanging Leather Camera Straps (Open Loop - Zero Crease!) -->
            <path d="M 152 100 L 152 190 Q 170 206 188 190 L 188 100" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
            <path d="M 236 100 L 236 182 Q 254 198 272 182 L 272 100" fill="none" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
            <!-- Dry Air Circulation Arrows around Leather -->
            <line x1="76" y1="146" x2="134" y2="146" stroke="#06b6d4" stroke-width="2.2" marker-end="url(#db104-arrBlue)"/>
            <line x1="292" y1="146" x2="352" y2="146" stroke="#06b6d4" stroke-width="2.2" marker-end="url(#db104-arrBlue)"/>
            <text x="86" y="134" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0284c7">360°通気</text>
            <text x="86" y="164" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0369a1">汗水分を速乾</text>
            <text x="340" y="134" text-anchor="middle" font-size="8.2" font-weight="800" fill="#16a34a">折り目カビ0</text>
            <text x="340" y="164" text-anchor="middle" font-size="7.8" font-weight="700" fill="#15803d">過乾燥割れ0</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">革コラーゲンの「カビ(&gt;60%)」と「ひび割れ(&lt;30%)」をリネン界面で同時解決</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"リネン界面 調湿緩衝域","42〜50% RH","革の柔軟性を保つ自然ヒステリシス","#92400e")}
            ${t(0,88,112,74,"折り目接触","-85% 削減","吊り下げ開放乾燥","#16a34a")}
            ${t(122,88,112,74,"耐荷重","4.0 kg","SUS304多孔バー","#475569")}
            ${i(0,172,234,82,"本革ストラップ保管の鉄則","#78350f","#fffbeb")}
            ${r(12,204,210,"吊り下げ＋リネン：カビも割れもゼロ",!0)}
            ${r(12,229,210,"丸めて放置：折り目に汗カビ大発生",!1)}
          </g>
        `,cards:[{label:"博物館保存設計",line1:"SUS304 360°多孔通気パイプ",line2:"洗える無漂白100%天然リネン巻"},{label:"物理的メリット",line1:"撮影直後の汗湿気を折り目なく放散",line2:"天然繊維が過乾燥ひび割れを緩衝"},{label:"カメラを守る意味",line1:"本革ストラップ・蛇腹・ケース長寿命",line2:"ボディ吊り環への汗サビ移りを遮断"}]});case"db_shelf_esd_wiper_brush":return e({badge:"DB105",stepTag:"1 MΩ 摺動ESD接地",title:"リン青銅バネ式 引き出し棚ESD連続接地ワイパーブラシ",analogy:"グリスで絶縁されがちなスライド棚を、電車のパンタグラフのように常時アースへ繋ぐ金属ブラシ",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Ball-Bearing Grease Insulation vs Phosphor-Bronze ESD Wiper -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ボールレール油膜絶縁をバイパスする 連続ESDワイパー構造</text>
            <!-- Left: Moving Steel Tray (DB22) -->
            <rect x="20" y="48" width="114" height="148" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
            <text x="77" y="78" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">可動スライド棚</text>
            <text x="77" y="96" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">DB22 トレイ</text>
            <text x="77" y="122" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0284c7">カメラ着脱時の</text>
            <text x="77" y="138" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0284c7">静電気を逃がす</text>
            <!-- Top Path: Ball Bearing Rail (Insulated by EHL Grease!) -->
            <rect x="160" y="54" width="104" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4 2"/>
            <text x="212" y="72" text-anchor="middle" font-size="8.4" font-weight="900" fill="#9f1239">ボールレール DB21</text>
            <text x="212" y="88" text-anchor="middle" font-size="7.8" font-weight="800" fill="#e11d48">EHLグリス膜 &gt;10¹⁰ Ω</text>
            <!-- Bottom Path: Phosphor-Bronze Dual Leaf Wiper + 1MΩ Resistor -->
            <rect x="148" y="136" width="46" height="32" rx="4" fill="#065f46" stroke="#047857" stroke-width="1.4"/>
            <text x="171" y="156" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">1 MΩ</text>
            <path d="M 194 146 Q 238 134 282 148" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M 194 158 Q 238 170 282 156" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
            <circle cx="284" cy="152" r="6" fill="#eab308" stroke="#713f12" stroke-width="1.4"/>
            <line x1="134" y1="152" x2="148" y2="152" stroke="#d97706" stroke-width="3"/>
            <text x="212" y="194" text-anchor="middle" font-size="9.0" font-weight="900" fill="#b45309">リン青銅二股ワイパー ＋ 金めっき摺動接点</text>
            <text x="212" y="210" text-anchor="middle" font-size="8.0" font-weight="700" fill="#78350f">押圧力 0.6 N でピラスター柱へ常時接触（5万回無給油）</text>
            <!-- Right: Grounded Pilaster & ESD Bus -->
            <rect x="290" y="48" width="114" height="148" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="347" y="78" text-anchor="middle" font-size="9.4" font-weight="900" fill="#14532d">接地ピラスター</text>
            <text x="347" y="98" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">DB57 支柱</text>
            <text x="347" y="118" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">→ DB43 ESDバス</text>
            <text x="347" y="146" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">⏚ ソフト除電</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">扉(DB97)＋マット(DB89)＋全3段可動棚(DB105)の切れ目なきEPA環境</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"トレイ散逸接地抵抗","1.0 MΩ","ANSI/ESD S20.20 適正範囲","#d97706")}
            ${t(0,88,112,74,"設置数","全 6 箇所","3段×左右両側","#0284c7")}
            ${t(122,88,112,74,"摺動耐久","50,000回","無給油ドライ接点","#16a34a")}
            ${i(0,172,234,82,"なぜ1 MΩ直列抵抗を入れる？","#78350f","#fffbeb")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#78350f">• 0Ω直結だと急激なスパーク放電が発生</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#92400e">• 1MΩが静電気を穏やかに安全ソフト逃がし</text>
          </g>
        `,cards:[{label:"バネ接点構造",line1:"C5191リン青銅二股リーフ＋金接点",line2:"1 MΩ ESDソフトブリード抵抗内蔵"},{label:"物理的メリット",line1:"ベアリング油膜絶縁を確実にバイパス",line2:"引き出し途中でも100%アース維持"},{label:"カメラを守る意味",line1:"カメラ底面・接点のESD損傷防止",line2:"クリーンルーム同等EPA保護を完成"}]});case"db_interdigital_condensation_strip":return e({badge:"DB106",stepTag:"150μm / 10μL検知",title:"金めっき150 μm櫛歯（インターデジタル）PCB結露・漏水検知帯",analogy:"冷却板から万一落ちた「たった1滴（0.01 mL）の水滴」を瞬時に捕まえて冷却を止める黄金の櫛",accent:"#eab308",accentSoft:"#fef9c3",body:`
          <!-- Left: Interdigital ENIG Comb Electrodes + 10uL Droplet Trigger -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ENIG金めっき 150 μm 櫛歯電極 ＋ AC 1 kHz 無腐食漏水検知回路</text>
            <!-- Emerald PCB Substrate -->
            <rect x="26" y="44" width="268" height="126" rx="8" fill="#065f46" stroke="#047857" stroke-width="1.6"/>
            <!-- Top & Bottom Gold Bus Rails -->
            <rect x="42" y="58" width="236" height="9" rx="2" fill="#facc15"/>
            <rect x="42" y="147" width="236" height="9" rx="2" fill="#facc15"/>
            <!-- Interlocking Comb Fingers -->
            <rect x="54" y="67" width="7" height="66" fill="#facc15"/>
            <rect x="74" y="81" width="7" height="66" fill="#facc15"/>
            <rect x="94" y="67" width="7" height="66" fill="#facc15"/>
            <rect x="114" y="81" width="7" height="66" fill="#facc15"/>
            <rect x="134" y="67" width="7" height="66" fill="#facc15"/>
            <rect x="154" y="81" width="7" height="66" fill="#facc15"/>
            <rect x="174" y="67" width="7" height="66" fill="#facc15"/>
            <rect x="194" y="81" width="7" height="66" fill="#facc15"/>
            <rect x="214" y="67" width="7" height="66" fill="#facc15"/>
            <rect x="234" y="81" width="7" height="66" fill="#facc15"/>
            <rect x="254" y="67" width="7" height="66" fill="#facc15"/>
            <!-- Single 10 uL Stray Water Droplet bridging fingers -->
            <circle cx="147" cy="107" r="22" fill="#38bdf8" fill-opacity="0.72" stroke="#0284c7" stroke-width="2.2"/>
            <text x="147" y="104" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">10 μL</text>
            <text x="147" y="117" text-anchor="middle" font-size="7.4" font-weight="800" fill="#e0f2fe">水滴1粒</text>
            <!-- Right Block: AC Comparator & Auto Cutoff -->
            <line x1="294" y1="107" x2="316" y2="107" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db106-arrRed)"/>
            <rect x="320" y="54" width="90" height="106" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <text x="365" y="76" text-anchor="middle" font-size="8.8" font-weight="900" fill="#9f1239">AC 1kHz</text>
            <text x="365" y="94" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">Z急降下</text>
            <text x="365" y="112" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e11d48">0.2秒検知</text>
            <text x="365" y="132" text-anchor="middle" font-size="7.8" font-weight="700" fill="#881337">TEC即減出力</text>
            <text x="365" y="148" text-anchor="middle" font-size="7.8" font-weight="700" fill="#881337">スマホ通知</text>
            <!-- Bottom annotation -->
            ${o(147,130,74,200,1,"線間 150 μm 櫛歯","絶縁100MΩ→数kΩへ一万倍変化","#0284c7","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">DC印加と違いAC 1 kHz励起のため、濡れても電極が電解腐食せず何度でも動作</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"最小検知水滴体積","10 μL","約0.01 mL の単一水滴を即検知","#d97706")}
            ${t(0,88,112,74,"電極ピッチ","150 μm","ENIG金めっき櫛","#0284c7")}
            ${t(122,88,112,74,"励起方式","AC 1 kHz","電解腐食ゼロ","#16a34a")}
            ${i(0,172,234,82,"配置位置と安全インターロック","#713f12","#fefce8")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#713f12">• DB39ペルチェ冷却板ドレン直下へ設置</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#854d0e">• 庫内床へ垂れる前にTECを自動停止</text>
          </g>
        `,cards:[{label:"高感度電極",line1:"150 μmピッチ ENIG金めっき櫛歯",line2:"DB39ペルチェ受け直下キャッチ配置"},{label:"無腐食センシング",line1:"AC 1 kHz ±0.5V交流励起比較IC",line2:"DC電解腐食ゼロで繰り返し使用可能"},{label:"カメラを守る意味",line1:"たった1滴の異常結露も0.2秒で警報",line2:"庫内水濡れ事故を物理的に過去化"}]});case"db_pem_mno2_ozone_catalyst":return e({badge:"DB107",stepTag:"2025年OMS-2触媒",title:"PEMアノード α-MnO₂／Laドープ 触媒オゾン（O₃→O₂）分解網",analogy:"電気分解でわずかに生まれるゴム劣化の敵「オゾン」を、電力ゼロで純粋な酸素へ戻すナノ触媒網",accent:"#0f766e",accentSoft:"#ccfbf1",body:`
          <!-- Left: Catalytic Ozone Decomposition Reaction across α-MnO2 Mesh -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PEMアノード副生オゾン（O₃）の常温・無電力触媒分解メカニズム</text>
            <!-- Left: PEM Anode Output (trace O3) -->
            <rect x="18" y="48" width="108" height="148" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="72" y="74" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9f1239">PEMアノード側</text>
            <text x="72" y="94" text-anchor="middle" font-size="8.2" font-weight="700" fill="#be123c">DB33/34 副反応</text>
            <circle cx="52" cy="128" r="14" fill="#f43f5e"/>
            <text x="52" y="132" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">O₃</text>
            <circle cx="90" cy="152" r="14" fill="#f43f5e"/>
            <text x="90" y="156" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">O₃</text>
            <text x="72" y="184" text-anchor="middle" font-size="7.8" font-weight="800" fill="#881337">微量オゾン発生</text>
            <!-- Arrow into Catalyst Mesh -->
            <line x1="128" y1="122" x2="154" y2="122" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db107-arrRed)"/>
            <!-- Center: La-doped α-MnO2 (OMS-2) Honeycomb Catalyst Mesh -->
            <rect x="158" y="44" width="108" height="156" rx="8" fill="#0f766e" stroke="#134e4a" stroke-width="1.8"/>
            <text x="212" y="68" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">La-α-MnO₂</text>
            <text x="212" y="84" text-anchor="middle" font-size="8.0" font-weight="700" fill="#99f6e4">八面体分子篩 OMS-2</text>
            <!-- Honeycomb lattice lines -->
            <line x1="172" y1="98" x2="252" y2="98" stroke="#5eead4" stroke-width="1.3"/>
            <line x1="172" y1="122" x2="252" y2="122" stroke="#5eead4" stroke-width="1.3"/>
            <line x1="172" y1="146" x2="252" y2="146" stroke="#5eead4" stroke-width="1.3"/>
            <line x1="192" y1="92" x2="192" y2="162" stroke="#5eead4" stroke-width="1.3"/>
            <line x1="232" y1="92" x2="232" y2="162" stroke="#5eead4" stroke-width="1.3"/>
            <text x="212" y="178" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fde047">酸素空孔サイト</text>
            <text x="212" y="192" text-anchor="middle" font-size="7.8" font-weight="700" fill="#ccfbf1">2 O₃ → 3 O₂</text>
            <!-- Arrow to Clean Chamber -->
            <line x1="268" y1="122" x2="294" y2="122" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db107-arrGreen)"/>
            <!-- Right: Pure O2 to Camera Chamber -->
            <rect x="298" y="48" width="108" height="148" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="352" y="74" text-anchor="middle" font-size="9.2" font-weight="900" fill="#14532d">庫内カメラ側</text>
            <circle cx="332" cy="116" r="13" fill="#16a34a"/>
            <text x="332" y="120" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">O₂</text>
            <circle cx="372" cy="128" r="13" fill="#16a34a"/>
            <text x="372" y="132" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">O₂</text>
            <circle cx="348" cy="156" r="13" fill="#16a34a"/>
            <text x="348" y="160" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">O₂</text>
            <text x="352" y="185" text-anchor="middle" font-size="8.0" font-weight="900" fill="#15803d">出口 O₃ &lt; 1 ppb</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2025年最新OMS-2触媒：吸着飽和せず常温0Wで10年連続オゾン無害化</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"常温オゾン分解効率","99.2%+","40% RH 動作・出口 &lt; 1 ppb","#0f766e")}
            ${t(0,88,112,74,"消費電力","0 W","完全常温触媒反応","#16a34a")}
            ${t(122,88,112,74,"触媒技術","La-OMS-2","2025年最新論文","#0284c7")}
            ${i(0,172,234,82,"なぜカメラにオゾン厳禁？","#9f1239","#fff1f2")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#9f1239">• O₃はグリップゴム二重結合を切断</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• 白化・硬化ひび割れを触媒網で根絶</text>
          </g>
        `,cards:[{label:"2025年ナノ触媒",line1:"Laドープ八面体分子篩 α-MnO₂網",line2:"酸素空孔サイトでO–O結合を即解離"},{label:"物理的メリット",line1:"0 W常温反応・活性炭と違い飽和極少",line2:"出口オゾン濃度1 ppb未満へ抑制"},{label:"カメラを守る意味",line1:"グリップ・ズーム環ゴムの劣化ゼロ",line2:"防塵防滴パッキンの弾力を10年維持"}]});case"db_pem_carbon_gdl_mpl":return e({badge:"DB108",stepTag:"2026年 GDL+MPL",title:"PEMカソード撥水PTFEカーボン拡散層（GDL）＋ 微細孔層（MPL）",analogy:"電気分解膜へ水蒸気を均一に届けつつ、溜まった水玉だけ撥水力で弾き出す2層カーボンろ紙",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Layered PEM + MPL + PTFE Carbon GDL + Kapton Sub-Gasket Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PEM膜〜MPL（超撥水微細孔）〜GDL（レーザー排水溝）積層断面</text>
            <!-- Layer 1: PEM Nafion Membrane (Left) -->
            <rect x="30" y="44" width="32" height="156" rx="3" fill="url(#db108-pem)" stroke="#0284c7" stroke-width="1.4"/>
            <text x="46" y="122" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff" transform="rotate(-90 46 122)">PEM膜 DB33</text>
            <!-- Layer 2: Pt/Ir Catalyst -->
            <rect x="62" y="54" width="14" height="136" fill="#d97706"/>
            <!-- Layer 3: MPL (40um sub-micron hydrophobic PTFE layer) -->
            <rect x="76" y="54" width="22" height="136" fill="#f8fafc" stroke="#0ea5e9" stroke-width="1.4"/>
            <text x="87" y="122" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0369a1" transform="rotate(-90 87 122)">MPL 40μm</text>
            <!-- Layer 4: PTFE Carbon Fiber Paper GDL (220um) with Laser Micro-Channels -->
            <rect x="98" y="54" width="46" height="136" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
            <text x="121" y="122" text-anchor="middle" font-size="8.2" font-weight="900" fill="#e2e8f0" transform="rotate(-90 121 122)">GDL 220μm</text>
            <!-- Kapton Sub-Gasket Top & Bottom Frame -->
            <rect x="62" y="40" width="82" height="14" rx="2" fill="#d97706" stroke="#78350f"/>
            <rect x="62" y="190" width="82" height="14" rx="2" fill="#d97706" stroke="#78350f"/>
            <!-- Water Expulsion & Electron Flow Arrows -->
            <line x1="146" y1="88" x2="196" y2="88" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db108-arrBlue)"/>
            <line x1="146" y1="156" x2="196" y2="156" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db108-arrBlue)"/>
            <!-- Pins -->
            ${o(87,74,218,66,1,"超撥水MPL（50〜200nm孔）","毛細管圧で液水を外へ圧送","#0284c7","start")}
            ${o(121,122,218,122,2,"レーザー排水溝付きGDL","細孔水詰まり(フラッディング)0","#334155","start")}
            ${o(112,197,218,178,3,"カプトン保護サブガスケット","カーボン毛羽の膜貫通短絡防止","#d97706","start")}
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年Catalysts誌最新知見：水蒸気・液水排水・電子伝導の3経路を非干渉分離</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"梅雨高湿時 除湿レート向上","+22%","水フラッディング細孔閉塞を排除","#0284c7")}
            ${t(0,88,112,74,"PTFE撥水角","約 138°","15 wt% PTFE含浸","#0ea5e9")}
            ${t(122,88,112,74,"膜短絡防止","50 μm","カプトン縁保護","#d97706")}
            ${i(0,172,234,82,"MPL＋レーザー溝の効果","#0c4a6e","#f0f9ff")}
            ${r(12,204,210,"MPL有り：水滴を即排出し効率維持",!0)}
            ${r(12,229,210,"無し：液水が孔を塞ぎ除湿が停滞",!1)}
          </g>
        `,cards:[{label:"2026年多層拡散材",line1:"PTFE撥水カーボンペーパー（GDL）",line2:"サブミクロン超撥水微細孔層（MPL）"},{label:"物理的メリット",line1:"毛細管圧勾配で液水フラッディング防止",line2:"カプトン枠が極薄Nafion膜の短絡阻止"},{label:"カメラを守る意味",line1:"梅雨の連続高湿でも除湿パワー低下0",line2:"PEMセルの長寿命と省エネを両立"}]});case"db_mof_rotor_gear_motor":return e({badge:"DB109",stepTag:"0.5 rpm / &lt;10 dBA",title:"0.5 rpm 超静音ブラシレス遊星DCモーター ＋ 光学原点センサー",analogy:"除湿ホイールを「2分で1周」の超スロー無音で回し、噛み込み異常も光センサーで見張る心臓部",accent:"#475569",accentSoft:"#e2e8f0",body:`
          <!-- Left: BLDC + Planetary Gearbox + Optical Home-Index Interrupter -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">可変速BLDC遊星駆動トレーン ＆ 光学スロット回転ロック監視図</text>
            <!-- Stage 1: Brushless DC Motor -->
            <rect x="20" y="76" width="84" height="72" rx="8" fill="url(#db109-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="62" y="106" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">BLDC</text>
            <text x="62" y="124" text-anchor="middle" font-size="7.8" font-weight="700" fill="#94a3b8">ブラシレス</text>
            <text x="62" y="138" text-anchor="middle" font-size="7.6" font-weight="700" fill="#34d399">6万時間寿命</text>
            <!-- Stage 2: Multi-stage Planetary Gearbox -->
            <rect x="106" y="72" width="76" height="80" rx="6" fill="url(#db109-steel)" stroke="#475569" stroke-width="1.5"/>
            <text x="144" y="106" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">多段遊星</text>
            <text x="144" y="122" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0284c7">減速機</text>
            <text x="144" y="138" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">0.3〜0.8 rpm</text>
            <!-- Stage 3: POM Low-Noise Pinion -> Zr-MOF Rotor Rim -->
            <line x1="182" y1="112" x2="210" y2="112" stroke="#475569" stroke-width="5"/>
            <circle cx="228" cy="112" r="20" fill="#f8fafc" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="5 3"/>
            <text x="228" y="115" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0c4a6e">POM</text>
            <!-- Zr-MOF Rotor Wheel Segment -->
            <circle cx="332" cy="112" r="66" fill="url(#db109-mof)" fill-opacity="0.22" stroke="#059669" stroke-width="3.2"/>
            <text x="332" y="106" text-anchor="middle" font-size="9.4" font-weight="900" fill="#065f46">Zr-MOFローター</text>
            <text x="332" y="124" text-anchor="middle" font-size="8.6" font-weight="800" fill="#047857">DB35（0.5 rpm）</text>
            <!-- Optical Slotted Encoder & U-Sensor -->
            <rect x="206" y="156" width="46" height="30" rx="4" fill="#065f46" stroke="#10b981" stroke-width="1.4"/>
            <text x="229" y="174" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">IR光検知</text>
            <line x1="229" y1="132" x2="229" y2="156" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/>
            <!-- Pins -->
            ${o(229,178,108,200,1,"光学ホーム原点監視","ロック異常30秒でヒーター停止","#e11d48","middle")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2025年MDPI Processes論文準拠：湿度負荷連動の最適角速度で消費電力−25%</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"定格最適ローター速度","0.5 rpm","120秒/周（0.3〜0.8可変）","#059669")}
            ${t(0,88,112,74,"運転騒音","&lt; 10 dBA","暗騒音以下・無音","#0284c7")}
            ${t(122,88,112,74,"連続寿命","60,000h+","ブラシ摩耗ゼロ","#334155")}
            ${i(0,172,234,82,"なぜ光学回転監視が重要？","#9f1239","#fff1f2")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#9f1239">• 万一の固着停止時は1点加熱の危険</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• 毎周パルス監視でPTC(DB37)即保護</text>
          </g>
        `,cards:[{label:"静音駆動機構",line1:"BLDCモーター＋多段遊星減速機",line2:"潤滑POM低騒音ヘリカルピニオン"},{label:"物理的メリット",line1:"湿度負荷連動PWM変速で省エネ25%",line2:"赤外線原点監視でローターロック検知"},{label:"カメラを守る意味",line1:"寝室でも気にならない10 dBA無音",line2:"固着過熱を防ぎ10年安全連続稼働"}]});case"db_mof_rotor_sector_seal":return e({badge:"DB110",stepTag:"270°吸着 / 90°再生",title:"低摩擦PTFEフェルト 270°吸着／90°再生 セクター仕切りシール",analogy:"回転除湿ホイールの「冷たい吸湿ゾーン」と「105℃の熱い排気ゾーン」をピタッと分ける耐熱ワイパー",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: 270° Cold Adsorption vs 90° Hot 105°C Regeneration Wheel Seal Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Zr-MOF回転ローター 正面セクター分割 ＆ 弾性PTFEワイパー構造</text>
            <!-- Wheel Centered at (142, 134), r=76 -->
            <!-- 270 deg Cold Adsorption Sector (Blue/Emerald) -->
            <circle cx="142" cy="134" r="76" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
            <!-- 90 deg Top Hot Regeneration Sector (Red/Orange wedge: -135 deg to -45 deg) -->
            <path d="M 142 134 L 88 80 A 76 76 0 0 1 196 80 Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2.0"/>
            <!-- Outer Circumferential PTFE Perimeter Seal Ring -->
            <circle cx="142" cy="134" r="79" fill="none" stroke="#475569" stroke-width="4.5" stroke-dasharray="10 4"/>
            <!-- Two Radial Silicone-Backed PTFE Wiper Blades -->
            <line x1="142" y1="134" x2="88" y2="80" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="142" y1="134" x2="88" y2="80" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="142" y1="134" x2="196" y2="80" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="142" y1="134" x2="196" y2="80" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
            <!-- Central PTFE Hub Seal -->
            <circle cx="142" cy="134" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <text x="142" y="84" text-anchor="middle" font-size="8.6" font-weight="900" fill="#b91c1c">90°再生</text>
            <text x="142" y="96" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">105°C熱風</text>
            <text x="142" y="176" text-anchor="middle" font-size="9.4" font-weight="900" fill="#065f46">270°冷間吸着</text>
            <text x="142" y="191" text-anchor="middle" font-size="7.8" font-weight="700" fill="#047857">庫内湿気キャッチ</text>
            <!-- Right Side Pins -->
            ${o(178,98,250,74,1,"放射PTFEワイパー羽根","105°C熱気の庫内逆流封止","#dc2626","start")}
            ${o(216,134,250,128,2,"外周PTFEリムシール","縁からのバイパス漏れ0%","#475569","start")}
            ${o(150,142,250,182,3,"シリコーン弾性裏打ち","10年摩耗も一定面圧追従","#059669","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">クロスリーク1.2%未満に封じ込め、除湿再生中も庫内温度を常温±0.3°Cに維持</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"セクター間クロスリーク","&lt; 1.2%","熱・湿気キャリーオーバー極小化","#059669")}
            ${t(0,88,112,74,"動摩擦係数","μ ≈ 0.08","純PTFEフェルト","#0284c7")}
            ${t(122,88,112,74,"連続耐熱","260°C","105°C再生に大余裕","#dc2626")}
            ${i(0,172,234,82,"シール品質が左右する庫内温度","#065f46","#ecfdf5")}
            ${r(12,204,210,"弾性PTFEシール：庫内温度±0.3°C",!0)}
            ${r(12,229,210,"隙間漏れ有り：熱風流入で温度上昇",!1)}
          </g>
        `,cards:[{label:"3部位シール構造",line1:"放射ワイパー＋外周リム＋中心ハブ",line2:"純PTFEフェルト＋耐熱シリコーン背材"},{label:"物理的メリット",line1:"動摩擦0.08でモーター負荷を極小化",line2:"10年260万回転の摩耗へ自動追従"},{label:"カメラを守る意味",line1:"105°C再生熱気の庫内漏れ込みゼロ",line2:"レンズグリスに優しい常温除湿維持"}]});default:return null}}function $(f){switch(f){case"db_tec_thermal_expansion_strap":return e({badge:"DB111",stepTag:"OFHC積層銅箔 / ΔCTE",title:"積層OFHC無酸素銅箔 CTE吸収フレキシブル熱膨張ストラップ",analogy:"金属とセラミックの伸び縮み差を柔らかい銅箔の橋で逃がし、ペルチェ素子を20年割らない宇宙技術",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Rigid Clamp Cracking vs Laminated OFHC Copper Flexible Arch -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">アルミ放熱器とセラミックTEC間の熱膨張剪断（ΔCTE）吸収原理</text>
            <!-- Top Block: Ceramic TEC Hot Side (CTE = 7.2 ppm/K) -->
            <rect x="54" y="42" width="316" height="36" rx="6" fill="#f3f0e8" stroke="#64748b" stroke-width="1.5"/>
            <text x="212" y="64" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">ペルチェ Al₂O₃ セラミック面（CTE = 7.2 ppm/K）</text>
            <!-- Middle: 6-Layer Arched 50um OFHC Copper Lamellae -->
            <path d="M 102 78 C 122 104, 122 134, 102 160" fill="none" stroke="#ea580c" stroke-width="3.2"/>
            <path d="M 114 78 C 134 104, 134 134, 114 160" fill="none" stroke="#f97316" stroke-width="2.6"/>
            <path d="M 126 78 C 146 104, 146 134, 126 160" fill="none" stroke="#ea580c" stroke-width="2.6"/>
            <path d="M 298 78 C 278 104, 278 134, 298 160" fill="none" stroke="#ea580c" stroke-width="3.2"/>
            <path d="M 310 78 C 290 104, 290 134, 310 160" fill="none" stroke="#f97316" stroke-width="2.6"/>
            <path d="M 322 78 C 302 104, 302 134, 322 160" fill="none" stroke="#ea580c" stroke-width="2.6"/>
            <!-- Thermal Flow Arrow Down + XY Flex Arrows -->
            <line x1="212" y1="84" x2="212" y2="152" stroke="#dc2626" stroke-width="3.0" marker-end="url(#db111-arrRed)"/>
            <text x="212" y="114" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9a3412">k = 398 W/m・K</text>
            <text x="212" y="130" text-anchor="middle" font-size="8.0" font-weight="800" fill="#c2410c">50μm OFHC箔×6層</text>
            <text x="212" y="144" text-anchor="middle" font-size="7.8" font-weight="700" fill="#16a34a">XY横ズレ剛性 1/80！</text>
            <!-- Bottom Block: Aluminum Heatsink (CTE = 23.1 ppm/K - 3x expansion!) -->
            <rect x="36" y="160" width="352" height="40" rx="6" fill="url(#db111-steel)" stroke="#475569" stroke-width="1.5"/>
            <text x="212" y="184" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">アルミヒートシンク DB40（CTE = 23.1 ppm/K：3倍伸縮！）</text>
            <!-- Expansion arrows left/right -->
            <line x1="88" y1="208" x2="46" y2="208" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db111-arrBlue)"/>
            <line x1="336" y1="208" x2="378" y2="208" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db111-arrBlue)"/>
            <text x="212" y="212" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">← 熱サイクル時の面内伸縮を銅箔アーチが吸収 →</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年TEC信頼性研究準拠：Bi₂Te₃はんだ接合部クラックを防ぎ寿命3倍化</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"剪断応力 低減率","-82%","ΔCTE = 15.9 ppm/K を柔軟吸収","#ea580c")}
            ${t(0,88,112,74,"OFHC熱伝導","398 W/mK","純度99.99%無酸素銅","#dc2626")}
            ${t(122,88,112,74,"総熱抵抗","&lt;0.35 K/W","高効率放熱を維持","#0284c7")}
            ${i(0,172,234,82,"衛星クーラー技術の応用","#9a3412","#fff7ed")}
            ${r(12,204,210,"積層銅箔橋：無応力で20年高寿命",!0)}
            ${r(12,229,210,"剛体直締：熱膨張差で素子割れ",!1)}
          </g>
        `,cards:[{label:"宇宙機サーマル構造",line1:"50 μm OFHC無酸素銅箔×6層アーチ",line2:"両端銀めっき低接触抵抗クランプ"},{label:"物理的メリット",line1:"398 W/mKの高放熱とXY柔軟性を両立",line2:"セラミック対アルミの剪断応力−82%"},{label:"カメラを守る意味",line1:"ペルチェ除湿ブロックの熱疲労寿命3倍",line2:"急激な季節温度変化でも故障ゼロ"}]});case"db_pfasfree_hydrophobic_duct":return e({badge:"DB112",stepTag:"2026年 PFASフリー",title:"EU REACH準拠 PFASフリー超撥水オルガノシラン排気ダクト",analogy:"冬の冷たい排気筒でできた水滴を「ハスの葉のようにコロコロ外へ転がし落とす」脱フッ素ナノ膜",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Left: 10° Downward Sloped Duct with Superhydrophobic Cassie-Baxter Lotus Droplets -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">PFASフリー超撥水オルガノシラン内面（θ &gt; 145°）10°自然排水ダクト</text>
            <!-- Sloped Duct Cross-Section (Left = Cabinet Warm Vapor -> Right = Outdoor Drip Lip) -->
            <polygon points="48,68 334,116 334,174 48,126" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.0"/>
            <!-- Superhydrophobic Organosilane Nano-Liner (Top & Bottom inner wall) -->
            <line x1="48" y1="124" x2="334" y2="172" stroke="#0ea5e9" stroke-width="6.0"/>
            <!-- Rolling Spherical Water Droplets (Contact Angle > 145°) -->
            <circle cx="140" cy="128" r="9.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
            <circle cx="222" cy="142" r="10.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
            <circle cx="304" cy="156" r="11.0" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
            <!-- Falling droplet off drip lip -->
            <circle cx="358" cy="196" r="8.5" fill="#0ea5e9"/>
            <line x1="336" y1="170" x2="356" y2="188" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db112-arrBlue)"/>
            <!-- Hot Vapor Arrow In -->
            <line x1="20" y1="96" x2="96" y2="108" stroke="#ef4444" stroke-width="2.6" marker-end="url(#db112-arrRed)"/>
            <text x="58" y="54" text-anchor="middle" font-size="8.6" font-weight="900" fill="#dc2626">105°C 再生蒸気</text>
            <!-- Magnified Lotus Contact Angle Inset -->
            <rect x="24" y="156" width="166" height="62" rx="7" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.4"/>
            <text x="107" y="172" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0369a1">カシー・バクスター超撥水</text>
            <circle cx="64" cy="194" r="12" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
            <line x1="34" y1="206" x2="100" y2="206" stroke="#334155" stroke-width="2"/>
            <text x="142" y="193" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">θ &gt; 145°</text>
            <text x="142" y="208" text-anchor="middle" font-size="8.0" font-weight="800" fill="#16a34a">転落角 &lt; 8°</text>
            <!-- Slope angle callout -->
            <text x="278" y="88" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0284c7">10°外向き自然排水勾配</text>
            <text x="278" y="102" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0369a1">（転落角8°より急 → 滞留水0）</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年欧州REACH PFAS規制適合：フッ素ゼロで冬季排気結露を完全排出</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"PFASフリー 水接触角","&gt; 145°","ナノシリカ＋オルガノシラン膜","#0ea5e9")}
            ${t(0,88,112,74,"水滴転落角","&lt; 8°","10°傾斜で即滑落","#16a34a")}
            ${t(122,88,112,74,"フッ素含有","0 ppm","EU REACH適合","#7c3aed")}
            ${i(0,172,234,82,"寒冷地・冬期運転の優位性","#0c4a6e","#f0f9ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#0c4a6e">• 排気筒内の水膜滞留・逆流サビを根絶</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#0369a1">• 落ちた水滴はDB72セラミック蒸発器へ</text>
          </g>
        `,cards:[{label:"2026年環境ナノ膜",line1:"完全PFASフリー・オルガノシラン膜",line2:"階層ナノ凹凸によるロータス効果"},{label:"物理的メリット",line1:"水接触角145°超・転落角8°未満",line2:"10°勾配で冬季結露水滴を瞬時滑落"},{label:"カメラを守る意味",line1:"寒冷地の排気口結露逆流をゼロ化",line2:"フッ素ゼロで地球環境にも完全配慮"}]});case"db_filter_dp_mems_sensor":return e({badge:"DB113",stepTag:"SDP33 / ±0.1 Pa",title:"デジタルMEMS差圧センサー（Sensirion SDP33）HEPA実測診断",analogy:"フィルターの前後をチューブで繋ぎ「風の通りにくさ」を0.1 Pa単位で測る科学的な肺活量計",accent:"#06b6d4",accentSoft:"#cffafe",body:`
          <!-- Left: Dual Pitot Tap ΔP = P1 - P2 Diagnostic Schematic -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">HEPA H13前後 差圧 ΔP = P₁ − P₂ リアルタイム実測診断図</text>
            <!-- Air Flow Duct with HEPA H13 Filter DB30 in middle -->
            <rect x="26" y="42" width="372" height="72" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <rect x="184" y="46" width="54" height="64" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
            <text x="211" y="74" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">HEPA</text>
            <text x="211" y="90" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0284c7">DB30</text>
            <!-- Airflow arrows -->
            <line x1="42" y1="78" x2="108" y2="78" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db113-arrBlue)"/>
            <line x1="254" y1="78" x2="368" y2="78" stroke="#06b6d4" stroke-width="2.6" marker-end="url(#db113-arrBlue)"/>
            <text x="142" y="66" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0369a1">上流圧 P₁</text>
            <text x="286" y="66" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0e7490">下流圧 P₂</text>
            <!-- Pitot Sampling Tubes down to Sensirion SDP33 -->
            <polyline points="142,114 142,158 176,158" fill="none" stroke="#0284c7" stroke-width="2.6"/>
            <polyline points="286,114 286,158 248,158" fill="none" stroke="#06b6d4" stroke-width="2.6"/>
            <!-- SDP33 CMOSens Chip -->
            <rect x="176" y="136" width="72" height="46" rx="7" fill="#0f172a" stroke="#06b6d4" stroke-width="1.8"/>
            <text x="212" y="156" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">SDP33</text>
            <text x="212" y="172" text-anchor="middle" font-size="7.8" font-weight="800" fill="#22d3ee">ΔP 0.1 Pa</text>
            <!-- Diagnostic Threshold Bar -->
            <rect x="26" y="196" width="90" height="24" rx="5" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="71" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#9f1239">&lt;4 Pa：外れ漏れ</text>
            <rect x="126" y="196" width="142" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="197" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#14532d">18〜54 Pa：正常（自動風量補償）</text>
            <rect x="278" y="196" width="120" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
            <text x="338" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#92400e">≧55 Pa：交換通知</text>
            <text x="212" y="240" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">タイマー任せを卒業！実測ΔPで「無駄な交換」も「目詰まり放置」もゼロ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"CMOSens® 差圧分解能","±0.1 Pa","±1,500 Pa 広レンジ・ドリフト0","#06b6d4")}
            ${t(0,88,112,74,"新品基準圧損","約 18 Pa","HEPA H13 定格","#16a34a")}
            ${t(122,88,112,74,"交換警報値","55 Pa","PWM自動風量補正","#d97706")}
            ${i(0,172,234,82,"クリーンルームFFU同等の診断","#0e7490","#ecfeff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#0e7490">• 装着忘れのバイパス漏れ(&lt;4 Pa)も検知</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#155e75">• DB115 RFIDと連携し物理＋化学監視</text>
          </g>
        `,cards:[{label:"搭載MEMS",line1:"Sensirion SDP33 熱式差圧計",line2:"前後ピトー管でΔP=P₁−P₂を直測"},{label:"物理的メリット",line1:"経年ゼロ点ドリフトほぼゼロの高精度",line2:"目詰まり進行に応じファン風量自動補正"},{label:"カメラを守る意味",line1:"フィルター未装着・隙間漏れを即発見",line2:"庫内ISOクリーン循環を常時キープ"}]});case"db_fan_silicone_grommets":return e({badge:"DB114",stepTag:"Shore A40 / MPP吸音",title:"シリコーン防振プルピン ＋ マイクロ穿孔ヘルムホルツ吸音筒",analogy:"鉄ネジを柔らかいゴム釘へ替え、無発塵の音の迷路で羽根の風切り音を12 dBA未満へ消す静寂技術",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual Acoustic Defense (Structure-Borne Pin + Air-Borne MPP Helmholtz) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">固体振動遮断（シリコーン宙吊り）＋ 気中騒音吸収（無発塵MPP共鳴）</text>
            <!-- Top Panel: Silicone Dumbbell Pull-Pin Isolation -->
            <rect x="16" y="34" width="392" height="86" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
            <text x="26" y="52" font-size="9.2" font-weight="900" fill="#0c4a6e">① 固体振動の遮断：金属ネジ廃止 → Shore A 40 シリコーン防振プルピン</text>
            <rect x="34" y="64" width="76" height="44" rx="5" fill="#1e293b"/>
            <text x="72" y="90" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">ファン DB31</text>
            <!-- Dumbbell silicone pull-pin -->
            <rect x="110" y="79" width="54" height="14" rx="4" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.3"/>
            <circle cx="116" cy="86" r="10" fill="#0ea5e9" stroke="#0369a1"/>
            <circle cx="158" cy="86" r="10" fill="#0ea5e9" stroke="#0369a1"/>
            <rect x="164" y="64" width="76" height="44" rx="5" fill="url(#db114-steel)" stroke="#475569"/>
            <text x="202" y="90" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">SPCC筐体</text>
            <text x="326" y="80" text-anchor="middle" font-size="9.0" font-weight="900" fill="#16a34a">共振伝達 −22 dB</text>
            <text x="326" y="98" text-anchor="middle" font-size="8.0" font-weight="700" fill="#15803d">固有振動数 f₀ ≈ 18 Hz</text>
            <!-- Bottom Panel: Micro-Perforated Panel (MPP) Helmholtz Cavity -->
            <rect x="16" y="130" width="392" height="92" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
            <text x="26" y="148" font-size="9.2" font-weight="900" fill="#065f46">② 気中風切り音吸収：無発塵マイクロ穿孔（MPP）ヘルムホルツ共鳴層</text>
            <!-- MPP holes + backing air cavity -->
            <rect x="34" y="160" width="186" height="10" fill="#334155"/>
            <rect x="52" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="82" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="112" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="142" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="172" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="198" y="160" width="6" height="10" fill="#ecfdf5"/>
            <rect x="34" y="170" width="186" height="38" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>
            <text x="127" y="193" text-anchor="middle" font-size="8.4" font-weight="800" fill="#047857">背後空気共鳴層 6 mm（孔径 0.5 mm）</text>
            <text x="314" y="178" text-anchor="middle" font-size="9.0" font-weight="900" fill="#059669">2〜4 kHz 羽根音消滅</text>
            <text x="314" y="196" text-anchor="middle" font-size="8.0" font-weight="700" fill="#047857">グラスウール繊維粉 0！</text>
            <text x="212" y="240" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">センサーを汚すスポンジ・繊維吸音材を使わず、寝室設置できる12 dBA未満達成</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"総合ファン動作騒音","&lt; 12 dBA","固体振動−22dB＋MPP吸音","#0284c7")}
            ${t(0,88,112,74,"プルピン硬度","Shore A40","超軟質シリコーン","#0ea5e9")}
            ${t(122,88,112,74,"繊維発塵","完全 0","無繊維アルミMPP","#16a34a")}
            ${i(0,172,234,82,"光学機器向け吸音の条件","#065f46","#ecfdf5")}
            ${r(12,204,210,"MPPヘルムホルツ：無発塵＆長寿命",!0)}
            ${r(12,229,210,"吸音スポンジ：経年粉化でセンサー汚染",!1)}
          </g>
        `,cards:[{label:"二段防音設計",line1:"Shore A 40 シリコーン宙吊りピン×4",line2:"φ0.5mm微細孔 ヘルムホルツ吸音筒"},{label:"物理的メリット",line1:"鋼板への構造共振伝達を−22 dB遮断",line2:"2〜4 kHzの耳障りな風切り音を熱変換"},{label:"カメラを守る意味",line1:"吸音材の粉化ダスト汚染を完全ゼロ化",line2:"寝室・録音室に置ける究極の静けさ"}]});case"db_filter_rfid_lifecycle_tag":return e({badge:"DB115",stepTag:"13.56 MHz RFID",title:"フィルター装着インターロックRFIDタグ ＆ 累積VOC寿命リーダー",analogy:"目に見えない活性炭のガス吸着満タン度を電子タグへ自動記録し、半挿し隙間も防ぐカルテ",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Dual Monitoring (RFID Cumulative VOC + Mechanical Plunger Seating) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ISO 15693 非接触RFIDカルテ書込 ＋ 物理着座インターロック機構</text>
            <!-- Filter Side (Left) -->
            <rect x="22" y="46" width="144" height="164" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
            <text x="94" y="68" text-anchor="middle" font-size="9.4" font-weight="900" fill="#78350f">活性炭/HEPA側 DB30</text>
            <!-- Etched Copper Spiral RFID Coil -->
            <rect x="44" y="82" width="100" height="64" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <rect x="54" y="92" width="80" height="44" rx="4" fill="none" stroke="#ea580c" stroke-width="1.8"/>
            <rect x="64" y="102" width="60" height="24" rx="2" fill="none" stroke="#ea580c" stroke-width="1.6"/>
            <rect x="86" y="108" width="16" height="12" rx="2" fill="#0f172a"/>
            <text x="94" y="164" text-anchor="middle" font-size="8.2" font-weight="900" fill="#92400e">13.56 MHz 無電池タグ</text>
            <text x="94" y="179" text-anchor="middle" font-size="7.6" font-weight="700" fill="#b45309">2 kbit 書き換えEEPROM</text>
            <text x="94" y="194" text-anchor="middle" font-size="7.6" font-weight="700" fill="#b45309">外して清掃しても履歴保持</text>
            <!-- RF Waves + Mechanical Plunger in Middle -->
            <line x1="168" y1="112" x2="234" y2="112" stroke="#d97706" stroke-width="2.6" stroke-dasharray="4 3" marker-end="url(#db115-arrAmber)"/>
            <text x="201" y="100" text-anchor="middle" font-size="8.0" font-weight="900" fill="#b45309">13.56 MHz</text>
            <!-- Mechanical Seating Plunger -->
            <rect x="166" y="166" width="70" height="16" rx="4" fill="#e11d48" stroke="#9f1239"/>
            <text x="201" y="198" text-anchor="middle" font-size="8.0" font-weight="900" fill="#be123c">物理着座SW</text>
            <!-- Cabinet Reader Side (Right) -->
            <rect x="238" y="46" width="166" height="164" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
            <text x="321" y="68" text-anchor="middle" font-size="9.4" font-weight="900" fill="#065f46">筐体側リーダー基板</text>
            <rect x="256" y="84" width="130" height="54" rx="6" fill="#065f46"/>
            <text x="321" y="106" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">SGP41 VOC積算連動</text>
            <text x="321" y="124" text-anchor="middle" font-size="7.8" font-weight="700" fill="#a7f3d0">∫ VOC(t)・Q_air(t) dt</text>
            <text x="321" y="158" text-anchor="middle" font-size="8.2" font-weight="800" fill="#047857">• 純正認証 ＆ 残寿命%算出</text>
            <text x="321" y="176" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">• 半挿しバイパス即時警告</text>
            <text x="321" y="194" text-anchor="middle" font-size="8.0" font-weight="700" fill="#065f46">• Matterアプリへ交換通知</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">DB113（HEPA物理目詰まり）＋ DB115（活性炭化学寿命）の二刀流完全診断</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"非接触RFID 動作周波数","13.56 MHz","ISO 15693・2 kbit 不揮発記録","#d97706")}
            ${t(0,88,112,74,"タグ電源","無電池","カプトン耐熱基材","#16a34a")}
            ${t(122,88,112,74,"半挿し検知","物理SW","バイパス漏れ0","#e11d48")}
            ${i(0,172,234,82,"なぜ差圧だけでは不十分？","#78350f","#fffbeb")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#78350f">• 活性炭のガス飽和は風圧に表れない</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#92400e">• VOC指数積算書込で化学寿命を正確に把握</text>
          </g>
        `,cards:[{label:"スマートタグ機能",line1:"13.56 MHz 無電池EEPROMタグ",line2:"SGP41連動の累積VOC吸着量を記録"},{label:"物理インターロック",line1:"ばね式着座確認プランジャー内蔵",line2:"フィルター浮き・未装着の隙間を防止"},{label:"カメラを守る意味",line1:"活性炭満タン放置によるVOC逆放出0",line2:"清掃脱着しても正しい残寿命を維持"}]});case"db_n2_mems_massflow_filter":return e({badge:"DB116",stepTag:"0.01μm + SFM4300",title:"N₂熱式MEMS質量流量計 ＋ 0.01 μm硼珪酸オイルミスト凝集器",analogy:"窒素配管の目に見えない油霧を99.999%濾し取り、消費リットル数も正確計測する清浄関所",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Two-Stage N2 Inline Purification + Mass-Flow Telemetry -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">光学グレード清浄N₂ライン：0.01 μm凝集濾過 → SFM4300流量積算</text>
            <!-- Raw N2 Cylinder Input -->
            <rect x="18" y="64" width="76" height="72" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="56" y="88" text-anchor="middle" font-size="8.8" font-weight="900" fill="#9f1239">供給 N₂</text>
            <text x="56" y="106" text-anchor="middle" font-size="7.8" font-weight="700" fill="#be123c">配管サビ・</text>
            <text x="56" y="120" text-anchor="middle" font-size="7.8" font-weight="700" fill="#be123c">微量油霧混入</text>
            <line x1="94" y1="100" x2="126" y2="100" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db116-arrRed)"/>
            <!-- Stage 1: 0.01 um Borosilicate Microfiber Coalescing Filter -->
            <rect x="130" y="44" width="110" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="185" y="64" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0c4a6e">0.01 μm 凝集器</text>
            <rect x="150" y="76" width="70" height="76" rx="5" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.4"/>
            <text x="185" y="102" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0369a1">硼珪酸繊維</text>
            <text x="185" y="118" text-anchor="middle" font-size="8.2" font-weight="900" fill="#16a34a">99.999%</text>
            <text x="185" y="134" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">油霧凝集分離</text>
            <rect x="168" y="160" width="34" height="22" rx="4" fill="#d4a137"/>
            <text x="185" y="175" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">油ドレン</text>
            <line x1="240" y1="100" x2="272" y2="100" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db116-arrBlue)"/>
            <!-- Stage 2: Sensirion SFM4300 Thermal MEMS Mass-Flow Sensor -->
            <rect x="276" y="54" width="130" height="128" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="341" y="78" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">SFM4300</text>
            <text x="341" y="96" text-anchor="middle" font-size="8.2" font-weight="800" fill="#38bdf8">熱式MEMS流量計</text>
            <text x="341" y="116" text-anchor="middle" font-size="9.4" font-weight="900" fill="#34d399">0〜20 slm</text>
            <text x="341" y="136" text-anchor="middle" font-size="7.8" font-weight="700" fill="#cbd5e1">温度・圧力自動補正</text>
            <text x="341" y="154" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fde047">→ DB77 電磁弁へ最適制御</text>
            <text x="341" y="170" text-anchor="middle" font-size="7.6" font-weight="700" fill="#94a3b8">N₂ガス消費 −35%節約</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">ISO 8573-1 Class 1（残留油分 &lt;0.003 mg/m³）でレンズ前玉の油膜汚れを根絶</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"油霧・微粒子 捕集効率","99.999%","0.01 μm 硼珪酸コアレッサー","#0284c7")}
            ${t(0,88,112,74,"残留油分","&lt;0.003mg","ISO Class 1 光学級","#16a34a")}
            ${t(122,88,112,74,"N₂流量計測","0〜20 slm","SFM4300 I²C出力","#38bdf8")}
            ${i(0,172,234,82,"省ガス＆ボンベ残量管理","#0c4a6e","#f0f9ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#0c4a6e">• 積算リットル実測でN₂消費を35%削減</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#0369a1">• ボンベ残量予測＆配管リーク自動警報</text>
          </g>
        `,cards:[{label:"0.01 μm清浄化",line1:"硼珪酸マイクロ繊維コアレッサー",line2:"ISO 8573-1 Class 1 光学清浄N₂"},{label:"2026年MEMS計測",line1:"Sensirion SFM4300 熱式質量流量",line2:"温度・大気圧補正済の標準slm直読"},{label:"カメラを守る意味",line1:"配管油霧によるレンズ前玉曇りゼロ",line2:"最小窒素量でパージ完了しコスト削減"}]});case"db_lightning_gdt_mov_ntc":return e({badge:"DB117",stepTag:"IEC 61643-11 / 10kA",title:"3段雷サージ防護モジュール（10 kA GDT ＋ 熱ヒューズMOV ＋ NTC）",analogy:"ゲリラ豪雨の落雷でコンセントから飛び込む1万アンペアの稲妻を3段の防波堤で撃退",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: 3-Stage Cascade AC Lightning Protection Circuit -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">IEC 61643-11 Class III 一次側AC 3段カスケード雷サージ協調保護</text>
            <!-- AC Lightning Input (Left) -->
            <rect x="16" y="64" width="68" height="80" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
            <text x="50" y="88" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9f1239">AC入力</text>
            <text x="50" y="108" text-anchor="middle" font-size="10.4" font-weight="900" fill="#e11d48">⚡10 kA</text>
            <text x="50" y="126" text-anchor="middle" font-size="7.4" font-weight="700" fill="#be123c">8/20 μs波</text>
            <!-- Main Power Line -->
            <line x1="84" y1="90" x2="342" y2="90" stroke="#0f172a" stroke-width="3.0"/>
            <!-- Stage 1: Ceramic GDT (10 kA shunt to PE) -->
            <rect x="100" y="68" width="68" height="44" rx="6" fill="#f3f0e8" stroke="#b45309" stroke-width="1.8"/>
            <text x="134" y="88" text-anchor="middle" font-size="8.8" font-weight="900" fill="#78350f">① GDT</text>
            <text x="134" y="103" text-anchor="middle" font-size="7.4" font-weight="800" fill="#b45309">10 kA放電管</text>
            <line x1="134" y1="112" x2="134" y2="178" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db117-arrGreen)"/>
            <!-- Stage 2: Thermally-Fused ZnO TMOV (<25 ns clamp + anti-fire disconnect) -->
            <rect x="184" y="68" width="76" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="222" y="88" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0c4a6e">② TMOV</text>
            <text x="222" y="103" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0369a1">&lt;25ns+熱切離</text>
            <line x1="222" y1="112" x2="222" y2="178" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db117-arrGreen)"/>
            <!-- Stage 3: NTC Inrush Limiter -->
            <rect x="274" y="68" width="60" height="44" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>
            <text x="304" y="88" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">③ NTC</text>
            <text x="304" y="103" text-anchor="middle" font-size="7.4" font-weight="800" fill="#fde047">突入緩和</text>
            <!-- Protected GaN PSU (Right) -->
            <rect x="344" y="64" width="66" height="80" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="377" y="90" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">GaN電源</text>
            <text x="377" y="108" text-anchor="middle" font-size="8.2" font-weight="900" fill="#15803d">DB41保護</text>
            <text x="377" y="126" text-anchor="middle" font-size="7.6" font-weight="800" fill="#166534">U_p&lt;1.2kV</text>
            <!-- Earth Bus Bar at Bottom -->
            <rect x="102" y="182" width="154" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="179" y="198" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">⏚ 保護アース(PE)へ安全逃がし</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">MOV劣化時の発火を防ぐ一体型温度ヒューズ内蔵（24時間常時通電でも安心）</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"最大雷サージ耐量","10 kA","8/20 μs波（IEC 61643-11 III）","#d97706")}
            ${t(0,88,112,74,"制限電圧 U_p","&lt; 1.2 kV","GaN耐圧以下へ抑制","#16a34a")}
            ${t(122,88,112,74,"TMOV安全","熱切離内蔵","劣化発煙ゼロ","#e11d48")}
            ${i(0,172,234,82,"DB80 TVS保護との役割分担","#78350f","#fffbeb")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#78350f">• DB117：一次AC電源線の誘導雷 10 kA</text>
            <text x="14" y="238" font-size="8.6" font-weight="800" fill="#0284c7">• DB80 ：二次低圧回路の人体静電気</text>
          </g>
        `,cards:[{label:"3段カスケード保護",line1:"10 kAセラミックGDT＋熱ヒューズMOV",line2:"NTC突入電流制限＋速断ヒューズ"},{label:"物理的メリット",line1:"25 ns未満で残留電圧1.2 kV未満クランプ",line2:"バリスタ経年劣化時の発煙・火災を封止"},{label:"カメラを守る意味",line1:"夏の落雷でも充電中バッテリーを保護",line2:"常時コンセント接続の24時間安心稼働"}]});case"db_hardware_watchdog_ic":return e({badge:"DB118",stepTag:"TI TPS3850 / IEC60730",title:"独立電圧監視＆ハードウェア・ウィンドウ・ウォッチドッグIC",analogy:"頭脳マイコンがフリーズしても1.6秒で気づき、ヒーター即遮断＆自動再起動する独立お目付け役",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Left: Window Watchdog Timing Diagram & Hardware Gate-Kill Interlock -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">TI TPS3850 ウィンドウ監視タイミング ＆ ヒーター強制遮断回路</text>
            <!-- Top Panel: Window Timing Chart (Too Early / Valid Window / Too Late) -->
            <rect x="18" y="34" width="388" height="86" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="212" y="51" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">マイコン鼓動パルス(WDI)の許容ウィンドウ（早すぎ・遅すぎ両方異常！）</text>
            <!-- Timeline bars -->
            <rect x="34" y="64" width="90" height="32" rx="4" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="79" y="79" text-anchor="middle" font-size="8.0" font-weight="900" fill="#9f1239">0〜0.2 s 暴走</text>
            <text x="79" y="91" text-anchor="middle" font-size="7.4" font-weight="700" fill="#be123c">早すぎ → RESET</text>
            <rect x="130" y="64" width="164" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="212" y="79" text-anchor="middle" font-size="8.8" font-weight="900" fill="#14532d">正常ウィンドウ 0.2〜1.6 s</text>
            <text x="212" y="91" text-anchor="middle" font-size="7.6" font-weight="700" fill="#15803d">▲ 正常鼓動パルス OK</text>
            <rect x="300" y="64" width="92" height="32" rx="4" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="346" y="79" text-anchor="middle" font-size="8.0" font-weight="900" fill="#9f1239">&gt;1.6 s フリーズ</text>
            <text x="346" y="91" text-anchor="middle" font-size="7.4" font-weight="700" fill="#be123c">無応答 → RESET</text>
            <!-- Bottom Panel: Independent Hardware Gate-Kill Circuit -->
            <rect x="18" y="132" width="114" height="82" rx="8" fill="#0f172a" stroke="#e11d48" stroke-width="1.6"/>
            <text x="75" y="158" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">TPS3850</text>
            <text x="75" y="176" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fda4af">独立発振器＆</text>
            <text x="75" y="191" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fde047">±0.8%電圧監視</text>
            <line x1="132" y1="158" x2="178" y2="158" stroke="#0284c7" stroke-width="2.4" marker-end="url(#db118-arrBlue)"/>
            <line x1="132" y1="190" x2="178" y2="190" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db118-arrRed)"/>
            <rect x="182" y="136" width="224" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="294" y="157" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0c4a6e">① DB13 マイコンを 1.6 秒で自動再起動</text>
            <rect x="182" y="178" width="224" height="36" rx="6" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="294" y="200" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9f1239">② 10μsでPTC/TECゲートを物理LOW遮断</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">IEC 60730 Class B機能安全準拠：ソフト暴走に依存しない絶対安全復旧</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"異常検知・自動復旧時間","1.6 秒以内","独立RC発振ウィンドウ監視","#e11d48")}
            ${t(0,88,112,74,"電圧監視精度","±0.8%","瞬断ブラウンアウト検知","#0284c7")}
            ${t(122,88,112,74,"ゲート遮断","&lt; 10 μs","物理MOSFET強制OFF","#16a34a")}
            ${i(0,172,234,82,"長期留守・旅行時の安心","#881337","#fff1f2")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#881337">• 宇宙線やノイズで固まっても自動復帰</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• 除湿停止やヒーター暴走をハード封殺</text>
          </g>
        `,cards:[{label:"機能安全IC",line1:"TI TPS3850 独立ウィンドウ監視IC",line2:"独立発振器＋±0.8%電圧スーパーバイザ"},{label:"ハードウェア遮断",line1:"早すぎ(暴走)・遅すぎ(固着)を両検知",line2:"異常時は10μsでPTC/TECを物理OFF"},{label:"カメラを守る意味",line1:"長期出張中でもフリーズ放置リスク0",line2:"IEC 60730級の365日無人稼働信頼性"}]});case"db_secure_element_hsm":return e({badge:"DB119",stepTag:"NXP SE050 / EAL6+",title:"耐タンパー・ハードウェア・セキュアエレメント（EAL6+ HSM）",analogy:"指紋鍵やMatter証明書をプロでも絶対盗み出せない「パスポートIC級のチップ金庫」へ隔離",accent:"#7c3aed",accentSoft:"#ede9fe",body:`
          <!-- Left: Hardware Security Vault Isolation Architecture -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">NXP EdgeLock SE050（CC EAL6+）秘密鍵完全隔離アーキテクチャ</text>
            <!-- Left: Main MCU (External World - Untrusted Zone) -->
            <rect x="20" y="48" width="126" height="162" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
            <text x="83" y="72" text-anchor="middle" font-size="9.2" font-weight="900" fill="#334155">メインMCU DB13</text>
            <text x="83" y="92" text-anchor="middle" font-size="8.0" font-weight="700" fill="#475569">Wi-Fi / Thread</text>
            <text x="83" y="108" text-anchor="middle" font-size="8.0" font-weight="700" fill="#475569">Matter 1.4 通信</text>
            <rect x="34" y="126" width="98" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="83" y="146" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0c4a6e">署名・照合要求のみ</text>
            <text x="83" y="182" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">秘密鍵は一切持たない</text>
            <!-- Encrypted I2C Channel -->
            <line x1="146" y1="128" x2="188" y2="128" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#db119-arrPurple)"/>
            <text x="167" y="116" text-anchor="middle" font-size="7.6" font-weight="900" fill="#6d28d9">暗号I²C</text>
            <!-- Right: Tamper-Shielded EAL6+ Vault -->
            <rect x="192" y="42" width="214" height="174" rx="10" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="6 2"/>
            <text x="299" y="64" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">🔒 EdgeLock SE050 金庫</text>
            <text x="299" y="80" text-anchor="middle" font-size="7.8" font-weight="800" fill="#c4b5fd">活性タンパーメッシュ＋光/電圧攻撃検知</text>
            <!-- 3 Protected Key Vaults inside SE050 -->
            <rect x="208" y="92" width="182" height="32" rx="5" fill="#312e81" stroke="#818cf8"/>
            <text x="299" y="112" text-anchor="middle" font-size="8.4" font-weight="900" fill="#e0e7ff">① Matter 1.4 デバイス証明鍵 (DAC)</text>
            <rect x="208" y="130" width="182" height="32" rx="5" fill="#312e81" stroke="#818cf8"/>
            <text x="299" y="150" text-anchor="middle" font-size="8.4" font-weight="900" fill="#fde047">② 指紋認証テンプレート暗号鍵 (DB06)</text>
            <rect x="208" y="168" width="182" height="32" rx="5" fill="#312e81" stroke="#818cf8"/>
            <text x="299" y="188" text-anchor="middle" font-size="8.4" font-weight="900" fill="#34d399">③ FRAM監査ログ ECDSA改ざん防止鍵</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">秘密鍵はチップ外部へ1ビットも出力不可！物理分解プローブ時は自動ロック</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"国際セキュリティ認証","CC EAL6+","パスポート・銀行ICカード級","#7c3aed")}
            ${t(0,88,112,74,"デジタル署名","ECDSA P256","FRAM記録の真正証明","#16a34a")}
            ${t(122,88,112,74,"物理耐タンパー","活性メッシュ","レーザー攻撃検知","#e11d48")}
            ${i(0,172,234,82,"ゼロトラスト防湿庫の価値","#4c1d95","#f5f3ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#4c1d95">• 合鍵複製や不正スマート解錠を封殺</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#6d28d9">• 保険・美術館提出用ログの改ざんゼロ</text>
          </g>
        `,cards:[{label:"ハードウェア暗号金庫",line1:"NXP EdgeLock SE050（CC EAL6+）",line2:"ECC P-256 / AES-256 内部演算"},{label:"物理防御",line1:"秘密鍵のチップ外読み出し物理不可",line2:"活性タンパーメッシュで分解攻撃検知"},{label:"カメラを守る意味",line1:"指紋・IoT遠隔解錠のハッキング防御",line2:"温湿度監査ログに改ざん不能な電子署名"}]});case"db_ups_lfp_lowtemp_heater":return e({badge:"DB120",stepTag:"LFP氷点下予熱 +5°C",title:"停電UPS用 LiFePO₄ 氷点下セルフヒーティング・カプトン薄膜ヒーター",analogy:"真冬の0℃以下で内蔵電池を充電する前に電気毛布のように＋5℃へ温め、金属トゲ劣化を防ぐ保護シート",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Sub-Zero Li-Plating Prevention Control Sequence -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">LiFePO₄ 電池 氷点下リチウム析出防止 3ステップ自動予熱制御</text>
            <!-- Step 1: Freezing Cold (<0°C) -->
            <rect x="18" y="42" width="114" height="106" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
            <text x="75" y="64" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">① 冬季寒冷検知</text>
            <text x="75" y="86" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0284c7">T &lt; 0°C</text>
            <text x="75" y="106" text-anchor="middle" font-size="8.0" font-weight="800" fill="#be123c">充電FET一時遮断</text>
            <text x="75" y="124" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">このまま充電すると</text>
            <text x="75" y="138" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">Liデンドライト析出</text>
            <line x1="132" y1="95" x2="156" y2="95" stroke="#d97706" stroke-width="2.6" marker-end="url(#db120-arrAmber)"/>
            <!-- Step 2: Kapton Film Self-Heating (8W from AC) -->
            <rect x="160" y="42" width="118" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="219" y="64" text-anchor="middle" font-size="9.0" font-weight="900" fill="#78350f">② カプトン薄膜予熱</text>
            <rect x="176" y="76" width="86" height="34" rx="5" fill="#d97706"/>
            <text x="219" y="97" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">8 W 均一加熱</text>
            <text x="219" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">0.25mmポリイミド箔</text>
            <text x="219" y="140" text-anchor="middle" font-size="7.6" font-weight="700" fill="#b45309">60°Cバイメタル保護付</text>
            <line x1="278" y1="95" x2="302" y2="95" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db120-arrGreen)"/>
            <!-- Step 3: Safe Charging Resumed (>= +5°C) -->
            <rect x="306" y="42" width="102" height="106" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="357" y="64" text-anchor="middle" font-size="9.0" font-weight="900" fill="#14532d">③ 安全充電許可</text>
            <text x="357" y="88" text-anchor="middle" font-size="11.0" font-weight="900" fill="#16a34a">≧ +5°C</text>
            <text x="357" y="110" text-anchor="middle" font-size="8.0" font-weight="800" fill="#15803d">定電流充電開始</text>
            <text x="357" y="128" text-anchor="middle" font-size="7.6" font-weight="700" fill="#166534">金属Li析出 0！</text>
            <text x="357" y="142" text-anchor="middle" font-size="7.6" font-weight="700" fill="#166534">寿命10年維持</text>
            <!-- Bottom Graphic: Wrapped Pack Cross-Section -->
            <rect x="26" y="164" width="374" height="52" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="213" y="184" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">電池セル直結NTC ＋ 60°C独立バイメタル保護で過加熱リスクも完全ゼロ</text>
            <text x="213" y="204" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">※予熱には外部AC電源(DB41)のみを使用し、内蔵UPS残量は消費しません</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2025年12月LFP自己発熱研究準拠：寒冷地・無暖房スタジオでもUPS劣化ゼロ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"安全充電 許可しきい値","≧ +5°C","0°C未満充電のLi析出を完全回避","#d97706")}
            ${t(0,88,112,74,"フィルム厚","0.25 mm","カプトンCu-Ni箔","#0284c7")}
            ${t(122,88,112,74,"対応環境","-20°C〜","無暖房ガレージ対応","#16a34a")}
            ${i(0,172,234,82,"寒冷地EVバッテリー技術の応用","#78350f","#fffbeb")}
            ${r(12,204,210,"予熱有：デンドライト短絡ゼロ10年",!0)}
            ${r(12,229,210,"無し：氷点下充電で急激容量劣化",!1)}
          </g>
        `,cards:[{label:"薄膜予熱シート",line1:"0.25 mm カプトン＋エッチング抵抗箔",line2:"DB42 LiFePO₄パック外周へ全面密着"},{label:"物理的メリット",line1:"0°C以下で自動予熱→+5°C到達後充電",line2:"黒鉛負極への金属Li析出・短絡を根絶"},{label:"カメラを守る意味",line1:"真冬の無暖房スタジオでも停電UPS万全",line2:"60°C独立バイメタルで過熱保護も完備"}]});default:return null}}function M(f){switch(f){case"db_zerocross_ssr_heater":return e({badge:"DB121",stepTag:"MOC3063 / 0 dBA",title:"ゼロクロス駆動フォトトライアックSSR（無音・低EMIヒーター制御）",analogy:"交流の波がちょうど0Vを通る瞬間にだけ静かにONし、カチカチ音もノイズもゼロの半導体スイッチ",accent:"#1e293b",accentSoft:"#e2e8f0",body:`
          <!-- Left: AC Sine Wave Zero-Crossing Switching vs Mechanical Relay Arc -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">AC 50/60 Hz ゼロクロス点弧波形（上）vs 従来リレー突入ノイズ（下）</text>
            <!-- Top Waveform: Clean Zero-Cross SSR -->
            <rect x="18" y="34" width="388" height="90" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
            <text x="28" y="52" font-size="9.0" font-weight="900" fill="#14532d">✅ ゼロクロスSSR（MOC3063）：0 V 通過点のみで静かに点弧</text>
            <line x1="34" y1="90" x2="388" y2="90" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
            <!-- Off portion -->
            <path d="M 38 90 Q 62 56 86 90 Q 110 124 134 90" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
            <!-- ON trigger at exact zero crossing x=134 -->
            <circle cx="134" cy="90" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="1.6"/>
            <path d="M 134 90 Q 158 56 182 90 Q 206 124 230 90 Q 254 56 278 90 Q 302 124 326 90" fill="none" stroke="#059669" stroke-width="3.2"/>
            <text x="134" y="114" text-anchor="middle" font-size="7.8" font-weight="900" fill="#15803d">0 V 点弧（EMI極小）</text>
            <text x="358" y="84" text-anchor="middle" font-size="8.4" font-weight="900" fill="#14532d">動作音 0 dBA</text>
            <text x="358" y="99" text-anchor="middle" font-size="7.8" font-weight="700" fill="#15803d">寿命 1億回</text>
            <!-- Bottom Waveform: Random Mechanical Relay Click + Spike -->
            <rect x="18" y="134" width="388" height="84" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="28" y="152" font-size="9.0" font-weight="900" fill="#9f1239">❌ 機械式リレー：ピーク電圧で投入 → 火花アーク・ポップノイズ発生</text>
            <line x1="34" y1="186" x2="388" y2="186" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
            <path d="M 38 186 Q 62 154 86 186 L 106 186 L 108 156 L 114 214 L 122 158 Q 146 154 170 186 Q 194 218 218 186" fill="none" stroke="#e11d48" stroke-width="2.6"/>
            <text x="114" y="150" text-anchor="middle" font-size="7.8" font-weight="900" fill="#e11d48">⚡dV/dtスパイク</text>
            <text x="312" y="178" text-anchor="middle" font-size="8.4" font-weight="900" fill="#be123c">深夜カチッ音 ＋ マイク雑音</text>
            <text x="312" y="196" text-anchor="middle" font-size="7.8" font-weight="700" fill="#9f1239">物理接点摩耗・溶着リスク</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">4,000 Vrms光フォトカプラ絶縁でマイコン側とAC商用電源を完全分離</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"無接点スイッチング寿命","10⁸ 回+","機械リレー比 1,000倍の耐久","#1e293b")}
            ${t(0,88,112,74,"動作切替音","0 dBA","完全無音切替","#16a34a")}
            ${t(122,88,112,74,"フォト絶縁","4.0 kVrms","一次/二次完全分離","#0284c7")}
            ${i(0,172,234,82,"録音スタジオ＆寝室に最適","#0f172a","#f1f5f9")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#0f172a">• 深夜のカチカチ開閉音が完全ゼロ</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#334155">• 音響機器へのポップノイズ混入を根絶</text>
          </g>
        `,cards:[{label:"半導体スイッチ",line1:"MOC3063ゼロクロスフォトトライアック",line2:"600Vパワートライアック＋アルミ放熱板"},{label:"物理的メリット",line1:"AC 0V通過点のみで点弧しEMI極小",line2:"物理接点ゼロで摩耗・溶着故障なし"},{label:"カメラを守る意味",line1:"PTC再生ヒーター(DB37)を1億回無音制御",line2:"音声収録スタジオ内設置でも雑音ゼロ"}]});case"db_pcb_parylene_conformal":return e({badge:"DB122",stepTag:"IPC Class 3 / 25μm",title:"真空蒸着パリレンC（25 μmピンホールゼロ）防湿コンフォーマル被膜",analogy:"気体プラスチックを真空でICの足の下まで密着させ、医療ペースメーカー級の絶対防湿を実現",accent:"#6366f1",accentSoft:"#e0e7ff",body:`
          <!-- Left: Vapor-Deposited Parylene-C vs Liquid Spray Coating Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">真空CVD パリレンC（上：完全均一）vs 液状スプレー塗装（下：塗り残し）</text>
            <!-- Top Panel: Parylene-C Conformal CVD -->
            <rect x="18" y="34" width="388" height="90" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
            <text x="28" y="51" font-size="9.0" font-weight="900" fill="#3730a3">✅ 真空蒸着パリレンC（25 μm）：IC脚下・鋭角エッジも完全均一被覆</text>
            <!-- PCB + IC chip with uniform violet outline -->
            <rect x="38" y="98" width="210" height="16" fill="#065f46"/>
            <rect x="92" y="66" width="102" height="24" rx="2" fill="#1e293b"/>
            <rect x="102" y="90" width="10" height="8" fill="#cbd5e1"/>
            <rect x="174" y="90" width="10" height="8" fill="#cbd5e1"/>
            <!-- Uniform 25um Parylene halo wrapping EVERY corner & underside -->
            <path d="M 38 95 L 98 95 L 98 90 L 89 90 L 89 63 L 197 63 L 197 90 L 188 90 L 188 95 L 248 95" fill="none" stroke="#818cf8" stroke-width="4.2" stroke-linejoin="round"/>
            <text x="328" y="80" text-anchor="middle" font-size="8.6" font-weight="900" fill="#4338ca">ピンホール 0個/cm²</text>
            <text x="328" y="96" text-anchor="middle" font-size="8.0" font-weight="800" fill="#4f46e5">錫ウィスカ・短絡封止</text>
            <text x="328" y="112" text-anchor="middle" font-size="7.6" font-weight="700" fill="#6366f1">365nm UV蛍光検査済</text>
            <!-- Bottom Panel: Liquid Spray Coat (Edge thinning & shadow voids) -->
            <rect x="18" y="134" width="388" height="84" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="28" y="151" font-size="9.0" font-weight="900" fill="#9f1239">❌ 一般スプレー防湿ニス：表面張力で角が薄くなりIC底面に隙間発生</text>
            <rect x="38" y="192" width="210" height="16" fill="#065f46"/>
            <rect x="92" y="162" width="102" height="24" rx="2" fill="#1e293b"/>
            <rect x="102" y="186" width="10" height="6" fill="#cbd5e1"/>
            <rect x="174" y="186" width="10" height="6" fill="#cbd5e1"/>
            <path d="M 38 189 Q 88 189 92 162 L 194 162 Q 198 189 248 189" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="4 2"/>
            <text x="328" y="178" text-anchor="middle" font-size="8.4" font-weight="900" fill="#be123c">エッジ膜薄れ＆隙間空洞</text>
            <text x="328" y="196" text-anchor="middle" font-size="7.8" font-weight="700" fill="#9f1239">高湿排気で銅デンドライト短絡</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">IPC-CC-830C Type XY / IPC-A-610 Class 3 宇宙・医療信頼性基準適合</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"均一CVD蒸着膜厚","25 ± 2 μm","全エッジ・IC底面ピンホール0","#6366f1")}
            ${t(0,88,112,74,"絶縁耐圧","5.5 kV+","220 kV/mm 高耐圧","#0284c7")}
            ${t(122,88,112,74,"透湿率WVTR","1/10〜1/50","従来アクリル比","#16a34a")}
            ${i(0,172,234,82,"365 nm UV全数光学検査","#3730a3","#eef2ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#3730a3">• 蛍光トレーサー配合で膜切れ0保証</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#4f46e5">• 鉛フリーはんだ錫ウィスカ成長を封鎖</text>
          </g>
        `,cards:[{label:"医療・宇宙防湿膜",line1:"IPC-CC-830C Type XY パリレンC",line2:"室温真空CVD気相重合（25 μm均一）"},{label:"物理的メリット",line1:"ピンホール0でデンドライト短絡防止",line2:"従来ニスの1/50の圧倒的低透湿性"},{label:"カメラを守る意味",line1:"高湿排気側でも基板が10年錆びない",line2:"24時間365日の頭脳回路を永久防護"}]});case"db_service_pogo_quick_coupler":return e({badge:"DB123",stepTag:"15分交換 / IP67",title:"密閉磁気ポゴピン診断端子 ＋ IP67ワンタッチエンジン分離カプラー",analogy:"扉を開けずに磁石で健康診断でき、10年後の除湿エンジンもコネクタ1本抜くだけで15分交換",accent:"#eab308",accentSoft:"#fef9c3",body:`
          <!-- Left: Sealed Magnetic Pogo Port + Single-Plug IP67 Bayonet Coupler -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">貫通穴ゼロ磁気診断パッド（上）＋ 12極IP67バヨネット分離カプラー（下）</text>
            <!-- Top Panel: Sealed Magnetic Pogo Diagnostic Port -->
            <rect x="18" y="34" width="388" height="84" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
            <text x="28" y="52" font-size="9.0" font-weight="900" fill="#713f12">① 外部密閉6極金めっき磁気ポゴ診断端子（USB穴なしで気密完全維持）</text>
            <rect x="40" y="62" width="176" height="44" rx="6" fill="#1e293b" stroke="#eab308" stroke-width="1.5"/>
            <circle cx="62" cy="84" r="9" fill="#94a3b8"/>
            <circle cx="88" cy="84" r="5" fill="#facc15"/>
            <circle cx="104" cy="84" r="5" fill="#facc15"/>
            <circle cx="120" cy="84" r="5" fill="#facc15"/>
            <circle cx="136" cy="84" r="5" fill="#facc15"/>
            <circle cx="152" cy="84" r="5" fill="#facc15"/>
            <circle cx="168" cy="84" r="5" fill="#facc15"/>
            <circle cx="194" cy="84" r="9" fill="#94a3b8"/>
            <text x="312" y="79" text-anchor="middle" font-size="8.6" font-weight="900" fill="#854d0e">扉を閉めたまま診断・校正</text>
            <text x="312" y="96" text-anchor="middle" font-size="7.8" font-weight="700" fill="#713f12">両端ネオジム自動整列・エポキシ封止</text>
            <!-- Bottom Panel: 12-Pin Keyed IP67 Quick-Release Engine Coupler -->
            <rect x="18" y="128" width="388" height="90" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="28" y="146" font-size="9.0" font-weight="900" fill="#0c4a6e">② キー付き12極 IP67 ワンタッチ除湿エンジン分離カプラー</text>
            <!-- Left Plug (Cabinet Harness) <-> Right Socket (Modular Engine) -->
            <rect x="38" y="160" width="96" height="44" rx="6" fill="#334155"/>
            <text x="86" y="186" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">筐体ハーネス</text>
            <rect x="134" y="164" width="22" height="36" rx="3" fill="#0ea5e9"/>
            <line x1="160" y1="182" x2="196" y2="182" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db123-arrBlue)"/>
            <rect x="200" y="160" width="100" height="44" rx="6" fill="#0284c7"/>
            <text x="250" y="186" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">除湿エンジン側</text>
            <text x="352" y="176" text-anchor="middle" font-size="8.8" font-weight="900" fill="#16a34a">15分で丸ごと</text>
            <text x="352" y="193" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">新品ユニット換装</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">ハンダ外し不要！DB53サービスフランジ4本ネジ＋本カプラー1本で即交換</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"モジュール換装 所要時間","≤ 15 分","庫内カメラを取り出さず整備可","#d97706")}
            ${t(0,88,112,74,"防水防湿等級","IP67","バヨネットロック","#0284c7")}
            ${t(122,88,112,74,"硬質金めっき","0.76 μm","接触抵抗&lt;10mΩ","#16a34a")}
            ${i(0,172,234,82,"2026年「修理する権利」適合","#713f12","#fefce8")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#713f12">• 使い捨てず20年アップグレード運用</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#854d0e">• 貫通USB穴ゼロで高気密を一切犠牲にせず</text>
          </g>
        `,cards:[{label:"密閉サービス設計",line1:"完全封止6極金めっき磁気ポゴ端子",line2:"12極誤挿入防止キー付きIP67カプラー"},{label:"物理的メリット",line1:"扉を開けずログ診断＆校正アクセス",line2:"はんだ付け不要で15分エンジン交換"},{label:"カメラを守る意味",line1:"10年後の性能劣化を新品へ即リフレッシュ",line2:"修理中も庫内機材を動かさず安全維持"}]});case"db_dry_contact_alarm_relay":return e({badge:"DB124",stepTag:"SPDT Form-C 無電圧",title:"フォト絶縁 無電圧ドライコンタクト警報リレー端子（NO/COM/NC）",analogy:"Wi-Fiやネットが止まっても、スタジオ警備盤やビル管理室へ有線で100%確実に異常を伝える接点",accent:"#10b981",accentSoft:"#d1fae5",body:`
          <!-- Left: Opto-Isolated SPDT Form-C Fail-Safe NC BMS Wiring Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">フォト絶縁 SPDT Form-C 無電圧接点 ＆ フェイルセーフNC警備結線図</text>
            <!-- Left: Drybox Alarm Logic -->
            <rect x="18" y="44" width="112" height="162" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
            <text x="74" y="66" text-anchor="middle" font-size="9.0" font-weight="900" fill="#065f46">異常トリガー(OR)</text>
            <text x="28" y="88" font-size="8.0" font-weight="700" fill="#047857">• 高湿 &gt;55% RH</text>
            <text x="28" y="106" font-size="8.0" font-weight="700" fill="#047857">• 扉開放アラーム</text>
            <text x="28" y="124" font-size="8.0" font-weight="700" fill="#047857">• 衝撃/地震(DB95)</text>
            <text x="28" y="142" font-size="8.0" font-weight="700" fill="#047857">• 漏水検知(DB106)</text>
            <text x="28" y="160" font-size="8.0" font-weight="700" fill="#047857">• 電池H₂ガス(DB63)</text>
            <text x="28" y="178" font-size="8.0" font-weight="700" fill="#047857">• AC停電・故障</text>
            <!-- Center: Opto + SPDT Relay -->
            <line x1="130" y1="124" x2="158" y2="124" stroke="#059669" stroke-width="2.4" marker-end="url(#db124-arrGreen)"/>
            <rect x="162" y="54" width="108" height="140" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <text x="216" y="74" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">無電圧リレー</text>
            <text x="216" y="89" text-anchor="middle" font-size="7.6" font-weight="800" fill="#7c3aed">2.5 kVrms 絶縁</text>
            <!-- 3 Phoenix terminals: NO, COM, NC -->
            <circle cx="246" cy="112" r="7" fill="#10b981" stroke="#064e3b"/>
            <text x="220" y="116" text-anchor="end" font-size="8.6" font-weight="900" fill="#065f46">NO</text>
            <circle cx="246" cy="140" r="7" fill="#eab308" stroke="#713f12"/>
            <text x="220" y="144" text-anchor="end" font-size="8.6" font-weight="900" fill="#854d0e">COM</text>
            <circle cx="246" cy="168" r="7" fill="#e11d48" stroke="#881337"/>
            <text x="220" y="172" text-anchor="end" font-size="8.6" font-weight="900" fill="#9f1239">NC</text>
            <!-- Switch arm connecting COM to NC (Fail-safe!) -->
            <line x1="184" y1="140" x2="239" y2="168" stroke="#e11d48" stroke-width="3.0"/>
            <!-- Right: External Studio BMS / Security Panel -->
            <line x1="253" y1="140" x2="296" y2="140" stroke="#eab308" stroke-width="2.4"/>
            <line x1="253" y1="168" x2="296" y2="168" stroke="#e11d48" stroke-width="2.4"/>
            <rect x="298" y="64" width="110" height="126" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.6"/>
            <text x="353" y="92" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">スタジオ警備盤</text>
            <text x="353" y="110" text-anchor="middle" font-size="8.4" font-weight="800" fill="#34d399">ビル管理 BMS</text>
            <text x="353" y="132" text-anchor="middle" font-size="7.8" font-weight="700" fill="#cbd5e1">PLC / 回転灯</text>
            <text x="353" y="152" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fda4af">断線・停電も</text>
            <text x="353" y="168" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fda4af">NC開放で即発報</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">インターネット回線・Wi-Fiに一切依存しない商業スタジオ・美術館必須インターフェース</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"無電圧接点 出力形式","SPDT Form-C","NO / COM / NC 着脱端子台","#10b981")}
            ${t(0,88,112,74,"絶縁耐圧","2.5 kVrms","相手設備と安全絶縁","#7c3aed")}
            ${t(122,88,112,74,"接点定格","DC 30V 1A","金クラッド微小対応","#d97706")}
            ${i(0,172,234,82,"フェイルセーフNC配線の強み","#065f46","#ecfdf5")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#065f46">• 空き巣が警報線を切断しても即発報</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#047857">• Matter無線通知との二重冗長通報</text>
          </g>
        `,cards:[{label:"産業標準出力",line1:"SPDT Form-C 無電圧ドライコンタクト",line2:"NO/COM/NC 緑色着脱スクリュー端子"},{label:"フェイルセーフ性",line1:"NC常閉配線で断線・停電も即検知",line2:"2.5 kVrms絶縁で他社警備盤へ直結可"},{label:"カメラを守る意味",line1:"ネット障害時も警備室へ確実に通報",line2:"商業スタジオ・美術館・大学研究室対応"}]});case"db_magnetic_side_caddy":return e({badge:"DB125",stepTag:"非穿孔 N52マグネット",title:"非穿孔ネオジム・ラバー被覆マグネット式側面アクセサリーキャディ",analogy:"気密ボディにネジ穴を1つも開けず、ブロワーやレンズ拭きを側面にサッと収納できる磁石ポケット",accent:"#334155",accentSoft:"#e2e8f0",body:`
          <!-- Left: Non-Drill N52 Rubber-Coated Magnet Attachment Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">気密鋼板を無傷に保つ 非穿孔ラバー被覆N52マグネット吸着断面</text>
            <!-- Left: Dry Cabinet Layered Wall (Aerogel + SPCC + ESD Coat - INTACT!) -->
            <rect x="26" y="42" width="38" height="168" fill="#e6eef6" stroke="#94a3b8"/>
            <text x="45" y="126" text-anchor="middle" font-size="8.0" font-weight="800" fill="#475569" transform="rotate(-90 45 126)">エアロゲル DB16</text>
            <rect x="64" y="42" width="20" height="168" fill="url(#db125-steel)" stroke="#475569"/>
            <text x="74" y="126" text-anchor="middle" font-size="7.8" font-weight="900" fill="#0f172a" transform="rotate(-90 74 126)">SPCC DB14</text>
            <rect x="84" y="42" width="7" height="168" fill="#222936"/>
            <!-- Rubber-Coated N52 Neodymium Disc Magnets (Zero Scratch!) -->
            <rect x="91" y="66" width="16" height="32" rx="4" fill="#111827" stroke="#0ea5e9" stroke-width="1.6"/>
            <rect x="91" y="148" width="16" height="32" rx="4" fill="#111827" stroke="#0ea5e9" stroke-width="1.6"/>
            <!-- Steel Side Caddy holding Rocket Blower & Sensor Swabs -->
            <path d="M 107 52 L 107 196 L 210 196 L 210 132 L 200 132 L 200 186 L 117 186 L 117 52 Z" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
            <!-- Stylized Red Blower Bulb + Swab Pack inside Caddy -->
            <ellipse cx="144" cy="156" rx="18" ry="24" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
            <rect x="140" y="102" width="8" height="30" rx="2" fill="#0f172a"/>
            <rect x="168" y="114" width="24" height="70" rx="3" fill="#f1f5f9" stroke="#64748b"/>
            <text x="180" y="152" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0f172a" transform="rotate(-90 180 152)">スワブ</text>
            <!-- Pins -->
            ${o(99,82,240,74,1,"EPDM被覆 N52磁石×4","傷ゼロ・高摩擦 3.5kg保持","#0ea5e9","start")}
            ${o(74,126,240,126,2,"穴あけ・断熱破壊 0箇所","気密＆エアロゲル完全無傷","#16a34a","start")}
            ${o(164,166,240,178,3,"アルコール類を庫外分離","庫内VOC増加＆扉開閉削減","#d97706","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">扉を開けずに1秒でブロワー取得 → 庫内への湿気流入回数も大幅カット</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"非穿孔 垂直耐荷重","3.5 kg","φ22mm EPDM被覆N52磁石×4","#334155")}
            ${t(0,88,112,74,"筐体穴あけ","0 箇所","気密・断熱無傷","#16a34a")}
            ${t(122,88,112,74,"ESD塗装傷","完全ゼロ","0.8mmゴム保護","#0284c7")}
            ${i(0,172,234,82,"なぜクリーナーは庫外収納？","#92400e","#fffbeb")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#92400e">• レンズ洗浄液はVOC蒸気・液漏れ源</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#b45309">• 庫外側面収納で安全と最短動線を両立</text>
          </g>
        `,cards:[{label:"無穿孔マウント",line1:"EPDMラバー完全被覆 N52磁石×4",line2:"高摩擦ゴムで垂直3.5 kgズレ落ちゼロ"},{label:"物理的メリット",line1:"SPCC外壁＆エアロゲル断熱を無傷維持",line2:"レイアウト変更や着脱も工具不要"},{label:"カメラを守る意味",line1:"ブロワー取り出し時の無駄な扉開閉削減",line2:"揮発アルコール洗浄液を庫外へ安全分離"}]});case"db_rear_cord_winder_cleat":return e({badge:"DB126",stepTag:"奥行42mm / 踏損防止",title:"背面50 mm放熱空間内蔵 電源コード巻き取りクリート＆N₂固定具",analogy:"余った長い電源コードや窒素ホースをキャスターで踏み潰さないよう背面へ綺麗に巻き取るフック",accent:"#475569",accentSoft:"#e2e8f0",body:`
          <!-- Left: Rear 50mm Wall Clearance Zone Coordination (DB88 + DB126) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">背面 50 mm 壁バンパー空間（DB88）内 ケーブル＆N₂配管保護断面</text>
            <!-- Building Room Wall (Left) -->
            <rect x="24" y="42" width="46" height="172" fill="url(#db126-hatch)" stroke="#475569" stroke-width="1.5"/>
            <text x="47" y="128" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a" transform="rotate(-90 47 128)">部屋の壁面</text>
            <!-- Protected 50mm Clearance Zone -->
            <rect x="70" y="42" width="128" height="172" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
            <text x="134" y="60" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0369a1">DB88 保護空間 50 mm</text>
            <!-- DB88 Top Bumper touching wall -->
            <rect x="70" y="68" width="128" height="16" rx="4" fill="#334155"/>
            <text x="134" y="80" text-anchor="middle" font-size="7.4" font-weight="800" fill="#ffffff">壁バンパー DB88 (50mm)</text>
            <!-- DB126 Recessed Cord Winder Cleat (42mm depth -> 8mm safe margin!) -->
            <rect x="92" y="102" width="106" height="58" rx="6" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
            <ellipse cx="144" cy="131" rx="34" ry="18" fill="none" stroke="#111827" stroke-width="7"/>
            <text x="144" y="134" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">ACコード 3m巻</text>
            <!-- Blue N2 Strain-Relief Clip (R >= 25mm) -->
            <circle cx="144" cy="184" r="14" fill="none" stroke="#0ea5e9" stroke-width="5"/>
            <text x="144" y="208" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0284c7">N₂管 R≧25mm保持</text>
            <!-- Cabinet Rear Panel (Right) -->
            <rect x="198" y="42" width="52" height="172" rx="4" fill="url(#db126-dark)" stroke="#0f172a"/>
            <text x="224" y="128" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff" transform="rotate(-90 224 128)">防湿庫 背面</text>
            <!-- Safe Margin Callouts -->
            ${o(82,131,272,86,1,"壁との隙間 8 mm確保","コード挟み潰し発熱ゼロ","#16a34a","start")}
            ${o(144,148,272,138,2,"床から浮かせて管理","キャスター(DB86)踏損0","#0284c7","start")}
            ${o(158,184,272,190,3,"N₂配管張力緩和クリップ","引掛け抜け・キンク折れ防止","#d97706","start")}
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">UL94 V-0 難燃PA66-GF30採用で背面放熱気流を妨げず安全配線管理</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"クリート突出奥行","42 mm","DB88 (50mm) 内へ完全収納","#475569")}
            ${t(0,88,112,74,"巻取り容量","最大 3.0 m","余長ACコード収納","#0284c7")}
            ${t(122,88,112,74,"難燃規格","UL94 V-0","絶縁PA66-GF30","#16a34a")}
            ${i(0,172,234,82,"キャスター移動時の重大事故予防","#9f1239","#fff1f2")}
            ${r(12,204,210,"背面巻取有：踏損・トラッキング火災0",!0)}
            ${r(12,229,210,"床垂れ放置：車輪踏み潰し半断線",!1)}
          </g>
        `,cards:[{label:"協調クリアランス",line1:"奥行42 mm（DB88の50mm保護内）",line2:"UL94 V-0 難燃ガラス強化PA66製"},{label:"物理的メリット",line1:"ACコード3 m巻き取り＋N₂管R保持",line2:"壁押し付けによるプラグ根元屈曲ゼロ"},{label:"カメラを守る意味",line1:"移動時のキャスター踏損・漏電火災防止",line2:"背面放熱エアフロー経路もスッキリ確保"}]});case"db_18pct_gray_check_liner":return e({badge:"DB127",stepTag:"反射&lt;0.5% + 18%灰",title:"無反射フロック黒色検品パネル ＋ 着脱式18%中性グレーカード",analogy:"真っ黒なビロード背景でレンズ内の初期カビ・ホコリを星空のように浮かび上がらせる専用検品台",accent:"#334155",accentSoft:"#e2e8f0",body:`
          <!-- Left: Dark-Field Lens Inspection Optics + 18% Gray Card -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Ra97 LED(DB24) × 極低反射暗視野フロック ＆ 18%基準カード連携</text>
            <!-- Top Ra97 5000K Light Bar -->
            <rect x="46" y="34" width="332" height="20" rx="5" fill="#fef3c7" stroke="#eab308" stroke-width="1.4"/>
            <text x="212" y="48" text-anchor="middle" font-size="8.6" font-weight="900" fill="#713f12">DB24 Ra97 5000K 演色LED（フリッカーフリー照射）</text>
            <!-- Left Panel: Ultra-Black Flocked Backdrop (<0.5% reflectance) -->
            <rect x="26" y="68" width="232" height="142" rx="8" fill="#090b0f" stroke="#475569" stroke-width="1.8"/>
            <text x="142" y="88" text-anchor="middle" font-size="9.0" font-weight="900" fill="#94a3b8">無発塵 静電植毛マットブラック（R &lt; 0.5%）</text>
            <!-- Inspected Lens Circle showing tiny dust/fungus clearly in dark field -->
            <circle cx="142" cy="146" r="44" fill="#1e293b" stroke="#38bdf8" stroke-width="2.0"/>
            <circle cx="130" cy="136" r="2.2" fill="#ffffff"/>
            <circle cx="154" cy="144" r="1.8" fill="#fef08a"/>
            <path d="M 142 158 Q 148 152 156 162" fill="none" stroke="#34d399" stroke-width="1.6"/>
            <text x="142" y="202" text-anchor="middle" font-size="8.0" font-weight="800" fill="#38bdf8">微細チリ・クモリ・初期菌糸が一目瞭然！</text>
            <!-- Right Panel: Removable 18% Neutral Gray / WB Card -->
            <rect x="272" y="68" width="128" height="142" rx="8" fill="#777777" stroke="#334155" stroke-width="1.8"/>
            <rect x="284" y="80" width="48" height="26" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="308" y="96" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0f172a">白基準</text>
            <rect x="340" y="80" width="48" height="26" rx="3" fill="#090b0f" stroke="#334155"/>
            <text x="364" y="96" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">黒基準</text>
            <text x="336" y="138" text-anchor="middle" font-size="11.0" font-weight="900" fill="#ffffff">18% GRAY</text>
            <text x="336" y="156" text-anchor="middle" font-size="8.2" font-weight="800" fill="#f1f5f9">L* = 50 / ΔE&lt;1</text>
            <text x="336" y="178" text-anchor="middle" font-size="7.8" font-weight="700" fill="#e2e8f0">マグネット着脱式</text>
            <text x="336" y="194" text-anchor="middle" font-size="7.8" font-weight="700" fill="#e2e8f0">撮影前AWB点検</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">防湿庫を「保管箱」から「プロ修理工房級の光学検品ステーション」へ昇華</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"暗視野フロック 反射率","&lt; 0.5%","99.5%光吸収・無発塵ナイロン植毛","#0f172a")}
            ${t(0,88,112,74,"基準グレー","18.0%","ΔE &lt; 1.0 高精度","#475569")}
            ${t(122,88,112,74,"連携演色灯","Ra97 5000K","DB24直下最適配置","#d97706")}
            ${i(0,172,234,82,"撮影前10秒ルーティン検品","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#1e293b">• レンズの初期曇り・チリを即目視確認</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#475569">• 露出計・カスタムWBのズレを出発前校正</text>
          </g>
        `,cards:[{label:"暗視野光学検品",line1:"反射率0.5%未満の静電植毛黒パネル",line2:"無発塵ナイロン繊維・低VOC接着"},{label:"撮影基準カード",line1:"着脱式18%中性グレー＋白黒パッチ",line2:"分光反射率偏差ΔE 1.0未満の高精度"},{label:"カメラを守る意味",line1:"カビの芽・クモリを早期発見し処置",line2:"プロ現場前の機材点検を防湿庫で完結"}]});case"db_front_kickplate_guard":return e({badge:"DB128",stepTag:"SUS304 + Shore A65",title:"ヘアラインSUS304トウキック板 ＋ EPDMロボット掃除機バンパー",analogy:"毎日のロボット掃除機や三脚の脚の衝突から足元の塗装剥がれと赤錆を守るステンレス装甲",accent:"#64748b",accentSoft:"#e2e8f0",body:`
          <!-- Left: Lower Plinth Impact Protection Cross-Section -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">筐体最下端 2層衝撃吸収アーマー（ロボット掃除機・三脚脚衝突保護）</text>
            <!-- Floor Line -->
            <line x1="20" y1="204" x2="404" y2="204" stroke="#475569" stroke-width="2.2"/>
            <text x="64" y="220" font-size="8.2" font-weight="700" fill="#64748b">スタジオ床面</text>
            <!-- Robot Vacuum Approaching from Left -->
            <rect x="30" y="152" width="96" height="44" rx="18" fill="#1e293b" stroke="#0ea5e9" stroke-width="1.6"/>
            <rect x="64" y="142" width="28" height="12" rx="4" fill="#334155"/>
            <text x="78" y="178" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ffffff">ロボット掃除機</text>
            <line x1="128" y1="174" x2="164" y2="174" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db128-arrRed)"/>
            <!-- Dry Cabinet Lower Plinth (Right) -->
            <rect x="200" y="54" width="186" height="132" rx="6" fill="url(#db128-dark)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="296" y="96" text-anchor="middle" font-size="9.4" font-weight="900" fill="#f8fafc">SPCC筐体 ＋ ESD塗装</text>
            <text x="296" y="114" text-anchor="middle" font-size="8.0" font-weight="700" fill="#94a3b8">DB14 / DB15 完全無傷！</text>
            <!-- Layer 1: Brushed SUS304 1.0mm Kickplate -->
            <rect x="190" y="124" width="12" height="62" rx="2" fill="url(#db128-steel)" stroke="#475569" stroke-width="1.4"/>
            <!-- Layer 2: Shore A 65 EPDM Bumper Strip aligned at 20-55mm height -->
            <rect x="172" y="150" width="18" height="32" rx="5" fill="#111827" stroke="#0284c7" stroke-width="1.6"/>
            <!-- Caster/Leveling Foot underneath -->
            <rect x="236" y="186" width="32" height="18" rx="4" fill="#475569"/>
            <rect x="326" y="186" width="32" height="18" rx="4" fill="#475569"/>
            <!-- Pins -->
            ${o(181,154,108,72,1,"Shore A 65 EPDMバンパー","衝突ピーク荷重 −68%緩和","#0284c7","middle")}
            ${o(196,132,304,152,2,"1.0 mm SUS304装甲板","モップ水拭き・サビ完全防禦","#16a34a","middle")}
            <text x="212" y="240" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">地上20〜55 mmの接触帯をピンポイント装甲し、10年後も新品同様の美観を維持</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"衝突ピーク荷重 緩和率","-68%","Shore A 65 押出EPDMバンパー","#475569")}
            ${t(0,88,112,74,"装甲材質","SUS304","1.0mm ヘアライン","#0284c7")}
            ${t(122,88,112,74,"保護対象","20〜55mm","掃除機・三脚脚帯","#16a34a")}
            ${i(0,172,234,82,"塗装欠け→赤錆の連鎖を断つ","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#1e293b">• 左右コーナーキャップまで一体保護</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#475569">• ノンマーキング配合で相手側も無傷</text>
          </g>
        `,cards:[{label:"2層足元アーマー",line1:"1.0 mm ヘアラインSUS304鋼板",line2:"Shore A 65 EPDM耐衝撃バンパー"},{label:"物理的メリット",line1:"日常衝突の衝撃ピークを68%吸収",line2:"床モップ水拭きによる下端赤錆ゼロ"},{label:"カメラを守る意味",line1:"ESD塗装剥離を防ぎ筐体寿命を20年化",line2:"掃除機やCスタンドと安全に共存"}]});case"db_modular_gang_brackets":return e({badge:"DB129",stepTag:"耐転倒2倍 / 等電位0V",title:"モジュラー複数台連結SUS304耐震金具 ＋ 共通銅等電位アースリンク",analogy:"増設した2台の防湿庫を1つの要塞へ合体させ、地震の転倒限界を2倍にし静電気電位も揃える金具",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual Ganged Cabinets Structural + Equipotential Earth Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">2台並列ギャンギング連結（幅 B → 2B で転倒限界2倍 ＋ 電位差0 V）</text>
            <!-- Cabinet A (Left) -->
            <rect x="44" y="46" width="118" height="154" rx="8" fill="url(#db129-dark)" stroke="#0f172a" stroke-width="1.6"/>
            <text x="103" y="106" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">防湿庫 #1</text>
            <text x="103" y="124" text-anchor="middle" font-size="8.0" font-weight="700" fill="#94a3b8">光学レンズ庫</text>
            <!-- Cabinet B (Right) -->
            <rect x="176" y="46" width="118" height="154" rx="8" fill="url(#db129-dark)" stroke="#0f172a" stroke-width="1.6"/>
            <text x="235" y="106" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">防湿庫 #2</text>
            <text x="235" y="124" text-anchor="middle" font-size="8.0" font-weight="700" fill="#94a3b8">シネマ機材庫</text>
            <!-- Top & Bottom Heavy 3.0mm SUS304 Ganging Brackets bridging #1 and #2 -->
            <rect x="142" y="56" width="54" height="18" rx="3" fill="url(#db129-steel)" stroke="#0284c7" stroke-width="1.8"/>
            <rect x="142" y="172" width="54" height="18" rx="3" fill="url(#db129-steel)" stroke="#0284c7" stroke-width="1.8"/>
            <!-- Common 10 mm² Copper Equipotential Earth Link Bar -->
            <rect x="146" y="138" width="46" height="14" rx="3" fill="url(#db129-copper)" stroke="#16a34a" stroke-width="1.8"/>
            <text x="169" y="148" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">0V 銅リンク</text>
            <!-- Effective Base Width 2B arrow -->
            <line x1="44" y1="212" x2="294" y2="212" stroke="#0284c7" stroke-width="2.2" marker-start="url(#db129-arrBlue)" marker-end="url(#db129-arrBlue)"/>
            <text x="169" y="226" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0c4a6e">実効底面幅 2B → a_crit = g・(2B / 2H) ＝ 2倍！</text>
            <!-- Right Callouts -->
            ${o(196,65,314,72,1,"3mm SUS304金具","地震衝突パウンディング0","#0284c7","start")}
            ${o(192,145,314,142,2,"10mm² 銅等電位バー","筐体間アース差 0V","#16a34a","start")}
            <text x="212" y="242" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">データセンターサーバラック連結思想で2台〜N台を美しく安全に拡張</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"並列2台 転倒限界加速度","2.0 倍向上","実効底面幅2倍化＋剛結一体化","#0284c7")}
            ${t(0,88,112,74,"筐体間電位差","ΔV = 0 V","10mm²純銅リンク","#16a34a")}
            ${t(122,88,112,74,"金具板厚","3.0 mm","SUS304高剛性","#475569")}
            ${i(0,172,234,82,"増設スタジオ機材庫の安全","#0c4a6e","#f0f9ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#0c4a6e">• 隣接箱同士の地震激突を物理阻止</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#0369a1">• 2台間の機材移動時も静電気ショック0</text>
          </g>
        `,cards:[{label:"剛結ギャンギング",line1:"3.0 mm SUS304上下耐震連結金具",line2:"壁面スタッドアンカー兼用ウィング付"},{label:"電気的等電位化",line1:"10 mm² 純銅等電位ボンディングバー",line2:"別系統コンセント間の地絡電位差を0V"},{label:"カメラを守る意味",line1:"増設時の耐震転倒安全率を2倍へ強化",line2:"隣箱の扉開閉振動伝達も抑制"}]});case"db_dfd_iso11469_eco_id":return e({badge:"DB130",stepTag:"EU ESPR / 94.6%循環",title:"EU ESPR 2026 ＆ ISO 11469 素材識別 ＋ 単一工具DfDリサイクル指標",analogy:"20年後に寿命を迎えてもトルクス1本で94.6%を完璧に分別循環できる未来の環境パスポート",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: Digital Product Passport Plate + 94.6% Material Recyclability Breakdown -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">2026年 EU ESPR デジタル製品パスポート ＆ 単一Torx T20 分解設計</text>
            <!-- Left: Laser-Etched Anodized Aluminum DPP Plate -->
            <rect x="20" y="40" width="166" height="174" rx="8" fill="url(#db130-steel)" stroke="#059669" stroke-width="1.8"/>
            <text x="103" y="59" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">EU ESPR 2026 DPP</text>
            <!-- Stylized QR Code Matrix -->
            <rect x="34" y="68" width="54" height="54" rx="4" fill="#0f172a"/>
            <rect x="40" y="74" width="14" height="14" fill="#ffffff"/>
            <rect x="68" y="74" width="14" height="14" fill="#ffffff"/>
            <rect x="40" y="102" width="14" height="14" fill="#ffffff"/>
            <rect x="58" y="92" width="12" height="12" fill="#34d399"/>
            <!-- Single Torx T20 Icon -->
            <circle cx="136" cy="95" r="22" fill="#d4a137" stroke="#78350f" stroke-width="1.5"/>
            <text x="136" y="93" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">Torx</text>
            <text x="136" y="105" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">T20</text>
            <!-- ISO 11469 Polymer Marks -->
            <rect x="30" y="132" width="146" height="22" rx="4" fill="#0f172a"/>
            <text x="103" y="147" text-anchor="middle" font-size="7.8" font-weight="800" fill="#34d399">&gt;PA66-GF30&lt; &gt;EPDM&lt; &gt;POM&lt;</text>
            <rect x="30" y="160" width="146" height="42" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="103" y="177" text-anchor="middle" font-size="8.4" font-weight="900" fill="#14532d">PFAS・CoCl₂・Pb ゼロ</text>
            <text x="103" y="193" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">全130部品 分解手順QR連動</text>
            <!-- Right: Material Separation Bar Chart (Total 94.6% Recyclable) -->
            <rect x="198" y="40" width="208" height="174" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="302" y="60" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">質量ベース高純度リサイクル率 94.6%</text>
            <!-- Bar 1: SPCC Steel & SUS304 -->
            <text x="210" y="84" font-size="8.2" font-weight="800" fill="#334155">鉄・SUS304（64%）</text>
            <rect x="210" y="90" width="176" height="12" rx="3" fill="#e2e8f0"/>
            <rect x="210" y="90" width="150" height="12" rx="3" fill="#475569"/>
            <!-- Bar 2: Low-E Glass & Aluminum -->
            <text x="210" y="118" font-size="8.2" font-weight="800" fill="#0284c7">アルミ・強化ガラス（21%）</text>
            <rect x="210" y="124" width="176" height="12" rx="3" fill="#e2e8f0"/>
            <rect x="210" y="124" width="96" height="12" rx="3" fill="#0284c7"/>
            <!-- Bar 3: Copper / PCB / Single Polymers -->
            <text x="210" y="152" font-size="8.2" font-weight="800" fill="#059669">純銅・ISO単一樹脂（9.6%）</text>
            <rect x="210" y="158" width="176" height="12" rx="3" fill="#e2e8f0"/>
            <rect x="210" y="158" width="56" height="12" rx="3" fill="#10b981"/>
            <!-- Bottom summary pill -->
            <rect x="210" y="180" width="184" height="24" rx="5" fill="#ecfdf5" stroke="#059669"/>
            <text x="302" y="196" text-anchor="middle" font-size="8.2" font-weight="900" fill="#065f46">主要締結90%+をTorx T20へ統一</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">カメラ資産を20年守ったその先まで地球環境へ責任を持つサーキュラー設計</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"質量ベース 資源循環率","94.6%","単一素材高純度マテリアル回収","#059669")}
            ${t(0,88,112,74,"標準分解工具","Torx T20","90%以上締結統一","#d97706")}
            ${t(122,88,112,74,"素材識別","ISO 11469","全樹脂レーザー刻印","#0284c7")}
            ${i(0,172,234,82,"2026年 欧州ESPR先取り実装","#065f46","#ecfdf5")}
            ${r(12,204,210,"DfD設計：20年修理＆94.6%循環",!0)}
            ${r(12,229,210,"接着固定家電：分別不可で埋立廃棄",!1)}
          </g>
        `,cards:[{label:"2026年環境規格",line1:"EU ESPR デジタル製品パスポートQR",line2:"ISO 11469 全樹脂素材レーザー刻印"},{label:"分解容易性(DfD)",line1:"主要締結をSUS304 Torx T20へ統一",line2:"不可逆接着を排除し94.6%資源循環"},{label:"カメラを守る意味",line1:"部品調達・長期修理の透明性を保証",line2:"有害物質ゼロ(PFAS/CoCl₂フリー)安心"}]});default:return null}}function T(f){switch(f){case"db_spd_smart_sunshield_glass":return e({badge:"DB131",stepTag:"2026年 SPD調光98%",title:"美術館級 90 μm SPD電子調光サンシールド・プライバシーガラス膜",analogy:"人がいない時はサングラスのように光を98%遮り、近づくと0.5秒で透明になる電子調光膜",accent:"#312e81",accentSoft:"#e0e7ff",body:`
          <!-- Left: SPD Suspended Particle Alignment (Dark Standby vs Clear Viewing) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">90 μm 浮遊粒子デバイス（SPD）2状態光学スイッチング原理</text>
            <!-- Top Panel: Dark Standby (0V Random Orientation -> Blocks 98% Visible & 99% UV!) -->
            <rect x="18" y="34" width="388" height="86" rx="8" fill="#1e1b4b" stroke="#4338ca" stroke-width="1.6"/>
            <text x="28" y="52" font-size="9.0" font-weight="900" fill="#e0e7ff">① 待機暗黒モード（0 V無通電）：ナノ棒状粒子がランダム配向</text>
            <line x1="28" y1="84" x2="108" y2="84" stroke="#facc15" stroke-width="2.6" marker-end="url(#db131-arrAmber)"/>
            <rect x="114" y="60" width="96" height="48" rx="4" fill="#312e81" stroke="#818cf8" stroke-width="1.4"/>
            <!-- Randomly tilted particles blocking light -->
            <line x1="126" y1="70" x2="144" y2="96" stroke="#c4b5fd" stroke-width="2.6"/>
            <line x1="150" y1="98" x2="168" y2="68" stroke="#c4b5fd" stroke-width="2.6"/>
            <line x1="174" y1="72" x2="196" y2="92" stroke="#c4b5fd" stroke-width="2.6"/>
            <text x="304" y="79" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fde047">可視光 98% ＆ UV 99% 遮断</text>
            <text x="304" y="98" text-anchor="middle" font-size="8.0" font-weight="700" fill="#c4b5fd">温室加熱ゼロ・外から中身を隠匿</text>
            <!-- Bottom Panel: Clear Viewing (AC Aligned -> Instant Clear in <0.5s!) -->
            <rect x="18" y="130" width="388" height="88" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="28" y="148" font-size="9.0" font-weight="900" fill="#0c4a6e">② 接近クリアモード（DB134レーダー連動）：電界で粒子が一斉整列</text>
            <line x1="28" y1="182" x2="252" y2="182" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db131-arrBlue)"/>
            <rect x="114" y="158" width="96" height="48" rx="4" fill="#ffffff" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.4"/>
            <!-- Horizontally aligned particles letting light pass -->
            <line x1="126" y1="170" x2="150" y2="170" stroke="#4338ca" stroke-width="2.2"/>
            <line x1="168" y1="170" x2="192" y2="170" stroke="#4338ca" stroke-width="2.2"/>
            <line x1="126" y1="194" x2="150" y2="194" stroke="#4338ca" stroke-width="2.2"/>
            <line x1="168" y1="194" x2="192" y2="194" stroke="#4338ca" stroke-width="2.2"/>
            <text x="328" y="177" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0369a1">&lt; 0.5 秒で瞬時クリア</text>
            <text x="328" y="196" text-anchor="middle" font-size="8.0" font-weight="700" fill="#0c4a6e">累計ルクス・アワー記録</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">停電時は無通電で自動暗黒（フェイルセーフ遮光＋盗難視線ガード）</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"暗黒待機 遮光率","98% / 99%","可視光98%・紫外線UV99%遮断","#312e81")}
            ${t(0,88,112,74,"SPD膜厚","90 μm","PET封入光学層","#0284c7")}
            ${t(122,88,112,74,"切替応答","&lt; 0.5 秒","DB134レーダー連動","#7c3aed")}
            ${i(0,172,234,82,"2026年 美術館展示ケース技術","#1e1b4b","#eef2ff")}
            <text x="14" y="216" font-size="8.6" font-weight="800" fill="#1e1b4b">• 直射日光による庫内温室加熱を遮断</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#4338ca">• ヴィンテージ革・レンズ鏡筒の日焼け0</text>
          </g>
        `,cards:[{label:"美術館スマート硝子",line1:"90 μm SPD浮遊粒子電子調光層",line2:"無通電時はフェイルセーフ暗黒遮光"},{label:"物理的メリット",line1:"UV99%＆可視光98%遮断で退色ゼロ",line2:"0.5秒切替＋美術館基準lx・h積算"},{label:"カメラを守る意味",line1:"日差し温室効果と盗難視線を同時遮断",line2:"鑑賞したい時だけ美しくクリア表示"}]});case"db_compression_pull_latch":return e({badge:"DB132",stepTag:"軸引込 +6.0 mm",title:"バイズアクション軸方向＋6 mm引き込み気密コンプレッションラッチ",analogy:"潜水艦ハッチのようにレバー90°回転で扉を＋6 mm奥へ引き寄せ、ガタも漏れも完全封止",accent:"#475569",accentSoft:"#e2e8f0",body:`
          <!-- Left: 90° Helical Cam Axial Pull-Down +6mm Gasket Preload Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Southco E3 バイズアクション 2段階動作（掛止 → ＋6 mm 軸方向圧縮）</text>
            <!-- Step 1: First 45° Latch Engagement -->
            <rect x="18" y="36" width="186" height="172" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
            <text x="111" y="56" text-anchor="middle" font-size="9.2" font-weight="900" fill="#334155">① 前半45°：爪が枠裏へ係合</text>
            <rect x="34" y="76" width="24" height="82" fill="url(#db132-steel)" stroke="#475569"/>
            <rect x="58" y="88" width="18" height="58" rx="4" fill="#111827"/>
            <rect x="76" y="76" width="22" height="82" fill="#334155"/>
            <rect x="98" y="106" width="66" height="22" rx="3" fill="#475569"/>
            <text x="111" y="178" text-anchor="middle" font-size="8.0" font-weight="700" fill="#64748b">パッキン軽接触（初期状態）</text>
            <text x="111" y="194" text-anchor="middle" font-size="7.8" font-weight="700" fill="#94a3b8">一般カム錠はここで終了</text>
            <!-- Arrow -->
            <line x1="206" y1="122" x2="226" y2="122" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db132-arrBlue)"/>
            <!-- Step 2: Second 45° Helical Pull-Down (+6 mm Axial Compression!) -->
            <rect x="230" y="36" width="176" height="172" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
            <text x="318" y="56" text-anchor="middle" font-size="9.2" font-weight="900" fill="#14532d">② 後半45°：＋6 mm 強力圧縮！</text>
            <rect x="246" y="76" width="24" height="82" fill="url(#db132-steel)" stroke="#475569"/>
            <rect x="270" y="84" width="10" height="66" rx="3" fill="#16a34a"/>
            <rect x="280" y="76" width="22" height="82" fill="#334155"/>
            <rect x="302" y="106" width="56" height="22" rx="3" fill="#0f172a"/>
            <line x1="362" y1="117" x2="318" y2="117" stroke="#e11d48" stroke-width="2.8" marker-end="url(#db132-arrRed)"/>
            <text x="318" y="176" text-anchor="middle" font-size="8.4" font-weight="900" fill="#15803d">軸方向引込 ＋6.0 mm</text>
            <text x="318" y="193" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">IP65気密・振動ビビり 0！</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">真鍮調整ナットで経年パッキン摩耗も再圧縮補正・N₂正圧パージ押し戻しゼロ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"軸方向パッキン引込量","+6.0 mm","螺旋バイズアクション・カム機構","#334155")}
            ${t(0,88,112,74,"振動ビビり","0 μm","常時圧縮与圧保持","#16a34a")}
            ${t(122,88,112,74,"経年補正","真鍮ナット","引込代を自在再調整","#d97706")}
            ${i(0,172,234,82,"圧縮ラッチ vs 単純カム錠","#1e293b","#f8fafc")}
            ${r(12,204,210,"圧縮ラッチ：＋6mm引込で完全密閉",!0)}
            ${r(12,229,210,"単純カム錠：引掛のみで気密圧不足",!1)}
          </g>
        `,cards:[{label:"螺旋圧縮メカニズム",line1:"90°回転で爪掛止＋6.0 mm軸引込",line2:"SUS304埋込ベゼル＋開閉状態ドット"},{label:"物理的メリット",line1:"EPDM(DB04)と自己修復(DB142)均一圧縮",line2:"N₂正圧パージや地震振動で隙間ゼロ"},{label:"カメラを守る意味",line1:"梅雨極湿期や長期不在時の絶対気密",line2:"スピーカー近接の扉共振ビビりも根絶"}]});case"db_ble6_channel_sounding_ant":return e({badge:"DB133",stepTag:"Bluetooth 6.0 / ±20cm",title:"Bluetooth 6.0/6.3 チャネルサウンディング近接ハンズフリー解錠",analogy:"両手にカメラを抱えて近づくだけで±20 cm精度で安全自動解錠し、リレー盗難も防ぐ2026年測距",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual-Method PBR + RTT Distance Bounding Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Bluetooth Core 6.0 / 6.3 精密測距（PBR位相差 ＋ 光速RTT防犯検証）</text>
            <!-- Left: Dry Cabinet Dual Orthogonal Antennas -->
            <rect x="20" y="54" width="110" height="148" rx="8" fill="#0f172a" stroke="#0284c7" stroke-width="1.8"/>
            <text x="75" y="78" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">防湿庫 SoC</text>
            <text x="75" y="96" text-anchor="middle" font-size="8.0" font-weight="800" fill="#38bdf8">nRF54L/H 級</text>
            <rect x="34" y="112" width="32" height="12" rx="2" fill="#f3f0e8"/>
            <rect x="86" y="112" width="12" height="32" rx="2" fill="#f3f0e8"/>
            <text x="75" y="164" text-anchor="middle" font-size="7.8" font-weight="700" fill="#cbd5e1">直交2軸アンテナ</text>
            <text x="75" y="182" text-anchor="middle" font-size="7.8" font-weight="800" fill="#34d399">DB119 SE050連携</text>
            <!-- Middle: 72ch PBR Phase Waves + RTT Round Trip -->
            <path d="M 134 94 Q 160 72 186 94 T 238 94 T 288 94" fill="none" stroke="#0284c7" stroke-width="2.6"/>
            <text x="212" y="74" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0369a1">① 72ch PBR位相差：±20 cm測距</text>
            <line x1="136" y1="146" x2="286" y2="146" stroke="#16a34a" stroke-width="2.2" marker-end="url(#db133-arrGreen)"/>
            <line x1="286" y1="162" x2="136" y2="162" stroke="#16a34a" stroke-width="2.2" marker-end="url(#db133-arrGreen)"/>
            <text x="212" y="138" text-anchor="middle" font-size="8.4" font-weight="900" fill="#15803d">② 光速RTT往復時間検証</text>
            <text x="212" y="182" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">電波中継リレー攻撃をns単位で遮断</text>
            <!-- Right: Photographer's Smartphone at 0.8 m -->
            <rect x="294" y="54" width="110" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
            <text x="349" y="80" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0c4a6e">持ち主スマホ</text>
            <text x="349" y="106" text-anchor="middle" font-size="11.0" font-weight="900" fill="#0284c7">0.8 m 接近</text>
            <rect x="308" y="122" width="82" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
            <text x="349" y="142" text-anchor="middle" font-size="8.6" font-weight="900" fill="#14532d">🔓 自動解錠</text>
            <text x="349" y="176" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">両手にカメラでも</text>
            <text x="349" y="190" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">触れずに即開扉</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">従来の誤差±3m RSSIを過去化！専用UWBチップ不要で超低消費電力測距</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"チャネルサウンディング精度","±20 cm","72チャネルPBR＋RTT距離保証","#0284c7")}
            ${t(0,88,112,74,"リレー攻撃","100%防御","光速RTT時間検証","#16a34a")}
            ${t(122,88,112,74,"対応規格","BT 6.0/6.3","2026年最新BLE","#7c3aed")}
            ${i(0,172,234,82,"旧RSSI測距との決定的な差","#0c4a6e","#f0f9ff")}
            ${r(12,204,210,"BT6.0 CS：±20cm安全近接解錠",!0)}
            ${r(12,229,210,"旧RSSI：±3m誤差で別室誤解錠",!1)}
          </g>
        `,cards:[{label:"2026年最新測距",line1:"Bluetooth Core 6.0/6.3 準拠SoC",line2:"直交2軸アンテナで反射誤差を補正"},{label:"二重安全検証",line1:"PBR位相差で±20 cmの正確な距離算出",line2:"光速RTTで中継リレー盗難を物理遮断"},{label:"カメラを守る意味",line1:"両手に望遠レンズでも置かずに即開扉",line2:"離れた瞬間に自動施錠し忘れ物防止"}]});case"db_60ghz_mmwave_presence_radar":return e({badge:"DB134",stepTag:"60GHz AiP / &lt;10ms",title:"60 GHz MIMO AiPミリ波接近・在室レーダー（完全カメラレス）",analogy:"カメラを一切使わず真っ暗闇でも2.7 cm精度で人の接近を感じ、調光ガラスと照明を自動起動",accent:"#6366f1",accentSoft:"#e0e7ff",body:`
          <!-- Left: 60 GHz FMCW Radar Cone + Privacy-Safe Local Edge AI -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">60 GHz 1T3R MIMO AiP ミリ波FMCWレーダー接近検知フロー</text>
            <!-- Left: 6x23mm AiP Module -->
            <rect x="20" y="68" width="102" height="114" rx="8" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.8"/>
            <text x="71" y="92" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">60 GHz AiP</text>
            <text x="71" y="109" text-anchor="middle" font-size="7.8" font-weight="800" fill="#c4b5fd">1Tx / 3Rx MIMO</text>
            <rect x="40" y="120" width="62" height="26" rx="4" fill="#312e81" stroke="#facc15"/>
            <text x="71" y="137" text-anchor="middle" font-size="7.8" font-weight="900" fill="#fde047">エッジAI &lt;10ms</text>
            <text x="71" y="166" text-anchor="middle" font-size="7.4" font-weight="700" fill="#34d399">カメラ不使用</text>
            <!-- Radar Waves Expanding -->
            <path d="M 134 100 A 38 38 0 0 1 134 150" fill="none" stroke="#6366f1" stroke-width="2.4"/>
            <path d="M 152 84 A 56 56 0 0 1 152 166" fill="none" stroke="#818cf8" stroke-width="2.2"/>
            <path d="M 172 68 A 74 74 0 0 1 172 182" fill="none" stroke="#a5b4fc" stroke-width="2.0"/>
            <text x="164" y="54" text-anchor="middle" font-size="8.4" font-weight="900" fill="#4338ca">距離分解能 2.7 cm</text>
            <text x="164" y="202" text-anchor="middle" font-size="7.8" font-weight="800" fill="#4f46e5">暗闇・92%高湿OK</text>
            <!-- Right: 3 Automated Orchestration Outputs -->
            <rect x="218" y="40" width="188" height="48" rx="7" fill="#eef2ff" stroke="#6366f1"/>
            <text x="312" y="60" text-anchor="middle" font-size="8.8" font-weight="900" fill="#312e81">① DB131 SPD調光ガラス</text>
            <text x="312" y="76" text-anchor="middle" font-size="7.8" font-weight="700" fill="#4338ca">1.2m接近で自動クリア化</text>
            <rect x="218" y="98" width="188" height="48" rx="7" fill="#fefce8" stroke="#eab308"/>
            <text x="312" y="118" text-anchor="middle" font-size="8.8" font-weight="900" fill="#713f12">② DB24 Ra97 LED ＆ DB08</text>
            <text x="312" y="134" text-anchor="middle" font-size="7.8" font-weight="700" fill="#854d0e">ソフト点灯・離脱後自動消灯</text>
            <rect x="218" y="156" width="188" height="48" rx="7" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="312" y="176" text-anchor="middle" font-size="8.8" font-weight="900" fill="#9f1239">③ 不審者の長時間滞留監視</text>
            <text x="312" y="192" text-anchor="middle" font-size="7.8" font-weight="700" fill="#be123c">未認証接近をログ＆スマホ警報</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年ミリ波比較試験：PIR赤外線のホコリ誤動作(47%)を克服し99.1%安定</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"高湿・暗闇 安定検知率","99.1%","ホコリ・温度変化ドリフト0","#6366f1")}
            ${t(0,88,112,74,"エッジ推論","&lt; 10 ms","クラウド送信ゼロ","#16a34a")}
            ${t(122,88,112,74,"距離分解能","2.7 cm","60 GHz FMCW","#0284c7")}
            ${i(0,172,234,82,"寝室・自宅でも安心な理由","#312e81","#eef2ff")}
            ${r(12,204,210,"ミリ波レーダー：映像取得ゼロ安全",!0)}
            ${r(12,229,210,"監視カメラ方式：プライバシー懸念",!1)}
          </g>
        `,cards:[{label:"2026年AiPレーダー",line1:"60 GHz 1T3R MIMO Antenna-in-Pkg",line2:"光学レンズ不要・ベゼル裏隠し実装"},{label:"プライバシー＆精度",line1:"ローカルAI推論10ms未満・映像ゼロ",line2:"暗闇・高湿・静止人物も99.1%検知"},{label:"カメラを守る意味",line1:"無人時の照明・透光を自動で完全停止",line2:"光劣化＆消費電力を最大25%削減"}]});case"db_365_405nm_fungus_inspect_led":return e({badge:"DB135",stepTag:"365 / 405nm 自家蛍光",title:"デュアル波長 365 nm／405 nm レンズ初期カビ自家蛍光検品LED",analogy:"普通の光で見えない透明な初期カビの糸を、特殊な紫の光で黄緑色に発光させる科学捜査ライト",accent:"#7c3aed",accentSoft:"#ede9fe",body:`
          <!-- Left: Dual-Wavelength Fungal Autofluorescence Optics -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">365 nm（胞子）＋ 405 nm（キチン・フラビン菌糸）非破壊自家蛍光検疫</text>
            <!-- Top Dual-Wavelength LED Bar -->
            <rect x="44" y="34" width="336" height="28" rx="6" fill="#1e1b4b" stroke="#7c3aed" stroke-width="1.5"/>
            <circle cx="118" cy="48" r="7" fill="#38bdf8"/>
            <text x="158" y="52" font-size="8.4" font-weight="900" fill="#bae6fd">365 nm UV-A</text>
            <circle cx="254" cy="48" r="7" fill="#a855f7"/>
            <text x="294" y="52" font-size="8.4" font-weight="900" fill="#e9d5ff">405 nm バイオレット</text>
            <!-- Excitation Beams down to Lens on DB127 Black Flocked Backdrop -->
            <line x1="118" y1="62" x2="176" y2="128" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#db135-arrBlue)"/>
            <line x1="254" y1="62" x2="218" y2="128" stroke="#a855f7" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#db135-arrPurple)"/>
            <!-- Dark Flocked Stage (DB127) with Inspected Vintage Lens -->
            <rect x="34" y="102" width="212" height="108" rx="8" fill="#090b0f" stroke="#475569" stroke-width="1.6"/>
            <circle cx="140" cy="156" r="40" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
            <!-- Glowing Green-Yellow Fungal Hyphae Autofluorescence (~520nm)! -->
            <path d="M 122 148 Q 134 140 144 152 T 162 156" fill="none" stroke="#a3e635" stroke-width="2.8" stroke-linecap="round"/>
            <circle cx="130" cy="166" r="3.5" fill="#bef264"/>
            <circle cx="154" cy="144" r="3.0" fill="#bef264"/>
            <text x="140" y="202" text-anchor="middle" font-size="8.0" font-weight="900" fill="#bef264">黄緑色自家蛍光（~520 nm）で即発見！</text>
            <!-- Right Info Cards -->
            <rect x="260" y="102" width="146" height="108" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
            <text x="333" y="122" text-anchor="middle" font-size="8.8" font-weight="900" fill="#5b21b6">航空NDT 2波長診断</text>
            <text x="270" y="142" font-size="8.0" font-weight="800" fill="#0284c7">• 365 nm：胞子・樹脂劣化</text>
            <text x="270" y="160" font-size="8.0" font-weight="800" fill="#7c3aed">• 405 nm：キチン・フラビン</text>
            <text x="270" y="178" font-size="8.0" font-weight="800" fill="#15803d">• 染色不要・完全非破壊</text>
            <text x="270" y="196" font-size="8.0" font-weight="800" fill="#be123c">• 30秒ワンショット安全</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">中古レンズ購入時の「持ち込み検疫」で、他レンズへの胞子感染を水際阻止</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"自家蛍光 励起2波長","365 / 405nm","Aspergillus胞子＋透明菌糸対応","#7c3aed")}
            ${t(0,88,112,74,"蛍光発光帯","500〜580nm","肉眼視認しやすい黄緑","#16a34a")}
            ${t(122,88,112,74,"照射タイマー","30 秒限定","常用消灯でUV無害","#0284c7")}
            ${i(0,172,234,82,"DB24/DB28との明確な違い","#4c1d95","#f5f3ff")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#4c1d95">• DB24(5000K)：観賞 / DB28(265)：殺菌</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#7c3aed">• DB135(365/405)：初期カビ蛍光検疫</text>
          </g>
        `,cards:[{label:"2025年NDT光学",line1:"365 nm UV-A＋405 nmバイオレット",line2:"迷光カット・ウッドガラスフィルタ付"},{label:"物理的メリット",line1:"透明な初期菌糸のキチン/FADを発光",line2:"DB127暗視野パネル直上で超高視認"},{label:"カメラを守る意味",line1:"中古オールドレンズ入庫前の完全検疫",line2:"30秒限定点灯で接着剤UV負荷ゼロ"}]});case"db_fumed_silica_vip_panel":return e({badge:"DB136",stepTag:"VIP λ=0.004 W/mK",title:"フュームドシリカ芯 真空断熱パネル（VIP・≤10 Pa・50年寿命）",analogy:"魔法瓶と同じ「真空の板」で天井・床の熱出入りを極限遮断し、エアコン急変結露をゼロに",accent:"#475569",accentSoft:"#e2e8f0",body:`
          <!-- Left: VIP Structure & Thermal Conductivity Comparison Bar Chart -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">真空断熱パネル（VIP）内部断面 ＆ 熱伝導率 λ（低いほど超断熱）比較</text>
            <!-- Top: VIP Cross-Section Schematic -->
            <rect x="20" y="34" width="384" height="72" rx="8" fill="url(#db136-steel)" stroke="#475569" stroke-width="1.8"/>
            <rect x="32" y="44" width="360" height="52" rx="4" fill="#f8fafc" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="5 3"/>
            <text x="212" y="64" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">無機不燃 フュームドシリカ多孔芯材（内部真空圧 ≤ 10 Pa）</text>
            <text x="212" y="83" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0369a1">気体分子の対流・熱伝導を完全消滅 ＋ 多層アルミ蒸着高ガスバリア包材</text>
            <!-- Bottom: Thermal Conductivity Comparison Bars -->
            <rect x="20" y="116" width="384" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="212" y="134" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a">熱伝導率 λ の圧倒的比較（短いほど断熱力が高い！）</text>
            <text x="32" y="155" font-size="8.2" font-weight="900" fill="#0284c7">VIP真空断熱 (DB136)</text>
            <rect x="174" y="145" width="24" height="13" rx="3" fill="#0284c7"/>
            <text x="206" y="155" font-size="8.6" font-weight="900" fill="#0284c7">0.004 W/m・K（10倍断熱！）</text>
            <text x="32" y="179" font-size="8.2" font-weight="800" fill="#059669">シリカエアロゲル (DB16)</text>
            <rect x="174" y="169" width="82" height="13" rx="3" fill="#10b981"/>
            <text x="264" y="179" font-size="8.2" font-weight="800" fill="#047857">0.015 W/m・K</text>
            <text x="32" y="203" font-size="8.2" font-weight="700" fill="#64748b">一般ウレタン発泡材</text>
            <rect x="174" y="193" width="166" height="13" rx="3" fill="#94a3b8"/>
            <text x="348" y="203" font-size="8.2" font-weight="700" fill="#475569">0.032+</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">万一数十年後に真空が抜けても多孔シリカが 0.020 W/m・K を維持する安全設計</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"中心熱伝導率（ISO 8301）","0.004 W/mK","発泡ウレタンの8〜10倍の超断熱","#0284c7")}
            ${t(0,88,112,74,"内部真空度","≤ 10 Pa","対流伝熱を遮断","#475569")}
            ${t(122,88,112,74,"設計寿命","50 年級","不燃A級・無フロン","#16a34a")}
            ${i(0,172,234,82,"3層ハイブリッド熱遮蔽の完成","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#1e293b">• 天井/底面/背面：VIP(DB136) 0.004</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#475569">• 側面：エアロゲル(DB16)＋PCM(DB17)</text>
          </g>
        `,cards:[{label:"魔法瓶コア技術",line1:"不燃フュームドシリカ芯＋≤10 Pa真空",line2:"わずか8 mm厚で発泡断熱80 mm相当"},{label:"物理的メリット",line1:"λ = 0.004 W/m・K の極限熱遮断",line2:"外気温15°C急変でも庫内露点割れ0"},{label:"カメラを守る意味",line1:"庫内収納容積を削らず最高級断熱",line2:"冷暖房ON/OFF時の内部レンズ曇り防止"}]});case"db_graphene_oxide_vapor_membrane":return e({badge:"DB137",stepTag:"2026年 GOナノスリット",title:"100 nm未満 酸化グラフェン（GO）ナノスリット水蒸気選択透過膜",analogy:"水分子だけ高速道路のように通し、大切な窒素や酸素は1万倍の壁で通さない原子層ふるい",accent:"#0f172a",accentSoft:"#e2e8f0",body:`
          <!-- Left: 2D Stacked Graphene Oxide Nanoslit Selective Water Transport -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">2次元酸化グラフェン（GO）層間 0.9 nm ナノスリット選択分離原理</text>
            <!-- Chamber Side (Left: N2 + H2O) -->
            <rect x="18" y="42" width="112" height="168" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="74" y="64" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">庫内 N₂環境側</text>
            <!-- N2 molecules bouncing BACK! -->
            <circle cx="52" cy="96" r="13" fill="#475569"/>
            <text x="52" y="100" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">N₂</text>
            <path d="M 68 96 L 122 96 L 86 116" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db137-arrRed)"/>
            <text x="74" y="132" text-anchor="middle" font-size="7.8" font-weight="900" fill="#be123c">N₂ 漏洩ブロック！</text>
            <!-- H2O molecules entering nanoslits freely -->
            <circle cx="54" cy="166" r="11" fill="#0ea5e9"/>
            <text x="54" y="170" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">H₂O</text>
            <!-- Center: Stacked 2D Graphene Oxide Nanosheets (<100 nm) -->
            <rect x="142" y="42" width="144" height="168" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="214" y="62" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">GO積層膜（&lt;100 nm）</text>
            <!-- Horizontal 2D graphene oxide nanosheets with 0.9nm water path -->
            <rect x="156" y="76" width="52" height="8" rx="2" fill="#94a3b8"/>
            <rect x="220" y="76" width="52" height="8" rx="2" fill="#94a3b8"/>
            <rect x="176" y="102" width="76" height="8" rx="2" fill="#94a3b8"/>
            <rect x="156" y="128" width="52" height="8" rx="2" fill="#94a3b8"/>
            <rect x="220" y="128" width="52" height="8" rx="2" fill="#94a3b8"/>
            <rect x="176" y="154" width="76" height="8" rx="2" fill="#94a3b8"/>
            <!-- Fast unimpeded H2O zigzag through 0.9nm nanoslits -->
            <polyline points="124,166 164,166 164,142 214,142 214,116 264,116 264,92 316,92" fill="none" stroke="#38bdf8" stroke-width="3.2" marker-end="url(#db137-arrBlue)"/>
            <text x="214" y="196" text-anchor="middle" font-size="8.0" font-weight="900" fill="#38bdf8">0.9 nm 無摩擦水透過路</text>
            <!-- Outside Exhaust Side (Right: Pure H2O out, O2/VOC blocked!) -->
            <rect x="298" y="42" width="108" height="168" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
            <text x="352" y="64" text-anchor="middle" font-size="9.0" font-weight="900" fill="#14532d">庫外排出側</text>
            <circle cx="352" cy="94" r="12" fill="#0ea5e9"/>
            <text x="352" y="98" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">H₂O</text>
            <text x="352" y="120" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0284c7">水蒸気だけ高速排出</text>
            <rect x="308" y="142" width="88" height="54" rx="5" fill="#ffe4e6" stroke="#e11d48"/>
            <text x="352" y="164" text-anchor="middle" font-size="8.0" font-weight="900" fill="#9f1239">外気 O₂ / VOC</text>
            <text x="352" y="182" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">逆拡散 1/10,000</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年10月Applied Thermal Eng.＆Langmuir論文実証のナノ流体分離技術</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"H₂O / N₂ 選択分離比","&gt; 10,000","窒素を逃がさず水蒸気だけ透過","#0f172a")}
            ${t(0,88,112,74,"GO活性膜厚","&lt; 100 nm","原子層積層シート","#0284c7")}
            ${t(122,88,112,74,"耐熱上限","80°C+","劣化ゼロ長期安定","#16a34a")}
            ${i(0,172,234,82,"DB19 ePTFE呼吸弁との違い","#1e293b","#f8fafc")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#1e293b">• DB19 ePTFE：気圧差の呼吸・防水</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#0284c7">• DB137 GO膜：N₂保持×水蒸気選択排出</text>
          </g>
        `,cards:[{label:"2026年2Dナノ膜",line1:"100 nm未満 積層酸化グラフェン膜",line2:"多孔PTFE支持体＋SUS316Lフランジ"},{label:"ナノ流体物理",line1:"0.9 nm層間スリットで水分子だけ高速拡散",line2:"H₂O/N₂分離係数1万倍超の超高選択性"},{label:"カメラを守る意味",line1:"高価なN₂パージガスを逃がさず除湿",line2:"外気O₂・VOCの逆拡散も極限遮断"}]});case"db_mof_hydrogel_blackout_buffer":return e({badge:"DB138",stepTag:"2026年 4.1g/g・30日",title:"階層多孔MOF-303／ハイドロゲル 無電源30日停電調湿カセット",analogy:"大地震で1ヶ月停電しても電気ゼロで自重の4倍の湿気を吸い吐き調整する2026年スポンジゲル",accent:"#059669",accentSoft:"#d1fae5",body:`
          <!-- Left: 30-Day Blackout Curve + MOF-303 Hydrogel 4.1 g/g Capacity -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">災害長期停電（0 W・30日間）での庫内RH維持曲線 ＆ 構造図</text>
            <!-- Chart Area -->
            <rect x="28" y="36" width="376" height="122" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <!-- Safe Camera Zone 35-50% RH green band -->
            <rect x="64" y="88" width="326" height="44" fill="#dcfce7" fill-opacity="0.72"/>
            <text x="384" y="102" text-anchor="end" font-size="7.6" font-weight="900" fill="#15803d">安全保存域 38〜48% RH</text>
            <!-- Axes -->
            <line x1="64" y1="46" x2="64" y2="146" stroke="#334155" stroke-width="1.4"/>
            <line x1="64" y1="146" x2="390" y2="146" stroke="#334155" stroke-width="1.4"/>
            <text x="58" y="56" text-anchor="end" font-size="7.6" font-weight="800" fill="#e11d48">80%</text>
            <text x="58" y="112" text-anchor="end" font-size="7.6" font-weight="900" fill="#059669">40%</text>
            <text x="228" y="156" text-anchor="middle" font-size="7.6" font-weight="800" fill="#475569">停電経過日数：Day 0 ──── Day 10 ──── Day 20 ──── Day 30</text>
            <!-- Red curve: No buffer / ordinary silica gel rising quickly -->
            <path d="M 64 114 Q 140 78 240 60 T 386 52" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3"/>
            <text x="194" y="60" font-size="7.8" font-weight="900" fill="#be123c">一般庫：5日でカビ危険域(&gt;65%)</text>
            <!-- Emerald curve: MOF-303 Hydrogel staying flat inside 38-48% for 30 days! -->
            <path d="M 64 114 Q 180 110 290 104 T 386 96" fill="none" stroke="#059669" stroke-width="3.2"/>
            <text x="256" y="126" font-size="8.2" font-weight="900" fill="#065f46">DB138 MOF-303ハイドロゲル：30日安定！</text>
            <!-- Bottom Cassette Layer Diagram -->
            <rect x="28" y="168" width="376" height="48" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
            <text x="216" y="187" text-anchor="middle" font-size="8.8" font-weight="900" fill="#065f46">階層多孔MOF-303（35–45%急峻ステップ応答）× 親水ポリマーゲル（4.1 g/g）</text>
            <text x="216" y="205" text-anchor="middle" font-size="8.0" font-weight="700" fill="#047857">疎水性ePTFE蒸気透過ベールで完全封止（潮解液漏れ・機材接触ゼロ）</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年5月Adv. Science＆11月ACS Nano最新論文の超大容量調湿モノリス</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"最大水分緩衝容量","3.5〜4.1 g/g","従来シリカゲル(0.3g/g)の10倍超","#059669")}
            ${t(0,88,112,74,"停電自律保持","30 日以上","完全0 Wパッシブ","#0284c7")}
            ${t(122,88,112,74,"液漏れリスク","完全 0%","ePTFE蒸気膜封止","#16a34a")}
            ${i(0,172,234,82,"DB35能動ローターとの役割分担","#065f46","#ecfdf5")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#065f46">• DB35 Zr-MOF：通電時の能動連続除湿</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#047857">• DB138 ゲル：災害長期停電の最終砦</text>
          </g>
        `,cards:[{label:"2026年最先端素材",line1:"階層多孔MOF-303×親水ハイドロゲル",line2:"ePTFE疎水蒸気ベールで液漏れ完全0"},{label:"物理的メリット",line1:"自重の4.1倍もの圧倒的吸放湿バッファ",line2:"高湿時は吸湿・過乾燥時は穏やか放湿"},{label:"カメラを守る意味",line1:"大震災の1ヶ月停電でも40% RH帯を死守",line2:"DB18仕切り下面へスマートスライド装着"}]});case"db_far_uvc_222nm_krcl_emitter":return e({badge:"DB139",stepTag:"222nm KrCl 人体安全",title:"光学フィルター付き人体安全 Far-UVC 222 nm ドア除菌カーテン",analogy:"扉を開けた瞬間に飛び込むカビ胞子を、目にも皮膚にも安全な222 nm遠紫外線で空中撃墜",accent:"#06b6d4",accentSoft:"#cffafe",body:`
          <!-- Left: Penetration Depth Comparison (222nm Safe vs 254/265nm Deep) + Door Spore Curtain -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Far-UVC 222 nm が「カビ胞子には致命的・人間には安全」な物理的理由</text>
            <!-- Left Half: Human Eye Tear Layer / Dead Skin Stratum Corneum (>10um thick) -->
            <rect x="18" y="36" width="194" height="174" rx="8" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="115" y="56" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0e7490">👤 人間の目・皮膚（安全！）</text>
            <!-- Top Protective Dead Layer (Tear film / Stratum corneum) -->
            <rect x="34" y="96" width="162" height="32" rx="3" fill="#bae6fd" stroke="#0284c7"/>
            <text x="115" y="116" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0c4a6e">涙液層・死んだ角質（&gt;10 μm）</text>
            <!-- Living Cells below -->
            <rect x="34" y="128" width="162" height="44" rx="3" fill="#fef3c7" stroke="#d97706"/>
            <text x="115" y="154" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">生きた細胞（到達ゼロ！）</text>
            <!-- 222nm photon stopping inside top 5um -->
            <line x1="115" y1="64" x2="115" y2="104" stroke="#06b6d4" stroke-width="3.4" marker-end="url(#db139-arrBlue)"/>
            <text x="115" y="194" text-anchor="middle" font-size="8.0" font-weight="900" fill="#16a34a">浸透 &lt;5 μm → 扉開放中も安全照射</text>
            <!-- Right Half: Tiny Airborne Fungal Spore (2-5um -> DNA & Repair Enzymes Destroyed!) -->
            <rect x="220" y="36" width="186" height="174" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="313" y="56" text-anchor="middle" font-size="9.2" font-weight="900" fill="#9f1239">🍄 浮遊カビ胞子（2〜5 μm）</text>
            <circle cx="313" cy="128" r="32" fill="#fda4af" stroke="#e11d48" stroke-width="1.8"/>
            <line x1="313" y1="66" x2="313" y2="152" stroke="#06b6d4" stroke-width="3.4" marker-end="url(#db139-arrBlue)"/>
            <text x="313" y="124" text-anchor="middle" font-size="8.4" font-weight="900" fill="#881337">DNA ＆ recA</text>
            <text x="313" y="139" text-anchor="middle" font-size="8.0" font-weight="900" fill="#9f1239">修復酵素破壊！</text>
            <text x="313" y="182" text-anchor="middle" font-size="8.0" font-weight="800" fill="#be123c">光回復（生き返り）を完全封殺</text>
            <text x="313" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#881337">効果オッズ比 1.38倍 (vs 254nm)</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2025–2026年Env. Sci. Technol.論文準拠：230nm超を遮る光学フィルター付</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"フィルタードFar-UVC波長","222 ± 2 nm","KrClエキシマ＋多層光学フィルタ","#06b6d4")}
            ${t(0,88,112,74,"人体浸透深さ","&lt; 5 μm","角膜・基底層に届かず","#16a34a")}
            ${t(122,88,112,74,"対254nm比","1.38 倍","修復酵素recAも破壊","#7c3aed")}
            ${i(0,172,234,82,"DB28 (265nm) との二重殺菌","#0e7490","#ecfeff")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#0e7490">• DB28(265nm)：閉扉中ダクト深部殺菌</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#0284c7">• DB139(222nm)：開扉中ドア光の関所</text>
          </g>
        `,cards:[{label:"2026年Far-UVC",line1:"222 nm KrClエキシマ平面発光管",line2:"有害230nm超を遮断する光学フィルタ"},{label:"物理的メリット",line1:"人間の涙液層で止まり胞子だけ貫通破壊",line2:"DNA修復酵素まで壊し生き返り阻止"},{label:"カメラを守る意味",line1:"扉を開けた無防備タイムに胞子を撃墜",line2:"DB141エアカーテンと連動し完全防カビ"}]});case"db_vislight_gc3n4_antimold_coat":return e({badge:"DB140",stepTag:"2026年 g-C₃N₄ 可視光",title:"金属フリー可視光応答 g-C₃N₄ 光触媒防カビナノ被膜（棚陰対応）",analogy:"紫外線が当たらない棚の裏側でも、普段の白いLED光だけでカビの定着をブロックする2026年ナノ膜",accent:"#d97706",accentSoft:"#fef3c7",body:`
          <!-- Left: Bandgap 2.7 eV Visible Light Photocatalysis vs TiO2 3.2 eV UV-Only -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">可視光駆動 g-C₃N₄（E_g = 2.7 eV）棚下面セルフ防カビ機構</text>
            <!-- Left: Bandgap Comparison -->
            <rect x="18" y="38" width="186" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="111" y="57" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a">バンドギャップ比較</text>
            <!-- TiO2 (3.2 eV - UV only) -->
            <rect x="34" y="72" width="64" height="18" rx="3" fill="#e2e8f0" stroke="#64748b"/>
            <rect x="34" y="152" width="64" height="18" rx="3" fill="#94a3b8"/>
            <line x1="66" y1="150" x2="66" y2="94" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#db140-arrPurple)"/>
            <text x="66" y="126" text-anchor="middle" font-size="7.6" font-weight="900" fill="#6d28d9">3.2 eV</text>
            <text x="66" y="186" text-anchor="middle" font-size="7.8" font-weight="800" fill="#475569">TiO₂ (DB29)</text>
            <text x="66" y="198" text-anchor="middle" font-size="7.2" font-weight="700" fill="#7c3aed">UV専用</text>
            <!-- g-C3N4 (2.7 eV - Visible Light 400-460nm!) -->
            <rect x="118" y="92" width="68" height="18" rx="3" fill="#fef3c7" stroke="#d97706"/>
            <rect x="118" y="152" width="68" height="18" rx="3" fill="#f59e0b"/>
            <line x1="152" y1="150" x2="152" y2="114" stroke="#d97706" stroke-width="2.6" marker-end="url(#db140-arrAmber)"/>
            <text x="152" y="135" text-anchor="middle" font-size="7.8" font-weight="900" fill="#b45309">2.7 eV</text>
            <text x="152" y="186" text-anchor="middle" font-size="8.0" font-weight="900" fill="#92400e">g-C₃N₄</text>
            <text x="152" y="198" text-anchor="middle" font-size="7.2" font-weight="800" fill="#16a34a">白色LED駆動!</text>
            <!-- Right: Surface-Bound ROS under Shelf Underside -->
            <rect x="216" y="38" width="190" height="170" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
            <text x="311" y="58" text-anchor="middle" font-size="9.0" font-weight="900" fill="#78350f">棚下面 表面局所ROS防カビ</text>
            <rect x="234" y="72" width="154" height="18" rx="3" fill="url(#db140-steel)" stroke="#475569"/>
            <text x="311" y="84" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0f172a">スチール棚板 DB22</text>
            <rect x="234" y="90" width="154" height="12" fill="#f59e0b"/>
            <text x="311" y="99" text-anchor="middle" font-size="7.0" font-weight="900" fill="#ffffff">g-C₃N₄ 2Dナノ被膜</text>
            <!-- Visible light arrows from Ra97 LED -->
            <line x1="264" y1="146" x2="264" y2="106" stroke="#eab308" stroke-width="2.2" marker-end="url(#db140-arrAmber)"/>
            <line x1="358" y1="146" x2="358" y2="106" stroke="#eab308" stroke-width="2.2" marker-end="url(#db140-arrAmber)"/>
            <text x="311" y="130" text-anchor="middle" font-size="8.6" font-weight="900" fill="#dc2626">表面数nm局所 •O₂⁻</text>
            <text x="311" y="164" text-anchor="middle" font-size="8.0" font-weight="800" fill="#15803d">付着カビ胞子の膜を酸化分解</text>
            <text x="311" y="182" text-anchor="middle" font-size="7.6" font-weight="700" fill="#92400e">気相拡散なし・カメラゴム無害</text>
            <text x="311" y="198" text-anchor="middle" font-size="7.6" font-weight="800" fill="#0284c7">重金属フリー（CとNの2D骨格）</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年1月＆10月JKSUS総説の次世代メタルフリー抗菌光触媒を全3段へ採用</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"可視光励起 バンドギャップ","2.7 eV","400〜460 nm 白色LEDで稼働","#d97706")}
            ${t(0,88,112,74,"重金属含有","完全 0%","C・N有機2D骨格","#16a34a")}
            ${t(122,88,112,74,"作用距離","表面数nm","カメラへの影響0","#0284c7")}
            ${i(0,172,234,82,"庫内死角ゼロの抗菌体制","#78350f","#fffbeb")}
            ${r(12,204,210,"g-C₃N₄：紫外線不要で棚陰も防カビ",!0)}
            ${r(12,229,210,"旧TiO₂単体：影の棚下では働かない",!1)}
          </g>
        `,cards:[{label:"2026年可視光触媒",line1:"金属フリー グラファイト状窒化炭素",line2:"バンドギャップ2.7 eV（≤460nm応答）"},{label:"物理的メリット",line1:"DB24白色LEDの光だけで表面•O₂⁻生成",line2:"重金属溶出・気相オゾン放出ゼロ"},{label:"カメラを守る意味",line1:"UVが届かない棚下面のカビ定着を阻止",line2:"DB29ダクトTiO₂と合わせ死角ゼロ"}]});default:return null}}function R(f){switch(f){case"db_piezo_mems_airjet_curtain":return e({badge:"DB141",stepTag:"PiezoMEMS 1,750 Pa",title:"羽根なし固体PiezoMEMS超音波エアジェット・ドア乾燥カーテン",analogy:"プロペラ羽根ゼロ！厚さ2mmのシリコン膜が超音波振動で乾燥空気の幕を吹き下ろす2026年技術",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Ultrasonic Solid-State Synthetic Jet Air Curtain at Open Door -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">2026年 圧電MEMS超音波合成ジェット（1,750 Pa）開扉エアーカーテン</text>
            <!-- Top PiezoMEMS Manifold Bar -->
            <rect x="92" y="34" width="240" height="36" rx="6" fill="url(#db141-copper)" stroke="#9a3412" stroke-width="1.6"/>
            <text x="212" y="51" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">PiezoMEMS 4基アレイ（&gt;24 kHz無音振動）</text>
            <text x="212" y="64" text-anchor="middle" font-size="7.6" font-weight="800" fill="#ffedd5">xMEMS XMC-2400 / AirJet Mini G2 級（1,750 Pa）</text>
            <!-- Vertical Laminar Dry Air Curtain Sheet -->
            <rect x="166" y="70" width="44" height="142" fill="#38bdf8" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
            <line x1="178" y1="74" x2="178" y2="206" stroke="#0284c7" stroke-width="2.6" marker-end="url(#db141-arrBlue)"/>
            <line x1="198" y1="74" x2="198" y2="206" stroke="#0ea5e9" stroke-width="2.6" marker-end="url(#db141-arrBlue)"/>
            <!-- Left: Humid Room Air & Dust Deflected! -->
            <rect x="18" y="88" width="128" height="106" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
            <text x="82" y="110" text-anchor="middle" font-size="9.0" font-weight="900" fill="#9f1239">庫外の梅雨湿気</text>
            <text x="82" y="128" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">75% RH・浮遊埃</text>
            <path d="M 116 146 L 160 146 L 136 174" fill="none" stroke="#e11d48" stroke-width="2.6" marker-end="url(#db141-arrRed)"/>
            <text x="82" y="182" text-anchor="middle" font-size="8.0" font-weight="900" fill="#e11d48">流入 −45% 跳ね返し</text>
            <!-- Right: Protected 40% RH Dry Camera Chamber -->
            <rect x="228" y="88" width="178" height="106" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="317" y="112" text-anchor="middle" font-size="9.4" font-weight="900" fill="#14532d">庫内 40% RH 保護域</text>
            <text x="317" y="134" text-anchor="middle" font-size="8.2" font-weight="800" fill="#15803d">開扉0.05秒で即時起動</text>
            <text x="317" y="154" text-anchor="middle" font-size="8.0" font-weight="700" fill="#166534">閉扉後の40%復帰時間を</text>
            <text x="317" y="172" text-anchor="middle" font-size="9.0" font-weight="900" fill="#059669">約 45% 大幅短縮！</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">回転軸受ゼロ・IP58防塵・可聴域外(&gt;24 kHz)で完全無音の未来エアカーテン</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"超薄型 固体発生背圧","1,750 Pa","0.5mmスリットから高速層流噴射","#ea580c")}
            ${t(0,88,112,74,"駆動周波数","&gt; 24 kHz","超音波域・無音","#0284c7")}
            ${t(122,88,112,74,"チップ厚","1.1–2.6mm","羽根・軸受完全0","#16a34a")}
            ${i(0,172,234,82,"DB31回転ファンとの棲み分け","#9a3412","#fff7ed")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#9a3412">• DB31磁気浮上：庫内全体の静粛循環</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#c2410c">• DB141 Piezo：開扉時スリット高圧幕</text>
          </g>
        `,cards:[{label:"2026年固体空冷",line1:"シリコン圧電MEMS超音波ジェット×4",line2:"厚さ2.65mm以下・回転部品ゼロIP58"},{label:"物理的メリット",line1:"1,750 Pa高背圧で極細ノズル噴射",line2:"DB12開扉検知から0.05秒で瞬時展開"},{label:"カメラを守る意味",line1:"出し入れ時の湿気・ホコリ雪崩れ阻止",line2:"閉扉後の40% RH復帰を45%高速化"}]});case"db_vitrimer_selfheal_seal_lip":return e({badge:"DB142",stepTag:"2026年 自己修復90%",title:"動的ジスルフィド／水素結合 自己修復ビトリマー気密補助リップ",analogy:"扉の挟み込みで付いたミクロの傷や潰れグセを、室温で分子同士が手をつなぎ直して自ら治すゴム",accent:"#0d9488",accentSoft:"#ccfbf1",body:`
          <!-- Left: 3-Stage Autonomous Room-Temperature Molecular Self-Healing Sequence -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">第4世代 動的共有結合（S–S＋水素結合）室温自己修復サイクル</text>
            <!-- Stage 1: Micro-Crack from Strap Pinch / Ozone -->
            <rect x="18" y="42" width="114" height="162" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
            <text x="75" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#9f1239">① 微細亀裂発生</text>
            <rect x="34" y="76" width="82" height="58" rx="6" fill="#0d9488"/>
            <!-- Jagged crack -->
            <polyline points="75,76 68,94 82,110 74,134" fill="none" stroke="#ffffff" stroke-width="3.6"/>
            <text x="75" y="156" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">金具挟み込みや</text>
            <text x="75" y="170" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">長期圧縮クラック</text>
            <text x="75" y="190" text-anchor="middle" font-size="7.6" font-weight="700" fill="#881337">通常ゴムは寿命</text>
            <line x1="132" y1="112" x2="154" y2="112" stroke="#0d9488" stroke-width="2.6" marker-end="url(#db142-arrGreen)"/>
            <!-- Stage 2: Dynamic Bond Exchange at Room Temp -->
            <rect x="158" y="42" width="114" height="162" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/>
            <text x="215" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#134e4a">② 室温動的再結合</text>
            <rect x="174" y="76" width="82" height="58" rx="6" fill="#0d9488"/>
            <line x1="196" y1="92" x2="234" y2="92" stroke="#fde047" stroke-width="2.6" stroke-dasharray="4 2"/>
            <line x1="196" y1="106" x2="234" y2="106" stroke="#a7f3d0" stroke-width="2.6" stroke-dasharray="4 2"/>
            <line x1="196" y1="120" x2="234" y2="120" stroke="#fde047" stroke-width="2.6" stroke-dasharray="4 2"/>
            <text x="215" y="156" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0f766e">–S–S– 交換反応</text>
            <text x="215" y="172" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0d9488">＋ 階層水素結合</text>
            <text x="215" y="190" text-anchor="middle" font-size="7.6" font-weight="700" fill="#134e4a">加熱・薬品不要！</text>
            <line x1="272" y1="112" x2="294" y2="112" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db142-arrGreen)"/>
            <!-- Stage 3: >90% Healed Airtight Seal -->
            <rect x="298" y="42" width="108" height="162" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <text x="352" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#14532d">③ 気密完全復元</text>
            <rect x="312" y="76" width="80" height="58" rx="6" fill="#10b981"/>
            <text x="352" y="110" text-anchor="middle" font-size="10.0" font-weight="900" fill="#ffffff">復元 &gt;90%</text>
            <text x="352" y="156" text-anchor="middle" font-size="8.0" font-weight="900" fill="#15803d">圧縮永久歪み&lt;5%</text>
            <text x="352" y="173" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">15年以上</text>
            <text x="352" y="190" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">メンテナンスフリー</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">カプセル消費型と違い何度でも自律修復できる第4世代ビトリマー高分子</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"室温自律 修復強度率","&gt; 90%","動的ジスルフィド＋水素結合網","#0d9488")}
            ${t(0,88,112,74,"圧縮永久歪み","&lt; 5%","潰れグセ極小","#16a34a")}
            ${t(122,88,112,74,"気密寿命","15 年+","反復修復可能","#0284c7")}
            ${i(0,172,234,82,"DB04 / DB52 との三重シール","#134e4a","#f0fdfa")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#134e4a">• DB04磁石＋DB52副リップ＋DB142自己修復</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#0f766e">• DB132圧縮ラッチの面圧へ隙間なく追従</text>
          </g>
        `,cards:[{label:"2026年動的ポリマー",line1:"第4世代 ビトリマー自己修復ゴム",line2:"動的S–S共有結合＋多重水素結合"},{label:"物理的メリット",line1:"室温放置で微細亀裂を90%以上再結合",line2:"長期圧縮歪み5%未満で気密維持"},{label:"カメラを守る意味",line1:"ストラップ挟み傷からの湿気漏れ防止",line2:"15年超パッキン交換不要の長寿命"}]});case"db_sen66_laser_pm_spore_counter":return e({badge:"DB143",stepTag:"2026年 SEN66 レーザー",title:"Sensirion SEN66（SPS6x）レーザー浮遊微粒子・カビ胞子カウンター",analogy:"扉を閉めたあと「今、庫内にホコリと胞子が何個浮いているか」をレーザーで1粒ずつ数える粒子計",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Left: Sheath-Flow Laser Mie Scattering Particle & Spore Counter -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">Sensirion SEN66（SPS6x MEMS）シース気流レーザー粒子計数メカニズム</text>
            <!-- Optical Scattering Chamber -->
            <rect x="22" y="40" width="246" height="168" rx="8" fill="#0f172a" stroke="#e11d48" stroke-width="1.6"/>
            <text x="145" y="59" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">シース気流レーザー散乱室（窓汚れ0）</text>
            <!-- Laser Diode (Left) firing beam horizontally -->
            <rect x="32" y="108" width="38" height="22" rx="3" fill="#e11d48"/>
            <text x="51" y="122" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">LD</text>
            <line x1="70" y1="119" x2="254" y2="119" stroke="#f43f5e" stroke-width="2.6"/>
            <!-- Vertical Sheath-Flow Airflow carrying particles & spores -->
            <line x1="158" y1="68" x2="158" y2="196" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#db143-arrBlue)"/>
            <!-- Illuminated Fungal Spore (3um) scattering Mie light down to Photodiode -->
            <circle cx="158" cy="119" r="8" fill="#fde047" stroke="#ffffff" stroke-width="1.6"/>
            <line x1="158" y1="127" x2="158" y2="168" stroke="#fde047" stroke-width="2.2" marker-end="url(#db143-arrAmber)"/>
            <rect x="122" y="170" width="72" height="24" rx="4" fill="#0284c7"/>
            <text x="158" y="185" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">ミー散乱PD</text>
            <text x="216" y="96" text-anchor="middle" font-size="7.6" font-weight="800" fill="#bae6fd">0.3〜10 μm</text>
            <text x="216" y="110" text-anchor="middle" font-size="7.6" font-weight="900" fill="#fde047">カビ胞子 2〜10μm</text>
            <!-- Right: Auto Cleanroom Recovery Control Loop -->
            <rect x="280" y="40" width="128" height="168" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="344" y="60" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0c4a6e">自動清浄ループ</text>
            <text x="290" y="84" font-size="8.0" font-weight="800" fill="#be123c">① 開扉で粒子急増</text>
            <text x="290" y="106" font-size="8.0" font-weight="800" fill="#0284c7">② DB31ファン自動</text>
            <text x="298" y="120" font-size="8.0" font-weight="800" fill="#0284c7">ブースト循環</text>
            <text x="290" y="144" font-size="8.0" font-weight="900" fill="#15803d">③ ISO Class 5達成</text>
            <text x="290" y="166" font-size="8.0" font-weight="800" fill="#475569">④ 無音12dBA復帰</text>
            <text x="290" y="192" font-size="7.6" font-weight="700" fill="#0369a1">＋CO₂ / NOx同時監視</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年10月最新SEN66：カメラセンサーの天敵ダスト＆胞子を数値で完全可視化</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"レーザー粒子 計測粒径","0.3〜10 μm","PM1/2.5/4/10・胞子・CO₂・NOx","#e11d48")}
            ${t(0,88,112,74,"清浄目標","ISO Class 5","クリーンルーム級","#0284c7")}
            ${t(122,88,112,74,"窓防汚寿命","10 年連続","シース気流保護","#16a34a")}
            ${i(0,172,234,82,"なぜ粒子カウントが重要？","#9f1239","#fff1f2")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#9f1239">• イメージセンサーに付くゴミは1〜5μm</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• HEPA清浄完了をE-Ink画面へ緑点灯</text>
          </g>
        `,cards:[{label:"2026年最新ノード",line1:"Sensirion SEN66（SPS6xコア）",line2:"シース気流ミー散乱レーザー粒子計"},{label:"物理的メリット",line1:"0.3〜10 μm微粒子・カビ胞子を実測",line2:"光学窓セルフクリーンで10年感度維持"},{label:"カメラを守る意味",line1:"開扉後のホコリを一掃しセンサー保護",line2:"レンズ交換前の清浄度を数値で確認"}]});case"db_qcm_5mhz_outgas_monitor":return e({badge:"DB144",stepTag:"NASA級 5MHz QCM",title:"宇宙光学級 5 MHz ATカット水晶マイクロバランス（QCM）曇り監視計",analogy:"毎秒500万回震える水晶板へ10億分の1gの油分子が付くだけで見抜く宇宙望遠鏡の目",accent:"#eab308",accentSoft:"#fef9c3",body:`
          <!-- Left: 5 MHz AT-Cut Quartz Sauerbrey Mass-Shift Sensing Diagram -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">ATカット水晶振動子（5 MHz）ザウアーブライ式ナノグラム曇り検知原理</text>
            <!-- Left: Clean Crystal f0 = 5.000000 MHz -->
            <rect x="18" y="42" width="178" height="164" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="107" y="61" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0c4a6e">清浄時（付着 Δm = 0）</text>
            <ellipse cx="107" cy="112" rx="54" ry="20" fill="url(#db144-glass)" stroke="#0284c7" stroke-width="1.8"/>
            <ellipse cx="107" cy="112" rx="30" ry="11" fill="#facc15" stroke="#854d0e" stroke-width="1.4"/>
            <text x="107" y="152" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">f₀ = 5,000,000 Hz</text>
            <text x="107" y="170" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0369a1">φ14mm・330μm水晶板</text>
            <text x="107" y="186" text-anchor="middle" font-size="7.8" font-weight="800" fill="#16a34a">光学曇りリスク = 0</text>
            <!-- Arrow -->
            <line x1="198" y1="118" x2="226" y2="118" stroke="#d97706" stroke-width="2.6" marker-end="url(#db144-arrAmber)"/>
            <!-- Right: Siloxane / Plasticizer CVCM Deposition -> Frequency Drops! -->
            <rect x="230" y="42" width="176" height="164" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.6"/>
            <text x="318" y="61" text-anchor="middle" font-size="9.0" font-weight="900" fill="#92400e">CVCM油分子付着（ng級）</text>
            <ellipse cx="318" cy="112" rx="54" ry="20" fill="url(#db144-glass)" stroke="#d97706" stroke-width="1.8"/>
            <ellipse cx="318" cy="112" rx="30" ry="11" fill="#facc15" stroke="#854d0e" stroke-width="1.4"/>
            <!-- Tiny orange molecular film dots on surface -->
            <circle cx="302" cy="108" r="3" fill="#e11d48"/>
            <circle cx="318" cy="112" r="3" fill="#e11d48"/>
            <circle cx="332" cy="109" r="3" fill="#e11d48"/>
            <text x="318" y="150" text-anchor="middle" font-size="9.0" font-weight="900" fill="#be123c">Δf = −C_f・Δm</text>
            <text x="318" y="168" text-anchor="middle" font-size="8.0" font-weight="900" fill="#b45309">−1 Hz ≈ 17.7 ng/cm²</text>
            <text x="318" y="186" text-anchor="middle" font-size="7.8" font-weight="800" fill="#e11d48">曇る数ヶ月前に即警報！</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年4月AT-Cut QCM論文＆NASA ASTM E1559準拠・ベークアウト再生付</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"凝縮分子 質量検出感度","17.7 ng/cm²","単分子層の1/10・目視曇りの1/1000","#d97706")}
            ${t(0,88,112,74,"共振周波数","5.0 MHz","ATカット水晶板","#0284c7")}
            ${t(122,88,112,74,"自己再生","加熱ベーク","反復長期監視可","#16a34a")}
            ${i(0,172,234,82,"DB11 VOCガス計との決定差","#713f12","#fefce8")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#713f12">• DB11：空気中ガス濃度(エタノール等)</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#b45309">• DB144：実際に硝子へ付く油膜を直秤</text>
          </g>
        `,cards:[{label:"宇宙望遠鏡計器",line1:"5 MHz ATカット水晶＋白金蒸着電極",line2:"内蔵ベークアウトヒーター自己再生"},{label:"物理的メリット",line1:"ザウアーブライ式で17.7 ng/cm²秤量",line2:"シロキサン・可塑剤CVCMだけ高精度検知"},{label:"カメラを守る意味",line1:"粗悪ケース持ち込み由来の曇り事前警報",line2:"高級レンズ前玉・内玉の白濁を根絶"}]});case"db_ultrasonic_40khz_leak_mems":return e({badge:"DB145",stepTag:"40 kHz 超音波聴診",title:"40 kHz 超音波気密リーク検知 ＆ 軸受予知保全MEMSマイク",analogy:"人間の耳に聞こえない「髪の毛1本の隙間から漏れる超音波のシュー音」を聞き分ける聴診器",accent:"#0ea5e9",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual-Band Spectrum Analysis (20Hz-2kHz Bearing FFT + 40kHz Leak Ultrasonic) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">超広帯域MEMS（20 Hz〜80 kHz）2帯域デジタル聴診スペクトル</text>
            <!-- Spectrum Graph Frame -->
            <rect x="24" y="38" width="376" height="148" rx="8" fill="#0f172a" stroke="#0284c7" stroke-width="1.5"/>
            <!-- Band 1: 20Hz - 2kHz Bearing / Motor Predictive FFT (Left) -->
            <rect x="34" y="48" width="112" height="120" rx="4" fill="#064e3b" fill-opacity="0.55" stroke="#10b981"/>
            <text x="90" y="64" text-anchor="middle" font-size="8.0" font-weight="900" fill="#34d399">20 Hz〜2 kHz</text>
            <text x="90" y="77" text-anchor="middle" font-size="7.4" font-weight="700" fill="#a7f3d0">軸受・錠前予知FFT</text>
            <polyline points="42,156 54,150 64,120 74,154 88,136 98,156 116,144 136,156" fill="none" stroke="#34d399" stroke-width="2.4"/>
            <!-- Middle Band: Human Speech & Room Noise (REJECTED / ZERO RECORDING!) -->
            <rect x="152" y="48" width="106" height="120" rx="4" fill="#1e293b" stroke="#475569" stroke-dasharray="3 2"/>
            <text x="205" y="96" text-anchor="middle" font-size="8.0" font-weight="800" fill="#94a3b8">生活音・話し声帯</text>
            <text x="205" y="114" text-anchor="middle" font-size="8.4" font-weight="900" fill="#f87171">フィルタ完全破棄</text>
            <text x="205" y="132" text-anchor="middle" font-size="7.4" font-weight="700" fill="#cbd5e1">音声録音機能 0</text>
            <!-- Band 2: 40 kHz ± 2 kHz Ultrasonic Air-Leak Spike (Right) -->
            <rect x="264" y="48" width="126" height="120" rx="4" fill="#0c4a6e" fill-opacity="0.7" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="327" y="64" text-anchor="middle" font-size="8.4" font-weight="900" fill="#38bdf8">40 kHz ± 2 kHz</text>
            <text x="327" y="77" text-anchor="middle" font-size="7.4" font-weight="800" fill="#bae6fd">隙間乱流リーク検知</text>
            <polyline points="274,156 306,154 326,88 346,154 380,156" fill="none" stroke="#facc15" stroke-width="3.0"/>
            <text x="327" y="144" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fde047">⚡隙間挟み込み警報!</text>
            <!-- Bottom explanation -->
            <text x="212" y="208" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">扉閉鎖＋40 PaやN₂正圧時の「0.1 mm隙間乱流超音波」を指向性ホーンで捕捉</text>
            <text x="212" y="232" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">最小 0.05 L/min の微細漏れを聞き分け、パッキン挟み込みを即通知</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"超音波リーク 中心帯域","40 ± 2 kHz","生活騒音の影響ゼロ（ISO 50001手法）","#0ea5e9")}
            ${t(0,88,112,74,"予知保全帯","20Hz–2kHz","軸受摩耗を事前警告","#16a34a")}
            ${t(122,88,112,74,"音声録音","機能ゼロ","特徴量のみ抽出","#7c3aed")}
            ${i(0,172,234,82,"うっかりミスを音で自動救済","#0c4a6e","#f0f9ff")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#0c4a6e">• ストラップ紐のわずかな挟み込みを検知</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#0369a1">• ファンやモーター異常を故障数ヶ月前通知</text>
          </g>
        `,cards:[{label:"超音波聴診ポッド",line1:"20 Hz〜80 kHz 広帯域MEMSマイク",line2:"指向性アルミ音響ホーンを扉枠へ照準"},{label:"物理的メリット",line1:"40 kHz乱流音で0.1 mm隙間漏れ特定",line2:"20Hz–2kHz FFTで駆動部の寿命予知"},{label:"カメラを守る意味",line1:"目視不能なパッキン挟み込みを即警報",line2:"音声録音ゼロで寝室プライバシー安心"}]});case"db_bmp585_optical_o2_anoxic":return e({badge:"DB146",stepTag:"BMP585 + 光学O₂",title:"Bosch BMP585（&lt;0.1 Pa）気圧計 ＋ 光学ルミネセンスO₂無酸素計",analogy:"消耗ゼロの赤い光スポットで「酸素0.5%未満の完全無酸素」を測り、0.1 Pa気圧で気密検査",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Dual Sensor Architecture (BMP585 Barometer + Luminescence Quenching O2) -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">正圧気密テスト（BMP585）× 無消耗光学O₂消光（Stern-Volmer原理）</text>
            <!-- Top Panel: Optical Luminescence Quenching O2 -->
            <rect x="18" y="34" width="388" height="90" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
            <text x="28" y="52" font-size="9.0" font-weight="900" fill="#9f1239">① 光学ルミネセンス消光 O₂センサー（無酸素 N₂パージ &lt; 0.5% O₂ 実証）</text>
            <rect x="34" y="64" width="76" height="46" rx="5" fill="#1e293b"/>
            <text x="72" y="84" text-anchor="middle" font-size="8.0" font-weight="900" fill="#38bdf8">励起LED</text>
            <text x="72" y="100" text-anchor="middle" font-size="7.6" font-weight="700" fill="#f87171">位相検出PD</text>
            <line x1="110" y1="80" x2="152" y2="80" stroke="#0284c7" stroke-width="2.2" marker-end="url(#db146-arrBlue)"/>
            <line x1="152" y1="96" x2="110" y2="96" stroke="#e11d48" stroke-width="2.2" marker-end="url(#db146-arrRed)"/>
            <circle cx="174" cy="88" r="18" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.6"/>
            <text x="174" y="92" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">O₂膜</text>
            <text x="300" y="79" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9f1239">τ₀ / τ = 1 + K_SV [O₂]</text>
            <text x="300" y="98" text-anchor="middle" font-size="7.8" font-weight="800" fill="#15803d">ガルバニ消耗ゼロ・10年長寿命！</text>
            <!-- Bottom Panel: Bosch BMP585 (<0.1 Pa RMS) Barometric Pressure -->
            <rect x="18" y="134" width="388" height="84" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
            <text x="28" y="152" font-size="9.0" font-weight="900" fill="#0c4a6e">② Bosch BMP585（ノイズ &lt;0.1 Pa RMS・耐湿ゲル保護）</text>
            <rect x="34" y="164" width="166" height="42" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
            <text x="117" y="182" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0369a1">N₂正圧 (+15〜+30 Pa)</text>
            <text x="117" y="198" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0c4a6e">圧力減衰法で気密セルフ診断</text>
            <rect x="214" y="164" width="176" height="42" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="302" y="182" text-anchor="middle" font-size="8.2" font-weight="900" fill="#14532d">大気圧リアルタイム標高補正</text>
            <text x="302" y="198" text-anchor="middle" font-size="7.6" font-weight="700" fill="#15803d">露点マージン計算誤差ゼロ</text>
            <text x="212" y="238" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">「窒素を入れたつもり」を卒業！真の無酸素＆正圧気密を科学証明</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"BMP585 気圧ノイズ床","&lt; 0.1 Pa","高度1 cm相当の超精密気密診断","#0284c7")}
            ${t(0,88,112,74,"無酸素実証","&lt; 0.5% O₂","光学ルミネセンス","#e11d48")}
            ${t(122,88,112,74,"O₂センサー寿命","10 年+","電解液消耗ゼロ","#16a34a")}
            ${i(0,172,234,82,"旧化学式O₂センサーとの差","#0c4a6e","#f0f9ff")}
            ${r(12,204,210,"光学式：0% O₂乾燥窒素でも劣化0",!0)}
            ${r(12,229,210,"旧電池式：1年で乾燥枯渇・交換要",!1)}
          </g>
        `,cards:[{label:"複合環境ノード",line1:"Bosch BMP585（耐湿ゲル保護MEMS）",line2:"ルミネセンス消光 光学O₂スポット"},{label:"物理的メリット",line1:"0.1 Pa分解能で正圧リークを自動検査",line2:"酸素を消費せず0〜21% O₂を10年監視"},{label:"カメラを守る意味",line1:"美術館級の完全無酸素フィルム保存",line2:"真鍮鏡筒・銀ミラーの酸化を究極防止"}]});case"db_rain_rfid_gen2x_asset_shelf":return e({badge:"DB147",stepTag:"2026年 RAIN Gen2X",title:"UHF RAIN RFID Gen2X スマート棚カメラ・レンズ自動在庫アレイ",analogy:"棚へ戻すだけで0.8秒以内に全100点一括スキャンし、持ち出し忘れをスマホ通知する頭脳棚",accent:"#ea580c",accentSoft:"#ffedd5",body:`
          <!-- Left: Faraday-Shielded Cabinet UHF Gen2X Smart Shelf Inventory Architecture -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">金属筐体ファラデー遮蔽 × 全3段 UHF Gen2X（860–960 MHz）自動棚卸し</text>
            <!-- Left: 3 Smart Shelves with Circularly Polarized Copper Patch Antennas -->
            <rect x="20" y="38" width="214" height="174" rx="8" fill="#1e293b" stroke="#ea580c" stroke-width="1.8"/>
            <text x="127" y="56" text-anchor="middle" font-size="8.4" font-weight="900" fill="#fdba74">SPCC金属筐体（外部電波漏れ 0！）</text>
            <!-- Shelf 1 -->
            <rect x="34" y="68" width="186" height="36" rx="4" fill="#334155"/>
            <rect x="44" y="94" width="166" height="6" fill="#ea580c"/>
            <text x="127" y="85" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ffffff">上段：α7 IV ＋ 50mm GM ✅ 在庫</text>
            <!-- Shelf 2 -->
            <rect x="34" y="114" width="186" height="36" rx="4" fill="#334155"/>
            <rect x="44" y="140" width="166" height="6" fill="#ea580c"/>
            <text x="127" y="131" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fde047">中段：70-200mm GM 📤 撮影持出中</text>
            <!-- Shelf 3 -->
            <rect x="34" y="160" width="186" height="36" rx="4" fill="#334155"/>
            <rect x="44" y="186" width="166" height="6" fill="#ea580c"/>
            <text x="127" y="177" text-anchor="middle" font-size="8.0" font-weight="800" fill="#34d399">下段：CFexpress ＋ NP-FZ100 ✅</text>
            <!-- Right: Audit Flow linking Biometric User ID + Gear List -->
            <line x1="236" y1="126" x2="264" y2="126" stroke="#ea580c" stroke-width="2.6" marker-end="url(#db147-arrAmber)"/>
            <rect x="268" y="38" width="138" height="174" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
            <text x="337" y="59" text-anchor="middle" font-size="8.8" font-weight="900" fill="#9a3412">0.8秒自動監査台帳</text>
            <text x="278" y="84" font-size="8.0" font-weight="800" fill="#0f172a">• 誰が：DB06指紋ID</text>
            <text x="278" y="106" font-size="8.0" font-weight="800" fill="#c2410c">• 何を：全100点一括</text>
            <text x="278" y="128" font-size="8.0" font-weight="800" fill="#0284c7">• いつ：DB83 RTC記録</text>
            <text x="278" y="150" font-size="8.0" font-weight="900" fill="#15803d">• 読取率：99.9%</text>
            <rect x="278" y="168" width="118" height="32" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="337" y="188" text-anchor="middle" font-size="7.8" font-weight="900" fill="#14532d">忘れ物・未返却即通知</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">0.3 mm無電池オンメタルタグをキャップ裏へ貼るだけ！商業スタジオ資産管理革命</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"閉扉後 一括スキャン時間","0.8 秒","最大100点・読取精度 99.9%","#ea580c")}
            ${t(0,88,112,74,"RFID規格","RAIN Gen2X","860–960 MHz UHF","#0284c7")}
            ${t(122,88,112,74,"レンズタグ厚","0.3 mm","無電池オンメタル","#16a34a")}
            ${i(0,172,234,82,"DB115(13.56MHz)との完全分離","#9a3412","#fff7ed")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#9a3412">• DB115(13.56MHz)：フィルター寿命専用</text>
            <text x="14" y="238" font-size="8.4" font-weight="900" fill="#c2410c">• DB147(UHF Gen2X)：機材在庫管理</text>
          </g>
        `,cards:[{label:"2026年スマート棚",line1:"UHF RAIN RFID Gen2X 円偏波パッチ",line2:"金属筐体遮蔽で庫内限定99.9%読取"},{label:"スタジオ運用価値",line1:"DB06指紋ID×機材持出を完全自動紐付",line2:"撮影前の忘れ物＆スタジオ未返却を防止"},{label:"カメラを守る意味",line1:"無電池0.3mm極薄シールで機材に無害",line2:"E-Ink画面とスマホで現在庫を一目確認"}]});case"db_mlx90640_ir_thermal_battery":return e({badge:"DB148",stepTag:"768画素IR + 3.80V保存",title:"MLX90640 32×24遠赤外線熱カメラ ＋ 50% SoC長期保存バランサー",analogy:"充電中の電池をサーモカメラで監視し、使わない電池は寿命3倍の50%(3.80V)へ自動維持するドクター",accent:"#e11d48",accentSoft:"#ffe4e6",body:`
          <!-- Left: 32x24 Thermal Heatmap + 3.80V 50% SoC Storage-Life Curve -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">32×24 サーモ異常遮断（10°C ΔTルール）＆ 3.80 V自動長期保存バランス</text>
            <!-- Left Half: MLX90640 Overhead Thermal Map of 4 Charging NP-FZ100 Bays -->
            <rect x="18" y="38" width="194" height="172" rx="8" fill="#0f172a" stroke="#e11d48" stroke-width="1.6"/>
            <text x="115" y="56" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">MLX90640 768画素 監視画面</text>
            <!-- 4 Battery slots heatmap -->
            <rect x="30" y="68" width="76" height="44" rx="5" fill="#0284c7" stroke="#38bdf8"/>
            <text x="68" y="88" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">Bay 1: 31°C</text>
            <text x="68" y="102" text-anchor="middle" font-size="7.4" font-weight="700" fill="#bae6fd">正常充電</text>
            <rect x="120" y="68" width="78" height="44" rx="5" fill="#0284c7" stroke="#38bdf8"/>
            <text x="159" y="88" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">Bay 2: 32°C</text>
            <text x="159" y="102" text-anchor="middle" font-size="7.4" font-weight="700" fill="#bae6fd">正常充電</text>
            <rect x="30" y="122" width="76" height="44" rx="5" fill="#dc2626" stroke="#fde047" stroke-width="2.0"/>
            <text x="68" y="142" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fde047">Bay 3: 44°C!</text>
            <text x="68" y="156" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">ΔT&gt;10°C 即遮断</text>
            <rect x="120" y="122" width="78" height="44" rx="5" fill="#059669" stroke="#34d399"/>
            <text x="159" y="142" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">Bay 4: 24°C</text>
            <text x="159" y="156" text-anchor="middle" font-size="7.4" font-weight="700" fill="#a7f3d0">3.80V保存</text>
            <text x="115" y="192" text-anchor="middle" font-size="7.8" font-weight="800" fill="#fda4af">H₂噴出前に劣化セルを即分離</text>
            <!-- Right Half: 50% SoC (3.80V/cell) Storage Balancer Lifespan Gain -->
            <rect x="222" y="38" width="186" height="172" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
            <text x="315" y="57" text-anchor="middle" font-size="8.8" font-weight="900" fill="#14532d">50% SoC (3.80 V) 自動保存</text>
            <text x="234" y="82" font-size="8.0" font-weight="900" fill="#15803d">3.80 V (50%) 保存</text>
            <rect x="234" y="88" width="156" height="14" rx="3" fill="#16a34a"/>
            <text x="312" y="98" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">3年後容量 92%（寿命約3倍）</text>
            <text x="234" y="122" font-size="8.0" font-weight="800" fill="#be123c">4.20 V (100%) 満充電放置</text>
            <rect x="234" y="128" width="84" height="14" rx="3" fill="#e11d48"/>
            <text x="328" y="138" font-size="7.6" font-weight="800" fill="#be123c">膨張・劣化大</text>
            <rect x="234" y="156" width="160" height="40" rx="6" fill="#ffffff" stroke="#0284c7"/>
            <text x="314" y="173" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0c4a6e">📅 明日撮影予約モード</text>
            <text x="314" y="189" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">出発3h前に50%→100%自動仕上げ</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">2026年1月安全充電指針準拠：非接触サーモ監視＋スマート保存電圧制御</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"非接触 遠赤外線アレイ","32 × 24 画素","全スロット毎秒マップ（ΔT&gt;10°C遮断）","#e11d48")}
            ${t(0,88,112,74,"最適保存電位","3.80 V/cell","50% SoC自動維持","#16a34a")}
            ${t(122,88,112,74,"電池寿命延伸","約 3 倍","SEI劣化・膨張抑止","#0284c7")}
            ${i(0,172,234,82,"カメラ電池を守る賢い充電庫","#881337","#fff1f2")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#881337">• 劣化発熱セルだけを個別自動カット</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#be123c">• 普段は50%保存、撮影朝だけ100%満充電</text>
          </g>
        `,cards:[{label:"非接触熱画像監視",line1:"Melexis MLX90640（768画素Far-IR）",line2:"隣接比＋10°C逸脱でポート個別遮断"},{label:"電池寿命ドクター",line1:"双方向 3.80 V/cell (50% SoC) 調圧",line2:"出発時刻連動の自動100%予約充電"},{label:"カメラを守る意味",line1:"高価なNP-FZ100電池群の寿命を3倍化",line2:"ガス噴出前の超早期サーモ熱暴走予防"}]});case"db_microcapsule_aerosol_firesheet":return e({badge:"DB149",stepTag:"JP2025166028A / 0W",title:"熱応答マイクロカプセル・カリウムエアロゾル自律消火シート",analogy:"万一電池が発火しても電気ゼロ・10秒以内に極小カプセルが弾けて炎の連鎖を消す最終防壁",accent:"#dc2626",accentSoft:"#fee2e2",body:`
          <!-- Left: 5-Layer Battery Bay Safety Defense & Autonomous <10s Rupture Extinguishment -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">無電源自律消火メカニズム（120〜200°C カプセル破裂 → ラジカル消火）</text>
            <!-- Fireproof Battery Drawer Cross-Section -->
            <rect x="22" y="38" width="238" height="170" rx="8" fill="#1e293b" stroke="#dc2626" stroke-width="2.0"/>
            <!-- Ceiling Fire-Extinguishing Microcapsule Sheet -->
            <rect x="34" y="48" width="214" height="26" rx="4" fill="#dc2626" stroke="#fde047" stroke-width="1.6"/>
            <text x="141" y="64" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">マイクロカプセル消火シート (DB149)</text>
            <!-- Potassium Aerosol Cloud expanding downward -->
            <ellipse cx="141" cy="116" rx="88" ry="34" fill="#f8fafc" fill-opacity="0.86" stroke="#94a3b8" stroke-dasharray="4 2"/>
            <text x="141" y="108" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">カリウム塩凝縮エアロゾル放出</text>
            <text x="141" y="124" text-anchor="middle" font-size="8.2" font-weight="900" fill="#dc2626">K• + OH• → KOH（燃焼連鎖切断）</text>
            <text x="141" y="139" text-anchor="middle" font-size="7.6" font-weight="800" fill="#16a34a">10秒以内で鎮火・酸素欠乏ゼロ</text>
            <!-- Faulty Cell at Bottom -->
            <rect x="96" y="164" width="90" height="32" rx="4" fill="#475569" stroke="#f97316" stroke-width="1.5"/>
            <text x="141" y="184" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fde047">異常セル隔離鎮火</text>
            <!-- Right: 5-Layer Total Defense Stack -->
            <rect x="272" y="38" width="136" height="170" rx="8" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/>
            <text x="340" y="57" text-anchor="middle" font-size="8.8" font-weight="900" fill="#991b1b">電池庫 5重防護網</text>
            <text x="282" y="80" font-size="7.8" font-weight="800" fill="#0284c7">1. DB148 熱カメラ事前遮断</text>
            <text x="282" y="102" font-size="7.8" font-weight="800" fill="#d97706">2. DB63 H₂/COガス早期検知</text>
            <text x="282" y="124" font-size="7.8" font-weight="800" fill="#475569">3. DB26 VDMA耐火鋼隔離</text>
            <text x="282" y="146" font-size="7.8" font-weight="800" fill="#0f766e">4. DB64 焼結炎止め逃がし</text>
            <text x="282" y="170" font-size="8.0" font-weight="900" fill="#dc2626">5. DB149 自律化学消火</text>
            <text x="340" y="194" text-anchor="middle" font-size="7.6" font-weight="800" fill="#15803d">上段カメラ室は完全無傷！</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">JP2025166028A釘刺し試験＆2026年CAFES総説実証・非導電クリーン薬剤</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"自律消火 所要時間","&lt; 10 秒","120〜200°C 熱応答・0 W無電源","#dc2626")}
            ${t(0,88,112,74,"消火効率","ハロン 3倍","PFAS・フロン0","#16a34a")}
            ${t(122,88,112,74,"電気絶縁","非導電性","二次ショートゼロ","#0284c7")}
            ${i(0,172,234,82,"なぜLi-ion火災に有効？","#7f1d1d","#fef2f2")}
            <text x="14" y="216" font-size="8.4" font-weight="800" fill="#7f1d1d">• 自己酸素放出でもラジカル連鎖を直接断つ</text>
            <text x="14" y="238" font-size="8.4" font-weight="700" fill="#991b1b">• 停電・制御故障後でも100%自律起動</text>
          </g>
        `,cards:[{label:"2025-26消火シート",line1:"数百万個の熱応答マイクロカプセル",line2:"DB26耐火引き出し天井へ全面貼付"},{label:"化学消火メカニズム",line1:"120〜200°Cで自動破裂しKエアロゾル放出",line2:"10秒以内に燃焼ラジカル連鎖を断つ"},{label:"カメラを守る意味",line1:"電源・配線不要の最終自律消火防壁",line2:"上段のカメラ・レンズ資産へ延焼ゼロ"}]});case"db_indoor_opv_ceracharge_harvest":return e({badge:"DB150",stepTag:"CES 2026 OPV+全固体",title:"CES 2026 室内光有機太陽電池（OPV）＋ TDK CeraCharge全固体電池",analogy:"部屋のLED明かりから発電し、燃えず漏れない全固体セラミック電池で時計と防犯を永続維持",accent:"#7e22ce",accentSoft:"#f3e8ff",body:`
          <!-- Left: Indoor LED -> LAYER V2.0 OPV -> TDK CeraCharge -> Perpetual Always-On Subsystems -->
          <g transform="translate(24, 80)">
            <rect x="0" y="0" width="424" height="254" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            <text x="212" y="20" text-anchor="middle" font-size="11.0" font-weight="800" fill="#0f172a">無給電保管でも半永久稼働！室内光OPV発電 → 全固体セラミック蓄電フロー</text>
            <!-- Stage 1: Indoor LED Light + CES 2026 LAYER V2.0 OPV Strip -->
            <rect x="18" y="42" width="116" height="164" rx="8" fill="#faf5ff" stroke="#7e22ce" stroke-width="1.6"/>
            <text x="76" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#581c87">① 室内光OPV発電</text>
            <text x="76" y="80" text-anchor="middle" font-size="8.0" font-weight="800" fill="#eab308">💡 室内LED 200 lx</text>
            <rect x="30" y="92" width="92" height="44" rx="5" fill="#3b0764" stroke="#a855f7" stroke-width="1.5"/>
            <line x1="52" y1="92" x2="52" y2="136" stroke="#e2e8f0" stroke-width="1.4"/>
            <line x1="76" y1="92" x2="76" y2="136" stroke="#e2e8f0" stroke-width="1.4"/>
            <line x1="100" y1="92" x2="100" y2="136" stroke="#e2e8f0" stroke-width="1.4"/>
            <text x="76" y="156" text-anchor="middle" font-size="7.8" font-weight="900" fill="#6b21a8">LAYER V2.0 OPV</text>
            <text x="76" y="172" text-anchor="middle" font-size="7.6" font-weight="700" fill="#7e22ce">銀バスバー印刷</text>
            <text x="76" y="188" text-anchor="middle" font-size="7.8" font-weight="900" fill="#16a34a">室内効率 ＋30%</text>
            <line x1="134" y1="116" x2="156" y2="116" stroke="#7e22ce" stroke-width="2.6" marker-end="url(#db150-arrPurple)"/>
            <!-- Stage 2: TDK CeraCharge All-Ceramic Solid-State SMD Micro-Battery -->
            <rect x="160" y="42" width="114" height="164" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.6"/>
            <text x="217" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#78350f">② 全固体セラミック</text>
            <rect x="180" y="88" width="74" height="44" rx="4" fill="#f3f0e8" stroke="#64748b" stroke-width="1.8"/>
            <rect x="176" y="88" width="10" height="44" fill="#cbd5e1"/>
            <rect x="248" y="88" width="10" height="44" fill="#cbd5e1"/>
            <text x="217" y="114" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0f172a">CeraCharge</text>
            <text x="217" y="152" text-anchor="middle" font-size="8.0" font-weight="900" fill="#b45309">1.5V / 100μAh</text>
            <text x="217" y="168" text-anchor="middle" font-size="7.6" font-weight="800" fill="#16a34a">電解液0・不燃無漏</text>
            <text x="217" y="186" text-anchor="middle" font-size="7.4" font-weight="700" fill="#78350f">CR2032ボタン電池廃止</text>
            <line x1="274" y1="116" x2="296" y2="116" stroke="#16a34a" stroke-width="2.6" marker-end="url(#db150-arrGreen)"/>
            <!-- Stage 3: Perpetual Always-On Micro-Power Loads -->
            <rect x="300" y="42" width="108" height="164" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="354" y="62" text-anchor="middle" font-size="8.8" font-weight="900" fill="#14532d">③ 永続維持負荷</text>
            <text x="309" y="88" font-size="7.8" font-weight="800" fill="#15803d">• DB08 E-Ink更新</text>
            <text x="309" y="110" font-size="7.8" font-weight="800" fill="#15803d">• DB83 TCXO時計</text>
            <text x="309" y="132" font-size="7.8" font-weight="800" fill="#15803d">• DB95 0.89μA地震</text>
            <text x="309" y="154" font-size="7.8" font-weight="800" fill="#15803d">• DB119 SE050網</text>
            <text x="354" y="186" text-anchor="middle" font-size="8.0" font-weight="900" fill="#065f46">コンセント抜でも稼働!</text>
            <text x="212" y="236" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">CES 2026 Dracula LAYER V2.0 × TDK全固体SMD電池で生涯電池交換ゼロ</text>
          </g>
          <!-- Right: KPIs -->
          <g transform="translate(460, 80)">
            ${t(0,0,234,78,"室内LED 環境発電向上","+30% 効率","CES 2026 LAYER V2.0 印刷OPV","#7e22ce")}
            ${t(0,88,112,74,"全固体電池","液漏れ 0%","TDK CeraCharge","#16a34a")}
            ${t(122,88,112,74,"動作温度帯","-20〜80°C","1,000回充放電","#d97706")}
            ${i(0,172,234,82,"使い捨てコイン電池からの卒業","#581c87","#faf5ff")}
            ${r(12,204,210,"OPV＋全固体：生涯交換不要＆安全",!0)}
            ${r(12,229,210,"CR2032電池：数年で枯渇・液漏れ害",!1)}
          </g>
        `,cards:[{label:"CES 2026 環境発電",line1:"LAYER V2.0級 室内LED最適OPV帯",line2:"上ベゼル一体美観・銀バスバー印刷"},{label:"日本発全固体電池",line1:"TDK CeraCharge 積層セラミックSMD",line2:"電解液完全ゼロで発火・液漏れ皆無"},{label:"カメラを守る意味",line1:"無給電長期保管中も時計・防犯を維持",line2:"使い捨て電池廃棄ゼロの150部品集大成"}]});default:return null}}function E(f){return f.startsWith("db_")?b(f)??z(f)??u(f)??p(f)??C(f)??S(f)??P(f)??D(f)??B(f)??L(f)??$(f)??M(f)??T(f)??R(f):null}export{E as renderDryboxHdSchematicSvg};
