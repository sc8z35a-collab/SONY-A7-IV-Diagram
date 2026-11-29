const v="'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic UI', system-ui, -apple-system, sans-serif",F="ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";function n(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function E(e){let i=0;for(const l of e)i+=l.charCodeAt(0)<=127?.62:1.06;return Math.max(1,i)}function S(e,i,l,a=6.8){return Math.max(a,Math.min(l,+(i/(E(e)*1.04)).toFixed(2)))}function N(e,i){if(E(e)<=i)return[e];const l=Array.from(e),a=Math.min(i,E(e)*.54);let o=1,$=0;for(let f=0;f<l.length;f++)if($+=l[f].charCodeAt(0)<=127?.62:1.06,$>=a){o=f+1;break}const k=new Set(["、","・","）","」","／","/"," ","＋","："]);for(let f=0;f<=3;f++)for(const u of[0,-1,1]){const I=o+u*f;if(I>4&&I<l.length-3&&k.has(l[I-1])){o=I,f=99;break}}const b=l.slice(0,o).join("").trim(),m=l.slice(o).join("").trim();return m?[b,m]:[b]}const K=[{id:"optic",code:"OPTIC",short:"窓/集光"},{id:"active",code:"CELL",short:"光電層"},{id:"link",code:"3D-IO",short:"垂直配線"},{id:"pkg",code:"PKG",short:"気密/電源"},{id:"cool",code:"COOL",short:"放熱/基準"}];function r(e,i,l,a,o,$,k="",b="#0f766e",m="start"){const f=m==="end"?l+12:m==="middle"?l:l-12,u=m==="end"?l-2:m==="middle"?l:l+2,I=S($,220,10.2,7.8),M=k?S(k,220,8.8,6.8):8.8;return`
    <g>
      <polyline points="${e},${i} ${f},${a}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${e},${i} ${f},${a}" fill="none" stroke="${b}" stroke-width="1.45" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${e}" cy="${i}" r="3.2" fill="${b}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${f}" cy="${a}" r="8.6" fill="${b}" stroke="#ffffff" stroke-width="1.5"/>
      <text x="${f}" y="${a+3.4}" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">${o}</text>
      <text x="${u}" y="${a+(k?-1.2:3.5)}" text-anchor="${m}" font-size="${I}" font-weight="800" fill="#0f172a">${n($)}</text>
      ${k?`<text x="${u}" y="${a+11.2}" text-anchor="${m}" font-size="${M}" font-weight="600" fill="#475569">${n(k)}</text>`:""}
    </g>`}function t(e,i,l,a,o,$,k,b){const m=S($,l-14,12.6,8),f=S(k,l-12,8.4,6.6);return`
    <g transform="translate(${e}, ${i})">
      <rect x="0" y="0" width="${l}" height="${a}" rx="8" fill="#ffffff" stroke="${b}" stroke-width="1.25"/>
      <rect x="0" y="0" width="${l}" height="18" rx="8" fill="${b}" fill-opacity="0.12"/>
      <rect x="0" y="10" width="${l}" height="8" fill="${b}" fill-opacity="0.12"/>
      <text x="${l/2}" y="12.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="${b}">${n(o)}</text>
      <text x="${l/2}" y="${a*.62}" text-anchor="middle" font-size="${m}" font-weight="900" fill="#0f172a" style="font-family:${F};">${n($)}</text>
      <text x="${l/2}" y="${a-7}" text-anchor="middle" font-size="${f}" font-weight="600" fill="#475569">${n(k)}</text>
    </g>`}function _(e,i,l,a,o){const $=o?"#ecfdf5":"#f1f5f9",k=o?"#059669":"#94a3b8",b=o?"#065f46":"#475569",m=o?"2028":"2026",f=S(`${m} ${a}`,l-16,9,6.8);return`
    <g transform="translate(${e}, ${i})">
      <rect x="0" y="0" width="${l}" height="21" rx="6" fill="${$}" stroke="${k}" stroke-width="1.05"/>
      <text x="8" y="14" font-size="${f}" font-weight="800" fill="${b}">[${m}] ${n(a)}</text>
    </g>`}function L(e){const i=e.badge.toLowerCase().replace(/[^a-z0-9]/g,"_"),l=S(e.title,412,13.8,9.6),a=`たとえると：${e.analogy}`,o=S(a,410,10.2,6.6),k=E(a)*o*1.04>410?' textLength="410" lengthAdjust="spacingAndGlyphs"':"",b=S(e.metric,168,10.2,7.4),m=S(e.fhTag,174,8.6,6.8),f=Math.max(170,Math.min(316,Math.ceil(E(e.scaleLabel)*7.6+20))),u=700-f,I=S(e.scaleLabel,f-14,7.8,6.2),M=K.map((C,P)=>{const A=C.id===e.zone;return`
      <g transform="translate(14, ${76+P*55})">
        <rect x="0" y="0" width="32" height="48" rx="6" fill="${A?e.accent:"#f8fafc"}" stroke="${A?e.accent:"#cbd5e1"}" stroke-width="${A?"1.3":"0.85"}"/>
        <text x="16" y="20" text-anchor="middle" font-size="7.4" font-weight="900" fill="${A?"#ffffff":"#334155"}" style="font-family:${F};">${C.code}</text>
        <text x="16" y="34" text-anchor="middle" font-size="6.8" font-weight="700" fill="${A?"#ffffff":"#64748b"}" opacity="${A?"0.96":"0.85"}">${C.short}</text>
      </g>`}).join(""),R=(C,P,A,p)=>{const H=C.accent??p,T=N(C.line1,19.2),z=N(C.line2,21),D=S(T[0],200,10.1,7.8),O=S(z[0],200,9,7.2),U=T.length===2?`<text x="11" y="42" font-size="${D}" font-weight="700" fill="#0f172a">${n(T[0])}<tspan x="11" dy="13">${n(T[1])}</tspan></text>`:`<text x="11" y="48" font-size="${D}" font-weight="700" fill="#0f172a">${n(T[0])}</text>`,V=z.length===2?`<text x="11" y="75" font-size="${O}" font-weight="600" fill="#334155">${n(z[0])}<tspan x="11" dy="12.5">${n(z[1])}</tspan></text>`:`<text x="11" y="81" font-size="${O}" font-weight="600" fill="#334155">${n(z[0])}</text>`;return`
      <g transform="translate(${P}, 366)">
        <rect x="0" y="0" width="224" height="122" rx="10" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.15"/>
        <rect x="0" y="0" width="224" height="25" rx="10" fill="${H}" fill-opacity="0.11"/>
        <rect x="0" y="16" width="224" height="9" fill="${H}" fill-opacity="0.11"/>
        <line x1="0" y1="25" x2="224" y2="25" stroke="${H}" stroke-opacity="0.25" stroke-width="1"/>
        <text x="11" y="16.5" font-size="9.6" font-weight="800" fill="${H}">${A}  ${n(C.label)}</text>
        ${U}
        ${V}
        <line x1="11" y1="103" x2="213" y2="103" stroke="#e2e8f0" stroke-width="0.8"/>
        <text x="11" y="115" font-size="7.4" font-weight="700" fill="#64748b" style="font-family:${F};">${n(e.badge)} · ${n(e.fhTag)}</text>
      </g>`},[B,G,W]=e.cards;return`<svg class="evf-hd-svg mirai-hd-svg" data-mirai-hd="1" data-mirai-badge="${n(e.badge)}" viewBox="0 0 720 500" xmlns="http://www.w3.org/2000/svg" style="font-family:${v};">
  <defs>
    <pattern id="${i}_grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#dbe4f0" stroke-width="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <linearGradient id="${i}_si" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#334155"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="${i}_cyan" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <linearGradient id="${i}_blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <linearGradient id="${i}_green" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#065f46"/>
    </linearGradient>
    <linearGradient id="${i}_red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fb7185"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/>
    </linearGradient>
    <linearGradient id="${i}_cu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fdba74"/><stop offset="50%" stop-color="#d97706"/><stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${i}_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde047"/><stop offset="52%" stop-color="#eab308"/><stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
    <linearGradient id="${i}_glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/><stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="${i}_violet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c4b5fd"/><stop offset="55%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#4c1d95"/>
    </linearGradient>
    <linearGradient id="${i}_metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0"/><stop offset="55%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <marker id="${i}_arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${e.accent}"/>
    </marker>
    <marker id="${i}_arr_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="${i}_arr_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="${i}_arr_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>

  <rect x="1.5" y="1.5" width="717" height="497" rx="14" fill="#f8fafc" stroke="#d5dfe9" stroke-width="1.2"/>

  <!-- Zone 1: Header -->
  <rect x="12" y="10" width="696" height="52" rx="11" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.15"/>
  <rect x="19" y="16.5" width="66" height="39" rx="8" fill="${e.accent}"/>
  <text x="52" y="34" text-anchor="middle" font-size="11.2" font-weight="900" fill="#ffffff" style="font-family:${F};">${n(e.badge)}</text>
  <text x="52" y="47.5" text-anchor="middle" font-size="6.9" font-weight="800" fill="#ffffff" opacity="0.92">MIRAI 2028</text>

  <text x="94" y="31.5" font-size="${l}" font-weight="800" fill="#0f172a">${n(e.title)}</text>
  <text x="94" y="50.5" font-size="${o}" font-weight="700" fill="${e.accent}"${k}>${n(a)}</text>

  <rect x="518" y="15.5" width="182" height="22" rx="11" fill="${e.accentSoft}" stroke="${e.accent}" stroke-width="1.05"/>
  <text x="609" y="30" text-anchor="middle" font-size="${b}" font-weight="800" fill="${e.accent}">${n(e.metric)}</text>
  <text x="609" y="52.5" text-anchor="middle" font-size="${m}" font-weight="700" fill="#64748b" style="font-family:${F};">${n(e.fhTag)}</text>

  <!-- Zone 2A: Stack Locator Rail -->
  <rect x="11" y="70" width="38" height="286" rx="8" fill="#ffffff" stroke="#dbe3ee" stroke-width="1"/>
  ${M}

  <!-- Zone 2B: Artboard (654x286) -->
  <rect x="54" y="70" width="654" height="286" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.15"/>
  <rect x="55" y="71" width="652" height="284" rx="10" fill="url(#${i}_grid)"/>
  <path d="M 62 84 L 62 77 L 69 77 M 700 84 L 700 77 L 693 77 M 62 342 L 62 349 L 69 349 M 700 342 L 700 349 L 693 349" fill="none" stroke="#94a3b8" stroke-width="1" opacity="0.65"/>

  ${e.art(i)}

  <rect x="${u}" y="336" width="${f}" height="15" rx="4" fill="#f8fafc" fill-opacity="0.95" stroke="#cbd5e1" stroke-width="0.85"/>
  <text x="${u+f/2}" y="346.5" text-anchor="middle" font-size="${I}" font-weight="800" fill="#334155" style="font-family:${F};">${n(e.scaleLabel)}</text>

  <!-- Zone 3: 3-Column Monograph Cards -->
  ${R(B,12,"01",e.accent)}
  ${R(G,248,"02","#059669")}
  ${R(W,484,"03","#0284c7")}
</svg>`}const y="FH01 SPAD/QIS · 86/100点",Z={mirai_fh01_baffle_frame:{badge:"FH01-01",fhTag:y,zone:"optic",title:"3段ナイフエッジ迷光遮光バッフル開口断面",analogy:"横からの反射光を3段の黒いつばで消す暗室マスク",metric:"迷光減衰 R < 10⁻⁵",scaleLabel:"APERTURE: 38.0 × 26.0 mm",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- 3-step CNC baffle left & right cross-section -->
      <path d="M 96 122 L 228 122 L 228 144 L 244 144 L 244 166 L 260 166 L 260 188 L 96 188 Z" fill="url(#${e}_si)" stroke="#0f172a" stroke-width="1.3"/>
      <path d="M 556 122 L 424 122 L 424 144 L 408 144 L 408 166 L 392 166 L 392 188 L 556 188 Z" fill="url(#${e}_si)" stroke="#0f172a" stroke-width="1.3"/>
      <!-- Underlying glass + SPAD die -->
      <rect x="200" y="212" width="252" height="16" rx="3" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1"/>
      <rect x="228" y="254" width="196" height="28" rx="4" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.2"/>
      <text x="326" y="272" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">36×24mm 3D-BSI SPAD / QIS 受光面</text>
      <!-- Signal rays straight down -->
      <line x1="292" y1="86" x2="292" y2="250" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <line x1="360" y1="86" x2="360" y2="250" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <!-- Stray oblique ray absorbed by 3-step knife-edge -->
      <polyline points="172,88 236,154 218,176 244,186" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#${e}_arr_r)"/>
      ${r(244,154,134,102,1,"3段ナイフエッジ遮光リブ","斜入射迷光を3回多重吸収","#0f766e","end")}
      ${r(292,175,456,102,2,"有効光束のみ直進透過","0.0005 lux暗所の偽カウント防止","#0284c7","start")}
      ${t(478,224,210,88,"極暗所S/N保護性能","< 0.3% 反射","四隅SUSカラー±8μm位置決め","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"3段刃先形状で斜め迷光を多重減衰",line2:"SPADの単一光子誤カウント源を遮断"},{label:"撮影メリット",line1:"逆光・星明かり下でも黒浮きゼロ",line2:"周辺まで高コントラストな暗部階調"},{label:"設計スペック",line1:"5軸CNC硬質黒アルマイト＋植毛層",line2:"外形58.4×46.4mm / 公差±8μm"}]},mirai_fh01_ar_coverglass:{badge:"FH01-02",fhTag:y,zone:"optic",title:"両面9層マルチARカバーガラス＆二次発光反射抑止",analogy:"1粒の光子も跳ね返さない99.6%超透明気密ガラス窓",metric:"可視透過率 ≥ 99.6%",scaleLabel:"THICKNESS: 0.78 mm · R < 0.15%",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Multi-AR Glass Slab -->
      <rect x="130" y="156" width="330" height="54" rx="5" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="130" y="148" width="330" height="8" fill="#38bdf8" opacity="0.65"/>
      <rect x="130" y="210" width="330" height="8" fill="#38bdf8" opacity="0.65"/>
      <!-- Kovar Seal Left/Right -->
      <rect x="102" y="198" width="44" height="36" rx="4" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.2"/>
      <rect x="444" y="198" width="44" height="36" rx="4" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.2"/>
      <!-- Incident photon 99.6% passing -->
      <line x1="255" y1="88" x2="255" y2="292" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${e}_arr_b)"/>
      <text x="266" y="120" font-size="9.5" font-weight="800" fill="#0369a1">透過 99.6%（片面反射 < 0.15%）</text>
      <!-- SPAD secondary emission suppressed -->
      <line x1="358" y1="286" x2="358" y2="218" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="3 2" marker-end="url(#${e}_arr_r)"/>
      <line x1="358" y1="214" x2="358" y2="112" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="2 3" opacity="0.55"/>
      ${r(188,152,92,108,1,"両面9層誘電体AR膜","420–680nm反射0.15%未満","#0284c7","start")}
      ${r(466,216,488,134,2,"コバール気密フリット","CTE 5.1ppm/K 無歪み封止","#475569","start")}
      ${r(358,250,488,252,3,"SPAD二次光子透過","裏面反射クロストークを防止","#dc2626","start")}
      ${_(92,304,240,"汎用窓 透過92%（8%損失）",!1)}
      ${_(344,304,256,"FH01 AR窓 ≥99.6% 単一光子通過",!0)}
    `,cards:[{label:"物理メカニズム",line1:"両面干渉AR膜が反射ロスを0.15%未満へ",line2:"SPAD発火時の二次発光戻りも抑制"},{label:"撮影メリット",line1:"星明かりの微弱光子を無駄なく受光",line2:"点光源周りのハレーションを極小化"},{label:"設計スペック",line1:"光学ホウケイ酸ガラス 50.8×38.8mm",line2:"平面度 λ/4以下・コバール気密接合"}]},mirai_fh01_ocl_microlens_array:{badge:"FH01-03",fhTag:y,zone:"optic",title:"ギャップレスOCLマイクロレンズによるSPAD開口率ブースト",analogy:"画素のフチの安全壁を避けて真ん中へ光を集める虫めがね群",metric:"実効開口率 ≥ 85%",scaleLabel:"PITCH: 4.9–6.6 μm · CRA SHIFTED",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- 3 Gapless OCL Domes -->
      ${[160,290,420].map(i=>`
        <path d="M ${i-65} 184 Q ${i} 112 ${i+65} 184 Z" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.5"/>
        <rect x="${i-65}" y="184" width="130" height="14" fill="#e0f2fe" stroke="#94a3b8" stroke-width="0.8"/>
        <!-- Guard ring dead zones left/right -->
        <rect x="${i-65}" y="198" width="24" height="82" fill="#475569"/>
        <rect x="${i+41}" y="198" width="24" height="82" fill="#475569"/>
        <!-- Active SPAD core center -->
        <rect x="${i-41}" y="198" width="82" height="82" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1"/>
        <!-- Converging rays into active center -->
        <polyline points="${i-48},96 ${i-48},154 ${i-12},234" fill="none" stroke="#f59e0b" stroke-width="1.7" marker-end="url(#${e}_arr)"/>
        <polyline points="${i+48},96 ${i+48},154 ${i+12},234" fill="none" stroke="#f59e0b" stroke-width="1.7" marker-end="url(#${e}_arr)"/>
      `).join("")}
      ${r(290,140,502,108,1,"ギャップレス半球OCL","隣接レンズ間の死角ゼロ","#0284c7","start")}
      ${r(342,232,502,186,2,"ガードリング非受光部","OCLがここを避けて中心集光","#475569","start")}
      ${t(502,224,190,92,"実効PDP向上","45% → 85%+","高耐圧壁の開口損を補償","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ガードリングを避け雪崩中心へ集光",line2:"像高に応じたCRA瞳シフト最適化"},{label:"撮影メリット",line1:"小ピッチ高画素SPADでも超高感度",line2:"画面四隅の周辺減光と色ズレを軽減"},{label:"設計スペック",line1:"24×16表現（実機20–36MP対応）",line2:"実効集光開口率≥85% / ピークPDP 70%+"}]},mirai_fh01_spad_top_die:{badge:"FH01-04",fhTag:y,zone:"active",title:"36×24mm 3D-BSI 単一光子SPAD / QIS受光ダイ構造",analogy:"光の粒1個で「1！」と反応する読み出しノイズ0の受光面",metric:"読出ノイズ 0 e-rms",scaleLabel:"ACTIVE AREA: 36.0 × 24.0 mm",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Single Photon -> Avalanche Multiplication Chain -->
      <rect x="84" y="130" width="268" height="162" rx="10" fill="url(#${e}_si)" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="108" y="152" width="220" height="44" rx="6" fill="url(#${e}_cyan)" opacity="0.88"/>
      <text x="218" y="178" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">高電界アバランシェ増倍接合 (20–28V)</text>
      <!-- Photon entry & cascade -->
      <line x1="218" y1="84" x2="218" y2="148" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#${e}_arr)"/>
      <text x="230" y="106" font-size="9.5" font-weight="900" fill="#d97706">1 Photon (hν)</text>
      <!-- Avalanche cascade lines -->
      <path d="M 218 196 L 172 238 M 218 196 L 202 238 M 218 196 L 234 238 M 218 196 L 264 238" stroke="#38bdf8" stroke-width="1.8"/>
      <rect x="128" y="240" width="180" height="32" rx="6" fill="#0f766e"/>
      <text x="218" y="260" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">10⁵–10⁶倍デジタルパルス「+1」</text>
      <!-- Right side: Dual Mode Auto-Adaptation -->
      ${t(382,92,304,78,"極暗所モード（0.0005 lux）","ISO 400万相当カラー","4×4〜9×9無ノイズ画素ビニング併用","#0284c7")}
      ${t(382,182,304,78,"昼間・明所モード","20–36MP + 23段HDR","サブフレーム飽和外挿 125–140 dB","#0f766e")}
      ${_(382,272,304,"Si-CMOS 読出雑音 1.0–2.7 e-rms",!1)}
      ${_(382,298,304,"SPAD 0 e-rms / QIS 0.15–0.21 e-rms",!0)}
    `,cards:[{label:"物理メカニズム",line1:"光子1個を雪崩増倍し直接デジタル計数",line2:"SNRは純粋に光子ショットノイズ√N支配"},{label:"撮影メリット",line1:"暗闇ビニングISO 400万カラーに対応",line2:"昼間は高画素＆白飛び知らず23段HDR"},{label:"検証根拠",line1:"Canon MS-510(2026) / Sensors 2025",line2:"Sony ISSCC 2021 / Gigajot QIS実証"}]},mirai_fh01_dti_guard_grid:{badge:"FH01-05",fhTag:y,zone:"active",title:"メタル充填F-DTI光学遮蔽＆高耐圧ガードリング格子",analogy:"雪崩の二次光や高電圧が隣へ漏れない金属の仕切り壁",metric:"クロストーク < 0.1%",scaleLabel:"F-DTI DEPTH: 3.5 μm · W-FILLED",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Two adjacent SPAD pixels separated by full-depth metal trench -->
      <rect x="92" y="132" width="168" height="148" rx="6" fill="url(#${e}_cyan)" opacity="0.22" stroke="#0284c7" stroke-width="1.4"/>
      <rect x="308" y="132" width="168" height="148" rx="6" fill="url(#${e}_cyan)" opacity="0.22" stroke="#0284c7" stroke-width="1.4"/>
      <!-- F-DTI Center Wall (SiO2 liner + Tungsten metal core) -->
      <rect x="264" y="114" width="40" height="184" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
      <rect x="274" y="118" width="20" height="176" rx="2" fill="url(#${e}_si)"/>
      <!-- Secondary emission photon bouncing back -->
      <circle cx="176" cy="204" r="16" fill="#f59e0b" opacity="0.88"/>
      <text x="176" y="208" text-anchor="middle" font-size="8.5" font-weight="900" fill="#ffffff">発火</text>
      <polyline points="192,204 272,184 226,158" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      <text x="392" y="210" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">隣接画素：無影響 (0)</text>
      ${r(284,146,496,108,1,"タングステン充填F-DTI","二次光子を全反射・完全遮断","#334155","start")}
      ${r(266,250,496,174,2,"SiO₂高耐圧ライナー","30V耐圧でエッジ降伏防止","#0284c7","start")}
      ${t(496,224,196,88,"ASI-TCAD最適化","幅 -35%縮小","小画素化と低DCRを両立","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"雪崩時の近赤外二次発光を金属壁で遮断",line2:"ASI-TCADが30V耐圧電界分布を最適化"},{label:"撮影メリット",line1:"高輝度点光源の滲み・偽カウント激減",line2:"フルサイズ20–36MP高密度化を実現"},{label:"設計スペック",line1:"SiO₂絶縁＋タングステン完全貫通壁",line2:"光学クロストーク < 0.1% / 耐圧≥30V"}]},mirai_fh01_cucu_microbumps:{badge:"FH01-06",fhTag:y,zone:"link",title:"300mm W2W Cu-Cuハイブリッド接合・画素直結ピラー",analogy:"受光チップと計算チップを真下へ直結する数千万本の銅柱",metric:"寄生容量 < 1.0 fF",scaleLabel:"PITCH: 1.5–5.0 μm · W2W Cu-Cu",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <!-- Top SPAD Wafer & Bottom Logic Wafer -->
      <rect x="86" y="102" width="380" height="46" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
      <text x="276" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">上層：3D-BSI SPAD / QIS 受光ウェーハ</text>
      <rect x="86" y="236" width="380" height="48" rx="6" fill="url(#${e}_blue)" stroke="#1e3a8a" stroke-width="1.3"/>
      <text x="276" y="264" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">下層：画素並列アクティブ・クエンチ＆TDCウェーハ</text>
      <!-- SiCN Bonding Dielectric Interface -->
      <rect x="86" y="148" width="380" height="88" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="86" y1="192" x2="466" y2="192" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="6 3"/>
      <!-- 7 Gleaming Cu-Cu Hybrid Bond Pillars -->
      ${[126,176,226,276,326,376,426].map(i=>`
        <rect x="${i-10}" y="148" width="20" height="88" rx="2" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1"/>
        <line x1="${i-10}" y1="192" x2="${i+10}" y2="192" stroke="#fef3c7" stroke-width="1.8"/>
      `).join("")}
      ${r(376,192,492,124,1,"直接銅-銅分子接合","はんだ球レスでピッチ1.5–5μm","#d97706","start")}
      ${r(446,172,492,186,2,"SiCNプラズマ接合膜","300mmウェーハ一括接合","#0f766e","start")}
      ${t(492,232,200,86,"発火エネルギー激減","E = ½ C·V²","寄生容量<1fFで明所発熱を抑制","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"全画素を1対1で真下のカウンタへ銅直結",line2:"極低容量(<1fF)で発火消費電力を削減"},{label:"撮影メリット",line1:"高速連続光子カウントと省エネを両立",line2:"開口率を下げず全画素デジタル出力"},{label:"量産民主化",line1:"300mm W2Wハイブリッド接合の成熟",line2:"車載dToF/LiDAR投資がファブコスト圧縮"}]},mirai_fh01_quench_tdc_wafer:{badge:"FH01-07",fhTag:y,zone:"active",title:"画素並列アクティブ・クエンチ＆23段外挿HDRロジック層",analogy:"満タンまでの時間で太陽の明るさまで逆算する超高速数取器",metric:"125–140 dB (23段)",scaleLabel:"DEAD TIME: ≤ 5 ns · 14-BIT TDC",accent:"#1d4ed8",accentSoft:"#dbeafe",art:e=>`
      <!-- Extrapolation HDR Graph (Bright vs Dark Slope) -->
      <rect x="86" y="100" width="336" height="196" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="120" y1="266" x2="400" y2="266" stroke="#334155" stroke-width="1.5"/>
      <line x1="120" y1="266" x2="120" y2="118" stroke="#334155" stroke-width="1.5"/>
      <text x="260" y="286" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">露光時間 t（サブフレーム）</text>
      <text x="104" y="192" text-anchor="middle" font-size="9" font-weight="700" fill="#475569" transform="rotate(-90 104 192)">光子カウント数 N</text>
      <!-- Saturation ceiling -->
      <line x1="120" y1="158" x2="400" y2="158" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="394" y="152" text-anchor="end" font-size="8.2" font-weight="800" fill="#dc2626">14-bit カウンタ飽和上限 N_sat</text>
      <!-- Bright pixel steep slope + extrapolated dotted line -->
      <line x1="120" y1="266" x2="188" y2="158" stroke="#f59e0b" stroke-width="2.6"/>
      <line x1="188" y1="158" x2="218" y2="110" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="188" cy="158" r="4.5" fill="#d97706"/>
      <text x="200" y="138" font-size="8.5" font-weight="800" fill="#b45309">T_satから真の輝度を外挿!</text>
      <!-- Dark pixel gentle slope -->
      <line x1="120" y1="266" x2="386" y2="238" stroke="#0284c7" stroke-width="2.4"/>
      <text x="380" y="232" text-anchor="end" font-size="8.5" font-weight="800" fill="#0369a1">暗所: 1光子から無ノイズ計数</text>
      <!-- Right pipeline blocks -->
      ${t(444,100,244,58,"① アクティブ・クエンチ","≤ 5 ns デッドタイム","発火即リセット＆高輝度間引き省電力","#1d4ed8")}
      ${t(444,168,244,58,"② 画素並列カウンタ＋TDC","14-bit + サブフレーム外挿","1露出で125–140dB（20–23段HDR）","#0f766e")}
      ${t(444,236,244,58,"③ オンチップ無ノイズビニング","4×4〜9×9 デジタル加算","暗闇ISO 400万カラーを自動生成","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"飽和到達時間T_satから入射光率を逆算",line2:"1回露光で動体破綻ゼロの23段HDR"},{label:"撮影メリット",line1:"太陽と暗室を同時描写しても白飛び皆無",line2:"暗所では自動ビニングで高S/N化"},{label:"検証根拠",line1:"Sony ISSCC 2021 124dB外挿HDR実証",line2:"Canon Sensors 2025 1.053W低消費設計"}]},mirai_fh01_dram_ring_die:{badge:"FH01-08",fhTag:y,zone:"link",title:"第3層サブフレーム積算DRAM＆48本外周銅TSV",analogy:"毎秒数千コマの光子マップを動きに合わせてブレなく合成する記憶層",metric:"10,000 sub-fps",scaleLabel:"3-TIER STACK · 48 COPPER TSVs",accent:"#4f46e5",accentSoft:"#eef2ff",art:e=>`
      <!-- 3 sub-frame photon slices aligning into motion-compensated crisp image -->
      ${[0,1,2].map(i=>`
        <g transform="translate(${92+i*56}, ${112+i*24})">
          <rect x="0" y="0" width="118" height="74" rx="6" fill="url(#${e}_violet)" opacity="${.35+i*.22}" stroke="#4f46e5" stroke-width="1.3"/>
          <text x="59" y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#1e1b4b">Sub-Frame #${i+1}</text>
          <text x="59" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#312e81">1/5,000s 光子マップ</text>
          <circle cx="${38+i*16}" cy="56" r="5" fill="#fbbf24"/>
        </g>
      `).join("")}
      <line x1="334" y1="196" x2="394" y2="196" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#${e}_arr)"/>
      <!-- 4-Quadrant DRAM Bank + TSV Ring -->
      <rect x="404" y="106" width="278" height="186" rx="10" fill="url(#${e}_si)" stroke="#4f46e5" stroke-width="1.5"/>
      <rect x="424" y="124" width="112" height="66" rx="5" fill="#312e81" stroke="#818cf8"/>
      <rect x="550" y="124" width="112" height="66" rx="5" fill="#312e81" stroke="#818cf8"/>
      <rect x="424" y="204" width="112" height="66" rx="5" fill="#312e81" stroke="#818cf8"/>
      <rect x="550" y="204" width="112" height="66" rx="5" fill="#312e81" stroke="#818cf8"/>
      <text x="543" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#e0e7ff">4-Bank 広帯域DRAM (≥256 GB/s)</text>
      <!-- Perimeter Copper TSV Dots -->
      ${Array.from({length:12},(i,l)=>`<circle cx="${420+l*22}" cy="114" r="3" fill="#f59e0b"/><circle cx="${420+l*22}" cy="284" r="3" fill="#f59e0b"/>`).join("")}
      ${r(508,284,382,314,1,"48本外周銅TSV貫通電極","電源・SLVS出力を最短縦配線","#d97706","end")}
    `,cards:[{label:"物理メカニズム",line1:"超高速サブフレームをDRAMへ一時蓄積",line2:"動きベクトル補償で無ノイズ積算"},{label:"撮影メリット",line1:"暗闇で動く動物も手ブレ・被写体ブレ軽減",line2:"外部帯域を圧迫せず高速連写対応"},{label:"設計スペック",line1:"3層積層（SPAD＋Logic＋DRAM）",line2:"チップ内≥256 GB/s / 銅TSV ×48本"}]},mirai_fh01_hv_chargepump_ring:{badge:"FH01-09",fhTag:y,zone:"pkg",title:"20〜28V 温度補償高電圧バイアス・チャージポンプ環",analogy:"温度に合わせて20〜28Vを0.01V単位で自動調整する専用電源リング",metric:"20–28V ±10mV制御",scaleLabel:"α_T ≈ +25 mV/℃ · STAR-RING PDN",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- Star-Ring Perimeter Collar -->
      <rect x="114" y="102" width="276" height="196" rx="14" fill="#0f766e" fill-opacity="0.16" stroke="#0f766e" stroke-width="2"/>
      <rect x="158" y="138" width="188" height="124" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
      <text x="252" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">36×24mm SPAD Die</text>
      <text x="252" y="216" text-anchor="middle" font-size="8.6" font-weight="700" fill="#e0f2fe">4隅対称HV給電（電圧降下ゼロ）</text>
      <!-- 4 Corner Charge-Pump QFN ICs -->
      ${[[124,112],[348,112],[124,256],[348,256]].map(([i,l])=>`
        <rect x="${i}" y="${l}" width="32" height="32" rx="4" fill="#1e293b" stroke="#eab308" stroke-width="1.4"/>
        <text x="${i+16}" y="${l+19}" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fde047">HV</text>
      `).join("")}
      <!-- Right side temperature-tracking formula & loop -->
      ${t(424,102,260,76,"NTC温度連動バイアス追従","V_bias(T) = V_BD + 25mV/℃","寒冷地〜炎天下でPDP感度を一定維持","#0f766e")}
      ${t(424,192,260,76,"4隅スター給電リング","リップル < 1.5 mVpp","明所大電流時の画面周辺シェーディング防止","#d97706")}
      ${_(424,282,260,"パッケージ内完結昇圧で本体配線安全化",!0)}
    `,cards:[{label:"物理メカニズム",line1:"降伏電圧の温度ドリフト(+25mV/℃)を補償",line2:"4隅対称給電で面内過剰バイアス均一化"},{label:"撮影メリット",line1:"夏も冬も露出・感度が狂わない安定描写",line2:"高電圧ノイズの本体回路混入を遮断"},{label:"設計スペック",line1:"QFN昇圧IC×4 ＋ シールドコイル×4",line2:"20〜28V可変 / リップル<1.5mVpp"}]},mirai_fh01_htcc_ceramic_pkg:{badge:"FH01-10",fhTag:y,zone:"pkg",title:"多段キャビティHTCCアルミナセラミック気密パッケージ",analogy:"3階建てチップを1ミクロンも反らせず収める段付き焼き物の器",metric:"ダイ反り < 3 μm",scaleLabel:"PKG: 56.0 × 44.0 mm · HTCC Al2O3",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Stepped Ceramic Bathtub Cross-Section -->
      <path d="M 90 120 L 146 120 L 146 186 L 194 186 L 194 248 L 446 248 L 446 186 L 494 186 L 494 120 L 550 120 L 550 288 L 90 288 Z" fill="url(#${e}_metal)" stroke="#334155" stroke-width="1.5"/>
      <!-- Gold wirebond shelves -->
      <rect x="146" y="182" width="48" height="6" fill="url(#${e}_gold)"/>
      <rect x="446" y="182" width="48" height="6" fill="url(#${e}_gold)"/>
      <!-- 3-Wafer Stack nested cleanly inside -->
      <rect x="218" y="218" width="204" height="24" rx="2" fill="url(#${e}_violet)"/>
      <rect x="218" y="192" width="204" height="24" rx="2" fill="url(#${e}_blue)"/>
      <rect x="218" y="166" width="204" height="24" rx="2" fill="url(#${e}_cyan)"/>
      <!-- Underside LGA Pads + Center CuW Aperture -->
      ${[106,128,150,172,468,490,512,534].map(i=>`<rect x="${i}" y="288" width="12" height="7" rx="2" fill="url(#${e}_gold)"/>`).join("")}
      <rect x="210" y="288" width="220" height="12" rx="3" fill="url(#${e}_cu)"/>
      ${r(170,184,96,94,1,"2段金ワイヤー棚","HVカラー・MLCCを立体収納","#d97706","start")}
      ${r(320,294,560,298,2,"中央CuW直結＆外周LGA","放熱と電源ピンを完全分離","#b45309","start")}
      ${t(566,118,126,118,"高剛性Al₂O₃","370 GPa",`CTE 6.8ppm/K
対角反り<3μm`,"#475569")}
    `,cards:[{label:"物理メカニズム",line1:"Al₂O₃高剛性でフルサイズ大判の反り抑制",line2:"2段キャビティで3層ダイ＋周辺部品収納"},{label:"撮影メリット",line1:"F1.2開放でも画面四隅まで均一なピント",line2:"温度変化・経年劣化に強い完全気密"},{label:"設計スペック",line1:"HTCCアルミナ 56×44mm・銀焼結接合",line2:"外周LGAランド＋側面検査端子"}]},mirai_fh01_gold_wirebond_frame:{badge:"FH01-11",fhTag:y,zone:"link",title:"コバール気密溶接枠＆64本3D放物線金ワイヤーボンド",analogy:"チップの4辺と器を髪の毛より細い純金アーチで結ぶ超精密結線",metric:"L ≈ 1.2 nH / 64本",scaleLabel:"4N Au WIRE · Ø25 μm · 4-SIDE",accent:"#ca8a04",accentSoft:"#fefce8",art:e=>`
      <!-- Ceramic Shelf & Silicon Die Side View -->
      <rect x="92" y="218" width="150" height="72" rx="5" fill="url(#${e}_metal)" stroke="#475569"/>
      <rect x="176" y="214" width="52" height="6" fill="url(#${e}_gold)"/>
      <rect x="282" y="182" width="194" height="108" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1"/>
      <rect x="294" y="176" width="38" height="6" fill="url(#${e}_gold)"/>
      <!-- Parabolic 3D Gold Wirebond Arch -->
      <path d="M 312 178 C 304 114, 240 112, 202 214" fill="none" stroke="url(#${e}_gold)" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M 312 178 C 304 114, 240 112, 202 214" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Coverglass Clearance Line -->
      <line x1="92" y1="112" x2="476" y2="112" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="5 3"/>
      <text x="470" y="105" text-anchor="end" font-size="8.6" font-weight="800" fill="#0284c7">カバーガラス底面（安全クリアランス確保）</text>
      ${r(262,134,496,134,1,"放物線低背金ループ","熱膨張応力をバネ状に吸収","#ca8a04","start")}
      ${r(202,214,496,204,2,"4辺64本対称結線","HV系とSLVS系を分離配線","#0f766e","start")}
      ${t(496,242,196,76,"コバールシーム溶接枠","4N 純金 99.99%","寄生インダクタンス約1.2nH","#ca8a04")}
    `,cards:[{label:"物理メカニズム",line1:"純金放物線アーチが熱応力を弾性吸収",line2:"低背ループで寄生インダクタンス最小化"},{label:"撮影メリット",line1:"極寒〜酷暑の過酷環境でも断線リスク極小",line2:"高周波ノイズ混入を抑えたクリアな信号"},{label:"設計スペック",line1:"4N純金Ø25μmワイヤー×64本（4辺対称）",line2:"Ni/Auめっきコバール気密溶接リング一体"}]},mirai_fh01_mlcc_decoupling_bank:{badge:"FH01-12",fhTag:y,zone:"pkg",title:"パッケージ内36個超低ESL MLCC＆静音LDO電源バンク",analogy:"雪崩カウント瞬間の急な電気不足を真横で補う36個の極小貯水池",metric:"ESL < 120 pH ×36",scaleLabel:"IN-PACKAGE PI · 36 MLCC + 2 LDO",accent:"#b45309",accentSoft:"#fef3c7",art:e=>`
      <!-- Transient Current Spike Suppression Waveform -->
      <rect x="82" y="96" width="320" height="196" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <line x1="112" y1="258" x2="384" y2="258" stroke="#334155" stroke-width="1.4"/>
      <line x1="112" y1="258" x2="112" y2="114" stroke="#334155" stroke-width="1.4"/>
      <!-- Without MLCC huge voltage droop -->
      <path d="M 114 156 L 178 156 Q 204 246 244 190 Q 278 144 380 156" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="234" y="238" font-size="8.4" font-weight="800" fill="#dc2626">基板外電源のみ：大電圧ドロップ</text>
      <!-- With 36 In-Package MLCCs flat rail -->
      <path d="M 114 156 L 178 156 Q 198 168 224 157 L 380 156" fill="none" stroke="#059669" stroke-width="2.6"/>
      <text x="266" y="142" font-size="8.6" font-weight="900" fill="#047857">内蔵36個MLCC：瞬時平滑化！</text>
      <!-- Right side SMD physical sketch -->
      <rect x="436" y="108" width="246" height="92" rx="10" fill="#f8fafc" stroke="#d97706" stroke-width="1.2"/>
      <rect x="462" y="132" width="34" height="44" rx="4" fill="url(#${e}_metal)"/>
      <rect x="496" y="136" width="84" height="36" rx="2" fill="url(#${e}_cu)"/>
      <rect x="580" y="132" width="34" height="44" rx="4" fill="url(#${e}_metal)"/>
      <text x="538" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">0201/0402 MLCC</text>
      <text x="559" y="191" text-anchor="middle" font-size="8.2" font-weight="700" fill="#78350f">四辺包囲 36個＋超低ノイズLDO ×2基</text>
      ${t(436,214,246,78,"電源インテグリティ（PI）","PSRR > 80 dB","ΔV = L·di/dt をダイ数mm直近で吸収","#b45309")}
    `,cards:[{label:"物理メカニズム",line1:"数百万画素同時発火のdi/dtスパイク吸収",line2:"配線ループ長を数mmへ短縮し電圧安定"},{label:"撮影メリット",line1:"明所連写時の横縞ノイズ・感度ムラゼロ",line2:"TDCピコ秒クロックのジッター低減"},{label:"設計スペック",line1:"低ESL MLCC ×36（50V/6.3V混載）",line2:"超低ノイズDFN LDO ×2（PSRR>80dB）"}]},mirai_fh01_slvs_fpc_harness:{badge:"FH01-13",fhTag:y,zone:"link",title:"SLVS-EC 16レーン差動S字フレキシブル基板＆ZIF終端",analogy:"手ブレ補正で動いても100Gbpsを流し続けるS字データ高速道路",metric:"~102.4 Gbps (16L)",scaleLabel:"Z_diff: 100 Ω ± 5% · 28-PIN ZIF",accent:"#ea580c",accentSoft:"#ffedd5",art:e=>`
      <!-- S-Curved FPC Cross-Section & ZIF Connector -->
      <path d="M 92 146 L 186 146 C 254 146, 266 244, 344 244 L 478 244" fill="none" stroke="url(#${e}_cu)" stroke-width="18" stroke-linecap="round"/>
      <path d="M 122 136 L 186 136 C 256 136, 268 234, 344 234 L 430 234" fill="none" stroke="#64748b" stroke-width="4"/>
      <!-- Carbon Stiffener + Gold Fingers + Ivory ZIF Lock -->
      <rect x="424" y="253" width="66" height="10" rx="2" fill="#1e293b"/>
      <rect x="404" y="226" width="22" height="12" rx="2" fill="#f5f0e1" stroke="#94a3b8"/>
      <rect x="434" y="235" width="46" height="6" fill="url(#${e}_gold)"/>
      ${r(268,196,118,248,1,"応力分散S字ベンド","IBIS 5軸駆動 1,000万回耐久","#ea580c","start")}
      ${r(232,140,312,106,2,"銀メッシュEMIシールド","100Ω差動レーン輻射遮断","#475569","start")}
      ${r(456,238,502,178,3,"28極硬質金ZIF端子","カーボン補強＋ロックバー","#ca8a04","start")}
      ${t(502,224,190,92,"SLVS-EC 16レーン","102.4 Gbps","23段HDR・高速光子出力対応","#ea580c")}
    `,cards:[{label:"物理メカニズム",line1:"100Ω差動16レーン＋銀EMIシールド",line2:"滑らかなS字曲線でIBIS屈曲応力分散"},{label:"撮影メリット",line1:"23段HDR動画や高速連写も詰まりゼロ",line2:"無線通信ノイズの画質混入を防止"},{label:"設計スペック",line1:"低誘電LCP/ポリイミド・28極金ZIF",line2:"IBIS可動1,000万回以上屈曲耐性"}]},mirai_fh01_cuw_slug_spreader:{badge:"FH01-14",fhTag:y,zone:"cool",title:"銅タングステン（CuW）低膨張ヒートスラグ＆NTC温度計",analogy:"熱を逃がしつつ歪まず0.05℃で温度を見張る特殊金属放熱板",metric:"k≈200 / CTE 7.2",scaleLabel:"Cu20/W80 · NTC ±0.05℃ KELVIN",accent:"#b45309",accentSoft:"#fef3c7",art:e=>`
      <!-- Thermal Flow from Die -> Ceramic -> CuW Slug + NTC Feedback -->
      <rect x="170" y="102" width="230" height="32" rx="5" fill="url(#${e}_cyan)"/>
      <text x="285" y="122" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">3層SPADダイ（発熱源・DCR温度依存）</text>
      <rect x="148" y="156" width="274" height="58" rx="6" fill="url(#${e}_cu)" stroke="#78350f" stroke-width="1.4"/>
      <text x="285" y="189" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">焼結 Cu20/W80 銅タングステン・スラグ</text>
      <!-- NTC Boss on Left Tab -->
      <rect x="86" y="170" width="62" height="34" rx="5" fill="#065f46" stroke="#047857"/>
      <rect x="102" y="162" width="26" height="14" rx="3" fill="#dc2626"/>
      <text x="115" y="196" text-anchor="middle" font-size="7.8" font-weight="800" fill="#ecfdf5">NTC</text>
      <!-- Downward Heat Arrows -->
      ${[210,260,310,360].map(i=>`<line x1="${i}" y1="136" x2="${i}" y2="246" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>`).join("")}
      <!-- NTC Feedback Loop to HV Ring -->
      <path d="M 115 160 L 115 118 L 166 118" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#${e}_arr)"/>
      <text x="115" y="232" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f766e">±0.05℃監視→28V補正</text>
      ${t(454,102,232,82,"DCR温度倍増則を抑止","ΔT_2× ≈ 8–10℃","明所連続発火熱を直下へ高速排出","#dc2626")}
      ${t(454,198,232,82,"セラミック整合CTE","7.2 ppm/K","純銅(16.5)と違いフルサイズ無反り","#b45309")}
    `,cards:[{label:"物理メカニズム",line1:"銅の高熱伝導とWの低膨張を焼結複合",line2:"DCR指数増大を防ぐ直下高速放熱"},{label:"撮影メリット",line1:"真夏の動画連写後も暗闇画質が荒れない",line2:"NTC連動で露出・感度ドリフト皆無"},{label:"設計スペック",line1:"Cu20/W80 k≈200 W/mK・CTE 7.2 ppm/K",line2:"ケルビン金リード付±0.05℃ NTC一体"}]},mirai_fh01_graphite_thermal_pad:{badge:"FH01-15",fhTag:y,zone:"cool",title:"異方性グラファイト（PGS）面内超拡散＆柔軟TIM層",analogy:"熱を銅の4倍の速さで横へ広げムラを消すハイテク放熱シート",metric:"面内 1,500 W/m·K",scaleLabel:"PGS 0.36mm + TIM 0.42mm · ±0.5℃",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Hotspot Spread Comparison -->
      <rect x="104" y="138" width="320" height="36" rx="5" fill="#38bdf8" fill-opacity="0.38" stroke="#0284c7" stroke-width="1.3"/>
      <text x="264" y="160" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369a1">柔軟シリコーンTIMワッフル（無空隙・応力遮断）</text>
      <rect x="86" y="180" width="356" height="38" rx="5" fill="url(#${e}_si)" stroke="#334155" stroke-width="1.4"/>
      <text x="264" y="203" text-anchor="middle" font-size="10.2" font-weight="800" fill="#f8fafc">熱分解グラファイトシート PGS（面内 1,500 W/m·K）</text>
      <!-- Lateral rapid heat spreading arrows -->
      <line x1="230" y1="232" x2="106" y2="232" stroke="#f97316" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      <line x1="298" y1="232" x2="422" y2="232" stroke="#f97316" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      <text x="264" y="236" text-anchor="middle" font-size="9" font-weight="900" fill="#ea580c">銅の約3.8倍速で横拡散</text>
      ${t(466,110,224,82,"36×24mm面内均一化","ΔT ≤ ±0.5℃","画面中央のDCR熱ムラを根絶","#0284c7")}
      ${t(466,206,224,82,"機械応力アイソレーション","Shore 00-45","ベース締付歪みをダイへ伝えない","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"異方性PGSが中央ホットスポットを瞬間拡散",line2:"柔軟TIMが微細凹凸を埋め応力も絶縁"},{label:"撮影メリット",line1:"画面中央だけザラつく熱シェーディング皆無",line2:"長時間星景・動画撮影の均一暗部"},{label:"設計スペック",line1:"PGS k≈1,500 W/mK（面内）＋TIM k≥6",line2:"36×24mm全面温度偏差 ≤ ±0.5℃"}]},mirai_fh01_precision_mount_base:{badge:"FH01-16",fhTag:y,zone:"cool",title:"CNC 3点キネマティック基準土台＆M1.4トルクスボルト",analogy:"ピント面の傾きを1ミクロン単位で追い込む3点基準の頑丈な土台",metric:"チルト公差 ≤ ±2 μm",scaleLabel:"62.8 × 50.8 mm · 6× M1.4 TORX",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Top-Down 3-Point Kinematic Triangle Schematic -->
      <rect x="96" y="102" width="320" height="202" rx="14" fill="url(#${e}_metal)" stroke="#334155" stroke-width="1.6"/>
      <rect x="136" y="132" width="240" height="142" rx="8" fill="#ffffff" fill-opacity="0.45" stroke="#64748b" stroke-dasharray="4 3"/>
      <!-- Kinematic Triangle -->
      <polygon points="154,140 358,140 256,268" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>
      ${[[154,140],[358,140],[256,268]].map(([i,l])=>`
        <circle cx="${i}" cy="${l}" r="14" fill="#cbd5e1" stroke="#334155" stroke-width="1.3"/>
        <circle cx="${i}" cy="${l}" r="8" fill="url(#${e}_gold)" stroke="#a16207"/>
      `).join("")}
      <!-- 6 M1.4 Torx Bolts -->
      ${[[116,120],[396,120],[116,286],[396,286],[256,114],[256,292]].map(([i,l])=>`<circle cx="${i}" cy="${l}" r="6.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>`).join("")}
      ${r(358,140,444,126,1,"3点真鍮チルト調整シム","F1.2焦点深度内へ平面追い込み","#ca8a04","start")}
      ${r(396,286,444,200,2,"M1.4精密トルクス×6","チタン座金で全16層均等締結","#334155","start")}
      ${t(444,240,244,72,"マグネシウムCNC骨格","公差 ≤ ±2.0 μm","裏面補強リブ＋IBIS軽量慣性設計","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"3点キネマティック基準でガタ・歪みゼロ",line2:"真鍮シムでフランジバックと傾きを微調整"},{label:"撮影メリット",line1:"大口径F1.2でも片ボケゼロの極限解像",line2:"IBIS 5軸手ブレ補正の応答速度向上"},{label:"設計スペック",line1:"CNCマグネシウム 62.8×50.8mm",line2:"3点基準ボス＋M1.4精密ボルト×6"}]}};function Q(e){const i=Z[e];return i?L(i):null}const w="FH02 3層垂直RGB · 86/100点",j={mirai_fh02_optical_hood_bezel:{badge:"FH02-01",fhTag:w,zone:"optic",title:"OLPF撤廃・防湿ガスケット統合CNC光学フードベゼル",analogy:"湿気を防ぎつつローパス不要で光を直通させる3色印の金属枠",metric:"OLPF不要・偽色 0%",scaleLabel:"BEZEL: 58.4 × 46.4 mm · EPDM SEAL",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- Cross-section of Bezel + Titanium Trim + EPDM Gasket over 3-Layer Stack -->
      <rect x="86" y="114" width="124" height="34" rx="5" fill="url(#${e}_si)"/>
      <rect x="406" y="114" width="124" height="34" rx="5" fill="url(#${e}_si)"/>
      <rect x="196" y="108" width="24" height="14" rx="3" fill="url(#${e}_metal)"/>
      <rect x="396" y="108" width="24" height="14" rx="3" fill="url(#${e}_metal)"/>
      <rect x="108" y="148" width="44" height="14" rx="6" fill="#0f766e"/>
      <rect x="464" y="148" width="44" height="14" rx="6" fill="#0f766e"/>
      <!-- 3-Layer RGB stack beneath -->
      <rect x="218" y="198" width="180" height="18" rx="2" fill="url(#${e}_blue)"/>
      <rect x="218" y="220" width="180" height="18" rx="2" fill="url(#${e}_green)"/>
      <rect x="218" y="242" width="180" height="18" rx="2" fill="url(#${e}_red)"/>
      <text x="308" y="280" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">OLPF不要 → 3層RGB直達で解像低下ゼロ</text>
      <!-- Full spectrum ray straight in -->
      <line x1="274" y1="84" x2="274" y2="196" stroke="#2563eb" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <line x1="308" y1="84" x2="308" y2="218" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <line x1="342" y1="84" x2="342" y2="240" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      ${r(130,155,86,214,1,"連続EPDM防湿ガスケット","外部湿気侵入を一次遮断","#0f766e","start")}
      ${t(542,114,152,166,"ベイヤー撤廃効果","偽色 0%",`ローパスフィルター
完全不要で高MTF
＋光路長短縮`,"#2563eb")}
    `,cards:[{label:"物理メカニズム",line1:"1画素RGB完全取得でOLPFが物理不要",line2:"ベゼル直下EPDMで一次防湿シール形成"},{label:"撮影メリット",line1:"衣装や建築の細部でモアレ・偽色が完全消滅",line2:"同じ画素数でも際立つネイティブ解像感"},{label:"設計スペック",line1:"5軸CNCベゼル＋チタン開口トリム",line2:"連続EPDM防湿ガスケット・RGB印付"}]},mirai_fh02_ald_tfe_barrier:{badge:"FH02-02",fhTag:w,zone:"optic",title:"多層ALD/TFE超防湿バリア封止ガラス窓（10年耐久）",analogy:"水分子1個も通さない原子レベルの超極薄シールド窓",metric:"WVTR ≤ 10⁻⁶",scaleLabel:"ALD Al2O3/TiO2 · UV CUT < 395 nm",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Alternating Inorganic ALD + Organic Buffer TFE Multilayer -->
      <rect x="92" y="148" width="332" height="18" fill="#0284c7" opacity="0.82"/>
      <rect x="92" y="166" width="332" height="14" fill="#c4b5fd" opacity="0.72"/>
      <rect x="92" y="180" width="332" height="18" fill="#0f766e" opacity="0.82"/>
      <rect x="92" y="198" width="332" height="14" fill="#c4b5fd" opacity="0.72"/>
      <rect x="92" y="212" width="332" height="22" fill="url(#${e}_glass)" stroke="#0284c7"/>
      <!-- Bouncing H2O / O2 / UV arrows -->
      <polyline points="156,88 156,144 128,116" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      <text x="156" y="82" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">H₂O / O₂ 遮断</text>
      <polyline points="244,88 244,144 220,116" fill="none" stroke="#7c3aed" stroke-width="2"/>
      <text x="244" y="82" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7c3aed">UV <395nm 遮断</text>
      <!-- Visible RGB passing cleanly -->
      <line x1="346" y1="88" x2="346" y2="288" stroke="#059669" stroke-width="2.6" marker-end="url(#${e}_arr_g)"/>
      <text x="358" y="274" font-size="9" font-weight="800" fill="#047857">400–700nm 透過 >99%</text>
      ${t(452,102,236,84,"超防湿バリア性能","≤ 10⁻⁶ g/m²/day","Al₂O₃/TiO₂交互ALD＋有機バッファ","#0284c7")}
      ${t(452,200,236,84,"長期耐久ロードマップ","10年実用目標","OLED TFE量産技術をフルサイズへ転用","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"無ピンホールALD無機膜が水分拡散を迂回阻止",line2:"395nm未満の劣化UV光を急峻カット"},{label:"撮影メリット",line1:"雨天・海辺・長期保管でも発色劣化を防止",line2:"可視光99%透過で明るさを損なわない"},{label:"設計スペック",line1:"WVTR ≤ 10⁻⁶ g/(m²·day) / OD>4 UV遮断",line2:"コバール枠＋パリレン二重側面封止"}]},mirai_fh02_top_ito_electrode:{badge:"FH02-03",fhTag:w,zone:"active",title:"最上層・極薄透明ITO共通電極＆透過ロス物理収支",analogy:"光を通しながら全面へ均一に電圧をかける極薄透明シート",metric:"単層透過 92–95%",scaleLabel:"4–6 INTERFACES · SHEET R ≤ 15 Ω/sq",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Optical Throughput Budget Bar Chart: Bayer vs FH02 (honest ITO loss) -->
      <rect x="84" y="102" width="356" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="262" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">白色光・実効光利用率の物理収支（透明電極ロス込み）</text>
      <!-- Bayer bar -->
      <text x="98" y="160" font-size="9" font-weight="800" fill="#475569">2026 ベイヤー配列</text>
      <rect x="98" y="168" width="84" height="24" rx="4" fill="#94a3b8"/>
      <rect x="182" y="168" width="230" height="24" rx="4" fill="#fee2e2" stroke="#fca5a5"/>
      <text x="140" y="184" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">25–28%</text>
      <text x="296" y="184" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">約2/3をCFで熱廃棄</text>
      <!-- FH02 Nature 2025 -->
      <text x="98" y="216" font-size="9" font-weight="800" fill="#0284c7">FH02 Nature 2025 実証</text>
      <rect x="98" y="224" width="164" height="22" rx="4" fill="url(#${e}_cyan)"/>
      <text x="180" y="239" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">実測 47–53%（約2倍）</text>
      <!-- FH02 2028 Target -->
      <text x="98" y="268" font-size="9" font-weight="800" fill="#047857">FH02 2028 極薄ITO目標</text>
      <rect x="98" y="274" width="224" height="20" rx="4" fill="url(#${e}_green)"/>
      <rect x="322" y="274" width="90" height="20" rx="4" fill="#e0f2fe" stroke="#7dd3fc"/>
      <text x="210" y="288" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">60–75%（2.0〜2.8倍）</text>
      <text x="367" y="288" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0369a1">ITOロス</text>
      ${t(462,108,226,86,"極薄低温スパッタITO","T ≥ 92–95%/層","成膜<100℃で下層ペロブスカイト保護","#0284c7")}
      ${t(462,208,226,86,"外周銀バスバー枠","≤ 15 Ω/sq","画面中央のRC遅延とシェーディング防止","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"4〜6界面のITO光ロスを織り込んだ誠実設計",line2:"外周銀バスバーで全面均一バイアス印加"},{label:"撮影メリット",line1:"透明電極損失込みでも現行比2〜2.8倍の光量",line2:"高感度+1.0〜1.5段の純粋なS/N向上"},{label:"設計スペック",line1:"低温ソフトスパッタITO/IZO (<100℃)",line2:"可視透過92–95% / シート抵抗≤15Ω/sq"}]},mirai_fh02_blue_perovskite_layer:{badge:"FH02-04",fhTag:w,zone:"active",title:"第1受光層：コバルト青（400–500nm）PVDペロブスカイト膜",analogy:"青い光だけ電気に変え、緑と赤は素通りさせる宝石の1階膜",metric:"Blue EQE 53%→70%",scaleLabel:"Eg ≈ 2.45 eV · λ = 400–500 nm",accent:"#2563eb",accentSoft:"#dbeafe",art:e=>`
      <!-- 3-Layer Bandgap Cascade Highlighting Blue Top Layer -->
      <rect x="92" y="136" width="286" height="52" rx="7" fill="url(#${e}_blue)" stroke="#1e3a8a" stroke-width="2"/>
      <text x="235" y="160" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">Layer 1: 青ペロブスカイト (Eg ≈ 2.45 eV)</text>
      <text x="235" y="177" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dbeafe">400–500 nm 急峻吸収 ・ Nature 2025 EQE 53%</text>
      <!-- Lower green/red dimmed context -->
      <rect x="92" y="206" width="286" height="32" rx="5" fill="#059669" opacity="0.28" stroke="#059669" stroke-dasharray="4 2"/>
      <text x="235" y="226" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">Layer 2: 緑層（500–600 nm透過到達）</text>
      <rect x="92" y="250" width="286" height="32" rx="5" fill="#dc2626" opacity="0.24" stroke="#dc2626" stroke-dasharray="4 2"/>
      <text x="235" y="270" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">Layer 3: 赤層（600–700 nm透過到達）</text>
      <!-- Rays: Blue absorbed, Green & Red pass straight through -->
      <line x1="158" y1="84" x2="158" y2="152" stroke="#2563eb" stroke-width="3" marker-end="url(#${e}_arr_b)"/>
      <circle cx="158" cy="162" r="7" fill="#fde047"/>
      <line x1="235" y1="84" x2="235" y2="218" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <line x1="312" y1="84" x2="312" y2="262" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      ${t(406,102,280,74,"Foveon超えの急峻色分離","誤差 0.18 vs 0.56","直接遷移バンドギャップ端で濁りゼロ","#2563eb")}
      ${t(406,188,280,74,"低温真空共蒸着（PVD）","下層非再溶解成膜","溶液スピンコートと違い3層積層可能","#0f766e")}
      ${_(406,274,280,"ASI鉛フリー無毒化(Sn/Bi系)が2028の鍵",!0)}
    `,cards:[{label:"物理メカニズム",line1:"2.45eV直接遷移端で400–500nmのみ吸収",line2:"500nm超の緑・赤光は透明窓として通過"},{label:"撮影メリット",line1:"ベイヤー25%配置比で青解像＆感度が倍増",line2:"青空や海面の滑らかなグラデーション"},{label:"検証根拠",line1:"ETH Zurich/Empa Nature 2025 EQE 53%",line2:"Frobenius色誤差 0.18（Foveon 0.56）"}]},mirai_fh02_etl_htl_interlayer_1:{badge:"FH02-05",fhTag:w,zone:"active",title:"第1層間ETL/HTL電荷輸送＆光学透明絶縁スペーサ",analogy:"青と緑の電気が混線しないよう仕切るナノ交通整理シート",metric:"層間混線 < 0.05%",scaleLabel:"ETL / SPACER / HTL · T ≥ 96%",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
      <!-- Band-alignment / carrier separation diagram -->
      <rect x="88" y="102" width="324" height="44" rx="6" fill="url(#${e}_blue)"/>
      <text x="250" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Layer 1: 青ペロブスカイト (e⁻ / h⁺ 生成)</text>
      <rect x="88" y="152" width="324" height="24" rx="3" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="250" y="168" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">ETL（電子輸送層 SnO₂/C₆₀）→ 青ビアへ抽出</text>
      <rect x="88" y="180" width="324" height="24" rx="3" fill="#f1f5f9" stroke="#475569" stroke-dasharray="4 2"/>
      <text x="250" y="196" text-anchor="middle" font-size="8.8" font-weight="800" fill="#334155">屈折率整合・光学透明絶縁スペーサ（電気完全遮断）</text>
      <rect x="88" y="208" width="324" height="24" rx="3" fill="#dcfce7" stroke="#059669"/>
      <text x="250" y="224" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">HTL（正孔輸送層 NiOₓ系）← 緑層の正孔回収</text>
      <rect x="88" y="238" width="324" height="44" rx="6" fill="url(#${e}_green)"/>
      <text x="250" y="264" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Layer 2: 緑ペロブスカイト（500–600 nm）</text>
      ${t(442,108,246,82,"屈折率整合設計","T > 96% (>500nm)","青/緑層間のフレネル干渉リップル抑制","#0284c7")}
      ${t(442,204,246,82,"電気的完全絶縁","クロストーク <0.05%","電子注入障壁で逆流暗電流も阻止","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"電子と正孔を逆方向へ高速分離抽出",line2:"透明絶縁スペーサが上下層の電気混線を遮断"},{label:"撮影メリット",line1:"濁りのない鮮やかな青・緑の独立発色",line2:"暗電流逆流を抑えた高S/N階調"},{label:"設計スペック",line1:"ETL＋絶縁スペーサ＋HTL 多層ナノ膜",line2:"透過率≥96% / 層間混線 < 0.05%"}]},mirai_fh02_green_perovskite_layer:{badge:"FH02-06",fhTag:w,zone:"active",title:"第2受光層：エメラルド緑（500–600nm）ペロブスカイト／OPF膜",analogy:"明るさの主役「緑の光」を全画素100%で捕まえる2階膜",metric:"Green EQE 47%→70%",scaleLabel:"Eg ≈ 2.05 eV · 100% FILL FACTOR",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <!-- Bayer 50% G checkerboard vs FH02 100% Full-Area Green -->
      <rect x="84" y="106" width="188" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="178" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">2026 ベイヤー（緑は50%のみ）</text>
      ${[0,1,2,3].map(i=>[0,1,2,3].map(l=>{const a=(i+l)%2===0?"#10b981":i%2===0?"#ef4444":"#3b82f6",o=(i+l)%2===0?"0.92":"0.26";return`<rect x="${108+l*35}" y="${140+i*32}" width="31" height="28" rx="4" fill="${a}" opacity="${o}"/>`}).join("")).join("")}
      <!-- Arrow -->
      <line x1="282" y1="196" x2="318" y2="196" stroke="#059669" stroke-width="2.8" marker-end="url(#${e}_arr_g)"/>
      <!-- FH02 100% Full-Area Green Layer -->
      <rect x="328" y="106" width="188" height="176" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="422" y="128" text-anchor="middle" font-size="9.5" font-weight="900" fill="#065f46">FH02 第2層（全画素100%緑！）</text>
      ${[0,1,2,3].map(i=>[0,1,2,3].map(l=>`
          <rect x="${352+l*35}" y="${140+i*32}" width="31" height="28" rx="4" fill="url(#${e}_green)"/>
          <circle cx="${367+l*35}" cy="${154+i*32}" r="4.2" fill="#ecfdf5" stroke="#065f46" stroke-width="1"/>
        `).join("")).join("")}
      ${t(532,108,160,82,"実測→目標EQE","47% → 65%+",`Nature 2025実証
OPF知見も合流`,"#059669")}
      ${t(532,200,160,82,"輝度解像MTF","100% 面積",`デモザイク補間なし
葉脈・織物を緻密描写`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"2.05eVバンドギャップで500–600nm全吸収",line2:"青用垂直ビアの絶縁貫通カラーを内蔵"},{label:"撮影メリット",line1:"輝度の要である緑を全画素100%で取得",line2:"木の葉や建築の繊細な輪郭が圧倒的に鮮鋭"},{label:"検証根拠",line1:"ETH/Empa Nature 2025 Green EQE 47%",line2:"Panasonic 2023 OPF有機薄膜GS基盤"}]},mirai_fh02_etl_htl_interlayer_2:{badge:"FH02-07",fhTag:w,zone:"active",title:"第2層間ETL/HTL＆低赤外吸収・中層ITO読出しメッシュ",analogy:"緑の電気を集め赤い光を素通しする中2階の透明電極メッシュ",metric:"赤帯透過 ≥ 94%",scaleLabel:"RC DELAY < 50 ns · IZO / Ag GRID",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Mid-ITO Grid Top View with pixel boundary silver micro-bars -->
      <rect x="92" y="106" width="286" height="186" rx="10" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.4"/>
      ${[140,188,236,284,332].map(i=>`<line x1="${i}" y1="112" x2="${i}" y2="286" stroke="#475569" stroke-width="2.4"/>`).join("")}
      ${[148,198,248].map(i=>`<line x1="98" y1="${i}" x2="372" y2="${i}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>`).join("")}
      <text x="235" y="188" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">IZO / ITO 透明電極 ＋ 画素境界銀バス</text>
      <text x="235" y="210" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">600–700nm 赤色光を ≥94% 下層へ透過</text>
      ${t(406,108,280,82,"低赤外プラズマ吸収IZO","T_red ≥ 94%","長波長赤光が自由電子に吸収されない配合","#dc2626")}
      ${t(406,206,280,82,"グローバルシャッター対応","τ_RC < 50 ns","銀マイクロ格子が全面同時リセットを高速化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"低キャリア濃度IZOで赤帯の自由電子吸収抑制",line2:"画素境界の極細銀ラインでRC時定数短縮"},{label:"撮影メリット",line1:"3層目の赤チャンネルまで明るく鮮明に届く",line2:"3色同時グローバルシャッター動作を支える"},{label:"設計スペック",line1:"赤帯(600–700nm)透過率 ≥ 94%",line2:"電荷読出し時定数 τ_RC < 50 ns"}]},mirai_fh02_red_perovskite_layer:{badge:"FH02-08",fhTag:w,zone:"active",title:"第3受光層：ルビー赤（600–700nm）狭バンドギャップ膜＆反射回収",analogy:"赤い花びらや夕焼けを全面100%で受け止める3階建て最下層",metric:"Red EQE 50%→70%",scaleLabel:"Eg ≈ 1.72 eV · DOUBLE-PASS W-MIRROR",accent:"#dc2626",accentSoft:"#fef2f2",art:e=>`
      <!-- Double-pass Red Absorption over Tungsten Bottom Mirror Electrode -->
      <rect x="92" y="138" width="320" height="72" rx="7" fill="url(#${e}_red)" stroke="#991b1b" stroke-width="1.6"/>
      <text x="252" y="170" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">Layer 3: ルビー赤ペロブスカイト (Eg ≈ 1.72 eV)</text>
      <text x="252" y="188" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffe4e6">600–700 nm 全面100%吸収（ベイヤー25%の4倍面積）</text>
      <!-- Tungsten bottom mirror reflector -->
      <rect x="92" y="210" width="320" height="22" rx="3" fill="url(#${e}_metal)" stroke="#475569"/>
      <text x="252" y="225" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">底面タングステン反射コレクター電極（ダブルパス回収）</text>
      <!-- Double-pass red photon bounce -->
      <polyline points="178,86 178,208 216,158" fill="none" stroke="#fde047" stroke-width="2.6" marker-end="url(#${e}_arr)"/>
      <text x="226" y="114" font-size="9" font-weight="800" fill="#dc2626">透過しかけた赤光子を反射回収</text>
      ${t(440,108,248,82,"ベイヤー最大弱点を克服","25% → 100% 面積","赤花・肌色・夕焼けの解像感が劇的向上","#dc2626")}
      ${t(440,206,248,82,"実測→目標EQE","50% → 65%+","Nature 2025実証：現行赤画素の2倍超","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"1.72eV狭バンドギャップで600–700nm吸収",line2:"底面タングステン反射で長波長を二重回収"},{label:"撮影メリット",line1:"赤いバラやポートレート肌色が塗り潰れない",line2:"720nm超の赤外を自然透過し色再現向上"},{label:"検証根拠",line1:"ETH Zurich/Empa Nature 2025 Red EQE 50%",line2:"ベイヤー25%比で空間サンプリング2×化"}]},mirai_fh02_vertical_via_pillars:{badge:"FH02-09",fhTag:w,zone:"link",title:"3段階スタッガード垂直RGBマイクロビア柱（3色独立抽出）",analogy:"1・2・3階から3色の電気を別々のエレベーターで地下へ運ぶ金属柱",metric:"面積損失 < 6% / 3柱",scaleLabel:"3-HEIGHT W/Cu VIAS · ALD ISOLATED",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <!-- 3-Layer Stack pierced by 3 staggered height pillars down to ROIC -->
      <rect x="86" y="106" width="336" height="32" rx="4" fill="url(#${e}_blue)" opacity="0.82"/>
      <rect x="86" y="150" width="336" height="32" rx="4" fill="url(#${e}_green)" opacity="0.82"/>
      <rect x="86" y="194" width="336" height="32" rx="4" fill="url(#${e}_red)" opacity="0.82"/>
      <rect x="86" y="246" width="336" height="44" rx="6" fill="url(#${e}_si)" stroke="#0f172a"/>
      <text x="254" y="272" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">3-Ch 同時RGB CMOS ROIC 着地パッド（B / G / R独立）</text>
      <!-- Tall Blue Via -->
      <rect x="148" y="114" width="18" height="136" rx="2" fill="url(#${e}_cu)" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="157" cy="118" r="6" fill="url(#${e}_gold)"/>
      <text x="157" y="98" text-anchor="middle" font-size="8.6" font-weight="900" fill="#2563eb">青ビア(長)</text>
      <!-- Mid Green Via -->
      <rect x="245" y="158" width="18" height="92" rx="2" fill="url(#${e}_cu)" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="254" cy="162" r="6" fill="url(#${e}_gold)"/>
      <text x="254" y="146" text-anchor="middle" font-size="8.6" font-weight="900" fill="#059669">緑ビア(中)</text>
      <!-- Short Red Via -->
      <rect x="342" y="202" width="18" height="48" rx="2" fill="url(#${e}_cu)" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="351" cy="206" r="6" fill="url(#${e}_gold)"/>
      <text x="351" y="190" text-anchor="middle" font-size="8.6" font-weight="900" fill="#dc2626">赤ビア(短)</text>
      ${t(448,108,240,82,"ALD側壁絶縁ライナー","短絡・混色 0%","長ビアが下層を貫通しても完全絶縁","#d97706")}
      ${t(448,206,240,82,"微細化スケーリング難所","r ≈ 180 nm 目標","2–4μm画素へ3柱を収めるBEOL技術","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"短・中・長3種の垂直柱で各層を独立接続",line2:"ALD絶縁側壁が貫通層との短絡を防止"},{label:"撮影メリット",line1:"3色同時並列読出しで時間・空間ズレゼロ",line2:"受光面積損失6%未満で高感度維持"},{label:"量産課題",line1:"8×8試作から数千万画素への微細化壁",line2:"300mm BEOL高アスペクトビアが鍵"}]},mirai_fh02_passivation_darkblock:{badge:"FH02-10",fhTag:w,zone:"active",title:"ASI設計・粒界パッシベーション＆暗電流5桁低減ナノ膜",analogy:"結晶のスキマを分子で塞ぎ暗ノイズを10万分の1へ封じる魔法膜",metric:"暗電流 10⁻⁵倍目標",scaleLabel:"ASI / PeroMAS · 5-ORDER GAP BRIDGE",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
      <!-- Log-scale Dark Current Gap Bridge: 2025 Nature -> 2028 ASI Target -> Si-CMOS -->
      <rect x="84" y="100" width="376" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="272" y="122" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">暗電流密度（対数スケール）：5桁の壁への挑戦</text>
      <!-- 2025 bar -->
      <text x="98" y="156" font-size="8.8" font-weight="800" fill="#dc2626">2025 Nature試作（10–50 nA/cm²）</text>
      <rect x="98" y="164" width="332" height="22" rx="4" fill="#ef4444"/>
      <text x="264" y="179" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">約数万 e⁻/s/pix（暗所撮影には5桁高い）</text>
      <!-- 2028 ASI Target -->
      <text x="98" y="214" font-size="8.8" font-weight="800" fill="#7c3aed">2028 FH02 ASI設計パッシベーション目標</text>
      <rect x="98" y="222" width="118" height="22" rx="4" fill="url(#${e}_violet)"/>
      <text x="226" y="237" font-size="8.6" font-weight="800" fill="#5b21b6">← 粒界終端＋High-K障壁で5桁低減</text>
      <!-- 2026 Si-CMOS reference -->
      <text x="98" y="268" font-size="8.8" font-weight="800" fill="#047857">2026 現行Si-CMOS基準</text>
      <rect x="98" y="274" width="44" height="14" rx="3" fill="#059669"/>
      <text x="152" y="285" font-size="8.4" font-weight="700" fill="#065f46">0.02–0.05 e⁻/s/pix（常温基準）</text>
      ${t(480,106,208,86,"ASI材料探索の核心","PeroMAS 発展系","双性イオン分子＋Al₂O₃トンネル障壁","#7c3aed")}
      ${t(480,206,208,86,"自律実験室ループ","探索速度 100×","欠陥トラップ密度を極限まで低減","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"多結晶粒界トラップを分子パッシベーション",line2:"ROIC電極からの熱電子逆流を障壁ブロック"},{label:"撮影メリット",line1:"夜景や長時間露光でも黒が締まる暗部耐性",line2:"試作段階の最大弱点を本質解決"},{label:"検証根拠",line1:"Nature 2025暗電流基準（10–50 nA/cm²）",line2:"arXiv:2602.13312v2 PeroMAS AI材料探索"}]},mirai_fh02_cmos_roic_wafer:{badge:"FH02-11",fhTag:w,zone:"active",title:"300mm互換 3ch同時RGBグローバルシャッターCMOS ROIC",analogy:"受光は上へ任せ、シリコン100%を3色同時変換に使う専用頭脳板",metric:"100%回路面積・GS",scaleLabel:"300mm SI-CMOS ROIC · 3× 16-BIT ADC",accent:"#1e40af",accentSoft:"#dbeafe",art:e=>`
      <!-- ROIC Floorplan Diagram showing Top/Bottom 16-bit RGB ADC Banks & 100% Si Area -->
      <rect x="90" y="102" width="332" height="196" rx="10" fill="url(#${e}_si)" stroke="#1e40af" stroke-width="1.6"/>
      <!-- Top & Bottom 3-Ch ADC Banks -->
      <rect x="108" y="114" width="296" height="28" rx="4" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="256" y="132" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dbeafe">上部 16-bit 3ch同時並列カラムADCバンク（B/G/R）</text>
      <rect x="108" y="258" width="296" height="28" rx="4" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="256" y="276" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dbeafe">下部 16-bit 3ch同時並列カラムADCバンク（B/G/R）</text>
      <!-- Center 3-Ch Global Shutter Storage Matrix -->
      <rect x="108" y="152" width="296" height="96" rx="6" fill="#0f172a" stroke="#d97706" stroke-width="1.2"/>
      ${[0,1,2].map(i=>{const l=["#2563eb","#059669","#dc2626"],a=["B 蓄積ノード+CDS","G 蓄積ノード+CDS","R 蓄積ノード+CDS"];return`<rect x="${122+i*92}" y="166" width="84" height="68" rx="5" fill="${l[i]}" fill-opacity="0.32" stroke="${l[i]}" stroke-width="1.3"/><text x="${164+i*92}" y="204" text-anchor="middle" font-size="8.4" font-weight="800" fill="#f8fafc">${a[i]}</text>`}).join("")}
      ${t(448,108,240,82,"光電変換と回路完全分離","Si面積 100% 活用","巨大FWC蓄積容量＋歪みゼロGS両立","#1e40af")}
      ${t(448,206,240,82,"300mm既存ファブ量産","BEOL低温積層","Panasonic OPF先行実証と同じ量産基盤","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"受光面を上層分離しSi面積を100%回路化",line2:"画素直下にB/G/R 3ch蓄積容量＋GS実装"},{label:"撮影メリット",line1:"3色同時グローバルシャッターで動体歪みゼロ",line2:"広いダイナミックレンジと16-bit豊かな階調"},{label:"量産民主化",line1:"既存300mmシリコン工場でROICを大量製造",line2:"後工程でPVD 3層膜を低温一括成膜"}]},mirai_fh02_color_matrix_dsp:{badge:"FH02-12",fhTag:w,zone:"link",title:"分光クロストーク3×3カラーマトリクスDSP＆温度補償ダイ",analogy:"気温によるわずかな色ズレを整えノイズを増やさず美発色する色頭脳",metric:"条件数 cond(M)≈1.3",scaleLabel:"3×3 SYSTOLIC MAC · dEg/dT COMP",accent:"#4338ca",accentSoft:"#eef2ff",art:e=>`
      <!-- 3x3 Color Matrix Transformation Flow -->
      <rect x="86" y="122" width="122" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="147" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">3層生信号</text>
      <rect x="104" y="156" width="86" height="28" rx="4" fill="url(#${e}_blue)"/><text x="147" y="174" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">I_Blue</text>
      <rect x="104" y="192" width="86" height="28" rx="4" fill="url(#${e}_green)"/><text x="147" y="210" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">I_Green</text>
      <rect x="104" y="228" width="86" height="28" rx="4" fill="url(#${e}_red)"/><text x="147" y="246" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">I_Red</text>
      <line x1="212" y1="200" x2="254" y2="200" stroke="#4338ca" stroke-width="2.4" marker-end="url(#${e}_arr)"/>
      <!-- 3x3 Systolic DSP Matrix -->
      <rect x="260" y="114" width="166" height="172" rx="10" fill="url(#${e}_violet)" stroke="#312e81" stroke-width="1.5"/>
      <text x="343" y="138" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">3×3 動的補正行列 M(T)</text>
      ${[0,1,2].map(i=>[0,1,2].map(l=>`
          <rect x="${280+l*44}" y="${152+i*36}" width="38" height="28" rx="4" fill="${i===l?"#fef08a":"#312e81"}" opacity="${i===l?"0.95":"0.55"}"/>
          <text x="${299+l*44}" y="${170+i*36}" text-anchor="middle" font-size="8.6" font-weight="900" fill="${i===l?"#713f12":"#e0e7ff"}">${i===l?"0.94":"-0.04"}</text>
        `).join("")).join("")}
      <text x="343" y="274" text-anchor="middle" font-size="8.4" font-weight="800" fill="#e0e7ff">対角優位 → 色ノイズ増幅極小</text>
      ${t(454,108,234,82,"Foveonとの決定差","cond(M) ≈ 1.3","Foveonは非対角項が大きく暗所色濁り","#4338ca")}
      ${t(454,206,234,82,"dE_g/dT 温度色補償","CIE高精度再現","温度による吸収端シフトを即時補正","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"急峻な色分離により補正行列がほぼ対角化",line2:"温度依存バンドギャップシフトを動的補正"},{label:"撮影メリット",line1:"暗所でもカラーノイズが暴れない純粋発色",line2:"メーカー固有色科学を16-bitで精密出力"},{label:"設計スペック",line1:"3×3シストリックMACアレイ＋温度LUT",line2:"条件数 cond(M)≈1.3 / Cu-Cu直下積層"}]},mirai_fh02_hermetic_ceramic_carrier:{badge:"FH02-13",fhTag:w,zone:"pkg",title:"乾燥窒素パージ完全気密セラミックキャリア＆溶接フランジ",analogy:"カラカラの乾燥窒素を閉じ込めてレーザー溶接する焼き物の金庫",metric:"リーク < 10⁻⁹",scaleLabel:"DRY N2 DEW POINT ≤ -60℃ · MIL-883",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Hermetic Ceramic Vessel + Laser Seam Weld + Desiccant Moat -->
      <path d="M 92 126 L 146 126 L 146 210 L 194 210 L 194 248 L 434 248 L 434 210 L 482 210 L 482 126 L 536 126 L 536 286 L 92 286 Z" fill="url(#${e}_metal)" stroke="#334155" stroke-width="1.5"/>
      <!-- Kovar Seam-Weld Flange + Laser Beam -->
      <rect x="92" y="114" width="54" height="12" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="482" y="114" width="54" height="12" fill="#94a3b8" stroke="#1e293b"/>
      <rect x="114" y="98" width="400" height="16" rx="3" fill="url(#${e}_glass)" stroke="#0284c7"/>
      <!-- Desiccant Moat highlights -->
      <rect x="150" y="182" width="40" height="24" rx="4" fill="url(#${e}_green)"/>
      <rect x="438" y="182" width="40" height="24" rx="4" fill="url(#${e}_green)"/>
      <!-- Dry N2 Cavity Label -->
      <text x="314" y="148" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f766e">超高純度 乾燥N₂雰囲気（露点 ≤ −60℃）</text>
      <!-- Stack inside -->
      <rect x="218" y="170" width="192" height="16" fill="url(#${e}_blue)"/>
      <rect x="218" y="188" width="192" height="16" fill="url(#${e}_green)"/>
      <rect x="218" y="206" width="192" height="16" fill="url(#${e}_red)"/>
      <rect x="218" y="224" width="192" height="20" fill="url(#${e}_si)"/>
      ${r(122,114,554,118,1,"レーザーシーム溶接","金属同士の完全気密接合","#334155","start")}
      ${r(458,194,554,184,2,"内周ゲッターモート","乾燥剤リング専用格納溝","#059669","start")}
      ${t(554,224,140,84,"完全ハーメチック","< 10⁻⁹ He",`MIL-STD-883
樹脂レス無機封止`,"#475569")}
    `,cards:[{label:"物理メカニズム",line1:"アルミナ＋コバール溶接で水分透過ゼロ",line2:"露点−60℃乾燥窒素パージ＋専用モート"},{label:"撮影メリット",line1:"熱帯雨林から海辺まで10年安心の耐久性",line2:"大判フルサイズ平面度を精密維持"},{label:"設計スペック",line1:"56×44mm HTCC＋コバールレーザー溶接枠",line2:"Heリーク率 < 10⁻⁹ atm·cm³/s"}]},mirai_fh02_desiccant_getter_ring:{badge:"FH02-14",fhTag:w,zone:"pkg",title:"内周モート多孔質MOF/CaO水分・酸素ゲッターリング",analogy:"10年間に残った微量水分や酸素を吸い続けるハイテク乾燥剤リング",metric:"H₂O < 0.1 ppm",scaleLabel:"MOF / CaO GETTER · ePTFE DUST GUARD",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <!-- Zoomed Cross-Section of Getter Ring with ePTFE Dust Guard & Titanium Clip -->
      <rect x="96" y="170" width="290" height="86" rx="10" fill="url(#${e}_green)" stroke="#065f46" stroke-width="1.6"/>
      <text x="241" y="218" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">多孔質 MOF / CaO 化学吸着ゲッター層</text>
      <!-- ePTFE vapor-permeable dust-blocking top film -->
      <rect x="96" y="152" width="290" height="18" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="241" y="164.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#334155">微多孔 ePTFE 蒸気透過・粉塵完全遮断メンブレン</text>
      <!-- Titanium Clamp Clips Left & Right -->
      <rect x="86" y="146" width="26" height="118" rx="4" fill="url(#${e}_metal)" stroke="#475569"/>
      <rect x="370" y="146" width="26" height="118" rx="4" fill="url(#${e}_metal)" stroke="#475569"/>
      <!-- H2O / O2 absorbed downward -->
      ${[166,241,316].map(i=>`<line x1="${i}" y1="92" x2="${i}" y2="188" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_b)"/>`).join("")}
      <text x="241" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">残留・微量脱ガス H₂O / O₂ 分子を化学捕集</text>
      ${t(424,108,264,82,"三重防湿の最終防衛線","H₂O < 0.1 ppm","O₂ < 1 ppm を10年間維持する吸着余力","#059669")}
      ${t(424,206,264,82,"耐衝撃チタンクランプ ×8","> 1,000 G 保持","ePTFE膜で光学面への粉塵飛散ゼロ","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"MOF/CaO化学吸着で極微量水分・酸素除去",line2:"ePTFE微多孔膜が蒸気のみ通し粉塵遮断"},{label:"撮影メリット",line1:"ペロブスカイト層の経年色変化・劣化を防止",line2:"受光面へのダスト汚染リスクもゼロ"},{label:"設計スペック",line1:"内周モート全周リング＋チタンクリップ×8",line2:"内部維持 H₂O<0.1ppm / O₂<1ppm"}]},mirai_fh02_highspeed_fpc_array:{badge:"FH02-15",fhTag:w,zone:"link",title:"左右対称3倍帯域デュアルS字FPC＆IBIS反力ゼロ設計",analogy:"3倍の色データを左右2本の翼から流し手ブレ補正も安定させる二刀流配線",metric:"3× RGB帯域・対称",scaleLabel:"DUAL 24-PIN ZIF · 32× MLCC BANK",accent:"#ea580c",accentSoft:"#ffedd5",art:e=>`
      <!-- Symmetric Left + Right S-FPCs Balancing IBIS Forces -->
      <rect x="256" y="136" width="152" height="106" rx="10" fill="url(#${e}_si)" stroke="#0f766e" stroke-width="1.6"/>
      <text x="332" y="182" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">FH02 3層RGB</text>
      <text x="332" y="200" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a7f3d0">3× フルカラー情報</text>
      <!-- Left FPC Wing -->
      <path d="M 256 188 L 194 188 C 160 188, 152 248, 118 248 L 80 248" fill="none" stroke="url(#${e}_cu)" stroke-width="16" stroke-linecap="round"/>
      <line x1="238" y1="158" x2="178" y2="158" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <text x="208" y="148" text-anchor="middle" font-size="8.4" font-weight="800" fill="#047857">F_left</text>
      <!-- Right FPC Wing -->
      <path d="M 408 188 L 470 188 C 504 188, 512 248, 546 248 L 584 248" fill="none" stroke="url(#${e}_cu)" stroke-width="16" stroke-linecap="round"/>
      <line x1="426" y1="158" x2="486" y2="158" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <text x="456" y="148" text-anchor="middle" font-size="8.4" font-weight="800" fill="#047857">F_right</text>
      <!-- Shoulder SMD MLCC indicators -->
      <rect x="234" y="168" width="18" height="40" rx="3" fill="url(#${e}_gold)"/>
      <rect x="412" y="168" width="18" height="40" rx="3" fill="url(#${e}_gold)"/>
      ${_(86,290,266,"片側1本FPC：帯域不足＋IBIS偏りモーメント",!1)}
      ${_(368,290,316,"左右対称2本：3×帯域確保＋反力トルク完全相殺",!0)}
      ${r(422,168,498,108,1,"両肩32個MLCC電源銀行","3ch同時ADC電源を直近安定化","#ca8a04","start")}
    `,cards:[{label:"物理メカニズム",line1:"1画素3色の3倍データ帯域を左右2系統分散",line2:"対称S字バネ反力でIBIS回転トルクを相殺"},{label:"撮影メリット",line1:"完全非補間RGB16-bitの高速連写・動画対応",line2:"手ブレ補正の微細追従精度も同時向上"},{label:"設計スペック",line1:"左右対称デュアルS字FPC（計48極金ZIF）",line2:"両肩0402 MLCC ×32個＋EMIシールド"}]},mirai_fh02_thermal_chassis_plate:{badge:"FH02-16",fhTag:w,zone:"cool",title:"純銅インレイ・マグネシウム冷却土台＆22枚マイクロフィン",analogy:"軽いマグネシウム枠に純銅コアと22枚フィンを組み込んだ冷却土台",metric:"膜面温度 ≤ 45℃",scaleLabel:"Mg FRAME + C1100 Cu INLAY · 22 FINS",accent:"#c26d38",accentSoft:"#ffedd5",art:e=>`
      <!-- Hybrid Magnesium Outer Frame + Pure Copper Center Core + 22 Rear Fins -->
      <rect x="88" y="138" width="346" height="148" rx="12" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.5"/>
      <rect x="136" y="162" width="250" height="100" rx="8" fill="url(#${e}_cu)" stroke="#78350f" stroke-width="1.5"/>
      <text x="261" y="208" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">純銅（C1100）中央インレイ放熱コア</text>
      <text x="261" y="226" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffedd5">k = 398 W/(m·K) ・ ROIC＋DSP熱を直下吸引</text>
      <!-- 22 Rear Copper Micro-Cooling Fins along top (-Z edge) -->
      ${Array.from({length:22},(i,l)=>`<rect x="${120+l*13}" y="102" width="7" height="36" rx="1.5" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="0.6"/>`).join("")}
      <!-- 6 Corner Bolts -->
      ${[[106,156],[416,156],[106,268],[416,268],[261,150],[261,274]].map(([i,l])=>`<circle cx="${i}" cy="${l}" r="5.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1.3"/>`).join("")}
      ${r(342,114,464,114,1,"22枚銅マイクロフィン","背面放熱面積を大幅拡大","#c26d38","start")}
      ${t(464,154,224,68,"ペロブスカイト低温保護","T_film ≤ 45℃","60℃超のイオン移動劣化を未然防止","#0f766e")}
      ${t(464,232,224,68,"異種金属ハイブリッド軽量化","全面銅比 -45%質量","IBIS駆動性と冷却能力を高次元両立","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"純銅コア(398 W/mK)＋22枚銅フィンで高速放熱",line2:"外枠Mg化で軽量性とIBIS追従性を確保"},{label:"撮影メリット",line1:"連続動画撮影でもペロブスカイト温度≤45℃",line2:"暗電流の熱暴走を防ぎ10年寿命を後押し"},{label:"設計スペック",line1:"CNC Mg外枠＋C1100銅インレイ＋22枚フィン",line2:"3点SUS基準ボス＋M1.4ボルト×6"}]}};function Y(e){const i=j[e];return i?L(i):null}const c="FH08 メタ50mm F1.4 · 88/100点 #1",X={mirai_fh08_front_filter_bezel:{badge:"FH08-01",fhTag:c,zone:"optic",title:"CNCチタン前枠＆Ø58mmフィルターねじ環（全長28mm起点）",analogy:"大口径の前面を守りつつ市販フィルターも付けられる極薄チタン顔面枠",metric:"Ø68 × 全長28mm",scaleLabel:"FILTER Ø58mm · BARREL Ø68mm · 180g",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- Cross-section comparison: 2026 96mm vs 2028 28mm pancake -->
      <rect x="82" y="102" width="290" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="227" y="126" text-anchor="middle" font-size="9.6" font-weight="800" fill="#475569">2026 従来 50mm F1.4 GM：全長 96 mm / 516 g</text>
      <text x="227" y="144" text-anchor="middle" font-size="8.4" font-weight="600" fill="#64748b">11群14枚の回転対称レンズ＋長い空気間隔</text>
      <!-- 2028 FH08 28mm Titanium Front Bezel -->
      <rect x="82" y="178" width="96" height="120" rx="8" fill="url(#${e}_si)"/>
      <rect x="92" y="192" width="76" height="92" rx="5" fill="url(#${e}_metal)" opacity="0.22"/>
      <rect x="82" y="178" width="96" height="8" rx="3" fill="#10b981"/>
      <path d="M 102 198 Q 130 238 102 278" fill="none" stroke="url(#${e}_glass)" stroke-width="10"/>
      <text x="130" y="316" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f766e">2028 FH08：28mm / 180g</text>
      ${r(108,184,212,198,1,"Ø58mm 3段フィルターねじ","市販ND/PLをそのまま装着","#0f766e","start")}
      ${r(130,238,212,246,2,"物理入射瞳 Ø35.7mm 厳守","50 / 1.4 = 35.71mm の光量","#0284c7","start")}
      ${t(496,102,192,92,"全長圧縮率","約 1 / 3.4","96 mm → 28 mm パンケーキ","#0f766e")}
      ${t(496,208,192,92,"質量圧縮率","約 180 g","516 g → 180 g（約1/3）","#2563eb")}
    `,cards:[{label:"物理メカニズム",line1:"エタンデュ保存則(Ø35.7mm)厳守で最短化",line2:"高剛性チタン前枠が極薄鏡筒の歪みを防止"},{label:"撮影メリット",line1:"50mm F1.4を常時つけっぱなしにできる軽さ",line2:"市販Ø58mmフィルターをそのまま装着可能"},{label:"設計スペック",line1:"外径 Ø68mm / フィルター径 Ø58mm",line2:"全長 28.0mm / 総質量 160〜200g 目標"}]},mirai_fh08_front_gasket_collar:{badge:"FH08-02",fhTag:c,zone:"optic",title:"防塵防滴EPDM前群シール＆Ø35.7mm入射瞳規定マスク",analogy:"雨粒をシャットアウトし、F1.4に必要な光の入り口を正確に決める黒い絞り枠",metric:"入射瞳 Ø35.71 mm",scaleLabel:"D = f / N = 50 / 1.4 = 35.71 mm",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <!-- Entrance pupil law diagram -->
      <circle cx="206" cy="212" r="96" fill="url(#${e}_si)" stroke="#334155" stroke-width="2"/>
      <circle cx="206" cy="212" r="82" fill="#0f766e" opacity="0.28" stroke="#10b981" stroke-width="3" stroke-dasharray="5 3"/>
      <circle cx="206" cy="212" r="64" fill="url(#${e}_glass)" stroke="#eab308" stroke-width="2.6"/>
      <line x1="142" y1="212" x2="270" y2="212" stroke="#b45309" stroke-width="1.8" marker-start="url(#${e}_arr)" marker-end="url(#${e}_arr)"/>
      <text x="206" y="204" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">Ø35.71 mm</text>
      <text x="206" y="228" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e3a8a">物理必須の入射瞳径</text>
      ${r(282,174,336,134,1,"連続EPDM防塵防滴リップ","前枠と第1群の隙間を完全気密","#059669","start")}
      ${r(264,236,336,206,2,"黄金基準リング＆迷光ナイフエッジ","瞳外の斜入射フレアを一次遮断","#d97706","start")}
      ${t(346,250,338,74,"ASIも破れない光学絶対法則","D = f / N = 35.7 mm","口径を偽らず、本物のF1.4ボケと光子量を100%維持","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"50mm F1.4は物理入射瞳Ø35.7mmが絶対必要",line2:"瞳外迷光をナイフエッジ遮光しコントラスト確保"},{label:"撮影メリット",line1:"AI補正に頼らない「本物のF1.4大口径ボケ」",line2:"雨天・砂塵環境でも前群内部への侵入ゼロ"},{label:"設計スペック",line1:"規定開口 Ø35.71mm / 連続EPDMガスケット",line2:"植毛級黒色フロック迷光トラップ内蔵"}]},mirai_fh08_freeform_front_glass:{badge:"FH08-03",fhTag:c,zone:"optic",title:"第1群：ASI逆設計・大口径自由曲面メニスカス硝子",analogy:"超知能が数ミリ秒で最適化した「人間には描けない3次元カーブ」の大口径前玉",metric:"非回転対称・自由曲面",scaleLabel:"Ø43.2 mm FREEFORM MENISCUS GLASS",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Freeform curved meniscus cross section with incoming collimated rays -->
      <path d="M 196 112 Q 254 212 196 312 L 234 304 Q 266 212 234 120 Z" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="2.2"/>
      <!-- Incoming parallel light bundle -->
      <line x1="76" y1="138" x2="210" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <line x1="76" y1="175" x2="222" y2="175" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_g)"/>
      <line x1="76" y1="212" x2="228" y2="212" stroke="#0f766e" stroke-width="2" marker-end="url(#${e}_arr)"/>
      <line x1="76" y1="249" x2="222" y2="249" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_g)"/>
      <line x1="76" y1="286" x2="210" y2="286" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      <!-- Converged refracted rays toward Meta-DOE -->
      <line x1="238" y1="142" x2="386" y2="184" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="248" y1="212" x2="386" y2="212" stroke="#0f766e" stroke-width="1.8"/>
      <line x1="238" y1="282" x2="386" y2="240" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/>
      ${r(222,134,290,108,1,"非回転対称・多項式自由曲面","コマ収差・非点収差を1枚で大幅吸収","#0284c7","start")}
      ${t(430,128,254,82,"ASI微分可能逆設計","数ヶ月 → 数ミリ秒","光線追跡＋製造公差を同時最適化","#0284c7")}
      ${t(430,224,254,82,"玉ボケ品質向上","輪線（玉ねぎ）極小","精密モールド＆自由曲面位相の協調","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"回転対称の制約を外した3D自由曲面ガラス",line2:"従来3〜4枚の補正群の役割を1枚へ集約"},{label:"撮影メリット",line1:"大口径F1.4開放から四隅まで点光源が崩れない",line2:"パンケーキ厚でも滑らかで美しい玉ボケ"},{label:"設計スペック",line1:"有効径 Ø43.2mm / 高屈折率モールド硝材",line2:"多軸超精密ダイヤモンド金型＋ロール公差±0.01°"}]},mirai_fh08_tio2_meta_doe_plate:{badge:"FH08-04",fhTag:c,zone:"active",title:"核心：TiO₂ナノピラー・メタDOE色収差補償板",analogy:"ガラス表面に数億本の極小の柱を並べ、光の波長ズレだけを薄さ0.8mmでピタッと揃える魔法の板",metric:"負分散・0.8 mm厚",scaleLabel:"TiO2 SUB-WAVELENGTH NANOPILLAR META-DOE",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
      <!-- Nanoscale TiO2 nanopillar cross-section correcting R/G/B phase -->
      <rect x="86" y="218" width="320" height="36" rx="4" fill="url(#${e}_glass)" stroke="#0284c7"/>
      <text x="246" y="240" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">溶融石英基板（厚さ 0.72 mm）</text>
      <!-- Varying width TiO2 nanopillars on top -->
      <g fill="url(#${e}_violet)">
        <rect x="98" y="168" width="12" height="50" rx="2"/>
        <rect x="122" y="176" width="16" height="42" rx="2"/>
        <rect x="150" y="164" width="10" height="54" rx="2"/>
        <rect x="172" y="174" width="18" height="44" rx="2"/>
        <rect x="202" y="162" width="14" height="56" rx="2"/>
        <rect x="228" y="172" width="20" height="46" rx="2"/>
        <rect x="260" y="166" width="11" height="52" rx="2"/>
        <rect x="284" y="174" width="17" height="44" rx="2"/>
        <rect x="314" y="164" width="13" height="54" rx="2"/>
        <rect x="340" y="176" width="18" height="42" rx="2"/>
        <rect x="370" y="168" width="14" height="50" rx="2"/>
      </g>
      <!-- R/G/B rays converging cleanly to single focal plane -->
      <line x1="155" y1="96" x2="155" y2="160" stroke="#2563eb" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <line x1="246" y1="96" x2="246" y2="160" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <line x1="336" y1="96" x2="336" y2="160" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      <line x1="155" y1="254" x2="246" y2="322" stroke="#2563eb" stroke-width="2"/>
      <line x1="246" y1="254" x2="246" y2="322" stroke="#059669" stroke-width="2"/>
      <line x1="336" y1="254" x2="246" y2="322" stroke="#dc2626" stroke-width="2"/>
      <circle cx="246" cy="322" r="5" fill="#7c3aed"/>
      <text x="246" y="338" text-anchor="middle" font-size="8.8" font-weight="900" fill="#4c1d95">R・G・B 単一点一致（色収差ゼロ化）</text>
      ${t(434,102,250,96,"群遅延限界の突破策","屈折 × メタ併用",`主屈折はガラスが担い、メタ層は
残留色収差＆高次位相のみ補正`,"#7c3aed")}
      ${t(434,214,250,96,"量産転写プロセス","NIL ナノインプリント",`高屈折TiO₂ナノ柱をウェーハ一括転写
（±0.01° 真鍮ロール基準枠付）`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ガラス正分散をメタDOEの負分散で相殺",line2:"群遅延限界を回避するハイブリッド光学構成"},{label:"撮影メリット",line1:"F1.4開放でも紫フリンジ・軸上色収差を劇減",line2:"重い大口径蛍石レンズ数枚分を0.8mmへ置換"},{label:"設計スペック",line1:"TiO₂ナノピラー（高さ~600nm）× 溶融石英",line2:"NIL量産転写 / 真鍮キー溝ロール整合"}]},mirai_fh08_optical_spacer_baffle:{badge:"FH08-05",fhTag:c,zone:"optic",title:"群間3段ナイフエッジ遮光スペーサ＆内面墨塗り環",analogy:"レンズ同士の間隔をミクロン精度で保ちつつ不要な迷光だけを吸い込む3段の黒い壁",metric:"間隔精度 ±3 μm",scaleLabel:"3-STEP KNIFE-EDGE BAFFLE · R < 0.3%",accent:"#334155",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="120" width="60" height="176" rx="4" fill="url(#${e}_si)"/>
      <polygon points="152,132 184,142 152,152 184,162 152,172 184,182 152,192" fill="#0f172a"/>
      <polygon points="152,224 184,234 152,244 184,254 152,264 184,274 152,284" fill="#0f172a"/>
      <rect x="332" y="120" width="60" height="176" rx="4" fill="url(#${e}_si)"/>
      <polyline points="208,100 176,146 158,156 172,168" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="242" y="210" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">有効光束のみ無損失通過</text>
      <line x1="242" y1="100" x2="242" y2="314" stroke="#059669" stroke-width="2.4" marker-end="url(#${e}_arr_g)"/>
      ${r(178,152,420,140,1,"3段ナイフエッジ迷光トラップ","メタDOE高次回折の微小フレアを吸収","#334155","start")}
      ${t(422,196,260,96,"メタ光学固有の課題対策","高次回折フレア抑制",`極短28mm鏡筒内の多重反射を
3段遮光溝＋超低反射コートで封殺`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"メタDOEの不要高次回折光を3段溝で多重吸収",line2:"第1群〜第2群の空気間隔を±3μm厳密維持"},{label:"撮影メリット",line1:"逆光撮影でもヌケの良い黒締まりとコントラスト",line2:"パンケーキ特有のゴースト発生を最小限へ"},{label:"設計スペック",line1:"CNC黒色アルマイト＋植毛級マット塗装",line2:"有効内径 Ø35.0mm / 3段ナイフエッジ"}]},mirai_fh08_ed_doublet_group:{badge:"FH08-06",fhTag:c,zone:"optic",title:"第2群：低分散ED＋高屈折フリント接合ダブレット",analogy:"性質の違う2枚の特殊ガラスをピタリと貼り合わせ、残った色のズレを根こそぎ消す名コンビ",metric:"アッベ数差 Δνd > 48",scaleLabel:"ED CROWN + HIGH-INDEX FLINT DOUBLET",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <!-- Positive ED + Negative Flint cemented doublet -->
      <path d="M 186 122 Q 226 212 186 302 L 222 296 Q 238 212 222 128 Z" fill="url(#${e}_green)" fill-opacity="0.45" stroke="#059669" stroke-width="2"/>
      <path d="M 222 128 Q 238 212 222 296 L 254 302 Q 236 212 254 122 Z" fill="url(#${e}_cyan)" fill-opacity="0.42" stroke="#0284c7" stroke-width="2"/>
      <line x1="94" y1="162" x2="360" y2="196" stroke="#2563eb" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <line x1="94" y1="212" x2="360" y2="212" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_g)"/>
      <line x1="94" y1="262" x2="360" y2="228" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      ${r(204,152,286,114,1,"低分散ED凸ガラス","異常部分分散で2次スペクトル補正","#059669","start")}
      ${r(242,276,286,306,2,"高屈折フリント凹ガラス","UV光学接着で界面反射ゼロ","#0284c7","start")}
      ${t(438,152,246,112,"メタDOEとの分業","広帯域アポクロマート",`400〜700nm全域の色ズレを
ガラス屈折×メタ位相で二重補正`,"#059669")}
    `,cards:[{label:"物理メカニズム",line1:"ED凸＋高屈折凹をUV接着し界面反射を消去",line2:"メタDOEと協調し400–700nm広帯域色補正"},{label:"撮影メリット",line1:"木漏れ日や金属光沢のフリンジを徹底排除",line2:"色滲みのない鋭いマイクロコントラスト"},{label:"設計スペック",line1:"外径 Ø36.4mm / 2枚接合ダブレット",line2:"外周エメラルドED識別コバ塗り処理"}]},mirai_fh08_iris_blade_array:{badge:"FH08-07",fhTag:c,zone:"optic",title:"9枚円形絞り羽根アレイ＆真鍮スリットカム環",analogy:"9枚の極薄カーブ金属羽根が一斉にすべり込み、どんな絞り値でも丸い玉ボケを作る精密シャッター",metric:"9枚円形絞り F1.4–F16",scaleLabel:"9 CURVED CARBON-METAL BLADES · 0.16mm",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
      <circle cx="212" cy="212" r="98" fill="url(#${e}_gold)" opacity="0.28" stroke="#b45309" stroke-width="2"/>
      <circle cx="212" cy="212" r="82" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <circle cx="212" cy="212" r="46" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
      <!-- 9 blade tangent lines showing circular iris -->
      <g stroke="#94a3b8" stroke-width="1.6">
        <line x1="212" y1="166" x2="282" y2="178"/><line x1="241" y1="176" x2="292" y2="232"/>
        <line x1="256" y1="204" x2="262" y2="278"/><line x1="248" y1="238" x2="204" y2="294"/>
        <line x1="222" y1="256" x2="152" y2="266"/><line x1="186" y1="250" x2="132" y2="204"/>
        <line x1="168" y1="224" x2="154" y2="152"/><line x1="174" y1="188" x2="210" y2="130"/>
        <line x1="196" y1="168" x2="264" y2="148"/>
      </g>
      <text x="212" y="216" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">真円開口</text>
      ${r(284,182,344,134,1,"真鍮スリット駆動カム環","9本のピンを均等角度で同時開閉","#b45309","start")}
      ${r(252,238,344,200,2,"0.16mm 湾曲マット金属羽根×9","F2.8〜F4でも真円に近い玉ボケ","#334155","start")}
      ${t(352,246,330,74,"薄型鏡筒への極限実装","全厚 1.6 mm ユニット","低摩擦DLCコートで120fps連写の高速絞り制御に対応","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"9枚湾曲羽根を真鍮カム溝で同時摺動開閉",line2:"ユニット全厚1.6mmに収めた超薄型絞り群"},{label:"撮影メリット",line1:"F2〜F4へ絞っても角ばらない美しい円形ボケ",line2:"120fps高速連写・動画露出変化へ無段階追従"},{label:"設計スペック",line1:"羽根厚 0.16mm / DLC低反射潤滑コート",line2:"F1.4〜F16 電磁ステッピング制御"}]},mirai_fh08_iris_stepper_motor:{badge:"FH08-08",fhTag:c,zone:"link",title:"超薄型アーク状ステッピング絞りアクチュエータ＆ギヤ列",analogy:"鏡筒の丸いフチに沿う三日月形の超極薄モーターで、無音かつ正確に絞りを動かす動力部",metric:"1/8段・無音マイクロ制御",scaleLabel:"ARC STEPPER + 2-STAGE MICRO SPUR GEARS",accent:"#c2410c",accentSoft:"#fff7ed",art:e=>`
      <path d="M 140 278 A 120 120 0 0 1 286 122 L 306 154 A 84 84 0 0 0 176 264 Z" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.8"/>
      <circle cx="196" cy="214" r="14" fill="url(#${e}_cu)"/>
      <circle cx="228" cy="180" r="14" fill="url(#${e}_cu)"/>
      <circle cx="266" cy="156" r="14" fill="url(#${e}_cu)"/>
      <circle cx="332" cy="186" r="24" fill="url(#${e}_gold)" stroke="#9a3412" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="378" cy="214" r="30" fill="url(#${e}_metal)" stroke="#334155" stroke-width="2" stroke-dasharray="5 3"/>
      ${r(228,180,114,134,1,"アーク状3連銅コイル","鏡筒曲率に沿う2.4mm超薄型配置","#c2410c","start")}
      ${r(358,200,426,146,2,"2段マイクロ平歯車減速","バックラッシ極小でシネマ絞り送りに最適","#b45309","start")}
      ${t(430,210,250,96,"動画・静止画両立","静音マイクロステップ",`収録中マイクに載らない静音動作＋
フォトインタラプタ原点検出`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"鏡筒円弧に沿う薄型3相ステッピング固定子",line2:"2段平歯車＋光学原点センサーで高精度位置決め"},{label:"撮影メリット",line1:"動画撮影中の滑らか・無音なアイリス変化",line2:"露出ステップ段差のない自然な明暗追従"},{label:"設計スペック",line1:"アーク厚 2.4mm / 1/8 EV ステップ分解能",line2:"光学フォトインタラプタ原点リセット内蔵"}]},mirai_fh08_focus_freeform_cell:{badge:"FH08-09",fhTag:c,zone:"optic",title:"第3群：軽量フローティング自由曲面フォーカス群",analogy:"わずか数グラムの軽いレンズ枠だけを前後に高速スライドさせ、一瞬でピントを合わせる心臓レンズ",metric:"移動質量 < 9 g",scaleLabel:"FLOATING ASPHERIC CELL · Mg CARRIER",accent:"#0ea5e9",accentSoft:"#e0f2fe",art:e=>`
      <!-- Floating focus lens sliding along Z guide rails -->
      <line x1="104" y1="138" x2="380" y2="138" stroke="#64748b" stroke-width="5"/>
      <line x1="104" y1="286" x2="380" y2="286" stroke="#64748b" stroke-width="5"/>
      <rect x="216" y="128" width="44" height="20" rx="4" fill="url(#${e}_gold)"/>
      <rect x="216" y="276" width="44" height="20" rx="4" fill="url(#${e}_gold)"/>
      <rect x="226" y="146" width="24" height="132" rx="4" fill="url(#${e}_metal)" stroke="#475569"/>
      <path d="M 228 158 Q 252 212 228 266 L 246 262 Q 260 212 246 162 Z" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="2"/>
      <!-- Double-headed focus motion arrow -->
      <line x1="146" y1="212" x2="334" y2="212" stroke="#0284c7" stroke-width="2.4" marker-start="url(#${e}_arr_b)" marker-end="url(#${e}_arr_b)"/>
      <text x="240" y="196" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0369a1">高速インナーフォーカス ±2.8mm</text>
      ${t(416,114,266,86,"極軽量インナーフォーカス","移動部 < 9 g",`マグネシウム薄肉枠＋自由曲面1枚で
近接0.25mまで球面収差変動ゼロ`,"#0284c7")}
      ${t(416,214,266,86,"ブリージング極小化","画角変動 < 0.8%","ASI逆設計でフォーカス時の画角変化を抑制","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"軽量Mg枠の単一自由曲面群のみを内部駆動",line2:"焼結含油ブロンズ軸受で低摺動・高剛性直進"},{label:"撮影メリット",line1:"全長が伸び縮みしない防塵インナーフォーカス",line2:"動画フォーカス送り時のブリージングを最小化"},{label:"設計スペック",line1:"レンズ有効径 Ø33.2mm / ストローク ±2.8mm",line2:"最短撮影距離 0.25 m（最大倍率 0.24×）"}]},mirai_fh08_linear_voicecoil_pair:{badge:"FH08-10",fhTag:c,zone:"link",title:"デュアル対向・高推力リニアボイスコイル＆SUSガイド軸",analogy:"リニアモーターカーと同じ磁石とコイルの力で、ギヤを介さず無音＆爆速でピントを動かす両翼エンジン",metric:"推力対質量比 3×",scaleLabel:"DUAL N52 LINEAR VCM · 120fps AF TRACKING",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
      <!-- Dual symmetrical linear actuators left & right of focus cell -->
      <rect x="92" y="122" width="112" height="176" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="108" y="138" width="24" height="144" rx="4" fill="url(#${e}_metal)"/>
      <rect x="136" y="148" width="18" height="124" rx="3" fill="#e2e8f0" stroke="#475569"/>
      <text x="145" y="214" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">N52</text>
      <rect x="160" y="168" width="28" height="84" rx="4" fill="url(#${e}_cu)"/>
      <text x="174" y="214" text-anchor="middle" font-size="8" font-weight="900" fill="#ffffff">COIL</text>
      <!-- Lorentz Force equation card -->
      <rect x="228" y="124" width="176" height="172" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="316" y="154" text-anchor="middle" font-size="10.2" font-weight="900" fill="#92400e">ローレンツ力 F = B·I·L</text>
      <text x="316" y="182" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">対向2基バランス推力で</text>
      <text x="316" y="198" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">傾きモーメント＝完全ゼロ</text>
      <line x1="252" y1="226" x2="380" y2="226" stroke="#d97706" stroke-width="2.4" marker-start="url(#${e}_arr)" marker-end="url(#${e}_arr)"/>
      <text x="316" y="250" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b45309">非接触・バックラッシ 0 μm</text>
      <text x="316" y="274" text-anchor="middle" font-size="8.2" font-weight="700" fill="#64748b">SUS304研磨ガイド軸 ×2</text>
      ${t(426,124,258,80,"AF追従レスポンス","120 fps 完全追従","超軽量9gフォーカス群を瞬時加減速","#d97706")}
      ${t(426,218,258,80,"動画静音性","完全無音リニア駆動","歯車・ねじ音ゼロで内蔵マイク収録対応","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ネオジムN52磁石×銅コイルの左右対向推力",line2:"重心対称駆動でフォーカス群の傾きを防止"},{label:"撮影メリット",line1:"120fps連写＆瞳AFへ瞬時・無音で食いつく",line2:"歯車ガタゼロで4K/8K動画AFも滑らか"},{label:"設計スペック",line1:"SUS304研磨ガイド軸×2 / 銅ボビンコイル×2",line2:"位置応答遅延 < 0.8 ms"}]},mirai_fh08_magnetic_encoder:{badge:"FH08-11",fhTag:c,zone:"link",title:"磁気リニアエンコーダスケール＆サブミクロンMRセンサー",analogy:"髪の毛の100分の1以下の細かさでレンズの位置を常に読み取る超精密な磁気ものさし",metric:"分解能 ≤ 0.2 μm",scaleLabel:"INVAR MAGNETIC SCALE + QUADRATURE MR IC",accent:"#f59e0b",accentSoft:"#fffbeb",art:e=>`
      <!-- Magnetic N-S alternating scale strip -->
      <rect x="86" y="138" width="316" height="44" rx="5" fill="#f1f5f9" stroke="#475569"/>
      <g>
        <rect x="96" y="144" width="26" height="32" fill="#2563eb"/><text x="109" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">N</text>
        <rect x="126" y="144" width="26" height="32" fill="#dc2626"/><text x="139" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">S</text>
        <rect x="156" y="144" width="26" height="32" fill="#2563eb"/><text x="169" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">N</text>
        <rect x="186" y="144" width="26" height="32" fill="#dc2626"/><text x="199" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">S</text>
        <rect x="216" y="144" width="26" height="32" fill="#2563eb"/><text x="229" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">N</text>
        <rect x="246" y="144" width="26" height="32" fill="#dc2626"/><text x="259" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">S</text>
        <rect x="276" y="144" width="26" height="32" fill="#2563eb"/><text x="289" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">N</text>
        <rect x="306" y="144" width="26" height="32" fill="#dc2626"/><text x="319" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">S</text>
        <rect x="336" y="144" width="26" height="32" fill="#2563eb"/><text x="349" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">N</text>
        <rect x="366" y="144" width="26" height="32" fill="#dc2626"/><text x="379" y="164" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">S</text>
      </g>
      <!-- MR readhead + sine/cosine wave -->
      <rect x="194" y="198" width="96" height="38" rx="6" fill="url(#${e}_si)" stroke="#f59e0b" stroke-width="2"/>
      <text x="242" y="221" text-anchor="middle" font-size="9.4" font-weight="900" fill="#fde047">MR 読取ヘッド</text>
      <path d="M 96 286 Q 126 254 156 286 T 216 286 T 276 286 T 336 286 T 396 286" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <path d="M 111 286 Q 141 254 171 286 T 231 286 T 291 286 T 351 286" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2"/>
      <text x="246" y="320" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">A/B直交正弦波を12bit内挿 → 0.2 μm 位置サーボ</text>
      ${t(430,120,252,90,"F1.4極薄ピント保証","≤ 0.2 μm 位置精度",`6,000万画素級の高解像度でも
ピント面のズレを完全に排除`,"#f59e0b")}
      ${t(430,224,252,90,"低熱膨張インバー基材","CTE ≈ 1.2 ppm/K","寒冷地〜炎天下でも無限遠ズレ防止","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"N/S着磁インバー尺をMR素子が0.15mm空隙読取",line2:"A/B相正弦波の高分解能補間で0.2μm閉ループ制御"},{label:"撮影メリット",line1:"F1.4開放の極薄被写界深度でもピント歩留まり極大",line2:"手動MF時も遅延ゼロのリニア応答を実現"},{label:"設計スペック",line1:"磁気ピッチ 200μm / 位置分解能 0.2μm",line2:"インバー低膨張スケール＋差動FPC伝送"}]},mirai_fh08_rear_corrector_lens:{badge:"FH08-12",fhTag:c,zone:"optic",title:"第4群：像面湾曲補正・大口径リア非球面レンズ＆真鍮シム",analogy:"センサー直前で斜めの光をまっすぐ起こし、写真の四隅までクッキリ届ける仕上げのレンズ",metric:"周辺入射角 < 16°",scaleLabel:"Ø38.4 mm REAR FIELD FLATTENER · CRA MATCH",accent:"#06b6d4",accentSoft:"#ecfeff",art:e=>`
      <!-- Rear corrector bending steep peripheral rays telecentrically into 36x24 sensor -->
      <path d="M 184 114 Q 162 212 184 310 L 216 300 Q 244 212 216 124 Z" fill="url(#${e}_glass)" stroke="#0891b2" stroke-width="2"/>
      <rect x="336" y="128" width="16" height="168" rx="3" fill="url(#${e}_si)"/>
      <text x="378" y="216" text-anchor="middle" font-size="9" font-weight="900" fill="#0f172a" transform="rotate(-90 378 216)">36×24mm センサー</text>
      <polyline points="88,144 198,136 334,142" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <polyline points="88,212 198,212 334,212" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_g)"/>
      <polyline points="88,280 198,288 334,282" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      ${r(204,134,240,102,1,"像面湾曲＆周辺光線角補正","ショートフランジ18mmの斜入射を緩和","#0891b2","start")}
      ${t(424,120,260,88,"FH01/FH02センサー整合","CRA ≤ 16° テレセントリック","フルサイズ周辺部でも色被り・減光を最小化","#0891b2")}
      ${t(424,222,260,88,"工場個体チルト校正","真鍮エッチングシム","5μm刻みシムで片ボケを最終調整","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"ショートフランジ18mm特有の像面湾曲を最終補正",line2:"周辺主光線角(CRA)を起こしセンサー受光効率維持"},{label:"撮影メリット",line1:"F1.4開放の周辺光量落ちと周辺流れを大幅低減",line2:"FH01 SPAD・FH02 3層RGBとの最適光学マッチング"},{label:"設計スペック",line1:"有効径 Ø38.4mm 両面非球面モールドガラス",line2:"5μmステップ真鍮チルト調整シム付"}]},mirai_fh08_outer_focus_ring:{badge:"FH08-13",fhTag:c,zone:"pkg",title:"CNCアルミ72山ローレット制御リング＆レーザー銘板帯",analogy:"指先に吸い付く72山の精密ローレット刻みと、未来スペックを刻んだ高級金属リング",metric:"72山 CNCローレット",scaleLabel:"Ø68.0 mm ANODIZED RING · LASER SCALE",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="86" y="114" width="320" height="104" rx="10" fill="url(#${e}_si)" stroke="#334155" stroke-width="1.8"/>
      <!-- Knurl teeth strip -->
      <g fill="#64748b">
        <rect x="96" y="122" width="6" height="40"/><rect x="110" y="122" width="6" height="40"/><rect x="124" y="122" width="6" height="40"/>
        <rect x="138" y="122" width="6" height="40"/><rect x="152" y="122" width="6" height="40"/><rect x="166" y="122" width="6" height="40"/>
        <rect x="180" y="122" width="6" height="40"/><rect x="194" y="122" width="6" height="40"/><rect x="208" y="122" width="6" height="40"/>
        <rect x="222" y="122" width="6" height="40"/><rect x="236" y="122" width="6" height="40"/><rect x="250" y="122" width="6" height="40"/>
        <rect x="264" y="122" width="6" height="40"/><rect x="278" y="122" width="6" height="40"/><rect x="292" y="122" width="6" height="40"/>
        <rect x="306" y="122" width="6" height="40"/><rect x="320" y="122" width="6" height="40"/><rect x="334" y="122" width="6" height="40"/>
        <rect x="348" y="122" width="6" height="40"/><rect x="362" y="122" width="6" height="40"/><rect x="376" y="122" width="6" height="40"/>
        <rect x="390" y="122" width="6" height="40"/>
      </g>
      <!-- Nameplate engraving strip -->
      <rect x="86" y="168" width="320" height="40" fill="#1e293b"/>
      <rect x="86" y="168" width="320" height="3" fill="#10b981"/>
      <text x="246" y="188" text-anchor="middle" font-size="9.5" font-weight="900" fill="#f8fafc">FE 50mm F1.4 META · 28mm ASI</text>
      <text x="246" y="202" text-anchor="middle" font-size="7.6" font-weight="700" fill="#34d399">FREEFORM + TiO2 DOE | PUPIL Ø35.7mm | 180g</text>
      ${_(86,240,320,"ゴム製フォーカスリング（経年劣化・白化）",!1)}
      ${_(86,272,320,"総削り出し72山金属ローレット＋電子リニアMF",!0)}
      ${t(430,118,252,86,"リニアレスポンスMF","回転角 1:1 精密追従","シネマ並みの再現性あるピント送り","#475569")}
      ${t(430,218,252,86,"外装耐久性","硬質アルマイト刻印","繊維レーザー刻印で摩耗剥がれゼロ","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"72山CNC金属ローレット＋非接触磁気回転検知",line2:"ゴム劣化ゼロ・手袋装着時でも確実な指掛かり"},{label:"撮影メリット",line1:"動画撮影でも再現性の高いリニアMF操作",line2:"薄型28mmでもしっかり握れるエルゴノミクス"},{label:"設計スペック",line1:"外径 Ø68.0mm / A6061-T6硬質アルマイト",line2:"繊維レーザー刻印銘板＆チタン境界リング"}]},mirai_fh08_inner_mg_barrel:{badge:"FH08-14",fhTag:c,zone:"pkg",title:"一体切削マグネシウム主鏡筒＆3方肉抜き剛性骨格",analogy:"軽さと頑丈さを極めた航空機グレードのマグネシウム骨格で、全光学群の軸を狂わせない主柱",metric:"部品点数 -65%削減",scaleLabel:"CNC AZ91D Mg BARREL · TOPOLOGY RIBS",accent:"#64748b",accentSoft:"#f8fafc",art:e=>`
      <rect x="92" y="114" width="290" height="190" rx="14" fill="url(#${e}_metal)" stroke="#475569" stroke-width="2"/>
      <rect x="116" y="138" width="242" height="142" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4 2"/>
      <!-- 3 structural access windows -->
      <rect x="132" y="156" width="62" height="106" rx="8" fill="#e2e8f0" stroke="#475569"/>
      <text x="163" y="212" text-anchor="middle" font-size="8.4" font-weight="800" fill="#334155">VCM窓</text>
      <rect x="206" y="156" width="62" height="106" rx="8" fill="#e2e8f0" stroke="#475569"/>
      <text x="237" y="212" text-anchor="middle" font-size="8.4" font-weight="800" fill="#334155">絞り窓</text>
      <rect x="280" y="156" width="62" height="106" rx="8" fill="#e2e8f0" stroke="#475569"/>
      <text x="311" y="212" text-anchor="middle" font-size="8.4" font-weight="800" fill="#334155">MR窓</text>
      ${t(412,114,270,86,"部品点数の構造革命","150点 → 45点級",`ASI公差込み設計で鏡筒部品と
偏心調整工程を劇的に削減`,"#0f766e")}
      ${t(412,214,270,86,"軽量高剛性骨格","AZ91D Mg 一体切削","180gの超軽量とプロ耐衝撃を両立","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"3方アクセス窓付き一体CNCマグネシウム鏡筒",line2:"ASIトポロジー肉抜きで共振剛性と軽量を両立"},{label:"撮影メリット",line1:"180gの軽さながらプロ現場の衝撃・寒暖に耐える",line2:"左側面フォーカスホールドボタンも直感配置"},{label:"設計スペック",line1:"外径 Ø65.6mm / AZ91Dマグネシウム合金",line2:"自由曲面ロール偏心基準キー溝一体加工"}]},mirai_fh08_curved_mcu_pcb:{badge:"FH08-15",fhTag:c,zone:"link",title:"環状リジッドフレックス制御基板＆個体3D波面PSF-ROM",analogy:"レンズ1本ごとのわずかなクセを丸暗記し、ボディ側AIへ瞬時に渡す「個体カルテ内蔵の頭脳リング」",metric:"FH24個体PSF協調復元",scaleLabel:"ANNULAR HDI PCB · 3D WAVEFRONT PSF-ROM",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <circle cx="206" cy="212" r="96" fill="url(#${e}_green)" stroke="#065f46" stroke-width="2"/>
      <circle cx="206" cy="212" r="64" fill="#ffffff" stroke="#065f46" stroke-width="1.6"/>
      <!-- MCU & PSF-ROM chips on ring -->
      <rect x="184" y="122" width="44" height="24" rx="4" fill="url(#${e}_si)" stroke="#eab308"/>
      <text x="206" y="138" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">MCU</text>
      <rect x="256" y="232" width="42" height="26" rx="4" fill="#1e3a8a" stroke="#38bdf8"/>
      <text x="277" y="248" text-anchor="middle" font-size="7.6" font-weight="900" fill="#bae6fd">PSF-ROM</text>
      <text x="206" y="216" text-anchor="middle" font-size="8.6" font-weight="800" fill="#065f46">光路を邪魔しない
環状リング配置</text>
      ${t(340,110,342,92,"End-to-End 物理復元連携（FH24）","個体3D波面データ内蔵",`工場出荷時に全像高×絞り×距離の実測PSFをROM記録
ボディNPUが残留収差を物理忠実にデコンボリューション`,"#059669")}
      ${t(340,218,342,86,"超高速サーボ制御","24個 MLCC ＋ VCMドライバ","VCM AF・9枚絞り・MRセンサーを1基板で統合制御","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"工場実測の個体3D波面PSFを内蔵ROMへ記録",line2:"ボディ側FH24復元エンジンとEnd-to-End協調"},{label:"撮影メリット",line1:"製造個体差による片ボケ・微細収差をゼロ近傍へ",line2:"極薄28mmでも大口径大型単焦点級の解像力"},{label:"設計スペック",line1:"環状6層HDI基板 / QFN MCU + PSF-ROM + 24 MLCC",line2:"高速Eマウントシリアル通信対応"}]},mirai_fh08_rear_dust_baffle:{badge:"FH08-16",fhTag:c,zone:"optic",title:"矩形36×24mm後端迷光遮光バッフル（フルサイズ像面整合）",analogy:"丸いレンズの出口を写真の形と同じ長方形に切り抜き、四隅のムダな光をカットする最終遮光マスク",metric:"3:2 矩形迷光カット",scaleLabel:"36×24 ASPECT RECTANGULAR LIGHT TRAP",accent:"#0f172a",accentSoft:"#f1f5f9",art:e=>`
      <circle cx="212" cy="212" r="92" fill="url(#${e}_si)" stroke="#334155" stroke-width="2"/>
      <rect x="148" y="168" width="128" height="88" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="2.4"/>
      <text x="212" y="208" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0f172a">3:2 矩形有効開口</text>
      <text x="212" y="226" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">イメージサークル外の迷光遮断</text>
      <!-- Blocked outer stray arcs -->
      <path d="M 152 140 Q 212 126 272 140" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2"/>
      <text x="212" y="134" text-anchor="middle" font-size="8" font-weight="800" fill="#fca5a5">上下の不要光束を遮蔽</text>
      ${t(346,128,336,168,"フレア・ゴースト最終防波堤","鏡筒内反射 -18 dB",`円形イメージサークルのうち
36×24mmセンサーに不要な上下左右の
余剰光をマウント直前で完全に遮光
高コントラストな逆光描写を担保`,"#0f172a")}
    `,cards:[{label:"物理メカニズム",line1:"36×24mm比率の矩形開口で余剰イメージ光を遮断",line2:"後端植毛フロックでマウント室内の再反射を吸収"},{label:"撮影メリット",line1:"画面外に強い太陽や照明がある場面でも白浮きゼロ",line2:"ホコリの内部侵入を防ぐリアダストガード兼任"},{label:"設計スペック",line1:"外径 Ø45.6mm / 矩形開口 3:2 最適アスペクト",line2:"超低反射フロック表面処理"}]},mirai_fh08_emount_contacts:{badge:"FH08-17",fhTag:c,zone:"link",title:"10ピン金めっきEマウント電子接点ブロック",analogy:"カメラ本体とレンズを結び、電源・AF命令・個体光学カルテを毎秒何百回もやり取りする金の神経束",metric:"10ピン硬質金めっき",scaleLabel:"10-PIN E-MOUNT INTERFACE · PPS INSULATOR",accent:"#eab308",accentSoft:"#fefce8",art:e=>`
      <path d="M 110 248 A 140 140 0 0 0 350 248 L 326 206 A 94 94 0 0 1 134 206 Z" fill="url(#${e}_si)" stroke="#475569" stroke-width="2"/>
      <!-- 10 gold contact pins -->
      <g fill="url(#${e}_gold)" stroke="#854d0e" stroke-width="0.9">
        <rect x="136" y="218" width="14" height="24" rx="2"/><rect x="156" y="226" width="14" height="24" rx="2"/>
        <rect x="176" y="232" width="14" height="24" rx="2"/><rect x="196" y="236" width="14" height="24" rx="2"/>
        <rect x="216" y="238" width="14" height="24" rx="2"/><rect x="236" y="238" width="14" height="24" rx="2"/>
        <rect x="256" y="236" width="14" height="24" rx="2"/><rect x="276" y="232" width="14" height="24" rx="2"/>
        <rect x="296" y="226" width="14" height="24" rx="2"/><rect x="316" y="218" width="14" height="24" rx="2"/>
      </g>
      <text x="230" y="176" text-anchor="middle" font-size="9.6" font-weight="900" fill="#854d0e">Eマウント標準 10ピン完全互換</text>
      ${t(384,114,300,86,"高速双方向テレメトリ","VCM駆動電源 ＋ PSF通信",`距離・絞り・温度・個体PSFデータを
カメラ側FH24エンジンへリアルタイム伝送`,"#ca8a04")}
      ${t(384,214,300,86,"高耐久摺動接点","PPS絶縁＋硬質Auめっき","数万回のレンズ脱着でも接触抵抗安定","#334155")}
    `,cards:[{label:"物理メカニズム",line1:"現行α Eマウント10ピン通信・給電規格に完全準拠",line2:"高耐熱PPS絶縁ブロック＋厚付け硬質金めっき"},{label:"撮影メリット",line1:"装着瞬時に個体PSFデータとフォーカス制御が同期",line2:"既存αボディ〜2028世代機までシームレス互換"},{label:"設計スペック",line1:"10極独立金接点 / 背面FPC直結",line2:"接触抵抗 ≤ 20 mΩ / 10万回着脱耐久"}]},mirai_fh08_stainless_bayonet:{badge:"FH08-18",fhTag:c,zone:"cool",title:"SUS304高剛性Eマウント3爪バヨネット＆4本皿ボルト",analogy:"レンズの光軸を1ミリの狂いもなくカメラ本体へガッチリ締結するステンレス鋼の精密ロック環",metric:"平面度 ≤ 3 μm · SUS304",scaleLabel:"Ø61.6 mm E-MOUNT FLANGE · 18 mm FFD",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <circle cx="212" cy="212" r="98" fill="url(#${e}_metal)" stroke="#334155" stroke-width="2"/>
      <circle cx="212" cy="212" r="68" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
      <!-- 3 bayonet locking lugs -->
      <path d="M 196 138 A 76 76 0 0 1 254 152 L 244 166 A 60 60 0 0 0 198 154 Z" fill="#64748b"/>
      <path d="M 278 242 A 76 76 0 0 1 226 286 L 222 270 A 60 60 0 0 0 264 234 Z" fill="#64748b"/>
      <path d="M 148 256 A 76 76 0 0 1 142 184 L 158 190 A 60 60 0 0 0 162 246 Z" fill="#64748b"/>
      <!-- Red mounting index dot -->
      <circle cx="212" cy="118" r="5.5" fill="#dc2626"/>
      <!-- 4 flange screws -->
      <circle cx="156" cy="156" r="5" fill="#334155"/><circle cx="268" cy="156" r="5" fill="#334155"/>
      <circle cx="156" cy="268" r="5" fill="#334155"/><circle cx="268" cy="268" r="5" fill="#334155"/>
      <text x="212" y="216" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">内径 Ø46.1 mm</text>
      ${r(212,118,344,126,1,"赤色Eマウント装着指標","暗所でも迷わず即座にロック","#dc2626","start")}
      ${t(348,174,336,134,"精密ラップ仕上げ基準面","平面度 ≤ 3 μm",`フランジバック 18.00 mm を厳密保証
外周ゴムシーリング＋4本M1.6皿ボルトで
過酷な現場でも水滴・ホコリ侵入を遮断`,"#334155")}
    `,cards:[{label:"物理メカニズム",line1:"精密ラップ研削SUS304フランジで平面度3μm以下",line2:"3爪バヨネット＋4本皿ボルト＋防滴ゴムリップ"},{label:"撮影メリット",line1:"180gの超軽量レンズをガタつきゼロで確実固定",line2:"自由曲面レンズに必須の光軸・ロール角を高精度維持"},{label:"設計スペック",line1:"フランジ径 Ø61.6mm / 内径 Ø46.1mm / FFD 18mm",line2:"SUS304高剛性ステンレス鋼・M1.6ボルト×4"}]}};function J(e){const i=X[e];return i?L(i):null}const h="FH32 IP68 MEMS空冷 · 84/100点",q={mirai_fh32_intake_grille:{badge:"FH32-01",fhTag:h,zone:"cool",title:"CNC防滴吸気プレナムカバー＆12連傾斜スリットルーバー",analogy:"雨粒の直撃を斜めのよろい戸で弾きながら、新鮮な外気だけをスムーズに吸い込む極薄チタン蓋",metric:"全厚 9.6 mm 統合",scaleLabel:"64.4 × 46.4 mm · 12 ANGLED LOUVERS",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- Angled anti-splash intake louvers cross-section -->
      <rect x="86" y="138" width="320" height="22" rx="4" fill="url(#${e}_si)"/>
      <g fill="url(#${e}_metal)" stroke="#475569">
        <polygon points="122,136 144,136 132,162 110,162"/>
        <polygon points="158,136 180,136 168,162 146,162"/>
        <polygon points="194,136 216,136 204,162 182,162"/>
        <polygon points="230,136 252,136 240,162 218,162"/>
        <polygon points="266,136 288,136 276,162 254,162"/>
        <polygon points="302,136 324,136 312,162 290,162"/>
      </g>
      <!-- Air intake curves vs deflected raindrop -->
      <polyline points="154,94 150,148 164,206" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <polyline points="226,94 222,148 236,206" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <polyline points="298,94 304,134 338,108" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_r)"/>
      <text x="348" y="106" font-size="8.4" font-weight="800" fill="#dc2626">飛沫弾き</text>
      <text x="206" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0369a1">大流量外気（420 cm³/s級）を低圧損で吸入</text>
      ${_(86,254,320,"従来回転ファン吸気口：本体内部へ直通で水没即死",!1)}
      ${_(86,286,320,"FH32隔離カプセル吸気：濡れても電子部は100%無傷",!0)}
      ${t(430,120,252,86,"薄型ボディ統合","モジュール総厚 9.6 mm","従来ファン＋ダクト(15mm超)を大幅薄型化","#0f766e")}
      ${t(430,220,252,86,"開放吸気チャネル設計","低圧損 12連ルーバー","静圧1,750 Paをフル活用する最適角度","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"12連傾斜CNCルーバーが雨粒直撃を一次偏向",line2:"下部は水密隔離室のため水侵入時も電子部無傷"},{label:"撮影メリット",line1:"回転ファンレスでも炎天下8K連続収録が可能",line2:"薄型スチル機サイズへ能動空冷を完全内蔵"},{label:"設計スペック",line1:"外形 64.4 × 46.4 mm / CNCチタン調アルマイト",line2:"エメラルド＆IP68ブルー識別インレイ付"}]},mirai_fh32_eptfe_water_mesh:{badge:"FH32-02",fhTag:h,zone:"cool",title:"開放チャネル疎水SUS防塵メッシュ（ePTFE不可の物理根拠）",analogy:"目詰まりする防水シートは使わず、空気をたっぷり通しながら砂や泥だけを弾く極細撥水金網",metric:"420 cm³/s 高流量通過",scaleLabel:"OPEN HYDROPHOBIC SUS MESH · ZERO AIR CHOKE",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Scientific clearing chart: Why sealed ePTFE fails 15W vs Open Hydrophobic Mesh -->
      <rect x="82" y="102" width="334" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="249" y="124" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0f172a">【科学的クリアリング】15W排熱に必要な空気流量 vs 膜透過量</text>
      <text x="96" y="158" font-size="8.8" font-weight="800" fill="#dc2626">× IP68密閉ePTFE通気膜（@1,750 Pa）</text>
      <rect x="96" y="166" width="12" height="22" rx="3" fill="#dc2626"/>
      <text x="116" y="181" font-size="8.6" font-weight="800" fill="#991b1b">わずか 1〜2 cm³/s（必要量の 0.4% → 物理的に不可能！）</text>
      <text x="96" y="216" font-size="8.8" font-weight="800" fill="#059669">◎ 開放チャネル疎水SUS極細防塵メッシュ（FH32採用）</text>
      <rect x="96" y="224" width="296" height="24" rx="4" fill="url(#${e}_cyan)"/>
      <text x="244" y="240" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">≥ 420 cm³/s（25 L/min）低圧損通過 → 15W連続排熱達成</text>
      <text x="249" y="278" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">防水の要は「膜」ではなく下層の無孔SUS隔離隔壁（FH32-08）</text>
      ${t(436,110,248,86,"正しいIP68方式","アイソレーティング構造",`AirJet Mini Sport 実証方式：
水没時はメッシュ通過→隔離室で排水回復`,"#0284c7")}
      ${t(436,210,248,86,"防塵・清掃メンテ","着脱式撥水SUS金網","砂塵・糸くず侵入を防ぎ泥詰まりを水洗い可能","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"15W排熱には420cm³/s必要で密閉ePTFE膜は物理不可",line2:"開放疎水SUS網で高流量と防砂・撥水排水を両立"},{label:"撮影メリット",line1:"砂浜や雨天での撮影後、水洗い・自然乾燥で完全復帰",line2:"圧力損失を最小化しMEMSの静音性を最大化"},{label:"設計スペック",line1:"疎水フッ素コートSUS極細織網＋白PTFE排水枠",line2:"15W排熱時ΔT=30Kの必要空気流量を完全確保"}]},mirai_fh32_upper_acoustic_plenum:{badge:"FH32-03",fhTag:h,zone:"cool",title:"上部ヘルムホルツ共鳴静音チャンバー（14–21 dBA消音）",analogy:"車のマフラーのように音の波を打ち消し合い、ささやき声より静かに整える消音室",metric:"14–21 dBA 極静音",scaleLabel:"HELMHOLTZ RESONANCE PLENUM · DUAL CHAMBER",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="86" y="114" width="320" height="108" rx="10" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.8"/>
      <rect x="104" y="130" width="132" height="76" rx="8" fill="#0f172a"/>
      <rect x="256" y="130" width="132" height="76" rx="8" fill="#0f172a"/>
      <text x="170" y="164" text-anchor="middle" font-size="9.2" font-weight="900" fill="#38bdf8">左室 A（位相差 0°）</text>
      <text x="322" y="164" text-anchor="middle" font-size="9.2" font-weight="900" fill="#34d399">右室 B（逆位相 180°）</text>
      <text x="246" y="194" text-anchor="middle" font-size="8.2" font-weight="700" fill="#e2e8f0">ヘルムホルツ吸音リブ＋逆位相音圧相殺</text>
      ${_(86,240,320,"従来回転ファン：約 38 dBA（静寂インタビューで録音混入）",!1)}
      ${_(86,272,320,"FH32超音波MEMS：約 14〜21 dBA（完全無音ではないが激減）",!0)}
      ${t(430,118,252,86,"可聴域外の駆動周波数","> 40 kHz 超音波振動",`膜振動自体は人間の耳に聞こえず
気流音のみをプレナムで徹底減衰`,"#475569")}
      ${t(430,218,252,86,"IBIS干渉ゼロ","回転軸ブレ 0 μm",`ベアリング偏心振動がないため
超望遠スローシャッターも無影響`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"40kHz超の超音波振動は人間の可聴域(20kHz)外",line2:"左右分割ヘルムホルツ室が気流の微小騒音を消音"},{label:"撮影メリット",line1:"38dBA回転ファン比で劇的な静音収録を実現",line2:"軸受振動ゼロでIBIS手ブレ補正へ一切悪影響なし"},{label:"設計スペック",line1:"xMEMS約14 dBA / AirJet Mini G2 <21 dBA 級",line2:"2室分離吸音リブ・極薄0.86mmプレナム"}]},mirai_fh32_mems_jet_chip_a:{badge:"FH32-04",fhTag:h,zone:"active",title:"核心：超音波圧電シリコンMEMSジェットチップ A（左）",analogy:"羽根もモーターも無く、半導体チップ表面の極薄シリコン膜が1秒に4万回以上震えて強風を生む電子うちわ",metric:"厚 1.13–2.65 mm",scaleLabel:"xMEMS XMC-4800 / AirJet Mini G2 CLASS",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Cross section of ultrasonic silicon MEMS membrane pumping high-backpressure jet -->
      <rect x="86" y="148" width="320" height="32" rx="4" fill="url(#${e}_si)" stroke="#38bdf8" stroke-width="1.6"/>
      <!-- Flexing ultrasonic piezo membrane wave -->
      <path d="M 106 164 Q 152 132 198 164 T 290 164 T 382 164" fill="none" stroke="#facc15" stroke-width="3.2"/>
      <!-- High-velocity micro-jets shooting downward -->
      <line x1="152" y1="184" x2="152" y2="274" stroke="#0284c7" stroke-width="3" marker-end="url(#${e}_arr_b)"/>
      <line x1="244" y1="184" x2="244" y2="274" stroke="#0284c7" stroke-width="3" marker-end="url(#${e}_arr_b)"/>
      <line x1="336" y1="184" x2="336" y2="274" stroke="#0284c7" stroke-width="3" marker-end="url(#${e}_arr_b)"/>
      <rect x="86" y="278" width="320" height="24" rx="4" fill="url(#${e}_cu)"/>
      <text x="246" y="294" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">高速マイクロジェットが温度境界層を破壊して抜熱！</text>
      ${r(198,152,206,108,1,"PZT圧電シリコン振動膜 (>40kHz)","半導体MEMSウェーハで一括量産","#d97706","start")}
      ${t(430,106,254,92,"圧倒的静圧性能","1,100〜1,750 Pa",`薄型ファンの約10倍の静圧で
極狭カメラ内部ダクトを貫通`,"#0284c7")}
      ${t(430,212,254,92,"2026年10月量産開始","xMEMS XMC-2400/4800",`厚さ1.13mm・150–240mW・IP58
温度を10〜25℃劇的低減`,"#059669")}
    `,cards:[{label:"物理メカニズム",line1:"PZT圧電薄膜がシリコン膜を超音波振動させ脈動噴射",line2:"1,100〜1,750Pa超高静圧で狭い流路の圧損を突破"},{label:"撮影メリット",line1:"センサー＆SoC温度を10〜25℃劇的低減し暗電流抑制",line2:"回転軸摩耗ゼロで数万時間のメンテナンスフリー寿命"},{label:"設計スペック",line1:"24×18×1.13mm / 4×2 独立超音波セル配列",line2:"消費電力 0.15–1.2W 級（xMEMS/AirJet方式）"}]},mirai_fh32_mems_jet_chip_b:{badge:"FH32-05",fhTag:h,zone:"active",title:"核心：逆位相デュアル並列MEMSジェットチップ B（右）",analogy:"左チップと反対リズムで振動する双子の空冷チップで、揺れを打ち消しつつ冷却力を2倍にする仕組み",metric:"2基並列 10–20W級",scaleLabel:"COUNTER-PHASE DUAL MEMS · 180° CANCEL",accent:"#0ea5e9",accentSoft:"#e0f2fe",art:e=>`
      <!-- Counter-phase wave cancellation diagram -->
      <rect x="82" y="106" width="152" height="86" rx="8" fill="url(#${e}_si)" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="158" y="132" text-anchor="middle" font-size="9.4" font-weight="900" fill="#bae6fd">CHIP A（左：センサー側）</text>
      <path d="M 100 162 Q 129 140 158 162 T 216 162" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
      <rect x="254" y="106" width="152" height="86" rx="8" fill="url(#${e}_si)" stroke="#34d399" stroke-width="1.6"/>
      <text x="330" y="132" text-anchor="middle" font-size="9.4" font-weight="900" fill="#a7f3d0">CHIP B（右：SoC側）</text>
      <path d="M 272 162 Q 301 184 330 162 T 388 162" fill="none" stroke="#34d399" stroke-width="2.6"/>
      <!-- Sum = 0 vibration, 2x airflow -->
      <rect x="82" y="214" width="324" height="90" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="1.4"/>
      <text x="244" y="242" text-anchor="middle" font-size="10.4" font-weight="900" fill="#065f46">180° 逆位相駆動 ＝ 振動反力ゼロ ＋ 排熱能力 2×！</text>
      <text x="244" y="266" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">センサー側と2nm BIONZ SoC側を独立PWM制御</text>
      <text x="244" y="286" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">スチル時は静音低速・8K RAW時はフルブースト</text>
      ${t(430,114,254,86,"コンパクト機 2–3枚並列","10〜20 W 連続排熱",`AirJet Mini G2 (7.5W) × 2基相当
（シネマ10mm厚PAKは45W級）`,"#059669")}
      ${t(430,214,254,86,"インテリジェント分担","独立ゾーン温度制御","SoC熱負荷とセンサー暗電流を個別最適化","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"左右チップを180°逆位相で同期駆動し反力を相殺",line2:"2基並列化で10〜20W級の連続能動排熱を確保"},{label:"撮影メリット",line1:"8K60p長時間収録でもサーマルスロットリング回避",line2:"静止画撮影時は省電力・極静音モードへ自動移行"},{label:"設計スペック",line1:"デュアル独立制御 / 総流量 2× スケーリング",line2:"xMEMS/AirJet共通パッケージ互換レイアウト"}]},mirai_fh32_pzt_wirebond_bridge:{badge:"FH32-06",fhTag:h,zone:"link",title:"高耐圧PZT駆動用・32本金リボン＆コバール端子枠",analogy:"超音波チップへ高電圧の電気パルスを安全に届ける、水に強い特殊金属と純金の架け橋",metric:"32本 Auリード・耐湿封止",scaleLabel:"32 GOLD ARCH BONDS · KOVAR HV BUSBAR",accent:"#eab308",accentSoft:"#fefce8",art:e=>`
      <rect x="86" y="208" width="144" height="44" rx="4" fill="url(#${e}_si)"/>
      <rect x="262" y="208" width="144" height="44" rx="4" fill="url(#${e}_metal)"/>
      <text x="158" y="234" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">MEMSチップパッド</text>
      <text x="334" y="234" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">コバール高耐圧端子枠</text>
      <!-- Arched gold wirebond with parylene moisture barrier -->
      <path d="M 196 208 Q 246 118 296 208" fill="none" stroke="url(#${e}_gold)" stroke-width="6" stroke-linecap="round"/>
      <path d="M 196 208 Q 246 118 296 208" fill="none" stroke="#38bdf8" stroke-width="11" stroke-opacity="0.26" stroke-linecap="round"/>
      ${r(246,160,260,114,1,"パリレンC防湿コート金リボン","湿気・結露下でも30〜60V駆動でマイグレーションゼロ","#ca8a04","start")}
      ${t(434,120,248,86,"高圧超音波給電","32本低インピーダンスAu","40kHz超の急峻な圧電容量充放電に追従","#eab308")}
      ${t(434,220,248,86,"水没回復耐性","絶縁コンフォーマル保護","隔離室内が濡れても乾燥後に完全復帰","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"32本アーチ金リードが圧電MEMSへ高圧パルス給電",line2:"全面パリレン防湿絶縁コートで水没ショート防止"},{label:"撮影メリット",line1:"雨中撮影や結露環境でも冷却モジュールが故障しない",line2:"高周波スイッチングノイズの放射を最小化"},{label:"設計スペック",line1:"コバール高耐圧バスバー＋32本Auワイヤー",line2:"パリレンC耐水コンフォーマル封止"}]},mirai_fh32_nozzle_impingement:{badge:"FH32-07",fhTag:h,zone:"cool",title:"96孔レーザー加工・銅マイクロジェット衝突ノズル板",analogy:"96個の極小シャワーノズルから超高速の空気を銅板へ垂直に叩きつけ、熱の膜を一気に吹き飛ばす熱交換器",metric:"96孔 ジェット衝突抜熱",scaleLabel:"96 LASER MICRO-ORIFICES · IMPINGEMENT",accent:"#d97706",accentSoft:"#fff7ed",art:e=>`
      <!-- Impingement jet breaking stagnant thermal boundary layer -->
      <rect x="86" y="138" width="320" height="24" rx="4" fill="url(#${e}_cu)"/>
      <!-- 6 nozzle throats -->
      <g fill="#ffffff">
        <rect x="116" y="138" width="8" height="24"/><rect x="166" y="138" width="8" height="24"/>
        <rect x="216" y="138" width="8" height="24"/><rect x="266" y="138" width="8" height="24"/>
        <rect x="316" y="138" width="8" height="24"/><rect x="366" y="138" width="8" height="24"/>
      </g>
      <!-- Impinging streamlines spreading sideways along hot wall -->
      <g fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_b)">
        <path d="M 120 164 L 120 238 Q 120 250 100 250"/>
        <path d="M 170 164 L 170 238 Q 170 250 192 250"/>
        <path d="M 220 164 L 220 238 Q 220 250 198 250"/>
        <path d="M 270 164 L 270 238 Q 270 250 292 250"/>
        <path d="M 320 164 L 320 238 Q 320 250 298 250"/>
        <path d="M 370 164 L 370 238 Q 370 250 392 250"/>
      </g>
      <rect x="86" y="256" width="320" height="26" rx="4" fill="url(#${e}_metal)"/>
      <text x="246" y="273" text-anchor="middle" font-size="9" font-weight="900" fill="#0f172a">IP68隔離隔壁（上面へ高速噴流が垂直衝突！）</text>
      ${t(430,114,254,88,"熱伝達率の劇的向上","h = 3〜5× 層流比",`垂直衝突流がよどみ空気層を破壊し
狭い体積で圧倒的な放熱効率を発揮`,"#d97706")}
      ${t(430,216,254,88,"96オリフィス精密配列","48孔 × 2バンク","センサー側・SoC側へ均等ジェット噴射","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"96孔マイクロノズルが高速脈動ジェットを垂直噴射",line2:"断熱壁となる温度境界層を突き破り熱伝達3〜5倍"},{label:"撮影メリット",line1:"小型ボディでも4K/8Kの連続熱暴走を確実に抑止",line2:"大面積ヒートシンク無しで高密度熱源を瞬時冷却"},{label:"設計スペック",line1:"C1100純銅板 / 96微細レーザーオリフィス",line2:"左右48孔ずつデュアルMEMSチップ直下配置"}]},mirai_fh32_ip68_isolation_wall:{badge:"FH32-08",fhTag:h,zone:"pkg",title:"核心：IP68完全水密ステンレス隔離隔壁（電子部⇄空冷室遮断）",analogy:"水や砂が通る空冷室と、精密電子回路のあいだを1滴も通さない無孔の金属壁で完全に区切るIP68の心臓部",metric:"水深1.5m・30分 IP68",scaleLabel:"SEAMLESS LASER-WELDED SUS304 BARRIER",accent:"#0f766e",accentSoft:"#ecfdf5",art:e=>`
      <!-- Clear Wet Air Chamber vs Dry Electronics separation diagram -->
      <rect x="84" y="102" width="324" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
      <text x="246" y="132" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0369a1">【上部：外気・耐水MEMS空冷室（WET ZONE）】</text>
      <text x="246" y="154" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0284c7">高速外気通過・水没時は内部浸水→乾燥後完全回復</text>
      <!-- Impervious SUS304 Laser-Welded Wall -->
      <rect x="76" y="182" width="340" height="32" rx="4" fill="url(#${e}_metal)" stroke="#0f172a" stroke-width="2.2"/>
      <text x="246" y="202" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">無孔SUS304完全水密隔離隔壁（熱のみ通過・水0滴）</text>
      <!-- Dry Electronics Zone below -->
      <rect x="84" y="222" width="324" height="78" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="246" y="252" text-anchor="middle" font-size="10.4" font-weight="900" fill="#065f46">【下部：カメラ本体・センサー／SoC電子室（DRY ZONE）】</text>
      <text x="246" y="274" text-anchor="middle" font-size="8.6" font-weight="700" fill="#047857">ベイパーチャンバー＋圧電基板をIP68完全隔離保護</text>
      <!-- Heat arrows crossing UP through solid wall -->
      <line x1="154" y1="224" x2="154" y2="174" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      <line x1="338" y1="224" x2="338" y2="174" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      ${t(430,108,254,92,"IP68耐水実証構造","1.5 m / 30分 水没耐性",`Frore AirJet Mini Sport 同等の
アイソレーティング・カプセル隔離設計`,"#0f766e")}
      ${t(430,214,254,92,"接触熱抵抗最小化","0.58 mm 薄肉高伝導壁",`外周レーザーシーム溶接＋
下面VC全面ロウ付け直結`,"#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"空冷室と電子室を無孔SUS304壁で物理完全遮断",line2:"熱伝導だけを通して水・塩分・砂塵を100%遮断"},{label:"撮影メリット",line1:"豪雨・砂嵐・水しぶきの中でも能動空冷を継続可能",line2:"万一の水没でもカメラ内部電子基板は1滴も濡れない"},{label:"設計スペック",line1:"肉厚 0.58mm SUS304 / 全周レーザーシーム溶接",line2:"IP68（水深1.5m・30分）対応隔離カプセル骨格"}]},mirai_fh32_exhaust_duct_manifold:{badge:"FH32-09",fhTag:h,zone:"cool",title:"側方ラビリンス防水排気マニホールド＆逆流防止排水弁",analogy:"温まった空気を6つの出口から一気に逃がし、もし水が入っても迷路構造で外へ自動排出する排水排気口",metric:"6連迷路排気・自動排水",scaleLabel:"2-STAGE LABYRINTH EXHAUST + DRAIN FLAP",accent:"#0ea5e9",accentSoft:"#e0f2fe",art:e=>`
      <!-- Labyrinth exhaust cross section -->
      <rect x="86" y="124" width="320" height="148" rx="10" fill="url(#${e}_si)" stroke="#334155" stroke-width="1.8"/>
      <rect x="106" y="142" width="280" height="112" rx="6" fill="#f8fafc"/>
      <!-- Labyrinth baffle walls -->
      <rect x="176" y="142" width="16" height="72" fill="#334155"/>
      <rect x="262" y="182" width="16" height="72" fill="#334155"/>
      <!-- Warm exhaust path snaking out -->
      <polyline points="116,174 156,174 156,232 238,232 238,164 316,164 380,164" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#${e}_arr_r)"/>
      <text x="348" y="152" text-anchor="middle" font-size="8.4" font-weight="900" fill="#dc2626">温風排気</text>
      <!-- Water drain trap at bottom -->
      <path d="M 332 234 L 382 246" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${e}_arr_b)"/>
      <text x="328" y="226" font-size="8" font-weight="800" fill="#0284c7">水抜きドレイン</text>
      ${t(430,124,254,72,"撮影者への熱風回避","背面・側方分散排気","右手グリップや顔へ温風が当たらない設計","#dc2626")}
      ${t(430,208,254,72,"撥水逆流防止フラップ","シリコーン排水弁×6","泥水の逆流を抑え水没後の速やかな水抜きを促進","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"2段ラビリンス迷路で排気圧損を抑えつつ水滴分離",line2:"6連ノズル＋撥水フラップで排水と逆流防止を両立"},{label:"撮影メリット",line1:"グリップを持つ手に不快な熱風が当たらない",line2:"雨滴や水しぶきが排気口から入っても即座に排水"},{label:"設計スペック",line1:"6連分散排気ノズル / シリコーン排水リップ付",line2:"全幅 54.0 mm 背面マニホールド"}]},mirai_fh32_perimeter_oring:{badge:"FH32-10",fhTag:h,zone:"pkg",title:"IP68二重リップ・フルオロシリコーン水密Oリング",analogy:"潜水艦のハッチのように2重のゴムパッキンでカプセル全周をピタリと密閉する耐候リング",metric:"二重リップ圧着封止",scaleLabel:"FLUOROSILICONE DUAL-LIP IP68 O-RING",accent:"#06b6d4",accentSoft:"#ecfeff",art:e=>`
      <rect x="92" y="114" width="308" height="186" rx="22" fill="none" stroke="url(#${e}_cyan)" stroke-width="14"/>
      <rect x="114" y="136" width="264" height="142" rx="14" fill="none" stroke="#334155" stroke-width="7" stroke-dasharray="10 4"/>
      <text x="246" y="198" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">二重リップ圧縮シール</text>
      <text x="246" y="220" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">−40℃〜+150℃ 弾性維持（フルオロシリコーン）</text>
      ${t(430,120,254,82,"圧縮率制御","適正圧縮 22–28%","8本トルクスボルトで全周均一圧着","#0891b2")}
      ${t(430,216,254,82,"耐油・耐塩害","フッ素変性エラストマー","皮脂・潮風・極寒環境での硬化劣化を防止","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"外周ブルー＆内周EPDMの2重冗長リップ圧縮封止",line2:"広い温度帯で弾性を失わないフルオロシリコーン材"},{label:"撮影メリット",line1:"雪山の氷点下から真夏の炎天下までIP68防水維持",line2:"防塵防滴性能の経年劣化を極限まで抑制"},{label:"設計スペック",line1:"外周 62.4×44.4mm / 耐熱 −40〜+150℃",line2:"8点均一圧縮フランジ設計"}]},mirai_fh32_vc_top_copper:{badge:"FH32-11",fhTag:h,zone:"cool",title:"極薄銅マイクロ・ベイパーチャンバー天板（部分カット透視）",analogy:"センサーやSoCの局所的な熱を一瞬で全面へ広げる、内部に水蒸気が循環する極薄の銅マジックプレート",metric:"等価熱伝導 > 4,000 W/mK",scaleLabel:"0.44 mm C1100 COPPER MICRO-VC LID",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
      <!-- Vapor Chamber thermodynamic cycle diagram -->
      <rect x="84" y="118" width="324" height="22" rx="4" fill="url(#${e}_cu)"/>
      <rect x="84" y="256" width="324" height="24" rx="4" fill="url(#${e}_cu)"/>
      <rect x="84" y="140" width="324" height="116" fill="#fff7ed" stroke="#ea580c"/>
      <!-- Rising vapor arrows in center, liquid return along wick -->
      <path d="M 164 246 L 164 152" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      <path d="M 328 246 L 328 152" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${e}_arr_r)"/>
      <path d="M 164 152 L 246 152 L 246 246" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#${e}_arr_b)"/>
      <text x="164" y="204" text-anchor="middle" font-size="8.4" font-weight="900" fill="#dc2626">蒸発↑</text>
      <text x="246" y="204" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0284c7">凝縮還流↓</text>
      <text x="328" y="204" text-anchor="middle" font-size="8.4" font-weight="900" fill="#dc2626">蒸発↑</text>
      <text x="246" y="298" text-anchor="middle" font-size="9" font-weight="800" fill="#9a3412">左：センサー熱源　／　右：2nm BIONZ SoC熱源を全面均熱</text>
      ${t(430,120,254,82,"純銅の10倍超の均熱力","k_eff > 4,000 W/m·K","減圧純水の潜熱相変化でホットスポットを瞬時均平化","#ea580c")}
      ${t(430,216,254,82,"隔離隔壁へ全面放熱","上下全面サーマル直結","上面の96孔MEMSジェットへ均等に熱を受け渡す","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"真空純銅室内の純水気化・凝縮サイクルで超高速均熱",line2:"局所ホットスポットを全面へ広げMEMSジェット効率最大化"},{label:"撮影メリット",line1:"センサー中央部だけ高温になる暗電流ムラを防止",line2:"2nm SoCの瞬時AI演算バースト熱を即座に拡散"},{label:"設計スペック",line1:"58×40mm C1100純銅 / 減圧純水作動流体",line2:"左端ピンチオフ封止管・3D透視カット付"}]},mirai_fh32_vc_sintered_wick:{badge:"FH32-12",fhTag:h,zone:"cool",title:"焼結銅多孔質ウィック＆48本耐圧マイクロ支柱アレイ",analogy:"スポンジのような銅の微細粒が毛細管現象で水を引き戻し、48本の銅の柱が真空の潰れを防ぐ内部骨格",metric:"48本銅支柱・毛細管還流",scaleLabel:"SINTERED COPPER WICK + 48 SUPPORT PILLARS",accent:"#c2410c",accentSoft:"#fff7ed",art:e=>`
      <rect x="86" y="114" width="318" height="176" rx="10" fill="url(#${e}_cu)" opacity="0.22" stroke="#c2410c" stroke-width="1.8"/>
      <!-- 8x4 array of copper pillars + arterial channels -->
      <g fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1">
        <circle cx="122" cy="148" r="8"/><circle cx="164" cy="148" r="8"/><circle cx="206" cy="148" r="8"/><circle cx="248" cy="148" r="8"/><circle cx="290" cy="148" r="8"/><circle cx="332" cy="148" r="8"/><circle cx="374" cy="148" r="8"/>
        <circle cx="122" cy="196" r="8"/><circle cx="164" cy="196" r="8"/><circle cx="206" cy="196" r="8"/><circle cx="248" cy="196" r="8"/><circle cx="290" cy="196" r="8"/><circle cx="332" cy="196" r="8"/><circle cx="374" cy="196" r="8"/>
        <circle cx="122" cy="244" r="8"/><circle cx="164" cy="244" r="8"/><circle cx="206" cy="244" r="8"/><circle cx="248" cy="244" r="8"/><circle cx="290" cy="244" r="8"/><circle cx="332" cy="244" r="8"/><circle cx="374" cy="244" r="8"/>
      </g>
      <text x="245" y="280" text-anchor="middle" font-size="9" font-weight="900" fill="#7c2d12">焼結銅粉ウィック ＋ 48本耐圧支柱（縦位置・逆さ撮影対応）</text>
      ${t(428,120,256,82,"あらゆるカメラ姿勢に対応","抗重力・毛細管ポンプ",`縦位置・俯瞰・仰角撮影でも
焼結銅の毛細管力でドライアウトゼロ`,"#c2410c")}
      ${t(428,216,256,82,"極薄1.6mm真空耐圧","48本マイクロ銅ピラー","大気圧とボルト締付圧に対する潰れを防止","#9a3412")}
    `,cards:[{label:"物理メカニズム",line1:"焼結銅微細多孔質ウィックが重力に逆らい液相還流",line2:"48本の純銅ピラーが減圧チャンバーの座屈を防止"},{label:"撮影メリット",line1:"縦位置ポートレートや三脚俯瞰でも冷却性能不変",line2:"長年の振動・温度サイクルに耐える全金属ろう付け"},{label:"設計スペック",line1:"焼結銅粒径 45–75μm / 48本支柱グリッド",line2:"動脈状蒸気還流チャネル複合構造"}]},mirai_fh32_vc_bottom_plate:{badge:"FH32-13",fhTag:h,zone:"cool",title:"ベイパーチャンバー底板＆2系統（センサー／SoC）受熱台座",analogy:"カメラの中で一番熱い「センサー」と「頭脳チップ」の2ヶ所から熱を一気に吸い上げる純銅の双子受熱台",metric:"2大熱源 一筆書き抜熱",scaleLabel:"DUAL COLD-PLATE BOSSES (SENSOR + 2nm SoC)",accent:"#b45309",accentSoft:"#fffbeb",art:e=>`
      <rect x="86" y="128" width="320" height="36" rx="6" fill="url(#${e}_cu)"/>
      <text x="246" y="150" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">ベイパーチャンバー蒸発底板（C1100純銅）</text>
      <rect x="104" y="164" width="124" height="58" rx="6" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="2"/>
      <text x="166" y="190" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0369a1">左ボス：センサー側</text>
      <text x="166" y="208" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">FH01/FH02 暗電流低減</text>
      <rect x="264" y="164" width="124" height="58" rx="6" fill="#e11d48" fill-opacity="0.18" stroke="#e11d48" stroke-width="2"/>
      <text x="326" y="190" text-anchor="middle" font-size="9.4" font-weight="900" fill="#be123c">右ボス：2nm SoC側</text>
      <text x="326" y="208" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">FH20 + CFexpress 5.0</text>
      <line x1="166" y1="254" x2="166" y2="226" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${e}_arr_b)"/>
      <line x1="326" y1="254" x2="326" y2="226" stroke="#dc2626" stroke-width="2.4" marker-end="url(#${e}_arr_r)"/>
      <text x="246" y="282" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">ASI熱流体最適化による「2大熱源同時冷却」</text>
      ${t(430,128,254,152,"トータル熱収支","10〜20 W 連続処理",`・SoC 8K RAW 演算発熱
・CFexpress 5.0 書込発熱
・センサー連続読出発熱
を単一モジュールで一括回収`,"#b45309")}
    `,cards:[{label:"物理メカニズム",line1:"2系統の段付き純銅受熱ボスが基板開口を貫通密着",line2:"センサーと2nm SoCの熱を単一VCで一括均熱化"},{label:"撮影メリット",line1:"動画熱停止とセンサー暗所ノイズ増大を同時に解決",line2:"CFexpress 5.0カードスロット近傍の温度も劇的低下"},{label:"設計スペック",line1:"受熱ボス 21×24mm ×2系統 / 平面度 ≤ 15μm",line2:"C1100無酸素銅・デュアルTIM対応"}]},mirai_fh32_piezo_driver_pcb:{badge:"FH32-14",fhTag:h,zone:"link",title:"超音波圧電高圧ドライバHDI基板（40 kHz超ブースト駆動）",analogy:"電池の低い電圧を一瞬で高電圧の超音波リズムに変換し、2枚の空冷チップを自在に操る専用電子頭脳",metric:"40 kHz+ 昇圧駆動",scaleLabel:"6-LAYER HDI PCB · 2× HV ASIC · 4× INDUCTOR",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <rect x="84" y="114" width="324" height="176" rx="10" fill="url(#${e}_green)" stroke="#065f46" stroke-width="2"/>
      <rect x="128" y="152" width="236" height="100" rx="8" fill="#ffffff" stroke="#065f46" stroke-dasharray="4 2"/>
      <text x="246" y="206" text-anchor="middle" font-size="9.4" font-weight="800" fill="#065f46">中央開口（純銅受熱ボス貫通窓）</text>
      <!-- 2 HV ASICs + 4 Boost Inductors -->
      <rect x="116" y="258" width="52" height="22" rx="3" fill="url(#${e}_si)"/><text x="142" y="273" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fff">HV-DRV A</text>
      <rect x="324" y="258" width="52" height="22" rx="3" fill="url(#${e}_si)"/><text x="350" y="273" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fff">HV-DRV B</text>
      <rect x="122" y="122" width="30" height="22" rx="3" fill="#475569"/><rect x="184" y="122" width="30" height="22" rx="3" fill="#475569"/>
      <rect x="278" y="122" width="30" height="22" rx="3" fill="#475569"/><rect x="340" y="122" width="30" height="22" rx="3" fill="#475569"/>
      ${t(430,114,254,84,"高効率エネルギー回収","容量性回生ドライバ",`PZT圧電素子の無効電力を回生し
消費電力を 0.3〜2.4 W へ極小化`,"#059669")}
      ${t(430,210,254,84,"完全ドライ室実装","IP68隔壁の下面配置","高圧回路は100%水密隔離された本体側へ収容","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"4基の昇圧コイル＋2基の高圧ASICで40kHz+駆動",line2:"圧電容量の電荷回生回路で消費電力を大幅節約"},{label:"撮影メリット",line1:"バッテリー持ちを損ねず常時能動冷却を維持",line2:"温度に応じた無段階PWM制御で騒音と省電力を両立"},{label:"設計スペック",line1:"6層HDI基板 / HV ASIC×2 / 昇圧コイル×4 / 24 MLCC",line2:"カメラ側バッテリー電圧(7.2V)から直接昇圧"}]},mirai_fh32_control_fpc:{badge:"FH32-15",fhTag:h,zone:"link",title:"I²C温度テレメトリ＆電源給電S字シールドFPCハーネス",analogy:"カメラ本体の頭脳と冷却モジュールをつなぎ、温度報告と回転指令をやり取りするしなやかな電線リボン",metric:"I²C 閉ループ温度制御",scaleLabel:"16-PIN ZIF · EMI-SHIELDED S-CURVE FPC",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
      <path d="M 96 154 L 180 154 C 232 154 232 246 286 246 L 376 246" fill="none" stroke="url(#${e}_cu)" stroke-width="26" stroke-linecap="round"/>
      <path d="M 116 146 L 180 146 C 232 146 232 238 286 238 L 356 238" fill="none" stroke="#334155" stroke-width="6" stroke-dasharray="6 3"/>
      <rect x="358" y="228" width="44" height="36" rx="4" fill="#f8fafc" stroke="#ca8a04" stroke-width="2"/>
      <text x="380" y="250" text-anchor="middle" font-size="8.2" font-weight="900" fill="#854d0e">16p ZIF</text>
      ${r(234,198,120,260,1,"EMIシールドS字ポリイミド配線","40kHz昇圧ノイズが音声マイクへ乗るのを遮蔽","#d97706","start")}
      ${t(430,120,254,152,"本体SoCとの協調制御","I²C / PWM 双方向通信",`・センサー＆SoC温度を毎秒100回監視
・動画REC中／音声収録中は静音プロファイル
・熱停止警告の10秒前に先読みブースト冷却`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"全面導電EMIシールドで高周波駆動ノイズを遮断",line2:"S字屈曲リリーフで本体組付公差と衝撃を吸収"},{label:"撮影メリット",line1:"動画撮影開始と同時に先読み冷却で温度上昇を抑制",line2:"オーディオ回路への電磁ノイズ飛び込みを防止"},{label:"設計スペック",line1:"16極金ZIFコネクタ / I²C + 7.2V給電ライン",line2:"ポリイミド多層FPC＋銀導電シールド層"}]},mirai_fh32_thermal_tim_pads:{badge:"FH32-16",fhTag:h,zone:"cool",title:"高熱伝導デュアルゾーンTIMパッド（センサー＆SoC直結）",analogy:"金属同士のミクロな隙間をピタッと埋めて熱の通り道を太くする、青とピンクの超やわらか伝熱クッション",metric:"14 W/m·K 超追従TIM",scaleLabel:"DUAL-ZONE SILICONE TIM (BLUE / PINK)",accent:"#ec4899",accentSoft:"#fdf2f8",art:e=>`
      <rect x="92" y="128" width="144" height="140" rx="14" fill="url(#${e}_cyan)" opacity="0.78" stroke="#0284c7" stroke-width="2"/>
      <text x="164" y="192" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">センサー専用</text>
      <text x="164" y="212" text-anchor="middle" font-size="8.6" font-weight="800" fill="#e0f2fe">ブルー超軟質TIM</text>
      <text x="164" y="232" text-anchor="middle" font-size="7.8" font-weight="700" fill="#f0f9ff">低反力でIBIS/平面保護</text>
      <rect x="256" y="128" width="144" height="140" rx="14" fill="url(#${e}_red)" opacity="0.68" stroke="#db2777" stroke-width="2"/>
      <text x="328" y="192" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">2nm SoC専用</text>
      <text x="328" y="212" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fce7f3">ピンク高熱流束TIM</text>
      <text x="328" y="232" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff1f2">14 W/m·K 極低熱抵抗</text>
      ${t(426,128,258,140,"接触熱抵抗 -60%低減","R_th ≤ 0.12 K·cm²/W",`センサー側とSoC側で最適な硬度と
熱伝導フィラー配合を分離設計し
応力歪みゼロと最高抜熱を両立`,"#db2777")}
    `,cards:[{label:"物理メカニズム",line1:"アルミナ・窒化ホウ素高充填シリコーンTIMパッド",line2:"青(低応力センサー側)・ピンク(高熱流SoC側)の最適分離"},{label:"撮影メリット",line1:"組立公差の空気ギャップを完全に埋め冷却効率最大化",line2:"衝撃や落下時の半導体チップ割れもクッション保護"},{label:"設計スペック",line1:"熱伝導率 14 W/m·K / 厚さ 0.62mm 高追従シート",line2:"20.4 × 23.2 mm × 2ゾーン独立配置"}]},mirai_fh32_mg_carrier_chassis:{badge:"FH32-17",fhTag:h,zone:"pkg",title:"CNCマグネシウム水密カプセル主骨格シャーシ",analogy:"すべての空冷パーツをがっちり支えてカメラ本体へ固定する、軽くて歪まないマグネシウムのゆりかご",metric:"66 × 48 mm 軽量骨格",scaleLabel:"AZ91D CNC Mg CRADLE · 8 THREADED BOSSES",accent:"#64748b",accentSoft:"#f8fafc",art:e=>`
      <rect x="86" y="114" width="320" height="184" rx="14" fill="url(#${e}_metal)" stroke="#475569" stroke-width="2"/>
      <rect x="114" y="142" width="120" height="128" rx="8" fill="#ffffff" stroke="#64748b"/>
      <rect x="258" y="142" width="120" height="128" rx="8" fill="#ffffff" stroke="#64748b"/>
      <text x="174" y="210" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">センサー受熱窓</text>
      <text x="318" y="210" text-anchor="middle" font-size="9" font-weight="800" fill="#be123c">SoC受熱窓</text>
      <text x="246" y="132" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">中央剛性ブリッジ＆8点めねじ締結ボス</text>
      ${t(430,118,254,84,"薄型高剛性クレードル","総質量 < 32 g（ユニット計）","マグネシウム肉抜き設計でカメラ総重量増を最小化","#475569")}
      ${t(430,216,254,84,"均等Oリング圧着","8点全周締結フレーム","IP68パッキンの浮き・水漏れを構造的に根絶","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"中央ブリッジ付きCNCマグネシウム高剛性クレードル",line2:"8点均等配置のめねじボスがIP68ガスケットを均一圧着"},{label:"撮影メリット",line1:"能動空冷を搭載してもボディの軽快な携行性を維持",line2:"4点SUS基準スタンドオフで本体フレームへ強固固定"},{label:"設計スペック",line1:"外形 66.0 × 48.0 mm / AZ91Dマグネシウム合金",line2:"2系統冷板開口＋4点SUS基準スタンドオフ"}]},mirai_fh32_seal_torx_bolts:{badge:"FH32-18",fhTag:h,zone:"pkg",title:"防水Oリング付 M1.4 精密トルクス締結ボルト×8",analogy:"8本のステンレス精密ねじとチタン座金で全18層を均一に締め上げ、IP68防水を完結させる最後のロック",metric:"8点均一トルク締結",scaleLabel:"8× M1.4 SUS TORX + TITANIUM SEAL WASHERS",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <!-- Detailed bolt + captive washer cross-section -->
      <rect x="184" y="114" width="124" height="32" rx="6" fill="url(#${e}_metal)" stroke="#334155" stroke-width="2"/>
      <rect x="164" y="146" width="164" height="14" rx="4" fill="url(#${e}_cyan)" stroke="#0284c7"/>
      <rect x="218" y="160" width="56" height="128" rx="4" fill="url(#${e}_metal)" stroke="#475569" stroke-width="1.6"/>
      <g stroke="#475569" stroke-width="1.6">
        <line x1="218" y1="184" x2="274" y2="176"/><line x1="218" y1="204" x2="274" y2="196"/>
        <line x1="218" y1="224" x2="274" y2="216"/><line x1="218" y1="244" x2="274" y2="236"/>
        <line x1="218" y1="264" x2="274" y2="256"/>
      </g>
      ${r(246,130,88,124,1,"T4 トルクス精密頭","カムアウトゼロで均一締結","#334155","start")}
      ${r(324,153,356,152,2,"チタン防水シール座金","ねじ穴からの毛細管浸水を遮断","#0284c7","start")}
      ${t(364,198,318,96,"IP68締結完了チェック","M1.4 × 8本（0.18 N·m）",`外周66×48mmを均等ピッチ締結し
水深1.5m/30分でもパッキン潰れ代を厳守`,"#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"8本M1.4 SUSトルクスボルトが全周25%圧縮を均等維持",line2:"座下チタン＋シールカラーでねじ山経由の浸水を防止"},{label:"撮影メリット",line1:"防塵フィルタ交換や保守点検時も高精度に再組付け可能",line2:"耐塩害SUS316相当処理で海辺・雪中撮影でも錆びない"},{label:"設計スペック",line1:"M1.4×9.2mm SUS精密トルクス ×8本",line2:"規定締付トルク 0.18 N·m / 緩み止め剤付"}]}};function ee(e){const i=q[e];return i?L(i):null}const d="FH25 3万nit EVF · 84/100点",te={mirai_fh25_ergonomic_eyecup:{badge:"FH25-01",fhTag:d,zone:"optic",title:"軟質フルオロエラストマー遮光アイカップ＆着脱ラッチ",analogy:"まぶしい屋外の外光をピタッと遮り、眼鏡をかけたままでも30,000ニットのHDR映像に没入できる柔らかクッション枠",metric:"ハイアイポイント 25 mm",scaleLabel:"ERGONOMIC FLUOROELASTOMER EYECUP · 44×34mm",accent:"#334155",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="114" width="220" height="180" rx="42" fill="url(#${e}_si)" stroke="#475569" stroke-width="2"/>
      <rect x="132" y="146" width="140" height="116" rx="28" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <text x="202" y="200" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">倍率 0.90× 広視野</text>
      <text x="202" y="218" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">アイレリーフ 25 mm</text>
      ${r(108,160,344,134,1,"軟質フルオロエラストマー","皮脂・日焼け止めでベタつかず長寿命","#334155","start")}
      ${r(268,250,344,198,2,"スライドロック着脱爪","大型深型カップへワンタッチ換装","#0f766e","start")}
      ${t(350,238,334,68,"屋外HDR視認性","外光遮断 ＋ 実効 4,000+ nit","真夏の雪原・逆光でも肉眼OVF超えのダイナミックレンジ","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"25mmアイレリーフ対応のワイド遮光エラストマー枠",line2:"高耐久フルオロエラストマーで経年劣化・ホコリ付着防止"},{label:"撮影メリット",line1:"眼鏡装着でも四隅の撮影情報までケラれず一望",line2:"外光を遮り30,000ニットHDRの黒とハイライトを際立たせる"},{label:"設計スペック",line1:"外形 44.4×34.4mm / ワンタッチ着脱スライドロック",line2:"抗菌・耐皮脂マット表面処理"}]},mirai_fh25_antifog_coverglass:{badge:"FH25-02",fhTag:d,zone:"optic",title:"親水防曇・撥油マルチAR接眼保護ガラス＆SUSベゼル",analogy:"冬の吐息や雨でも曇りにくく、まつ毛の脂もサッと拭き取れる超透明な最前面ガード窓",metric:"透過率 ≥ 99.4% · 防曇",scaleLabel:"ANTI-FOG MULTI-AR COVER GLASS · SUS BEZEL",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <rect x="92" y="138" width="290" height="44" rx="8" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="2"/>
      <rect x="92" y="138" width="290" height="8" rx="4" fill="#38bdf8"/>
      <text x="237" y="165" text-anchor="middle" font-size="9.4" font-weight="900" fill="#1e3a8a">多層AR ＋ 親水防曇ハイブリッドコート（400–960nm透過）</text>
      <!-- Visible + 940nm NIR both passing -->
      <line x1="168" y1="92" x2="168" y2="236" stroke="#059669" stroke-width="2.6" marker-end="url(#${e}_arr_g)"/>
      <text x="168" y="252" text-anchor="middle" font-size="8.6" font-weight="800" fill="#047857">可視光 99.4%透過</text>
      <line x1="306" y1="92" x2="306" y2="236" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#${e}_arr_r)"/>
      <text x="306" y="252" text-anchor="middle" font-size="8.6" font-weight="800" fill="#be123c">940nm視線IR透過</text>
      ${t(412,120,272,84,"広帯域AR設計","可視＋940nm デュアルAR","視線追跡の近赤外光も反射せず高S/N通光","#0284c7")}
      ${t(412,218,272,84,"全天候シーリング","SUS押さえ枠＋EPDM封止","接眼部からの湿気・曇り侵入を完全ブロック","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"可視400–700nmと視線追跡940nmを同時透過する広帯域AR",line2:"防曇・撥油コート＋SUSベゼル気密シールで内部結露ゼロ"},{label:"撮影メリット",line1:"厳寒期の撮影でも息でファインダーが白く曇らない",line2:"指紋や皮脂がついてもひと拭きでクリアな視界復活"},{label:"設計スペック",line1:"26.2×20.2mm / 反射率 < 0.3%（両面AR）",line2:"耐擦傷ハードコート＋SUS304気密ベゼル"}]},mirai_fh25_gaze_ir_ring:{badge:"FH25-03",fhTag:d,zone:"active",title:"240Hz視線追尾・8灯940nm近赤外LED照明リング",analogy:"目には見えない優しい赤外線ライトを8方向から瞳に当て、あなたが今見ている被写体を瞬時に読み取るリング",metric:"8灯 940nm · 240Hz同期",scaleLabel:"8× 940nm NIR LED RING · EYE-CONTROL AF",accent:"#e11d48",accentSoft:"#fff1f2",art:e=>`
      <circle cx="212" cy="212" r="90" fill="none" stroke="url(#${e}_cu)" stroke-width="18"/>
      <circle cx="212" cy="212" r="68" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <!-- 8 crimson 940nm IR LEDs -->
      <g fill="#e11d48" stroke="#facc15" stroke-width="1.8">
        <circle cx="212" cy="122" r="7"/><circle cx="276" cy="148" r="7"/><circle cx="302" cy="212" r="7"/><circle cx="276" cy="276" r="7"/>
        <circle cx="212" cy="302" r="7"/><circle cx="148" cy="276" r="7"/><circle cx="122" cy="212" r="7"/><circle cx="148" cy="148" r="7"/>
      </g>
      <!-- Eye iris icon in center -->
      <ellipse cx="212" cy="212" rx="34" ry="20" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <circle cx="212" cy="212" r="12" fill="#0f172a"/>
      <circle cx="217" cy="208" r="2.6" fill="#fb7185"/>
      <text x="212" y="252" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">角膜プルキンエ反射点取得</text>
      ${t(346,114,336,86,"240Hz 高速視線追尾AF","応答遅延 < 4.2 ms",`8灯の角膜反射幾何計算により
眼鏡・コンタクト装着でも±0.5°高精度追尾`,"#e11d48")}
      ${t(346,214,336,86,"アイセーフ完全準拠","940nm 不可視パルス照明","赤光りゼロ・IEC 62471 Class 1安全基準内","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"8灯940nm近赤外LEDが角膜上に基準反射点を生成",line2:"240Hzパルス駆動で低消費電力と高精度視線演算を両立"},{label:"撮影メリット",line1:"撮りたい被写体を見るだけでAF枠が瞬時にロック",line2:"裸眼だけでなく眼鏡・コンタクト越しの追尾精度も向上"},{label:"設計スペック",line1:"波長 940nm（完全不可視）× 8基 / 金反射カップ",line2:"環状ポリイミドFPC / IEC安全規格 Class 1"}]},mirai_fh25_dichroic_mirror:{badge:"FH25-04",fhTag:d,zone:"optic",title:"45°ダイクロイック視線追跡ホットミラー（ビームスプリッタ）",analogy:"映像の可視光は真っすぐ素通しし、目から跳ね返った赤外線だけを45°横の視線カメラへ曲げる魔法のマジックミラー",metric:"可視透過 / 940nm反射",scaleLabel:"45° DICHROIC HOT MIRROR · IR BEAM SPLITTER",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
      <!-- 45-degree tilted hot mirror separating Visible straight (+Z) and 940nm IR (-X) -->
      <line x1="176" y1="286" x2="316" y2="146" stroke="url(#${e}_violet)" stroke-width="10" stroke-linecap="round"/>
      <line x1="176" y1="286" x2="316" y2="146" stroke="#f472b6" stroke-width="3"/>
      <!-- Visible EVF image passing straight right -> left -->
      <line x1="88" y1="216" x2="394" y2="216" stroke="#059669" stroke-width="3" marker-end="url(#${e}_arr_g)"/>
      <text x="132" y="204" font-size="8.6" font-weight="900" fill="#047857">EVF映像（可視光98%透過）</text>
      <!-- 940nm IR returning from eye and bouncing 90 deg UP to NIR camera -->
      <polyline points="384,230 246,230 246,102" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#${e}_arr_r)"/>
      <text x="314" y="114" font-size="8.6" font-weight="900" fill="#be123c">940nm視線IRを90°反射 → 側方NIRカメラへ</text>
      ${t(430,144,254,152,"光路共用による薄型化","多層誘電体ダイクロイック",`・400〜700nm 可視光：透過 >98%
・940nm 近赤外線：反射 >96%
接眼レンズの視界を一切邪魔せず
同軸視線トラッキングを実現`,"#db2777")}
    `,cards:[{label:"物理メカニズム",line1:"多層誘電体干渉膜が可視光を透過し940nm IRのみ90°反射",line2:"光軸同軸で視線検出できるため視差エラーが極小"},{label:"撮影メリット",line1:"画面の端を見た時でも正確な視線入力AFが機能",line2:"ファインダー映像の明るさや色味に一切影響しない"},{label:"設計スペック",line1:"傾斜角 45.0°±0.05° / チタン精密保持枠",line2:"可視透過 ≥98% / 940nm反射 ≥96%"}]},mirai_fh25_gaze_nir_sensor:{badge:"FH25-05",fhTag:d,zone:"active",title:"240Hzグローバルシャッター視線追尾NIRカメラモジュール",analogy:"45°ミラーから届いた瞳の動きを1秒に240回もの超高速で読み取り、視線先を即座に計算する極小カメラ",metric:"240Hz グローバルシャッター",scaleLabel:"940nm NIR GAZE CAMERA · ORTHOGONAL BAY",accent:"#be123c",accentSoft:"#fff1f2",art:e=>`
      <rect x="88" y="148" width="96" height="128" rx="8" fill="url(#${e}_green)" stroke="#065f46" stroke-width="1.8"/>
      <rect x="116" y="176" width="40" height="72" rx="4" fill="url(#${e}_si)" stroke="#38bdf8"/>
      <text x="136" y="216" text-anchor="middle" font-size="8.2" font-weight="900" fill="#bae6fd">NIR
DIE</text>
      <!-- Mini lens barrel pointing right -->
      <rect x="184" y="172" width="88" height="80" rx="6" fill="url(#${e}_metal)" stroke="#334155"/>
      <rect x="262" y="182" width="12" height="60" rx="3" fill="#be123c"/>
      <path d="M 278 184 Q 298 212 278 240 Z" fill="url(#${e}_glass)" stroke="#0284c7"/>
      <!-- Incoming reflected IR bundle -->
      <line x1="382" y1="194" x2="294" y2="202" stroke="#e11d48" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      <line x1="382" y1="230" x2="294" y2="222" stroke="#e11d48" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      <text x="338" y="178" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">45°ミラー反射光</text>
      ${t(412,120,272,86,"歪みゼロ高速撮像","240Hz グローバルシャッター",`高速眼球運動(サッカード)をブレなく捉え
視線移動から4ms以内にAF追従`,"#be123c")}
      ${t(412,220,272,86,"太陽光ノイズ遮断","940nm 狭帯域フィルタ","強い外光下でも瞳孔エッジを確実に抽出","#334155")}
    `,cards:[{label:"物理メカニズム",line1:"側方直交ポート配置の240Hz NIRグローバルシャッター",line2:"940nm狭帯域バンドパスフィルタで可視迷光を完全遮断"},{label:"撮影メリット",line1:"スポーツ選手の急な動きを目で追うだけでピントが合う",line2:"EVFの240Hzリフレッシュと完全同期した無遅延操作"},{label:"設計スペック",line1:"フレームレート 240Hz / 波長 940±15nm",line2:"小型NIR光学筒＋EMIシールド背面カバー"}]},mirai_fh25_ed_eyepiece_lens:{badge:"FH25-06",fhTag:d,zone:"optic",title:"第1接眼群：大口径ED低分散メニスカスレンズ",analogy:"3,000万ドットの極小画面を目の前で大きく鮮明に広げ、端っこの文字まで色滲みさせない高級接眼ガラス",metric:"Ø26.4 mm ED接眼",scaleLabel:"ED LOW-DISPERSION EYEPIECE · 25mm ER",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <path d="M 196 116 Q 252 212 196 308 L 234 298 Q 262 212 234 126 Z" fill="url(#${e}_green)" fill-opacity="0.38" stroke="#059669" stroke-width="2.2"/>
      <line x1="94" y1="154" x2="366" y2="178" stroke="#2563eb" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <line x1="94" y1="212" x2="366" y2="212" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_g)"/>
      <line x1="94" y1="270" x2="366" y2="246" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      <text x="142" y="138" font-size="8.6" font-weight="800" fill="#047857">パンケーキ折返し光束</text>
      <text x="326" y="162" font-size="8.6" font-weight="800" fill="#1e3a8a">瞳へ平行射出</text>
      ${t(412,120,272,86,"倍率色収差ゼロ志向","特殊低分散 ED硝材",`画面四隅のシャッター速度・ヒストグラム文字まで
色ズレなしでシャープに描写`,"#059669")}
      ${t(412,220,272,86,"広アイボックス","Ø26.4mm 大口径設計","少し目がズレても画面がケラれない快適視界","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"ED低分散メニスカスで接眼系の周辺色収差を低減",line2:"Ø26.4mm大口径で広いアイボックスと25mmアイレリーフ"},{label:"撮影メリット",line1:"3,000万ドットの隅々まで文字やピント山がクッキリ",line2:"長時間の撮影でも目が疲れにくい歪曲ゼロ設計"},{label:"設計スペック",line1:"外径 Ø26.4mm / 非球面ED硝子 / 0.90×倍率系",line2:"黒色アルマイト鏡枠＋エメラルドED識別帯"}]},mirai_fh25_pancake_pbs_film:{badge:"FH25-07",fhTag:d,zone:"optic",title:"パンケーキ光学：反射偏光板（PBS）＆1/4波長板（QWP）",analogy:"光の向き（偏光）を巧みに切り替えて狭い鏡筒の中で光を3回折り返し、長い望遠鏡を薄く畳む魔法のシート",metric:"光路3回折返し薄型化",scaleLabel:"REFLECTIVE PBS + QWP · 3-FOLD PANCAKE",accent:"#6366f1",accentSoft:"#eef2ff",art:e=>`
      <!-- 3-fold pancake optical path diagram -->
      <rect x="92" y="138" width="16" height="148" rx="3" fill="url(#${e}_green)"/>
      <text x="100" y="304" text-anchor="middle" font-size="8" font-weight="800" fill="#047857">OLED</text>
      <path d="M 196 126 Q 176 212 196 298" fill="none" stroke="#8b5cf6" stroke-width="5"/>
      <text x="192" y="314" text-anchor="middle" font-size="8" font-weight="800" fill="#6d28d9">曲面ハーフミラー</text>
      <rect x="308" y="126" width="14" height="172" rx="3" fill="url(#${e}_violet)"/>
      <text x="315" y="314" text-anchor="middle" font-size="8" font-weight="800" fill="#4338ca">PBS + QWP</text>
      <!-- 3-fold ray path -->
      <polyline points="110,186 306,186 188,214 390,214" fill="none" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${e}_arr_b)"/>
      <text x="248" y="176" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">① 透過→PBSで反射</text>
      <text x="248" y="205" text-anchor="middle" font-size="8.2" font-weight="800" fill="#7c3aed">② QWP往復で偏光90°回転</text>
      <text x="364" y="204" text-anchor="middle" font-size="8.2" font-weight="900" fill="#059669">③ 透過し瞳へ</text>
      ${t(426,114,258,92,"なぜ30,000ニットが必要？","パンケーキ透過率 ~15%",`3回折返しで光学損失が約85%生じるが
30,000ニットの超高輝度パネルにより
実効 4,000+ nit の圧倒的HDRを達成！`,"#6366f1")}
      ${t(426,220,258,86,"軍艦部の極薄コンパクト化","光路長 -45% 短縮","高倍率0.90×を維持しつつ出っ張りを激減","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"PBS反射偏光＋QWP1/4波長板で光路を3回折返し",line2:"XRパンケーキ光学をカメラEVFへ最適化転用"},{label:"撮影メリット",line1:"30,000ニットの高輝度がパンケーキ損失を補い実効4,000+nit",line2:"カメラ背面へのEVF突き出しを劇的に薄型化"},{label:"設計スペック",line1:"広帯域ワイヤーグリッドPBS＋無色差QWP積層膜",line2:"真鍮45°遅相軸位置決めキー環"}]},mirai_fh25_pancake_halfmirror:{badge:"FH25-08",fhTag:d,zone:"optic",title:"パンケーキ光学：曲面ハーフミラー凹面レンズ",analogy:"半分通して半分反射するカーブ鏡が、小さなパネルの映像を一気に巨大な映画館サイズへ拡大する核心レンズ",metric:"50/50 凹面折返し鏡",scaleLabel:"CONCAVE HALF-MIRROR · 0.90× MAGNIFICATION",accent:"#8b5cf6",accentSoft:"#f5f3ff",art:e=>`
      <path d="M 190 120 Q 158 212 190 304 L 222 296 Q 194 212 222 128 Z" fill="url(#${e}_violet)" fill-opacity="0.34" stroke="#7c3aed" stroke-width="2.4"/>
      <!-- Expanding folded reflection -->
      <polyline points="92,188 180,188 334,154" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#${e}_arr_b)"/>
      <polyline points="92,236 180,236 334,270" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_r)"/>
      <text x="272" y="216" text-anchor="middle" font-size="9.4" font-weight="900" fill="#5b21b6">凹面反射パワーで
色収差ゼロの拡大結像！</text>
      ${t(416,120,268,86,"反射鏡ならではの強み","原理的に色収差 0",`屈折レンズと違い反射は波長で角度が変わらず
高倍率でも周辺解像が極めて高い`,"#7c3aed")}
      ${t(416,220,268,86,"軽量カーボン保持枠","移動視度調整が軽快","曲面ハーフミラー＋軽量低複屈折基材","#334155")}
    `,cards:[{label:"物理メカニズム",line1:"凹面ハーフミラー反射は色収差を生まない理想拡大系",line2:"低複屈折光学基材で偏光崩れによるゴーストを防止"},{label:"撮影メリット",line1:"画面中央から最周辺までピントの山が一発で掴める",line2:"小型ボディに大迫力0.90×クラスのファインダーを搭載"},{label:"設計スペック",line1:"Ø25.2mm 非球面凹面ハーフミラー（R:T = 50:50）",line2:"カーボン複合軽量鏡枠・ゴースト抑制コート"}]},mirai_fh25_diopter_helicoid:{badge:"FH25-09",fhTag:d,zone:"link",title:"−4〜+3D 視度調整ヘリコイド＆2軸SUSガイドレール",analogy:"近視でも遠視でも裸眼でクッキリ見えるように、2本の精密レール上で接眼レンズを滑らかに動かすダイヤル機構",metric:"−4.0 〜 +3.0 D 対応",scaleLabel:"TWIN SUS RAILS + BRASS SLEEVE + KNURLED DIAL",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
      <line x1="92" y1="138" x2="342" y2="138" stroke="#64748b" stroke-width="5"/>
      <line x1="92" y1="286" x2="342" y2="286" stroke="#64748b" stroke-width="5"/>
      <rect x="192" y="128" width="46" height="20" rx="4" fill="url(#${e}_gold)"/>
      <rect x="192" y="276" width="46" height="20" rx="4" fill="url(#${e}_gold)"/>
      <rect x="206" y="148" width="18" height="128" rx="4" fill="url(#${e}_metal)"/>
      <!-- External knurled diopter wheel -->
      <circle cx="348" cy="212" r="36" fill="url(#${e}_si)" stroke="#10b981" stroke-width="3" stroke-dasharray="6 3"/>
      <circle cx="348" cy="212" r="14" fill="#10b981"/>
      <text x="348" y="264" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">ローレット視度ダイヤル</text>
      <line x1="122" y1="212" x2="294" y2="212" stroke="#d97706" stroke-width="2.4" marker-start="url(#${e}_arr)" marker-end="url(#${e}_arr)"/>
      <text x="208" y="198" text-anchor="middle" font-size="9.4" font-weight="900" fill="#b45309">光軸ブレゼロ直進ストローク</text>
      ${t(420,120,264,86,"3,000万ドット対応精度","倒れ角 ≤ 0.02°",`2軸SUS研磨レール＋真鍮摺動スリーブが
視度調整時の片ボケを完全に防止`,"#d97706")}
      ${t(420,220,264,86,"ワイド調整レンジ","−4.0 〜 +3.0 m⁻¹","プルロック式誤操作防止ダイヤル構造","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"2本SUS研磨ガイド軸＋真鍮スリーブで直進精度確保",line2:"リードスクリュー連動の32山ローレット視度ダイヤル"},{label:"撮影メリット",line1:"裸眼でも細かいピントの山をストレスなく視認可能",line2:"バッグ出し入れ時の視度ズレを防ぐクリックロック機構"},{label:"設計スペック",line1:"視度範囲 −4.0〜+3.0D / SUS304ガイド軸×2",line2:"外径 Ø11.2mm CNCローレットダイヤル"}]},mirai_fh25_mla_extraction_dome:{badge:"FH25-10",fhTag:d,zone:"optic",title:"384個ギャップレスMLA光抽出マイクロレンズ配列",analogy:"パネル内部で横へ逃げてしまう光を全部正面へ向け直し、消費電力そのままに明るさを+40%底上げする極小ドーム群",metric:"光抽出効率 +40%",scaleLabel:"384 GAPLESS MLA EXTRACTION DOMES",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <!-- Row of gapless MLA domes extracting trapped TIR light forward -->
      <rect x="86" y="226" width="320" height="44" rx="4" fill="url(#${e}_si)"/>
      <text x="246" y="252" text-anchor="middle" font-size="9.2" font-weight="900" fill="#34d399">True-RGB タンデム発光層（3.0–4.0 μmピッチ）</text>
      <g fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.6">
        <path d="M 96 226 A 30 24 0 0 1 156 226 Z"/><path d="M 156 226 A 30 24 0 0 1 216 226 Z"/>
        <path d="M 216 226 A 30 24 0 0 1 276 226 Z"/><path d="M 276 226 A 30 24 0 0 1 336 226 Z"/>
        <path d="M 336 226 A 30 24 0 0 1 396 226 Z"/>
      </g>
      <!-- Rays redirected vertically forward -->
      <polyline points="126,226 112,208 122,116" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#${e}_arr_b)"/>
      <polyline points="246,226 246,116" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#${e}_arr_g)"/>
      <polyline points="366,226 380,208 370,116" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_r)"/>
      <text x="246" y="102" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0369a1">全反射ロスを正面アイボックスへ高効率抽出！</text>
      ${t(430,114,254,86,"低発熱・長寿命への貢献","同輝度で電流 -30%",`発光電流を減らせるため30,000ニット時の
焼き付きと眉間部発熱を同時に低減`,"#0284c7")}
      ${t(430,214,254,86,"網目感(SDE)完全ゼロ","3,000万ドット＋MLA","サブピクセル境界を光学的に滑らか化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"パネル内部の全反射(TIR)光をドーム曲面で正面へ抽出",line2:"パンケーキ光学の受光角へ配光を最適化し効率+40%"},{label:"撮影メリット",line1:"同じ電力・低発熱のまま圧倒的なピーク輝度を実現",line2:"ピクセルの格子感（網目）が肉眼で完全消滅"},{label:"設計スペック",line1:"高屈折率ギャップレスMLA配列（384個代表表現）",line2:"0.64型 3.0–4.0μmピッチ直上アライメント"}]},mirai_fh25_true_rgb_tandem:{badge:"FH25-11",fhTag:d,zone:"active",title:"核心：30,000ニット True-RGB 2–3層タンデム発光ダイ",analogy:"光を7割捨てる色セロハンを廃止し、赤・緑・青の極小ライト自体を2〜3段重ねて光らせる太陽並みの極小スクリーン",metric:"15,000–30,000 nit",scaleLabel:"FILTERLESS TRUE-RGB 3-TANDEM · 30M DOTS",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <!-- 3-Stack Tandem Direct RGB Emitter vs 2026 WOLED+CF -->
      <rect x="82" y="106" width="144" height="174" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
      <text x="154" y="128" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">2026 WOLED + CF</text>
      <rect x="100" y="142" width="108" height="22" rx="3" fill="#fca5a5"/><text x="154" y="157" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">CFで70%光廃棄</text>
      <rect x="100" y="182" width="108" height="36" rx="4" fill="#cbd5e1"/><text x="154" y="204" text-anchor="middle" font-size="8.4" font-weight="800" fill="#334155">単層白色発光</text>
      <text x="154" y="256" text-anchor="middle" font-size="10" font-weight="900" fill="#64748b">1,000〜3,000 nit</text>
      <!-- 2028 True-RGB 3-Layer Tandem -->
      <rect x="242" y="106" width="174" height="174" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="329" y="128" text-anchor="middle" font-size="9.2" font-weight="900" fill="#065f46">2028 True-RGB タンデム</text>
      <!-- 3 stacked RGB layers with CGL -->
      <g>
        <rect x="258" y="140" width="44" height="18" fill="url(#${e}_red)"/><rect x="307" y="140" width="44" height="18" fill="url(#${e}_green)"/><rect x="356" y="140" width="44" height="18" fill="url(#${e}_blue)"/>
        <rect x="258" y="166" width="44" height="18" fill="url(#${e}_red)"/><rect x="307" y="166" width="44" height="18" fill="url(#${e}_green)"/><rect x="356" y="166" width="44" height="18" fill="url(#${e}_blue)"/>
        <rect x="258" y="192" width="44" height="18" fill="url(#${e}_red)"/><rect x="307" y="192" width="44" height="18" fill="url(#${e}_green)"/><rect x="356" y="192" width="44" height="18" fill="url(#${e}_blue)"/>
      </g>
      <text x="329" y="232" text-anchor="middle" font-size="8.2" font-weight="800" fill="#047857">CF撤廃＋電荷発生層(CGL)直列3層</text>
      <text x="329" y="258" text-anchor="middle" font-size="10.4" font-weight="900" fill="#065f46">15,000〜30,000 nit</text>
      ${t(436,110,248,86,"色域＆輝度の同時革命","BT.2020 > 95% 級",`カラーフィルター損失ゼロで
鮮烈なHDRハイライトと深い黒を再現`,"#059669")}
      ${t(436,210,248,86,"焼き付き寿命 4×超","低電流タンデム＋MicroLED道筋","将来は完全無機モノリシックMicroLEDへ発展","#2563eb")}
    `,cards:[{label:"物理メカニズム",line1:"CF撤廃の直接RGB発光をCGL電荷発生層で2〜3層直列積層",line2:"Sigmaintell/The Elec 2028ロードマップ準拠の3万ニット級"},{label:"撮影メリット",line1:"F1.0–1.2の極薄ピントもピーキング不要で肉眼感覚視認",line2:"太陽光の反射や逆光ハイライトがOVF並みにリアル"},{label:"設計スペック",line1:"約1,000万画素（約3,000万ドット）/ 3.0–4.0μmピッチ",line2:"ピーク15,000–30,000 nit / 実効4,000+ nit HDR"}]},mirai_fh25_cmos_backplane:{badge:"FH25-12",fhTag:d,zone:"active",title:"12インチ互換 3,000万ドット・240Hz BFI Si-CMOSバックプレーン",analogy:"3,000万個の極小ライトを1秒間に240回も一瞬で点滅・黒挿入し、素早く振っても残像ゼロにする半導体駆動土台",metric:"240Hz ＋ 低デューティBFI",scaleLabel:"12-INCH Si-CMOS BACKPLANE · ON-CHIP MURA",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
      <!-- BFI impulse waveform vs sample-and-hold blur -->
      <rect x="82" y="106" width="332" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="248" y="128" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">残像ゼロの秘密：240Hz 低デューティBFI（黒挿入）駆動</text>
      <text x="96" y="156" font-size="8.4" font-weight="800" fill="#64748b">2026 60–120Hz ホールド駆動（流し撮りで網膜残像）</text>
      <rect x="96" y="164" width="300" height="20" rx="3" fill="#94a3b8"/>
      <text x="96" y="212" font-size="8.4" font-weight="800" fill="#2563eb">2028 FH25：240Hz・20%デューティ BFI駆動（30,000nit活用！）</text>
      <g fill="url(#${e}_blue)">
        <rect x="96" y="220" width="22" height="32" rx="2"/><rect x="172" y="220" width="22" height="32" rx="2"/>
        <rect x="248" y="220" width="22" height="32" rx="2"/><rect x="324" y="220" width="22" height="32" rx="2"/>
      </g>
      <text x="248" y="272" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">超高ピーク輝度があるから80%黒挿入しても明るく、OVF並みの無残像パン！</text>
      ${t(434,114,250,82,"12インチウェーハ量産","XR投資の民主化波及","300mmファブで3〜4μm画素ドライバを低コスト量産","#2563eb")}
      ${t(434,210,250,82,"オンチップMura補正","ASI画素個体キャリブ","3,000万ドットの輝度・色度バラつきをリアルタイム補償","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"単結晶Si-CMOSバックプレーンが3,000万ドットを240Hz駆動",line2:"高ピーク輝度を活かした低デューティBFIでホールド残像を解消"},{label:"撮影メリット",line1:"野鳥・モータースポーツの高速流し撮りが一眼レフOVF並みに自然",line2:"Mura補正回路で暗部グラデーションのザラつきゼロ"},{label:"設計スペック",line1:"12インチCMOS互換 / 144–240Hz + BFI",line2:"オンチップ画素輝度・温度劣化リアルタイム補償"}]},mirai_fh25_ceramic_alignment:{badge:"FH25-13",fhTag:d,zone:"pkg",title:"セラミック位置決めキャリア＆3点真鍮チルト調整板",analogy:"3,000万ドットの極小画面が熱で1ミクロンも歪まないように支える、焼き物（セラミック）の精密台座",metric:"平面度 ≤ 2 μm",scaleLabel:"ALUMINA CARRIER · 3-POINT BRASS TILT SHIMS",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="94" y="122" width="296" height="168" rx="14" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
      <rect x="134" y="150" width="216" height="112" rx="6" fill="url(#${e}_gold)" opacity="0.28" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="242" y="210" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">高剛性アルミナセラミック台座</text>
      <!-- 3-point brass tilt shims -->
      <circle cx="122" cy="148" r="11" fill="url(#${e}_gold)" stroke="#92400e"/>
      <circle cx="362" cy="148" r="11" fill="url(#${e}_gold)" stroke="#92400e"/>
      <circle cx="242" cy="270" r="11" fill="url(#${e}_gold)" stroke="#92400e"/>
      ${t(418,122,266,80,"3点キネマティック調整","チルト誤差 ≤ 0.01°","工場レーザー干渉計でパンケーキ像面と完全平行出し","#ca8a04")}
      ${t(418,214,266,80,"熱膨張マッチング","CTE ≈ 6.5 ppm/K","30,000ニット駆動時の熱反りによる周辺ボケを根絶","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"低熱膨張アルミナセラミックがCMOSダイを無歪み支持",line2:"120°配置の3点エッチング真鍮シムで光軸平行度を微調整"},{label:"撮影メリット",line1:"3,000万ドットの四隅まで均等なピントと視認性",line2:"高輝度連続使用で温まっても画面の端がボケない"},{label:"設計スペック",line1:"26.4×21.2mm Al₂O₃セラミック＋金配線棚",line2:"3点レーザーエッチング真鍮チルトシム"}]},mirai_fh25_tcon_driver_pcb:{badge:"FH25-14",fhTag:d,zone:"link",title:"240Hz超低遅延T-CON・BFI制御基板＆EMIシールド缶",analogy:"カメラの頭脳から届く映像データを1ミリ秒未満で画面に映し出す、電波漏れ対策バッチリの超高速司令塔",metric:"表示遅延 < 2.5 ms",scaleLabel:"240Hz T-CON + BFI ASIC · EMI SHIELD CAN",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
      <rect x="86" y="116" width="318" height="174" rx="12" fill="url(#${e}_green)" stroke="#065f46" stroke-width="2"/>
      <rect x="108" y="138" width="154" height="114" rx="8" fill="url(#${e}_metal)" stroke="#334155" stroke-width="1.8"/>
      <text x="185" y="190" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">EMI金属シールド缶</text>
      <text x="185" y="208" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">4レーン MIPI-DSI ＋ BFI</text>
      <rect x="284" y="148" width="94" height="72" rx="6" fill="url(#${e}_si)" stroke="#38bdf8"/>
      <text x="331" y="182" text-anchor="middle" font-size="8.4" font-weight="900" fill="#bae6fd">Mura補正
高速SRAM</text>
      <text x="245" y="274" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ecfdf5">上下20個 SMD MLCC 高周波デカップリングバンク</text>
      ${t(430,120,254,82,"ゼロ遅延ブラックアウトフリー","ガラス〜ガラス < 2.5 ms","240Hz直結パイプラインで連写中の被写体飛びなし","#059669")}
      ${t(430,216,254,82,"電磁ノイズ完全封じ込め","洋白EMIシールド缶","近接するWi-Fi/GNSS・音声回路への干渉を遮断","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"4レーン高速MIPI-DSI受信T-CONが240Hz BFIを厳密同期",line2:"洋白EMIシールド缶＋20個MLCCで高速クロック放射を抑制"},{label:"撮影メリット",line1:"シャッターチャンスを逃さない肉眼レベルの極低遅延",line2:"Mura補正用SRAMでパネル経年変化も自動リフレッシュ"},{label:"設計スペック",line1:"30.4×24.4mm 多層HDI / EMI缶 / Mura SRAM",line2:"10bit HDR + 240Hz BFI タイミング制御"}]},mirai_fh25_mipi_fpc_tail:{badge:"FH25-15",fhTag:d,zone:"link",title:"240Hz高速シールドMIPI-DSI S字FPCケーブル",analogy:"毎秒数十ギガビットもの超高精細映像データを、ノイズに邪魔されずメイン基板から届ける高速道路リボン",metric:"40+ Gbps 差動伝送",scaleLabel:"24-PIN ZIF · 100Ω DIFF MIPI-DSI FPC",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
      <path d="M 196 106 L 196 160 C 196 204 282 204 282 248 L 282 288" fill="none" stroke="url(#${e}_cu)" stroke-width="32" stroke-linecap="round"/>
      <path d="M 186 116 L 186 160 C 186 204 272 204 272 248 L 272 278" fill="none" stroke="#334155" stroke-width="6" stroke-dasharray="6 3"/>
      <rect x="242" y="276" width="80" height="28" rx="4" fill="#f8fafc" stroke="#ca8a04" stroke-width="2"/>
      <text x="282" y="294" text-anchor="middle" font-size="8.4" font-weight="900" fill="#854d0e">24極 金ZIF</text>
      ${t(368,118,314,84,"超広帯域ディスプレイ伝送","10MP × 240Hz × 10bit",`DSC軽量圧縮＋100Ω差動インピーダンス整合
シールド銀メッシュで信号アイ開口を維持`,"#d97706")}
      ${t(368,216,314,84,"メイン基板直結","S字応力リリーフ構造","軍艦部EVFから2nm BIONZ SoCへ最短ルーティング","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"100Ω差動インピーダンス整合の4レーンMIPI-DSI配線",line2:"背面導電銀メッシュが高速差動信号のクロストークを遮断"},{label:"撮影メリット",line1:"3,000万ドット・240Hz・HDRの色階調を一切劣化させず伝送",line2:"コンパクトなS字配線で軍艦部の薄型化に貢献"},{label:"設計スペック",line1:"24極金ZIFコネクタ / LCP低誘電FPC基材",line2:"DSC 3:1 視覚無損失 240Hz 伝送対応"}]},mirai_fh25_copper_heatsink:{badge:"FH25-16",fhTag:d,zone:"cool",title:"30,000ニット高輝度放熱・純銅ヒートスプレッダ＆14枚フィン",analogy:"太陽のように明るく光る極小スクリーンの熱を素早く逃がし、画面の焼き付きと眉間の熱さを防ぐ純銅の放熱剣山",metric:"14枚純銅フィン放熱",scaleLabel:"C1100 COPPER SPREADER + 14 SKIVED FINS",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
      <!-- Copper spreader + 14 rear fins cross-section -->
      <rect x="92" y="136" width="18" height="148" rx="4" fill="#f472b6"/>
      <text x="82" y="210" text-anchor="middle" font-size="8" font-weight="800" fill="#be123c" transform="rotate(-90 82 210)">ピンクTIM</text>
      <rect x="112" y="126" width="26" height="168" rx="4" fill="url(#${e}_cu)"/>
      <!-- 14 copper fins extending right -->
      <g fill="url(#${e}_cu)">
        <rect x="138" y="132" width="136" height="6"/><rect x="138" y="146" width="136" height="6"/>
        <rect x="138" y="160" width="136" height="6"/><rect x="138" y="174" width="136" height="6"/>
        <rect x="138" y="188" width="136" height="6"/><rect x="138" y="202" width="136" height="6"/>
        <rect x="138" y="216" width="136" height="6"/><rect x="138" y="230" width="136" height="6"/>
        <rect x="138" y="244" width="136" height="6"/><rect x="138" y="258" width="136" height="6"/>
        <rect x="138" y="272" width="136" height="6"/><rect x="138" y="284" width="136" height="6"/>
      </g>
      <line x1="294" y1="168" x2="366" y2="168" stroke="#dc2626" stroke-width="2.4" marker-end="url(#${e}_arr_r)"/>
      <line x1="294" y1="210" x2="366" y2="210" stroke="#dc2626" stroke-width="2.4" marker-end="url(#${e}_arr_r)"/>
      <line x1="294" y1="252" x2="366" y2="252" stroke="#dc2626" stroke-width="2.4" marker-end="url(#${e}_arr_r)"/>
      <text x="334" y="148" text-anchor="middle" font-size="8.6" font-weight="900" fill="#dc2626">ボディ骨格へ放散</text>
      ${t(404,120,280,84,"FH25最大の難所対策","眉間部の発熱抑制",`30,000ニット駆動時のOLED発熱を
背面純銅14フィン→マグネシウム骨格へ逃がす`,"#ea580c")}
      ${t(404,218,280,84,"有機EL焼き付き抑止","パネル温度 ≤ 42℃維持","低温維持で青色発光層の劣化速度を大幅遅延","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ピンクTIM→C1100純銅スプレッダ→14枚フィンで背面抜熱",line2:"パネル温度上昇を抑えOLED劣化と接眼部熱感を防ぐ"},{label:"撮影メリット",line1:"真夏の屋外でもHDR高輝度表示を長時間キープ",line2:"撮影情報UI（白文字枠）の焼き付きリスクを激減"},{label:"設計スペック",line1:"C1100純銅（398 W/m·K）一体スカイブ14枚フィン",line2:"面積 32.0×25.4mm / 高追従TIMシート直結"}]},mirai_fh25_mg_optical_housing:{badge:"FH25-17",fhTag:d,zone:"pkg",title:"防塵防滴CNCマグネシウム光学主鏡筒（側面カット透視窓付）",analogy:"45°ミラー・パンケーキ光学・視線カメラを狂いなく包み込み、ホコリを寄せ付けない超精密な金属の箱",metric:"48×38×46 mm 高剛性",scaleLabel:"CNC Mg OPTICAL TUNNEL · GAZE PORT",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="86" y="116" width="320" height="176" rx="14" fill="url(#${e}_si)" stroke="#334155" stroke-width="2"/>
      <rect x="108" y="138" width="276" height="132" rx="8" fill="#ffffff" stroke="#94a3b8"/>
      <!-- Internal optical architecture schematic inside housing -->
      <rect x="122" y="160" width="14" height="88" fill="#059669"/>
      <path d="M 168 154 Q 152 204 168 254" fill="none" stroke="#8b5cf6" stroke-width="4"/>
      <rect x="206" y="154" width="10" height="100" fill="#6366f1"/>
      <path d="M 248 152 Q 268 204 248 256" fill="none" stroke="#10b981" stroke-width="4"/>
      <line x1="292" y1="248" x2="352" y2="160" stroke="#db2777" stroke-width="5"/>
      <text x="246" y="132" text-anchor="middle" font-size="8.4" font-weight="900" fill="#f8fafc">側面透視ウィンドウ：全光路を0%組立から一望</text>
      ${t(430,120,254,84,"同軸・直交マルチ統合","左壁NIR視線ポート一体加工","主光軸と直交視線カメラの位置精度を±10μmで一体保持","#475569")}
      ${t(430,218,254,84,"放熱＆防塵防滴","マグネシウムCNC筐体","内部迷光吸収コート＋防塵気密シール溝","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"左壁NIRポート一体加工のCNCマグネシウム主鏡筒",line2:"3Dモデルでは右側面カットで45°ミラー＆パンケーキを透視"},{label:"撮影メリット",line1:"EVF内部へホコリが入り込まない完全密閉光学トンネル",line2:"落下衝撃でも視度レールや45°ミラーがズレない高剛性"},{label:"設計スペック",line1:"主筐体 36×30×30mm / AZ91Dマグネシウム合金",line2:"チタン縁取り窓枠＋上面MIRAI識別バー"}]},mirai_fh25_mount_bolts_bracket:{badge:"FH25-18",fhTag:d,zone:"pkg",title:"カメラ軍艦部3点基準ブラケット＆M1.4精密トルクスボルト×6",analogy:"EVFユニット全体をカメラの頭頂部（軍艦部）へガタなく固定する3点支持の精密土台",metric:"3点キネマティック固定",scaleLabel:"3-POINT DATUM BRACKET · 6× M1.4 TORX",accent:"#64748b",accentSoft:"#f8fafc",art:e=>`
      <rect x="92" y="122" width="308" height="168" rx="16" fill="url(#${e}_metal)" stroke="#475569" stroke-width="2"/>
      <rect x="142" y="156" width="208" height="100" rx="10" fill="#ffffff" stroke="#64748b"/>
      <text x="246" y="210" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">MIPI-DSI 配線貫通開口</text>
      <!-- 6 bolts + 3 datum bosses -->
      <g fill="#334155" stroke="#e2e8f0" stroke-width="1.5">
        <circle cx="122" cy="148" r="7"/><circle cx="370" cy="148" r="7"/>
        <circle cx="122" cy="206" r="7"/><circle cx="370" cy="206" r="7"/>
        <circle cx="122" cy="264" r="7"/><circle cx="370" cy="264" r="7"/>
      </g>
      ${t(426,122,258,82,"光軸水平基準の厳守","3点チタン基準パッド","センサー面とEVF視軸の水平・傾きを±0.05°以内で固定","#475569")}
      ${t(426,216,258,82,"高信頼メカニカル締結","M1.4 SUSトルクス ×6本","プロ現場の連続振動でも緩まない座金一体締結","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"3点チタン基準台座がカメラ軍艦部シャーシへ水平固定",line2:"中央開口が240Hz MIPI-DSI FPCを最短距離で通過させる"},{label:"撮影メリット",line1:"EVFを覗いた際のわずかな傾き違和感を完全に排除",line2:"ユニット単位での迅速なサービス交換性にも配慮"},{label:"設計スペック",line1:"42×32mm マグネシウム枠＋チタン3点基準パッド",line2:"M1.4精密トルクスボルト ×6本締結"}]}};function ie(e){const i=te[e];return i?L(i):null}const x="FH20 2nm頭脳 · 85/100点",le={mirai_fh20_cutaway_ihs_lid:{badge:"FH20-01",fhTag:x,zone:"cool",title:"ニッケル銅カットアウトIHSヒートスプレッダ蓋＆レーザー銘板",analogy:"発熱箇所の異なる4つの未来チップの高さを均一にならし、熱を一気に空冷側へ橋渡しする精密金属カバー",metric:"5〜8 W 持続熱均一化",scaleLabel:"NICKEL-PLATED COPPER CUTAWAY IHS · 40.2×40.2mm",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="84" y="106" width="248" height="190" rx="18" fill="url(#${e}_si)" stroke="#475569" stroke-width="2"/>
      <rect x="196" y="190" width="136" height="106" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="264" y="236" text-anchor="middle" font-size="9.5" font-weight="900" fill="#34d399">右前カット透視窓</text>
      <text x="264" y="254" text-anchor="middle" font-size="8.2" font-weight="700" fill="#cbd5e1">2nm GAA・BSPDN・光I/O</text>
      <rect x="104" y="124" width="166" height="26" rx="6" fill="#0f766e"/>
      <text x="187" y="141" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">BIONZ MIRAI · 2nm/A16</text>
      ${r(142,178,356,128,1,"段差研磨Cu-Ni蓋","異高4チップレットの熱抵抗を最小化","#334155","start")}
      ${r(264,212,356,190,2,"0%組立透視カット","内部チップレット＆光ファイバーを視認","#0f766e","start")}
      ${t(356,232,326,72,"熱設計枠（TDP）整合","持続 5〜8 W（最大15W機体枠内）","局所ホットスポットを40mm全面へ拡散しFH32空冷へ接続","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"無酸素銅C1100＋ニッケルめっきによる低熱抵抗蓋",line2:"チップ高さ公差±15μmをステップ加工で吸収し均一接触"},{label:"設計メリット",line1:"NPU局所ピーク熱をISP・メモリ側へ水平拡散",line2:"耐食ニッケル表面が液体金属インジウムの合金化を防止"},{label:"設計スペック",line1:"外形 40.2×40.2mm / 厚さ 0.95mm 精密CNC蓋",line2:"ピン1金基準マーク＋スティフナー全周シール"}]},mirai_fh20_liquid_metal_tim:{badge:"FH20-02",fhTag:x,zone:"cool",title:"インジウム／液体金属TIM熱界面シート＆流出防止ダム",analogy:"チップと金属カバーのミクロの隙間を金属の熱橋で埋め、熱の通り道を通常のグリスの10倍近く広くする界面層",metric:"熱伝導 70〜80 W/m·K",scaleLabel:"INDIUM / LIQUID-METAL TIM + SILICONE DAM",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <rect x="86" y="114" width="246" height="40" rx="6" fill="url(#${e}_si)" stroke="#475569" stroke-width="1.8"/>
      <text x="209" y="138" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">ニッケル銅 IHS 蓋</text>
      <rect x="106" y="158" width="206" height="22" rx="4" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="2"/>
      <text x="209" y="173" text-anchor="middle" font-size="9" font-weight="900" fill="#0369a1">インジウム／液体金属 TIM（k ≈ 75 W/m·K）</text>
      <rect x="86" y="156" width="18" height="28" rx="4" fill="#1e293b"/>
      <rect x="314" y="156" width="18" height="28" rx="4" fill="#1e293b"/>
      <rect x="106" y="184" width="96" height="36" rx="5" fill="#1e3a8a"/>
      <text x="154" y="206" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">2nm GAA NPU</text>
      <rect x="216" y="184" width="96" height="36" rx="5" fill="#0369a1"/>
      <text x="264" y="206" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">5nm ISP/Codec</text>
      ${t(356,114,326,86,"従来グリス比の熱抵抗低減","75 W/m·K vs 従来 6〜10 W/m·K","2nm高密度NPUの瞬間ピーク温度ΔTを12〜18℃低減","#0284c7")}
      ${t(356,214,326,86,"流出・短絡フェイルセーフ","全周EPDMシリコン防液ダム","振動・縦位置撮影でも周辺MLCCへの漏洩を物理遮断","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"金属結合フォノン・自由電子熱輸送で接触熱抵抗を極小化",line2:"周辺35.8mm全周シリコンダムがMLCC短絡リスクを封止"},{label:"撮影メリット",line1:"8K/12K RAW＋AI推論同時実行時のサーマルスロットリング回避",line2:"経年ポンプアウト（グリス乾き）が起きず10年級安定放熱"},{label:"設計スペック",line1:"主要5ダイ個別精密パターン / 膜厚 0.22 mm",line2:"接触熱抵抗 R_th < 0.04 K·cm²/W"}]},mirai_fh20_gaa_npu_die:{badge:"FH20-03",fhTag:x,zone:"active",title:"核心①：2nm/A16 GAAナノシート 1,000 TOPS NPU主計算ダイ",analogy:"電流の通り道を4方向から完全に包み込む極小ナノシート・トランジスタを敷き詰めた、毎秒最大1,000兆回計算の頭脳核",metric:"ピーク 500〜1,000 TOPS",scaleLabel:"2nm/A16 GAA NANOSHEET SYSTOLIC NPU · 13.6×13.6mm",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
      <rect x="86" y="108" width="234" height="190" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>
      ${[0,1,2,3].map(e=>[0,1,2,3].map(i=>`<rect x="${102+i*52}" y="${122+e*36}" width="44" height="28" rx="4" fill="${(e+i)%2===0?"#1d4ed8":"#0f766e"}" stroke="#7dd3fc" stroke-width="1"/>`).join("")).join("")}
      <text x="203" y="284" text-anchor="middle" font-size="9.5" font-weight="900" fill="#34d399">16基 シストリック・テンソルアレイ（INT8 / 1.58-bit）</text>
      ${t(340,108,342,88,"現実的5〜8W枠の演算性能","デンス 100〜250 / ピーク 500〜1,000 TOPS","INT8密演算＋スパース/1.58-bit積和最適化で省電力達成","#0284c7")}
      ${t(340,208,342,90,"GAAナノシート立体ゲート","3〜4段水平チャネルを360°包囲","リーク電流を劇減し低電圧0.6V動作で省電力駆動","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"2nm/A16 GAA（Gate-All-Around）がチャネル4面を制御",line2:"NPU先端ダイのみ2nmへ集中しISP等は成熟チップレットへ分離"},{label:"撮影メリット",line1:"0.5秒先読みAF・物理RAW超解像・120fps被写体認識を同時実行",line2:"現行BIONZ（10–60 TOPS）比 10〜20倍超のAI推論余裕"},{label:"設計スペック",line1:"ダイ寸法 13.6×13.6mm / 動作枠 5〜8 W",line2:"TSMC N2/A16・Intel 18A・Samsung SF2 クラス準拠"}]},mirai_fh20_bspdn_power_rails:{badge:"FH20-04",fhTag:x,zone:"link",title:"核心②：BSPDN（背面電源供給：PowerVia/SPR級）純銅パワーレール",analogy:"信号線とごちゃ混ぜだった電気の配線をチップの「裏側」へ引っ越しさせ、極太の銅ハイウェイでロスなく電気を届ける革命構造",metric:"IRドロップ −30% · +6%高速",scaleLabel:"BACKSIDE POWER DELIVERY NETWORK (BSPDN) · NANO-TSV",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <rect x="86" y="106" width="256" height="44" rx="6" fill="#1e3a8a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="214" y="132" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">表面：信号配線専用 BEOL（混雑解消）</text>
      <rect x="86" y="156" width="256" height="36" rx="6" fill="#0f766e" stroke="#34d399" stroke-width="1.8"/>
      <text x="214" y="178" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">2nm GAA トランジスタ活性層（極薄Si）</text>
      ${[114,154,194,234,274,314].map(i=>`<line x1="${i}" y1="192" x2="${i}" y2="232" stroke="#f59e0b" stroke-width="4"/>`).join("")}
      <rect x="86" y="232" width="256" height="54" rx="8" fill="url(#${e}_cu)" stroke="#b45309" stroke-width="2"/>
      <text x="214" y="256" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">裏面：BSPDN 極太純銅パワーレール</text>
      <text x="214" y="274" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fef3c7">Nano-TSV / Super Power Rail 直接給電</text>
      ${t(360,108,322,86,"実測クリアリング済み効果","電圧降下 −30% → 周波数 +6%","同クロック比で消費電力を約5〜10%削減・セル利用率+5〜10%","#d97706")}
      ${t(360,206,322,82,"2026–2028導入ノード","Intel 18A / TSMC A16 / SF2Z","電源と信号の物理分離で2nm微細化の配線の壁を突破","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"信号配線（表面）と電源レール（裏面）をウェーハ両面へ分離",line2:"Nano-TSV／背面コンタクトで直上から大電流を低抵抗供給"},{label:"撮影メリット",line1:"電圧降下30%減により高負荷AI連写時も低発熱・高クロック維持",line2:"ダイ面積のセル利用率5〜10%向上でコストと電池消費を圧縮"},{label:"設計スペック",line1:"Intel 18A PowerVia / TSMC A16 SPR クラス準拠",line2:"IRドロップ −30% / 同クロック電力 −5〜10%"}]},mirai_fh20_vwm_ternary_tile:{badge:"FH20-05",fhTag:x,zone:"link",title:"FH23連動：1.58-bit 視覚世界モデル（VWM）専用3値演算タイル",analogy:"重い掛け算をやめて「＋1・0・−1」の足し算だけで場面の意味や次の動きを理解する、超省エネの知能チップ",metric:"1.58-bit · 2B〜3Bモデル",scaleLabel:"FH23 1.58-BIT TERNARY VISUAL WORLD MODEL TILE",accent:"#7c3aed",accentSoft:"#f3e8ff",art:()=>`
      <rect x="86" y="114" width="248" height="176" rx="12" fill="#2e1065" stroke="#a78bfa" stroke-width="2"/>
      <rect x="102" y="130" width="124" height="106" rx="8" fill="#4c1d95" stroke="#c4b5fd" stroke-width="1.5"/>
      <text x="164" y="162" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">1.58-bit VWM</text>
      <text x="164" y="182" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ddd6fe">重み {-1, 0, +1}</text>
      <text x="164" y="202" text-anchor="middle" font-size="8.2" font-weight="700" fill="#6ee7b7">1〜5 Hz 非同期ディレクター</text>
      <rect x="236" y="130" width="84" height="106" rx="8" fill="#065f46" stroke="#34d399" stroke-width="1.5"/>
      <text x="278" y="172" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">軽量追尾</text>
      <text x="278" y="192" text-anchor="middle" font-size="8.2" font-weight="700" fill="#a7f3d0">60–120 fps</text>
      <text x="210" y="268" text-anchor="middle" font-size="9" font-weight="800" fill="#e9d5ff">乗算ゼロ→加算器化でエネルギー効率劇的向上</text>
      ${t(354,114,328,84,"2階層AI熱・帯域整合","1.5〜2 GB RAM · 50〜100 tok/s","VWMは1–5Hzで状況判断、高速追尾は専用コアが分担","#7c3aed")}
      ${t(354,210,328,80,"革新性スコア 88/100（FH23）","オフライン完結・クラウド不要","「鳥が飛び立つ瞬間」を物理理解し予知AF/構図支援","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"BitNet系1.58-bit量子化で浮動小数点乗算を加減算へ置換",line2:"非同期1–5Hz高次推論と60–120fps高速追尾の2階層分離"},{label:"撮影メリット",line1:"2B–3B規模の視覚世界モデルをカメラ内1.5–2GB RAMで完結",line2:"被写体の意図・行動を0.5秒先読みし決定的瞬間を捕捉"},{label:"設計スペック",line1:"ダイ寸法 9.8×7.6mm / FH23 革新性 88点連動",line2:"スループット 50〜100 tok/s（オフライン機内完結）"}]},mirai_fh20_isp_video_chiplet:{badge:"FH20-06",fhTag:x,zone:"link",title:"成熟5nm/7nm 8K/12K RAW ISP・動画コーデック＆センサーI/Oダイ",analogy:"高価な最先端工場に全部詰め込まず、歩留まりの良い成熟プロセスでRAW現像や動画圧縮を安く確実にこなす職人チップ",metric:"原価最適化 5nm/7nm分離",scaleLabel:"MATURE-NODE 5nm/7nm ISP + CODEC CHIPLET · 10.2×12.8mm",accent:"#0369a1",accentSoft:"#e0f2fe",art:()=>`
      <rect x="88" y="114" width="246" height="176" rx="12" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/>
      <rect x="104" y="130" width="214" height="62" rx="8" fill="#1e3a8a" stroke="#7dd3fc" stroke-width="1.4"/>
      <text x="211" y="158" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">16-bit RAW ISP ＋ 3層RGB/SPAD現像</text>
      <text x="211" y="176" text-anchor="middle" font-size="8.2" font-weight="700" fill="#bae6fd">SLVS-EC / MIPI C-PHY 120fps 並列受信</text>
      <rect x="104" y="204" width="214" height="66" rx="8" fill="#b45309" stroke="#fcd34d" stroke-width="1.4"/>
      <text x="211" y="232" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">8K/12K ProRes・Neural Physics RAW</text>
      <text x="211" y="252" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fef3c7">ハードウェア専用圧縮エンジン（低消費電力）</text>
      ${t(354,114,328,84,"チップレット経済学","成熟ノード分離でウェーハ歩留まり劇増","アナログI/Oは微細化しても縮小しないため5/7nmが最適解","#0369a1")}
      ${t(354,210,328,80,"機種展開の柔軟性","同一NPU＋ISP組合せで入門〜プロ機共通化","開発期間・マスク原価を圧縮し30万円台民主化を後押し","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"縮小しにくいアナログI/O・ハード動画圧縮を成熟5/7nmへ分離",line2:"UCIe 2.0ブリッジ経由で2nm NPUダイと超低遅延直結"},{label:"撮影メリット",line1:"120fpsフルサイズRAW・8K/12K動画処理を省電力で持続",line2:"歩留まり向上により次世代1,000 TOPS SoCの価格高騰を抑制"},{label:"設計スペック",line1:"ダイ寸法 10.2×12.8mm / 16-bitパイプライン",line2:"FH01 SPAD・FH02 3層RGB両センサーの共通受信対応"}]},mirai_fh20_pqc_puf_enclave:{badge:"FH20-07",fhTag:x,zone:"link",title:"FH39連動：耐量子暗号（ML-DSA）＋PUF物理複製不能エンクレーブ",analogy:"量子コンピュータでも破れない署名と、工場でも二度と同じものが作れない半導体の「指紋鍵」を閉じ込めた金庫チップ",metric:"革新性 88/100 · 無償標準",scaleLabel:"FH39 PQC (ML-DSA) + PUF HARDWARE ROOT OF TRUST",accent:"#059669",accentSoft:"#d1fae5",art:()=>`
      <rect x="92" y="114" width="234" height="176" rx="14" fill="#064e3b" stroke="#f59e0b" stroke-width="3"/>
      <rect x="112" y="134" width="194" height="136" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
      <text x="209" y="168" text-anchor="middle" font-size="11" font-weight="900" fill="#34d399">PUF 物理複製不能鍵</text>
      <text x="209" y="188" text-anchor="middle" font-size="8.6" font-weight="700" fill="#cbd5e1">ナノ単位トランジスタ個体差から生成</text>
      <line x1="132" y1="204" x2="286" y2="204" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="209" y="226" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fbbf24">NIST標準 ML-DSA（耐量子署名）</text>
      <text x="209" y="246" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a7f3d0">静止画＆動画 ms級オンダイ C2PA 2.x署名</text>
      ${t(346,114,336,84,"ディープフェイク時代の盾","0.2〜1.0 mm² 極小回路で全機種標準","センサー直結3D深度検証＋オープンC2PA 2.xを無償実装","#059669")}
      ${t(346,210,336,80,"物理タンパー耐性","金ファラデー保護メッシュ外周封止","プローブ解読を試みると即座に揮発鍵をゼロ化防御","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"製造ばらつき由来のPUF秘密鍵＋NIST ML-DSA耐量子暗号エンジン",line2:"撮像直後の生データ＋像面3D深度ハッシュへms級ハード署名"},{label:"撮影メリット",line1:"生成AI偽造やモニター再撮影詐欺をオープンC2PA 2.xで即検証",line2:"有償限定だった真正性証明を入門機から動画まで無償標準化"},{label:"設計スペック",line1:"FH39 革新性 88/100点 / 署名遅延 < 2 ms",line2:"金アンチタンパー遮蔽枠＋ゼロ化保護回路内蔵"}]},mirai_fh20_hbm_memory_stack_a:{badge:"FH20-08",fhTag:x,zone:"link",title:"広帯域 4段積層 LPDDR6 / HBM メモリキューブ（Bank A）",analogy:"メモリを4階建てのマンションのように縦積みし、数千本の極小エレベーター（TSV）でAIへ超高速にデータを渡す記憶塔",metric:"広帯域 120–256 GB/s+",scaleLabel:"4-HIGH STACKED LPDDR6 / HBM CUBE (BANK A) · TSV",accent:"#2563eb",accentSoft:"#dbeafe",art:()=>`
      ${[0,1,2,3].map(e=>`
        <rect x="92" y="${116+e*32}" width="234" height="22" rx="4" fill="${e%2===0?"#1d4ed8":"#1e40af"}" stroke="#93c5fd" stroke-width="1.4"/>
        <text x="209" y="${131+e*32}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">DRAM層 #${4-e}（極薄30μm Si ＋ TSV貫通ビア）</text>
        <rect x="108" y="${138+e*32}" width="202" height="6" rx="2" fill="#f59e0b"/>
      `).join("")}
      <rect x="86" y="246" width="246" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="209" y="268" text-anchor="middle" font-size="9.4" font-weight="900" fill="#38bdf8">ベースロジック・広帯域I/Oバッファダイ</text>
      ${t(352,116,330,82,"AIメモリ帯域ボトルネック解消","1.58-bit VWM 50〜100 tok/s 維持","2B–3Bモデルの重み読出しと120fps RAWを同時並列供給","#2563eb")}
      ${t(352,210,330,74,"超短距離 2.5D パッケージ統合","基板外配線比 消費電力 −45%","信号長を数cm→数mmへ短縮し高速連写時の電池消費を抑制","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"4枚の薄化DRAMウェーハをTSV（貫通シリコンビア）で垂直結合",line2:"1,024-bit級の超並列インターフェースをインターポーザ上に直結"},{label:"撮影メリット",line1:"0.5秒予知リングバッファ＋120fps RAW連写の詰まりを根絶",line2:"AI視覚世界モデルのトークン生成遅延を劇的に短縮"},{label:"設計スペック",line1:"Bank A 11.4×6.8mm / 4段積層＋ベースロジックダイ",line2:"帯域幅 120〜256 GB/s級（Bank A+B デュアルチャネル）"}]},mirai_fh20_hbm_memory_stack_b:{badge:"FH20-09",fhTag:x,zone:"link",title:"広帯域 4段積層 LPDDR6 / HBM メモリキューブ（Bank B）",analogy:"Bank Aと対を成すもう1基の4階建て記憶塔。ISP動画ストリームとAI世界モデルの帯域を左右に振り分け渋滞ゼロにします",metric:"デュアル対称チャネル構成",scaleLabel:"4-HIGH STACKED LPDDR6 / HBM CUBE (BANK B) · DUAL-CH",accent:"#1d4ed8",accentSoft:"#dbeafe",art:()=>`
      <rect x="86" y="122" width="112" height="148" rx="10" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.8"/>
      <text x="142" y="182" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Bank A</text>
      <text x="142" y="200" text-anchor="middle" font-size="8" font-weight="700" fill="#bfdbfe">NPU / VWM 優先</text>
      <rect x="220" y="122" width="112" height="148" rx="10" fill="#0369a1" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="276" y="182" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Bank B (本パーツ)</text>
      <text x="276" y="200" text-anchor="middle" font-size="8" font-weight="700" fill="#bae6fd">8K/12K ISP・リングBUF</text>
      <line x1="198" y1="196" x2="220" y2="196" stroke="#f59e0b" stroke-width="4"/>
      ${t(352,122,330,74,"QoS 帯域アイソレーション","ISP録画とAI推論の帯域干渉ゼロ","120fps撮影中にAIが走ってもフレームドロップを起こさない","#1d4ed8")}
      ${t(352,208,330,74,"熱対称レイアウト","発熱源をパッケージ左右へ均等分散","局所過熱を防ぎIHS全体で効率的に排熱","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"Bank Aと対称配置された独立チャネル4段積層DRAMスタック",line2:"ISP側直近へ配置しRAWフレームバッファの転送距離を最短化"},{label:"撮影メリット",line1:"8K/12K長時間収録とリアルタイム被写体認識の完全無干渉両立",line2:"左右均等な熱分布により高負荷時の安定性を最大化"},{label:"設計スペック",line1:"Bank B 11.4×6.8mm / ECCエラー訂正内蔵",line2:"独立デュアルチャネルQoS調停対応"}]},mirai_fh20_ucie_silicon_bridges:{badge:"FH20-10",fhTag:x,zone:"link",title:"UCIe 2.0 超高密度ローカル・シリコン・ブリッジ（LSI/EMIB級 ×6）",analogy:"バラバラの小さなチップ同士を髪の毛の100分の1の細さの配線で結び、まるで1枚の巨大チップのように会話させる光の橋",metric:"< 0.5 pJ/bit · 2 Tbps/mm",scaleLabel:"UCIE 2.0 LOCAL SILICON INTERCONNECT BRIDGES ×6",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <rect x="86" y="118" width="114" height="72" rx="8" fill="#1e3a8a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="143" y="158" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">2nm GAA NPU</text>
      <rect x="220" y="118" width="114" height="72" rx="8" fill="#0369a1" stroke="#7dd3fc" stroke-width="1.8"/>
      <text x="277" y="158" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">5nm ISP/Codec</text>
      <rect x="164" y="196" width="92" height="32" rx="5" fill="url(#${e}_cu)" stroke="#f59e0b" stroke-width="2"/>
      <text x="210" y="216" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">UCIe 2.0 Siブリッジ</text>
      <path d="M 180 190 L 180 196 M 240 190 L 240 196" stroke="#f59e0b" stroke-width="4"/>
      <rect x="86" y="236" width="248" height="44" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
      <text x="210" y="262" text-anchor="middle" font-size="8.8" font-weight="800" fill="#cbd5e1">有機RDLインターポーザ内 埋込シリコン橋 ×6箇所</text>
      ${t(352,118,330,76,"超低電力ダイ間通信","< 0.5 pJ/bit（従来基板配線の1/10）","チップレット分割の通信オーバーヘッドをほぼゼロ化","#d97706")}
      ${t(352,206,330,74,"オープン規格 UCIe 2.0","異社・異ノードチップの自在な結合","カメラメーカー独自ISP＋最先端AI NPUの最適組合せを実現","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ダイ境界直下へ超微細ピッチ（<2μm）銅配線シリコン橋を埋込",line2:"大型高価な全面シリコンインターポーザ無しで超高密度配線"},{label:"撮影メリット",line1:"RAWデータとAI推論結果のチップ間往復遅延を数ナノ秒へ圧縮",line2:"大型単一ダイ比でパッケージ製造原価を大幅低減"},{label:"設計スペック",line1:"6箇所ブリッジ配置 / 配線密度 > 1,000 本/mm",line2:"UCIe 2.0 標準プロトコル準拠・ビット誤り率 < 10⁻¹⁵"}]},mirai_fh20_optical_io_chiplet:{badge:"FH20-11",fhTag:x,zone:"optic",title:"FH21連動：MicroLED並列光リンク／SiPh 光I/O＆8芯ガラス導波路",analogy:"銅線では熱くなりすぎる超高速データを、8本の極細ガラス光ファイバーへ乗せてノイズゼロで飛ばす未来の光高速道路",metric:"100+ Gbps 並列光I/O",scaleLabel:"FH21 MICROLED / SIPH OPTICAL I/O + 8-FIBER RIBBON",accent:"#0891b2",accentSoft:"#cffafe",art:()=>`
      <rect x="86" y="132" width="114" height="128" rx="10" fill="#164e63" stroke="#06b6d4" stroke-width="2"/>
      <text x="143" y="186" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">MicroLED / SiPh</text>
      <text x="143" y="206" text-anchor="middle" font-size="8.2" font-weight="700" fill="#a5f3fc">光トランシーバダイ</text>
      <rect x="200" y="152" width="26" height="88" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
      ${[0,1,2,3,4,5,6,7].map(e=>`<line x1="226" y1="${160+e*10}" x2="344" y2="${160+e*10}" stroke="#06b6d4" stroke-width="2.6"/>`).join("")}
      <text x="285" y="264" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0e7490">8芯 並列ガラス光導波路リボン</text>
      ${t(360,118,322,78,"銅線の限界を超える光配線","EMI電波ノイズ 0 · 損失極小","センサー〜SoC・分離シネマヘッド間を100Gbps超で無損失伝送","#0891b2")}
      ${t(360,208,322,76,"FH21 実用化ロードマップ","短距離=MicroLED / 分離=SiPh CPO","熱・レーザーコストを抑えたカメラ最適解の段階導入","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"機内超短距離は低消費電力MicroLED並列光、長距離はSiPh CPO",line2:"MT光学フェルールで8本の石英導波路を一括着脱結合"},{label:"撮影メリット",line1:"高画素120fps生データの高速伝送でもRF/音声回路へノイズ混入ゼロ",line2:"分離カメラヘッド・外部8K/12Kレコーダーへの光直結に対応"},{label:"設計スペック",line1:"8レーン並列光リボン / 伝送効率 < 1.5 pJ/bit",line2:"ダイ寸法 8.2×9.0mm ＋ MTマイクロフェルール"}]},mirai_fh20_cowos_interposer:{badge:"FH20-12",fhTag:x,zone:"link",title:"2.5D 大判有機RDL／CoWoS-L 再配線インターポーザ基板",analogy:"6つのチップとメモリと光I/Oを1枚の舞台へ載せ、ミクロン幅の多層銅配線で寸分の狂いなく繋ぎ合わせる精密ステージ",metric:"34.6×34.6mm · 2.5D統合",scaleLabel:"2.5D COWOS-L ORGANIC RDL INTERPOSER · 34.6mm SQ",accent:"#1d4ed8",accentSoft:"#dbeafe",art:()=>`
      <rect x="88" y="114" width="244" height="176" rx="12" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2.2"/>
      <rect x="102" y="128" width="216" height="148" rx="8" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 3"/>
      <text x="210" y="190" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">CoWoS-L 再配線層（RDL）</text>
      <text x="210" y="212" text-anchor="middle" font-size="8.6" font-weight="700" fill="#bfdbfe">6チップレット＋6 LSIブリッジ一括実装舞台</text>
      ${t(352,114,330,82,"全面Si比の劇的低コスト","有機RDL＋局所Siブリッジ混合","レチクル限界を超える大面積を安価・高歩留まりに量産","#1d4ed8")}
      ${t(352,208,330,82,"サブミクロン配線平坦度","L/S = 1.5 / 1.5 μm 多層再配線","高速差動信号のインピーダンスとスキューを完全整合","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"有機再配線層（RDL）内部へLSIブリッジをモールド一体成形",line2:"全チップ間の高速データ線とBSPDN大電流電源網を同時配線"},{label:"撮影メリット",line1:"カメラの小型メイン基板面積へデスクトップ級AI演算を凝縮",line2:"モジュール構成変更が容易で世代進化サイクルを短縮"},{label:"設計スペック",line1:"外形 34.6×34.6mm / 厚さ 0.46mm 2.5D層",line2:"CoWoS-L / EMIB-RDL クラス量産パッケージ"}]},mirai_fh20_microbump_tsv_array:{badge:"FH20-13",fhTag:x,zone:"link",title:"微細ピッチ C4銅ピラーマイクロバンプ＆TSV接合層（196代表列）",analogy:"インターポーザと基板の間を無数の極小の銅の柱で繋ぎ、大電流と超高速信号を一切の抵抗ロスなく通す金属の剣山",metric:"低抵抗 Cuピラー C4接合",scaleLabel:"FINE-PITCH C4 COPPER MICRO-PILLAR ARRAY",accent:"#c26d38",accentSoft:"#ffedd5",art:e=>`
      <rect x="86" y="128" width="248" height="28" rx="5" fill="#1e3a8a"/>
      <text x="210" y="146" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">2.5D CoWoS-L インターポーザ</text>
      ${[0,1,2,3,4,5,6,7,8,9].map(i=>`
        <rect x="${98+i*24}" y="160" width="12" height="58" rx="3" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1"/>
        <circle cx="${104+i*24}" cy="222" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
      `).join("")}
      <rect x="86" y="232" width="248" height="32" rx="5" fill="#065f46"/>
      <text x="210" y="252" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">16層 ABF 高密度有機基板</text>
      ${t(354,124,328,74,"エレクトロマイグレーション耐性","純銅ピラー構造で高電流密度対応","BSPDN大電流給電時のバンプ劣化・破断を防止","#c26d38")}
      ${t(354,210,328,74,"低寄生インダクタンス","極短高さ 0.36mm ピラー配列","高周波電源ノイズ（di/dt）を極小化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"はんだ球ではなく剛性の高い純銅ピラー＋SnAgキャップで微細接合",line2:"アンダーフィル樹脂充填で熱膨張差ストレスを均等吸収"},{label:"撮影メリット",line1:"極寒〜炎天下の激しい温度サイクルでも接合クラックゼロ",line2:"InstancedMesh 1ドローコールで196本を高精細描画"},{label:"設計スペック",line1:"14×14代表配列（実機数万C4ピラー構造を象徴造形）",line2:"接合抵抗 < 2 mΩ/bump"}]},mirai_fh20_abf_organic_substrate:{badge:"FH20-14",fhTag:x,zone:"pkg",title:"16層ビルドアップ ABF（味の素ビルドアップフィルム）有機基板",analogy:"日本の素材技術が生んだ超平滑絶縁フィルムを16層も重ね、チップの電源と信号を外のカメラ基板へ綺麗に広げる土台です",metric:"16層 ABF · 42×42mm",scaleLabel:"16-LAYER BUILD-UP ABF ORGANIC SUBSTRATE · 42mm SQ",accent:"#065f46",accentSoft:"#d1fae5",art:()=>`
      ${[0,1,2,3,4].map(e=>`<rect x="88" y="${124+e*16}" width="244" height="10" rx="2" fill="${e%2===0?"#059669":"#d97706"}"/>`).join("")}
      <rect x="86" y="206" width="248" height="24" rx="4" fill="#92400e" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="210" y="222" text-anchor="middle" font-size="8.8" font-weight="900" fill="#fef3c7">低CTE ガラスコア層（熱反り抑制）</text>
      ${[0,1,2].map(e=>`<rect x="88" y="${234+e*16}" width="244" height="10" rx="2" fill="${e%2===0?"#059669":"#d97706"}"/>`).join("")}
      ${t(352,122,330,78,"低誘電損失 ABF絶縁膜","Df < 0.004 · レーザー微細ビア対応","PCIe 5.0/6.0・120fpsセンサー高速差動線を低損失ファンアウト","#065f46")}
      ${t(352,212,330,74,"大電流銅プレーン内蔵","BSPDN給電の低インピーダンス母線","外周48個MLCCへ最短距離で直結","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"極平滑ABF絶縁樹脂とレーザー穴あけマイクロビアの16層積層",line2:"中央の低熱膨張コアが42mm大判パッケージの反りを抑制"},{label:"撮影メリット",line1:"高速インターフェース信号の劣化を防ぎ安定した連写・動画記録",line2:"電源ノイズを抑え高感度撮像時の横縞ノイズ混入を遮断"},{label:"設計スペック",line1:"外形 42.0×42.0mm / 総厚 1.12mm（16層ビルドアップ）",line2:"Pin-1金三角位置決めマーキング付"}]},mirai_fh20_mlcc_decoupling_ring:{badge:"FH20-15",fhTag:x,zone:"pkg",title:"周辺48個 0201超小型積層セラミックコンデンサ（MLCC）配列",analogy:"AIチップが100万分の1秒だけ急に大電気を欲しがった時、間髪入れず横から電気を注ぎ込む48個の極小ダムです",metric:"48× 0201 低ESL MLCC",scaleLabel:"48× PERIMETER 0201 HIGH-DI/DT MLCC DECOUPLING RING",accent:"#b45309",accentSoft:"#fef3c7",art:()=>`
      <rect x="96" y="118" width="224" height="164" rx="12" fill="#065f46" stroke="#10b981" stroke-width="1.8"/>
      <rect x="132" y="150" width="152" height="100" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="208" y="204" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">2.5D チップレット群</text>
      ${[0,1,2,3,4,5,6,7].map(e=>`
        <rect x="${112+e*24}" y="128" width="14" height="8" rx="1.5" fill="#d97706" stroke="#fde68a" stroke-width="0.8"/>
        <rect x="${112+e*24}" y="264" width="14" height="8" rx="1.5" fill="#d97706" stroke="#fde68a" stroke-width="0.8"/>
      `).join("")}
      ${t(342,118,340,78,"瞬間大電流（di/dt）吸収","超低ESL < 60 pH · GHz帯ノイズ除去","1,000 TOPS NPU起動時の瞬間電圧ディップをゼロ化","#b45309")}
      ${t(342,208,340,76,"高効率1ドローコール描画","48個全量を単一InstancedMesh化","4辺対称リング配置でBSPDN裏面電源と協調安定化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"チタン酸バリウム強誘電体とニッケル電極を数百層積層した極小容量",line2:"ダイ至近4辺配置によりループインダクタンスを極限削減"},{label:"撮影メリット",line1:"シャッター半押し時のAI急起動でも電源電圧揺らぎゼロ",line2:"高周波スイッチングノイズの撮像センサー側への漏れを防止"},{label:"設計スペック",line1:"0201極小サイズ 48個 / 温度特性 X6S（−55〜+105℃）",line2:"BSPDN電源網と直結する局所デカップリング層"}]},mirai_fh20_stiffener_ring:{badge:"FH20-16",fhTag:x,zone:"pkg",title:"反り防止 CNCステンレス補強スティフナーフレーム",analogy:"薄い基板が熱で反ってしまわないよう、外周を硬いステンレスの額縁でガッチリ挟み込む精密補強枠です",metric:"熱反り < 25 μm 厳守",scaleLabel:"CNC STAINLESS ANTI-WARPAGE STIFFENER · 41.6mm SQ",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="116" width="232" height="168" rx="14" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.4"/>
      <rect x="122" y="142" width="172" height="116" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
      <text x="208" y="196" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">35.6×35.6mm 中央開口</text>
      <text x="208" y="214" text-anchor="middle" font-size="8.4" font-weight="700" fill="#475569">CoWoS-Lインターポーザ完全収容</text>
      ${t(344,118,338,78,"リフロー＆運用時反り抑制","平面度誤差 < 25 μm（全温度帯）","256球BGAのはんだクラックとIHS接触不良を防止","#475569")}
      ${t(344,208,338,76,"機械的実装保護","冷却ユニット加圧を全周均等分散","極薄シリコンダイへ過剰な局所応力が掛かるのを防ぐ","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"高剛性SUS304一体CNC枠をABF外周へ構造接着",line2:"シリコンと有機基板の熱膨張率差（CTEミスマッチ）を拘束"},{label:"撮影メリット",line1:"寒冷地ロケと真夏8K連続収録を繰り返してもはんだ疲労ゼロ",line2:"IHS蓋との精密高さ基準を規定し冷却効率を維持"},{label:"設計スペック",line1:"外形 41.6×41.6mm / 内開口 35.6×35.6mm / 厚 0.85mm",line2:"非磁性オーステナイト系SUS精密研削品"}]},mirai_fh20_bga_solder_array:{badge:"FH20-17",fhTag:x,zone:"pkg",title:"底面 256球 無鉛SAC305 BGA はんだボールグリッドアレイ",analogy:"チップ全体の裏側に綺麗に並んだ256個の小さな銀色の玉が、カメラのメイン基板と電源・信号・熱を一気に結びます",metric:"16×16 SAC305 鉛フリー",scaleLabel:"256-BALL LEAD-FREE SAC305 BGA ARRAY · 37.5mm SPAN",accent:"#64748b",accentSoft:"#f1f5f9",art:()=>`
      <rect x="92" y="114" width="232" height="176" rx="12" fill="#064e3b" stroke="#10b981" stroke-width="1.8"/>
      ${[0,1,2,3,4,5,6,7].map(e=>[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${118+i*26}" cy="${134+e*20}" r="5.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`).join("")).join("")}
      ${t(344,118,338,78,"中央サーマル＆GNDクラスタ","電源・GNDを中央へ高密度集約","大電流を最短経路でBSPDNへ供給しつつ底面放熱も確保","#475569")}
      ${t(344,208,338,76,"高速差動ペアシールド配置","外周列にPCIe 5.0 / USB4 / MIPI配置","各差動ペアをGNDボールで挟みクロストークを遮断","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"Sn-3.0Ag-0.5Cu無鉛はんだ球による自己整合リフロー面実装",line2:"中央電源/GNDクラスタ＋外周高速差動線の最適ボールマップ"},{label:"撮影メリット",line1:"カメラ落下衝撃にも耐える高信頼パッケージ実装",line2:"高速CFexpress 5.0・240Hz EVF出力を低ノイズで伝送"},{label:"設計スペック",line1:"16×16 = 256球代表配列（InstancedMesh 1dc統合）",line2:"RoHS準拠 SAC305 / 球径 0.92 mm"}]},mirai_fh20_vapor_coldplate_base:{badge:"FH20-18",fhTag:x,zone:"cool",title:"カメラ側インターフェース：FH32 MEMS空冷直結 銅ヒートパイプ橋",analogy:"頭脳チップの5〜8Wの熱を2本の平たい純銅パイプで素早く運び出し、隣のFH32超音波MEMS空冷へ手渡す専用放熱橋です",metric:"5〜8W → FH32 直結排熱",scaleLabel:"PURE-COPPER VAPOR COLDPLATE + DUAL HEAT-PIPE BRIDGE",accent:"#ea580c",accentSoft:"#ffedd5",art:e=>`
      <rect x="156" y="124" width="166" height="150" rx="14" fill="url(#${e}_cu)" stroke="#c2410c" stroke-width="2.2"/>
      <rect x="176" y="144" width="126" height="110" rx="8" fill="#fda4af" stroke="#e11d48" stroke-width="1.5"/>
      <text x="239" y="196" text-anchor="middle" font-size="9.5" font-weight="900" fill="#881337">高熱伝導TIMパッド</text>
      <text x="239" y="214" text-anchor="middle" font-size="8.2" font-weight="700" fill="#9f1239">SoC 5〜8W 受熱面</text>
      <rect x="78" y="152" width="84" height="24" rx="6" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>
      <rect x="78" y="218" width="84" height="24" rx="6" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>
      <text x="116" y="202" text-anchor="middle" font-size="8.2" font-weight="900" fill="#c2410c">→ FH32 MEMS空冷</text>
      ${t(344,122,338,78,"熱収支システム統合","SoC 5–8W ＋ センサー → 計10–15W枠","FH32水密空冷との直結で炎天下8K連続収録でも熱停止ゼロ","#ea580c")}
      ${t(344,212,338,74,"C1100 純銅＋4点ばね座","k ≈ 398 W/m·K · 均等面圧締結","落下・振動でもTIM密着圧力を一定に維持","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"純銅コールドプレート＋2本扁平ヒートパイプで相変化熱輸送",line2:"4隅チタンばね座でSoCパッケージへ均等な最適面圧を印加"},{label:"撮影メリット",line1:"1,000 TOPS AI＋8K/12K動画を時間無制限で安定稼働",line2:"FH20（頭脳）とFH32（肺）を繋ぐ2028年熱設計の架け橋"},{label:"設計スペック",line1:"受熱板 43.6×43.6mm / デュアル扁平銅パイプ幅 4.4mm×2",line2:"ピンク高柔軟TIMパッド（0.42mm）付属"}]}};function re(e){const i=le[e];return i?L(i):null}const s="FH17 磁気IBIS · 73/100点",ae={mirai_fh17_dust_shield_bezel:{badge:"FH17-01",fhTag:s,zone:"optic",title:"前面遮光マスク＆超音波防塵（ARコート光学ローパスレス）保護枠",analogy:"宙に浮かぶフルサイズセンサーの正面を守り、付いたホコリを超音波振動で弾き飛ばす透明シールド付きマスクです",metric:"36×24mm 開口 · 透過99.5%",scaleLabel:"FRONT AR DUST-SHIELD BEZEL · 54×42mm",accent:"#0f766e",accentSoft:"#ccfbf1",art:e=>`
      <rect x="92" y="114" width="234" height="174" rx="16" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <rect x="122" y="138" width="174" height="126" rx="8" fill="url(#${e}_glass)" stroke="#10b981" stroke-width="2.5"/>
      <text x="209" y="196" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">36×24 mm 光学開口</text>
      <text x="209" y="216" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">超音波防塵＋帯電防止マルチAR</text>
      ${t(346,118,336,78,"超低反射＆ダストフリー","表面反射 < 0.3% · 100kHz超音波除塵","レンズ交換時のホコリ付着を弾きセンサー清掃頻度を激減","#0f766e")}
      ${t(346,208,336,76,"大ストローク非接触クリアランス","CIPA 10–11段補正時もケラレゼロ","最大シフト＆±2°チルト可動域を確保した広角開口設計","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"帯電防止マルチAR光学ガラス＋超音波振動ダストシェイカー",line2:"磁気浮上IBISの±2°チルト＆大シフト時でも光束を遮らない開口"},{label:"撮影メリット",line1:"ローパスフィルターレスで高画素・メタレンズの解像を100%発揮",line2:"屋外レンズ交換でもゴミ写り込みを最小化"},{label:"設計スペック",line1:"外寸 54×42mm / 有効開口 37.6×25.6mm",line2:"エメラルドMIRAI基準環＋マット黒色迷光防止処理"}]},mirai_fh17_ff_sensor_die:{badge:"FH17-02",fhTag:s,zone:"active",title:"浮上搭載フルサイズ 36×24 mm 次世代積層シリコンセンサーダイ",analogy:"カメラの「眼」そのものが磁気の力で空中にフワッと浮き、撮影者の手ブレも地球の自転もすべて打ち消して静止します",metric:"36×24mm · 視覚閉ループ対応",scaleLabel:"MAGLEV-SUSPENDED FULL-FRAME 36×24mm SENSOR DIE",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
      <rect x="92" y="122" width="234" height="160" rx="10" fill="#1e293b" stroke="#e2b648" stroke-width="2.4"/>
      <rect x="114" y="142" width="190" height="120" rx="6" fill="#0369a1" stroke="#38bdf8" stroke-width="2"/>
      <text x="209" y="196" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">フルサイズ 36×24 mm</text>
      <text x="209" y="216" text-anchor="middle" font-size="8.4" font-weight="700" fill="#bae6fd">像面リアルタイム視覚モーション検出</text>
      ${t(346,120,336,78,"視覚フィードバック閉ループ","ジャイロ＋撮像面フレーム間微動検出","長秒露光時のジャイロドリフトを撮像素子自身の像移動で補正","#0284c7")}
      ${t(346,210,336,74,"FH01/FH02/FH13 完全互換","軽量薄化パッケージで慣性質量を最小化","高速10kHz磁気浮上サーボの応答帯域を最大化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"アルミナセラミック超軽量パッケージ＋金ワイヤボンディング",line2:"画素層からの視覚モーション情報を10kHz IBISサーボへ融合"},{label:"撮影メリット",line1:"手持ち広角で数秒〜十数秒の夜景・滝のスローシャッターがブレない",line2:"星空の微細な星像点像化（地球自転追尾）を三脚レスで支援"},{label:"設計スペック",line1:"撮像面 36.0×24.0mm / パッケージ 43.0×31.0mm",line2:"慣性低減薄型積層ウェハ構造"}]},mirai_fh17_ti_floating_cradle:{badge:"FH17-03",fhTag:s,zone:"pkg",title:"超軽量トポロジー肉抜き チタン合金 6-DOF 浮上キャリッジ",analogy:"センサーと4つの銅コイルを1つの軽いチタンのゆりかごにまとめ、羽のように素早く正確に空中制御する可動フレームです",metric:"非磁性Ti-6Al-4V · 低慣性",scaleLabel:"6-DOF TITANIUM FLOATING CRADLE · 56×44mm",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
      <rect x="94" y="120" width="228" height="162" rx="14" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.2"/>
      <rect x="132" y="150" width="152" height="102" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="208" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">センサー収容窓</text>
      <text x="208" y="216" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">4辺コイル翼＋背面3点チルト座</text>
      ${t(342,120,340,78,"非磁性＆高比剛性","Ti-6Al-4V（強磁場でも渦電流極小）","アルミと違いハルバッハ磁場移動時の渦電流ブレーキを抑制","#475569")}
      ${t(342,210,340,74,"3点精密真鍮チルト座","120°対称3点で±1〜2°チルト受圧","シャインプルーフ傾斜時も平面歪み0.5μm未満を維持","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"高比強度・高電気抵抗率チタンにより軽量剛性と低渦電流を両立",line2:"背面3点の研削真鍮パッドが積層ピエゾの先端球を正確支持"},{label:"撮影メリット",line1:"可動質量の最小化により高速手ブレ・微振動へ遅延ゼロ追従",line2:"シャインプルーフ傾斜中も撮像面の平坦性を完璧に保持"},{label:"設計スペック",line1:"主枠 56×44mm / 厚 1.25mm CNC一体肉抜き加工",line2:"6自由度（X/Y/Z/Roll/Pitch/Yaw）完全可動キャリッジ"}]},mirai_fh17_front_halbach_yoke:{badge:"FH17-04",fhTag:s,zone:"pkg",title:"前面 軟鉄磁気ヨーク＆4辺ハルバッハ配列 N52ネオジム磁石群",analogy:"磁石のN極とS極を90度ずつ回転させて並べる「ハルバッハ配列」で、コイル側だけに磁力を1.4倍集中させる強力磁石枠です",metric:"ハルバッハ配列 · 磁束+40%",scaleLabel:"FRONT HALBACH N52 MAGNET ARRAY + SOFT-IRON YOKE",accent:"#475569",accentSoft:"#f1f5f9",art:()=>`
      <rect x="86" y="114" width="248" height="174" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <rect x="116" y="140" width="188" height="122" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
      ${[126,178,230].map((e,i)=>`<rect x="${e}" y="119" width="44" height="16" rx="3" fill="${i===1?"#e2e8f0":"#94a3b8"}" stroke="#f59e0b" stroke-width="1.2"/>`).join("")}
      <text x="210" y="196" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">ハルバッハ磁束集中</text>
      <text x="210" y="216" text-anchor="middle" font-size="8.4" font-weight="700" fill="#d97706">→ ↑ ← （片側強磁場・反対側ゼロ漏洩）</text>
      ${t(352,118,330,78,"常時浮上電力の大幅削減","磁束密度 B 約1.4倍 → 発熱 約1/2","ローレンツ力 F = BIL のBを高めることでコイル発熱を抑制","#475569")}
      ${t(352,208,330,76,"漏洩磁束の完全封じ込め","軟鉄閉磁路ヨークで周辺電子回路保護","電子コンパスや隣接メモリへの磁気干渉を極小化","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"磁化方向を90°回転配置するハルバッハ配列で空隙側へ磁束集中",line2:"背面ヨークとの閉磁路構造で強力かつ均一な磁場ギャップを形成"},{label:"撮影メリット",line1:"フルサイズセンサーの常時磁気浮上に必要な電流と発熱を約半減",line2:"大振幅の手ブレにも負けない高推力アクチュエーションを実現"},{label:"設計スペック",line1:"N52高温グレードネオジム 4辺×3分割配列",line2:"外形 72×60mm / 56.5×44.5mm 中央開口"}]},mirai_fh17_xy_levitation_coils:{badge:"FH17-05",fhTag:s,zone:"pkg",title:"X/Y/Roll 3軸平面駆動・高密度矩形巻線純銅ボイスコイル（×4基）",analogy:"鉄心を持たない4つの銅線コイルへ精密な電流を流し、引っかかり（コギング）ゼロで滑らかにセンサーを前後左右へ操ります",metric:"コギング 0 · 応答 < 0.1ms",scaleLabel:"4× CORE-LESS FLAT-WIRE COPPER X/Y/ROLL VOICE COILS",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <rect x="132" y="114" width="152" height="32" rx="8" fill="url(#${e}_cu)" stroke="#92400e" stroke-width="1.8"/>
      <rect x="132" y="254" width="152" height="32" rx="8" fill="url(#${e}_cu)" stroke="#92400e" stroke-width="1.8"/>
      <rect x="86" y="150" width="38" height="100" rx="8" fill="url(#${e}_cu)" stroke="#92400e" stroke-width="1.8"/>
      <rect x="292" y="150" width="38" height="100" rx="8" fill="url(#${e}_cu)" stroke="#92400e" stroke-width="1.8"/>
      <text x="208" y="198" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">X / Y / Roll 平面3軸</text>
      <text x="208" y="216" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b45309">上下2基の差動電流でRoll回転制御</text>
      ${t(350,118,332,78,"高占積率・平角銅線巻線","銅充填率 82%超（丸線比 +25%推力）","同一体積で低抵抗・高推力・低発熱を同時達成","#d97706")}
      ${t(350,208,332,76,"完全無鉄心・ゼロヒステリシス","磁気ヒステリシス・バックラッシ 0","0.1μm級の超微細ピクセルシフト撮影にもそのまま対応","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"4辺対称配置の空心平角銅線ボイスコイルがローレンツ力を発生",line2:"上下2基の推力差でRoll軸回転、左右2基でX軸並進を独立制御"},{label:"撮影メリット",line1:"CIPA 10〜11段の超強力手ブレ補正＋無ハルシネーション超解像に直結",line2:"機械ギヤや摺動音ゼロで動画撮影中も完全無音"},{label:"設計スペック",line1:"上下25×6.2mm×2 / 左右6.2×23mm×2 / 平角純銅線",line2:"駆動周波数 10 kHz サーボ閉ループ対応"}]},mirai_fh17_z_maglev_coils:{badge:"FH17-06",fhTag:s,zone:"pkg",title:"非接触磁気浮上（Z軸リフト＆ピッチ／ヨー）平面浮上コイル（×3基）",analogy:"従来の「セラミック玉の上を転がる摩擦」すら無くすため、3つのコイルでセンサーを空中に浮かせる磁気リフターです",metric:"転がり摩擦 0 · 完全浮上",scaleLabel:"3-POINT PLANAR Z-AXIS MAGNETIC LEVITATION COILS",accent:"#ea580c",accentSoft:"#ffedd5",art:e=>`
      <rect x="92" y="122" width="104" height="58" rx="10" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="2"/>
      <text x="144" y="155" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">浮上コイル #1</text>
      <rect x="220" y="122" width="104" height="58" rx="10" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="2"/>
      <text x="272" y="155" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">浮上コイル #2</text>
      <rect x="156" y="216" width="104" height="58" rx="10" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="2"/>
      <text x="208" y="249" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">浮上コイル #3</text>
      <text x="208" y="202" text-anchor="middle" font-size="8.6" font-weight="800" fill="#c2410c">120° 3点リフト → Z並進＋Pitch/Yaw姿勢制御</text>
      ${t(346,120,336,78,"静摩擦ゼロのブレイクスルー","極微小手ブレ（0.2μm）の張り付き解消","セラミック球の転がり抵抗・微小段差引っかかりを根絶","#ea580c")}
      ${t(346,210,336,74,"省電力ハイブリッド運用","撮影待機時は低電流・露光時フル浮上","常時浮上による発熱増を賢く抑える適応制御","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"120°三角形配置の3基平面浮上コイルがZ方向電磁反発力を制御",line2:"3点浮上量の独立制御でZ軸フランジ調整と微姿勢安定化を兼務"},{label:"撮影メリット",line1:"高画素センサーで目立つ「極小ブレの張り付き残り」を完全解消",line2:"シャッターショック後の収束時間を現行IBIS比1/3へ短縮"},{label:"設計スペック",line1:"3基120°トライアド配置 / 浮上ギャップ 0.15 mm",line2:"適応スタンバイ制御＋背面銅放熱直結"}]},mirai_fh17_piezo_tilt_triad:{badge:"FH17-07",fhTag:s,zone:"pkg",title:"核心①：±1〜2° 微小チルト（シャインプルーフ／片ボケ補正）3点ピエゾ脚",analogy:"3本のミクロン精度の圧電柱がセンサーを最大2度だけ斜めに傾け、料理やマクロ撮影で奥までピントを合わせたりレンズの片ボケを直します",metric:"±1〜2° 微小チルト制御",scaleLabel:"3-POINT STACKED PZT PIEZO MICRO-TILT ACTUATORS",accent:"#d97706",accentSoft:"#fef3c7",art:()=>`
      <line x1="94" y1="224" x2="324" y2="174" stroke="#0284c7" stroke-width="5"/>
      <text x="209" y="156" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369a1">傾斜センサー面（±1〜2° シャインプルーフ）</text>
      <rect x="108" y="226" width="28" height="46" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="282" y="176" width="28" height="96" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="122" cy="222" r="6" fill="#e11d48"/>
      <circle cx="296" cy="172" r="6" fill="#e11d48"/>
      <text x="209" y="286" text-anchor="middle" font-size="8.4" font-weight="800" fill="#b45309">3点積層PZTピエゾ柱 ＋ ルビー球支点（±0.7 mmストローク）</text>
      ${t(346,114,336,84,"シャインプルーフ＆片ボケ補正","絞り込まずに手前〜奥まで合焦","料理・花マクロの被写界深度制御＋レンズ個体偏心を自動矯正","#d97706")}
      ${t(346,210,336,80,"物理限界の誠実な明記","建築垂直シフトは専用TSレンズ必須","フルサイズマウント内径の制約上、±1–2°チルトへ特化最適化","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"120°配置の3本積層PZTセラミック圧電柱がnm精度で伸縮",line2:"ルビー球支点×真鍮座によりセンサー面を±1〜2°精密傾斜"},{label:"撮影メリット",line1:"開放F1.4のままテーブルフォト手前〜奥へピント面を傾けられる",line2:"オールドレンズやズームのわずかな片ボケをカメラ側で自動校正"},{label:"設計スペック",line1:"最大チルト角 ±1〜2° / 分解能 < 0.0005°",line2:"ゼロ電力保持（圧電容量保持）で静止傾斜時の発熱極小"}]},mirai_fh17_ceramic_landing_pads:{badge:"FH17-08",fhTag:s,zone:"pkg",title:"電源オフ時着座用 Si₃N₄超硬マイクロボール＆電磁パークロック",analogy:"カメラの電源を切ったりバッグの中で揺られたりした時、浮かんでいたセンサーを安全に受け止めてロックする着陸脚です",metric:"無通電保護 · 耐衝撃着座",scaleLabel:"SI3N4 CERAMIC FAIL-SAFE LANDING PADS + PARK LOCK",accent:"#334155",accentSoft:"#f1f5f9",art:()=>`
      ${[124,208,292].map(e=>`
        <path d="M ${e-24} 236 L ${e} 214 L ${e+24} 236 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
        <circle cx="${e}" cy="196" r="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="${e-5}" cy="190" r="4" fill="#64748b"/>
      `).join("")}
      <rect x="138" y="122" width="140" height="36" rx="8" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <text x="208" y="144" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">電磁パークロック機構</text>
      <text x="208" y="268" text-anchor="middle" font-size="8.6" font-weight="800" fill="#334155">窒化ケイ素（Si₃N₄）超硬球 ×3 ＋ チタンV溝座</text>
      ${t(346,118,336,78,"無通電＆落下フェイルセーフ","電源OFF時は3点V溝へ機械ロック","運搬中の衝撃で浮上キャリッジが暴れて破損するのを完全防止","#334155")}
      ${t(346,208,336,76,"超低摩耗セラミック球","モース硬度9級・非磁性・無潤滑","電源ON/OFFを数十万回繰り返しても微粉塵ゼロ","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"電源遮断と同時に電磁ソレノイドが解放され3点V溝へ着座固定",line2:"非磁性・絶縁性の窒化ケイ素（Si₃N₄）精密球が磁場を乱さない"},{label:"撮影メリット",line1:"磁気浮上機構でありながらカメラバッグ運搬・飛行機移動も安心",line2:"起動0.08秒で即座にロック解除＆浮上スタンバイ完了"},{label:"設計スペック",line1:"Si₃N₄ 真球度 G5 マイクロボール ×3 / チタンV座",line2:"耐衝撃定格 > 100 G（電源OFFロック時）"}]},mirai_fh17_hall_optical_encoders:{badge:"FH17-09",fhTag:s,zone:"link",title:"サブミクロン 6-DOF 非接触ホール＆光干渉位置センサーアレイ（×6点）",analogy:"宙に浮いたセンサーが上下左右・傾きに1ミクロンの10分の1でも動いたら即座に見抜く、6つの超精密ものさしです",metric:"分解能 0.1 μm / 0.0005°",scaleLabel:"6-DOF NON-CONTACT HALL + OPTICAL INTERFEROMETER ARRAY",accent:"#d97706",accentSoft:"#fef3c7",art:()=>`
      <rect x="112" y="114" width="64" height="176" rx="10" fill="#c26d38" stroke="#9a3412" stroke-width="2"/>
      ${[0,1,2,3,4,5].map(e=>`<rect x="124" y="${124+e*27}" width="40" height="19" rx="3" fill="#1e293b" stroke="#f59e0b" stroke-width="1.2"/>`).join("")}
      <text x="250" y="156" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">6軸同時リアルタイム検出</text>
      <text x="250" y="178" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">X / Y / Z（0.1 μm精度）</text>
      <text x="250" y="198" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">Roll / Pitch / Yaw（0.0005°）</text>
      <text x="250" y="230" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">サンプルレート 20 kHz</text>
      ${t(346,118,336,78,"非接触ハイブリッド測位","ホール素子（広域）＋光干渉（超微細）","大振幅の手ブレ追跡とサブミクロン静止を同時に実現","#d97706")}
      ${t(346,208,336,76,"温度ドリフト自動補償","差動ブリッジ構成＋オンチップ温度計","極寒地から炎天下までチルト原点ズレゼロ","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"6点のホール＆光学干渉ヘッドがキャリッジ6自由度を20kHz監視",line2:"サーボDSPへサブミクロン位置誤差を遅延50μs未満で供給"},{label:"撮影メリット",line1:"10〜11段手ブレ補正＋6,000万画素超の極微細ピッチに完全対応",line2:"ピント面の±2°チルト角度を0.0005°単位で正確再現"},{label:"設計スペック",line1:"6チャネルQFNセンサアレイ＋フレキシブル基板",line2:"位置分解能 0.1 μm / 角度分解能 0.0005°"}]},mirai_fh17_earth_rotation_imu:{badge:"FH17-10",fhTag:s,zone:"link",title:'核心②：地球自転補正（15.04"/s）高精度MEMSジャイロ＋GNSS IMU基板',analogy:"「手ブレ」と「地球が回る動き（毎秒15.04秒角）」を緯度と方角から計算して見分ける、カメラ専用の小型宇宙羅針盤です",metric:'Ω_E = 15.04"/s 減算',scaleLabel:"EARTH-ROTATION COMPENSATION IMU · GNSS + 3-AXIS GYRO",accent:"#059669",accentSoft:"#d1fae5",art:()=>`
      <circle cx="196" cy="198" r="78" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
      <ellipse cx="196" cy="198" rx="76" ry="26" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="196" y1="110" x2="196" y2="286" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="196" y="192" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">地球自転 Ω_E</text>
      <text x="196" y="212" text-anchor="middle" font-size="9.5" font-weight="900" fill="#6ee7b7">15.04 秒角 / 秒</text>
      ${t(306,114,376,84,"なぜ現行IBISは6〜8段で頭打ちか？","地球自転を「手ブレ」と誤認し逆補正ドリフト","GNSS緯度φ＋方位θから自転成分 Ω_E·cosφ 等を精密減算","#059669")}
      ${t(306,210,376,80,"Hasselblad X2D II 100C の先行実証","中判10段の先例をフルサイズ10–11段へ民主化","撮像面視覚フィードバックと融合し手持ち数秒〜十数秒を実現","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"低バイアス不安定度MEMSジャイロ＋電子コンパス＋GNSS緯度情報",line2:'観測地の地球自転ベクトル（15.04"/s）をジャイロ出力からリアルタイム減算'},{label:"撮影メリット",line1:"5.7〜6.3段超の壁を突破しCIPA 10〜11段の異次元手持ち安定性",line2:"星景モード時は逆に地球自転へ同期追尾し三脚のみで星を点像撮影"},{label:"設計スペック",line1:"基板 16×42mm / 金GNSS同軸端子＋ファラデー遮蔽缶",line2:"ジャイロバイアス安定性 < 0.5°/hr 級"}]},mirai_fh17_dual_floating_fpc:{badge:"FH17-11",fhTag:s,zone:"pkg",title:"低反発アーチ型 浮上センサー用デュアルS字ポリイミド高速FPC",analogy:"空中に浮かんだセンサーへ電気と高速映像データを送りながら、配線の硬さで浮上の邪魔をしない柔らかなS字リボンです",metric:"ばね定数 −65% 極薄設計",scaleLabel:"DUAL LOW-STIFFNESS S-CURVE FLOATING POLYIMIDE FPC",accent:"#d97706",accentSoft:"#fef3c7",art:()=>`
      <path d="M 136 120 C 136 168, 98 178, 128 214 C 156 248, 122 262, 136 280" fill="none" stroke="#d97706" stroke-width="12" stroke-linecap="round"/>
      <path d="M 244 120 C 244 168, 282 178, 252 214 C 224 248, 258 262, 244 280" fill="none" stroke="#d97706" stroke-width="12" stroke-linecap="round"/>
      <text x="190" y="204" text-anchor="middle" font-size="9.5" font-weight="900" fill="#92400e">左右対称S字アーチ</text>
      ${t(326,118,356,78,"左右対称の反力キャンセル","2本対称配置で可動時の回転モーメント相殺","磁気浮上サーボの消費電流と姿勢外乱を最小化","#d97706")}
      ${t(326,208,356,76,"100万回屈曲耐性ポリイミド","厚さ25μm極薄＋銀メッシュEMIシールド","120fpsフルサイズ高速差動信号をノイズゼロ伝送","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"左右対称S字アーチ形状により屈曲反力を相互に打ち消し合い",line2:"極薄ポリイミド基材＋圧延焼鈍銅箔で高耐久・超低剛性を実現"},{label:"撮影メリット",line1:"磁気浮上時の姿勢歪みを防ぎ10–11段補正精度を隅々まで維持",line2:"高周波シールドにより長秒露光でも通信ノイズが画像に乗らない"},{label:"設計スペック",line1:"デュアル14mm幅 S字FPC ＋ 24ピン金ZIFコネクタ ×2",line2:"屈曲寿命 > 1,000万サイクル"}]},mirai_fh17_rear_halbach_yoke:{badge:"FH17-12",fhTag:s,zone:"pkg",title:"背面 対向ハルバッハ N52磁気回路プレート＆閉磁路バックヨーク",analogy:"前面の磁石とペアで銅コイルをサンドイッチのように挟み込み、強い磁力を外へ漏らさず閉じ込める背面の鉄板ヨークです",metric:"対向閉磁路 · 高効率ギャップ",scaleLabel:"REAR OPPOSING HALBACH N52 CIRCUIT + CLOSED BACK YOKE",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="118" width="234" height="32" rx="6" fill="#475569"/>
      <text x="209" y="138" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">前面ハルバッハ磁石＆ヨーク</text>
      <rect x="116" y="176" width="186" height="36" rx="8" fill="url(#${e}_cu)" stroke="#b45309" stroke-width="2"/>
      <text x="209" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">浮上ボイスコイル空隙（強磁場）</text>
      <rect x="92" y="238" width="234" height="36" rx="6" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <text x="209" y="260" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">背面対向ハルバッハ N52＋軟鉄バックヨーク</text>
      ${t(346,120,336,78,"均一高磁場ギャップ形成","磁束密度 > 0.75 T（空隙中央）","前後対向配列によりZ変位しても推力定数Ktが変動しにくい","#475569")}
      ${t(346,210,336,74,"背後サーボ基板への磁気遮蔽","高透磁率軟鉄プレートで磁束を完全帰還","背面のサーボDSP・Hブリッジ回路の誤動作を防止","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"前面ヨークと対向する背面ハルバッハ磁石で双方向閉磁路を形成",line2:"コイル全域へ均一磁束を通過させリニアな推力応答を実現"},{label:"撮影メリット",line1:"どのシフト位置・チルト角度でも補正スピードと精度が均一",line2:"外部漏洩磁場を遮断しカメラ内部電子基板を保護"},{label:"設計スペック",line1:"外形 72×60mm / 30×18mm中央放熱開口",line2:"高透磁率軟鉄＋N52ネオジム対向配列"}]},mirai_fh17_flexible_graphite_strap:{badge:"FH17-13",fhTag:s,zone:"cool",title:"非拘束・極薄グラファイト熱輸送ストラップ（センサー＆浮上除熱）",analogy:"宙に浮かぶセンサーの熱を、動きを邪魔しない柔らかい蛇腹の炭素シートでそっと背面の放熱板へ逃がす熱の架け橋です",metric:"面内熱伝導 1,500 W/m·K",scaleLabel:"FLEXIBLE PYROLYTIC GRAPHITE THERMAL STRAP BRIDGE",accent:"#334155",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="124" width="234" height="32" rx="6" fill="#0369a1"/>
      <text x="209" y="144" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">浮上センサー＆コイル熱源</text>
      ${[122,168,214,260].map(i=>`<path d="M ${i} 156 Q ${i+16} 178 ${i} 196 Q ${i-16} 214 ${i} 236" fill="none" stroke="#1e293b" stroke-width="7"/>`).join("")}
      <rect x="92" y="236" width="234" height="36" rx="6" fill="url(#${e}_cu)"/>
      <text x="209" y="258" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">背面 純銅ベースプレート（→ FH32空冷）</text>
      ${t(346,120,336,78,"銅の約4倍の面内熱輸送","熱分解グラファイト k ≈ 1,500 W/m·K","浮上構造の弱点「熱の逃げ場不足」を極薄蛇腹で鮮やかに解決","#334155")}
      ${t(346,210,336,74,"機械的剛性ゼロ近傍","厚さ25μm柔軟シート×4並列蛇腹","6-DOF磁気浮上の微細動作へ機械抵抗を与えない","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"面内熱伝導1,500 W/m·Kの熱分解グラファイト＋極薄銅ラミネート",line2:"4本の蛇腹フレクシャ構造が浮上変位を無抵抗で吸収しつつ除熱"},{label:"撮影メリット",line1:"磁気浮上IBIS＋8K連続撮影時でもセンサー暗電流ノイズ上昇を抑制",line2:"長秒星景撮影時の熱かぶり（アンプグロー）を劇減"},{label:"設計スペック",line1:"46×32mm 柔軟熱橋 / 4並列蛇腹ストラップ",line2:"熱抵抗 < 1.2 K/W（センサー〜銅ベース間）"}]},mirai_fh17_servo_driver_pcb:{badge:"FH17-14",fhTag:s,zone:"pkg",title:"10 kHz 6-DOF 磁気浮上クローズドループ・サーボDSP＆Hブリッジ基板",analogy:"毎秒1万回のスピードで6つのコイルの電流を計算・調整し、宙に浮いたセンサーを1ミクロンもブレさせない超高速制御頭脳です",metric:"10 kHz 6軸PID＋状態空間制御",scaleLabel:"10kHz 6-DOF MAGLEV SERVO DSP + 6-CH H-BRIDGE PCB",accent:"#059669",accentSoft:"#d1fae5",art:()=>`
      <rect x="88" y="114" width="244" height="176" rx="12" fill="#065f46" stroke="#10b981" stroke-width="2"/>
      <rect x="166" y="158" width="88" height="88" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="210" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">6-DOF DSP</text>
      <text x="210" y="216" text-anchor="middle" font-size="8" font-weight="700" fill="#34d399">10 kHz 制御</text>
      ${[106,274].map(e=>[130,186,240].map(i=>`<rect x="${e}" y="${i}" width="40" height="28" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2"/>`).join("")).join("")}
      ${t(352,118,330,78,"6チャネル高効率Hブリッジ","GaN/低Rds(on) MOSFET 100kHz PWM","スイッチング損失を極小化し常時浮上時の発熱を抑制","#059669")}
      ${t(352,208,330,76,"地球自転＋視覚融合フィルタ","カルマンフィルタでIMU＋像面情報を統合","広角10–11段＆望遠OIS協調補正を滑らかに調停","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"10 kHz閉ループサーボDSPが6軸位置センサーとIMU出力を同時演算",line2:"6チャネル低オン抵抗Hブリッジが高精度PWM電流を各コイルへ供給"},{label:"撮影メリット",line1:"歩き撮り動画の大きな揺れからシャッター微振動まで完全制振",line2:"レンズOISとの協調制御で超望遠域でも安定したファインダー像"},{label:"設計スペック",line1:"基板 66×52mm / 6ch Hブリッジ＋24× MLCCフィルタ",line2:"制御ループ遅延 < 100 μs"}]},mirai_fh17_copper_heat_backplate:{badge:"FH17-15",fhTag:s,zone:"cool",title:"背面 C1100 純銅サーマルベースプレート＆FH32空冷接触パッド",analogy:"センサーと浮上コイルとサーボ基板の熱をすべて1枚の純銅板へ集め、隣のFH32超音波MEMS空冷へ確実に逃がす放熱基盤です",metric:"C1100 純銅 · 8条放熱リブ",scaleLabel:"REAR C1100 PURE-COPPER THERMAL BASEPLATE · 68×54mm",accent:"#c26d38",accentSoft:"#ffedd5",art:e=>`
      <rect x="88" y="118" width="244" height="168" rx="14" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="2.2"/>
      ${[0,1,2,3,4,5].map(i=>`<rect x="108" y="${136+i*24}" width="204" height="10" rx="3" fill="#fed7aa" opacity="0.65"/>`).join("")}
      <text x="210" y="210" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">C1100 純銅ベース（k = 398 W/m·K）</text>
      ${t(352,120,330,78,"常時浮上発熱の解決策","コイル発熱＋センサー熱を全面均熱化","ピンクTIMシート経由でサーボ基板と熱密着","#c26d38")}
      ${t(352,210,330,74,"FH32 MEMS空冷へシームレス接続","10–15W機体熱収支の重要放熱ハブ","背面8条リブが機体内部熱パスと広い接触面積を確保","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"純銅C1100 1.15mm厚板＋ピンク高柔軟TIMシート＋背面8条リブ",line2:"磁気浮上機構の課題である連続通電発熱をシステム全体へ拡散"},{label:"撮影メリット",line1:"炎天下での長時間手持ち動画撮影でもIBIS熱保護停止を回避",line2:"センサー温度上昇を抑えて暗所高感度ノイズを極小維持"},{label:"設計スペック",line1:"外形 68×54mm / 純銅厚 1.15mm ＋ TIM 0.55mm",line2:"熱伝導率 398 W/m·K"}]},mirai_fh17_mg_outer_chassis:{badge:"FH17-16",fhTag:s,zone:"pkg",title:"高剛性 CNCマグネシウム外郭フレーム＆3点マウント基準ボス",analogy:"強大な磁石の引き合う力を受け止めながら、レンズマウントとの光軸の平行度をミクロン単位で支える頑丈な外枠です",metric:"AZ91D Mg · 3点基準ボス",scaleLabel:"CNC MAGNESIUM OUTER GIMBAL CHASSIS · 76×64mm",accent:"#475569",accentSoft:"#f1f5f9",art:e=>`
      <rect x="92" y="118" width="234" height="164" rx="16" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.4"/>
      <rect x="118" y="142" width="182" height="116" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
      <circle cx="96" cy="134" r="10" fill="#334155"/><circle cx="322" cy="134" r="10" fill="#334155"/><circle cx="209" cy="284" r="10" fill="#334155"/>
      <text x="209" y="204" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">3点光学基準マウントボス</text>
      ${t(346,120,336,78,"高減衰AZ91Dマグネシウム","アルミ比 30%軽量＋高振動減衰能","10kHzサーボの微小共振を構造体内部で速やかに減衰","#475569")}
      ${t(346,210,336,74,"キネマティック3点支持","3点平面決定でボディ歪みの転写ゼロ","大型望遠レンズ装着時のマウント応力からセンサーを隔離","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"AZ91Dマグネシウム合金の一体CNCフレーム＋3点基準ボス",line2:"前後ハルバッハヨーク間の強い磁気吸引力を変形ゼロで支持"},{label:"撮影メリット",line1:"ボディに荷重が掛かってもセンサーのフランジ平行度が狂わない",line2:"軽量・高減衰で800g級未来ボディの軽快さに貢献"},{label:"設計スペック",line1:"外寸 76×64mm / 深さ 7.6mm / 3点基準マウント耳",line2:"平面直角度公差 < ±5 μm"}]},mirai_fh17_tilt_calibration_shims:{badge:"FH17-17",fhTag:s,zone:"pkg",title:"光軸フランジ平行度 工場3点レーザー校正用 精密真鍮シム＆ばね",analogy:"工場出荷時にレーザーで測りながら3箇所の薄い真鍮スペーサとばねで調整し、レンズとの完璧な平行を作る仕上げ部品です",metric:"工場レーザー校正 ±2 μm",scaleLabel:"3-POINT LASER FLANGE CALIBRATION BRASS SHIMS + SPRINGS",accent:"#eab308",accentSoft:"#fef9c3",art:()=>`
      ${[124,208,292].map((e,i)=>`
        <rect x="${e-22}" y="138" width="44" height="14" rx="4" fill="#eab308" stroke="#a16207" stroke-width="1.6"/>
        <path d="M ${e-14} 160 L ${e+14} 174 L ${e-14} 188 L ${e+14} 202 L ${e-14} 216 L ${e+14} 230" fill="none" stroke="#64748b" stroke-width="4"/>
        <text x="${e}" y="256" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">校正点 #${i+1}</text>
      `).join("")}
      ${t(346,120,336,78,"F1.4時代のアオリ原点保証","工場フランジ平行度 ±2 μm追い込み","50mm F1.4開放の極薄焦点深度でも四隅均質なシャープネス","#a16207")}
      ${t(346,210,336,74,"プリロード予圧ばね機構","バックラッシゼロで長期経年安定","チルト機構の原点（0.000°）を全生涯にわたり正確保持","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"5μm刻みのエッチング真鍮シム＋ステンレス予圧コイルばね×3点",line2:"レーザー干渉計測定に基づき工場で全個体の光軸直角度を校正"},{label:"撮影メリット",line1:"大口径F1.4やメタ光学レンズでも個体差による片ボケを根絶",line2:"±2°微小チルト機能の正確なゼロ基準面を保証"},{label:"設計スペック",line1:"3点トライアド校正座 / 真鍮シム 5μmステップ選定",line2:"フランジバック精度 ±2 μm 以内"}]},mirai_fh17_titanium_mount_bolts:{badge:"FH17-18",fhTag:s,zone:"pkg",title:"非磁性チタン M1.6 精密トルクス固定ボルト ×8＆耐震ブッシュ",analogy:"磁石にくっつかない特殊なチタン製の8本の精密ねじで、強力な磁気回路を乱すことなくユニット全体を締結します",metric:"非磁性Ti M1.6 ×8本",scaleLabel:"8× NON-MAGNETIC TITANIUM M1.6 TORX FASTENERS",accent:"#64748b",accentSoft:"#f1f5f9",art:()=>`
      ${[0,1,2,3].map(e=>`
        <rect x="${104+e*56}" y="138" width="26" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
        <rect x="${111+e*56}" y="154" width="12" height="86" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/>
      `).join("")}
      <text x="206" y="268" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">比透磁率 μ_r ≈ 1.0002（完全非磁性チタンねじ ×8）</text>
      ${t(346,120,336,78,"磁場対称性の厳格保全","鉄系ねじによる磁束偏りをゼロ化","ハルバッハ配列と6軸ホールセンサーの精度を一切乱さない","#475569")}
      ${t(346,210,336,74,"高効率1ドローコール描画","8本精密ボルトを単一InstancedMesh化","緩み止め樹脂コート付で激しい振動環境にも高信頼","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"完全非磁性チタン合金 M1.6トルクス締結具×8本",line2:"周辺ハルバッハ磁場へ寄生磁気力を生じさせず対称性を保持"},{label:"撮影メリット",line1:"磁気浮上サーボのキャリブレーション精度と長期信頼性を担保",line2:"軽量チタン化によりIBISユニット総重量をさらに数グラム削減"},{label:"設計スペック",line1:"M1.6 × 3.8 mm 非磁性チタン / 8本全周均等締結",line2:"ナイロンパッチ緩み止め処理済"}]}};function fe(e){const i=ae[e];return i?L(i):null}const g="FH48 2028統合機 · 87/100点",ne={mirai_fh48_contactless_mount:{badge:"FH48-01",fhTag:g,zone:"pkg",title:"FH34統合：60GHzミリ波＋磁気共振給電・完全無接点IP68チタンマウント",analogy:"壊れたり錆びたりしやすい金属ピンを完全に無くし、サファイア窓越しの60GHz電波とワイヤレス給電でレンズを繋ぐ未来マウントです",metric:"6.25–20 Gbps · 露出ピン 0",scaleLabel:"FH34 CONTACTLESS 60GHz + MAG-RESONANCE IP68 MOUNT",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <circle cx="204" cy="198" r="82" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.4"/>
      <circle cx="204" cy="198" r="62" fill="#ffffff" stroke="#d97706" stroke-width="6"/>
      <rect x="160" y="248" width="88" height="18" rx="5" fill="#06b6d4" stroke="#0369a1" stroke-width="1.6"/>
      <text x="204" y="194" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">無接点Eマウント</text>
      <text x="204" y="212" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">内周：磁気共振給電コイル</text>
      <text x="204" y="261" text-anchor="middle" font-size="8" font-weight="900" fill="#ffffff">60GHz ST60窓</text>
      ${t(316,114,366,84,"従来UARTの最大4,000倍帯域","単体 6.25 Gbps / 複数 10–20 Gbps · 7ns","ST60級ミリ波非接触リンクでレンズ内OIS/AF/メタ情報を即時同期","#0284c7")}
      ${t(316,210,366,80,"腐食・折損ゼロ＆IP68防水","金属露出接点 0（セラミック／サファイア封止）","海辺の潮風や豪雨でもレンズ未認識エラーを根絶","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"60GHz非免許Vバンド無接触通信（ST60級）＋同心円磁気共振給電",line2:"露出金属ピンを全廃しセラミック/サファイア隔壁でIP68密閉"},{label:"撮影メリット",line1:"雨・汗・塩害による接点腐食やピン折損トラブルを完全根絶",line2:"超高速7ns遅延通信でレンズ内電子フィルターやOISと超精密協調"},{label:"設計スペック",line1:"チタンバヨネット外径 Ø57mm / 給電電力 15–25W対応",line2:"移行期は従来ピン互換アダプタで既存Eマウント資産も継続利用可"}]},mirai_fh48_meta_lens_collar:{badge:"FH48-02",fhTag:g,zone:"optic",title:"FH08/FH10統合：超薄メタ光学パンケーキ＆ライトフィールド接続環",analogy:"厚さわずか28mm・180gの超知能メタレンズや、撮影後にピントやボケ味を変えられるライトフィールドレンズを迎え入れる光の入口です",metric:"総重量 約800g（レンズ込）",scaleLabel:"FH08 / FH10 META-OPTICS & LIGHTFIELD INTERFACE COLLAR",accent:"#0f766e",accentSoft:"#ccfbf1",art:e=>`
      <circle cx="204" cy="198" r="82" fill="#1e293b" stroke="#10b981" stroke-width="4"/>
      <circle cx="204" cy="198" r="58" fill="url(#${e}_glass)" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="204" cy="126" r="6" fill="#dc2626"/>
      <text x="204" y="196" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0f172a">28mm メタ光学対応</text>
      <text x="204" y="214" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f766e">550g本体＋250gレンズ≒800g</text>
      ${t(316,114,366,84,"システム総重量 1/3〜1/4革命","従来2.5–3.5kg → 約770〜830g","大口径F1.4や高倍率ズームをポケット級へ圧縮したASI逆設計成果","#0f766e")}
      ${t(316,210,366,80,"FH10 ライトフィールド拡張対応","撮影後のF値・焦点面・視点再構成","物理入射瞳径（エタンデュ保存則）を守り抜く本物の光学進化","#7c3aed")}
    `,cards:[{label:"物理メカニズム",line1:"エタンデュ保存則を遵守しつつASI逆設計メタ光学レンズを直結",line2:"ショートフランジ18mmとAR保護インターフェースで迷光抑制"},{label:"撮影メリット",line1:"本体約550g＋レンズ約250g＝約800gで現行プロ機超えの描写",line2:"一日中首から下げても疲れない新次元の機動力"},{label:"設計スペック",line1:"エメラルドMIRAI識別環＋ルビー装着指標ドット",line2:"FH08 50mm F1.4 / FH10 ライトフィールド両対応"}]},mirai_fh48_cfrp_front_shell:{badge:"FH48-03",fhTag:g,zone:"pkg",title:"FH33/FH36統合：綾織CFRPフロント外装＆常温自己修復グリップ外皮",analogy:"軽くて強い航空機カーボン外装と、小傷が常温で元に戻るしなやかな手形フィットグリップを組み合わせた未来ボディの顔です",metric:"外装軽量化 −35% · 自己修復",scaleLabel:"FH33 TWILL CFRP SHELL + FH36 SELF-HEALING GRIP",accent:"#1e293b",accentSoft:"#f1f5f9",art:()=>`
      <rect x="86" y="122" width="248" height="156" rx="18" fill="#1e293b" stroke="#475569" stroke-width="2.2"/>
      <rect x="88" y="126" width="52" height="148" rx="14" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
      <text x="114" y="204" text-anchor="middle" font-size="8.2" font-weight="800" fill="#34d399">自己修復グリップ</text>
      <circle cx="212" cy="200" r="48" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <rect x="278" y="142" width="44" height="116" rx="6" fill="#334155" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="300" y="202" text-anchor="middle" font-size="7.6" font-weight="900" fill="#e2e8f0">格子透視窓</text>
      ${t(354,118,328,78,"CFRP＋PEO絶縁ガルバニック対策","炭素とチタン間の電食（異種金属腐食）ゼロ","プラズマ電解酸化（PEO）絶縁層で長期耐候性を確保","#1e293b")}
      ${t(354,208,328,76,"FH36 常温自己修復エラストマー","擦り傷の自動回復＆手形適合グリップ","動的共有結合ポリマーにより長年使っても新品の握り心地","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"2×2綾織CFRP（炭素繊維強化樹脂）＋PEO絶縁界面で軽量高剛性",line2:"動的共有結合エラストマー外皮が常温で微細擦り傷を自己修復"},{label:"撮影メリット",line1:"寒冷地でも金属のように手が凍えにくく、かつ圧倒的に軽量",line2:"右側カットアウト窓から内部のASI中空格子チタン骨格を一望"},{label:"設計スペック",line1:"フロント幅 118×74mm / 人間工学ディープグリップ一体成形",line2:"前面電子コマンドダイヤル＋エメラルド識別ライン"}]},mirai_fh48_ti_lattice_skeleton:{badge:"FH48-04",fhTag:g,zone:"pkg",title:"核心①（FH33）：ASIトポロジー最適化×金属AM「中空格子チタン主骨格」",analogy:"鳥の骨のように中が空洞の立体格子を金属3Dプリントで作り、マグネシウムの約2/3の軽さで超望遠レンズにも耐える鉄壁骨格です",metric:"シャーシ質量 −35% · 高剛性",scaleLabel:"FH33 ASI TOPOLOGY HOLLOW-LATTICE TITANIUM SKELETON",accent:"#64748b",accentSoft:"#f1f5f9",art:()=>`
      <rect x="88" y="122" width="244" height="158" rx="12" fill="none" stroke="#64748b" stroke-width="5"/>
      ${[0,1,2,3,4].map(e=>`<line x1="${102+e*44}" y1="126" x2="${146+e*44}" y2="276" stroke="#94a3b8" stroke-width="3"/><line x1="${146+e*44}" y1="126" x2="${102+e*44}" y2="276" stroke="#cbd5e1" stroke-width="3"/>`).join("")}
      <rect x="148" y="158" width="124" height="86" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <text x="210" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">中空格子チタン骨格</text>
      <text x="210" y="216" text-anchor="middle" font-size="8" font-weight="700" fill="#0f766e">ジャイロイド／トラス最適化</text>
      ${t(352,118,330,78,"550g級フルサイズ本体の秘密","従来Mgダイカスト比 シャーシ35%軽量化","荷重経路のみ金属を残すASIトポロジー最適化×金属AM造形","#475569")}
      ${t(352,208,330,76,"内部空間の最大有効活用","中空格子が衝撃吸収と配線経路を兼務","センサー・SoC・空冷・全固体電池を最短距離で高密度収容","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"Ti-6Al-4V粉末レーザー積層造形による中空ジャイロイド／トラス格子",line2:"マウント〜三脚座間の主応力線を最短結節しねじり剛性を向上"},{label:"撮影メリット",line1:"フルサイズ本体約550gの驚異的軽さとプロ機級の耐落下強度を両立",line2:"超望遠レンズ装着時のマウントたわみをミクロン単位で防止"},{label:"設計スペック",line1:"骨格寸法 112×66×24mm / 36本格子ストラット（InstancedMesh）",line2:"FH33 革新性 77点 / 電食防止PEO絶縁界面採用"}]},mirai_fh48_sensor_maglev_core:{badge:"FH48-05",fhTag:g,zone:"active",title:"FH01/02/13/17統合：SPAD／3層RGB＋磁気浮上10段IBIS撮像コア",analogy:"暗闇ISO 400万や光利用率200%超の次世代センサーを磁気で宙に浮かせ、20〜23段の圧倒的ダイナミックレンジを1枚で記録する心臓部です",metric:"20〜23段DR · 10–11段IBIS",scaleLabel:"FH01/02/17 FULL-FRAME STACKED SENSOR + MAGLEV CORE",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
      <rect x="92" y="122" width="234" height="158" rx="14" fill="#334155" stroke="#d97706" stroke-width="3"/>
      <rect x="126" y="148" width="166" height="106" rx="8" fill="#0369a1" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="209" y="196" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">36×24mm 未来センサー</text>
      <text x="209" y="216" text-anchor="middle" font-size="8.2" font-weight="700" fill="#bae6fd">SPAD / 3層RGB / イベント積層</text>
      ${t(346,118,336,78,"物理情報の丸ごと捕獲","20–23段DR・動き軌跡・近中距離3D深度","白飛び・黒つぶれ・ブレという写真の物理失敗を構造的に解消","#0284c7")}
      ${t(346,208,336,76,"地球自転補正＆±2°チルト統合","FH17 磁気浮上IBISへ一体搭載","三脚なしで数秒の手持ち撮影＆シャインプルーフ制御を実現","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"FH01 SPAD・FH02 3層RGB・FH05 22段LOFICの成果を36×24mmへ集約",line2:"FH17ハルバッハ磁気浮上6-DOFジンバルが光軸中央に非接触支持"},{label:"撮影メリット",line1:"肉眼を超える20–23段DRと暗所カラー撮像で撮影チャンスを無限拡大",line2:"露出ミスや微ブレを恐れない新時代の撮像体験"},{label:"設計スペック",line1:"撮像面 36×24mm / 4辺銅コイル＆N52磁気浮上枠一体",line2:"FH39 センサー直結PQC真正性署名連携"}]},mirai_fh48_2nm_soc_mainboard:{badge:"FH48-06",fhTag:g,zone:"pkg",title:"FH20/23/39統合：2nm/A16 GAA＋BSPDN 1,000 TOPS チップレットメイン基板",analogy:"センサーのすぐ裏に直結された頭脳基板。毎秒1,000兆回のAI計算・世界モデル理解・破られない耐量子署名をすべて5〜8Wでこなします",metric:"1,000 TOPS · 5〜8 W枠",scaleLabel:"FH20/23/39 2nm GAA CHIPLET MAINBOARD + PQC ENCLAVE",accent:"#059669",accentSoft:"#d1fae5",art:()=>`
      <rect x="88" y="116" width="244" height="170" rx="12" fill="#065f46" stroke="#10b981" stroke-width="2"/>
      <rect x="108" y="142" width="112" height="112" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="164" y="194" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">2nm/A16 SoC</text>
      <text x="164" y="212" text-anchor="middle" font-size="8" font-weight="700" fill="#34d399">1,000 TOPS</text>
      <rect x="234" y="142" width="80" height="48" rx="6" fill="#d97706"/>
      <text x="274" y="170" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">PQC / PUF</text>
      <rect x="234" y="202" width="80" height="52" rx="6" fill="#0284c7"/>
      <text x="274" y="232" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">光I/O・RAM</text>
      ${t(352,118,330,78,"Neural Physics RAW＋VWM実行","2層物理RAW＋1.58-bit視覚世界モデル","撮影後リライティング・0.5秒予知AF・無ハルシネーション超解像","#059669")}
      ${t(352,208,330,76,"FH39 耐量子C2PA 2.x標準内蔵","静止画・動画すべてへ自動オンダイ署名","AI偽造が氾濫する2028年に「本物の証」を無償提供","#d97706")}
    `,cards:[{label:"物理メカニズム",line1:"2nm/A16 GAA＋BSPDNチップレットSoCをセンサー直後へ超短配線実装",line2:"PQC/PUF耐量子金庫・LPDDR6・光I/Oインターフェースを1枚に集約"},{label:"撮影メリット",line1:"カメラ単体・オフラインで映画級のAI予測AFと物理RAW処理を実行",line2:"背面全面でFH32空冷と熱密着し5〜8W枠で持続フル性能"},{label:"設計スペック",line1:"基板 76×56mm 多層HDI / 持続電力枠 5〜8 W",line2:"FH20(85点)・FH23(88点)・FH39(88点) 三位一体基板"}]},mirai_fh48_mems_cooling_spine:{badge:"FH48-07",fhTag:g,zone:"cool",title:"核心②（FH32）：持続10〜15W対応 IP68水密隔離・超音波MEMS空冷スパイン",analogy:"ファンも軸受けもない厚さ数ミリの超音波シリコン空冷が、メイン基板とセンサーの熱を無音＆IP68完全防水のまま外へ逃がします",metric:"持続 10〜15 W · IP68防水",scaleLabel:"FH32 SUSTAINED 10-15W HERMETIC MEMS COOLING SPINE",accent:"#ea580c",accentSoft:"#ffedd5",art:e=>`
      <rect x="86" y="124" width="234" height="152" rx="14" fill="url(#${e}_cu)" stroke="#c2410c" stroke-width="2.2"/>
      <rect x="108" y="144" width="190" height="112" rx="8" fill="#0f172a" stroke="#34d399" stroke-width="2"/>
      <text x="203" y="194" text-anchor="middle" font-size="10.2" font-weight="900" fill="#34d399">2×3 超音波MEMS空冷</text>
      <text x="203" y="214" text-anchor="middle" font-size="8.4" font-weight="700" fill="#cbd5e1">IP68 無孔SUS隔離隔壁（水没保護）</text>
      ${t(340,118,342,80,"熱力学の厳格クリアリング整合","炎天下8K 20分熱停止 → 持続10–15W連続","受動放熱の物理限界を無音・無振動の固体空冷で突破","#ea580c")}
      ${t(340,210,342,76,"カメラ背面スパイン配置","熱源（センサー＋SoC）の直背へ一括密着","左側面ラビリンス排気口から撮影者の手を避けて排熱","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"ベイパーチャンバー＋無孔レーザー溶接SUS隔壁＋超音波MEMS圧電膜",line2:"空冷湿室と電子乾室を完全遮断しIP68水没耐性と大風量を両立"},{label:"撮影メリット",line1:"真夏の8K/12K動画収録や長時間AI連写でも熱停止リスクを大幅解消",line2:"羽根なし21dBA以下・振動ゼロで内蔵空間マイクにも無影響"},{label:"設計スペック",line1:"銅スパイン 64×44mm / 持続排熱能力 10〜15 W",line2:"FH32 革新性 84点（AirJet Mini Sport級アーキテクチャ）"}]},mirai_fh48_pancake_evf_hump:{badge:"FH48-08",fhTag:g,zone:"optic",title:"FH25/27統合：軍艦部 30,000nit・240Hz True-RGB パンケーキEVF",analogy:"真夏の太陽の下でも肉眼の光学ファインダーより明るく滑らかに見え、240Hzの視線追跡で「見た場所」に即ピントが合う窓です",metric:"30,000 nit · 240Hz 視線AF",scaleLabel:"FH25/27 30,000-NIT PANCAKE EVF PENTAPRISM HUMP",accent:"#334155",accentSoft:"#f1f5f9",art:()=>`
      <rect x="92" y="122" width="234" height="156" rx="22" fill="#1e293b" stroke="#475569" stroke-width="2.2"/>
      <rect x="132" y="150" width="154" height="100" rx="12" fill="#0f766e" stroke="#34d399" stroke-width="2.2"/>
      <text x="209" y="196" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">30,000 nit HDR</text>
      <text x="209" y="216" text-anchor="middle" font-size="8.4" font-weight="700" fill="#d1fae5">240Hz BFI · 3,000万ドット</text>
      ${t(346,118,336,78,"パンケーキ折り返し光学で超小型化","軍艦部出っ張りを最小化し800g筐体へ融合","カラーフィルターレスTrue-RGBタンデムで高効率・高色域","#0f766e")}
      ${t(346,208,336,76,"240Hz 同軸視線追跡AF内蔵","見た瞳・被写体へ瞬時にフォーカスロック","FH28 運動意図先読みUIの要となる超低遅延ビューファインダー","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"3回折り返しパンケーキ光学＋30,000nit True-RGBタンデム発光ダイ",line2:"940nm同軸視線追跡ミラーにより240Hzで撮影者の視線を追尾"},{label:"撮影メリット",line1:"逆光の雪原や白雲でも22段DRのハイライト階調をリアル確認",line2:"240Hz＋黒挿入（BFI）により高速パンでも残像ゼロのOVF感覚"},{label:"設計スペック",line1:"軍艦部 44×21×36mm / 接眼アイカップ一体設計",line2:"FH25 革新性 84点 / 遅延 < 2.5 ms"}]},mirai_fh48_contactless_mishoe:{badge:"FH48-09",fhTag:g,zone:"pkg",title:"FH34統合：完全無接点 60GHzミリ波＋磁気給電 IP68ホットシュー",analogy:"雨で錆びたりストロボの抜き差しで曲がりやすかった21本の極小ピンを全廃した、フラットで頑丈な完全防水アクセサリシューです",metric:"21ピン全廃 · IP68完全防水",scaleLabel:"FH34 CONTACTLESS 60GHz + WIRELESS POWER MI SHOE",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
      <rect x="116" y="128" width="186" height="144" rx="14" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.2"/>
      <rect x="148" y="152" width="122" height="96" rx="10" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
      <text x="209" y="196" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">60GHz＋磁気給電窓</text>
      <text x="209" y="216" text-anchor="middle" font-size="8" font-weight="700" fill="#e0f2fe">露出ピン 0 · フラット封止</text>
      ${t(326,120,356,78,"故障率No.1箇所の構造根絶","現行21ピン極小端子の折損・水没ゼロ","外部デジタルマイク・大型ストロボ・XLRアダプタを高速無接点結合","#0284c7")}
      ${t(326,210,356,74,"最大 6.25 Gbps＋ワイヤレス給電","非圧縮32-bit float多ch音声＆外部モニター直結","シューカバーを付け忘れて豪雨に打たれても浸水ゼロ","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"チタンCレール中央へ60GHz ST60アンテナと磁気共振給電パッドを封止",line2:"物理的電気接点を完全に排除し上部トップカバーの水密性を完成"},{label:"撮影メリット",line1:"過酷な雨天取材でもホットシューからの浸水エラーを完全防止",line2:"高速無線データ結合でデジタル音声・ストロボ高速同調を遅延ゼロ制御"},{label:"設計スペック",line1:"外寸 23×22mm / 通信 6.25 Gbps / 非接触給電 10W+",line2:"FH34 量産民主化モデル（IP68規格）"}]},mirai_fh48_piezo_haptic_dials:{badge:"FH48-10",fhTag:g,zone:"pkg",title:"FH29統合：ピエゾ固定シャッター＆磁気カップリング可変触覚ダイヤル",analogy:"ボディに穴を開けずに磁石の力で回転を読み取り、動画では無音スムース・写真ではカチカチと手応えを変えられる完全防水ダイヤルです",metric:"軸穴 0 · 可変クリック触覚",scaleLabel:"FH29 SOLID-STATE PIEZO + MAGNETIC HAPTIC TOP DIALS",accent:"#0f766e",accentSoft:"#ccfbf1",art:()=>`
      <circle cx="152" cy="196" r="52" fill="#1e293b" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 3"/>
      <text x="152" y="192" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">磁気触覚</text>
      <text x="152" y="208" text-anchor="middle" font-size="8" font-weight="700" fill="#34d399">可変デテント</text>
      <circle cx="268" cy="196" r="38" fill="#0f766e" stroke="#34d399" stroke-width="3"/>
      <text x="268" y="192" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">ピエゾ</text>
      <text x="268" y="208" text-anchor="middle" font-size="7.6" font-weight="700" fill="#d1fae5">半押し/全押し</text>
      ${t(330,118,352,78,"静止画⇄動画で手応えを自在変化","1/3段クリック ↔ 無段階シネマ操作","電磁コイルで回転抵抗とクリック感をリアルタイムに書き換え","#0f766e")}
      ${t(330,208,352,76,"貫通軸穴ゼロのIP68完全防水","ボタン隙間からの砂・塩水侵入を物理遮断","ピエゾ圧電検知で手袋越しでも正確な半押し感触を再現","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"非貫通の磁気カップリング回転検出＋電磁可変デテント（ハプティクス）",line2:"ピエゾ圧電歪み検知シャッターが半押し・全押し圧力を自在カスタム"},{label:"撮影メリット",line1:"ダイヤルのガタつき・チャタリング摩耗・浸水故障を永久追放",line2:"動画モード切替と同時にダイヤルが無音・無段階感触へ自動変化"},{label:"設計スペック",line1:"トップ肩部 40×28mm / 2磁気ダイヤル＋ピエゾシャッター＋REC",line2:"FH29 革新性 79点 / IP68非貫通防水構造"}]},mirai_fh48_assb_battery_pack:{badge:"FH48-11",fhTag:g,zone:"cool",title:"核心③（FH31）：高濃度Si-C半固体／硫化物全固体電池（ASSB・24Wh級）",analogy:"従来の同じ大きさのまま容量1.4倍、15〜20分で80%まで超急速充電でき、燃える液体を一切使わない安全な未来バッテリーです",metric:"20〜24 Wh · 15–20分80%充電",scaleLabel:"FH31 SI-C SEMI-SOLID & SULFIDE ALL-SOLID-STATE BATTERY",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
      <rect x="108" y="114" width="196" height="174" rx="16" fill="#1e293b" stroke="#0284c7" stroke-width="2.4"/>
      ${[0,1,2,3,4].map(e=>`<rect x="124" y="${130+e*28}" width="164" height="20" rx="4" fill="${e%2===0?"#0284c7":"#10b981"}"/>`).join("")}
      <text x="206" y="276" text-anchor="middle" font-size="8.6" font-weight="900" fill="#e0f2fe">バイポーラ全固体セル積層（900 Wh/L級）</text>
      ${t(326,114,356,84,"NP-FZ100同寸で最大1.45倍容量","現行16.4 Wh → 約20〜24 Wh（800–900 Wh/L）","持続10–15Wの未来カメラを1.5〜2時間超フル稼働させる心臓","#0284c7")}
      ${t(326,210,356,80,"3C〜4C 超急速充電＆不燃安全","15〜20分で80%回復（USB-PD 65–100W）","可燃性電解液ゼロで真夏の高温ロケ・航空輸送の熱暴走リスク劇減","#059669")}
    `,cards:[{label:"物理メカニズム",line1:"第1段：高濃度Si-C半固体（800Wh/L）→ 第2段：硫化物ASSB（900Wh/L超）",line2:"固体電解質によるデンドライト抑止とバイポーラ積層で高電圧低抵抗化"},{label:"撮影メリット",line1:"休憩15〜20分のUSB-PD充電でほぼ満タン復帰、予備電池携行を半減",line2:"極寒地・炎天下でも安全性と出力安定性が劇的に向上"},{label:"設計スペック",line1:"右グリップ内蔵 20×52×28mm / 容量 20〜24 Wh",line2:"FH31 革新性 82点 / 金4ピン大電流急速充電端子"}]},mirai_fh48_cfexpress_mram_bay:{badge:"FH48-12",fhTag:g,zone:"pkg",title:"FH37統合：PCIe 5.0/6.0 CFexpress（7〜10 GB/s）＋不揮発STT-MRAMベイ",analogy:"毎秒7〜10GBという桁違いの速さで12K RAWを書き込み、万一バッテリーが抜けても直前の写真を磁石の記憶（MRAM）で守る記録庫です",metric:"7–10 GB/s · 電源断保護MRAM",scaleLabel:"FH37 PCIE 5.0/6.0 CFEXPRESS + NON-VOLATILE STT-MRAM",accent:"#d97706",accentSoft:"#fef3c7",art:()=>`
      <rect x="92" y="122" width="124" height="156" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2.2"/>
      <text x="154" y="192" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">CFexpress 5.0</text>
      <text x="154" y="212" text-anchor="middle" font-size="8.4" font-weight="700" fill="#34d399">400層CBA NAND</text>
      <rect x="230" y="148" width="96" height="104" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2.2"/>
      <text x="278" y="194" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fbbf24">STT-MRAM</text>
      <text x="278" y="214" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fde68a">128–512MB 不揮発</text>
      ${t(346,118,336,78,"PCIeレーン物理帯域厳密整合","Type B(x2): 7 GB/s（Gen6で10–14 GB/s）","Type A(x1)も3.5 GB/s超へ倍増し120fps無限連写を解放","#d97706")}
      ${t(346,208,336,76,"スピントロニクス緊急退避キャッシュ","突然の電池断・カード抜去でもデータ無損","ファイル管理領域と直前フレームを不揮発磁気トンネル接合へ即退避","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"332〜400層CBA 3D NAND＋PCIe 5.0/6.0コントローラによる超高速書込",line2:"不揮発STT-MRAM（128–512MB）が揮発DRAMの弱点である停電破損を保護"},{label:"撮影メリット",line1:"8K/12K RAW・120fps連写でもバッファ詰まりゼロでシャッターが止まらない",line2:"報道・ウェディング現場での致命的なカードファイル破損事故を根絶"},{label:"設計スペック",line1:"デュアルシールドベイ / Type B 6.8–7.2 GB/s（Gen6 10+ GB/s）",line2:"FH37 革新性 84点 / VPG Profile 5.0 準拠"}]},mirai_fh48_wifi8_ntn_antenna:{badge:"FH48-13",fhTag:g,zone:"pkg",title:"FH38統合：Wi-Fi 8（802.11bn）＋3GPP Rel-19低軌道衛星（NTN）複合アンテナ",analogy:"競技場では1秒でRAWをクラウドへ送り、携帯の電波が一切届かないヒマラヤや砂漠でも宇宙の衛星へ直接写真を飛ばすアンテナです",metric:"Wi-Fi 8 + 衛星NTN直接発信",scaleLabel:"FH38 WI-FI 8 (802.11bn) + 3GPP REL-19 LEO NTN ANTENNA",accent:"#eab308",accentSoft:"#fef9c3",art:()=>`
      <rect x="92" y="124" width="234" height="154" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
      ${[0,1].map(e=>[0,1,2,3].map(i=>`<rect x="${112+i*50}" y="${144+e*62}" width="38" height="48" rx="5" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>`).join("")).join("")}
      <text x="209" y="266" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">4×2 金フェーズドアレイ衛星パッチ＆Wi-Fi 8</text>
      ${t(346,118,336,78,"Wi-Fi 8（802.11bn）超高信頼伝送","混雑スタジアムでもRAW 1秒同期","マルチAP協調と超低遅延化で報道現場の無線詰まりを打破","#a16207")}
      ${t(346,208,336,76,"3GPP Rel-19 低軌道衛星（NTN）","圏外ゼロ・極地からプロキシ数秒発信","CFRP非導電セラミック窓直下に配置し衛星リンクバジェットを確保","#0284c7")}
    `,cards:[{label:"物理メカニズム",line1:"電波を通すアルミナセラミック上肩部窓＋4×2金パッチフェーズドアレイ",line2:"Wi-Fi 8（マルチAP協調）と3GPP Release 19 LEO NTN衛星通信を統合"},{label:"撮影メリット",line1:"撮った瞬間にC2PA耐量子署名済み写真が編集部・クラウドへ到達",line2:"山岳・海洋・災害現場でも圏外を気にせず即時発信・緊急連絡可能"},{label:"設計スペック",line1:"左肩セラミックレドーム 28×26mm / 8素子パッチアレイ",line2:"FH38 革新性 84点 / 衛星プロキシ即時伝送対応"}]},mirai_fh48_spatial_mic_array:{badge:"FH48-14",fhTag:g,zone:"optic",title:"FH40統合：静電容量＋無膜光干渉MEMS ハイブリッド4カプセル空間マイク",analogy:"ささやき声は超低ノイズで、ジェット機やライブの爆音は「レーザーの干渉」で歪みゼロに録り、AIがピントの合った人だけ声を引き上げます",metric:"150+ dB SPL 無歪み · AI連動",scaleLabel:"FH40 CAPACITIVE + OPTICAL-MEMS 4-MIC SPATIAL ARRAY",accent:"#d97706",accentSoft:"#fef3c7",art:e=>`
      <rect x="88" y="156" width="244" height="72" rx="16" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.2"/>
      ${[126,180,236,290].map((i,l)=>`
        <circle cx="${i}" cy="192" r="18" fill="${l%2===0?"#eab308":"#0284c7"}" stroke="#0f172a" stroke-width="1.8"/>
        <text x="${i}" y="196" text-anchor="middle" font-size="8" font-weight="900" fill="#ffffff">${l%2===0?"静電":"光MEMS"}</text>
      `).join("")}
      <text x="210" y="256" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">4基ハイブリッド配列 → 視聴覚AI焦点連動ビームフォーミング</text>
      ${t(352,118,330,78,"膜なし光干渉MEMSの衝撃","爆音150dBでも物理音割れゼロ","静電容量MEMS（極静寂）と光MEMS（爆音）をシームレス合成","#d97706")}
      ${t(352,208,330,76,"映像AF・深度と連動する空間集音","ピントの合った話者の声だけを立体抽出","外部ガンマイク無しでプロ級インタビュー・ライブ収録を実現","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"超低ノイズ静電容量MEMS×2＋無膜光干渉（レーザー）MEMS×2",line2:"映像のAF対象・dToF距離情報と連動した視聴覚AIビームフォーミング"},{label:"撮影メリット",line1:"ささやき声からロックフェス・モータースポーツ爆音まで1台で完璧収録",line2:"FH32無音空冷と組み合わさり、内蔵マイクの収録品位が劇的向上"},{label:"設計スペック",line1:"軍艦部前面 38×5.2mm 4カプセルチタンバー",line2:"FH40 革新性 76点 / 32-bit float空間音声対応"}]},mirai_fh48_io_usb4_optical_port:{badge:"FH48-15",fhTag:g,zone:"pkg",title:"左側面 IP68防水 USB4 v2（80Gbps）＋光ファイバー外部I/Oブロック",analogy:"USB4の超高速ケーブルに加えて、シネマ用光ファイバーも直接差せる、雨天でも安心のフル装備インターフェース棟です",metric:"USB4 v2 80Gbps + CPO光出力",scaleLabel:"IP68 USB4 V2 (80Gbps) + HDMI 2.1B + OPTICAL CPO PORT",accent:"#0891b2",accentSoft:"#cffafe",art:()=>`
      <rect x="136" y="114" width="142" height="176" rx="16" fill="#1e293b" stroke="#475569" stroke-width="2.2"/>
      <rect x="166" y="130" width="82" height="22" rx="9" fill="#cbd5e1"/><text x="207" y="145" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">USB4 v2 (80G)</text>
      <rect x="166" y="164" width="82" height="22" rx="9" fill="#cbd5e1"/><text x="207" y="179" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">PD 100W 充電</text>
      <rect x="166" y="198" width="82" height="22" rx="4" fill="#94a3b8"/><text x="207" y="213" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">HDMI 2.1b</text>
      <circle cx="207" cy="256" r="19" fill="#06b6d4" stroke="#cffafe" stroke-width="2"/><text x="207" y="260" text-anchor="middle" font-size="8" font-weight="900" fill="#ffffff">光CPO</text>
      ${t(306,118,376,78,"80 Gbps＋100W超急速給電","FH31全固体電池を15–20分で80%充電","外部SSDダイレクト12K RAW収録＆テザー撮影をケーブル1本で完結","#0891b2")}
      ${t(306,208,376,76,"FH21 分離シネマ光出力ポート","長距離無損失 100+ Gbps 光ファイバー直結","放送・映画セットのリモートヘッド運用へ即座に対応","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"デュアルUSB4 v2（80Gbps・PD 100W）＋HDMI 2.1b＋光CPO端子",line2:"端子内部防水Oリング＆ステンレス補強枠によるIP68耐候設計"},{label:"撮影メリット",line1:"PCや外部レコーダーへの12K RAW転送が瞬時に完了",line2:"モバイルバッテリーからの100W急速給電で現場充電を革命化"},{label:"設計スペック",line1:"左側面タワー 7.5×48×22mm / 非接触光フェルール内蔵",line2:"タイムコード同期・外部ゲンロック対応"}]},mirai_fh48_rear_3d_display:{badge:"FH48-16",fhTag:g,zone:"optic",title:"FH26/30統合：青色PHOLED高輝度＋メタサーフェス裸眼3D背面液晶",analogy:"真夏の直射日光下でもくっきり見え、しかもメガネ無しで撮影直後の立体空間（ライトフィールド）を100度の広視野で覗き込める背面画面です",metric:"直射日光HDR · 100°裸眼3D",scaleLabel:"FH26 BLUE-PHOLED + FH30 METASURFACE NAKED-EYE 3D SCREEN",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
      <rect x="88" y="122" width="244" height="156" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/>
      <rect x="102" y="136" width="216" height="128" rx="8" fill="#0c4a6e"/>
      <text x="210" y="182" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">青色PHOLED ＋ 裸眼3D</text>
      <text x="210" y="204" text-anchor="middle" font-size="8.6" font-weight="700" fill="#34d399">C2PA PQC · 11.8W/15W · 22段DR</text>
      <text x="210" y="228" text-anchor="middle" font-size="8" font-weight="700" fill="#bae6fd">2D通常表示は解像劣化ゼロで瞬時切替</text>
      ${t(352,118,330,78,"FH26 青色リン光PHOLED＋LTPO","発光効率4倍で直射日光下HDR＆超省電力","1–120Hz可変リフレッシュで待機電力を極小化","#0284c7")}
      ${t(352,208,330,76,"FH30 メタサーフェス100°裸眼3D","複数人で同時に立体プレビュー確認可能","3D深度・ライトフィールドの立体感を現場で即座にジャッジ","#7c3aed")}
    `,cards:[{label:"物理メカニズム",line1:"高効率青色PHOLEDタンデム＋LTPO背面駆動＋切替式メタ光学指向層",line2:"通常2D撮影時は解像劣化ゼロ、再生時は100°広視野裸眼3Dへ切替"},{label:"撮影メリット",line1:"真夏の屋外でもフード無しで22段HDR階調とピントを正確確認",line2:"空間写真・近中距離3D深度の立体奥行きをメガネ無しで即チェック"},{label:"設計スペック",line1:"3.2型 76×52×3.0mm チタン枠＋2軸バリアングルヒンジ",line2:"FH26(78点)・FH30(82点) 統合ディスプレイ"}]},mirai_fh48_rear_cfrp_shell:{badge:"FH48-17",fhTag:g,zone:"pkg",title:"背面 CFRP防塵防滴リアカバー＆ピエゾ密閉マルチセレクタ操作群",analogy:"カメラの背中をぐるっと1周の防水ゴムで密閉し、親指で操るジョイスティックやホイールも隙間ゼロの未来感圧構造に仕上げた背面装甲です",metric:"全周IP68 EPDM · ピエゾ操作",scaleLabel:"REAR CFRP WEATHER-SEALED SHELL + PIEZO THUMB CONTROLS",accent:"#475569",accentSoft:"#f1f5f9",art:()=>`
      <rect x="88" y="122" width="244" height="156" rx="16" fill="#1e293b" stroke="#10b981" stroke-width="2.4"/>
      <rect x="104" y="138" width="144" height="124" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/>
      <text x="176" y="204" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">3D液晶収容ポケット</text>
      <circle cx="288" cy="170" r="14" fill="#10b981"/>
      <circle cx="288" cy="226" r="24" fill="#334155" stroke="#cbd5e1" stroke-width="2"/>
      <text x="288" y="230" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">ホイール</text>
      ${t(352,118,330,78,"エルゴノミクス親指集中配置","右手親指だけでジョイスティック＆ホイール操作","FH29ピエゾ非貫通構造で背面の防水弱点を完全克服","#475569")}
      ${t(352,208,330,76,"全周切れ目ないEPDM防塵防滴","IP68耐候シームが内部ドライ電子室を死守","豪雨・砂嵐・極地取材でも安心してシャッターを切り続けられる","#0f766e")}
    `,cards:[{label:"物理メカニズム",line1:"CFRP背面カバー＋全周一体成形EPDM防水ガスケット",line2:"右手親指側のジョイスティック＆背面ホイールを磁気・ピエゾ非貫通化"},{label:"撮影メリット",line1:"液晶を閉じた際にボディと完全にツライチになる薄型保護構造",line2:"過酷な屋外環境下でもボタンの固着や浸水を徹底防御"},{label:"設計スペック",line1:"外寸 118×74×5.4mm / 液晶収納凹部 74×50mm",line2:"IP68準拠耐候シーム＋エメラルドAF-ONジョイスティック"}]},mirai_fh48_titanium_baseplate:{badge:"FH48-18",fhTag:g,zone:"pkg",title:"底面 CNCチタン三脚ベースプレート（アルカスイス直結溝＆電池防水蓋）",analogy:"別途プレートを買い足さずにそのまま三脚へガッチリ装着でき、底面から全固体電池を素早く交換できる高剛性チタンの土台です",metric:"アルカスイス直結 · 総質量800g",scaleLabel:"CNC TITANIUM ARCA-SWISS BASEPLATE + IP68 BATTERY DOOR",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
      <rect x="86" y="138" width="248" height="122" rx="18" fill="url(#${e}_si)" stroke="#475569" stroke-width="2.2"/>
      <rect x="164" y="152" width="112" height="94" rx="8" fill="#1e293b" stroke="#0f766e" stroke-width="2"/>
      <circle cx="220" cy="199" r="14" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <text x="220" y="236" text-anchor="middle" font-size="8" font-weight="900" fill="#34d399">アルカスイス溝一体</text>
      <rect x="98" y="156" width="52" height="86" rx="8" fill="#334155" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="124" y="203" text-anchor="middle" font-size="7.8" font-weight="900" fill="#bae6fd">ASSB蓋</text>
      ${t(352,118,330,78,"2028年12月到達点の総決算","約770〜830g（本体550g＋レンズ250g）","30〜50万円帯の民主化価格で全48技術の結晶をすべての人へ","#0f766e")}
      ${t(352,208,330,76,"光軸直下の高剛性三脚基準",'アルカスイス直結＋1/4"-20ステンレス座',"中空格子チタン骨格と10本ボルトで直結しブレゼロ固定","#475569")}
    `,cards:[{label:"物理メカニズム",line1:"CNC削り出しチタン底板へアルカスイス互換ダブテール溝を一体加工",line2:"10本ステンレス締結具で中空格子チタン骨格と一体化し剛性基準を形成"},{label:"撮影メリット",line1:"クイックリリースプレート不要で軽量化＆三脚装着時のズレを根絶",line2:"IP68ラッチ式底面蓋から24Wh全固体電池を数秒でワンタッチ交換"},{label:"設計スペック",line1:'底板 120×44×4.6mm / 光軸直下 1/4"-20 ステンレス三脚座',line2:"FH48 革新性 87点（2028年ポスト・カメラ統合機）"}]}};function oe(e){const i=ne[e];return i?L(i):null}function ce(e){return Q(e)??Y(e)??J(e)??ee(e)??ie(e)??re(e)??fe(e)??oe(e)}export{ce as renderMiraiHdSchematicSvg};
