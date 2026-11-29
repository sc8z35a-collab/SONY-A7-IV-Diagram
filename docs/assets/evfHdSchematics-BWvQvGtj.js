const k="'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', system-ui, -apple-system, sans-serif";function i(l){const t=l.badge.toLowerCase(),[e,r,o]=l.cards,x=(h,s,d,c)=>{const y=h.accent||c;return`
      <g transform="translate(${s}, 356)">
        <rect x="0" y="0" width="222" height="102" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <rect x="0" y="0" width="222" height="27" rx="10" fill="${y}" fill-opacity="0.10"/>
        <rect x="0" y="18" width="222" height="9" fill="${y}" fill-opacity="0.10"/>
        <line x1="0" y1="27" x2="222" y2="27" stroke="${y}" stroke-opacity="0.22" stroke-width="1"/>
        <text x="10" y="18.5" font-size="11.2" font-weight="800" fill="${y}">${d} ${h.label}</text>
        <text x="10" y="54" font-size="10.2" font-weight="600" fill="#1e293b">${h.line1}</text>
        <text x="10" y="76" font-size="10.2" font-weight="600" fill="#334155">${h.line2}</text>
      </g>`};return`<svg class="evf-hd-svg" data-evf-hd="1" viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" style="font-family:${k};">
  <defs>
    <!-- Subtle engineering drafting grid -->
    <pattern id="${t}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="0.65" opacity="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <!-- Cross-section 45° metal hatching -->
    <pattern id="${t}-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.4" opacity="0.38"/>
    </pattern>
    <pattern id="${t}-hatchBlue" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#0284c7" stroke-width="1.3" opacity="0.28"/>
    </pattern>
    <!-- Fine woven stainless mesh -->
    <pattern id="${t}-mesh" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="#cbd5e1"/>
      <path d="M 0 3 L 6 3 M 3 0 L 3 6" stroke="#64748b" stroke-width="1.2"/>
    </pattern>
    <!-- Porous sponge / foam dots -->
    <pattern id="${t}-foam" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="#334155"/>
      <circle cx="2" cy="2" r="1.1" fill="#475569"/>
      <circle cx="5.5" cy="5.5" r="0.9" fill="#1e293b"/>
    </pattern>
    <!-- Optical glass gradients -->
    <linearGradient id="${t}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
      <stop offset="45%" stop-color="#7dd3fc" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="${t}-glassEd" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ccfbf1" stop-opacity="0.92"/>
      <stop offset="50%" stop-color="#5eead4" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0d9488" stop-opacity="0.65"/>
    </linearGradient>
    <linearGradient id="${t}-ar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a855f7"/>
      <stop offset="35%" stop-color="#06b6d4"/>
      <stop offset="70%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <!-- Realistic metallic & material gradients -->
    <linearGradient id="${t}-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="35%" stop-color="#cbd5e1"/>
      <stop offset="70%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
    <linearGradient id="${t}-brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="40%" stop-color="#eab308"/>
      <stop offset="85%" stop-color="#a16207"/>
      <stop offset="100%" stop-color="#713f12"/>
    </linearGradient>
    <linearGradient id="${t}-copper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="45%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${t}-mg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="${t}-rubber" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3f4654"/>
      <stop offset="50%" stop-color="#272c36"/>
      <stop offset="100%" stop-color="#14171f"/>
    </linearGradient>
    <linearGradient id="${t}-kapton" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
    <linearGradient id="${t}-pcb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="55%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
    <linearGradient id="${t}-oled" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="35%" stop-color="#818cf8"/>
      <stop offset="70%" stop-color="#f472b6"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
    <radialGradient id="${t}-irGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fb7185" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="#e11d48" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#e11d48" stop-opacity="0"/>
    </radialGradient>
    <filter id="${t}-sh" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="0.14"/>
    </filter>
    <!-- Crisp vector arrowheads -->
    <marker id="${t}-arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="${t}-arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="${t}-arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="${t}-arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#059669"/>
    </marker>
    <marker id="${t}-arrPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed"/>
    </marker>
    <marker id="${t}-arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569"/>
    </marker>
    ${l.defsExtra||""}
  </defs>

  <!-- Outer museum infographic poster background -->
  <rect x="0" y="0" width="720" height="470" rx="14" fill="#f8fafc"/>

  <!-- Zone 1: Editorial Header Banner -->
  <rect x="12" y="10" width="696" height="50" rx="11" fill="${l.accentSoft}" stroke="${l.accent}" stroke-opacity="0.32" stroke-width="1.2"/>
  <rect x="20" y="18" width="48" height="34" rx="8" fill="${l.accent}"/>
  <text x="44" y="40" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="0.03em">${l.badge}</text>
  <text x="78" y="33" font-size="14.5" font-weight="800" fill="#0f172a">${l.title}</text>
  <g transform="translate(78, 40)">
    <text x="0" y="12" font-size="11.2" font-weight="700" fill="${l.accent}">💡 たとえると：${l.analogy}</text>
  </g>

  <!-- Zone 2: Ultra-HD Technical Illustration Artboard (696 x 278) -->
  <rect x="12" y="68" width="696" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <rect x="13" y="69" width="694" height="276" rx="11" fill="url(#${t}-grid)"/>
  ${l.body}

  <!-- Zone 3: 3-Column Beginner Summary Cards -->
  ${x(e,12,"🔍",l.accent)}
  ${x(r,249,"⚙️","#0284c7")}
  ${x(o,486,"📸","#059669")}
</svg>`}function w(l,t,e=1,r=!0,o="撮影者の目"){return`
    <g transform="translate(${l}, ${t}) scale(${(r?1:-1)*e}, ${e})">
      <!-- Sclera eyeball -->
      <circle cx="0" cy="0" r="30" fill="#fffbeb" stroke="#64748b" stroke-width="2"/>
      <!-- Retina inner curve -->
      <path d="M -25 -13 A 27 27 0 0 0 -25 13" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <!-- Cornea bulge on facing side -->
      <path d="M 24 -16 Q 38 0 24 16" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
      <!-- Iris top & bottom -->
      <rect x="21" y="-14" width="4.5" height="9" rx="2" fill="#475569"/>
      <rect x="21" y="5" width="4.5" height="9" rx="2" fill="#475569"/>
      <!-- Pupil gap -->
      <rect x="22" y="-5" width="3" height="10" fill="#0f172a"/>
      <!-- Crystalline lens -->
      <ellipse cx="14" cy="0" rx="5" ry="12" fill="#bae6fd" fill-opacity="0.75" stroke="#0284c7" stroke-width="1.3"/>
      <!-- Eyelid curves -->
      <path d="M 10 -32 Q 30 -28 36 -14" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <path d="M 10 32 Q 30 28 36 14" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${o?`<text x="${l}" y="${t+44*e}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${o}</text>`:""}`}function n(l,t,e,r,o,x,h="",s="#0f172a",d="start"){const c=d==="end"?e+12:d==="middle"?e:e-12,y=d==="end"?e-2:d==="middle"?e:e+2;return`
    <g>
      <polyline points="${l},${t} ${c},${r}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${l},${t} ${c},${r}" fill="none" stroke="${s}" stroke-width="1.5" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${l}" cy="${t}" r="3.4" fill="${s}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${c}" cy="${r}" r="9.5" fill="${s}" stroke="#ffffff" stroke-width="1.8"/>
      <text x="${c}" y="${r+3.8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${o}</text>
      <text x="${y}" y="${r+(h?-1:4)}" text-anchor="${d}" font-size="11.5" font-weight="800" fill="#0f172a">${x}</text>
      ${h?`<text x="${y}" y="${r+13}" text-anchor="${d}" font-size="10" font-weight="600" fill="#475569">${h}</text>`:""}
    </g>`}function f(l,t,e,r,o){const x=o?"#dcfce7":"#ffe4e6",h=o?"#16a34a":"#e11d48",s=o?"#14532d":"#881337",d=o?"✅":"❌";return`
    <g transform="translate(${l}, ${t})">
      <rect x="0" y="0" width="${e}" height="24" rx="12" fill="${x}" stroke="${h}" stroke-width="1.4"/>
      <text x="${e/2}" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="${s}">${d} ${r}</text>
    </g>`}function a(l,t,e=1,r="#38bdf8"){return`
    <g transform="translate(${l}, ${t}) scale(${e})">
      <path d="M 0 -10 C 6 -2 8 3 8 6 A 8 8 0 1 1 -8 6 C -8 3 -6 -2 0 -10 Z" fill="${r}" stroke="#0284c7" stroke-width="1.4"/>
      <path d="M -3 4 A 4 4 0 0 0 0 9" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
    </g>`}function g(l,t,e=11){const r=[];for(let o=0;o<8;o++){const x=o*Math.PI/4,h=Math.cos(x)*(e+3),s=Math.sin(x)*(e+3),d=Math.cos(x)*(e+8),c=Math.sin(x)*(e+8);r.push(`<line x1="${h.toFixed(1)}" y1="${s.toFixed(1)}" x2="${d.toFixed(1)}" y2="${c.toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>`)}return`
    <g transform="translate(${l}, ${t})">
      ${r.join("")}
      <circle cx="0" cy="0" r="${e}" fill="#fde047" stroke="#ea580c" stroke-width="1.8"/>
    </g>`}function m(l,t,e,r,o,x="#0284c7",h=""){const s=h||`loupe-${Math.round(l)}-${Math.round(t)}`;return`
    <g>
      <defs>
        <clipPath id="${s}"><circle cx="${l}" cy="${t}" r="${e-2}"/></clipPath>
      </defs>
      <circle cx="${l}" cy="${t}" r="${e}" fill="#ffffff" stroke="${x}" stroke-width="3"/>
      <g clip-path="url(#${s})">
        ${o}
      </g>
      <circle cx="${l}" cy="${t}" r="${e}" fill="none" stroke="${x}" stroke-width="3"/>
      <rect x="${l-81}" y="${t+e-9}" width="162" height="20" rx="10" fill="${x}"/>
      <text x="${l}" y="${t+e+5}" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">🔍 ${r}</text>
    </g>`}function b(l){switch(l){case"evf_eyecup":return i({badge:"E01",title:"エルゴノミック遮光アイカップ ＆ クイックロック基部",analogy:"強い日差しを遮る「専用サンバイザー＆柔らかクッション」",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- Ambient sunlight top-left blocked by sun visor brow -->
          ${g(78,108,12)}
          <line x1="94" y1="118" x2="188" y2="148" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#e01-arrAmber)"/>
          <line x1="188" y1="148" x2="140" y2="112" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#e01-arrRed)"/>
          <text x="148" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">横からの太陽光をブロック！</text>

          <!-- Human eye with eyeglasses symbol at 25mm high eyepoint -->
          ${w(82,224,1,!0,"撮影者の目")}
          <!-- Eyeglasses lens icon between eye and eyecup -->
          <rect x="138" y="188" width="9" height="70" rx="4" fill="url(#e01-glass)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="142" y="180" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">メガネOK</text>

          <!-- 25mm high-eyepoint dimension arrow -->
          <line x1="126" y1="322" x2="294" y2="322" stroke="#0284c7" stroke-width="1.8" marker-start="url(#e01-arrBlue)" marker-end="url(#e01-arrBlue)"/>
          <rect x="164" y="311" width="94" height="20" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <text x="211" y="325" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">余裕の約25mm</text>

          <!-- Sculpted rubber eyecup cutaway (top & bottom walls + upper sun-visor brow + stepped baffles) -->
          <path d="M 188 148 Q 204 128 242 134 L 310 134 L 310 162 L 244 162 L 236 170 L 222 170 L 214 178 L 194 178 Z" fill="url(#e01-rubber)" stroke="#0f172a" stroke-width="1.6" filter="url(#e01-sh)"/>
          <path d="M 194 270 L 214 270 L 222 278 L 236 278 L 244 286 L 310 286 L 310 310 L 236 310 Q 202 310 192 288 Z" fill="url(#e01-rubber)" stroke="#0f172a" stroke-width="1.6" filter="url(#e01-sh)"/>

          <!-- Quick-lock rigid bayonet base plate -->
          <rect x="308" y="130" width="24" height="184" rx="4" fill="url(#e01-mg)" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="314" y="142" width="12" height="160" rx="2" fill="#e0f2fe" opacity="0.22"/>

          <!-- Eyepiece optical window & 41° FoV cone -->
          <rect x="334" y="164" width="14" height="118" rx="3" fill="url(#e01-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <polygon points="122,224 334,172 334,274" fill="#38bdf8" fill-opacity="0.14"/>
          <line x1="122" y1="224" x2="334" y2="174" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="122" y1="224" x2="334" y2="272" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="274" y="228" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">広い視野 41°</text>

          <!-- Right-side detail panel: Ergonomic benefits & callouts -->
          <rect x="404" y="88" width="284" height="238" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="420" y="112" font-size="12.5" font-weight="800" fill="#0f172a">構造のポイント（断面解説）</text>
          ${n(228,146,434,142,1,"上部サンバイザー庇（ひさし）","真上からの強い日差しをカット","#ea580c")}
          ${n(230,174,434,188,2,"内面の段々（迷光バッフル）","斜め光を暗黒の段差で吸収","#334155")}
          ${n(202,286,434,234,3,"低硬度フルオロシリコンゴム","皮脂に強く・眼鏡を傷つけない","#0284c7")}
          ${n(320,290,434,280,4,"クイックロック基部（2点爪）","カバンで外れずワンタッチ交換","#059669")}
        `,cards:[{label:"なにをする部品？",line1:"目の周りをすっぽり覆い、",line2:"外光を遮って画面を見やすくする"},{label:"スゴい工夫・秘密",line1:"内側の段差＋柔らかいシリコンで",line2:"約25mm離れても四隅までくっきり"},{label:"撮影でどう嬉しい？",line1:"真夏の晴天やメガネ装着時でも",line2:"暗室のように鮮やかにピント確認！"}]});case"evf_eyecup_latch":return i({badge:"E02",title:"アイカップ クイックリリース・ステンレス双葉ロック爪",analogy:"左右から指でつまんで外す「スーツケースの安全バックル」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Front mechanical view of twin leaf lock claws + springs -->
          <rect x="28" y="84" width="320" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="188" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">正面から見た「左右対称ロック機構」</text>

          <!-- Stainless dovetail subframe -->
          <rect x="86" y="120" width="204" height="154" rx="14" fill="url(#e02-steel)" stroke="#475569" stroke-width="2" filter="url(#e02-sh)"/>
          <rect x="114" y="142" width="148" height="110" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="188" y="202" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">接眼窓開口</text>

          <!-- Left & right stainless lock claws engaging notches -->
          <path d="M 60 176 L 94 176 L 106 196 L 94 216 L 60 216 Z" fill="url(#e02-steel)" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 316 176 L 282 176 L 270 196 L 282 216 L 316 216 Z" fill="url(#e02-steel)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Compression coil springs pushing claws outward -->
          <path d="M 96 196 L 100 189 L 104 203 L 108 189 L 112 203" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 280 196 L 276 189 L 272 203 L 268 189 L 264 203" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Finger pinch arrows -->
          <line x1="34" y1="196" x2="56" y2="196" stroke="#0284c7" stroke-width="2.8" marker-end="url(#e02-arrBlue)"/>
          <line x1="342" y1="196" x2="320" y2="196" stroke="#0284c7" stroke-width="2.8" marker-end="url(#e02-arrBlue)"/>
          <text x="58" y="236" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">指で押す→</text>
          <text x="318" y="236" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">←指で押す</text>

          <!-- Upward slide release arrow -->
          <line x1="188" y1="296" x2="188" y2="278" stroke="#059669" stroke-width="2.6" marker-end="url(#e02-arrGreen)"/>
          <text x="188" y="316" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">両方押した時だけ上にスライド脱着</text>

          <!-- Right: Locked vs Unlocked comparison -->
          <rect x="366" y="84" width="326" height="118" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(380,94,178,"バッグで片側が擦れても…",!1)}
          <text x="382" y="142" font-size="12" font-weight="800" fill="#881337">🔒 保持力 18N（約1.8kg）超でロック！</text>
          <text x="382" y="164" font-size="11" font-weight="600" fill="#475569">片側だけ引っ掛かっても反対側の爪と圧縮バネが</text>
          <text x="382" y="184" font-size="11" font-weight="600" fill="#475569">しっかり噛み合い、移動中の紛失を防止します。</text>

          <rect x="366" y="214" width="326" height="118" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(380,224,196,"左右同時に押すと瞬時に交換",!0)}
          <text x="382" y="272" font-size="12" font-weight="800" fill="#14532d">✨ 撮影現場で工具いらず 2秒交換！</text>
          <text x="382" y="294" font-size="11" font-weight="600" fill="#334155">標準カップ ↔ 屋外用の大型ディープ遮光カップを</text>
          <text x="382" y="314" font-size="11" font-weight="600" fill="#334155">SUS304アリ溝レールに沿ってカチッと着脱。</text>
        `,cards:[{label:"なにをする部品？",line1:"アイカップを本体へ固定し、",line2:"必要な時だけ素早く外すロック金具"},{label:"スゴい工夫・秘密",line1:"左右2点のSUS爪＋圧縮バネで",line2:"18N超の保持力と2秒交換を両立"},{label:"撮影でどう嬉しい？",line1:"カメラバッグ出し入れで紛失せず",line2:"深型アイカップへ現場で即交換可！"}]});case"evf_antifog":return i({badge:"E03",title:"防曇密閉ダブルガラス接眼保護窓（フッ素コート）",analogy:"真冬の雪山でも絶対に曇らない「家のペアガラス二重窓」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left side: Cold outside (-10°C) -->
          <rect x="24" y="84" width="150" height="246" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
          <text x="99" y="108" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">❄️ 外気（−10℃）</text>
          <text x="99" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">雪山・雨・まつ毛の湿気</text>
          ${w(88,206,.92,!0,"目の湯気・皮脂")}
          ${a(150,152,.95)}
          ${a(156,260,.8)}
          <text x="148" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">コロコロ弾く!</text>

          <!-- Center: Double-pane airtight optical glass cross-section -->
          <!-- Fluorine coating outer line -->
          <rect x="190" y="102" width="5" height="212" rx="2" fill="#06b6d4"/>
          <!-- Outer optical glass pane -->
          <rect x="195" y="102" width="26" height="212" rx="3" fill="url(#e03-glass)" stroke="#0284c7" stroke-width="1.8" filter="url(#e03-sh)"/>
          <!-- Hermetic EPDM spacers top & bottom -->
          <rect x="221" y="104" width="38" height="20" rx="3" fill="url(#e03-rubber)" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="221" y="292" width="38" height="20" rx="3" fill="url(#e03-rubber)" stroke="#0f172a" stroke-width="1.3"/>
          <!-- Dry air thermal buffer chamber -->
          <rect x="221" y="124" width="38" height="168" fill="#fefce8" fill-opacity="0.85" stroke="#eab308" stroke-dasharray="4 3"/>
          <text x="240" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#a16207">乾燥</text>
          <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="#a16207">空気層</text>
          <text x="240" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">(断熱)</text>
          <!-- Inner optical glass pane -->
          <rect x="259" y="102" width="26" height="212" rx="3" fill="url(#e03-glass)" stroke="#0284c7" stroke-width="1.8" filter="url(#e03-sh)"/>

          <!-- Warm EVF interior (+30°C) -->
          <rect x="302" y="84" width="136" height="246" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>
          <text x="370" y="108" text-anchor="middle" font-size="12.5" font-weight="800" fill="#c2410c">🔥 EVF内部 (+30℃)</text>
          <text x="370" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c">乾燥密閉・曇りゼロ</text>

          <!-- Visible + 850nm IR rays passing cleanly through both panes -->
          <line x1="392" y1="186" x2="136" y2="186" stroke="#0284c7" stroke-width="2.6" marker-end="url(#e03-arrBlue)"/>
          <text x="364" y="178" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">可視光 400-700nm</text>
          <line x1="392" y1="224" x2="136" y2="224" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#e03-arrRed)"/>
          <text x="364" y="242" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">850nm 視線IRも透過</text>

          <!-- Right comparison panel: NG single glass vs OK double glass -->
          <rect x="454" y="84" width="238" height="116" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(468,92,168,"1枚ガラスだと結露！",!1)}
          <rect x="470" y="126" width="16" height="58" rx="2" fill="#94a3b8"/>
          <circle cx="496" cy="140" r="4" fill="#38bdf8"/>
          <circle cx="502" cy="156" r="5" fill="#38bdf8"/>
          <circle cx="495" cy="172" r="4" fill="#38bdf8"/>
          <text x="516" y="148" font-size="11" font-weight="700" fill="#881337">冷気が直接伝わり</text>
          <text x="516" y="166" font-size="11" font-weight="700" fill="#881337">内側が真っ白に曇る</text>

          <rect x="454" y="212" width="238" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(468,220,184,"2重ガラス＋フッ素膜",!0)}
          <text x="468" y="266" font-size="11" font-weight="700" fill="#14532d">① 乾燥空気層が冷気を断熱</text>
          <text x="468" y="286" font-size="11" font-weight="700" fill="#14532d">② EPDMゴムで湿気を完全封止</text>
          <text x="468" y="306" font-size="11" font-weight="700" fill="#14532d">③ 外面フッ素コートで指紋一拭き</text>
        `,cards:[{label:"なにをする部品？",line1:"レンズ室を密閉して守り、",line2:"温度差による曇りを防ぐ2重窓"},{label:"スゴい工夫・秘密",line1:"乾燥空気の断熱層＋撥水フッ素膜",line2:"可視光も850nm赤外線もロス極小"},{label:"撮影でどう嬉しい？",line1:"寒い雪山から暖かい室内へ入っても",line2:"ファインダーが曇らずすぐ撮れる！"}]});case"evf_eye_sensor":return i({badge:"E04",title:"ToF赤外線アイセンサー ＆ 環境光輝度センサー",analogy:"顔を近づけると瞬時に点く「超高速な自動ドアの赤外線センサー」",accent:"#e11d48",accentSoft:"#fff1f2",body:`
          <!-- Left: Eye approaching EVF triggering 940nm ToF pulse -->
          ${w(92,198,1,!0,"顔を近づける")}
          <!-- EVF Rear Panel + Eye Sensor Module -->
          <rect x="242" y="100" width="44" height="196" rx="8" fill="url(#e04-mg)" stroke="#0f172a" stroke-width="1.6" filter="url(#e04-sh)"/>
          <text x="264" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">EVF</text>
          <!-- 940nm VCSEL & SPAD sensor window on lower bezel -->
          <rect x="234" y="220" width="18" height="44" rx="4" fill="#4c0519" stroke="#f43f5e" stroke-width="1.8"/>
          <circle cx="243" cy="233" r="4.5" fill="#fb7185"/>
          <circle cx="243" cy="251" r="4.5" fill="#38bdf8"/>

          <!-- Outgoing 940nm IR laser pulse & reflected return pulse -->
          <line x1="232" y1="231" x2="128" y2="210" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#e04-arrRed)"/>
          <line x1="128" y1="218" x2="232" y2="251" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e04-arrBlue)"/>
          <rect x="132" y="160" width="96" height="22" rx="11" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
          <text x="180" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">940nm 光を往復</text>
          <text x="176" y="266" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">往復時間で距離判定</text>

          <!-- Center-Right: Instant Auto-Switch State Diagram (<40ms) -->
          <rect x="316" y="88" width="372" height="114" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
          <text x="334" y="110" font-size="12" font-weight="800" fill="#0f172a">⚡ 応答速度 0.04秒（40ms）未満の自動切替！</text>
          <!-- LCD OFF -> EVF ON visual boxes -->
          <rect x="334" y="124" width="136" height="62" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
          <text x="402" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="#94a3b8">背面液晶モニター</text>
          <rect x="368" y="158" width="68" height="20" rx="10" fill="#475569"/>
          <text x="402" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">自動で OFF</text>

          <line x1="478" y1="155" x2="524" y2="155" stroke="#059669" stroke-width="3" marker-end="url(#e04-arrGreen)"/>
          <text x="501" y="144" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">&lt;40ms</text>

          <rect x="534" y="124" width="138" height="62" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <rect x="542" y="132" width="122" height="24" rx="4" fill="url(#e04-oled)"/>
          <text x="603" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">EVF 画面ON!</text>
          <rect x="568" y="160" width="70" height="20" rx="10" fill="#10b981"/>
          <text x="603" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">瞬時に点灯</text>

          <!-- Bottom-Right: Wavelength separation bar (850nm vs 940nm) + ALS 19-step brightness -->
          <rect x="316" y="214" width="372" height="118" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="334" y="236" font-size="11.8" font-weight="800" fill="#92400e">🌈 なぜ「940nm」？ 視線AF（850nm）と喧嘩しないため！</text>
          <!-- Wavelength bar -->
          <rect x="334" y="250" width="110" height="22" rx="4" fill="url(#e04-oled)"/>
          <text x="389" y="265" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">可視光 400–700nm</text>
          <rect x="454" y="250" width="102" height="22" rx="4" fill="#fb7185"/>
          <text x="505" y="265" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">850nm 視線AF</text>
          <rect x="566" y="250" width="108" height="22" rx="4" fill="#9f1239"/>
          <text x="620" y="265" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">940nm アイセンサ</text>
          <text x="334" y="294" font-size="10.8" font-weight="700" fill="#78350f">☀️ 環境光センサーも内蔵：0.05〜120,000 lux を測り19段階で自動調光</text>
          <text x="334" y="314" font-size="10.5" font-weight="600" fill="#92400e">※ 目に見えない赤外線なので眩しくなく、バッテリー節約にも大活躍</text>
        `,cards:[{label:"なにをする部品？",line1:"顔をファインダーに近づけた瞬間を",line2:"赤外線で検知し自動で画面を切替"},{label:"スゴい工夫・秘密",line1:"940nm ToF測距で40ms未満応答！",line2:"850nm視線AFと波長分離し誤動作0"},{label:"撮影でどう嬉しい？",line1:"構えた瞬間にパッとEVFが点灯し",line2:"シャッターチャンスも電池も逃さない"}]});case"evf_ir_leds":return i({badge:"E05",title:"視線入力AF用 850nm赤外線リングLEDアレイ（8灯）",analogy:"目に見えない光で瞳にキラキラ目印を作る「8灯の赤外線リングライト」",accent:"#db2777",accentSoft:"#fdf2f8",body:`
          <!-- Left: Front view of the 8-LED ring PCB (Inner bare-eye + Outer glasses-friendly) -->
          <rect x="26" y="84" width="268" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="160" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">接眼レンズ外周の 8灯リング配置</text>

          <!-- Circular emerald ring PCB -->
          <circle cx="160" cy="206" r="82" fill="url(#e05-pcb)" stroke="#064e3b" stroke-width="2" filter="url(#e05-sh)"/>
          <circle cx="160" cy="206" r="50" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
          <text x="160" y="203" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">接眼開口</text>
          <text x="160" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">(裸眼/眼鏡両対応)</text>

          <!-- 8 glowing 850nm IR LEDs arranged around ring -->
          ${[0,45,90,135,180,225,270,315].map((t,e)=>{const r=t*Math.PI/180,o=e%2===1,x=o?69:60,h=(160+Math.cos(r)*x).toFixed(1),s=(206+Math.sin(r)*x).toFixed(1);return`
                <circle cx="${h}" cy="${s}" r="13" fill="url(#e05-irGlow)"/>
                <circle cx="${h}" cy="${s}" r="5.5" fill="${o?"#be123c":"#f43f5e"}" stroke="#ffffff" stroke-width="1.4"/>
              `}).join("")}
          <text x="160" y="314" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">内側4灯(裸眼) ＋ 外側4灯(メガネ対応)</text>

          <!-- Right: How corneal Purkinje reflection detects gaze direction -->
          <rect x="312" y="84" width="380" height="248" rx="11" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.3"/>
          <text x="330" y="108" font-size="12.5" font-weight="800" fill="#831843">✨ なぜ8灯も必要？ 瞳の「キラリ（角膜輝点）」の秘密</text>

          <!-- Zoomed front pupil + Purkinje glints illustration -->
          <ellipse cx="418" cy="204" rx="74" ry="44" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
          <circle cx="430" cy="204" r="30" fill="#78350f" stroke="#451a03" stroke-width="1.6"/>
          <circle cx="430" cy="204" r="14" fill="#0f172a"/>
          <!-- Purkinje IR reflection dots on cornea -->
          <circle cx="408" cy="186" r="4" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="452" cy="186" r="4" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="408" cy="222" r="4" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="452" cy="222" r="4" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>
          <!-- Vector arrow from glint center to shifted pupil center -->
          <line x1="430" y1="204" x2="444" y2="204" stroke="#facc15" stroke-width="2.5"/>
          <text x="418" y="266" text-anchor="middle" font-size="10.5" font-weight="800" fill="#831843">瞳の中心と「輝点」のズレで</text>
          <text x="418" y="282" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">見ている場所を0.3°精度で算出!</text>

          <!-- Callouts on far right -->
          <rect x="510" y="124" width="168" height="54" rx="8" fill="#ffffff" stroke="#f472b6" stroke-width="1.2"/>
          <text x="520" y="144" font-size="11" font-weight="800" fill="#9d174d">👓 メガネ反射を回避</text>
          <text x="520" y="162" font-size="10" font-weight="600" fill="#475569">8方向から照らし眼鏡の反射</text>
          <text x="520" y="174" font-size="10" font-weight="600" fill="#475569">と瞳の輝点をAIが見分けます</text>

          <rect x="510" y="188" width="168" height="54" rx="8" fill="#ffffff" stroke="#34d399" stroke-width="1.2"/>
          <text x="520" y="208" font-size="11" font-weight="800" fill="#065f46">🛡️ 目に完全無害</text>
          <text x="520" y="226" font-size="10" font-weight="600" fill="#475569">IEC 62471 免除グループ適合</text>
          <text x="520" y="238" font-size="10" font-weight="600" fill="#475569">瞬間パルス発光で安心＆省電力</text>

          <rect x="510" y="252" width="168" height="54" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="520" y="272" font-size="11" font-weight="800" fill="#0369a1">👁️ 見え方は一切変わらず</text>
          <text x="520" y="290" font-size="10" font-weight="600" fill="#475569">850nmは人間には見えない光</text>
          <text x="520" y="302" font-size="10" font-weight="600" fill="#475569">なので眩しさゼロ！</text>
        `,cards:[{label:"なにをする部品？",line1:"瞳へ見えない赤外線を8方向から",line2:"当てて視線検出用の目印を作る"},{label:"スゴい工夫・秘密",line1:"裸眼用＋眼鏡用の2ゾーン8灯で",line2:"眼鏡反射を避けIEC眼安全も完全適合"},{label:"撮影でどう嬉しい？",line1:"メガネ越しでも視線をピタリ検知し",line2:"見るだけでピントが飛ぶ魔法を実現"}]});case"evf_dichroic":return i({badge:"E06",title:"45° ダイクロイック・ホットミラー（可視光透過／IR反射）",analogy:"見える光は素通り・赤外線だけ直角に曲げる「光の交通整理マジックミラー」",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
          <!-- Left: Human eye looking in -->
          ${w(84,178,.98,!0,"撮影者の目")}

          <!-- Right: OLED panel emitting colorful visible image -->
          <rect x="444" y="128" width="22" height="100" rx="4" fill="url(#e06-oled)" stroke="#1e293b" stroke-width="1.8" filter="url(#e06-sh)"/>
          <text x="455" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">OLED映像</text>

          <!-- Center: 45-degree Dichroic Hot Mirror -->
          <line x1="210" y1="112" x2="338" y2="240" stroke="url(#e06-ar)" stroke-width="10" stroke-linecap="round" filter="url(#e06-sh)"/>
          <line x1="210" y1="112" x2="338" y2="240" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.7"/>
          <!-- 45° angle arc indicator -->
          <path d="M 274 176 L 314 176 A 40 40 0 0 1 302 204 Z" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="1.2"/>
          <text x="330" y="216" font-size="11" font-weight="900" fill="#6d28d9">厳密 45.0°</text>

          <!-- Visible light (400-700nm) passing straight through from OLED to Eye (98.5%) -->
          <line x1="440" y1="164" x2="128" y2="164" stroke="#0284c7" stroke-width="3.2" marker-end="url(#e06-arrBlue)"/>
          <line x1="440" y1="178" x2="128" y2="178" stroke="#10b981" stroke-width="3.2" marker-end="url(#e06-arrGreen)"/>
          <line x1="440" y1="192" x2="128" y2="192" stroke="#f59e0b" stroke-width="3.2" marker-end="url(#e06-arrAmber)"/>
          <rect x="330" y="128" width="102" height="24" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <text x="381" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">可視光 98.5%通過</text>

          <!-- 850nm IR gaze ray coming from Eye -> hitting 45° mirror -> reflecting 90° straight DOWN to gaze camera! -->
          <line x1="128" y1="176" x2="270" y2="176" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 3"/>
          <line x1="274" y1="178" x2="274" y2="278" stroke="#e11d48" stroke-width="3.2" stroke-dasharray="6 3" marker-end="url(#e06-arrRed)"/>
          <rect x="134" y="218" width="128" height="24" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
          <text x="198" y="234" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">850nm IR 95%反射↓</text>

          <!-- Gaze IR camera below -->
          <rect x="200" y="286" width="148" height="44" rx="8" fill="url(#e06-pcb)" stroke="#064e3b" stroke-width="1.8" filter="url(#e06-sh)"/>
          <rect x="252" y="294" width="44" height="16" rx="3" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.3"/>
          <text x="274" y="324" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">直下の視線カメラ (E07)</text>

          <!-- Right microscope zoom loupe: 40+ alternating TiO2 / SiO2 interference layers -->
          ${m(592,204,88,"40層超の光のナノ多層膜",`
              <rect x="500" y="110" width="184" height="188" fill="#f8fafc"/>
              ${Array.from({length:8}).map((t,e)=>{const r=158+e*11,o=e%2===0;return`<rect x="514" y="${r}" width="156" height="9" fill="${o?"#8b5cf6":"#bae6fd"}" opacity="${o?.85:.92}"/>`}).join("")}
              <text x="592" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4c1d95">TiO₂ / SiO₂ 交互多層</text>
              <text x="592" y="262" text-anchor="middle" font-size="9.2" font-weight="800" fill="#334155">光の干渉で色を選り分け</text>
            `,"#7c3aed","e06-loupe")}
        `,cards:[{label:"なにをする部品？",line1:"目の映像と視線検出用の赤外線を",line2:"1枚のガラスで別々の方向へ分ける"},{label:"スゴい工夫・秘密",line1:"40層超のナノ薄膜を45.0°に配置",line2:"可視光98.5%透過＆IR95%直角反射"},{label:"撮影でどう嬉しい？",line1:"視界が一切暗く色転びもせずに",line2:"視線入力AFカメラを真下に内蔵！"}]});case"evf_gaze_cam":return i({badge:"E07",title:"視線入力AF 30.7万画素 赤外CMOSセンサー ＆ リレー光学系",analogy:"あなたの瞳の動きを1秒間に何十回も追う「カメラの中の専用ミニ目線カメラ」",accent:"#6366f1",accentSoft:"#eef2ff",body:`
          <!-- Step 1: 850nm IR rays descending from 45° mirror into relay optics -->
          <rect x="28" y="88" width="212" height="242" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="134" y="108" text-anchor="middle" font-size="11.8" font-weight="800" fill="#312e81">① 瞳の赤外線像を結像</text>

          <!-- Descending IR rays -->
          <line x1="106" y1="118" x2="106" y2="162" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e07-arrRed)"/>
          <line x1="162" y1="118" x2="162" y2="162" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e07-arrRed)"/>
          <text x="134" y="144" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">850nm IR</text>

          <!-- 850nm BPF filter + Aspheric IR relay lens -->
          <rect x="86" y="166" width="96" height="12" rx="3" fill="#be123c" stroke="#881337" stroke-width="1.2"/>
          <text x="134" y="176" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">850nm 狭帯域BPF</text>
          <path d="M 92 188 Q 134 176 176 188 Q 134 206 92 188 Z" fill="url(#e07-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="134" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">非球面IRリレーレンズ</text>

          <!-- Converging rays onto 307K NIR CMOS sensor -->
          <line x1="106" y1="196" x2="124" y2="254" stroke="#e11d48" stroke-width="2"/>
          <line x1="162" y1="196" x2="144" y2="254" stroke="#e11d48" stroke-width="2"/>

          <!-- 640x480 NIR CMOS package on emerald PCB -->
          <rect x="64" y="256" width="140" height="44" rx="7" fill="url(#e07-pcb)" stroke="#064e3b" stroke-width="1.6" filter="url(#e07-sh)"/>
          <rect x="96" y="262" width="76" height="28" rx="4" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.6"/>
          <text x="134" y="280" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c7d2fe">640×480 NIR</text>
          <text x="134" y="318" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">30.7万画素 高感度CMOS</text>

          <!-- Arrow to Step 2 -->
          <line x1="246" y1="208" x2="274" y2="208" stroke="#6366f1" stroke-width="3" marker-end="url(#e07-arrPurple)"/>

          <!-- Step 2: AI vector calculation -->
          <rect x="282" y="88" width="184" height="242" rx="11" fill="#eef2ff" stroke="#a5b4fc" stroke-width="1.3"/>
          <text x="374" y="108" text-anchor="middle" font-size="11.8" font-weight="800" fill="#3730a3">② AIが視線角度を計算</text>
          <!-- Captured infrared eye frame -->
          <rect x="300" y="122" width="148" height="100" rx="8" fill="#0f172a" stroke="#6366f1" stroke-width="1.6"/>
          <ellipse cx="374" cy="172" rx="52" ry="30" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
          <circle cx="388" cy="172" r="19" fill="#334155" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <circle cx="388" cy="172" r="8" fill="#020617"/>
          <!-- Crosshair & corneal glint vector -->
          <circle cx="364" cy="166" r="3.5" fill="#fb7185"/>
          <circle cx="382" cy="166" r="3.5" fill="#fb7185"/>
          <line x1="373" y1="166" x2="388" y2="172" stroke="#facc15" stroke-width="2.4"/>
          <text x="374" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="#38bdf8">瞳孔中心 ＋ 角膜輝点解析</text>
          <rect x="300" y="236" width="148" height="78" rx="8" fill="#ffffff" stroke="#c7d2fe"/>
          <text x="374" y="258" text-anchor="middle" font-size="11" font-weight="800" fill="#4338ca">専用AIアクセラレータ</text>
          <text x="374" y="278" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">・検出速度 従来比 2倍</text>
          <text x="374" y="298" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">・まぶた・眼鏡の癖を学習</text>

          <!-- Arrow to Step 3 -->
          <line x1="472" y1="208" x2="500" y2="208" stroke="#059669" stroke-width="3" marker-end="url(#e07-arrGreen)"/>

          <!-- Step 3: Live Viewfinder AF Frame jumping to subject -->
          <rect x="508" y="88" width="184" height="242" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          <text x="600" y="108" text-anchor="middle" font-size="11.8" font-weight="800" fill="#14532d">③ 見た場所へAF枠が移動!</text>
          <!-- Mini EVF screen scene -->
          <rect x="524" y="124" width="152" height="106" rx="8" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <!-- Two soccer/bird silhouettes -->
          <circle cx="564" cy="176" r="14" fill="#64748b"/>
          <circle cx="634" cy="164" r="16" fill="#e2e8f0"/>
          <!-- Active Eye-Control AF reticle jumping to right subject -->
          <circle cx="634" cy="164" r="24" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 3"/>
          <rect x="614" y="144" width="40" height="40" rx="4" fill="none" stroke="#10b981" stroke-width="2.2"/>
          <text x="600" y="218" text-anchor="middle" font-size="9.5" font-weight="800" fill="#34d399">👁️ 見た被写体に瞬時合焦!</text>
          <text x="600" y="256" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">ジョイスティック不要!</text>
          <text x="600" y="278" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">スポーツ選手や野鳥が</text>
          <text x="600" y="296" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">複数いても目線で即切替</text>
        `,cards:[{label:"なにをする部品？",line1:"45°ミラーで曲げられた瞳の映像を",line2:"撮影し、どこを見ているか検出する"},{label:"スゴい工夫・秘密",line1:"30.7万画素NIR CMOS＋専用AIで",line2:"瞳孔と角膜輝点のズレを高速演算"},{label:"撮影でどう嬉しい？",line1:"撮りたい被写体を「見るだけ」で",line2:"AF枠が一瞬で飛びピントが合う！"}]});case"evf_lens_rear":return i({badge:"E08",title:"後群 大口径両面非球面 接眼レンズ（G4・φ23mm）",analogy:"画面の隅までゆがませず大画面に見せる「高級メガネの両面非球面レンズ」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Bi-aspheric G4 lens cross-section + eye -->
          ${w(76,206,.96,!0,"撮影者の目")}

          <!-- Sculpted bi-aspheric G4 optical element (φ23mm) -->
          <path d="M 192 104 C 156 146 156 266 192 308 L 228 308 C 244 266 244 146 228 104 Z" fill="url(#e08-glass)" stroke="#0284c7" stroke-width="2.2" filter="url(#e08-sh)"/>
          <!-- ZEISS T* iridescent AR coat highlight lines -->
          <path d="M 190 108 C 156 148 156 264 190 304" fill="none" stroke="url(#e08-ar)" stroke-width="3.5" opacity="0.85"/>
          <path d="M 230 108 C 244 148 244 264 230 304" fill="none" stroke="url(#e08-ar)" stroke-width="3.5" opacity="0.85"/>
          <text x="206" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">G4 両面非球面 (φ23mm)</text>

          <!-- Clean converging rays into the eye across 41° wide FoV -->
          <line x1="330" y1="132" x2="210" y2="136" stroke="#0284c7" stroke-width="2"/>
          <line x1="210" y1="136" x2="108" y2="204" stroke="#0284c7" stroke-width="2" marker-end="url(#e08-arrBlue)"/>
          <line x1="330" y1="206" x2="108" y2="206" stroke="#10b981" stroke-width="2.4" marker-end="url(#e08-arrGreen)"/>
          <line x1="330" y1="280" x2="210" y2="276" stroke="#0284c7" stroke-width="2"/>
          <line x1="210" y1="276" x2="108" y2="208" stroke="#0284c7" stroke-width="2" marker-end="url(#e08-arrBlue)"/>

          <!-- Dimension badge -->
          <rect x="254" y="186" width="84" height="38" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
          <text x="296" y="203" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">倍率 0.90×</text>
          <text x="296" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">対角 41°大画面</text>

          <!-- Right: Visual NG (Spherical distortion) vs OK (Bi-aspheric crisp grid) -->
          <rect x="364" y="84" width="328" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(378,92,184,"普通の球面レンズだと…",!1)}
          <!-- Pincushion distorted grid -->
          <g transform="translate(384, 124)">
            <path d="M 0 0 Q 44 10 88 0 Q 78 32 88 64 Q 44 54 0 64 Q 10 32 0 0 Z" fill="#ffffff" stroke="#e11d48" stroke-width="1.8"/>
            <path d="M 28 4 Q 32 32 28 60 M 60 4 Q 56 32 60 60 M 4 32 L 84 32" fill="none" stroke="#fda4af" stroke-width="1.2"/>
          </g>
          <text x="492" y="144" font-size="11.2" font-weight="800" fill="#881337">四隅が糸巻き状にゆがむ</text>
          <text x="492" y="164" font-size="10.5" font-weight="600" fill="#475569">・目を少し動かすと像が揺れる</text>
          <text x="492" y="182" font-size="10.5" font-weight="600" fill="#475569">・画面の端の文字がボケる</text>

          <rect x="364" y="214" width="328" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(378,222,212,"G4 両面非球面＋ARコート",!0)}
          <!-- Perfectly straight undistorted grid -->
          <g transform="translate(384, 254)">
            <rect x="0" y="0" width="88" height="64" rx="2" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
            <line x1="29" y1="0" x2="29" y2="64" stroke="#86efac" stroke-width="1.2"/>
            <line x1="59" y1="0" x2="59" y2="64" stroke="#86efac" stroke-width="1.2"/>
            <line x1="0" y1="32" x2="88" y2="32" stroke="#86efac" stroke-width="1.2"/>
          </g>
          <text x="492" y="274" font-size="11.2" font-weight="800" fill="#14532d">建物の直線も四隅まで真っ直ぐ！</text>
          <text x="492" y="294" font-size="10.5" font-weight="600" fill="#334155">・ガラスモールド両面非球面で収差補正</text>
          <text x="492" y="312" font-size="10.5" font-weight="600" fill="#334155">・反射率&lt;0.2%の多層ARでヌケ抜群</text>
        `,cards:[{label:"なにをする部品？",line1:"目のすぐ前にある最大の接眼レンズ",line2:"小さなOLED映像を大画面へ拡大"},{label:"スゴい工夫・秘密",line1:"φ23mm両面非球面ガラスモールドで",line2:"四隅の歪み・像揺れを徹底補正"},{label:"撮影でどう嬉しい？",line1:"0.90倍の映画館のような大画面で",line2:"端の構図や水平線までピシッと確認"}]});case"evf_lens_ed":return i({badge:"E09",title:"視度補正可動群：ED低分散＋高屈折ランタン貼合せレンズ（G2/G3）",analogy:"メガネなしでもピントが合う「ファインダー内蔵の度付きズームメガネ」",accent:"#0d9488",accentSoft:"#f0fdfa",body:`
          <!-- Left: Moving cemented doublet (ED convex + Lanthanum concave) -->
          <rect x="24" y="84" width="340" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="194" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">前後 3.4mm 動いて視力を補正（−4.0 〜 +3.0）</text>

          <!-- Movement stroke arrow -->
          <line x1="94" y1="130" x2="294" y2="130" stroke="#0d9488" stroke-width="2.4" marker-start="url(#e09-arrGreen)" marker-end="url(#e09-arrGreen)"/>
          <text x="94" y="148" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">← 近視 (−4.0)</text>
          <text x="194" y="148" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f766e">移動量 3.4mm</text>
          <text x="294" y="148" text-anchor="middle" font-size="10.2" font-weight="800" fill="#c2410c">遠視 (+3.0) →</text>

          <!-- Ghost positions showing sliding range -->
          <rect x="108" y="164" width="54" height="122" rx="10" fill="#ccfbf1" fill-opacity="0.28" stroke="#5eead4" stroke-dasharray="4 3"/>
          <rect x="226" y="164" width="54" height="122" rx="10" fill="#ccfbf1" fill-opacity="0.28" stroke="#5eead4" stroke-dasharray="4 3"/>

          <!-- Cemented Doublet: G3 ED Convex + G2 High-Index Concave -->
          <path d="M 164 166 Q 134 225 164 284 L 194 284 Q 204 225 194 166 Z" fill="url(#e09-glassEd)" stroke="#0d9488" stroke-width="2" filter="url(#e09-sh)"/>
          <path d="M 194 166 Q 204 225 194 284 L 222 284 Q 208 225 222 166 Z" fill="url(#e09-glass)" stroke="#0284c7" stroke-width="2" filter="url(#e09-sh)"/>
          <text x="172" y="222" text-anchor="middle" font-size="11" font-weight="900" fill="#134e4a">ED凸</text>
          <text x="172" y="236" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ν=81.6</text>
          <text x="208" y="222" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0c4a6e">高屈折</text>
          <text x="208" y="236" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">ν=25.4</text>

          <!-- Optical cement seam label -->
          <line x1="194" y1="286" x2="194" y2="306" stroke="#eab308" stroke-width="2"/>
          <text x="194" y="320" text-anchor="middle" font-size="10.5" font-weight="800" fill="#a16207">2枚の性質が違う高級ガラスを透明接着！</text>

          <!-- Right: Chromatic aberration comparison (NG color fringe vs OK apochromatic) -->
          <rect x="382" y="84" width="310" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(396,92,180,"普通の1枚レンズだと色ズレ",!1)}
          <line x1="398" y1="154" x2="500" y2="146" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="398" y1="158" x2="486" y2="158" stroke="#22c55e" stroke-width="2.2"/>
          <line x1="398" y1="162" x2="472" y2="170" stroke="#3b82f6" stroke-width="2.2"/>
          <circle cx="500" cy="146" r="3.5" fill="#ef4444"/>
          <circle cx="486" cy="158" r="3.5" fill="#22c55e"/>
          <circle cx="472" cy="170" r="3.5" fill="#3b82f6"/>
          <text x="520" y="148" font-size="11" font-weight="800" fill="#881337">赤・緑・青がバラバラ！</text>
          <text x="520" y="168" font-size="10.5" font-weight="600" fill="#475569">文字のフチに紫や赤の</text>
          <text x="520" y="185" font-size="10.5" font-weight="600" fill="#475569">色ニジミが出て見づらい</text>

          <rect x="382" y="214" width="310" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(396,222,198,"ED＋ランタン貼合せで解決",!0)}
          <line x1="398" y1="274" x2="496" y2="286" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="398" y1="286" x2="496" y2="286" stroke="#22c55e" stroke-width="2.2"/>
          <line x1="398" y1="298" x2="496" y2="286" stroke="#3b82f6" stroke-width="2.2"/>
          <circle cx="496" cy="286" r="5" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="518" y="276" font-size="11" font-weight="800" fill="#14532d">RGBが1点にピタリ一致！</text>
          <text x="518" y="296" font-size="10.5" font-weight="600" fill="#334155">望遠高級レンズと同じED硝材で</text>
          <text x="518" y="313" font-size="10.5" font-weight="600" fill="#334155">どの視度でも色ズレゼロ</text>
        `,cards:[{label:"なにをする部品？",line1:"前後に動いて近視・遠視に合わせ",line2:"画面のピントをくっきり合わせる群"},{label:"スゴい工夫・秘密",line1:"ED低分散＋高屈折ランタンの貼合せ",line2:"色収差を打ち消しながら3.4mm移動"},{label:"撮影でどう嬉しい？",line1:"裸眼でも自分の視力にピッタリ合い",line2:"画面の白い文字も色ニジミなし！"}]});case"evf_diopter_rails":return i({badge:"E10",title:"視度可動レンズ 2軸センタレス研磨ガイドロッド ＆ 予圧バネ組",analogy:"レンズを1ミリの傾きもなく滑らせる「超精密リニア新幹線の2本レール」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          <!-- Top-down mechanical rail diagram -->
          <rect x="26" y="84" width="424" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="238" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">2本レール＋PTFE軸受＋対角予圧バネの構造</text>

          <!-- Main Guide Rod (Upper, closed bushing) -->
          <rect x="64" y="138" width="346" height="14" rx="7" fill="url(#e10-steel)" stroke="#475569" stroke-width="1.5" filter="url(#e10-sh)"/>
          <!-- Anti-rotation Guide Rod (Lower, U-fork) -->
          <rect x="64" y="260" width="346" height="14" rx="7" fill="url(#e10-steel)" stroke="#475569" stroke-width="1.5" filter="url(#e10-sh)"/>
          <!-- End mounting blocks -->
          <rect x="52" y="128" width="18" height="158" rx="4" fill="url(#e10-mg)"/>
          <rect x="404" y="128" width="18" height="158" rx="4" fill="url(#e10-mg)"/>

          <!-- Moving ED Lens Carriage bridging both rods -->
          <rect x="172" y="152" width="116" height="108" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2" filter="url(#e10-sh)"/>
          <ellipse cx="230" cy="206" rx="22" ry="44" fill="url(#e10-glassEd)" stroke="#0d9488" stroke-width="1.8"/>
          <text x="230" y="210" text-anchor="middle" font-size="10.5" font-weight="900" fill="#134e4a">可動レンズ</text>

          <!-- PTFE white self-lubricating long sleeve bushing on upper main shaft -->
          <rect x="180" y="132" width="100" height="26" rx="5" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="230" y="149" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">PTFE自己潤滑ブッシュ</text>

          <!-- U-fork anti-rotation guide on lower sub-shaft -->
          <path d="M 206 254 L 254 254 L 254 278 L 242 278 L 242 262 L 218 262 L 218 278 L 206 278 Z" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
          <text x="176" y="298" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">回転止めUフォーク（コジリ防止）</text>

          <!-- Anti-backlash coil springs flanking carriage -->
          <path d="M 74 145 L 84 136 L 94 154 L 104 136 L 114 154 L 124 136 L 134 154 L 144 136 L 154 154 L 164 136 L 176 145" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 284 267 L 296 258 L 306 276 L 316 258 L 326 276 L 336 258 L 346 276 L 356 258 L 366 276 L 376 258 L 398 267" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>
          <text x="122" y="126" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">予圧コイルバネ</text>
          <text x="352" y="298" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">対角ツイン予圧バネ</text>

          <!-- Right: Precision specs & Why 2 rods + PTFE? -->
          <rect x="466" y="84" width="226" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="480" y="108" font-size="12" font-weight="800" fill="#0f172a">なぜこんなに精密なの？</text>
          ${n(410,145,496,142,1,"真直度 1μm未満の鏡面軸","SUS420J2焼入れ研磨 φ1.4mm","#475569")}
          ${n(272,145,496,194,2,"フッ素樹脂(PTFE)ブッシュ","極寒−20℃でもグリス硬化ゼロ","#0284c7")}
          ${n(342,268,496,246,3,"対角バネでガタを0に","傾きゼロで光軸ズレ完全防止","#d97706")}
          <rect x="480" y="278" width="198" height="42" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="579" y="296" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">表面粗さ Ra &lt; 0.05 μm</text>
          <text x="579" y="312" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">(髪の毛の1/1,500の超鏡面!)</text>
        `,cards:[{label:"なにをする部品？",line1:"視度調整レンズが傾かずに",line2:"真っ直ぐ前後移動するためのレール"},{label:"スゴい工夫・秘密",line1:"真直度1μm未満の鏡面SUS軸×2と",line2:"PTFEブッシュ＋対角ガタ取りバネ"},{label:"撮影でどう嬉しい？",line1:"氷点下でもダイヤルが滑らかに動き",line2:"視度を変えても四隅の解像度不変！"}]});case"evf_diopter_helicoid":return i({badge:"E11",title:"スパイラルカム溝ヘリコイド鏡筒スリーブ ＆ 真鍮セクターギア",analogy:"回すと鏡筒がスッと伸びる「高級マニュアルレンズのらせん坂道」",accent:"#d97706",accentSoft:"#fffbeb",body:`
          <!-- Left: Unrolled 3-track 120° spiral helicoid barrel + brass sector gear -->
          <rect x="24" y="84" width="376" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="212" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">120°等間隔・3条スパイラルカム溝のしくみ</text>

          <!-- Cylindrical helicoid sleeve body -->
          <rect x="74" y="128" width="234" height="148" rx="12" fill="url(#e11-mg)" stroke="#0f172a" stroke-width="2" filter="url(#e11-sh)"/>
          <!-- 3 diagonal CNC-milled spiral cam slots -->
          <path d="M 96 146 L 164 256" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
          <path d="M 96 146 L 164 256" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
          <path d="M 164 146 L 232 256" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
          <path d="M 164 146 L 232 256" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
          <path d="M 232 146 L 300 256" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
          <path d="M 232 146 L 300 256" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>

          <!-- 3 Stainless cam follower pins riding inside slots -->
          <circle cx="130" cy="201" r="8" fill="url(#e11-steel)" stroke="#0284c7" stroke-width="2"/>
          <circle cx="198" cy="201" r="8" fill="url(#e11-steel)" stroke="#0284c7" stroke-width="2"/>
          <circle cx="266" cy="201" r="8" fill="url(#e11-steel)" stroke="#0284c7" stroke-width="2"/>

          <!-- C3604 Brass Sector Gear on right rim -->
          <path d="M 308 136 L 330 136 L 336 144 L 330 152 L 336 160 L 330 168 L 336 176 L 330 184 L 336 192 L 330 200 L 336 208 L 330 216 L 336 224 L 330 232 L 336 240 L 330 248 L 336 256 L 330 266 L 308 266 Z" fill="url(#e11-brass)" stroke="#713f12" stroke-width="1.5"/>
          <text x="352" y="205" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e" transform="rotate(90, 352, 205)">真鍮セクターギア</text>

          <!-- Rotation -> Linear arrows -->
          <path d="M 52 162 A 28 50 0 0 0 52 240" fill="none" stroke="#d97706" stroke-width="3" marker-end="url(#e11-arrAmber)"/>
          <text x="48" y="264" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">回転</text>
          <line x1="128" y1="296" x2="268" y2="296" stroke="#0284c7" stroke-width="2.6" marker-start="url(#e11-arrBlue)" marker-end="url(#e11-arrBlue)"/>
          <text x="198" y="316" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0369a1">前後ストローク 3.4mm（精度 ±5μm）</text>

          <!-- Right: Self-locking β = 6.8° ramp explanation -->
          <rect x="416" y="84" width="276" height="248" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="432" y="108" font-size="12" font-weight="800" fill="#92400e">🔒 衝撃でズレない「緩い坂道」の法則</text>

          <!-- Ramp triangle diagram showing β = 6.8° -->
          <polygon points="438,210 662,210 662,158" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <path d="M 488 210 A 50 50 0 0 0 486 198" fill="none" stroke="#b45309" stroke-width="2"/>
          <text x="518" y="203" font-size="11.5" font-weight="900" fill="#b45309">リード角 β = 6.8°</text>
          <circle cx="566" cy="176" r="10" fill="url(#e11-steel)" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="566" y1="132" x2="566" y2="162" stroke="#e11d48" stroke-width="2.6" marker-end="url(#e11-arrRed)"/>
          <text x="566" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">落下・振動の衝撃でも…</text>

          ${f(440,224,228,"坂が緩すぎて逆戻り不能！",!0)}
          <text x="434" y="270" font-size="10.8" font-weight="700" fill="#78350f">① 3点均等支持でレンズの傾きゼロ</text>
          <text x="434" y="290" font-size="10.8" font-weight="700" fill="#78350f">② 摩擦角より浅い6.8°でセルフロック</text>
          <text x="434" y="310" font-size="10.8" font-weight="700" fill="#78350f">③ 真鍮ギアで滑らか・長寿命</text>
        `,cards:[{label:"なにをする部品？",line1:"ダイヤルの回転をレンズの前後移動へ",line2:"変換する3本のらせん溝カム鏡筒"},{label:"スゴい工夫・秘密",line1:"120°3点均等支持＋リード角6.8°で",line2:"精度±5μm＆振動でも逆戻りゼロ"},{label:"撮影でどう嬉しい？",line1:"激しく動き回る取材や衝撃を受けても",line2:"合わせた視度ピントが全くズレない！"}]});case"evf_diopter":return i({badge:"E12",title:"精密ヘリコイド視度調整ダイヤル ＆ 真鍮リードスクリュー",analogy:"回した分だけレンズを0.01mm単位で送る「顕微鏡の微動ピントつまみ」",accent:"#b45309",accentSoft:"#fef3c7",body:`
          <!-- Full drive train from Dial (right) -> Lead Screw -> Moving Lens Carriage (left) -->
          <!-- Moving lens carriage -->
          <rect x="46" y="120" width="128" height="176" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2" filter="url(#e12-sh)"/>
          <path d="M 88 142 Q 66 208 88 274 L 122 274 Q 134 208 122 142 Z" fill="url(#e12-glassEd)" stroke="#0d9488" stroke-width="2"/>
          <text x="110" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">可動G2/G3レンズ</text>

          <!-- Upper & lower guide rails -->
          <rect x="34" y="132" width="230" height="8" rx="4" fill="url(#e12-steel)" stroke="#64748b"/>
          <rect x="34" y="276" width="230" height="8" rx="4" fill="url(#e12-steel)" stroke="#64748b"/>

          <!-- Brass lead screw with fine helical threads -->
          <rect x="174" y="198" width="248" height="20" rx="4" fill="url(#e12-brass)" stroke="#713f12" stroke-width="1.6" filter="url(#e12-sh)"/>
          ${Array.from({length:22}).map((t,e)=>`<line x1="${184+e*10}" y1="198" x2="${189+e*10}" y2="218" stroke="#713f12" stroke-width="1.5"/>`).join("")}
          <!-- Anti-backlash coil spring -->
          <path d="M 180 208 L 190 192 L 200 224 L 210 192 L 220 224 L 230 192 L 240 224 L 250 192 L 260 208" fill="none" stroke="#ea580c" stroke-width="2.4"/>

          <!-- Housing wall + Double EPDM waterproof O-rings -->
          <rect x="404" y="128" width="38" height="160" rx="5" fill="url(#e12-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <ellipse cx="414" cy="196" rx="5" ry="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
          <ellipse cx="414" cy="220" rx="5" ry="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
          <ellipse cx="432" cy="196" rx="5" ry="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
          <ellipse cx="432" cy="220" rx="5" ry="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>

          <!-- Pull-out knurled diopter dial knob on right -->
          <rect x="442" y="164" width="66" height="88" rx="10" fill="url(#e12-rubber)" stroke="#0f172a" stroke-width="2" filter="url(#e12-sh)"/>
          ${Array.from({length:8}).map((t,e)=>`<line x1="448" y1="${174+e*10}" x2="502" y2="${174+e*10}" stroke="#64748b" stroke-width="1.4"/>`).join("")}
          <text x="475" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">引出して回すダイヤル</text>
          <line x1="514" y1="208" x2="544" y2="208" stroke="#0284c7" stroke-width="2.8" marker-end="url(#e12-arrBlue)"/>
          <text x="532" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">引出す</text>

          <!-- Right-side Diopter scale gauge (-4.0 to +3.0) -->
          <rect x="556" y="96" width="136" height="224" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="624" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">視度調整メーター</text>
          <rect x="574" y="136" width="20" height="156" rx="10" fill="#e2e8f0" stroke="#94a3b8"/>
          <rect x="574" y="182" width="20" height="32" rx="6" fill="#059669"/>
          <text x="604" y="148" font-size="10.5" font-weight="800" fill="#c2410c">+3.0 遠視</text>
          <text x="604" y="202" font-size="11" font-weight="900" fill="#059669">−1.0 標準</text>
          <text x="604" y="286" font-size="10.5" font-weight="800" fill="#0369a1">−4.0 近視</text>

          <!-- Callouts -->
          ${n(220,198,260,106,1,"ガタ取り予圧バネ","回した瞬間に即追従","#ea580c")}
          ${n(422,224,380,314,2,"2重EPDM防水Oリング","雨・ホコリの侵入遮断","#0284c7","end")}
          ${n(320,212,200,314,3,"精密真鍮リードスクリュー","滑らか＆高耐久のネジ送り","#b45309","end")}
        `,cards:[{label:"なにをする部品？",line1:"指で回す視度ダイヤルの動きを",line2:"精密ネジで可動レンズへ伝える心臓部"},{label:"スゴい工夫・秘密",line1:"引き出しロック式＋2重Oリング防水",line2:"−4.0〜+3.0m⁻¹の広範囲を精密制御"},{label:"撮影でどう嬉しい？",line1:"強い近視でもメガネなしでくっきり",line2:"押し込めば移動中に絶対ズレない！"}]});case"evf_lens_field":return i({badge:"E13",title:"前群 非球面フィールドフラットナー集光レンズ（G1）",analogy:"丸く反った紙を机の上でピンと平らに伸ばす「光のアイロン」",accent:"#0891b2",accentSoft:"#ecfeff",body:`
          <!-- Left: Optical path from OLED -> G1 Field Flattener (2.5mm gap) -->
          <rect x="24" y="84" width="356" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="202" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#155e75">OLED直前 2.5mm に置かれた「像面平坦化レンズ」</text>

          <!-- Flat Micro-OLED emitter on right side of left box -->
          <rect x="322" y="136" width="22" height="142" rx="4" fill="url(#e13-oled)" stroke="#0f172a" stroke-width="1.8" filter="url(#e13-sh)"/>
          <text x="333" y="298" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">OLED面</text>

          <!-- Positive Meniscus Aspheric G1 Lens (φ19.6mm) -->
          <path d="M 244 132 C 218 176 218 238 244 282 L 266 282 C 254 238 254 176 266 132 Z" fill="url(#e13-glass)" stroke="#0891b2" stroke-width="2.2" filter="url(#e13-sh)"/>
          <text x="248" y="302" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">G1 (φ19.6mm)</text>

          <!-- 2.5mm gap bracket -->
          <line x1="268" y1="126" x2="320" y2="126" stroke="#d97706" stroke-width="1.8" marker-start="url(#e13-arrAmber)" marker-end="url(#e13-arrAmber)"/>
          <text x="294" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">2.5mm</text>

          <!-- Telecentric rays from top, center, bottom of OLED bent cleanly toward eyepiece -->
          <path d="M 320 154 L 254 154 L 56 172" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e13-arrBlue)"/>
          <path d="M 320 207 L 56 207" fill="none" stroke="#10b981" stroke-width="2.6" marker-end="url(#e13-arrGreen)"/>
          <path d="M 320 260 L 254 260 L 56 242" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e13-arrBlue)"/>
          <text x="122" y="156" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">周辺光も無駄なく集光！</text>
          <text x="122" y="266" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">テレセントリック整合</text>

          <!-- Right: NG Curved field vs OK Flattened field -->
          <rect x="396" y="84" width="296" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(410,92,184,"G1がないとピント面が湾曲",!1)}
          <line x1="442" y1="128" x2="442" y2="190" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
          <path d="M 424 128 Q 446 159 424 190" fill="none" stroke="#e11d48" stroke-width="3"/>
          <text x="466" y="146" font-size="11.2" font-weight="800" fill="#881337">中央は鮮明、四隅がピンボケ</text>
          <text x="466" y="166" font-size="10.2" font-weight="600" fill="#475569">・お椀型に焦点面が曲がる（像面湾曲）</text>
          <text x="466" y="184" font-size="10.2" font-weight="600" fill="#475569">・画面の端が暗くなりやすい</text>

          <rect x="396" y="214" width="296" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(410,222,198,"G1フラットナーで隅まで平坦",!0)}
          <line x1="438" y1="258" x2="438" y2="320" stroke="#16a34a" stroke-width="3.4"/>
          <text x="466" y="276" font-size="11.2" font-weight="800" fill="#14532d">中央〜四隅まで完全フラット！</text>
          <text x="466" y="296" font-size="10.2" font-weight="600" fill="#334155">・OLEDの端の小さな数値もクッキリ</text>
          <text x="466" y="314" font-size="10.2" font-weight="600" fill="#334155">・高屈折ガラスで周辺光量も均一化</text>
        `,cards:[{label:"なにをする部品？",line1:"OLED画面のすぐ前に置いて",line2:"ピント面の曲がりを平らに直すレンズ"},{label:"スゴい工夫・秘密",line1:"正メニスカス非球面を2.5mm近接配置",line2:"端の光もロスなく接眼レンズへ誘導"},{label:"撮影でどう嬉しい？",line1:"画面四隅のISO・シャッター表示や",line2:"端の被写体ピントまで均一にくっきり"}]});case"evf_oled":return i({badge:"E14",title:"0.64型 944万ドット 2層タンデム マイクロOLED（OLEDoS）",analogy:"親指の爪サイズに4Kテレビ並みの極小ライトを詰めた「2階建て発光タワー」",accent:"#2563eb",accentSoft:"#eff6ff",body:`
          <!-- Left: Fingernail scale comparison + 9.44M dot live screen -->
          <rect x="24" y="84" width="232" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="140" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">親指の爪サイズに 944万ドット！</text>
          <!-- Ceramic package + active OLED window -->
          <rect x="52" y="122" width="176" height="130" rx="10" fill="#334155" stroke="#0f172a" stroke-width="2" filter="url(#e14-sh)"/>
          <rect x="68" y="136" width="144" height="102" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <!-- Mini HDR alpine mountain landscape inside OLED -->
          <rect x="70" y="138" width="140" height="58" fill="url(#e14-oled)" opacity="0.88"/>
          <polygon points="70,198 112,160 152,198" fill="#1e293b"/>
          <polygon points="118,198 166,152 210,198" fill="#0f172a"/>
          <polygon points="154,164 166,152 178,164" fill="#f8fafc"/>
          <rect x="70" y="198" width="140" height="38" fill="#020617"/>
          <text x="140" y="216" text-anchor="middle" font-size="9.5" font-weight="800" fill="#38bdf8">1/2000  F2.8  ISO100</text>
          <text x="140" y="230" text-anchor="middle" font-size="8.5" font-weight="700" fill="#10b981">● 240fps HDR 4,000 nits</text>
          <!-- Dimensions callout -->
          <text x="140" y="274" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">2048 × 1536 × RGB</text>
          <text x="140" y="294" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">画素ピッチ わずか約 6.3 μm</text>
          <text x="140" y="314" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">(髪の毛の1/12の極小ピクセル!)</text>

          <!-- Right: 4-Layer OLEDoS Cross-Section Architecture -->
          <rect x="272" y="84" width="420" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="482" y="106" text-anchor="middle" font-size="12.2" font-weight="800" fill="#0f172a">🔬 圧倒的明るさの秘密「4層一体オンシリコン構造」</text>

          <!-- Upward light rays -->
          <line x1="336" y1="146" x2="336" y2="116" stroke="#ef4444" stroke-width="2.4" marker-end="url(#e14-arrRed)"/>
          <line x1="416" y1="146" x2="416" y2="116" stroke="#10b981" stroke-width="2.4" marker-end="url(#e14-arrGreen)"/>
          <line x1="496" y1="146" x2="496" y2="116" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e14-arrBlue)"/>

          <!-- Layer 4: On-chip Microlens Array (MLA) -->
          <path d="M 294 164 Q 336 134 378 164 Q 416 134 454 164 Q 496 134 538 164 Z" fill="url(#e14-glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="554" y="158" font-size="10.8" font-weight="800" fill="#0369a1">① 極小レンズ (MLA)</text>
          <text x="554" y="172" font-size="9.5" font-weight="600" fill="#475569">正面へ光を約2倍集光</text>

          <!-- Layer 3: RGB Color Filter + Optical Micro-Cavity -->
          <rect x="294" y="166" width="81" height="24" rx="3" fill="#ef4444"/>
          <rect x="376" y="166" width="81" height="24" rx="3" fill="#22c55e"/>
          <rect x="458" y="166" width="80" height="24" rx="3" fill="#3b82f6"/>
          <text x="334" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">R 共振器</text>
          <text x="416" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">G 共振器</text>
          <text x="498" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">B 共振器</text>
          <text x="554" y="188" font-size="10.8" font-weight="800" fill="#7c3aed">② RGBカラー＋共振器</text>

          <!-- Layer 2: 2-Stack Tandem WOLED + CGL -->
          <rect x="294" y="194" width="244" height="22" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="1.3"/>
          <text x="416" y="209" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">2階発光層 (WOLED) ＋ 電荷発生層(CGL)</text>
          <rect x="294" y="218" width="244" height="22" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.3"/>
          <text x="416" y="233" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">1階発光層 (WOLED) ← 2倍の明るさ!</text>
          <text x="554" y="218" font-size="10.8" font-weight="800" fill="#b45309">③ 2層タンデム発光</text>
          <text x="554" y="233" font-size="9.5" font-weight="600" fill="#475569">高輝度＆焼き付き防止</text>

          <!-- Layer 1: Monocrystalline Si CMOS Backplane -->
          <rect x="294" y="246" width="244" height="40" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <text x="416" y="264" text-anchor="middle" font-size="10.8" font-weight="800" fill="#f8fafc">単結晶シリコン CMOS 駆動回路</text>
          <text x="416" y="279" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">(4P-2C 輝度補償 ＋ 240Hz高速ドライバ)</text>
          <text x="554" y="264" font-size="10.8" font-weight="800" fill="#1e293b">④ Si半導体基板</text>
          <text x="554" y="279" font-size="9.5" font-weight="600" fill="#475569">応答0.01ms・残像ゼロ</text>

          <!-- Performance badge bar -->
          <rect x="294" y="298" width="380" height="24" rx="12" fill="#dbeafe" stroke="#2563eb"/>
          <text x="484" y="314" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1e40af">最大 4,000 cd/m² ・ DCI-P3広色域 ・ ブラックアウトフリー連写</text>
        `,cards:[{label:"なにをする部品？",line1:"ファインダー映像を自ら発光して",line2:"描き出すEVF最大の心臓部パネル"},{label:"スゴい工夫・秘密",line1:"Siチップ直上へ2層発光＋MLAを集積",line2:"4,000 nits・240fps・応答0.01ms"},{label:"撮影でどう嬉しい？",line1:"真夏の太陽も夜の黒も肉眼並みに再現",line2:"高速動体も残像ゼロでピント合わせ！"}]});case"evf_oled_alignment":return i({badge:"E15",title:"マイクロOLED 3点μm光軸チルト調整フレーム ＆ 真鍮レベリングネジ",analogy:"カメラ三脚の足のように3点で画面の傾きを1/100度単位で揃える「精密水平台」",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Left: Front view of 3-point kinematic Kovar alignment frame -->
          <rect x="24" y="84" width="332" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="190" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">3点キネマティック（三脚原理）調芯フレーム</text>

          <!-- Low-CTE Kovar frame -->
          <rect x="84" y="132" width="212" height="154" rx="12" fill="url(#e15-steel)" stroke="#475569" stroke-width="2" filter="url(#e15-sh)"/>
          <rect x="116" y="156" width="148" height="106" rx="5" fill="url(#e15-oled)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="190" y="214" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">Micro-OLED 画面</text>

          <!-- 3 Brass fine-pitch leveling screws (M1.4 x P0.20) at triangle vertices -->
          <circle cx="190" cy="136" r="14" fill="url(#e15-brass)" stroke="#713f12" stroke-width="2"/>
          <text x="190" y="140" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">A</text>
          <circle cx="96" cy="274" r="14" fill="url(#e15-brass)" stroke="#713f12" stroke-width="2"/>
          <text x="96" y="278" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">B</text>
          <circle cx="284" cy="274" r="14" fill="url(#e15-brass)" stroke="#713f12" stroke-width="2"/>
          <text x="284" y="278" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">C</text>

          <!-- Dashed kinematic triangle -->
          <polygon points="190,136 96,274 284,274" fill="none" stroke="#eab308" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="190" y="314" text-anchor="middle" font-size="10.5" font-weight="800" fill="#a16207">3本の極細真鍮ネジ（1回転＝わずか0.2mm移動）</text>

          <!-- Right: Side view showing tilt correction (<±0.03°) -->
          <rect x="372" y="84" width="320" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(386,92,198,"わずかに斜めだと片ボケ！",!1)}
          <line x1="406" y1="130" x2="406" y2="192" stroke="#94a3b8" stroke-dasharray="3 2"/>
          <rect x="404" y="132" width="12" height="58" rx="2" fill="#e11d48" transform="rotate(-11, 410, 161)"/>
          <text x="444" y="148" font-size="11" font-weight="800" fill="#881337">右端だけぼやける「片ボケ」</text>
          <text x="444" y="168" font-size="10.2" font-weight="600" fill="#475569">944万ドットの高精細ゆえ、わずか</text>
          <text x="444" y="185" font-size="10.2" font-weight="600" fill="#475569">0.1°傾くだけで四隅のピントがズレる</text>

          <rect x="372" y="214" width="320" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(386,222,224,"3点調芯＋低熱膨張コバール合金",!0)}
          <rect x="404" y="256" width="12" height="58" rx="2" fill="#16a34a"/>
          <text x="444" y="274" font-size="11" font-weight="800" fill="#14532d">チルト誤差 ±0.03° 未満へ校正！</text>
          <text x="444" y="294" font-size="10.2" font-weight="600" fill="#334155">・前後(Z)＋上下傾き＋左右傾きを独立調整</text>
          <text x="444" y="312" font-size="10.2" font-weight="600" fill="#334155">・温度変化で伸びにくいコバール合金採用</text>
        `,cards:[{label:"なにをする部品？",line1:"OLEDパネルの傾きと位置を工場で",line2:"ミクロン単位に追い込む調芯フレーム"},{label:"スゴい工夫・秘密",line1:"0.2mmピッチ真鍮ネジ×3とSUS予圧バネ",line2:"低熱膨張コバール合金で傾き±0.03°以内"},{label:"撮影でどう嬉しい？",line1:"左端から右端まで片ボケ一切なし",line2:"夏も冬も画面全域がシャープなまま！"}]});case"evf_tcon":return i({badge:"E16",title:"240Hz MIPI-DSI タイミングコントローラ（TCON）基板",analogy:"1秒に240回・944万個の光を1粒ずつ指揮する「超高速オーケストラ指揮者」",accent:"#059669",accentSoft:"#ecfdf5",body:`
          <!-- Left: Mainboard -> 4+4 lane MIPI-DSI Flex -->
          <rect x="24" y="138" width="112" height="142" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" filter="url(#e16-sh)"/>
          <text x="80" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">BIONZ XR</text>
          <text x="80" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e2e8f0">メイン基板</text>
          <text x="80" y="236" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">(VESA DSC圧縮)</text>

          <!-- Amber high-speed MIPI-DSI flex ribbon -->
          <rect x="136" y="182" width="76" height="54" rx="4" fill="url(#e16-kapton)" stroke="#92400e" stroke-width="1.5"/>
          <line x1="142" y1="194" x2="206" y2="194" stroke="#fef08a" stroke-width="1.8" marker-end="url(#e16-arrAmber)"/>
          <line x1="142" y1="209" x2="206" y2="209" stroke="#fef08a" stroke-width="1.8" marker-end="url(#e16-arrAmber)"/>
          <line x1="142" y1="224" x2="206" y2="224" stroke="#fef08a" stroke-width="1.8" marker-end="url(#e16-arrAmber)"/>
          <text x="174" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">4+4レーン高速線</text>

          <!-- Center: 8-Layer Emerald HDI TCON PCB -->
          <rect x="214" y="92" width="298" height="236" rx="12" fill="url(#e16-pcb)" stroke="#064e3b" stroke-width="2.2" filter="url(#e16-sh)"/>
          <text x="363" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#d1fae5">8層高密度 HDI TCON基板</text>

          <!-- TCON BGA ASIC -->
          <rect x="242" y="132" width="128" height="94" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
          <text x="306" y="162" text-anchor="middle" font-size="12" font-weight="900" fill="#38bdf8">TCON BGA</text>
          <text x="306" y="182" text-anchor="middle" font-size="9.8" font-weight="700" fill="#e2e8f0">・60/120/240Hz駆動</text>
          <text x="306" y="198" text-anchor="middle" font-size="9.8" font-weight="700" fill="#e2e8f0">・10-bit HDR処理</text>
          <text x="306" y="214" text-anchor="middle" font-size="9.8" font-weight="700" fill="#34d399">・Demuraムラ補正</text>

          <!-- Synchronous PMIC power block -->
          <rect x="388" y="132" width="104" height="94" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="440" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#fbbf24">OLED電源IC</text>
          <rect x="398" y="168" width="84" height="22" rx="4" fill="#dc2626"/>
          <text x="440" y="183" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">ELVDD +7.5V</text>
          <rect x="398" y="196" width="84" height="22" rx="4" fill="#2563eb"/>
          <text x="440" y="211" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">ELVSS −5.5V</text>

          <!-- Meander differential trace + Calibration EEPROM -->
          <rect x="242" y="240" width="250" height="68" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.2"/>
          <path d="M 256 266 L 274 266 L 274 256 L 284 256 L 284 276 L 294 276 L 294 256 L 304 256 L 304 266 L 330 266" fill="none" stroke="#facc15" stroke-width="2"/>
          <text x="342" y="266" font-size="10.5" font-weight="800" fill="#fef08a">等長蛇行配線（ズレ0ピコ秒）</text>
          <text x="256" y="294" font-size="9.5" font-weight="700" fill="#a7f3d0">1画素ごとの明るさムラを均一補正 (Demura)</text>

          <!-- Output arrow to OLED -->
          <line x1="516" y1="208" x2="554" y2="208" stroke="#059669" stroke-width="3.2" marker-end="url(#e16-arrGreen)"/>
          <rect x="562" y="138" width="128" height="142" rx="10" fill="url(#e16-oled)" stroke="#0f172a" stroke-width="2" filter="url(#e16-sh)"/>
          <text x="626" y="198" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">944万ドット</text>
          <text x="626" y="218" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Micro-OLED</text>
          <text x="626" y="242" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">最大 240fps!</text>
        `,cards:[{label:"なにをする部品？",line1:"カメラ頭脳からの映像データを翻訳し",line2:"OLEDを1秒240回光らせる専用制御基板"},{label:"スゴい工夫・秘密",line1:"MIPI 4+4レーン＋低ノイズ電源＋",line2:"画素ムラを消すDemura補正を内蔵"},{label:"撮影でどう嬉しい？",line1:"高速連写中も暗転や遅延がゼロで",line2:"滑らかな10-bit HDR階調が目に届く！"}]});case"evf_heatsink":return i({badge:"E17",title:"マイクロOLED背面 銅/アルミ複合ヒートシンク ＆ 熱伝導パッド",analogy:"熱いスマホを冷やす「極厚の銅プレート＋ひんやり冷却ジェル」",accent:"#ea580c",accentSoft:"#fff7ed",body:`
          <!-- Left-to-Right Thermal Dissipation Stack -->
          <!-- 1. Hot Micro-OLED Panel -->
          <rect x="34" y="114" width="66" height="190" rx="8" fill="url(#e17-oled)" stroke="#0f172a" stroke-width="2" filter="url(#e17-sh)"/>
          <text x="67" y="200" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">OLED</text>
          <text x="67" y="218" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">最大2.5W</text>
          <text x="67" y="234" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">発熱源</text>

          <!-- 2. High-elasticity Silicone TIM Pad (8.0 W/m·K) -->
          <rect x="108" y="122" width="38" height="174" rx="5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.8"/>
          <text x="127" y="202" text-anchor="middle" font-size="10" font-weight="900" fill="#0c4a6e" transform="rotate(-90, 127, 202)">高熱伝導TIMパッド (8.0 W/m·K)</text>

          <!-- 3. C1020 Oxygen-Free Copper Spreader Base -->
          <rect x="154" y="112" width="54" height="194" rx="6" fill="url(#e17-copper)" stroke="#9a3412" stroke-width="2" filter="url(#e17-sh)"/>
          <text x="181" y="204" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff" transform="rotate(-90, 181, 204)">無酸素銅(C1020)ベース</text>

          <!-- 4. Aluminum Micro-Fin Array -->
          ${Array.from({length:8}).map((t,e)=>`<rect x="208" y="${122+e*22}" width="64" height="13" rx="3" fill="url(#e17-steel)" stroke="#64748b" stroke-width="1.2"/>`).join("")}
          <text x="240" y="316" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">アルミ微細フィン</text>

          <!-- Heat flow arrows sweeping rightward & upward to Mg chassis -->
          <line x1="94" y1="154" x2="296" y2="154" stroke="#ef4444" stroke-width="3" marker-end="url(#e17-arrRed)"/>
          <line x1="94" y1="208" x2="296" y2="208" stroke="#f97316" stroke-width="3" marker-end="url(#e17-arrAmber)"/>
          <line x1="94" y1="262" x2="296" y2="262" stroke="#ef4444" stroke-width="3" marker-end="url(#e17-arrRed)"/>

          <!-- 5. Camera Magnesium Body Sink -->
          <rect x="308" y="106" width="84" height="206" rx="10" fill="url(#e17-mg)" stroke="#0f172a" stroke-width="2"/>
          <text x="350" y="198" text-anchor="middle" font-size="11.5" font-weight="800" fill="#f8fafc">Mg合金</text>
          <text x="350" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#cbd5e1">ボディ骨格</text>
          <text x="350" y="238" text-anchor="middle" font-size="10" font-weight="800" fill="#38bdf8">広面積へ放熱</text>

          <!-- Right Panel: Why Cooling Matters + NTC Thermistor -->
          <rect x="412" y="88" width="280" height="114" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.3"/>
          <text x="428" y="112" font-size="12" font-weight="800" fill="#9a3412">🔥 温度上昇を ΔT &lt; 12℃ に抑制！</text>
          <text x="428" y="136" font-size="10.8" font-weight="700" fill="#334155">・有機ELは高温だと寿命が縮む弱点がある</text>
          <text x="428" y="158" font-size="10.8" font-weight="700" fill="#334155">・銅で素早く熱を吸い、アルミ＆骨格へ逃がす</text>
          <text x="428" y="180" font-size="10.8" font-weight="700" fill="#c2410c">・夏場の4,000 nits連続表示でも焼き付き防止</text>

          <rect x="412" y="214" width="280" height="114" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="428" y="238" font-size="12" font-weight="800" fill="#1e40af">🌡️ 内蔵NTC温度センサーで色味を自動補正</text>
          <text x="428" y="262" font-size="10.8" font-weight="700" fill="#334155">・OLEDは温度が変わると赤/青の色味が変化</text>
          <text x="428" y="284" font-size="10.8" font-weight="700" fill="#334155">・背面温度を常時監視しTCONへ即フィードバック</text>
          <text x="428" y="306" font-size="10.8" font-weight="700" fill="#0369a1">→ どんな気温でも正確なホワイトバランス！</text>
        `,cards:[{label:"なにをする部品？",line1:"明るく光るOLEDの熱を素早く吸い",line2:"カメラ本体の金属骨格へ逃がす冷却器"},{label:"スゴい工夫・秘密",line1:"銅ベース＋アルミフィン＋TIMパッド",line2:"温度センサー内蔵で色ズレも自動補正"},{label:"撮影でどう嬉しい？",line1:"真夏の長時間撮影でも画面が暗くならず",line2:"色も正確・焼き付き寿命も大幅アップ！"}]});case"evf_housing":return i({badge:"E18",title:"防塵防滴マグネシウム合金EVF鏡筒 ＆ 内部遮光バッフル",analogy:"全レンズをミクロン精度で支え迷光を飲み込む「真っ黒な精密トンネル装甲」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Main longitudinal cutaway of AZ91D Thixomolded Mg Barrel -->
          <!-- Outer Mg housing walls top & bottom with knife-edge sawtooth internal baffles -->
          <path d="M 48 96 L 454 96 L 454 134 L 424 134 L 408 148 L 392 134 L 368 134 L 352 148 L 336 134 L 310 134 L 294 148 L 278 134 L 250 134 L 234 148 L 218 134 L 188 134 L 172 148 L 156 134 L 48 134 Z" fill="url(#e18-mg)" stroke="#0f172a" stroke-width="2" filter="url(#e18-sh)"/>
          <path d="M 48 318 L 454 318 L 454 280 L 424 280 L 408 266 L 392 280 L 368 280 L 352 266 L 336 280 L 310 280 L 294 266 L 278 280 L 250 280 L 234 266 L 218 280 L 188 280 L 172 266 L 156 280 L 48 280 Z" fill="url(#e18-mg)" stroke="#0f172a" stroke-width="2" filter="url(#e18-sh)"/>

          <!-- Interior ultra-black optical tunnel -->
          <rect x="52" y="148" width="398" height="118" fill="#0f172a" fill-opacity="0.06"/>

          <!-- Coaxial seated optical elements (G4, G2/G3, G1, OLED) -->
          <ellipse cx="122" cy="207" rx="14" ry="52" fill="url(#e18-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <ellipse cx="222" cy="207" rx="15" ry="48" fill="url(#e18-glassEd)" stroke="#0d9488" stroke-width="1.6"/>
          <ellipse cx="322" cy="207" rx="12" ry="44" fill="url(#e18-glass)" stroke="#0891b2" stroke-width="1.6"/>
          <rect x="418" y="160" width="18" height="94" rx="3" fill="url(#e18-oled)" stroke="#0f172a" stroke-width="1.6"/>

          <!-- Center optical axis line (±10μm coaxial tolerance) -->
          <line x1="36" y1="207" x2="462" y2="207" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="7 4"/>

          <!-- Diagonal stray light ray trapped and killed by sawtooth knife-edge baffle! -->
          <line x1="414" y1="176" x2="294" y2="148" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#e18-arrAmber)"/>
          <circle cx="294" cy="148" r="8" fill="#ef4444" fill-opacity="0.25" stroke="#ef4444" stroke-width="1.6"/>
          <text x="294" y="170" text-anchor="middle" font-size="10" font-weight="900" fill="#dc2626">迷光を吸収・消滅!</text>

          <!-- EPDM O-ring dust/water seals on left & right openings -->
          <circle cx="56" cy="134" r="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="56" cy="280" r="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="446" cy="134" r="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="446" cy="280" r="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>

          <!-- Right Explanation Panel with numbered callouts -->
          <rect x="478" y="88" width="214" height="238" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="492" y="112" font-size="12" font-weight="800" fill="#0f172a">マグネシウム鏡筒の4大性能</text>
          ${n(352,114,506,142,1,"AZ91D マグネシウム合金","軽くて超高剛性・放熱性も抜群","#334155")}
          ${n(352,148,506,190,2,"ノコギリ刃 遮光バッフル","壁面反射の白浮きを完全吸収","#ea580c")}
          ${n(222,207,506,238,3,"光軸偏心 ±10μm 以内","全レンズの中心を髪の1/8精度で整列","#0284c7")}
          ${n(446,280,506,286,4,"全周EPDM防塵防滴シール","雨・ホコリ・湿気をシャットアウト","#059669")}
        `,cards:[{label:"なにをする部品？",line1:"レンズ群とOLEDを1つの光軸上に",line2:"強固に支えて守るマグネシウム骨格"},{label:"スゴい工夫・秘密",line1:"内壁のギザギザ遮光バッフルと",line2:"±10μmの超精密加工＋EPDM密閉"},{label:"撮影でどう嬉しい？",line1:"プロ機の過酷な振動や雨天撮影でも",line2:"コントラスト最高のクリアな視界！"}]});default:return null}}function u(l){switch(l){case"evf_eyepiece_shutter":return i({badge:"E19",title:"内蔵アイピース遮光シャッター幕 ＆ サイドスライドレバー",analogy:"太陽の虫眼鏡焼けと夜の迷光を一発で防ぐ「ファインダー内蔵の遮光カーテン」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: OPEN state (normal shooting) -->
          <rect x="24" y="84" width="208" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="128" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">通常撮影時：幕オープン</text>
          <rect x="52" y="124" width="152" height="114" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <rect x="64" y="136" width="128" height="90" rx="6" fill="url(#e19-oled)"/>
          <!-- Retracted left & right blades -->
          <rect x="64" y="136" width="14" height="90" fill="#0f172a"/>
          <rect x="178" y="136" width="14" height="90" fill="#0f172a"/>
          <text x="128" y="186" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">全画面クリア!</text>
          <!-- Side lever UP -->
          <rect x="210" y="142" width="12" height="32" rx="4" fill="url(#e19-steel)" stroke="#475569"/>
          <text x="128" y="264" text-anchor="middle" font-size="10.8" font-weight="700" fill="#334155">レバーを上げるだけ</text>
          <text x="128" y="284" text-anchor="middle" font-size="10.2" font-weight="600" fill="#64748b">防曇窓(E03)の直後1.2mmの</text>
          <text x="128" y="302" text-anchor="middle" font-size="10.2" font-weight="600" fill="#64748b">極薄スキマへスッと格納</text>

          <!-- Center arrow -->
          <line x1="238" y1="184" x2="266" y2="184" stroke="#475569" stroke-width="3" marker-end="url(#e19-arrSlate)"/>

          <!-- Center: CLOSED state (1.5mm overlap blackout) -->
          <rect x="272" y="84" width="208" height="248" rx="11" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
          <text x="376" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">三脚・放置時：幕クローズ</text>
          <rect x="300" y="124" width="152" height="114" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <!-- Two matte-black shutter curtains overlapping by 1.5mm at center! -->
          <rect x="312" y="136" width="68" height="90" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
          <rect x="372" y="136" width="68" height="90" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
          <rect x="372" y="136" width="8" height="90" fill="#eab308" fill-opacity="0.35"/>
          <text x="376" y="180" text-anchor="middle" font-size="11.5" font-weight="900" fill="#f8fafc">完全遮光!</text>
          <text x="376" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">中央1.5mm重なり</text>
          <!-- Side lever DOWN -->
          <rect x="458" y="194" width="12" height="32" rx="4" fill="#ea580c" stroke="#9a3412"/>
          <text x="376" y="264" text-anchor="middle" font-size="10.8" font-weight="800" fill="#b45309">左右から両開きで密着!</text>
          <text x="376" y="284" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">光漏れゼロの重なり構造で</text>
          <text x="376" y="302" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">1粒の光も奥へ通さない</text>

          <!-- Right: 2 Critical Real-World Protections -->
          <rect x="494" y="84" width="198" height="118" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.3"/>
          ${g(522,114,9)}
          <text x="544" y="116" font-size="11.5" font-weight="800" fill="#9a3412">太陽の虫眼鏡焼損を防御</text>
          <text x="506" y="146" font-size="10.2" font-weight="600" fill="#334155">接眼レンズが虫眼鏡のように</text>
          <text x="506" y="164" font-size="10.2" font-weight="600" fill="#334155">太陽光を集めてOLEDを焦がす</text>
          <text x="506" y="182" font-size="10.2" font-weight="800" fill="#c2410c">事故をシャッターで100%防止!</text>

          <rect x="494" y="214" width="198" height="118" rx="10" fill="#eef2ff" stroke="#a5b4fc" stroke-width="1.3"/>
          <text x="506" y="238" font-size="11.5" font-weight="800" fill="#312e81">🌌 星空・夜景の長秒露出</text>
          <text x="506" y="264" font-size="10.2" font-weight="600" fill="#334155">三脚で目を離して撮るとき、</text>
          <text x="506" y="282" font-size="10.2" font-weight="600" fill="#334155">後ろの街灯やスマホ光が逆流</text>
          <text x="506" y="300" font-size="10.2" font-weight="800" fill="#4338ca">する露出ムラをピタッと遮断!</text>
        `,cards:[{label:"なにをする部品？",line1:"レバー操作で接眼窓の裏側を閉じる",line2:"両開き式の内蔵ブラックシャッター"},{label:"スゴい工夫・秘密",line1:"隙間1.2mmの薄型空間に収まり",line2:"中央1.5mmオーバーラップで光漏れ0"},{label:"撮影でどう嬉しい？",line1:"屋外三脚待機中のOLED太陽焼けや",line2:"天体撮影の迷光カブリを完全防止！"}]});case"evf_gaze_ir_optics":return i({badge:"E20",title:"視線入力AF 850nm 狭帯域バンドパスフィルター ＆ IRリレー鏡筒",analogy:"太陽の雑音光を99.99%弾き850nmだけ通す「VIP専用の赤外線関所」",accent:"#be123c",accentSoft:"#fff1f2",body:`
          <!-- Left: Spectral Transmittance Graph (400nm - 1000nm) -->
          <rect x="24" y="84" width="372" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="210" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#881337">📊 光の選別グラフ（OD4+ ＝ 不要光を 99.99% カット!）</text>

          <!-- Graph Axes -->
          <line x1="60" y1="274" x2="372" y2="274" stroke="#475569" stroke-width="1.8"/>
          <line x1="60" y1="126" x2="60" y2="274" stroke="#475569" stroke-width="1.8"/>
          <text x="52" y="140" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">100%</text>
          <text x="52" y="274" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">0%</text>

          <!-- Visible light sunlight zone (BLOCKED!) -->
          <rect x="64" y="136" width="184" height="136" fill="url(#e20-oled)" fill-opacity="0.16"/>
          <text x="156" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#64748b">可視光 (400〜700nm)</text>
          <text x="156" y="184" text-anchor="middle" font-size="11" font-weight="900" fill="#e11d48">❌ 99.99% ブロック!</text>

          <!-- Sharp 850nm ± 18nm bandpass spike! -->
          <path d="M 62 272 L 268 272 L 284 136 L 316 136 L 332 272 L 368 272" fill="#fb7185" fill-opacity="0.32" stroke="#e11d48" stroke-width="3" stroke-linejoin="round"/>
          <text x="300" y="130" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">850nm±18nm だけ通過!</text>

          <!-- X-axis wavelength labels -->
          <text x="72" y="290" font-size="9.5" font-weight="700" fill="#64748b">400</text>
          <text x="154" y="290" font-size="9.5" font-weight="700" fill="#64748b">600</text>
          <text x="234" y="290" font-size="9.5" font-weight="700" fill="#64748b">750</text>
          <text x="300" y="290" text-anchor="middle" font-size="10.5" font-weight="900" fill="#be123c">850nm</text>
          <text x="356" y="290" font-size="9.5" font-weight="700" fill="#64748b">950</text>
          <text x="210" y="316" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">アイセンサー(940nm)や太陽光ノイズも完全分離</text>

          <!-- Right: Vertical Optical Cross-Section of BPF + Molded IR Aspheric Relay Barrel -->
          <rect x="412" y="84" width="280" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          <text x="552" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#881337">IRリレー結像鏡筒の断面</text>

          <!-- Mixed sunlight + 850nm IR coming down from top -->
          <line x1="484" y1="118" x2="484" y2="150" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#e20-arrAmber)"/>
          <line x1="552" y1="118" x2="552" y2="152" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="4 2" marker-end="url(#e20-arrRed)"/>
          <text x="456" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">太陽光❌</text>
          <text x="614" y="138" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">850nm瞳像✅</text>

          <!-- Black optical barrel housing -->
          <rect x="488" y="156" width="128" height="122" rx="10" fill="url(#e20-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="504" y="160" width="96" height="114" fill="#ffffff"/>
          <!-- Narrowband 850nm BPF filter plate -->
          <rect x="504" y="160" width="96" height="16" fill="#be123c"/>
          <text x="552" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">850nm BPF (OD4+)</text>
          <!-- Molded aspheric IR lens -->
          <path d="M 510 202 Q 552 182 594 202 Q 552 224 510 202 Z" fill="url(#e20-glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="552" y="206" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">非球面IRレンズ</text>
          <!-- Converging 850nm rays onto sensor below -->
          <line x1="524" y1="210" x2="546" y2="270" stroke="#e11d48" stroke-width="2.2"/>
          <line x1="580" y1="210" x2="558" y2="270" stroke="#e11d48" stroke-width="2.2"/>
          <!-- Bottom 307K NIR CMOS sensor -->
          <rect x="514" y="274" width="76" height="24" rx="4" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.6"/>
          <text x="552" y="290" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e0e7ff">視線センサー E07</text>
          <text x="552" y="318" text-anchor="middle" font-size="10.2" font-weight="800" fill="#881337">角膜輝点の検出誤差 &lt; 0.3° を実現!</text>
        `,cards:[{label:"なにをする部品？",line1:"850nm赤外線だけを通過させ、",line2:"瞳の像を視線センサーへくっきり結ぶ"},{label:"スゴい工夫・秘密",line1:"OD4+(99.99%遮断)の狭帯域フィルタと",line2:"850nm専用設計の非球面リレーレンズ"},{label:"撮影でどう嬉しい？",line1:"真夏の強い逆光や屋外でも誤動作せず",line2:"視線入力AFが安定して瞳を追い続ける"}]});case"evf_diopter_lock":return i({badge:"E21",title:"プッシュロック式 視度ダイヤル・スターラチェットクラッチ",analogy:"引っ張って回し押し込んでロックする「高級腕時計のリューズ安全機構」",accent:"#0369a1",accentSoft:"#e0f2fe",body:`
          <!-- Left: PUSHED IN (LOCKED state) -->
          <rect x="24" y="84" width="328" height="248" rx="11" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
          ${f(42,94,214,"押し込み状態（通常撮影＝ロック🔒）",!0)}

          <!-- Fixed housing star ratchet teeth (24-tooth) -->
          <path d="M 106 142 L 136 142 L 146 154 L 136 166 L 146 178 L 136 190 L 146 202 L 136 214 L 146 226 L 136 238 L 106 238 Z" fill="url(#e21-steel)" stroke="#475569" stroke-width="1.6"/>
          <!-- Mating dial star ratchet meshed tightly! -->
          <path d="M 148 142 L 138 154 L 148 166 L 138 178 L 148 190 L 138 202 L 148 214 L 138 226 L 148 238 L 222 238 L 222 142 Z" fill="url(#e21-mg)" stroke="#0f172a" stroke-width="1.8" filter="url(#e21-sh)"/>
          <text x="186" y="194" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">完全噛合!</text>
          <text x="186" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fde047">24歯スターギア</text>
          <!-- Push inward arrow -->
          <line x1="278" y1="190" x2="232" y2="190" stroke="#059669" stroke-width="3" marker-end="url(#e21-arrGreen)"/>
          <text x="284" y="178" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">← 押し込む</text>
          <text x="188" y="274" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">物理的に歯が噛み合い回転不能！</text>
          <text x="188" y="296" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">バッグの擦れ・首掛け時の接触でも</text>
          <text x="188" y="314" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">視度が勝手に動く事故を 0 に防止</text>

          <!-- Right: PULLED OUT (ADJUST state with dual ball detents) -->
          <rect x="368" y="84" width="324" height="248" rx="11" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.4"/>
          ${f(386,94,232,"引き出し状態（視度調整＝クリック🔄）",!0)}

          <!-- Fixed teeth -->
          <path d="M 398 142 L 428 142 L 438 154 L 428 166 L 438 178 L 428 190 L 438 202 L 428 214 L 438 226 L 428 238 L 398 238 Z" fill="url(#e21-steel)" stroke="#475569" stroke-width="1.6"/>
          <!-- Pulled-out dial disengaged cleanly (gap shown!) -->
          <path d="M 488 142 L 478 154 L 488 166 L 478 178 L 488 190 L 478 202 L 488 214 L 478 226 L 488 238 L 564 238 L 564 142 Z" fill="url(#e21-mg)" stroke="#0284c7" stroke-width="2" filter="url(#e21-sh)"/>
          <!-- Disengagement gap highlight -->
          <line x1="440" y1="190" x2="476" y2="190" stroke="#0284c7" stroke-width="2.2" marker-start="url(#e21-arrBlue)" marker-end="url(#e21-arrBlue)"/>
          <text x="458" y="176" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369a1">離脱!</text>

          <!-- Dual steel ball detents + CuBe2 springs top & bottom -->
          <circle cx="526" cy="138" r="7" fill="url(#e21-steel)" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="526" cy="242" r="7" fill="url(#e21-steel)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="620" y="156" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">対向鋼球デテント</text>
          <text x="620" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">(0.25m⁻¹×全28段)</text>
          <!-- Pull outward & rotate arrow -->
          <line x1="572" y1="194" x2="612" y2="194" stroke="#d97706" stroke-width="3" marker-end="url(#e21-arrAmber)"/>
          <text x="626" y="216" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">引き出して回す →</text>

          <text x="530" y="276" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">「カチッ、カチッ」と精密クリック！</text>
          <text x="530" y="298" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">2点の鋼球とベリリウム銅バネで</text>
          <text x="530" y="316" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">0.25ディオプター刻みの極上操作感</text>
        `,cards:[{label:"なにをする部品？",line1:"視度ダイヤルを押し込んで固定し、",line2:"引き出した時だけ回せる安全クラッチ"},{label:"スゴい工夫・秘密",line1:"24歯スターラチェット＋2点鋼球で",line2:"誤回転ゼロと全28段の心地よいクリック"},{label:"撮影でどう嬉しい？",line1:"撮影中に服やバッグと擦れても",line2:"ピントがズレるイライラが完全消滅！"}]});case"evf_polarizer_qwp":return i({badge:"E22",title:"直線偏光板 ＋ λ/4 波長板 コンボ反射防止フィルター",analogy:"外から入った光をUターン出口で完全に閉じ込める「光のマジック一方通行ドア」",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          <!-- Optical stack left to right: External Light -> Linear Polarizer -> QWP (λ/4) -> OLED Mirror -->
          <text x="360" y="96" text-anchor="middle" font-size="12.2" font-weight="800" fill="#312e81">✨ どうして外光のイヤな反射（ゴースト）が 99.5% 消えるの？</text>

          <!-- Vertical optical layers -->
          <!-- Layer 1: Linear Polarizer (Vertical slit ↕) -->
          <rect x="206" y="114" width="34" height="200" rx="5" fill="#312e81" stroke="#1e1b4b" stroke-width="1.8" filter="url(#e22-sh)"/>
          <text x="223" y="218" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff" transform="rotate(-90, 223, 218)">直線偏光板（縦 ↕ のみ通す）</text>

          <!-- Layer 2: Quarter-Wave Plate (λ/4) -->
          <rect x="358" y="114" width="36" height="200" rx="5" fill="url(#e22-ar)" stroke="#6d28d9" stroke-width="1.8" filter="url(#e22-sh)"/>
          <text x="376" y="218" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff" transform="rotate(-90, 376, 218)">λ/4 波長板（回転へ変換）</text>

          <!-- Layer 3: Reflective OLED Metal Anode -->
          <rect x="526" y="114" width="28" height="200" rx="5" fill="url(#e22-steel)" stroke="#334155" stroke-width="2" filter="url(#e22-sh)"/>
          <text x="540" y="218" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a" transform="rotate(-90, 540, 218)">OLED 金属反射面</text>

          <!-- INCOMING EXTERNAL STRAY SUNLIGHT (Top Path, moving Right ->) -->
          ${g(54,152,11)}
          <text x="54" y="182" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">逆流外光</text>
          <line x1="76" y1="152" x2="200" y2="152" stroke="#f59e0b" stroke-width="3" marker-end="url(#e22-arrAmber)"/>
          <text x="140" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">① いろんな向きの波</text>

          <!-- After Linear Polarizer -> Vertical ↕ wave -->
          <line x1="244" y1="152" x2="352" y2="152" stroke="#0284c7" stroke-width="3" marker-end="url(#e22-arrBlue)"/>
          <text x="298" y="140" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">② 縦波 ↕ だけ通過</text>

          <!-- After λ/4 QWP -> Right-handed circular ↻ wave -->
          <line x1="398" y1="152" x2="520" y2="152" stroke="#7c3aed" stroke-width="3" marker-end="url(#e22-arrPurple)"/>
          <text x="459" y="140" text-anchor="middle" font-size="11" font-weight="900" fill="#6d28d9">③ 右回り ↻ に変化</text>

          <!-- REFLECTION AT OLED MIRROR: Flips rotation ↻ -> ↺ !! -->
          <path d="M 526 154 C 508 178 508 228 526 254" fill="none" stroke="#e11d48" stroke-width="3" marker-end="url(#e22-arrRed)"/>
          <rect x="564" y="176" width="128" height="62" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
          <text x="628" y="198" text-anchor="middle" font-size="11" font-weight="900" fill="#9f1239">④ 鏡反射で逆回転!</text>
          <text x="628" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">右回り ↻ → 左回り ↺</text>
          <text x="628" y="230" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">(ここが最大の魔法!)</text>

          <!-- RETURN PATH (Bottom Path, moving Left <-) -->
          <!-- Left-handed ↺ -> through λ/4 QWP -> becomes HORIZONTAL ↔ !! -->
          <line x1="522" y1="256" x2="400" y2="256" stroke="#e11d48" stroke-width="3" marker-end="url(#e22-arrRed)"/>
          <text x="459" y="276" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">⑤ 左回り ↺ で戻る</text>

          <line x1="354" y1="256" x2="256" y2="256" stroke="#dc2626" stroke-width="3.2" marker-end="url(#e22-arrRed)"/>
          <text x="305" y="282" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">⑥ 横波 ↔ に90°回転!</text>

          <!-- BLOCKED at vertical Linear Polarizer! -->
          <circle cx="238" cy="256" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2.6"/>
          <text x="238" y="261" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">✕</text>
          <rect x="26" y="232" width="168" height="58" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="110" y="254" text-anchor="middle" font-size="11" font-weight="900" fill="#14532d">✅ 出口で 99.5% ブロック!</text>
          <text x="110" y="274" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">縦の隙間を横波は通れず消滅!</text>
          <text x="110" y="328" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">※ 一方、OLED本来の映像光は素通り!</text>
        `,cards:[{label:"なにをする部品？",line1:"目の側から逆流した外光がOLEDに",line2:"反射して戻るゴーストを消す円偏光板"},{label:"スゴい工夫・秘密",line1:"反射の瞬間に光の回転が逆転する",line2:"物理法則で外光反射を99.5%以上カット"},{label:"撮影でどう嬉しい？",line1:"メガネ越しや晴天時でも画面が白く",line2:"霞まず、漆黒のコントラストを維持！"}]});case"evf_oled_mla":return i({badge:"E23",title:"オンチップ六角マイクロレンズアレイ (MLA) ＆ 薄膜封止 (TFE)",analogy:"1画素ごとの電球に超極小の虫眼鏡を載せた「2倍明るくする光の集光ドーム」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: NG Without MLA (wide rays wasted!) vs Center: OK With Hexagonal MLA (2.2x brighter!) -->
          <rect x="24" y="84" width="212" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(40,92,180,"MLAなし：斜め光が無駄に",!1)}
          <!-- Flat top pixel -->
          <rect x="64" y="226" width="132" height="22" rx="3" fill="#22c55e"/>
          <rect x="64" y="250" width="132" height="26" rx="3" fill="#fde047" stroke="#ca8a04"/>
          <text x="130" y="267" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">OLED 発光画素</text>
          <!-- Rays scattering sideways & lost! -->
          <line x1="130" y1="226" x2="130" y2="146" stroke="#16a34a" stroke-width="2.6" marker-end="url(#e23-arrGreen)"/>
          <line x1="130" y1="226" x2="54" y2="178" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e23-arrRed)"/>
          <line x1="130" y1="226" x2="206" y2="178" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e23-arrRed)"/>
          <text x="130" y="302" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">横へ逃げた光は目に届かず</text>
          <text x="130" y="318" text-anchor="middle" font-size="10.2" font-weight="600" fill="#881337">電池ばかり食って暗い…</text>

          <!-- Center: OK With On-Chip Hexagonal MLA + Symmetrical OCCF + ALD TFE -->
          <rect x="248" y="84" width="256" height="248" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(264,92,224,"MLA＋TFE＋OCCF：正面光 2.2倍!",!0)}

          <!-- Focused parallel rays straight upward to Eye! -->
          <line x1="340" y1="168" x2="340" y2="122" stroke="#0284c7" stroke-width="2.8" marker-end="url(#e23-arrBlue)"/>
          <line x1="376" y1="160" x2="376" y2="122" stroke="#10b981" stroke-width="3" marker-end="url(#e23-arrGreen)"/>
          <line x1="412" y1="168" x2="412" y2="122" stroke="#0284c7" stroke-width="2.8" marker-end="url(#e23-arrBlue)"/>

          <!-- Sculpted On-Chip Microlens Dome -->
          <path d="M 314 196 Q 376 138 438 196 Z" fill="url(#e23-glass)" stroke="#0284c7" stroke-width="2" filter="url(#e23-sh)"/>
          <text x="376" y="185" text-anchor="middle" font-size="10" font-weight="900" fill="#0c4a6e">オンチップMLA</text>
          <!-- Symmetrical OCCF Color Filter -->
          <rect x="314" y="198" width="124" height="22" rx="3" fill="#22c55e" stroke="#15803d"/>
          <text x="376" y="213" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">対称OCCF カラーフィルタ</text>
          <!-- ALD Inorganic/Organic TFE Hermetic Barrier -->
          <rect x="314" y="222" width="124" height="14" rx="2" fill="#a855f7"/>
          <text x="376" y="233" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">ALD薄膜封止 (水分0!)</text>
          <!-- OLED Emitter -->
          <rect x="314" y="238" width="124" height="26" rx="3" fill="#fde047" stroke="#ca8a04"/>
          <text x="376" y="255" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">OLED 発光画素 (6.3μm)</text>
          <!-- Bent wide rays gathered inside dome! -->
          <path d="M 376 238 L 336 186 L 340 168" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3 2"/>
          <path d="M 376 238 L 416 186 L 412 168" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="376" y="294" text-anchor="middle" font-size="10.8" font-weight="800" fill="#14532d">斜めの光を正面へギュッと集光!</text>
          <text x="376" y="314" text-anchor="middle" font-size="10.2" font-weight="700" fill="#166534">同じ電力で明るさ 1.8〜2.2倍 ＆ 省エネ!</text>

          <!-- Right: Top-down Hexagonal Close-Packed MLA Honeycomb View -->
          <rect x="518" y="84" width="174" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="605" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">真上から見た六角配列</text>
          <!-- Close-packed RGB hexagonal domes -->
          ${[[572,152,"#ef4444","R"],[612,152,"#22c55e","G"],[652,152,"#3b82f6","B"],[552,186,"#3b82f6","B"],[592,186,"#ef4444","R"],[632,186,"#22c55e","G"],[572,220,"#22c55e","G"],[612,220,"#3b82f6","B"],[652,220,"#ef4444","R"]].map(([t,e,r,o])=>`
              <circle cx="${t}" cy="${e}" r="18" fill="${r}" fill-opacity="0.24" stroke="${r}" stroke-width="1.8"/>
              <circle cx="${Number(t)-4}" cy="${Number(e)-4}" r="5" fill="#ffffff" opacity="0.8"/>
              <text x="${t}" y="${Number(e)+4}" text-anchor="middle" font-size="10" font-weight="900" fill="${r}">${o}</text>`).join("")}
          <text x="605" y="268" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">ハチの巣（六角最密）配置</text>
          <text x="605" y="288" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">隙間を極限まで減らし</text>
          <text x="605" y="306" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">4,000 ppi超＆DCI-P3達成</text>
        `,cards:[{label:"なにをする部品？",line1:"画素1粒ごとに極小レンズを載せ、",line2:"湿気を遮断しつつ光を正面へ集める層"},{label:"スゴい工夫・秘密",line1:"六角最密MLA＋原子層蒸着TFE封止で",line2:"同じ消費電力のまま明るさ最大2.2倍"},{label:"撮影でどう嬉しい？",line1:"バッテリー長持ち＆発熱も少ないのに",line2:"雪原や逆光でもクッキリ高輝度表示！"}]});case"evf_tcon_emi":return i({badge:"E24",title:"240Hz TCON 専用 RF EMI シールド缶 ＆ 接地クリップ枠",analogy:"超高速回路の電波漏れを閉じ込める「電子レンジの金網みたいな金属カバー」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          <!-- Cross-section of Stamped Cu-Ni-Zn Faraday Cage + Thermal Window + BeCu Ground Clips -->
          <!-- Top protected neighbors (Audio Mic, Wi-Fi 6E / GNSS) -->
          <rect x="44" y="84" width="184" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
          <text x="136" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">🎙️ 上部MIシュー音声マイク</text>
          <text x="136" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">ノイズ混入 ゼロ！</text>

          <rect x="246" y="84" width="184" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
          <text x="338" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">📡 Wi-Fi 6E / Bluetooth / GPS</text>
          <text x="338" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">電波干渉を 35dB 以上遮断！</text>

          <!-- Stamped Nickel-Silver (Cu-Ni-Zn) RF Faraday Shield Can with Thermal Window! -->
          <path d="M 64 268 L 64 156 L 188 156 L 188 168 L 288 168 L 288 156 L 412 156 L 412 268" fill="none" stroke="url(#e24-steel)" stroke-width="14" stroke-linejoin="round" filter="url(#e24-sh)"/>
          <path d="M 64 268 L 64 156 L 188 156 M 288 156 L 412 156 L 412 268" fill="none" stroke="#475569" stroke-width="1.8"/>

          <!-- Thermal TIM Window in center roof letting HEAT escape upward! -->
          <rect x="192" y="152" width="92" height="24" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
          <text x="238" y="168" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0c4a6e">放熱TIM窓</text>
          <line x1="238" y1="194" x2="238" y2="134" stroke="#ea580c" stroke-width="2.6" marker-end="url(#e24-arrAmber)"/>

          <!-- High-speed 240Hz TCON IC emitting trapped RF waves inside can -->
          <rect x="172" y="218" width="132" height="44" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <text x="238" y="244" text-anchor="middle" font-size="11.5" font-weight="900" fill="#38bdf8">240Hz TCON IC</text>

          <!-- Trapped RF waves bouncing back inside Faraday cage -->
          <path d="M 164 226 Q 112 206 86 184 L 116 208" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e24-arrRed)"/>
          <path d="M 312 226 Q 364 206 390 184 L 360 208" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#e24-arrRed)"/>
          <text x="122" y="236" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">高周波RFを封じ込め!</text>

          <!-- Emerald PCB base + BeCu grounding clip teeth -->
          <rect x="44" y="268" width="388" height="22" rx="4" fill="url(#e24-pcb)" stroke="#064e3b" stroke-width="1.6"/>
          <rect x="54" y="256" width="20" height="16" rx="3" fill="url(#e24-brass)" stroke="#92400e"/>
          <rect x="402" y="256" width="20" height="16" rx="3" fill="url(#e24-brass)" stroke="#92400e"/>
          <text x="238" y="283" text-anchor="middle" font-size="10" font-weight="800" fill="#d1fae5">TCON 8層基板 ＋ GND接地ライン</text>
          <text x="238" y="314" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">⚡ ベリリウム銅(BeCu)クリップで基板GNDへ逃がす!</text>

          <!-- Right explanation panel -->
          <rect x="454" y="84" width="238" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="468" y="108" font-size="12" font-weight="800" fill="#0f172a">3つの賢いシールド設計</text>
          ${n(412,168,482,144,1,"洋白(Cu-Ni-Zn)シールド缶","100MHz〜6GHzのノイズを35dB遮蔽","#475569")}
          ${n(284,162,482,198,2,"天井の「放熱専用窓」","電波は止めつつ熱だけTIMで上へ逃がす","#0284c7")}
          ${n(412,264,482,252,3,"BeCu接地バネクリップ","分解修理時にフタをパチンと着脱可","#d97706")}
          <rect x="468" y="286" width="210" height="34" rx="8" fill="#dbeafe"/>
          <text x="573" y="307" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">動画の「ジー」という音声ノイズを根絶</text>
        `,cards:[{label:"なにをする部品？",line1:"240Hz高速駆動する基板の電波ノイズ",line2:"を閉じ込める金属のファラデーケージ"},{label:"スゴい工夫・秘密",line1:"洋白シールド缶で35dB以上減衰しつつ",line2:"中央の放熱窓で冷却性能も犠牲にせず"},{label:"撮影でどう嬉しい？",line1:"動画マイクへのノイズ混入やWi-Fiの",line2:"通信低下ゼロで高画質・高音質記録！"}]});case"evf_baffle_seals":return i({badge:"E25",title:"EVF光学室 密閉防曇Oリング・植毛遮光バッフル環 ＆ 5点ビス群",analogy:"潜水艦の防水ゴムパッキン＋暗室の黒ビロード壁を1セットにした「光学防御キット」",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- 3-Column Visual Breakdown inside artboard -->
          <!-- Card A: Front & Rear Dual EPDM O-Rings -->
          <rect x="24" y="86" width="214" height="244" rx="11" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="131" y="110" text-anchor="middle" font-size="11.8" font-weight="800" fill="#1e40af">① 前後2重 EPDM Oリング</text>
          <!-- Barrel with compressed O-rings -->
          <rect x="52" y="132" width="158" height="84" rx="10" fill="url(#e25-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="74" y="144" width="114" height="60" rx="6" fill="#fefce8"/>
          <text x="131" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">乾燥密閉光学室</text>
          <!-- Glowing blue highlighted O-ring seals -->
          <ellipse cx="64" cy="174" rx="8" ry="34" fill="none" stroke="#38bdf8" stroke-width="6"/>
          <ellipse cx="198" cy="174" rx="8" ry="34" fill="none" stroke="#38bdf8" stroke-width="6"/>
          ${a(36,174,.9)}
          <text x="131" y="246" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1e3a8a">−20℃〜+50℃ 曇りゼロ!</text>
          <text x="131" y="270" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">湿気・砂塵を完全に遮断し</text>
          <text x="131" y="288" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">内部の低露点乾燥空気を保持</text>

          <!-- Card B: 3-Stage Velvet Flocked Micro-Baffle Rings -->
          <rect x="253" y="86" width="214" height="244" rx="11" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
          <text x="360" y="110" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">② 3段 植毛遮光バッフル環</text>
          <!-- 3 concentric velvet black rings with microscopic flock fibers -->
          <circle cx="360" cy="182" r="54" fill="#0f172a" stroke="#475569" stroke-width="2"/>
          <circle cx="360" cy="182" r="40" fill="#1e293b" stroke="#64748b" stroke-dasharray="2 2"/>
          <circle cx="360" cy="182" r="26" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <!-- Stray ray hitting velvet fibers and dying -->
          <line x1="274" y1="142" x2="318" y2="164" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#e25-arrAmber)"/>
          <text x="360" y="186" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">有効光路</text>
          <text x="360" y="256" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">極細ビロード繊維で光吸収</text>
          <text x="360" y="278" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">レンズ間の斜め迷光を無数の</text>
          <text x="360" y="296" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">黒い毛足に閉じ込めて消滅</text>

          <!-- Card C: 5 High-Tensile Thread-Locked Stainless Anchor Screws -->
          <rect x="482" y="86" width="210" height="244" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="587" y="110" text-anchor="middle" font-size="11.8" font-weight="800" fill="#92400e">③ 緩み止め付 5点精密ビス</text>
          <!-- Zoomed stainless screw with blue thread-lock patch -->
          <g transform="translate(587, 178)">
            <rect x="-24" y="-44" width="48" height="14" rx="5" fill="url(#e25-steel)" stroke="#475569" stroke-width="1.8"/>
            <line x1="-10" y1="-37" x2="10" y2="-37" stroke="#0f172a" stroke-width="2.2"/>
            <rect x="-10" y="-30" width="20" height="62" rx="3" fill="url(#e25-steel)" stroke="#475569" stroke-width="1.5"/>
            <!-- Blue nylon threadlock band -->
            <rect x="-11" y="-4" width="22" height="22" rx="2" fill="#2563eb" opacity="0.88"/>
            <text x="0" y="10" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">緩み止</text>
          </g>
          <text x="587" y="246" text-anchor="middle" font-size="10.8" font-weight="800" fill="#92400e">高張力SUS × 5点均等締結</text>
          <text x="587" y="270" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Oリングを全周均一に潰し</text>
          <text x="587" y="288" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">振動・落下でも気密を保持</text>
        `,cards:[{label:"なにをする部品？",line1:"EVF光学室の防水気密・迷光吸収・",line2:"筐体固定を担う3点セット防御キット"},{label:"スゴい工夫・秘密",line1:"前後EPDM Oリング＋3段植毛リング＋",line2:"緩み止め剤付5点SUSビスで完全密閉"},{label:"撮影でどう嬉しい？",line1:"豪雨や氷点下でも曇らずホコリ入らず",line2:"夜景の黒も引き締まった高コントラスト！"}]});case"evf_cavity_clamp":return i({badge:"E26",title:"EVF底面キャビティFPC抜け止めステンレスクランプ＆接地ブリッジ",analogy:"大事な高速ケーブルが絶対に抜けないよう押さえる「シートベルト付き金属ロック」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Cross-section of ZIF Connector + Urethane Pad + SUS304 Clamp + BeCu Ground Bridge -->
          <text x="360" y="96" text-anchor="middle" font-size="12.2" font-weight="800" fill="#0c4a6e">落下衝撃による「EVF突然ブラックアウト」を 100% 防ぐ圧着構造</text>

          <!-- Mainboard & Magnesium Skeleton base -->
          <rect x="48" y="264" width="424" height="32" rx="6" fill="url(#e26-pcb)" stroke="#064e3b" stroke-width="1.8"/>
          <text x="260" y="285" text-anchor="middle" font-size="11" font-weight="800" fill="#d1fae5">メイン基板 / マグネシウム合金骨格 (GND)</text>

          <!-- ZIF / B2B Connector + High-speed MIPI-DSI & IR Camera FPCs -->
          <rect x="148" y="232" width="128" height="32" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <text x="212" y="252" text-anchor="middle" font-size="10.2" font-weight="800" fill="#facc15">240Hz MIPI + IR 接続部</text>
          <!-- Amber FPC ribbons coming from EVF -->
          <path d="M 164 232 L 164 218 L 284 218 L 320 232" fill="none" stroke="url(#e26-kapton)" stroke-width="9" stroke-linecap="round"/>

          <!-- Soft Low-Rebound Urethane Compression Pad -->
          <rect x="150" y="198" width="124" height="24" rx="5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
          <text x="212" y="214" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0c4a6e">低反発ウレタン圧着パッド</text>

          <!-- Precision-Stamped SUS304 Stainless Clamp Plate bridged with 2 M1.4 screws -->
          <path d="M 88 264 L 88 176 L 348 176 L 348 264 L 324 264 L 324 196 L 112 196 L 112 264 Z" fill="url(#e26-steel)" stroke="#475569" stroke-width="2" filter="url(#e26-sh)"/>
          <text x="218" y="190" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">SUS304 ステンレスクランプ板</text>

          <!-- 2x M1.4 Stainless Screws -->
          <rect x="93" y="160" width="14" height="22" rx="3" fill="#475569"/>
          <rect x="329" y="160" width="14" height="22" rx="3" fill="#475569"/>
          <text x="100" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">M1.4ビス</text>
          <text x="336" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">M1.4ビス</text>

          <!-- BeCu Spring Grounding Finger Bridge on right -->
          <path d="M 348 206 Q 408 198 418 260" fill="none" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
          <text x="438" y="226" text-anchor="middle" font-size="9.8" font-weight="800" fill="#b45309">BeCu接地バネ</text>

          <!-- Downward uniform pressure arrows -->
          <line x1="184" y1="132" x2="184" y2="170" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e26-arrBlue)"/>
          <line x1="240" y1="132" x2="240" y2="170" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e26-arrBlue)"/>
          <text x="212" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">優しく均一に上からロック!</text>

          <!-- Right summary box -->
          <rect x="492" y="114" width="200" height="214" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="506" y="138" font-size="12" font-weight="800" fill="#0f172a">プロ機（α1 II等）の信頼構造</text>
          <text x="506" y="166" font-size="10.8" font-weight="800" fill="#0369a1">① 抜け止め 100% 保証</text>
          <text x="506" y="184" font-size="10" font-weight="600" fill="#475569">衝撃で極細コネクタが外れる</text>
          <text x="506" y="198" font-size="10" font-weight="600" fill="#475569">トラブルをウレタン圧着で根絶</text>
          <text x="506" y="226" font-size="10.8" font-weight="800" fill="#b45309">② EMIノイズ接地を兼務</text>
          <text x="506" y="244" font-size="10" font-weight="600" fill="#475569">BeCuバネがEVF〜骨格間を接地</text>
          <text x="506" y="272" font-size="10.8" font-weight="800" fill="#059669">③ 整備性も抜群</text>
          <text x="506" y="290" font-size="10" font-weight="600" fill="#475569">ビス2本外すだけでEVF単独</text>
          <text x="506" y="304" font-size="10" font-weight="600" fill="#475569">交換ができるプロサービス設計</text>
        `,cards:[{label:"なにをする部品？",line1:"EVF底面の極細ケーブル接続部を",line2:"上から押さえて抜けを防ぐ固定金具"},{label:"スゴい工夫・秘密",line1:"SUS押さえ板＋低反発ウレタンで",line2:"ケーブルを傷めず固定＆EMI接地も兼任"},{label:"撮影でどう嬉しい？",line1:"機材をぶつけたり運搬振動が続いても",line2:"ファインダー暗転トラブルが起きない！"}]});case"evf_eyecup_subframe":return i({badge:"E27",title:"大型ディープアイカップ着脱用 4点ねじステンレス受枠＆軌条",analogy:"大型アイカップをガッチリ支える「4点ボルト留めの鋼鉄スライドレール」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Front-isometric view of 4-screw SUS304 dovetail subframe -->
          <rect x="24" y="84" width="332" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="190" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">SUS304 4点均等締結・アリ溝スライド受枠</text>

          <!-- Stainless Subframe -->
          <rect x="76" y="128" width="228" height="162" rx="14" fill="url(#e27-steel)" stroke="#334155" stroke-width="2" filter="url(#e27-sh)"/>
          <rect x="112" y="152" width="156" height="114" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Left & Right Dovetail Slide Tracks -->
          <rect x="86" y="148" width="18" height="122" rx="3" fill="#334155"/>
          <rect x="276" y="148" width="18" height="122" rx="3" fill="#334155"/>
          <!-- 4 Corner M1.4 Stainless Screws -->
          <circle cx="95" cy="140" r="7" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>
          <circle cx="285" cy="140" r="7" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>
          <circle cx="95" cy="278" r="7" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>
          <circle cx="285" cy="278" r="7" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>
          <!-- Bottom spring positive lock notch -->
          <rect x="164" y="274" width="52" height="14" rx="4" fill="#d97706" stroke="#92400e"/>
          <text x="190" y="285" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">ロック爪</text>
          <text x="190" y="212" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">標準 / 深型 両対応!</text>
          <!-- Slide-down arrow -->
          <line x1="190" y1="116" x2="190" y2="146" stroke="#059669" stroke-width="3" marker-end="url(#e27-arrGreen)"/>
          <text x="190" y="314" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">上からスッと差し込んで「カチッ」とロック</text>

          <!-- Right: Why Dovetail + 4-Screw Stainless matters -->
          <rect x="374" y="84" width="318" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="390" y="108" font-size="12" font-weight="800" fill="#0f172a">なぜプラスチックでなくSUSステンレス？</text>
          <!-- Cross-section of trapezoidal dovetail rail -->
          <g transform="translate(460, 160)">
            <polygon points="-50,24 -36,-24 36,-24 50,24" fill="url(#e27-steel)" stroke="#334155" stroke-width="1.8"/>
            <polygon points="-32,16 -22,-16 22,-16 32,16" fill="url(#e27-rubber)" stroke="#0f172a" stroke-width="1.5"/>
            <text x="0" y="5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">ハの字(アリ溝)</text>
          </g>
          <text x="530" y="148" font-size="11" font-weight="800" fill="#0f172a">ハの字断面で抜け不能!</text>
          <text x="530" y="168" font-size="10" font-weight="600" fill="#475569">後ろへ引っ張られても</text>
          <text x="530" y="184" font-size="10" font-weight="600" fill="#475569">金属の傾斜がガッチリ噛む</text>

          <rect x="390" y="206" width="286" height="108" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="404" y="230" font-size="11" font-weight="800" fill="#0369a1">① 4点M1.4ビスで衝撃を分散</text>
          <text x="404" y="250" font-size="10" font-weight="600" fill="#475569">大型ディープアイカップを強く顔に押し当てても歪まない</text>
          <text x="404" y="276" font-size="11" font-weight="800" fill="#059669">② 樹脂より10倍以上タフな耐久性</text>
          <text x="404" y="296" font-size="10" font-weight="600" fill="#475569">何百回も着脱交換してもレールが摩耗・ガタつかない</text>
        `,cards:[{label:"なにをする部品？",line1:"アイカップをカメラ本体へ確実に取り",line2:"付けるための金属スライドレール枠"},{label:"スゴい工夫・秘密",line1:"4点M1.4ビス留め＋ハの字アリ溝で",line2:"大型ディープカップの負荷も余裕で支持"},{label:"撮影でどう嬉しい？",line1:"顔にギュッと押し当てて構えても",line2:"グラつかず撮影に集中できる堅牢性！"}]});case"evf_eyeaf_shims":return i({badge:"E28",title:"視線入力IRカメラ光軸 ±5μm 校正マイクロシム＆3点スタッド",analogy:"視線カメラの狙いを髪の毛の1/15単位で合わせる「極薄スペーサー札」",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Left: Stacked 10/20/50μm Micro Shims on 3 Tapered Alignment Studs -->
          <rect x="24" y="84" width="358" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="203" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">10 / 20 / 50 μm 極薄シムを自在に積層校正！</text>

          <!-- IR Camera baseplate (E07) on top -->
          <rect x="64" y="130" width="278" height="36" rx="7" fill="url(#e28-pcb)" stroke="#064e3b" stroke-width="1.8" filter="url(#e28-sh)"/>
          <text x="203" y="153" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">視線入力 IR カメラ基板 (E07)</text>

          <!-- Stacked micro shims (10μm / 20μm / 50μm) -->
          <rect x="84" y="176" width="238" height="10" rx="2" fill="#e2e8f0" stroke="#64748b"/>
          <text x="334" y="185" font-size="9.5" font-weight="800" fill="#475569">10μm</text>
          <rect x="84" y="192" width="238" height="14" rx="2" fill="url(#e28-brass)" stroke="#92400e"/>
          <text x="334" y="203" font-size="9.5" font-weight="800" fill="#92400e">20μm</text>
          <rect x="84" y="212" width="238" height="22" rx="3" fill="url(#e28-copper)" stroke="#9a3412"/>
          <text x="334" y="227" font-size="9.5" font-weight="800" fill="#9a3412">50μm</text>

          <!-- 3 Precision CNC Tapered Alignment Studs anchoring vertically -->
          ${[112,203,294].map(t=>`
              <path d="M ${t-10} 288 L ${t-7} 166 L ${t+7} 166 L ${t+10} 288 Z" fill="url(#e28-steel)" stroke="#334155" stroke-width="1.5"/>`).join("")}
          <!-- Mg chassis floor -->
          <rect x="64" y="280" width="278" height="26" rx="5" fill="url(#e28-mg)"/>
          <text x="203" y="297" text-anchor="middle" font-size="10.5" font-weight="800" fill="#f8fafc">3点テーパーアライメントスタッド（±5μm公差）</text>

          <!-- Right: Why ±5μm matters for Eye-Control AF accuracy -->
          <rect x="398" y="84" width="294" height="248" rx="11" fill="#fefce8" stroke="#fde047" stroke-width="1.3"/>
          <text x="414" y="108" font-size="12" font-weight="800" fill="#713f12">🎯 ±5μm（髪の毛の1/15）の威力！</text>
          ${f(414,122,240,"シムなし：視線とAF枠がズレる",!1)}
          <text x="416" y="166" font-size="10.5" font-weight="600" fill="#475569">部品のわずかな組立誤差でIRカメラが</text>
          <text x="416" y="184" font-size="10.5" font-weight="600" fill="#475569">0.2°傾くと、見た場所の隣へAFがズレる…</text>

          ${f(414,204,248,"3点シム校正：誤差 &lt; 0.03° へ!",!0)}
          <text x="416" y="248" font-size="10.8" font-weight="800" fill="#14532d">工場で1台ずつレーザー実測＆調整</text>
          <text x="416" y="270" font-size="10.5" font-weight="600" fill="#334155">・45°ダイクロイックミラーと完全直交</text>
          <text x="416" y="290" font-size="10.5" font-weight="600" fill="#334155">・3本のテーパー軸で衝撃ズレもゼロ</text>
          <text x="416" y="310" font-size="10.5" font-weight="800" fill="#a16207">→ 瞳の狙い通りビタッとAF命中!</text>
        `,cards:[{label:"なにをする部品？",line1:"視線カメラの取り付け高さと傾きを",line2:"ミクロン単位で合わせる極薄シム組"},{label:"スゴい工夫・秘密",line1:"10/20/50μmの金属箔＋3点テーパー軸",line2:"光学ズレ起因の視線誤差を0.03°未満に"},{label:"撮影でどう嬉しい？",line1:"画面の端を見た時でもAF枠がズレず",line2:"狙った被写体の瞳に一発で合焦！"}]});case"evf_desiccant_breather":return i({badge:"E29",title:"モレキュラーシーブ防曇乾燥剤カートリッジ＆気圧調整弁",analogy:"水分子だけ吸い込む「カメラ専用の超高性能シリカゲル＆耳抜きバルブ」",accent:"#0891b2",accentSoft:"#ecfeff",body:`
          <!-- Left: Molecular Sieve 3A Pore Zoom (0.3nm pore traps H2O 0.28nm, passes N2/O2!) -->
          <rect x="24" y="84" width="356" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="202" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#155e75">🔬 3A 合成ゼオライトが「水分子だけ」捕獲！</text>

          <!-- Zeolite crystal pore lattice -->
          <rect x="52" y="128" width="160" height="162" rx="12" fill="#e0f2fe" stroke="#0891b2" stroke-width="2"/>
          <!-- Honeycomb spherical zeolite beads -->
          ${[[92,166],[132,166],[172,166],[72,206],[112,206],[152,206],[192,206],[92,246],[132,246],[172,246]].map(([t,e])=>`
              <circle cx="${t}" cy="${e}" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <circle cx="${t}" cy="${e}" r="6" fill="#0284c7" opacity="0.75"/>`).join("")}
          <text x="132" y="312" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0e7490">SUSメッシュ保護カートリッジ</text>

          <!-- Molecular size comparison on right half of left panel -->
          <rect x="226" y="132" width="142" height="74" rx="8" fill="#f0f9ff" stroke="#38bdf8"/>
          <circle cx="250" cy="162" r="9" fill="#0284c7"/>
          <text x="250" y="166" text-anchor="middle" font-size="8.5" font-weight="900" fill="#ffffff">H₂O</text>
          <text x="266" y="158" font-size="10.5" font-weight="800" fill="#0369a1">水分子 0.28nm</text>
          <text x="266" y="176" font-size="9.5" font-weight="700" fill="#059669">→ 0.3nm穴に吸着!</text>
          <text x="266" y="194" font-size="9.2" font-weight="700" fill="#475569">湿気を根こそぎ除去</text>

          <rect x="226" y="216" width="142" height="74" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
          <circle cx="250" cy="248" r="13" fill="#94a3b8"/>
          <text x="250" y="252" text-anchor="middle" font-size="8.5" font-weight="900" fill="#ffffff">N₂/O₂</text>
          <text x="268" y="244" font-size="10.5" font-weight="800" fill="#334155">空気 0.36nm</text>
          <text x="268" y="262" font-size="9.5" font-weight="700" fill="#64748b">→ 穴に入らず通過</text>
          <text x="268" y="280" font-size="9.2" font-weight="700" fill="#0284c7">水だけ強力吸着!</text>

          <!-- Right: Hydrophobic ePTFE Pressure Equalizer Valve (Airplane / Mountain!) -->
          <rect x="396" y="84" width="296" height="248" rx="11" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.4"/>
          <text x="544" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">🏔️ 登山・飛行機でも安心「ePTFE気圧調整弁」</text>

          <!-- ePTFE white porous membrane barrier -->
          <rect x="528" y="128" width="28" height="126" rx="5" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
          <text x="542" y="192" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f766e" transform="rotate(-90, 542, 192)">撥水ePTFE微多孔膜</text>

          <!-- Outside: Rain drops bounced back! -->
          ${a(446,152,.95)}
          <line x1="464" y1="158" x2="522" y2="158" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="466" y="182" text-anchor="middle" font-size="10" font-weight="900" fill="#dc2626">雨粒は完全ブロック❌</text>

          <!-- Air pressure equalizing gently both ways -->
          <line x1="442" y1="222" x2="644" y2="222" stroke="#059669" stroke-width="2.8" marker-start="url(#e29-arrGreen)" marker-end="url(#e29-arrGreen)"/>
          <text x="466" y="242" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">気圧だけ呼吸✅</text>
          <text x="626" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">露点温度</text>
          <text x="626" y="198" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">&lt; −25℃</text>

          <rect x="414" y="268" width="260" height="48" rx="8" fill="#ffffff" stroke="#99f6e4"/>
          <text x="544" y="288" text-anchor="middle" font-size="10.5" font-weight="800" fill="#134e4a">高山や飛行機での気圧差によるレンズ歪みを防ぎ</text>
          <text x="544" y="306" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">極寒の雪山でも内部結露をゼロに維持！</text>
        `,cards:[{label:"なにをする部品？",line1:"密閉EVF内のわずかな湿気を吸い取り",line2:"標高差の気圧も自動調整する防曇装置"},{label:"スゴい工夫・秘密",line1:"3Aゼオライトが水分子だけ選択吸着",line2:"撥水ePTFE膜で雨は止め気圧だけ抜く"},{label:"撮影でどう嬉しい？",line1:"真冬の雪山や標高3,000mの登山でも",line2:"内部レンズが曇らずクリアに撮り続けられる"}]});case"evf_ambient_photodiode":return i({badge:"E30",title:"EVF自動輝度・色温度適応 周囲光RGBフォトダイオードセンサー",analogy:"外の明るさと光の色を読み取って画面を見やすくする「目の瞳孔みたいな自動調光センサー」",accent:"#059669",accentSoft:"#ecfdf5",body:`
          <!-- Left: Starry Night (0.05 lx) -> Center: 4-Quadrant V(λ) RGB+C Die -> Right: Bright Snow/Sun (120,000 lx) -->
          <rect x="24" y="88" width="186" height="238" rx="11" fill="#0f172a" stroke="#334155" stroke-width="1.6"/>
          <text x="117" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#93c5fd">🌌 星空・暗い室内</text>
          <text x="117" y="134" text-anchor="middle" font-size="11" font-weight="900" fill="#facc15">0.05 lux</text>
          <!-- Subtle gentle EVF screen -->
          <rect x="46" y="152" width="142" height="72" rx="7" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
          <text x="117" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#bae6fd">優しく減光表示</text>
          <text x="117" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">(眩しくなく夜目を維持)</text>
          <text x="117" y="256" text-anchor="middle" font-size="10.2" font-weight="700" fill="#cbd5e1">電球下の暖色光も検知し</text>
          <text x="117" y="276" text-anchor="middle" font-size="10.2" font-weight="700" fill="#93c5fd">自然な色温度へ自動調整</text>

          <!-- Center: Zoomed 4-Quadrant V(λ) RGB + Clear Photodiode IC -->
          <rect x="234" y="88" width="252" height="238" rx="11" fill="#ffffff" stroke="#10b981" stroke-width="1.6" filter="url(#e30-sh)"/>
          <text x="360" y="112" text-anchor="middle" font-size="11.8" font-weight="800" fill="#065f46">人間の目 V(λ) に近い 4分割RGBセンサ</text>
          <!-- 4-quadrant die grid -->
          <g transform="translate(292, 128)">
            <rect x="0" y="0" width="64" height="52" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
            <text x="32" y="31" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">R (赤)</text>
            <rect x="72" y="0" width="64" height="52" rx="5" fill="#22c55e" stroke="#166534" stroke-width="1.5"/>
            <text x="104" y="31" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">G (緑)</text>
            <rect x="0" y="60" width="64" height="52" rx="5" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5"/>
            <text x="32" y="91" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">B (青)</text>
            <rect x="72" y="60" width="64" height="52" rx="5" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
            <text x="104" y="91" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">C (明るさ)</text>
          </g>
          <!-- I2C bus link to TCON -->
          <rect x="256" y="256" width="208" height="52" rx="8" fill="#ecfdf5" stroke="#10b981"/>
          <text x="360" y="277" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065f46">16-bit 広ダイナミックレンジ</text>
          <text x="360" y="297" text-anchor="middle" font-size="10.2" font-weight="700" fill="#047857">I²C通信で TCON基板(E16)へ即送信</text>

          <!-- Right: Bright Snowfield / Midday Sun (120,000 lx) -->
          <rect x="510" y="88" width="186" height="238" rx="11" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
          ${g(542,114,9)}
          <text x="614" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">真夏の晴天・雪原</text>
          <text x="603" y="136" text-anchor="middle" font-size="11" font-weight="900" fill="#ea580c">120,000 lux</text>
          <!-- Boosted bright EVF screen -->
          <rect x="532" y="152" width="142" height="72" rx="7" fill="url(#e30-oled)" stroke="#ea580c" stroke-width="2"/>
          <text x="603" y="184" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">最大輝度ブースト!</text>
          <text x="603" y="204" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fef08a">(4,000 cd/m² 解放!)</text>
          <text x="603" y="256" text-anchor="middle" font-size="10.2" font-weight="700" fill="#78350f">直射日光下でも暗く見えず</text>
          <text x="603" y="276" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">白飛び・ピントを正確に確認</text>

          <!-- Arrows feeding center sensor -->
          <line x1="212" y1="186" x2="232" y2="186" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#e30-arrBlue)"/>
          <line x1="508" y1="186" x2="488" y2="186" stroke="#ea580c" stroke-width="2.6" marker-end="url(#e30-arrAmber)"/>
        `,cards:[{label:"なにをする部品？",line1:"周りの明るさと光の色味を測り、",line2:"EVFの明るさと色温度を自動最適化する"},{label:"スゴい工夫・秘密",line1:"0.05〜120,000 luxまで240万倍の",line2:"明るさ差を4分割RGBダイオードで検知"},{label:"撮影でどう嬉しい？",line1:"暗闇では目に優しく、晴天ではクッキリ",line2:"手動設定なしでいつでも見やすい視界！"}]});case"evf_diopter_detent":return i({badge:"E31",title:"視度調整ダイヤル 0.15dptクリックディテント板ばね＆ゼロ点カム",analogy:"目をつぶっていても「ここが標準！」と指先でわかるクリック歯車",accent:"#d97706",accentSoft:"#fffbeb",body:`
          <!-- Left: Zoomed Rotary Brass Cam Wheel (42 teeth + DEEP -1.0 dpt Zero Valley!) -->
          <rect x="24" y="84" width="358" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="203" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">42段ラチェット輪 ＋ 深い「標準ゼロ点谷」</text>

          <!-- Cam wheel with teeth around perimeter & distinct deep notch at top (12 o'clock) -->
          <g transform="translate(203, 224)">
            <circle cx="0" cy="0" r="76" fill="url(#e31-brass)" stroke="#713f12" stroke-width="2" filter="url(#e31-sh)"/>
            <!-- Small clicks around wheel -->
            ${Array.from({length:24}).map((t,e)=>{const r=e/24*Math.PI*2;if(e===18)return"";const o=Math.cos(r)*69,x=Math.sin(r)*69,h=Math.cos(r)*79,s=Math.sin(r)*79;return`<line x1="${o.toFixed(1)}" y1="${x.toFixed(1)}" x2="${h.toFixed(1)}" y2="${s.toFixed(1)}" stroke="#713f12" stroke-width="3.2"/>`}).join("")}
            <!-- Deep -1.0 dpt Zero Reference Valley at 12 o'clock! -->
            <polygon points="-14,-78 0,-54 14,-78" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
            <circle cx="0" cy="0" r="24" fill="url(#e31-steel)" stroke="#475569" stroke-width="2"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">軸芯</text>
          </g>

          <!-- BeCu Detent Leaf Spring + Tip Roller engaging the deep zero notch -->
          <path d="M 76 142 Q 140 132 203 160" fill="none" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>
          <circle cx="203" cy="160" r="7.5" fill="url(#e31-steel)" stroke="#9a3412" stroke-width="2"/>
          <text x="116" y="132" text-anchor="middle" font-size="10.2" font-weight="800" fill="#c2410c">BeCuディテント板ばね</text>
          <text x="292" y="146" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">← 深い標準ノッチ!</text>
          <text x="292" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">(−1.0 dpt 基準点)</text>

          <!-- Right: Tactile torque feel graph -->
          <rect x="398" y="84" width="294" height="248" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="545" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">👆 指先に伝わるクリック感の波形</text>
          <!-- Tactile torque wave with deeper valley in middle -->
          <rect x="416" y="124" width="258" height="92" rx="8" fill="#ffffff" stroke="#fde68a"/>
          <path d="M 426 168 L 444 150 L 462 168 L 480 150 L 498 168 L 516 150 L 545 198 L 574 150 L 592 168 L 610 150 L 628 168 L 646 150 L 664 168" fill="none" stroke="#d97706" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="545" cy="198" r="6" fill="#dc2626"/>
          <text x="545" y="212" text-anchor="middle" font-size="9.8" font-weight="900" fill="#dc2626">「コクッ!」と深い標準点</text>

          <text x="416" y="246" font-size="11" font-weight="800" fill="#78350f">① 0.15 dpt 刻みの42ステップ</text>
          <text x="416" y="264" font-size="10" font-weight="600" fill="#475569">自分の視力にジャストの位置で止まる</text>
          <text x="416" y="290" font-size="11" font-weight="800" fill="#78350f">② 高耐疲労ベリリウム銅(BeCu)</text>
          <text x="416" y="308" font-size="10" font-weight="600" fill="#475569">何千回回してもバネがヘタらず18mN·m維持</text>
        `,cards:[{label:"なにをする部品？",line1:"視度ダイヤルを回すときの繊細な",line2:"「カチカチ感」と標準位置を作るバネ組"},{label:"スゴい工夫・秘密",line1:"42段真鍮カム輪＋−1.0dptの深い谷と",line2:"ヘタらないベリリウム銅板ばねを採用"},{label:"撮影でどう嬉しい？",line1:"暗い夜間でも画面を見ずに指の感触で",line2:"標準視度へすぐ戻せて操作が超快適！"}]});case"evf_oem_finder_cover":return i({badge:"E32",title:"Sony純正 FINDER COVER（Ref.113: A5038709A）防塵ラビリンス縁",analogy:"雨粒や砂ホコリを階段状の迷路で食い止める「ファインダーの玄関ドア枠」",accent:"#334155",accentSoft:"#f1f5f9",body:`
          <!-- Left: Front anatomy of Sony A5038709A Finder Cover -->
          <rect x="24" y="84" width="308" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="178" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">アイカップを外すと現れる純正フレーム</text>

          <!-- Main GF-PC >PC-GF20< pebbled bezel -->
          <rect x="64" y="122" width="228" height="170" rx="22" fill="url(#e32-mg)" stroke="#0f172a" stroke-width="2" filter="url(#e32-sh)"/>
          <!-- Eyepiece aperture -->
          <rect x="96" y="142" width="164" height="96" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="178" y="194" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">接眼窓開口</text>
          <!-- Lower Eye Sensor bezel pocket -->
          <rect x="114" y="250" width="128" height="30" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
          <text x="178" y="269" text-anchor="middle" font-size="10" font-weight="800" fill="#fb7185">アイセンサー専用枠 (E33)</text>
          <!-- 4 hidden corner M1.7 maintenance screw pockets -->
          <circle cx="80" cy="138" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <circle cx="276" cy="138" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <circle cx="80" cy="274" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <circle cx="276" cy="274" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <text x="178" y="314" text-anchor="middle" font-size="10.2" font-weight="800" fill="#475569">四隅の隠しネジ4本へアクセスする基準枠</text>

          <!-- Right: Zoomed Cross-Section of Labyrinth Dust/Water Maze Lip! -->
          <rect x="348" y="84" width="344" height="248" rx="11" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.4"/>
          <text x="520" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">🔍 外周「迷路（ラビリンス）段差」拡大断面</text>

          <!-- Stepped interlocking labyrinth walls between Finder Cover & Rear Body -->
          <path d="M 378 144 L 468 144 L 468 188 L 498 188 L 498 158 L 538 158 L 538 206 L 378 206 Z" fill="url(#e32-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 556 144 L 556 226 L 450 226 L 450 212 L 542 212 L 542 144 Z" fill="url(#e32-steel)" stroke="#475569" stroke-width="1.8"/>
          <!-- EPDM rubber gasket bead inside labyrinth -->
          <ellipse cx="484" cy="200" rx="10" ry="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>

          <!-- Rain & dust blocked along zigzag path -->
          ${a(408,126,.9)}
          <path d="M 418 134 L 458 134 L 458 196 L 474 196" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#e32-arrBlue)"/>
          <circle cx="484" cy="196" r="11" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <text x="484" y="200" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">✕</text>
          <text x="620" y="176" text-anchor="middle" font-size="11" font-weight="900" fill="#065f46">EVF内部</text>
          <text x="620" y="196" text-anchor="middle" font-size="10.2" font-weight="800" fill="#059669">カラッと安全!</text>

          <rect x="366" y="242" width="308" height="74" rx="9" fill="#ffffff" stroke="#bae6fd"/>
          <text x="380" y="264" font-size="10.8" font-weight="800" fill="#0f172a">・ガラス繊維入りポリカ（&gt;PC-GF20&lt;）シボ仕上げ</text>
          <text x="380" y="284" font-size="10.5" font-weight="600" fill="#334155">・曲がりくねった段差＋ゴムパッキンで雨粒・砂塵を停止</text>
          <text x="380" y="304" font-size="10.5" font-weight="600" fill="#475569">・Sony純正サービス品番：A5038709A (Ref.113)</text>
        `,cards:[{label:"なにをする部品？",line1:"接眼窓とアイセンサーを一体で囲む",line2:"Sony純正の背面化粧＆防塵フレーム"},{label:"スゴい工夫・秘密",line1:"フチが階段状のラビリンス迷路構造",line2:"高剛性ガラス繊維強化樹脂で耐皮脂性◎"},{label:"撮影でどう嬉しい？",line1:"雨や砂埃が吹き付ける過酷な環境でも",line2:"ファインダー内部へ水滴を入れない！"}]});case"evf_oem_eye_sensor_window":return i({badge:"E33",title:"Sony純正 EYE SENSOR WINDOW（Ref.117: 501034401）赤外窓＆隔壁",analogy:"目には真っ黒なのに赤外線だけ透け、隣へ光が漏れない「仕切り付きサングラス窓」",accent:"#be123c",accentSoft:"#fff1f2",body:`
          <!-- Left: NG Without Optical Isolation Septum (Internal Crosstalk Error!) -->
          <rect x="24" y="84" width="268" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(42,94,212,"仕切り壁なし：横漏れ誤動作！",!1)}
          <rect x="52" y="148" width="212" height="22" rx="4" fill="#4c0519" stroke="#be123c" stroke-width="1.6"/>
          <rect x="74" y="218" width="52" height="26" rx="4" fill="#e11d48"/>
          <text x="100" y="235" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">発光LED</text>
          <rect x="190" y="218" width="52" height="26" rx="4" fill="#0284c7"/>
          <text x="216" y="235" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">受光部</text>
          <!-- Bad internal reflection bouncing inside glass straight into receiver! -->
          <path d="M 100 218 L 158 164 L 216 218" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2" marker-end="url(#e33-arrAmber)"/>
          <text x="158" y="274" text-anchor="middle" font-size="10.8" font-weight="800" fill="#9f1239">ガラス内部で光が横漏れ!</text>
          <text x="158" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="#881337">顔を離しても「近い」と勘違いして</text>
          <text x="158" y="310" text-anchor="middle" font-size="10" font-weight="600" fill="#881337">背面液晶が真っ暗のままになる…</text>

          <!-- Right: OK Sony 501034401 Two-Shot Opaque Septum + Twin Molded IR Lenslet Domes -->
          <rect x="308" y="84" width="384" height="248" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(326,94,286,"Sony純正 2色成形 遮光隔壁＋集光ドーム",!0)}

          <!-- Approaching Face/Eye at top -->
          <ellipse cx="484" cy="134" rx="58" ry="12" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
          <text x="484" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">撮影者の顔・目</text>

          <!-- Deep ruby-black 940nm IR-pass acrylic window with twin inner condenser domes -->
          <rect x="348" y="176" width="298" height="22" rx="4" fill="#4c0519" stroke="#be123c" stroke-width="1.8"/>
          <path d="M 382 198 Q 412 214 442 198 Z" fill="#881337"/>
          <path d="M 508 198 Q 538 214 568 198 Z" fill="#881337"/>
          <!-- CRITICAL Two-Shot Matte-Black Optical Isolation Septum T-Wall! -->
          <rect x="470" y="198" width="18" height="72" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <text x="479" y="284" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">遮光隔壁</text>

          <!-- Emitter & Receiver separated cleanly by septum -->
          <rect x="384" y="236" width="56" height="26" rx="4" fill="#e11d48"/>
          <text x="412" y="253" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">940nm発光</text>
          <rect x="510" y="236" width="56" height="26" rx="4" fill="#0284c7"/>
          <text x="538" y="253" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">SPAD受光</text>
          <rect x="594" y="236" width="44" height="26" rx="4" fill="#10b981"/>
          <text x="616" y="253" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">環境光</text>

          <!-- Clean reflection path off approaching face! -->
          <path d="M 412 236 L 412 184 L 484 146 L 538 184 L 538 236" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#e33-arrRed)"/>

          <text x="500" y="304" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">可視光(太陽光) 99.9%遮断 ／ 940nm赤外線 約90%透過</text>
          <text x="500" y="320" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">中央の黒い隔壁が横漏れを100%防ぎ、真夏の屋外でも誤切替ゼロ！</text>
        `,cards:[{label:"なにをする部品？",line1:"アイセンサー表面を覆う黒い赤外窓と",line2:"発光・受光の間を仕切る遮光隔壁"},{label:"スゴい工夫・秘密",line1:"940nm赤外線だけ90%通す特殊樹脂＋",line2:"2色成形の遮光壁で横漏れクロストーク0"},{label:"撮影でどう嬉しい？",line1:"直射日光の下でも「顔の接近」だけを",line2:"正確に検知しEVF/液晶をストレスなく切替"}]});case"evf_oem_eye_sensor_cushions":return i({badge:"E34",title:"Sony純正 アイセンサー4層保護サンド（WP/RET/GND/ES-1008）",analogy:"汗と雨と静電気からセンサーを守る「4層重ねの防水＆アース座布団」",accent:"#ea580c",accentSoft:"#fff7ed",body:`
          <!-- Exploded 4-layer stack left-to-right (Face side -> Camera Inside) -->
          <text x="360" y="96" text-anchor="middle" font-size="12.2" font-weight="800" fill="#9a3412">顔や汗に最も近いセンサーを守る「Sony純正 4層サンドイッチ構造」</text>

          <!-- Sweat / rain droplets blocked on far left -->
          ${a(54,178,1)}
          ${a(54,224,.85)}
          <text x="54" y="256" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">汗・雨滴</text>
          <line x1="72" y1="200" x2="108" y2="200" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e34-arrBlue)"/>

          <!-- Layer 1: Front WP Cushion (Ref.118: 501034501) -->
          <rect x="116" y="122" width="112" height="162" rx="10" fill="url(#e34-rubber)" stroke="#0f172a" stroke-width="2" filter="url(#e34-sh)"/>
          <ellipse cx="152" cy="186" rx="16" ry="22" fill="#ffffff"/>
          <ellipse cx="196" cy="186" rx="18" ry="22" fill="#ffffff"/>
          <rect x="168" y="160" width="10" height="52" fill="#0f172a"/>
          <text x="172" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#38bdf8">① 前面WP防水</text>
          <text x="172" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0">Ref.118 EPDM</text>
          <text x="172" y="260" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fde047">2穴＋中央遮光橋</text>

          <!-- Layer 2: ES-1008 Polyimide Flex Board (Ref.116: A5022315A) -->
          <rect x="248" y="122" width="112" height="162" rx="10" fill="url(#e34-kapton)" stroke="#92400e" stroke-width="2" filter="url(#e34-sh)"/>
          <rect x="272" y="168" width="64" height="44" rx="5" fill="#1e293b" stroke="#facc15"/>
          <text x="304" y="194" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">センサーIC</text>
          <text x="304" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">② ES-1008フレキ</text>
          <text x="304" y="242" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fef3c7">Ref.116 A5022315A</text>
          <text x="304" y="260" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">本体へ信号伝達</text>

          <!-- Layer 3: Rear RET Cushion (Ref.114: 501142001) -->
          <rect x="380" y="122" width="112" height="162" rx="10" fill="url(#e34-foam)" stroke="#475569" stroke-width="2" filter="url(#e34-sh)"/>
          <text x="436" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fde047">③ 背面RET保持</text>
          <text x="436" y="194" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc">高反発PORON</text>
          <text x="436" y="214" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">前へ優しく押付け</text>
          <text x="436" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0">Ref.114 501142001</text>
          <text x="436" y="260" text-anchor="middle" font-size="9.2" font-weight="700" fill="#38bdf8">振動・隙間ゼロ!</text>

          <!-- Layer 4: Conductive Ni/Cu ES GND SHEET (Ref.115: 502997201) -->
          <rect x="512" y="122" width="122" height="162" rx="10" fill="url(#e34-mesh)" stroke="#475569" stroke-width="2" filter="url(#e34-sh)"/>
          <rect x="524" y="156" width="98" height="66" rx="7" fill="#ffffff" fill-opacity="0.9"/>
          <text x="573" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">④ ES GNDシート</text>
          <text x="573" y="182" text-anchor="middle" font-size="11.5" font-weight="900" fill="#d97706">⚡ 静電気(ESD)</text>
          <text x="573" y="202" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">ボディGNDへ逃がす</text>
          <text x="573" y="242" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Ref.115 導電Ni/Cu布</text>
          <text x="573" y="260" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">冬のパチッを防御!</text>

          <!-- Ground symbol on far right -->
          <line x1="636" y1="202" x2="674" y2="202" stroke="#d97706" stroke-width="2.6" marker-end="url(#e34-arrAmber)"/>
          <text x="676" y="224" text-anchor="middle" font-size="10" font-weight="900" fill="#b45309">接地</text>

          <!-- Bottom caption bar -->
          <rect x="116" y="300" width="518" height="28" rx="14" fill="#fff7ed" stroke="#fdba74"/>
          <text x="375" y="318" text-anchor="middle" font-size="10.8" font-weight="800" fill="#9a3412">前面防水 ＋ 背面密着 ＋ 静電気アースの3重ガードで、雨天や冬場の誤動作を完全防止</text>
        `,cards:[{label:"なにをする部品？",line1:"アイセンサーの表裏を挟んで防水・",line2:"衝撃吸収・静電気対策する純正4点セット"},{label:"スゴい工夫・秘密",line1:"前面EPDM＋背面PORONで密着封止し",line2:"導電Ni/Cuシートが静電気を安全に放電"},{label:"撮影でどう嬉しい？",line1:"雨の撮影や冬のセーター静電気でも",line2:"EVF自動切替が壊れずずっと正確動作！"}]});case"evf_oem_vf_radiation_sheet":return i({badge:"E35",title:"Sony純正 VF放熱シート（Ref.203: 457578001）＆ 粘着保護膜",analogy:"おでこに貼る冷却シートのようにOLEDを冷やす「水色＆ピンクの特製放熱シート」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Left: Authentic visual of Sony's iconic sky-blue & coral-pink 4-575-780-01 sheet! -->
          <rect x="24" y="84" width="318" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="183" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0369a1">Sony実機に貼られる特徴的な2色シート</text>

          <!-- Iconic Sky-Blue Thermal Silicone Sheet with top-right index chamfer + Coral-Pink Lower Edge -->
          <path d="M 64 128 L 256 128 L 284 156 L 284 268 L 64 268 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2" filter="url(#e35-sh)"/>
          <rect x="65" y="232" width="218" height="35" fill="#f472b6"/>
          <!-- Registration holes -->
          <circle cx="84" cy="148" r="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="264" cy="249" r="6" fill="#ffffff" stroke="#db2777" stroke-width="1.5"/>
          <text x="172" y="182" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0c4a6e">VF RADIATION SHEET</text>
          <text x="172" y="202" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">4-575-780-01 (Ref.203)</text>
          <text x="172" y="254" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">ピンク色の識別＆エッジ補強帯</text>

          <!-- Translucent Ref.202 anti-adhesion PET cover film peeking on right with peel ear -->
          <path d="M 284 146 L 316 146 L 316 172 L 284 176 Z" fill="#fef08a" fill-opacity="0.82" stroke="#eab308" stroke-width="1.5"/>
          <text x="300" y="164" text-anchor="middle" font-size="8.5" font-weight="800" fill="#854d0e">保護膜</text>
          <text x="183" y="302" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Ref.202 (457581811) 固着防止フィルム併用</text>

          <!-- Right: Lifespan & Temperature Impact Visual -->
          <rect x="358" y="84" width="334" height="118" rx="11" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.3"/>
          <text x="374" y="108" font-size="12" font-weight="800" fill="#0c4a6e">🌡️ わずか「−10℃」冷やすだけで寿命約2倍！</text>
          <!-- Bar comparison -->
          <text x="374" y="138" font-size="10.5" font-weight="800" fill="#dc2626">放熱なし(高温)</text>
          <rect x="466" y="126" width="102" height="18" rx="4" fill="#fca5a5" stroke="#dc2626"/>
          <text x="576" y="139" font-size="10" font-weight="800" fill="#b91c1c">寿命 1.0×</text>

          <text x="374" y="172" font-size="10.5" font-weight="800" fill="#0284c7">放熱シートあり</text>
          <rect x="466" y="160" width="204" height="18" rx="4" fill="#38bdf8" stroke="#0284c7"/>
          <text x="568" y="173" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">OLED寿命 約 2.0倍 へ延長!</text>

          <rect x="358" y="214" width="334" height="118" rx="11" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.3"/>
          <text x="374" y="238" font-size="12" font-weight="800" fill="#9d174d">🔧 なぜ「Ref.202 保護フィルム」も重ねるの？</text>
          <text x="374" y="264" font-size="10.5" font-weight="700" fill="#334155">① 柔らかい放熱シートが裏フタに貼り付くのを防止</text>
          <text x="374" y="286" font-size="10.5" font-weight="700" fill="#334155">② 修理で裏フタを開けた時、大事なフレキが千切れない</text>
          <text x="374" y="308" font-size="10.5" font-weight="800" fill="#be123c">→ 長寿命とメンテナンス性を両立するSonyの職人技!</text>
        `,cards:[{label:"なにをする部品？",line1:"EVF背面に貼り付けてOLEDの熱を",line2:"上部マグネシウム骨格へ逃がす放熱シート"},{label:"スゴい工夫・秘密",line1:"高熱伝導シリコーン＋固着防止PET膜",line2:"温度10℃低減で焼き付き寿命を約2倍に"},{label:"撮影でどう嬉しい？",line1:"長時間の屋外連写でもOLEDが劣化せず",line2:"何年使っても発色鮮やかなファインダー！"}]});default:return null}}function p(l){switch(l){case"evf_oem_evf_protector":return i({badge:"E36",title:"Sony純正 EVF PROTECTOR（Ref.303: 502790801）上部保護シールド",analogy:"重いストロボの衝撃と高圧ノイズからレンズを守る「EVF専用ヘルメット」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Cross-section of Top Hot-Shoe -> Impact/EMI -> Arched 3-Rib EVF Protector -> Safe EVF Barrel -->
          <!-- Top: Heavy Speedlight Flash mounted on MI Shoe -->
          <rect x="134" y="84" width="176" height="36" rx="7" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" filter="url(#e36-sh)"/>
          <text x="222" y="107" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde047">⚡ 大光量ストロボ / MIシュー</text>

          <!-- Downward heavy impact force & flash EMI pulse arrows -->
          <line x1="176" y1="122" x2="176" y2="150" stroke="#e11d48" stroke-width="3" marker-end="url(#e36-arrRed)"/>
          <line x1="268" y1="122" x2="268" y2="150" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2" marker-end="url(#e36-arrAmber)"/>
          <text x="114" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">衝撃荷重↓</text>
          <text x="330" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">高圧EMI電波↓</text>

          <!-- Top dielectric Mylar sheet -->
          <rect x="148" y="152" width="148" height="8" rx="3" fill="#fde047" stroke="#ca8a04"/>
          <!-- Sculpted Arched 3-Ribbed EVF Protector Crown Shield (Ref.303: 502790801) -->
          <path d="M 66 244 Q 102 162 222 162 Q 342 162 378 244 L 354 252 Q 326 184 222 184 Q 118 184 90 252 Z" fill="url(#e36-steel)" stroke="#334155" stroke-width="2" filter="url(#e36-sh)"/>
          <!-- Side force-redirection arrows flowing safely AROUND the EVF barrel into camera chassis! -->
          <path d="M 184 172 Q 114 182 84 242" fill="none" stroke="#059669" stroke-width="2.6" marker-end="url(#e36-arrGreen)"/>
          <path d="M 260 172 Q 330 182 360 242" fill="none" stroke="#059669" stroke-width="2.6" marker-end="url(#e36-arrGreen)"/>
          <text x="222" y="177" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">3本補強リブ付アーチ装甲 (Ref.303)</text>

          <!-- Protected delicate EVF optical barrel safely underneath with air gap! -->
          <rect x="130" y="214" width="184" height="86" rx="14" fill="url(#e36-mg)" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="222" cy="257" rx="68" ry="26" fill="url(#e36-glass)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="222" y="261" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0c4a6e">EVF 光学レンズ鏡筒</text>
          <text x="222" y="318" text-anchor="middle" font-size="10.8" font-weight="800" fill="#059669">✅ 非接触の安全空間で精密レンズを100%保護！</text>

          <!-- Right Panel: 3 Protective Roles -->
          <rect x="424" y="88" width="268" height="236" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="440" y="112" font-size="12" font-weight="800" fill="#0f172a">天井ヘルメットが守る3つの危険</text>
          <rect x="438" y="128" width="240" height="54" rx="8" fill="#fff1f2" stroke="#fda4af"/>
          <text x="450" y="148" font-size="11" font-weight="800" fill="#9f1239">① ストロボ衝突の衝撃を左右へ逃がす</text>
          <text x="450" y="168" font-size="10" font-weight="600" fill="#475569">アーチ橋構造でEVF鏡筒へ力を伝えない</text>

          <rect x="438" y="192" width="240" height="54" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="450" y="212" font-size="11" font-weight="800" fill="#92400e">② 閃光時の数千V電磁ノイズを遮断</text>
          <text x="450" y="232" font-size="10" font-weight="600" fill="#475569">発光瞬間のEVFチラつき・乱れを防止</text>

          <rect x="438" y="256" width="240" height="54" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="450" y="276" font-size="11" font-weight="800" fill="#1e40af">③ 上面マイラー膜でショート＆熱遮断</text>
          <text x="450" y="296" font-size="10" font-weight="600" fill="#475569">MIシュー金具との電気絶縁＆上部断熱</text>
        `,cards:[{label:"なにをする部品？",line1:"EVF鏡筒とホットシューの間に挟む",line2:"アーチ型の金属保護＆電磁シールド"},{label:"スゴい工夫・秘密",line1:"3本補強リブ付きアーチ＋絶縁マイラー",line2:"衝撃荷重とストロボ高圧EMIを同時遮断"},{label:"撮影でどう嬉しい？",line1:"重いフラッシュを付けてぶつけても",line2:"EVFの光軸が狂わず発光中も映像安定！"}]});case"evf_oem_diopter_wp_sheet":return i({badge:"E37",title:"Sony純正 視度防水シートB（Ref.301）＆ ダイヤル化粧蓋（Ref.2）",analogy:"回って飛び出すダイヤル穴に雨を入れない「つるつる防水パッキン＆目隠し蓋」",accent:"#0369a1",accentSoft:"#e0f2fe",body:`
          <!-- Cross-section of Diopter Shaft passing through Camera Wall + WP Sheet B + Cosmetic Cap + Single Screw -->
          <!-- Camera Top-Cover Outer Wall -->
          <rect x="196" y="96" width="38" height="224" rx="5" fill="url(#e37-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="196" y="176" width="38" height="62" fill="#ffffff"/>
          <text x="215" y="126" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">ボディ</text>
          <text x="215" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">外壁</text>

          <!-- Ref.301 DIOPTER COVER WP SHEET B (Elastomer + white PTFE inner sliding collar!) -->
          <rect x="166" y="126" width="28" height="164" rx="5" fill="url(#e37-rubber)" stroke="#0f172a" stroke-width="1.6" filter="url(#e37-sh)"/>
          <rect x="166" y="174" width="28" height="66" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="148" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Ref.301 防水シートB</text>

          <!-- Diopter Shaft running horizontally through the aperture -->
          <rect x="64" y="190" width="246" height="34" rx="5" fill="url(#e37-steel)" stroke="#475569" stroke-width="1.6"/>
          <text x="108" y="211" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">視度軸</text>

          <!-- Outer Diopter Knob + Ref.2 Cosmetic Cap covering the SINGLE center Phillips screw! -->
          <rect x="266" y="148" width="76" height="118" rx="10" fill="url(#e37-rubber)" stroke="#0f172a" stroke-width="2" filter="url(#e37-sh)"/>
          <!-- Center stainless service screw recessed inside -->
          <rect x="298" y="197" width="30" height="20" rx="3" fill="url(#e37-steel)" stroke="#475569"/>
          <!-- Ref.2 Cosmetic Cap with laser-engraved - / 0 / + scale -->
          <rect x="344" y="156" width="22" height="102" rx="6" fill="url(#e37-mg)" stroke="#0284c7" stroke-width="2" filter="url(#e37-sh)"/>
          <text x="355" y="190" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">+</text>
          <text x="355" y="210" text-anchor="middle" font-size="10" font-weight="900" fill="#38bdf8">0</text>
          <text x="355" y="232" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">−</text>

          <!-- Rain blocked from outside -->
          ${a(252,126,.95)}
          <path d="M 250 140 L 244 172 L 198 172" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="3 2"/>
          <circle cx="192" cy="172" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="192" y="176" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">✕</text>

          <!-- Dual motion indicators: Rotate + Push/Pull -->
          <line x1="274" y1="286" x2="366" y2="286" stroke="#d97706" stroke-width="2.6" marker-start="url(#e37-arrAmber)" marker-end="url(#e37-arrAmber)"/>
          <text x="320" y="306" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">回転 ＋ 押引ストロークに追従!</text>

          <!-- Right explanation card -->
          <rect x="404" y="88" width="288" height="236" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="420" y="112" font-size="12" font-weight="800" fill="#0f172a">防水と「軽やかな回し心地」の両立</text>
          ${n(180,184,434,146,1,"PTFE低摩擦インナーリング","ゴムだけだと重くなる回転をツルツル化","#0284c7")}
          ${n(180,250,434,196,2,"Ref.301 防水シートB (500374001)","ボディ右側のダイヤル穴から雨水を遮断","#059669")}
          ${n(356,208,434,246,3,"Ref.2 化粧蓋 (500367201)","中央の固定ビス1本をサビ・汗から保護","#475569")}
          <rect x="420" y="280" width="256" height="32" rx="8" fill="#e0f2fe"/>
          <text x="548" y="300" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">−/0/+ レーザー刻印で操作もひと目で分かる</text>
        `,cards:[{label:"なにをする部品？",line1:"軍艦部右側に出る視度ダイヤル穴の",line2:"防水シート＆中心ビスを隠す化粧蓋"},{label:"スゴい工夫・秘密",line1:"弾性ゴム＋低摩擦PTFEの複合構造で",line2:"回転と押引きロックに滑らかに追従"},{label:"撮影でどう嬉しい？",line1:"雨の日にダイヤル操作しても浸水せず",line2:"サビや砂噛みなく滑らかな感触が続く！"}]});case"evf_oem_jk1028_flex_holder":return i({badge:"E38",title:"Sony純正 JK-1028 フレキ中継基板（Ref.206）＆ JK HOLDER",analogy:"狭いスキマで薄い配線を折らずに導く「カーブ定規付きケーブルガイド」",accent:"#ea580c",accentSoft:"#fff7ed",body:`
          <!-- Left: NG Sharp Kink / Screw Pinch vs Right: OK Sony JK HOLDER Smooth R-Guide + Bridged Clamps -->
          <rect x="24" y="84" width="244" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(40,94,198,"ガイドなし：折れ＆噛み込み!",!1)}
          <path d="M 88 142 L 88 202 L 154 202 L 154 268" fill="none" stroke="url(#e38-kapton)" stroke-width="12" stroke-linejoin="miter"/>
          <!-- Crack spark at sharp 90° fold -->
          <circle cx="88" cy="202" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="150" y="168" font-size="10.8" font-weight="900" fill="#dc2626">⚡ 急角度で断線!</text>
          <text x="146" y="294" text-anchor="middle" font-size="10.2" font-weight="700" fill="#881337">薄いFPC銅箔は鋭く折ったり</text>
          <text x="146" y="312" text-anchor="middle" font-size="10.2" font-weight="700" fill="#881337">外装ビスで挟むと即故障する…</text>

          <!-- Right: OK Sony JK HOLDER (502789601) + JK-1028 Flex (A5022316A) -->
          <rect x="284" y="84" width="408" height="248" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(302,94,294,"Sony純正 JK HOLDER 曲面Rガイド＋押さえ橋",!0)}

          <!-- Sculpted PPS JK HOLDER saddle -->
          <path d="M 382 134 L 444 134 L 444 274 L 382 274 Q 352 204 382 134 Z" fill="url(#e38-mg)" stroke="#0f172a" stroke-width="2" filter="url(#e38-sh)"/>
          <text x="408" y="208" text-anchor="middle" font-size="10" font-weight="800" fill="#e2e8f0" transform="rotate(-90, 408, 208)">JK HOLDER (PPS樹脂)</text>

          <!-- Smooth amber Kapton JK-1028 flex ribbon hugging the outer curve cleanly -->
          <path d="M 382 130 Q 340 204 374 282 L 404 316" fill="none" stroke="url(#e38-kapton)" stroke-width="14" stroke-linecap="round"/>
          <!-- Twin dark bridge retention straps clamping flex flat -->
          <rect x="342" y="156" width="38" height="14" rx="4" fill="#1e293b" stroke="#64748b"/>
          <rect x="342" y="238" width="38" height="14" rx="4" fill="#1e293b" stroke="#64748b"/>
          <!-- Tiny 0201 SMD filters on flex + Gold ZIF fingers at bottom -->
          <rect x="347" y="196" width="12" height="8" rx="1" fill="#cbd5e1" stroke="#475569"/>
          <rect x="347" y="210" width="12" height="8" rx="1" fill="#cbd5e1" stroke="#475569"/>
          <rect x="394" y="306" width="26" height="14" rx="2" fill="url(#e38-brass)" stroke="#92400e"/>

          <!-- Callouts on right half -->
          ${n(358,162,486,154,1,"ブリッジ押さえ爪×2","フレキ浮き上がり・ネジ噛み防止","#0f172a")}
          ${n(354,204,486,206,2,"JK-1028 ポリイミドFPC","A5022316A・0201ノイズ対策実装","#ea580c")}
          ${n(406,312,486,258,3,"SUS補強板＋金メッキZIF","確実な挿抜と高信頼電気接点","#b45309")}
          <rect x="470" y="286" width="206" height="32" rx="8" fill="#dcfce7"/>
          <text x="573" y="306" text-anchor="middle" font-size="10.2" font-weight="800" fill="#14532d">最小曲げ半径を守り10年断線ゼロ！</text>
        `,cards:[{label:"なにをする部品？",line1:"EVF左脇の極狭すき間を通る中継配線",line2:"と、それを曲面で保護する樹脂ガイド"},{label:"スゴい工夫・秘密",line1:"滑らかなR曲面＋2本のブリッジ押さえで",line2:"急な折り曲げとビス噛み込みを完全防止"},{label:"撮影でどう嬉しい？",line1:"長年の振動や修理の開閉を経ても",line2:"配線断線によるEVF不調が起きない！"}]});case"evf_oem_vf_mounting_screws":return i({badge:"E39",title:"Sony純正 VF固定精密ネジ群（Ref.204/207/208）＆ 波型座金",analogy:"温度変化や衝撃をバネで吸収し絶対緩まない「精密バネ座金付きM1.7ボルト」",accent:"#64748b",accentSoft:"#f1f5f9",body:`
          <!-- Left: 3 Sony OEM M1.7 Screw Varieties drawn to scale -->
          <rect x="24" y="84" width="334" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="191" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">箇所ごとに使い分ける 3種の純正M1.7ネジ</text>

          <!-- Screw 1: Ref.207 M1.7 L=4.0mm + Wave Washer (Rear 4 corners) -->
          <g transform="translate(82, 188)">
            <rect x="-18" y="-54" width="36" height="12" rx="5" fill="url(#e39-steel)" stroke="#475569" stroke-width="1.6"/>
            <path d="M -22 -36 Q -11 -44 0 -36 Q 11 -28 22 -36" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
            <rect x="-8" y="-32" width="16" height="64" rx="2" fill="url(#e39-steel)" stroke="#475569" stroke-width="1.4"/>
            <rect x="-9" y="0" width="18" height="20" fill="#2563eb" opacity="0.85"/>
            <text x="0" y="54" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f172a">Ref.207 ×4本</text>
            <text x="0" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">M1.7 L=4.0mm</text>
            <text x="0" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">(背面4隅＋波座金)</text>
          </g>

          <!-- Screw 2: Ref.204 M1.7 L=3.0mm (Lower Chassis Mount) -->
          <g transform="translate(192, 188)">
            <rect x="-16" y="-44" width="32" height="11" rx="4" fill="url(#e39-mg)" stroke="#0f172a" stroke-width="1.6"/>
            <rect x="-20" y="-31" width="40" height="5" rx="2" fill="url(#e39-brass)"/>
            <rect x="-8" y="-26" width="16" height="50" rx="2" fill="url(#e39-steel)" stroke="#475569" stroke-width="1.4"/>
            <text x="0" y="54" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f172a">Ref.204 ×2本</text>
            <text x="0" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">M1.7 L=3.0mm</text>
            <text x="0" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">(底面シャーシ締結)</text>
          </g>

          <!-- Screw 3: Ref.208 M1.7 P2 L=2.5mm (Self-tapping rear anchor) -->
          <g transform="translate(298, 188)">
            <rect x="-16" y="-36" width="32" height="11" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
            <path d="M -8 -25 L 8 -25 L 5 18 L 0 24 L -5 18 Z" fill="url(#e39-mg)" stroke="#0f172a" stroke-width="1.4"/>
            <text x="0" y="54" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f172a">Ref.208 ×1本</text>
            <text x="0" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">M1.7 P2 L=2.5mm</text>
            <text x="0" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">(後方アンカー締結)</text>
          </g>

          <!-- Right: Zoomed 3-Wave Sinusoidal SUS301 Wave Washer Physics -->
          <rect x="374" y="84" width="318" height="248" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="533" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🌊 なぜ平らでなく「3山ウェーブ座金」？</text>

          <!-- Magnified 3-wave sinusoidal ring -->
          <path d="M 412 164 C 434 134 456 134 478 164 C 500 194 522 194 544 164 C 566 134 588 134 610 164 C 626 184 642 184 656 164" fill="none" stroke="url(#e39-brass)" stroke-width="10" stroke-linecap="round" filter="url(#e39-sh)"/>
          <line x1="445" y1="122" x2="445" y2="140" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e39-arrBlue)"/>
          <line x1="577" y1="122" x2="577" y2="140" stroke="#0284c7" stroke-width="2.4" marker-end="url(#e39-arrBlue)"/>
          <text x="533" y="206" text-anchor="middle" font-size="10.8" font-weight="900" fill="#b45309">SUS301 3山バネが常時テンションを維持!</text>

          <rect x="390" y="220" width="286" height="96" rx="9" fill="#ffffff" stroke="#fde68a"/>
          <text x="404" y="242" font-size="10.8" font-weight="800" fill="#0f172a">① 寒暖差（−20〜+50℃）の膨張を吸収</text>
          <text x="404" y="262" font-size="10.2" font-weight="600" fill="#475569">金属と樹脂の伸び縮み差で緩むのをバネが追従</text>
          <text x="404" y="286" font-size="10.8" font-weight="800" fill="#059669">② 修理再組立でも傾き ±0.05° 以内を再現</text>
          <text x="404" y="304" font-size="10.2" font-weight="600" fill="#475569">青い緩み止め剤＋波座金で無調整の高精度固定</text>
        `,cards:[{label:"なにをする部品？",line1:"EVFブロック全体をカメラ骨格へ",line2:"狂いなく固定する純正M1.7精密ネジ群"},{label:"スゴい工夫・秘密",line1:"3山ウェーブ座金＋緩み止め剤で",line2:"温度膨張と衝撃を吸収し傾き±0.05°以内"},{label:"撮影でどう嬉しい？",line1:"長年のハードな現場使用や修理後でも",line2:"ファインダーの水平・光軸が一切狂わない！"}]});case"evf_surr_mi_shoe_shell":return i({badge:"E40",title:"MIシュー外枠 SHELL PLATE・裏側FIX PLATE ＆ ネジ隠し板",analogy:"カメラの屋根をステンレス2枚で挟んで大光量フラッシュを支える「鋼鉄サンドイッチ台座」",accent:"#475569",accentSoft:"#f1f5f9",body:`
          <!-- Left: Top View of ISO 518 / Sony MI Shoe Shell Plate (3 lock holes + Pin 22 X-sync!) -->
          <rect x="24" y="84" width="276" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="162" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">真上から見た SHELL PLATE (500294302)</text>

          <!-- U-shaped ISO 518 overhanging stainless rails -->
          <rect x="68" y="126" width="188" height="162" rx="10" fill="url(#e40-steel)" stroke="#334155" stroke-width="2" filter="url(#e40-sh)"/>
          <rect x="98" y="150" width="128" height="138" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
          <!-- Front 21-pin MIS-2006 overhang area -->
          <rect x="94" y="128" width="136" height="24" rx="4" fill="#1e293b"/>
          <text x="162" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">前面21ピン接点格納庇</text>
          <!-- Center Pin 22 circular X-sync flash contact -->
          <circle cx="162" cy="202" r="15" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
          <circle cx="162" cy="202" r="10" fill="url(#e40-brass)" stroke="#92400e" stroke-width="1.5"/>
          <text x="162" y="206" text-anchor="middle" font-size="8.5" font-weight="900" fill="#713f12">P22</text>
          <!-- 3 Authentic Sony/ISO Locking-Pin Socket Holes -->
          <circle cx="162" cy="252" r="9" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="118" cy="264" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="206" cy="264" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <text x="162" y="314" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">中央X接点(Pin22) ＋ 脱落防止ロック穴×3</text>

          <!-- Right: Side Sandwich Cross-Section clamping the Camera Top Roof! -->
          <rect x="316" y="84" width="376" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="504" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">🔨 なぜ重いXLRハンドルやストロボで折れない？</text>

          <!-- Top L-profile overhanging guide rails + Screw Cover hiding 4 Ref.328 bolts -->
          <path d="M 358 176 L 358 138 L 408 138 L 408 152 L 376 152 L 376 176 Z" fill="url(#e40-steel)" stroke="#334155" stroke-width="1.6"/>
          <path d="M 650 176 L 650 138 L 600 138 L 600 152 L 632 152 L 632 176 Z" fill="url(#e40-steel)" stroke="#334155" stroke-width="1.6"/>
          <rect x="358" y="172" width="292" height="16" rx="3" fill="url(#e40-steel)" stroke="#334155" stroke-width="1.6"/>
          <!-- Slide-in Screw Cover Plate (Ref.329) -->
          <rect x="422" y="162" width="164" height="10" rx="3" fill="#e2e8f0" stroke="#0284c7" stroke-width="1.5"/>
          <text x="504" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">ネジ隠し板 (Ref.329)</text>

          <!-- Camera Top Cover Magnesium Roof sandwiched in the middle! -->
          <rect x="336" y="188" width="336" height="32" rx="4" fill="url(#e40-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Heavy Under-Roof Anchor FIX PLATE (Ref.311: 500395901) -->
          <rect x="352" y="220" width="304" height="22" rx="4" fill="url(#e40-steel)" stroke="#334155" stroke-width="1.8" filter="url(#e40-sh)"/>
          <!-- 4 Special M1.7 L=3.3mm Bolts (Ref.328) passing cleanly through ALL 3 layers (drawn beneath labels)! -->
          ${[376,412,596,632].map(t=>`<rect x="${t-5}" y="172" width="10" height="76" rx="2" fill="#d97706" stroke="#78350f" stroke-width="1.2"/>`).join("")}
          <text x="504" y="208" text-anchor="middle" font-size="10.2" font-weight="800" fill="#f8fafc">カメラ軍艦部（天井）を上下から挟み込み!</text>
          <text x="504" y="235" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0f172a">裏側アンカー固定板 FIX PLATE (Ref.311)</text>

          <rect x="336" y="266" width="336" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="504" y="287" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0369a1">特殊M1.7ボルト4本（Ref.328）で屋根を強固にサンドイッチ締結!</text>
          <text x="504" y="306" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">ISO 518汎用互換 ＋ Sony独自MIアクセサリの高曲げ剛性を実現</text>
        `,cards:[{label:"なにをする部品？",line1:"ストロボやマイクを装着する金属台座と",line2:"屋根の裏から支える高剛性固定板セット"},{label:"スゴい工夫・秘密",line1:"天井を上下2枚のSUS板＋特殊4ボルトで",line2:"挟み込み、ネジ頭もカバー板で美しく隠す"},{label:"撮影でどう嬉しい？",line1:"重い大光量フラッシュやXLRハンドルで",line2:"振り回してもガタつかず安心の堅牢性！"}]});case"evf_surr_mi_shoe_contacts":return i({badge:"E41",title:"Sony純正 21ピン デジタルオーディオ MIS-2006 接点＆防滴ラバー",analogy:"ケーブル1本なしで音声・電源・通信を同時に届ける「21車線の超小型高速道路」",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Top: Magnified 21-Pin Front Micro-Pitch Gold Contact Comb (Pins 1–21 grouped by function!) -->
          <rect x="24" y="84" width="672" height="128" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="360" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">シュー先端に隠された「21本独立 金メッキ接点（MIS-2006）」と22枚の絶縁隔壁</text>

          <!-- Black LCP comb housing -->
          <rect x="44" y="118" width="632" height="46" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" filter="url(#e41-sh)"/>
          <!-- 21 individual cantilevered gold contact fingers + 22 thin LCP divider walls! -->
          ${Array.from({length:21}).map((t,e)=>{const r=62+e*28.8;return`
                <rect x="${r.toFixed(1)}" y="126" width="18" height="30" rx="2" fill="url(#e41-brass)" stroke="#92400e" stroke-width="1"/>
                <text x="${(r+9).toFixed(1)}" y="145" text-anchor="middle" font-size="8.5" font-weight="900" fill="#713f12">${e+1}</text>
              `}).join("")}

          <!-- Function color brackets below the 21 pins -->
          <rect x="58" y="172" width="166" height="28" rx="6" fill="#dbeafe" stroke="#2563eb"/>
          <text x="141" y="190" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e40af">🎙️ 4ch 24-bitデジタル音声</text>

          <rect x="234" y="172" width="140" height="28" rx="6" fill="#fef3c7" stroke="#d97706"/>
          <text x="304" y="190" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">🔋 バッテリー給電</text>

          <rect x="384" y="172" width="144" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="456" y="190" text-anchor="middle" font-size="10.2" font-weight="800" fill="#14532d">⚡ 高速TTL・通信制御</text>

          <rect x="538" y="172" width="136" height="28" rx="6" fill="#f1f5f9" stroke="#64748b"/>
          <text x="606" y="190" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">🛡️ GND / 認識ピン</text>

          <!-- Bottom Left: Side cutaway of Waterproof FPC Entry Boot (Ref.324: 501695501) -->
          <rect x="24" y="224" width="328" height="108" rx="11" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.3"/>
          <text x="40" y="246" font-size="11.5" font-weight="800" fill="#0369a1">💧 防滴ラバーブーツ（Ref.324: 501695501）</text>
          ${a(54,282,.9)}
          <rect x="82" y="264" width="84" height="44" rx="8" fill="url(#e41-rubber)" stroke="#0f172a" stroke-width="1.6"/>
          <text x="124" y="290" text-anchor="middle" font-size="9.5" font-weight="800" fill="#38bdf8">EPDM防滴ブーツ</text>
          <path d="M 166 286 L 214 286" stroke="url(#e41-kapton)" stroke-width="10"/>
          <text x="278" y="276" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0c4a6e">配線入口を2重リップで</text>
          <text x="278" y="294" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0c4a6e">密閉し雨天浸水を防止!</text>
          <text x="278" y="312" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">TVS静電気保護ICも搭載</text>

          <!-- Bottom Right: Cable-Free Digital Audio Advantage -->
          <rect x="368" y="224" width="328" height="108" rx="11" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3"/>
          <text x="384" y="246" font-size="11.5" font-weight="800" fill="#065f46">✨ なぜSonyのMIシューは動画撮影で最強？</text>
          <text x="384" y="272" font-size="10.5" font-weight="700" fill="#14532d">① マイクを挿すだけでケーブルレス＆電池不要！</text>
          <text x="384" y="294" font-size="10.5" font-weight="700" fill="#14532d">② アナログ劣化なしの 24-bit/48kHz デジタル直結</text>
          <text x="384" y="314" font-size="10.2" font-weight="600" fill="#047857">※ 22枚のLCP絶縁隔壁でピン同士のショートも完全防止</text>
        `,cards:[{label:"なにをする部品？",line1:"ホットシュー奥に並んだ21本の金接点",line2:"＆雨の侵入を防ぐ防水ラバー配線部"},{label:"スゴい工夫・秘密",line1:"0.5mm級の21接点＋22枚絶縁隔壁で",line2:"4chデジタル音声・給電・制御を一括伝達"},{label:"撮影でどう嬉しい？",line1:"ショットガンマイクやワイヤレス受信機が",line2:"ケーブルなし＆電池なしで高音質収録！"}]});case"evf_surr_mi_shoe_springs":return i({badge:"E42",title:"Sony純正 MIシュー押圧板バネ（Ref.331）＆ 防塵キャップ",analogy:"アクセサリのガタつきを消す「2本アーチ板バネ」と接点を守る「専用レインキャップ」",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: Side cutaway of Twin Arched SUS301-CSP Anti-Rattle Leaf Springs (Ref.331) -->
          <rect x="24" y="84" width="332" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="190" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">① 2本アーチ板バネ（Ref.331: 500294502）</text>

          <!-- Mounted accessory foot pressed tightly upward against ISO rails -->
          <rect x="74" y="136" width="232" height="44" rx="7" fill="url(#e42-mg)" stroke="#0f172a" stroke-width="1.8" filter="url(#e42-sh)"/>
          <text x="190" y="163" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc">ストロボ / マイク装着脚</text>

          <!-- Upward spring preload arrows -->
          <line x1="138" y1="224" x2="138" y2="188" stroke="#059669" stroke-width="3" marker-end="url(#e42-arrGreen)"/>
          <line x1="242" y1="224" x2="242" y2="188" stroke="#059669" stroke-width="3" marker-end="url(#e42-arrGreen)"/>

          <!-- Arched S-curve SUS301-CSP cantilever spring beams + contact domes -->
          <path d="M 68 248 Q 140 198 244 218 Q 282 226 296 244" fill="none" stroke="url(#e42-steel)" stroke-width="8" stroke-linecap="round"/>
          <path d="M 68 248 Q 140 198 244 218 Q 282 226 296 244" fill="none" stroke="#334155" stroke-width="1.8"/>
          <circle cx="138" cy="212" r="7" fill="#eab308" stroke="#713f12" stroke-width="1.5"/>
          <circle cx="242" cy="218" r="7" fill="#eab308" stroke="#713f12" stroke-width="1.5"/>
          <!-- Base deck + Ref.330 screw -->
          <rect x="54" y="246" width="272" height="16" rx="3" fill="#cbd5e1" stroke="#64748b"/>
          <text x="190" y="286" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065f46">上へグッと押し上げてガタつきゼロ!</text>
          <text x="190" y="306" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">SUS301-CSP ばね鋼：着脱 10,000回以上の高耐久</text>
          <text x="190" y="322" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">→ 21ピンデジタル接点の接触不良を防止！</text>

          <!-- Right: FA-SHC1M / 443873412 Dust & Rain Shoe Cap Anatomy -->
          <rect x="372" y="84" width="320" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="532" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">② 防塵防滴シューキャップ（FA-SHC1M / Ref.9）</text>

          <!-- Side-3D profile of Sony FA-SHC1M Shoe Cap -->
          <path d="M 412 162 L 626 162 L 626 206 L 598 206 L 598 184 L 412 184 Z" fill="url(#e42-rubber)" stroke="#0f172a" stroke-width="2" filter="url(#e42-sh)"/>
          <!-- 5 Rear Tactile Thumb Grip Ribs on left (-Z) -->
          ${Array.from({length:5}).map((t,e)=>`<rect x="${424+e*10}" y="156" width="5" height="6" rx="1.5" fill="#475569"/>`).join("")}
          <!-- Side guide runner & front 21-pin protective dust hood! -->
          <rect x="444" y="184" width="144" height="16" rx="3" fill="#475569" stroke="#0f172a"/>
          ${a(650,170,.9)}
          <line x1="646" y1="184" x2="628" y2="184" stroke="#0284c7" stroke-width="2" marker-end="url(#e42-arrBlue)"/>

          ${n(446,156,444,134,1,"5本指掛かりリブ","手袋でもスッと引き抜ける","#475569")}
          ${n(614,198,566,232,2,"前面21ピン防塵フード","ホコリ・水滴・サビを遮断","#0284c7","end")}

          <rect x="390" y="256" width="284" height="60" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="404" y="276" font-size="10.5" font-weight="800" fill="#0f172a">・20.5×19.7×4.15mm のスリムPC+ABS設計</text>
          <text x="404" y="296" font-size="10.2" font-weight="700" fill="#0369a1">・未使用時に装着すれば21本の精密金接点が長持ち！</text>
        `,cards:[{label:"なにをする部品？",line1:"装着したフラッシュを固定する板バネと",line2:"未使用時に21接点を守る専用キャップ"},{label:"スゴい工夫・秘密",line1:"1万回耐久SUSばね鋼の2本アーチ構造＋",line2:"前面21ピンまで覆う5本リブ付防塵蓋"},{label:"撮影でどう嬉しい？",line1:"マイクのカタカタ音や接点腐食を防ぎ",line2:"いつでも確実にデジタル通信が安定！"}]});case"evf_surr_stereo_mics":return i({badge:"E43",title:"EVF両脇・ステレオMEMSマイク ＆ 蛇腹防振ゴムブーツ",analogy:"ボディの振動ノイズだけを吸収する「サスペンション付き極小マイク部屋」",accent:"#d97706",accentSoft:"#fffbeb",body:`
          <!-- Left: Cross-section of Fluted Silicone Isolation Boot (Ref.304) suspending MEMS Capsule! -->
          <rect x="24" y="84" width="358" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="203" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#92400e">蛇腹ゴムブーツ（Ref.304）によるフローティング防振</text>

          <!-- Clean ambient voice/sound waves entering from top acoustic pinhole -->
          <path d="M 164 126 Q 203 142 242 126" fill="none" stroke="#059669" stroke-width="2.6"/>
          <path d="M 176 140 Q 203 152 230 140" fill="none" stroke="#10b981" stroke-width="2.4"/>
          <text x="203" y="122" text-anchor="middle" font-size="10.2" font-weight="900" fill="#059669">🎵 外部のクリアな音だけ通過 ✅</text>

          <!-- Outer Rigid PPS MIC HOLDER (Ref.308: 502790401) attached to vibrating camera body -->
          <rect x="92" y="168" width="222" height="106" rx="12" fill="url(#e43-mg)" stroke="#0f172a" stroke-width="2"/>
          <rect x="118" y="176" width="170" height="90" rx="8" fill="#f8fafc"/>

          <!-- Fluted Accordion Silicone Rubber Boot (Ref.304: 502687801) absorbing solid-borne noise! -->
          <path d="M 134 176 L 146 190 L 132 204 L 146 218 L 132 232 L 146 246 L 134 264 L 272 264 L 260 246 L 274 232 L 260 218 L 274 204 L 260 190 L 272 176 Z" fill="url(#e43-rubber)" stroke="#0f172a" stroke-width="1.6" filter="url(#e43-sh)"/>

          <!-- Suspended Gold-Shielded MEMS Microphone Capsule floating inside! -->
          <rect x="160" y="192" width="86" height="44" rx="6" fill="url(#e43-brass)" stroke="#713f12" stroke-width="1.8"/>
          <circle cx="203" cy="204" r="5" fill="#0f172a"/>
          <text x="203" y="226" text-anchor="middle" font-size="10.2" font-weight="900" fill="#713f12">MEMSマイク</text>
          <!-- Carrier PCB + Amber Flex tail -->
          <rect x="166" y="238" width="74" height="12" rx="2" fill="url(#e43-pcb)"/>
          <rect x="190" y="250" width="26" height="54" rx="3" fill="url(#e43-kapton)" stroke="#92400e"/>

          <!-- Vibrations from IBIS/Shutter/AF Motor blocked at rubber accordion walls! -->
          <path d="M 38 220 L 48 210 L 58 230 L 68 210 L 78 230 L 88 220" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="64" y="250" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">IBIS/AF振動❌</text>
          <path d="M 318 220 L 328 210 L 338 230 L 348 210 L 358 230 L 368 220" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="342" y="250" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">操作音振動❌</text>
          <text x="203" y="320" text-anchor="middle" font-size="10.2" font-weight="800" fill="#b45309">柔らかい蛇腹ゴムが機械振動を熱に変えて吸収!</text>

          <!-- Right: Symmetric Left/Right Stereo Layout around EVF Hump -->
          <rect x="398" y="84" width="294" height="248" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="545" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🎧 EVF左右対称ステレオ配置の秘密</text>

          <!-- Top-down mini EVF hump with L & R mics flanking it -->
          <rect x="494" y="132" width="102" height="86" rx="12" fill="url(#e43-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="545" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#e2e8f0">EVF 軍艦部</text>
          <!-- Left Mic -->
          <circle cx="452" cy="175" r="24" fill="url(#e43-rubber)" stroke="#d97706" stroke-width="2"/>
          <text x="452" y="179" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fde047">L</text>
          <!-- Right Mic -->
          <circle cx="638" cy="175" r="24" fill="url(#e43-rubber)" stroke="#d97706" stroke-width="2"/>
          <text x="638" y="179" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fde047">R</text>

          <rect x="416" y="232" width="258" height="84" rx="9" fill="#ffffff" stroke="#fde68a"/>
          <text x="430" y="254" font-size="10.5" font-weight="800" fill="#0f172a">・左右対称配置で自然なステレオ臨場感</text>
          <text x="430" y="276" font-size="10.5" font-weight="700" fill="#334155">・金メッキファラデー蓋でEVF電波ノイズ遮断</text>
          <text x="430" y="298" font-size="10.2" font-weight="700" fill="#b45309">・Ref.304ゴムブーツ＋Ref.308保持枠の純正設計</text>
        `,cards:[{label:"なにをする部品？",line1:"EVFの左右両脇に収まるステレオ",line2:"内蔵マイクと振動絶縁ゴムブーツ組"},{label:"スゴい工夫・秘密",line1:"蛇腹シリコンゴムでマイクを宙に浮かせ",line2:"AF音・手ブレ補正振動の固体伝播を遮断"},{label:"撮影でどう嬉しい？",line1:"外付けマイクなしの手軽な動画撮影でも",line2:"カメラの動作音が入らずクリアに録音！"}]});case"evf_surr_mic_wind_mesh":return i({badge:"E44",title:"マイク集音口・防風ステンレスメッシュ＆ePTFE防滴メンブレン",analogy:"強い風と雨粒だけ弾き、声や音楽だけそのまま通す「ゴアテックス製の防風網戸」",accent:"#0891b2",accentSoft:"#ecfeff",body:`
          <!-- Cross-section of 3-Pinhole Top Bezel -> Stainless Wind Mesh -> White Hydrophobic ePTFE Membrane -> Safe Mic -->
          <!-- Top: howling wind + heavy raindrops + clean sound wave -->
          <path d="M 74 114 Q 112 96 150 114 Q 186 132 224 114" fill="none" stroke="#64748b" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#e44-arrSlate)"/>
          <text x="148" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">💨 強風の乱気流（ボボボ音）</text>
          ${a(322,110,1.05)}
          ${a(364,118,.85)}
          <text x="344" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">🌧️ 雨粒（30kPa耐水）</text>

          <!-- Layer 1: Dark Anodized 3-Pinhole Top Bezel -->
          <rect x="64" y="138" width="348" height="22" rx="5" fill="url(#e44-mg)" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="136" y="138" width="16" height="22" fill="#ffffff"/>
          <rect x="230" y="138" width="16" height="22" fill="#ffffff"/>
          <rect x="324" y="138" width="16" height="22" fill="#ffffff"/>

          <!-- Layer 2: Fine Woven Stainless Steel Acoustic Wind-Noise Mesh -->
          <rect x="74" y="168" width="328" height="28" rx="5" fill="url(#e44-mesh)" stroke="#475569" stroke-width="1.8" filter="url(#e44-sh)"/>
          <rect x="164" y="172" width="148" height="20" rx="10" fill="#ffffff" fill-opacity="0.92"/>
          <text x="238" y="186" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">① SUS微細防風メッシュ</text>

          <!-- Layer 3: Porous White Hydrophobic ePTFE Waterproof Acoustic Membrane -->
          <rect x="74" y="206" width="328" height="30" rx="5" fill="#ffffff" stroke="#0891b2" stroke-width="2.2" filter="url(#e44-sh)"/>
          <text x="238" y="225" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0e7490">② 撥水多孔質 ePTFE 防水音響メンブレン</text>

          <!-- Water blocked cleanly on top of ePTFE, Sound Wave passing cleanly DOWN to MEMS Mic! -->
          <circle cx="304" cy="198" r="6" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>
          <text x="315" y="201" font-size="9.2" font-weight="900" fill="#dc2626">水は完全遮断❌</text>

          <!-- Sound wave arrow straight down into MEMS Mic -->
          <line x1="238" y1="126" x2="238" y2="274" stroke="#059669" stroke-width="3.2" marker-end="url(#e44-arrGreen)"/>
          <!-- Bottom MEMS Mic Capsule -->
          <rect x="158" y="280" width="160" height="44" rx="8" fill="url(#e44-brass)" stroke="#713f12" stroke-width="1.8"/>
          <text x="238" y="307" text-anchor="middle" font-size="11.5" font-weight="900" fill="#713f12">🎵 MEMSマイク（安全・高音質）</text>

          <!-- Right Specs & Why It Sounds Natural -->
          <rect x="434" y="88" width="258" height="236" rx="11" fill="#ecfeff" stroke="#67e8f9" stroke-width="1.3"/>
          <text x="450" y="112" font-size="12" font-weight="800" fill="#155e75">どうやって水だけ止めて音を通す？</text>
          <rect x="448" y="128" width="230" height="54" rx="8" fill="#ffffff" stroke="#a5f3fc"/>
          <text x="460" y="148" font-size="10.8" font-weight="800" fill="#0f172a">① ステン網が風の渦を細かく砕く</text>
          <text x="460" y="168" font-size="10" font-weight="600" fill="#475569">吹かれ音（ボボボ）の発生を大幅低減</text>

          <rect x="448" y="192" width="230" height="54" rx="8" fill="#ffffff" stroke="#a5f3fc"/>
          <text x="460" y="212" font-size="10.8" font-weight="800" fill="#0e7490">② ePTFE膜の超極細孔（耐水圧&gt;30kPa）</text>
          <text x="460" y="232" font-size="10" font-weight="600" fill="#475569">雨粒より遥かに小さい穴で水を完全遮断</text>

          <rect x="448" y="256" width="230" height="54" rx="8" fill="#dcfce7" stroke="#86efac"/>
          <text x="460" y="276" font-size="10.8" font-weight="800" fill="#14532d">③ 音響ロス 1.5 dB 未満のフラット特性</text>
          <text x="460" y="296" font-size="10" font-weight="600" fill="#166534">20Hz〜20kHzの音楽も声もこもらない！</text>
        `,cards:[{label:"なにをする部品？",line1:"マイク穴のすぐ裏に仕込まれた",line2:"2層構造の防風網＆防水通音フィルター"},{label:"スゴい工夫・秘密",line1:"SUS防風網＋耐水圧30kPaのePTFE膜で",line2:"雨と風を止め音の劣化は1.5dB未満"},{label:"撮影でどう嬉しい？",line1:"雨の屋外ロケでもマイクが水没せず",line2:"風が吹いてもクリアで自然なステレオ録音"}]});case"evf_surr_hump_wp_gasket":return i({badge:"E45",title:"EVF軍艦部合わせ目・360°防塵防滴ガスケット＆遮光シール枠",analogy:"ボディと軍艦部のスキマを1ミリも残さず塞ぐ「全周ぐるり防水＆遮光パッキン」",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- Left: Isometric/Top 360° Perimeter Gasket with 4 Corner Screw Boss Scallops + Front/Rear Foam Dams -->
          <rect x="24" y="84" width="332" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="190" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">360°連続リング ＋ 前後遮光ダムの一体構造</text>

          <!-- Continuous 360° closed-cell EPDM perimeter gasket -->
          <rect x="74" y="132" width="232" height="154" rx="22" fill="none" stroke="url(#e45-rubber)" stroke-width="20" filter="url(#e45-sh)"/>
          <!-- Raised inner compression sealing ridge bead -->
          <rect x="74" y="132" width="232" height="154" rx="22" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="6 3"/>
          <!-- 4 corner bolt-boss ear scallops -->
          <circle cx="72" cy="134" r="11" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="308" cy="134" r="11" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="72" cy="284" r="11" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="308" cy="284" r="11" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <!-- Front & Rear vertical PORON light-leak blocking foam dams -->
          <rect x="116" y="120" width="148" height="14" rx="4" fill="#ea580c" stroke="#9a3412" stroke-width="1.4"/>
          <rect x="116" y="284" width="148" height="14" rx="4" fill="#ea580c" stroke="#9a3412" stroke-width="1.4"/>
          <text x="190" y="198" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">EVF 光学＆電子室</text>
          <text x="190" y="218" text-anchor="middle" font-size="10.2" font-weight="800" fill="#059669">全周360°完全シーリング</text>
          <text x="190" y="318" text-anchor="middle" font-size="10.2" font-weight="800" fill="#c2410c">前後オレンジ帯＝外装継ぎ目の遮光PORONダム</text>

          <!-- Right: Dual Protection Cross-Section (Water/Dust + Stray Sunlight Leak) -->
          <rect x="372" y="84" width="320" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="532" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">継ぎ目断面：雨と光の「Wブロック」</text>

          <!-- Top cover & Lower Mg body compressing the gasket bead -->
          <rect x="448" y="130" width="188" height="28" rx="4" fill="url(#e45-mg)" stroke="#0f172a"/>
          <text x="542" y="149" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">トップカバー外装</text>
          <rect x="458" y="158" width="168" height="24" rx="6" fill="url(#e45-foam)" stroke="#38bdf8" stroke-width="2"/>
          <text x="542" y="174" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fef08a">独立気泡EPDM/PORON（圧縮密着）</text>
          <rect x="448" y="182" width="188" height="28" rx="4" fill="url(#e45-steel)" stroke="#475569"/>
          <text x="542" y="201" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">カメラ本体マグネシウム枠</text>

          <!-- Blocked raindrop & stray light hitting left seam -->
          ${a(408,160,.9)}
          <line x1="422" y1="168" x2="452" y2="168" stroke="#0284c7" stroke-width="2.4"/>
          <circle cx="452" cy="168" r="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="452" y="172" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">✕</text>

          <rect x="390" y="226" width="284" height="90" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="404" y="248" font-size="10.8" font-weight="800" fill="#0369a1">① 独立気泡スポンジ＝水を吸わない！</text>
          <text x="404" y="266" font-size="10" font-weight="600" fill="#475569">泡が繋がっていないので毛細管現象で浸水しない</text>
          <text x="404" y="290" font-size="10.8" font-weight="800" fill="#c2410c">② アイセンサー等への太陽光リーク遮断</text>
          <text x="404" y="308" font-size="10" font-weight="600" fill="#475569">外装の微小な隙間から差し込む迷光を100%封印</text>
        `,cards:[{label:"なにをする部品？",line1:"ファインダー出っ張り部と本体の",line2:"合わせ目を全周で塞ぐ防水・遮光枠"},{label:"スゴい工夫・秘密",line1:"水を吸わない独立気泡EPDM＋PORON",line2:"4隅ネジ穴も丸ごと囲み浸水路ゼロ"},{label:"撮影でどう嬉しい？",line1:"吹雪・豪雨・砂漠でも内部へ水が入らず",line2:"外装スキマからの光漏れ誤動作も皆無！"}]});case"evf_oled_tandem_cavity":return i({badge:"E46",title:"Micro-OLED 2層タンデム白色発光層 ＆ ファブリー・ペロー共振器",analogy:"2階建てで発光し、2枚の鏡の間で光の純度を高める「極小レーザー風の光増幅タワー」",accent:"#2563eb",accentSoft:"#eff6ff",body:`
          <!-- Left: 5-Layer Nanoscale Cross-Section of 2-Stack Tandem WOLED + CGL + Fabry-Pérot Micro-Cavity -->
          <rect x="24" y="84" width="388" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="218" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#1e3a8a">🔬 ナノスケール 5層タンデム共振キャビティ断面</text>

          <!-- Upward pure amplified RGB output rays -->
          <line x1="120" y1="138" x2="120" y2="112" stroke="#ef4444" stroke-width="3" marker-end="url(#e46-arrRed)"/>
          <line x1="218" y1="138" x2="218" y2="112" stroke="#10b981" stroke-width="3" marker-end="url(#e46-arrGreen)"/>
          <line x1="316" y1="138" x2="316" y2="112" stroke="#2563eb" stroke-width="3" marker-end="url(#e46-arrBlue)"/>

          <!-- Top Semi-Transparent MgAg Half-Mirror Cathode -->
          <rect x="46" y="142" width="344" height="22" rx="4" fill="url(#e46-ar)" stroke="#4f46e5" stroke-width="1.6"/>
          <text x="218" y="157" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">⑤ 半透過 MgAg カソード（上の鏡・光を取り出す）</text>

          <!-- 2nd Tandem White EL Stack -->
          <rect x="46" y="168" width="344" height="32" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="218" y="188" text-anchor="middle" font-size="10.8" font-weight="900" fill="#713f12">④ 第2発光層（2階建ての上のライト✨）</text>

          <!-- Charge Generation Layer (CGL) connecting both diodes in series -->
          <rect x="46" y="204" width="344" height="20" rx="3" fill="url(#e46-brass)" stroke="#92400e" stroke-width="1.5"/>
          <text x="218" y="218" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">③ 電荷発生層 CGL（1つの電流で上下2回光らせる橋！）</text>

          <!-- 1st Tandem White EL Stack -->
          <rect x="46" y="228" width="344" height="32" rx="4" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
          <text x="218" y="248" text-anchor="middle" font-size="10.8" font-weight="900" fill="#78350f">② 第1発光層（2階建ての下のライト✨）</text>

          <!-- Bottom Reflective Al/Ag Pixel Anode Mirror -->
          <rect x="46" y="264" width="344" height="24" rx="4" fill="url(#e46-steel)" stroke="#334155" stroke-width="1.8"/>
          <text x="218" y="280" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0f172a">① 高反射 Al/Ag アノード（下の鏡・光を跳ね返す）</text>

          <!-- Standing wave resonance indicator arrows bouncing between top & bottom mirrors -->
          <path d="M 68 262 L 68 166" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="3 2" marker-start="url(#e46-arrRed)" marker-end="url(#e46-arrRed)"/>
          <text x="218" y="312" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">上下2枚の鏡で光を往復共振→色純度＆正面輝度を劇的向上!</text>

          <!-- Right: Why 2-Stack Tandem beats 1-Stack OLED -->
          <rect x="428" y="84" width="264" height="116" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="442" y="108" font-size="11.8" font-weight="800" fill="#92400e">💡 2層タンデムの驚くべき効果</text>
          <text x="442" y="132" font-size="10.5" font-weight="800" fill="#b45309">・同じ電流で明るさが「約2倍」!</text>
          <text x="442" y="154" font-size="10.2" font-weight="600" fill="#475569">・逆に同じ明るさなら負荷が半分になり</text>
          <text x="442" y="174" font-size="10.5" font-weight="800" fill="#059669">　焼き付き耐性＆寿命が飛躍的に向上！</text>

          <rect x="428" y="212" width="264" height="120" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="442" y="236" font-size="11.8" font-weight="800" fill="#1e40af">🎵 楽器のような「光共振キャビティ」</text>
          <text x="442" y="260" font-size="10.2" font-weight="600" fill="#334155">ギターの胴のように、上下の鏡の間隔を</text>
          <text x="442" y="278" font-size="10.2" font-weight="600" fill="#334155">光の波長に合わせて強め合うことで、</text>
          <text x="442" y="300" font-size="10.5" font-weight="800" fill="#1d4ed8">DCI-P3広色域・コントラスト10万:1達成!</text>
        `,cards:[{label:"なにをする部品？",line1:"OLEDパネルの内部で光を2層直列で",line2:"生み出し、鏡の間で強め合う発光心臓部"},{label:"スゴい工夫・秘密",line1:"電荷発生層(CGL)で2層を直列接続し",line2:"ファブリー・ペロー共振で色純度最大化"},{label:"撮影でどう嬉しい？",line1:"10万:1の漆黒とDCI-P3の鮮やかな色彩",line2:"0.01ms応答でスポーツ撮影も残像ゼロ！"}]});case"evf_oled_bondwires_glob":return i({badge:"E47",title:"Micro-OLED 極細φ20μm金ボンディングワイヤ ＆ 黒色封止ダム",analogy:"髪の毛1/4の純金アーチを真っ黒な樹脂で固めて守る「極小の金線橋ガード」",accent:"#d97706",accentSoft:"#fffbeb",body:`
          <!-- Left: Microscope Cross-Section of φ20μm Gold Wirebond Arch inside Matte-Black Glob-Top Epoxy -->
          <rect x="24" y="84" width="404" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="226" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🔬 チップ外周の顕微鏡断面（φ20μm＝髪の毛の 1/4!）</text>

          <!-- Ceramic package carrier base -->
          <rect x="44" y="266" width="364" height="36" rx="5" fill="#d6d3d1" stroke="#78716c" stroke-width="1.8"/>
          <text x="226" y="289" text-anchor="middle" font-size="10.8" font-weight="800" fill="#44403c">HTCC セラミックパッケージ基板</text>

          <!-- Monocrystalline Silicon OLED Die on left -->
          <rect x="58" y="220" width="166" height="46" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="64" y="212" width="112" height="10" rx="2" fill="url(#e47-oled)"/>
          <text x="120" y="248" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">Si CMOS OLEDダイ</text>

          <!-- Translucent cutaway showing Matte-Black Silica/Carbon Glob-Top Epoxy Dam-and-Fill! -->
          <path d="M 184 220 Q 204 134 282 142 Q 370 152 384 266 L 224 266 L 224 220 Z" fill="#0f172a" fill-opacity="0.82" stroke="#334155" stroke-width="2" filter="url(#e47-sh)"/>

          <!-- Gold Die Pad + Ceramic Lead Pad -->
          <rect x="192" y="214" width="24" height="8" rx="1.5" fill="url(#e47-brass)"/>
          <rect x="334" y="258" width="32" height="8" rx="1.5" fill="url(#e47-brass)"/>

          <!-- Authentic Ball-to-Stitch φ20μm Gold Wirebond Loop (Ball -> Vertical Rise -> NEC Kink -> Arc -> Stitch!) -->
          <circle cx="204" cy="212" r="6" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>
          <path d="M 204 212 L 208 164 Q 248 150 294 188 L 348 258" fill="none" stroke="#facc15" stroke-width="4.2" stroke-linecap="round"/>
          <ellipse cx="348" cy="258" rx="7" ry="3.5" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>

          <!-- Callouts inside microscope view -->
          ${n(264,166,232,130,1,"φ20μm 純金ワイヤー","超音波熱圧着ループ","#eab308","start")}
          ${n(332,186,404,174,2,"黒色Glob-Top封止","","#0f172a","end")}

          <!-- Right: Why Matte-Black Epoxy is ESSENTIAL (Shock + Humidity + Zero Gold Glare!) -->
          <rect x="444" y="84" width="248" height="248" rx="11" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
          <text x="458" y="108" font-size="12" font-weight="800" fill="#92400e">なぜ「真っ黒な樹脂」で埋めるの？</text>

          <rect x="458" y="124" width="220" height="60" rx="8" fill="#ffffff" stroke="#fde68a"/>
          <text x="470" y="144" font-size="10.8" font-weight="800" fill="#0f172a">① 金線のキラキラ反射を完全消去</text>
          <text x="470" y="162" font-size="10" font-weight="600" fill="#475569">光沢のある金線をそのままにすると</text>
          <text x="470" y="176" font-size="10" font-weight="600" fill="#dc2626">画面のフチにゴースト光が映り込む!</text>

          <rect x="458" y="194" width="220" height="58" rx="8" fill="#ffffff" stroke="#fde68a"/>
          <text x="470" y="214" font-size="10.8" font-weight="800" fill="#0369a1">② 衝撃・断線＆腐食を完全防御</text>
          <text x="470" y="232" font-size="10" font-weight="600" fill="#475569">髪の1/4の極細金線をシリカ入り</text>
          <text x="470" y="246" font-size="10" font-weight="600" fill="#475569">低膨張エポキシでガッチリ保護</text>

          <rect x="458" y="262" width="220" height="54" rx="8" fill="#dcfce7" stroke="#86efac"/>
          <text x="470" y="282" font-size="10.8" font-weight="800" fill="#14532d">③ 低背ダム成形でレンズ近接を実現</text>
          <text x="470" y="302" font-size="10" font-weight="600" fill="#166534">樹脂が画面へ流れ出ない高精度ダム構造</text>
        `,cards:[{label:"なにをする部品？",line1:"OLEDチップと基板を繋ぐ極細金線群と",line2:"それを固めて守るつや消し黒樹脂ダム"},{label:"スゴい工夫・秘密",line1:"φ20μm純金線をカーボン入り黒エポキシで",line2:"保護しつつ金線の反射ゴーストもゼロ化"},{label:"撮影でどう嬉しい？",line1:"衝撃や湿気に強く長寿命なうえ、画面の",line2:"周辺に不自然な反射光が一切出ない！"}]});case"evf_oled_fpc_decaps":return i({badge:"E48",title:"OLED直結フレキ（LCD902）・0201コンデンサ群＆SUS補強板",analogy:"画面の急な発光に電気を即補給する「直結ミニ貯水タンク付きリボン配線」",accent:"#d97706",accentSoft:"#fffbeb",body:`
          <!-- Left: Authentic Sony LCD902 (ECX337AA-1) FPC front anatomy -->
          <rect x="24" y="84" width="318" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="183" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#92400e">Sony純正 LCD902 (875607419) 直結FPC</text>

          <!-- Contoured Amber Kapton FPC with ZIF locking ears -->
          <path d="M 94 122 L 272 122 L 272 248 L 288 256 L 288 282 L 266 286 L 266 312 L 100 312 L 100 286 L 78 282 L 78 256 L 94 248 Z" fill="url(#e48-kapton)" stroke="#92400e" stroke-width="2" filter="url(#e48-sh)"/>

          <!-- 2 rows of 6x 0201 (0.6x0.3mm) MLCC Decoupling Capacitors right at OLED root! -->
          ${Array.from({length:6}).map((t,e)=>{const r=112+e*26;return`
                <rect x="${r}" y="138" width="16" height="10" rx="2" fill="#a8a29e" stroke="#44403c" stroke-width="1"/>
                <rect x="${r}" y="158" width="16" height="10" rx="2" fill="#a8a29e" stroke="#44403c" stroke-width="1"/>
              `}).join("")}
          <text x="183" y="186" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">0201 極小MLCC ×12 (0.6×0.3mm)</text>

          <!-- 8-pin Calibration ID EEPROM IC -->
          <rect x="122" y="198" width="54" height="32" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/>
          <text x="149" y="218" text-anchor="middle" font-size="9" font-weight="800" fill="#38bdf8">校正ROM</text>
          <!-- Gold test pads -->
          <circle cx="206" cy="214" r="5" fill="#fef08a" stroke="#a16207"/>
          <circle cx="224" cy="214" r="5" fill="#fef08a" stroke="#a16207"/>
          <circle cx="242" cy="214" r="5" fill="#fef08a" stroke="#a16207"/>

          <!-- SUS304 0.2mm Stiffener backing outline & 30 Gold ZIF fingers -->
          <rect x="104" y="264" width="158" height="44" rx="3" fill="#475569" fill-opacity="0.35" stroke="#e2e8f0" stroke-dasharray="3 2"/>
          ${Array.from({length:16}).map((t,e)=>`<rect x="${110+e*9.3}" y="276" width="5.5" height="32" rx="1" fill="#fef08a" stroke="#a16207" stroke-width="0.6"/>`).join("")}
          <text x="183" y="260" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">SUS304補強板(裏) ＋ 厚付金メッキZIF端子</text>

          <!-- Right: Why 0201 Decoupling Caps at OLED Root Eliminate Flicker! -->
          <rect x="358" y="84" width="334" height="118" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(372,92,214,"直近コンデンサなし：電圧降下！",!1)}
          <path d="M 378 158 L 418 158 L 424 184 L 464 166 L 510 160" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="526" y="148" font-size="10.8" font-weight="800" fill="#9f1239">白い被写体で電圧がガクッ!</text>
          <text x="526" y="168" font-size="10" font-weight="600" fill="#475569">240fpsの急激な明暗変化で</text>
          <text x="526" y="184" font-size="10" font-weight="600" fill="#475569">横筋ノイズ・チラつきが発生</text>

          <rect x="358" y="214" width="334" height="118" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
          ${f(372,222,236,"OLED直近 0201 MLCC×12 貯水タンク",!0)}
          <line x1="378" y1="280" x2="496" y2="280" stroke="#16a34a" stroke-width="3"/>
          <text x="510" y="268" font-size="10.5" font-weight="800" fill="#14532d">電圧ピタッと一直線に安定!</text>
          <text x="510" y="288" font-size="9.6" font-weight="600" fill="#334155">① 瞬間電流を0.1mm先から即補給</text>
          <text x="510" y="305" font-size="9.6" font-weight="600" fill="#334155">② 校正ROMが工場ガンマを保持</text>
          <text x="510" y="322" font-size="9.6" font-weight="600" fill="#334155">③ 0.2mm SUS補強板で折損防止</text>
        `,cards:[{label:"なにをする部品？",line1:"OLEDパネルの根元から直接伸びる",line2:"電源安定コンデンサ内蔵の専用配線"},{label:"スゴい工夫・秘密",line1:"0.6×0.3mmの低ESRコンデンサ12個と",line2:"工場校正メモリ・SUS補強板を一体実装"},{label:"撮影でどう嬉しい？",line1:"240fpsで明暗が激しく変わるシーンでも",line2:"横縞やチラつきなく正確な階調を表示！"}]});case"evf_lens_zeiss_tstar_coat":return i({badge:"E49",title:"接眼レンズ群 多層誘電体反射防止膜（ZEISS T* / Nano AR II）",analogy:"ノイズキャンセリングのように光の反射波どうしをぶつけて消す「透明な魔法膜」",accent:"#059669",accentSoft:"#ecfdf5",body:`
          <!-- Left: NG Uncoated Glass (4% reflection per surface -> milky glare!) -->
          <rect x="24" y="84" width="248" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(40,94,196,"コートなし：片面 4% 反射!",!1)}
          <rect x="44" y="216" width="208" height="58" rx="6" fill="url(#e49-glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="148" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">普通の光学ガラス</text>
          <!-- Incident ray + Big bright bounced glare ray -->
          <line x1="72" y1="136" x2="148" y2="214" stroke="#f59e0b" stroke-width="3.2" marker-end="url(#e49-arrAmber)"/>
          <line x1="148" y1="214" x2="224" y2="136" stroke="#e11d48" stroke-width="3.4" marker-end="url(#e49-arrRed)"/>
          <text x="200" y="182" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">ギラッと反射!</text>
          <text x="148" y="298" text-anchor="middle" font-size="10.2" font-weight="700" fill="#881337">レンズ4枚(6面)で反射が重なり</text>
          <text x="148" y="316" text-anchor="middle" font-size="10.2" font-weight="700" fill="#881337">夜景が白っぽく二重ゴーストに…</text>

          <!-- Right: OK ZEISS T* / Nano AR II Destructive Wave Interference (<0.2%!) -->
          <rect x="288" y="84" width="404" height="248" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(306,94,304,"7〜15層蒸着膜：波の打ち消しで反射 &lt; 0.2%!",!0)}

          <!-- Multi-layer iridescent dielectric film stack atop optical glass -->
          <rect x="314" y="200" width="234" height="16" rx="2" fill="url(#e49-ar)" stroke="#059669" stroke-width="1.4"/>
          <text x="431" y="212" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">7〜15層 ナノ誘電体ARコート膜 (厚み λ/4)</text>
          <rect x="314" y="216" width="234" height="58" rx="6" fill="url(#e49-glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="431" y="248" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">接眼レンズ G1〜G4 全空気面</text>

          <!-- Incident ray -> nearly 99.8% transmits straight through! -->
          <line x1="342" y1="132" x2="404" y2="198" stroke="#f59e0b" stroke-width="3.2" marker-end="url(#e49-arrAmber)"/>
          <line x1="404" y1="198" x2="466" y2="270" stroke="#059669" stroke-width="3.4" marker-end="url(#e49-arrGreen)"/>
          <text x="498" y="264" font-size="10.5" font-weight="900" fill="#065f46">99.8% 透過!</text>

          <!-- Zoomed Wave Cancellation Visual on right side! -->
          <rect x="560" y="128" width="118" height="156" rx="9" fill="#ffffff" stroke="#10b981" stroke-width="1.4"/>
          <text x="619" y="148" text-anchor="middle" font-size="10.2" font-weight="800" fill="#065f46">波の打ち消し原理</text>
          <!-- Wave A (Surface reflection) -->
          <path d="M 572 174 Q 586 158 600 174 Q 614 190 628 174 Q 642 158 656 174" fill="none" stroke="#e11d48" stroke-width="2.2"/>
          <text x="619" y="196" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">表面反射波 (+山)</text>
          <!-- Wave B (Bottom film reflection shifted λ/2!) -->
          <path d="M 572 222 Q 586 238 600 222 Q 614 206 628 222 Q 642 238 656 222" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <text x="619" y="246" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">裏面反射波 (−谷)</text>
          <!-- Result: Flat ZERO reflection line! -->
          <line x1="572" y1="266" x2="664" y2="266" stroke="#16a34a" stroke-width="3"/>
          <text x="619" y="279" text-anchor="middle" font-size="9.5" font-weight="900" fill="#14532d">山＋谷 ＝ 反射 0!</text>

          <text x="490" y="308" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">全レンズの表裏6面に真空蒸着し、夜景の街灯も白浮きゼロの極上視界！</text>
        `,cards:[{label:"なにをする部品？",line1:"全接眼レンズの表面に真空蒸着した",line2:"超低反射のナノ多層コーティング膜"},{label:"スゴい工夫・秘密",line1:"7〜15層のナノ膜で反射波の山と谷を",line2:"重ねて打ち消し、反射率0.2%未満に"},{label:"撮影でどう嬉しい？",line1:"夜景の強い点光源や逆光の被写体でも",line2:"白浮き・二重ゴーストのない透明視界！"}]});case"evf_lens_edge_blackening":return i({badge:"E50",title:"接眼レンズ外周・光学墨塗り（Sumi-Nuri）＆ 3点シリコン接着玉",analogy:"レンズのフチを真っ黒な墨で塗って乱反射を消し、3点の柔らかゴム玉で優しく固定",accent:"#0f172a",accentSoft:"#f1f5f9",body:`
          <!-- Left: NG Bare Ground Rim (White Ring Flare!) vs Center: OK Carbon Sumi-Nuri Inked Rim -->
          <rect x="24" y="84" width="210" height="248" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(38,92,182,"墨塗りなし：フチが光る!",!1)}
          <rect x="64" y="136" width="130" height="106" rx="10" fill="url(#e50-glass)" stroke="#94a3b8" stroke-width="3"/>
          <!-- Oblique ray bouncing off bright ground glass side wall into flare -->
          <path d="M 96 240 L 66 184 L 154 140" fill="none" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#e50-arrAmber)"/>
          <circle cx="66" cy="184" r="9" fill="#fde047" stroke="#dc2626" stroke-width="2"/>
          <text x="129" y="274" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">すりガラスの側面で乱反射!</text>
          <text x="129" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="#881337">視野のフチに白いリング状の</text>
          <text x="129" y="310" text-anchor="middle" font-size="10" font-weight="600" fill="#881337">フレアが浮いてしまう…</text>

          <!-- Center: OK Carbon Sumi-Nuri Blackened Rim -->
          <rect x="246" y="84" width="210" height="248" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(260,92,182,"光学墨塗り：迷光を吸収!",!0)}
          <rect x="286" y="136" width="130" height="106" rx="10" fill="url(#e50-glass)" stroke="#0f172a" stroke-width="7"/>
          <path d="M 318 240 L 288 184" fill="none" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#e50-arrAmber)"/>
          <circle cx="288" cy="184" r="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="351" y="190" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0c4a6e">屈折率整合</text>
          <text x="351" y="206" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0c4a6e">カーボン墨</text>
          <text x="351" y="274" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">全4枚の外周コバに墨塗り!</text>
          <text x="351" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">ガラスと同じ屈折率の黒インクが</text>
          <text x="351" y="310" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">フチの乱反射を100%飲み込む</text>

          <!-- Right: Front view of 120° 3-Point Low-Outgas Silicone Potting Beads! -->
          <rect x="468" y="84" width="224" height="248" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="580" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">120°対称「3点シリコン玉」固定</text>
          <circle cx="580" cy="190" r="64" fill="url(#e50-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="580" cy="190" r="50" fill="url(#e50-glass)" stroke="#0f172a" stroke-width="5"/>
          <!-- 3x 120°-spaced translucent silicone potting dots -->
          <circle cx="580" cy="134" r="9" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
          <circle cx="531" cy="218" r="9" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
          <circle cx="629" cy="218" r="9" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
          <text x="580" y="194" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0c4a6e">無応力固定</text>
          <text x="580" y="280" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">硬い接着剤だとレンズが歪む!</text>
          <text x="580" y="298" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">弾力ある低アウトガス光学シリコン3点で</text>
          <text x="580" y="314" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">曇りガスを出さず衝撃から保護</text>
        `,cards:[{label:"なにをする部品？",line1:"レンズ外周の側面に塗る黒い遮光墨と",line2:"鏡筒へ優しく固定する3点のシリコン玉"},{label:"スゴい工夫・秘密",line1:"屈折率整合カーボン墨でフチ反射消去＋",line2:"低シロキサン3点弾性固定で曇りと歪み0"},{label:"撮影でどう嬉しい？",line1:"周辺部のリング状フレアが一切出ず",line2:"長年使ってもレンズ内が白く曇らない！"}]});case"evf_lens_inter_spacers":return i({badge:"E51",title:"接眼レンズ間・黒染め真鍮スペーサー環 ＆ 5〜20μm調整シム",analogy:"レンズ同士の距離を髪の毛の1/15精度で決め迷光も斬る「ギザギザ黒リング＋極薄シム」",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Left: Longitudinal Cutaway of Lens G4 -> Knife-Edge Blackened-Brass Spacer + Etched Shim -> Lens G2/G3 -->
          <rect x="24" y="84" width="408" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="228" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">レンズ間の空気間隔を ±5μm で決める断面図</text>

          <!-- Left Lens (G4) & Right Lens (G2/G3) -->
          <path d="M 76 130 C 56 178 56 242 76 290 L 106 290 C 118 242 118 178 106 130 Z" fill="url(#e51-glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="90" y="214" text-anchor="middle" font-size="11" font-weight="900" fill="#0c4a6e">G4</text>

          <path d="M 338 130 C 318 178 318 242 338 290 L 374 290 C 362 242 362 178 374 130 Z" fill="url(#e51-glassEd)" stroke="#0d9488" stroke-width="1.8"/>
          <text x="350" y="214" text-anchor="middle" font-size="10.5" font-weight="900" fill="#134e4a">G2/G3</text>

          <!-- Top & Bottom CNC-Turned Blackened-Brass Inter-Lens Spacer with 3 SAWTOOTH KNIFE-EDGE GROOVES! -->
          <path d="M 114 130 L 304 130 L 304 156 L 278 156 L 264 174 L 248 156 L 222 156 L 208 174 L 192 156 L 166 156 L 152 174 L 136 156 L 114 156 Z" fill="url(#e51-mg)" stroke="#0f172a" stroke-width="1.8" filter="url(#e51-sh)"/>
          <path d="M 114 290 L 304 290 L 304 264 L 278 264 L 264 246 L 248 264 L 222 264 L 208 246 L 192 264 L 166 264 L 152 246 L 136 264 L 114 264 Z" fill="url(#e51-mg)" stroke="#0f172a" stroke-width="1.8" filter="url(#e51-sh)"/>

          <!-- Ultra-thin Photo-Etched Brass Calibration Shim (5/10/20μm) seated right against spacer! -->
          <rect x="306" y="130" width="12" height="32" rx="2" fill="url(#e51-brass)" stroke="#92400e" stroke-width="1.4"/>
          <rect x="306" y="258" width="12" height="32" rx="2" fill="url(#e51-brass)" stroke="#92400e" stroke-width="1.4"/>

          <!-- Stray light ray killed by sawtooth grooves while main image ray passes cleanly -->
          <line x1="114" y1="210" x2="328" y2="210" stroke="#0284c7" stroke-width="2.6" marker-end="url(#e51-arrBlue)"/>
          <line x1="118" y1="186" x2="208" y2="174" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#e51-arrAmber)"/>
          <text x="208" y="196" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">3条ナイフ溝で迷光遮断!</text>

          <!-- Precision gap bracket -->
          <line x1="112" y1="306" x2="320" y2="306" stroke="#a16207" stroke-width="2" marker-start="url(#e51-arrAmber)" marker-end="url(#e51-arrAmber)"/>
          <text x="216" y="322" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">空気間隔＆平行度 公差 ±5μm 以内！</text>

          <!-- Right: Front view of Tabbed Photo-Etched Calibration Shim (Thickness Code Tabs!) -->
          <rect x="448" y="84" width="244" height="248" rx="11" fill="#fefce8" stroke="#fde047" stroke-width="1.3"/>
          <text x="570" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#713f12">識別タブ付き極薄エッチングシム</text>

          <!-- Ring shim with 3 protruding outer thickness identification tabs -->
          <g transform="translate(570, 188)">
            <circle cx="0" cy="0" r="54" fill="none" stroke="url(#e51-brass)" stroke-width="16" filter="url(#e51-sh)"/>
            <rect x="52" y="-7" width="16" height="14" rx="2" fill="url(#e51-brass)" stroke="#92400e"/>
            <rect x="-42" y="-58" width="14" height="16" rx="2" fill="url(#e51-brass)" stroke="#92400e" transform="rotate(-35, -35, -50)"/>
            <rect x="-42" y="42" width="14" height="16" rx="2" fill="url(#e51-brass)" stroke="#92400e" transform="rotate(35, -35, 50)"/>
            <text x="0" y="-4" text-anchor="middle" font-size="10.5" font-weight="900" fill="#854d0e">5 / 10 / 20μm</text>
            <text x="0" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#713f12">真鍮・SUS箔</text>
          </g>
          <text x="570" y="268" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">外側の小さな「耳（タブ）」の数で</text>
          <text x="570" y="286" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">工場職人が厚さを瞬時に判別し</text>
          <text x="570" y="304" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">レンズ1本ごとの公差を完璧に微調整！</text>
        `,cards:[{label:"なにをする部品？",line1:"レンズ同士の隙間を正確に保ち、",line2:"間の迷光も消す黒染め環＆極薄シム"},{label:"スゴい工夫・秘密",line1:"旋盤加工3条ナイフ溝＋5〜20μm刻みの",line2:"識別タブ付きシムで平行度±5μm以内"},{label:"撮影でどう嬉しい？",line1:"設計図通りの光学性能を100%引き出し",line2:"片ボケやコントラスト低下のない視界！"}]});case"evf_oled_field_mask":return i({badge:"E52",title:"Micro-OLED直前・30°ナイフエッジ矩形視野枠マスク",analogy:"映画館スクリーンの黒枠のように映像のフチをビシッと引き締める「極薄の刃枠」",accent:"#1e293b",accentSoft:"#f1f5f9",body:`
          <!-- Left: Front view of 0.10mm Photo-Etched SUS304 Field-Stop Mask (13.8 x 10.4mm aperture) -->
          <rect x="24" y="84" width="298" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="173" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0f172a">厚みわずか 0.10mm の超黒色シアター枠</text>

          <rect x="52" y="128" width="242" height="156" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2" filter="url(#e52-sh)"/>
          <!-- 4 corner registration pinholes -->
          <circle cx="68" cy="144" r="5" fill="#ffffff"/>
          <circle cx="278" cy="144" r="5" fill="#ffffff"/>
          <circle cx="68" cy="268" r="5" fill="#ffffff"/>
          <circle cx="278" cy="268" r="5" fill="#ffffff"/>
          <!-- Razor-sharp 4:3 OLED aperture window (13.8 x 10.4 mm) -->
          <rect x="86" y="152" width="174" height="108" rx="2" fill="url(#e52-oled)" stroke="#94a3b8" stroke-width="1.4"/>
          <text x="173" y="202" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">有効画面 13.8×10.4mm</text>
          <text x="173" y="222" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">視野率 100% クッキリ枠</text>
          <text x="173" y="310" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">外周ダミー発光や金線漏れをシャットアウト!</text>

          <!-- Right: Microscope Edge Zoom — NG Thick Blunt Edge vs OK 30° Knife-Edge Bevel -->
          <rect x="338" y="84" width="354" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(352,92,214,"普通の直角フチ：断面が光る！",!1)}
          <rect x="364" y="138" width="96" height="44" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="490" y1="186" x2="462" y2="160" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#e52-arrAmber)"/>
          <line x1="462" y1="160" x2="492" y2="132" stroke="#e11d48" stroke-width="2.6" marker-end="url(#e52-arrRed)"/>
          <text x="514" y="150" font-size="11" font-weight="800" fill="#9f1239">壁の厚みに光が反射!</text>
          <text x="514" y="170" font-size="10.2" font-weight="600" fill="#475569">画面のフチが白っぽく光り</text>
          <text x="514" y="186" font-size="10.2" font-weight="600" fill="#475569">輪郭がボヤけて見える…</text>

          <rect x="338" y="214" width="354" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(352,222,236,"30°ナイフエッジ＋反射率&lt;1%黒酸化",!0)}
          <!-- True 30° tapered razor knife-edge cross-section -->
          <polygon points="364,268 440,268 476,308 364,308" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>
          <line x1="498" y1="312" x2="460" y2="290" stroke="#f59e0b" stroke-width="2.4"/>
          <circle cx="460" cy="290" r="6" fill="#10b981"/>
          <text x="496" y="274" font-size="10.8" font-weight="800" fill="#14532d">カミソリ刃状で反射ゼロ!</text>
          <text x="496" y="294" font-size="9.6" font-weight="600" fill="#166534">・厚み0.10mm SUS＋黒色酸化コート</text>
          <text x="496" y="312" font-size="9.6" font-weight="600" fill="#166534">・画面の端がピンッと鋭く引き締まる!</text>
        `,cards:[{label:"なにをする部品？",line1:"OLED画面のすぐ前に置き、有効エリアの",line2:"外側の不要な光を切り取る極薄マスク"},{label:"スゴい工夫・秘密",line1:"0.10mm SUS板を30°ナイフエッジ加工",line2:"反射率1%未満の黒酸化膜でフチ光り0"},{label:"撮影でどう嬉しい？",line1:"視野率100%の端までキリッと真っ黒な",line2:"額縁になり構図のギリギリまで見極め可！"}]});case"evf_diopter_antibacklash_nut":return i({badge:"E53",title:"バックラッシュ除去スプリットナット ＆ 光学フッ素グリス層",analogy:"ネジの「遊び（空回り）」をバネの力で押し開いてゼロにする「2分割挟み込みナット」",accent:"#ca8a04",accentSoft:"#fefce8",body:`
          <!-- Top: NG Single Ordinary Nut (Play / Backlash Gap!) -->
          <rect x="24" y="84" width="672" height="106" rx="11" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(40,94,218,"普通の1個ナット：ネジに隙間(ガタ)!",!1)}
          <!-- Threaded screw rod -->
          <rect x="44" y="150" width="290" height="22" rx="3" fill="url(#e53-steel)" stroke="#475569"/>
          <!-- Nut with visible red gap on left flank -->
          <rect x="148" y="132" width="84" height="20" rx="4" fill="#64748b" stroke="#0f172a"/>
          <rect x="148" y="136" width="12" height="16" fill="#dc2626"/>
          <text x="154" y="128" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">ガタ隙間!</text>
          <text x="358" y="132" font-size="11.5" font-weight="800" fill="#9f1239">逆回しした瞬間に「スカッ」と空回り！</text>
          <text x="358" y="154" font-size="10.5" font-weight="600" fill="#475569">普通のネジは動きやすくするため必ず隙間があるため、</text>
          <text x="358" y="172" font-size="10.5" font-weight="600" fill="#475569">ピントを微調整しようと戻すと一瞬レンズが動かない…</text>

          <!-- Bottom: OK 2-Piece Interlocking Split Nut (POM + Brass) + Spreading Spring + PFPE Optical Grease! -->
          <rect x="24" y="202" width="672" height="130" rx="11" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(40,212,274,"2分割スプリットナット＋バネ予圧＝遊び0!",!0)}

          <!-- Lead screw shaft coated in glossy PFPE fluorinated damping grease -->
          <rect x="44" y="274" width="330" height="24" rx="4" fill="url(#e53-steel)" stroke="#475569" stroke-width="1.4"/>
          <rect x="44" y="272" width="330" height="28" rx="5" fill="#38bdf8" fill-opacity="0.24" stroke="#0284c7" stroke-dasharray="4 3"/>

          <!-- Left Half-Nut (Brass) pushed LEFT against left thread flank -->
          <rect x="92" y="246" width="68" height="32" rx="5" fill="url(#e53-brass)" stroke="#713f12" stroke-width="1.8" filter="url(#e53-sh)"/>
          <text x="126" y="266" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">真鍮ナット</text>

          <!-- Helical coil spring pushing BOTH nut halves apart! -->
          <path d="M 164 262 L 174 250 L 184 274 L 194 250 L 204 274 L 214 250 L 224 274 L 234 262" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="192" y1="240" x2="162" y2="240" stroke="#059669" stroke-width="2.4" marker-end="url(#e53-arrGreen)"/>
          <line x1="206" y1="240" x2="236" y2="240" stroke="#059669" stroke-width="2.4" marker-end="url(#e53-arrGreen)"/>

          <!-- Right Half-Nut (Ivory POM) pushed RIGHT against right thread flank -->
          <rect x="238" y="246" width="68" height="32" rx="5" fill="#fefce8" stroke="#64748b" stroke-width="1.8" filter="url(#e53-sh)"/>
          <text x="272" y="266" text-anchor="middle" font-size="10" font-weight="900" fill="#334155">POMナット</text>
          <text x="208" y="318" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">PFPEフッ素グリス（−25℃〜+75℃・曇りガス0!）</text>

          <!-- Right-side benefits -->
          <text x="398" y="248" font-size="11.2" font-weight="800" fill="#14532d">① 左右のネジ山をバネで同時に挟み込む!</text>
          <text x="398" y="270" font-size="10.2" font-weight="600" fill="#334155">正転でも逆転でも空回りゼロ（0.05dpt級制御）</text>
          <text x="398" y="294" font-size="11.2" font-weight="800" fill="#0369a1">② 高級光学用 PFPEダンピンググリス</text>
          <text x="398" y="314" font-size="10.2" font-weight="600" fill="#334155">極寒で固まらず高温でレンズを曇らせるガスもゼロ</text>
        `,cards:[{label:"なにをする部品？",line1:"視度調整ネジの「遊び・空回り」を",line2:"物理的に消す2分割ナット＆光学グリス"},{label:"スゴい工夫・秘密",line1:"真鍮＋POMの2個ナットをバネで押し広げ",line2:"−25〜+75℃対応の低アウトガス潤滑"},{label:"撮影でどう嬉しい？",line1:"ダイヤルを戻した瞬間にピタッと反応し",line2:"極上のしっとり感で視力を追い込める！"}]});case"evf_diopter_gland_seals":return i({badge:"E54",title:"視度軸・二重リップFKM防水Oリンググランド＆PTFEリング",analogy:"2本の防水ゴム輪を白い滑りリングで支える「回転＆出し入れ両用の潜水艦軸シール」",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
          <!-- Large Precision Cross-Section of Stainless Gland Housing + Dual FKM O-Rings + Split-Scarf PTFE Washer -->
          <text x="360" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">「回る」＋「前後に動く」過酷な軸を完全に防水する 3重シール構造断面</text>

          <!-- Outside Rain & Skin Oil (Right) vs Dry EVF Interior (Left) -->
          <rect x="26" y="114" width="128" height="202" rx="10" fill="#f0fdf4" stroke="#86efac"/>
          <text x="90" y="144" text-anchor="middle" font-size="11.5" font-weight="900" fill="#14532d">EVF光学室内</text>
          <text x="90" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">乾燥気密・曇り0!</text>

          <rect x="446" y="114" width="102" height="202" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="497" y="140" text-anchor="middle" font-size="11" font-weight="900" fill="#1d4ed8">外気・雨</text>
          ${a(497,174,1)}
          <text x="497" y="294" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">皮脂・砂埃</text>

          <!-- CNC-Turned SUS303 Stainless Gland Housing Sleeve (Top & Bottom walls with twin grooves) -->
          <path d="M 164 126 L 434 126 L 434 180 L 388 180 L 388 158 L 352 158 L 352 180 L 246 180 L 246 158 L 210 158 L 210 180 L 164 180 Z" fill="url(#e54-steel)" stroke="#475569" stroke-width="1.8" filter="url(#e54-sh)"/>
          <path d="M 164 304 L 434 304 L 434 250 L 388 250 L 388 272 L 352 272 L 352 250 L 246 250 L 246 272 L 210 272 L 210 250 L 164 250 Z" fill="url(#e54-steel)" stroke="#475569" stroke-width="1.8" filter="url(#e54-sh)"/>

          <!-- Central Rotating & Sliding Diopter Shaft -->
          <rect x="116" y="196" width="388" height="38" rx="6" fill="url(#e54-mg)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="300" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc">視度ダイヤル軸（回転 🔄 ＋ 押引 ↔）</text>

          <!-- Inner FKM O-Ring (Moisture Seal) -->
          <circle cx="228" cy="182" r="14" fill="url(#e54-rubber)" stroke="#38bdf8" stroke-width="2.2"/>
          <circle cx="228" cy="248" r="14" fill="url(#e54-rubber)" stroke="#38bdf8" stroke-width="2.2"/>
          <!-- Center White Split-Scarf PTFE Backup Ring (Anti-Extrusion + Low Friction!) -->
          <rect x="282" y="176" width="34" height="20" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <rect x="282" y="234" width="34" height="20" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <!-- Outer FKM O-Ring (Dust & Rain Wiper) -->
          <circle cx="370" cy="182" r="14" fill="url(#e54-rubber)" stroke="#ea580c" stroke-width="2.2"/>
          <circle cx="370" cy="248" r="14" fill="url(#e54-rubber)" stroke="#ea580c" stroke-width="2.2"/>

          <!-- Labels on far right -->
          <rect x="562" y="114" width="134" height="202" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="572" y="138" font-size="10.5" font-weight="900" fill="#ea580c">① 外側FKMリング</text>
          <text x="572" y="156" font-size="9.5" font-weight="600" fill="#475569">雨・砂・皮脂を拭く</text>
          <text x="572" y="170" font-size="9.5" font-weight="600" fill="#475569">耐候ワイパー役</text>

          <text x="572" y="200" font-size="10.5" font-weight="900" fill="#0284c7">② 中央PTFEリング</text>
          <text x="572" y="218" font-size="9.5" font-weight="600" fill="#475569">Oリングのねじれと</text>
          <text x="572" y="232" font-size="9.5" font-weight="600" fill="#475569">噛み込みを防止！</text>

          <text x="572" y="262" font-size="10.5" font-weight="900" fill="#059669">③ 内側FKMリング</text>
          <text x="572" y="280" font-size="9.5" font-weight="600" fill="#475569">乾燥空気を逃がさず</text>
          <text x="572" y="294" font-size="9.5" font-weight="600" fill="#475569">内部結露を完全阻止</text>
        `,cards:[{label:"なにをする部品？",line1:"回転＆押引きする視度軸の隙間から",line2:"雨・皮脂・砂の侵入を防ぐ軸シール組"},{label:"スゴい工夫・秘密",line1:"耐油フッ素ゴム(FKM)の2重Oリングを",line2:"低摩擦PTFEバックアップ輪でねじれ防止"},{label:"撮影でどう嬉しい？",line1:"油分や雨がついてもゴムが劣化せず",line2:"何年使っても防曇気密＆滑らか操作維持"}]});case"evf_mipi_ferrite_shield_fpc":return i({badge:"E55",title:"240Hz MIPI-DSI シールドFPC・フェライトフィルタ＆導電銅箔",analogy:"超高速ケーブルの雑音を吸収してアースへ流す「銀シールド鎧＋ノイズ掃除機」",accent:"#4f46e5",accentSoft:"#eef2ff",body:`
          <!-- Left: Anatomy of 100Ω Impedance-Matched Shielded MIPI-DSI FPC + Ferrite Beads + Common-Mode Chokes + C1020 Cu Foil -->
          <rect x="24" y="84" width="348" height="248" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="198" y="106" text-anchor="middle" font-size="11.8" font-weight="800" fill="#312e81">3重のノイズ対策を施した 240Hz 高速FPC</text>

          <!-- Amber Kapton core peeking slightly around silver-ink EMI mesh jacket -->
          <rect x="86" y="122" width="224" height="194" rx="10" fill="url(#e55-kapton)" stroke="#92400e" stroke-width="1.6"/>
          <rect x="96" y="128" width="204" height="162" rx="7" fill="url(#e55-mesh)" stroke="#4f46e5" stroke-width="2" filter="url(#e55-sh)"/>

          <!-- 4x 0402 Ferrite Bead EMI Chokes across upper row -->
          ${Array.from({length:4}).map((t,e)=>`
              <rect x="${112+e*46}" y="142" width="34" height="18" rx="3" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.5"/>
              <rect x="${112+e*46}" y="142" width="6" height="18" fill="#e2e8f0"/>
              <rect x="${140+e*46}" y="142" width="6" height="18" fill="#e2e8f0"/>`).join("")}
          <rect x="102" y="164" width="192" height="17" rx="8.5" fill="#ffffff" fill-opacity="0.93"/>
          <text x="198" y="176" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">① 0402 フェライトビーズ×4（高周波吸収）</text>

          <!-- 2x Dual-Lane Differential Common-Mode Choke Coils -->
          <rect x="120" y="188" width="64" height="32" rx="5" fill="#0f172a" stroke="#ea580c" stroke-width="1.8"/>
          <text x="152" y="208" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fdba74">CMCチョーク</text>
          <rect x="212" y="188" width="64" height="32" rx="5" fill="#0f172a" stroke="#ea580c" stroke-width="1.8"/>
          <text x="244" y="208" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fdba74">CMCチョーク</text>

          <!-- C1020 Conductive Electrolytic Copper Grounding Foil Strap wrapping across to chassis screw ears! -->
          <rect x="44" y="236" width="308" height="34" rx="8" fill="url(#e55-copper)" stroke="#9a3412" stroke-width="2" filter="url(#e55-sh)"/>
          <circle cx="64" cy="253" r="7" fill="#ffffff" stroke="#9a3412" stroke-width="1.8"/>
          <circle cx="332" cy="253" r="7" fill="#ffffff" stroke="#9a3412" stroke-width="1.8"/>
          <text x="198" y="257" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">③ C1020 導電銅箔ストラップ（両端ネジ接地!）</text>

          <!-- Distal Gold ZIF fingers -->
          <rect x="116" y="290" width="164" height="20" rx="3" fill="url(#e55-brass)" stroke="#92400e"/>
          <text x="198" y="304" text-anchor="middle" font-size="9.2" font-weight="900" fill="#713f12">100Ω差動 MIPI-DSI 金端子</text>

          <!-- Right: NG High-ISO Banding Noise vs OK Clean Shadow Photo! -->
          <rect x="388" y="84" width="304" height="118" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
          ${f(402,92,224,"シールドなし：超高ISOに横縞！",!1)}
          <!-- Dark photo with ugly horizontal EMI banding lines -->
          <rect x="404" y="126" width="96" height="62" rx="5" fill="#1e293b" stroke="#dc2626" stroke-width="1.6"/>
          ${Array.from({length:6}).map((t,e)=>`<line x1="406" y1="${136+e*9}" x2="498" y2="${136+e*9}" stroke="#f43f5e" stroke-width="1.6" opacity="0.65"/>`).join("")}
          <text x="514" y="146" font-size="11" font-weight="800" fill="#9f1239">写真に謎の横縞ノイズ!</text>
          <text x="514" y="166" font-size="10" font-weight="600" fill="#475569">240Hz映像線の高周波電波が</text>
          <text x="514" y="182" font-size="10" font-weight="600" fill="#475569">イメージセンサーへ飛び込む</text>

          <rect x="388" y="214" width="304" height="118" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
          ${f(402,222,238,"銀シールド＋チョーク＋銅箔＝無雑音",!0)}
          <!-- Pure clean dark starry photo -->
          <rect x="404" y="256" width="96" height="62" rx="5" fill="#0f172a" stroke="#16a34a" stroke-width="1.8"/>
          <circle cx="426" cy="274" r="2" fill="#fde047"/>
          <circle cx="468" cy="282" r="2.2" fill="#ffffff"/>
          <circle cx="448" cy="300" r="1.8" fill="#bae6fd"/>
          <text x="514" y="274" font-size="11" font-weight="800" fill="#14532d">暗部も澄み切った極上画質!</text>
          <text x="514" y="294" font-size="10" font-weight="600" fill="#166534">・被覆率98%超の銀シールド膜</text>
          <text x="514" y="312" font-size="10" font-weight="600" fill="#166534">・銅箔で雑音を即Mg骨格へ排出</text>
        `,cards:[{label:"なにをする部品？",line1:"240Hzの高速映像を伝える配線を",line2:"銀膜・ノイズフィルタ・銅箔で包む部"},{label:"スゴい工夫・秘密",line1:"被覆率98%超シールド＋コモンモード",line2:"チョーク＋両端銅箔接地でRF漏れゼロ"},{label:"撮影でどう嬉しい？",line1:"ISO 51200などの超高感度夜景撮影でも",line2:"写真に横縞ノイズが一切混入しない！"}]});default:return null}}function z(l){return b(l)??u(l)??p(l)}export{z as renderEvfHdSchematicSvg};
