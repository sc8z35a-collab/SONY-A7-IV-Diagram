const N="'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic UI', system-ui, -apple-system, sans-serif",T="ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";function g(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function A(n){let e=0;for(const t of n)e+=t.charCodeAt(0)<=127?.62:1.06;return Math.max(1,e)}function z(n,e,t,i=6.8){return Math.max(i,Math.min(t,+(e/(A(n)*1.04)).toFixed(2)))}function D(n,e){if(A(n)<=e)return[n];const t=Array.from(n),i=A(n),f=Math.min(e,i*.54);let a=1,x=0;for(let c=0;c<t.length;c++)if(x+=t[c].charCodeAt(0)<=127?.62:1.06,x>=f){a=c+1;break}const d=new Set(["、","・","）","」","／","/"," ","＋","："]);for(let c=0;c<=3;c++)for(const $ of[0,-1,1]){const w=a+$*c;if(w>4&&w<t.length-3&&d.has(t[w-1])){a=w,c=99;break}}const s=t.slice(0,a).join("").trim(),y=t.slice(a).join("").trim();return y?[s,y]:[s]}const G=[{id:"pkg35d",code:"3.5D",short:"光/実装"},{id:"beol",code:"BEOL",short:"配線層"},{id:"feol",code:"FEOL",short:"GAA/14A"},{id:"isp_mem",code:"SoC",short:"AI/ISP"},{id:"bspdn_cool",code:"BACK",short:"裏面/冷"}];function r(n,e,t,i,f,a,x="",d="#0f172a",s="start"){const y=s==="end"?t+12:s==="middle"?t:t-12,c=s==="end"?t-2:s==="middle"?t:t+2,$=z(a,262,10.4,8),w=x?z(x,262,9,6.8):9;return`
    <g>
      <polyline points="${n},${e} ${y},${i}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${n},${e} ${y},${i}" fill="none" stroke="${d}" stroke-width="1.45" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${n}" cy="${e}" r="3.2" fill="${d}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${y}" cy="${i}" r="8.8" fill="${d}" stroke="#ffffff" stroke-width="1.5"/>
      <text x="${y}" y="${i+3.4}" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">${f}</text>
      <text x="${c}" y="${i+(x?-1.2:3.6)}" text-anchor="${s}" font-size="${$}" font-weight="800" fill="#0f172a">${g(a)}</text>
      ${x?`<text x="${c}" y="${i+11.4}" text-anchor="${s}" font-size="${w}" font-weight="600" fill="#475569">${g(x)}</text>`:""}
    </g>`}function R(n,e,t,i,f="#334155"){return`
    <g transform="translate(${n}, ${e})">
      <rect x="-6" y="-12" width="${t+12}" height="24" rx="5" fill="#ffffff" fill-opacity="0.92" stroke="#cbd5e1" stroke-width="0.85"/>
      <line x1="0" y1="4" x2="${t}" y2="4" stroke="${f}" stroke-width="2"/>
      <line x1="0" y1="0" x2="0" y2="8" stroke="${f}" stroke-width="1.6"/>
      <line x1="${t}" y1="0" x2="${t}" y2="8" stroke="${f}" stroke-width="1.6"/>
      <text x="${t/2}" y="-2" text-anchor="middle" font-size="8.2" font-weight="800" fill="${f}" style="font-family:${T};">${g(i)}</text>
    </g>`}function l(n,e,t,i,f,a,x,d){const s=z(a,t-16,13,8.2),y=z(x,t-14,8.6,6.8);return`
    <g transform="translate(${n}, ${e})">
      <rect x="0" y="0" width="${t}" height="${i}" rx="8" fill="#ffffff" stroke="${d}" stroke-width="1.25"/>
      <rect x="0" y="0" width="${t}" height="18" rx="8" fill="${d}" fill-opacity="0.12"/>
      <rect x="0" y="10" width="${t}" height="8" fill="${d}" fill-opacity="0.12"/>
      <text x="${t/2}" y="12.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="${d}">${g(f)}</text>
      <text x="${t/2}" y="${i*.62}" text-anchor="middle" font-size="${s}" font-weight="900" fill="#0f172a" style="font-family:${T};">${g(a)}</text>
      <text x="${t/2}" y="${i-7}" text-anchor="middle" font-size="${y}" font-weight="600" fill="#475569">${g(x)}</text>
    </g>`}function h(n,e,t,i,f){const a=f?"#dcfce7":"#fee2e2",x=f?"#16a34a":"#dc2626",d=f?"#14532d":"#991b1b",s=f?"○":"×",y=z(`${s} ${i}`,t-14,9.8,7.2);return`
    <g transform="translate(${n}, ${e})">
      <rect x="0" y="0" width="${t}" height="21" rx="6" fill="${a}" stroke="${x}" stroke-width="1.15"/>
      <text x="${t/2}" y="14.2" text-anchor="middle" font-size="${y}" font-weight="800" fill="${d}">${s} ${g(i)}</text>
    </g>`}function S(n,e,t,i,f,a="#475569"){const x=(n+t)/2,d=(e+i)/2,s=Math.abs(i-e)<Math.abs(t-n),y=Math.max(36,Math.ceil(A(f)*7.5+10));return`
    <g>
      <line x1="${n}" y1="${e}" x2="${t}" y2="${i}" stroke="${a}" stroke-width="1.2"/>
      ${s?`<line x1="${n}" y1="${e-4}" x2="${n}" y2="${e+4}" stroke="${a}" stroke-width="1.2"/>
             <line x1="${t}" y1="${i-4}" x2="${t}" y2="${i+4}" stroke="${a}" stroke-width="1.2"/>`:`<line x1="${n-4}" y1="${e}" x2="${n+4}" y2="${e}" stroke="${a}" stroke-width="1.2"/>
             <line x1="${t-4}" y1="${i}" x2="${t+4}" y2="${i}" stroke="${a}" stroke-width="1.2"/>`}
      <rect x="${x-y/2}" y="${d-7.5}" width="${y}" height="15" rx="4" fill="#ffffff" stroke="${a}" stroke-opacity="0.35" stroke-width="0.8"/>
      <text x="${x}" y="${d+3.2}" text-anchor="middle" font-size="8.4" font-weight="800" fill="${a}" style="font-family:${T};">${g(f)}</text>
    </g>`}function p(n,e,t,i,f){const a=Math.max(96,Math.ceil(A(i)*8.6+16)),x=z(i,a-12,9.2,7.4);return`
    <circle cx="${n}" cy="${e}" r="${t}" fill="none" stroke="${f}" stroke-width="2.5"/>
    <circle cx="${n}" cy="${e}" r="${t+2.4}" fill="none" stroke="#ffffff" stroke-width="1.4"/>
    <rect x="${n-a/2}" y="${e-t-17}" width="${a}" height="16" rx="8" fill="${f}"/>
    <text x="${n}" y="${e-t-5.8}" text-anchor="middle" font-size="${x}" font-weight="800" fill="#ffffff">${g(i)}</text>
  `}function o(n){const e=n.badge.toLowerCase().replace(/[^a-z0-9]/g,""),[t,i,f]=n.cards,a=`たとえると：${n.analogy}`,x=z(n.title,412,13.4,7.8),d=z(a,412,9.4,6.6),s=z(n.metric,170,9.8,7.6),y=z(n.nodeTag,172,8.2,6.8),c=G.map((w,b)=>{const C=76+b*54,u=w.id===n.zone;return`
      <rect x="14" y="${C}" width="32" height="47" rx="6" fill="${u?n.accent:"#f1f5f9"}" stroke="${u?n.accent:"#cbd5e1"}" stroke-width="${u?"1.3":"0.9"}"/>
      <text x="30" y="${C+18}" text-anchor="middle" font-size="7.6" font-weight="900" fill="${u?"#ffffff":"#475569"}" style="font-family:${T};">${w.code}</text>
      <text x="30" y="${C+33}" text-anchor="middle" font-size="6.8" font-weight="700" fill="${u?"#f8fafc":"#64748b"}">${w.short}</text>
      ${u?`<polygon points="46,${C+19} 52,${C+23.5} 46,${C+28}" fill="${n.accent}"/>`:""}
    `}).join(""),$=(w,b,C,u)=>{const L=w.accent||u,M=D(w.line1,21.5),_=D(w.line2,22),B=Math.max(...M.map(A)),E=Math.max(..._.map(A)),I=Math.max(7.2,Math.min(9.4,+(200/(B*1.03)).toFixed(2))),P=Math.max(7,Math.min(9,+(200/(E*1.03)).toFixed(2))),O=M.length===2?`<text x="11" y="42" font-size="${I}" font-weight="700" fill="#0f172a">${g(M[0])}<tspan x="11" dy="13">${g(M[1])}</tspan></text>`:`<text x="11" y="48" font-size="${I}" font-weight="700" fill="#0f172a">${g(M[0])}</text>`,F=_.length===2?`<text x="11" y="75" font-size="${P}" font-weight="600" fill="#334155">${g(_[0])}<tspan x="11" dy="12.5">${g(_[1])}</tspan></text>`:`<text x="11" y="81" font-size="${P}" font-weight="600" fill="#334155">${g(_[0])}</text>`;return`
      <g transform="translate(${b}, 366)">
        <rect x="0" y="0" width="224" height="122" rx="10" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.15"/>
        <rect x="0" y="0" width="224" height="25" rx="10" fill="${L}" fill-opacity="0.10"/>
        <rect x="0" y="16" width="224" height="9" fill="${L}" fill-opacity="0.10"/>
        <line x1="0" y1="25" x2="224" y2="25" stroke="${L}" stroke-opacity="0.24" stroke-width="1"/>
        <text x="11" y="16.5" font-size="9.8" font-weight="800" fill="${L}">${C}  ${g(w.label)}</text>
        ${O}
        ${F}
        <line x1="11" y1="103" x2="213" y2="103" stroke="#e2e8f0" stroke-width="0.8"/>
        <text x="11" y="115" font-size="7.4" font-weight="700" fill="#64748b" style="font-family:${T};">${g(n.badge)} · ${g(n.nodeTag)}</text>
      </g>`};return`<svg class="evf-hd-svg bionz-hd-svg" data-bionz-v2-hd="1" data-bionz-tier="v2" data-bionz-zone="${n.zone}" data-bionz-badge="${g(n.badge)}" viewBox="0 0 720 500" xmlns="http://www.w3.org/2000/svg" style="font-family:${N};">
  <defs>
    <pattern id="${e}_grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#dbe4f0" stroke-width="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <pattern id="${e}_hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" stroke-width="1.1" opacity="0.35"/>
    </pattern>
    <linearGradient id="${e}_si" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="55%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="${e}_cyan" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="55%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <linearGradient id="${e}_sige" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fb7185"/>
      <stop offset="55%" stop-color="#e11d48"/>
      <stop offset="100%" stop-color="#9f1239"/>
    </linearGradient>
    <linearGradient id="${e}_cu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="50%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${e}_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="52%" stop-color="#eab308"/>
      <stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
    <linearGradient id="${e}_hfo2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c4b5fd"/>
      <stop offset="50%" stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#4c1d95"/>
    </linearGradient>
    <linearGradient id="${e}_ru" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="50%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <linearGradient id="${e}_glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
      <stop offset="50%" stop-color="#bae6fd" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="${e}_emerald" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="55%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#065f46"/>
    </linearGradient>
    <linearGradient id="${e}_laser" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f43f5e"/>
      <stop offset="50%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
    <linearGradient id="${e}_heat" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="55%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#facc15"/>
    </linearGradient>
    <linearGradient id="${e}_blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="50%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <marker id="${e}_arr_blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="${e}_arr_red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
    <marker id="${e}_arr_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="${e}_arr_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="${e}_arr_pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#db2777"/>
    </marker>
    <marker id="${e}_arr_dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155"/>
    </marker>
    ${n.defsExtra?n.defsExtra(e):""}
  </defs>

  <!-- Outer Monograph Canvas -->
  <rect x="1.5" y="1.5" width="717" height="497" rx="14" fill="#f8fafc" stroke="#d5dfe9" stroke-width="1.2"/>

  <!-- Zone 1: Editorial Monograph Header -->
  <rect x="12" y="10" width="696" height="52" rx="11" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.15"/>
  <rect x="19" y="16.5" width="62" height="39" rx="8" fill="${n.accent}"/>
  <text x="50" y="34" text-anchor="middle" font-size="${n.badge.length>5?"11.2":"13.2"}" font-weight="900" fill="#ffffff" style="font-family:${T};">${g(n.badge)}</text>
  <text x="50" y="47.5" text-anchor="middle" font-size="7.2" font-weight="800" fill="#ffffff" opacity="0.9">BIONZ V2</text>

  <text x="90" y="31.5" font-size="${x}" font-weight="800" fill="#0f172a">${g(n.title)}</text>
  <text x="90" y="50.5" font-size="${d}" font-weight="700" fill="${n.accent}">たとえると：${g(n.analogy)}</text>

  <rect x="520" y="15.5" width="180" height="22" rx="11" fill="${n.accentSoft}" stroke="${n.accent}" stroke-width="1.05"/>
  <text x="610" y="30" text-anchor="middle" font-size="${s}" font-weight="800" fill="${n.accent}">${g(n.metric)}</text>
  <text x="610" y="52.5" text-anchor="middle" font-size="${y}" font-weight="700" fill="#64748b" style="font-family:${T};">${g(n.nodeTag)}</text>

  <!-- Zone 2A: Left 5-Tier Nanoscale Silicon Stack Locator Rail -->
  <rect x="11" y="70" width="38" height="286" rx="8" fill="#ffffff" stroke="#dbe3ee" stroke-width="1"/>
  ${c}

  <!-- Zone 2B: Ultra-HD TEM/SEM Nanoscale Technical Artboard (654x286) -->
  <rect x="54" y="70" width="654" height="286" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.15"/>
  <rect x="55" y="71" width="652" height="284" rx="10" fill="url(#${e}_grid)"/>
  <path d="M 62 84 L 62 77 L 69 77 M 700 84 L 700 77 L 693 77 M 62 342 L 62 349 L 69 349 M 700 342 L 700 349 L 693 349" fill="none" stroke="#94a3b8" stroke-width="1" opacity="0.65"/>

  ${n.art(e)}

  <!-- Precision TEM/SEM Scale Bar Strip -->
  <rect x="536" y="336" width="164" height="15" rx="4" fill="#f8fafc" fill-opacity="0.94" stroke="#cbd5e1" stroke-width="0.85"/>
  <text x="618" y="346.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#334155" style="font-family:${T};">${g(n.scaleLabel)}</text>

  <!-- Zone 3: 3-Column Beginner-to-Engineer Deep Monograph Cards -->
  ${$(t,12,"01",n.accent)}
  ${$(i,248,"02","#059669")}
  ${$(f,484,"03","#0284c7")}
</svg>`}function V(n){switch(n){case"xv2_soic_hybrid_bond_3d":return o({badge:"X2-01",zone:"pkg35d",nodeTag:"TSMC SoIC · 2026量産",title:"TSMC SoIC 3Dチップ積層「サブ10μmピッチ Cu-Cu直接ハイブリッド接合」",analogy:"はんだ粒を全廃し鏡面の銅原子どうしを直結、2枚のチップを1つの脳に合体",metric:"密度 10〜100倍 / 電力 1/10",scaleLabel:"PITCH: < 10 μm (9→4.5 μm)",accent:"#d97706",accentSoft:"#fff7ed",art:e=>`
          <!-- Left: Conventional Micro-Bump (BAD) -->
          ${h(72,82,186,"従来2.5D：はんだ粒（25–40μm）",!1)}
          <rect x="82" y="114" width="166" height="32" rx="4" fill="url(#${e}_si)"/>
          <text x="165" y="134" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e2e8f0">上ダイ（SRAM / AI）</text>
          ${[104,144,184,224].map(t=>`<ellipse cx="${t}" cy="166" rx="13" ry="16" fill="url(#${e}_ru)" stroke="#64748b"/><text x="${t}" y="170" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0f172a">Sn</text>`).join("")}
          <rect x="82" y="186" width="166" height="32" rx="4" fill="url(#${e}_cyan)"/>
          <text x="165" y="206" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">下ダイ（BIONZ コア）</text>
          ${S(104,232,144,232,"40 μm","#dc2626")}
          <text x="165" y="258" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">はんだが太く本数不足＆抵抗発熱大</text>
          ${l(86,272,158,56,"従来接合エネルギー","0.5–1.0 pJ/bit","ピン密度 ~600本/mm²","#dc2626")}

          <!-- Center transition arrow -->
          <path d="M 270 166 L 304 166" stroke="#d97706" stroke-width="3" marker-end="url(#${e}_arr_gold)"/>
          <text x="287" y="156" text-anchor="middle" font-size="8.5" font-weight="900" fill="#b45309">はんだ0</text>

          <!-- Right: TSMC SoIC Direct Cu-Cu Hybrid Bond (GOOD) -->
          ${h(316,82,236,"TSMC SoIC：直接Cu-Cu原子融合（<10μm）",!0)}
          <rect x="322" y="114" width="224" height="36" rx="4" fill="url(#${e}_blue)"/>
          <text x="434" y="136" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">上ダイ：大容量 3D SRAM / AI NPU</text>
          <!-- SiCN Dielectric Fusion Seam -->
          <rect x="322" y="150" width="224" height="28" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="0.9"/>
          <!-- Dense Cu-Cu Direct Pads -->
          ${Array.from({length:10},(t,i)=>{const f=333+i*21;return`<rect x="${f}" y="150" width="11" height="28" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="0.6"/>
                    <line x1="${f}" y1="164" x2="${f+11}" y2="164" stroke="#fde047" stroke-width="1.2"/>`}).join("")}
          <rect x="322" y="178" width="224" height="36" rx="4" fill="url(#${e}_emerald)"/>
          <text x="434" y="200" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">下ダイ：BIONZ XR2 2nm ロジック</text>

          ${r(360,164,336,240,1,"SiO₂/SiCN 常温融合","オーバーレイ <100nm","#0284c7","start")}
          ${r(465,164,466,276,2,"Cu-Cu 結晶熱融合","アニール膨張で密着","#d97706","start")}

          <!-- Far Right TEM Loupe -->
          <clipPath id="${e}_lp"><circle cx="626" cy="176" r="56"/></clipPath>
          <circle cx="626" cy="176" r="56" fill="#0f172a"/>
          <g clip-path="url(#${e}_lp)">
            <rect x="568" y="120" width="116" height="56" fill="#1e3a8a"/>
            <rect x="568" y="176" width="116" height="56" fill="#065f46"/>
            <rect x="606" y="120" width="40" height="112" fill="url(#${e}_cu)"/>
            <path d="M 606 176 Q 618 170 626 176 T 646 176" fill="none" stroke="#fef08a" stroke-width="2"/>
            <text x="626" y="152" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Cu 結晶粒成長</text>
            <text x="626" y="205" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fef08a">界面シーム消失</text>
          </g>
          ${p(626,176,56,"TEM断面拡大","#d97706")}
          ${l(564,250,128,72,"SoIC-X 接合効率","< 0.05 pJ/bit","14,000+ 本/mm² (F2F)","#059669")}
          ${R(74,342,64,"6 μm Pitch")}
        `,cards:[{label:"構造・メカニズム",line1:"ISOクラス1–2でSiCN絶縁膜を常温接着",line2:"熱アニール膨張でCuパッド同士を原子融合"},{label:"撮影・画質への恩恵",line1:"巨大3D SRAMをBIONZ直上へ遅延ゼロ直結",line2:"66MP 30fps RAW＆AI認識の省電力・高速化"},{label:"実機・2026学会諸元",line1:"バンプ高0μm / ピッチ 9→6→4.5 μm世代進化",line2:"TSMC N2/A14 SoIC量産・I/O電力 1/10以下"}]});case"xv2_cowos_l_active_lsi":return o({badge:"X2-02",zone:"pkg35d",nodeTag:"CoWoS-L · ISSCC 2026",title:"CoWoS-L 能動シリコンブリッジ（Active LSI）内蔵リピータ＆UCIe-S",analogy:"チップレット間の極小シリコン橋に信号増幅リピータを内蔵した超高速バイパス",metric:"L/S 0.8–2μm / 数TB/s",scaleLabel:"UCIe-S RDL: 2/2 μm",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- RDL Molded Organic Interposer Base -->
          <rect x="76" y="210" width="440" height="72" rx="8" fill="url(#${e}_si)" stroke="#475569" stroke-width="1.2"/>
          <text x="296" y="271" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">CoWoS-L モールド再配線インターポーザ（大型化＆低反り）</text>

          <!-- Embedded Active Silicon Bridge (LSI) with internal CMOS Repeaters! -->
          <rect x="196" y="196" width="200" height="58" rx="6" fill="url(#${e}_cyan)" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="296" y="216" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">埋め込み能動シリコンブリッジ (Active LSI)</text>
          <!-- Repeater Buffer Triangles inside Bridge -->
          ${[230,296,362].map(t=>`
            <polygon points="${t-12},228 ${t+12},238 ${t-12},248" fill="#fef08a" stroke="#a16207" stroke-width="1"/>
          `).join("")}
          <line x1="204" y1="238" x2="388" y2="238" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#${e}_arr_gold)"/>

          <!-- Left Chiplet: ISP + Video Core -->
          <rect x="86" y="106" width="184" height="62" rx="7" fill="url(#${e}_emerald)" stroke="#10b981" stroke-width="1.4"/>
          <text x="178" y="132" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">ISP / 動画エンコーダ ダイ</text>
          <text x="178" y="150" text-anchor="middle" font-size="8.8" fill="#d1fae5">16bit RAW / 7K超解像パイプライン</text>

          <!-- Right Chiplet: AI NPU + C2PA Core -->
          <rect x="322" y="106" width="184" height="62" rx="7" fill="url(#${e}_hfo2)" stroke="#a78bfa" stroke-width="1.4"/>
          <text x="414" y="132" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">AI NPU / 骨格認識ダイ</text>
          <text x="414" y="150" text-anchor="middle" font-size="8.8" fill="#ede9fe">リアルタイム被写体認識＆AI-AWB</text>

          <!-- Micro-bumps connecting dies to Active LSI -->
          ${[208,224,240,256,336,352,368,384].map(t=>`<rect x="${t}" y="168" width="7" height="28" rx="2" fill="url(#${e}_cu)"/>`).join("")}

          <!-- Signal Path Waveform Comparison on Right -->
          <rect x="536" y="92" width="156" height="148" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
          <text x="614" y="110" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">橋長10mmでの波形比較</text>
          <text x="548" y="128" font-size="8.2" font-weight="700" fill="#dc2626">× 受動橋：RC減衰</text>
          <path d="M 548 152 Q 582 132 614 148 T 680 150" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="548" y="176" font-size="8.2" font-weight="700" fill="#059669">○ 能動LSI：リピータ整形</text>
          <path d="M 548 216 L 566 216 L 568 188 L 598 188 L 600 216 L 630 216 L 632 188 L 664 188 L 666 216 L 680 216" fill="none" stroke="#059669" stroke-width="2.1"/>
          <text x="614" y="232" text-anchor="middle" font-size="8.0" font-weight="700" fill="#0369a1">遅延 −45%・高周波ジッタ極小</text>

          ${r(296,238,178,314,1,"内蔵CMOSリピータ増幅器","ISSCC 2026 能動橋技術","#d97706","start")}
          ${r(242,182,396,314,2,"UCIe-S 超高密度配線","1mm幅あたり数Tbps級","#0284c7","start")}
          ${l(536,250,156,74,"能動LSI 帯域密度","> 4 Tbps/mm","大型レチクル超え統合","#0284c7")}
        `,cards:[{label:"構造・メカニズム",line1:"チップレット境界下のみへ極小シリコン橋を埋設",line2:"橋内部に能動リピータ＆デカップリング容量を内蔵"},{label:"撮影・画質への恩恵",line1:"ISPとAI NPUを最適プロセスで分離製造し高速直結",line2:"巨大ワンチップ並みの低遅延でリアルタイムAI現像"},{label:"実機・2026学会諸元",line1:"TSMC CoWoS-L ＋ ISSCC 2026 Active Bridge",line2:"UCIe-S 2/2μm配線・最大3.3×レチクル面積対応"}]});case"xv2_lpddr6_1c_phy":return o({badge:"X2-03",zone:"pkg35d",nodeTag:"ISSCC 2026 · 1c LPDDR6",title:"ISSCC 2026最先端「1c nm LPDDR6（14.4 Gb/s）デュアルサブチャネルPHY」",analogy:"超高速2車線を連写時はフル開放、待機時は片車線の時計を止めて消費電力半減",metric:"14.4 Gb/s / 待機電力 -50%",scaleLabel:"JEDEC LPDDR6 · 14.4 Gbps/pin",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Dual Sub-Channel Architecture -->
          <rect x="74" y="92" width="184" height="92" rx="8" fill="url(#${e}_blue)" stroke="#1d4ed8" stroke-width="1.4"/>
          <text x="166" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">Sub-Channel A（12-bit）</text>
          <text x="166" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dbeafe">常時アクティブ · 14.4 Gb/s/pin</text>
          <rect x="92" y="144" width="148" height="28" rx="5" fill="#0f172a" fill-opacity="0.45"/>
          <path d="M 100 165 L 112 150 L 124 165 L 136 150 L 148 165 L 160 150 L 172 165 L 184 150 L 196 165 L 208 150 L 220 165 L 232 150" fill="none" stroke="#38bdf8" stroke-width="2"/>

          <rect x="278" y="92" width="184" height="92" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="370" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#334155">Sub-Channel B（12-bit）</text>
          <text x="370" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">軽負荷時はWCKクロック自動停止!</text>
          <rect x="296" y="144" width="148" height="28" rx="5" fill="#e2e8f0"/>
          <line x1="306" y1="158" x2="434" y2="158" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="370" y="162" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">DYNAMIC EFFICIENCY MODE</text>

          <!-- Shared 2nm PHY Base + LDO WCK Tree -->
          <rect x="74" y="204" width="388" height="58" rx="8" fill="url(#${e}_si)" stroke="#2563eb" stroke-width="1.4"/>
          <text x="268" y="226" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">2nm GAA LPDDR6 PHY（LDO駆動WCKツリー ＋ 動的NT-ODT）</text>
          <text x="268" y="246" text-anchor="middle" font-size="9.0" fill="#93c5fd">内蔵ECCメタデータレーン ＆ 0.9V/0.4V 超低電圧スイングI/O</text>

          <!-- Vertical arrows -->
          <line x1="166" y1="184" x2="166" y2="204" stroke="#2563eb" stroke-width="2.5" marker-end="url(#${e}_arr_blue)"/>
          <line x1="370" y1="184" x2="370" y2="204" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>

          <!-- Right Bandwidth Comparison Bar Chart -->
          <rect x="484" y="92" width="208" height="170" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
          <text x="588" y="112" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0f172a">ピン速度 ＆ 電力効率比較</text>
          <text x="498" y="136" font-size="8.5" font-weight="700" fill="#64748b">LPDDR5X (9.6 Gb/s)</text>
          <rect x="498" y="142" width="118" height="16" rx="4" fill="#94a3b8"/>
          <text x="622" y="154" font-size="8.5" font-weight="800" fill="#475569">1.0×</text>

          <text x="498" y="182" font-size="8.5" font-weight="800" fill="#1d4ed8">LPDDR6 1c (14.4 Gb/s)</text>
          <rect x="498" y="188" width="176" height="18" rx="4" fill="url(#${e}_blue)"/>
          <text x="586" y="201" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">+50% 帯域 / 低電圧駆動</text>

          <rect x="498" y="218" width="180" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
          <text x="588" y="232" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">ダイナミック半幅モード動作時</text>
          <text x="588" y="245" text-anchor="middle" font-size="9.5" font-weight="900" fill="#14532d">メモリI/O電力 最大 −50% 削減</text>

          ${r(166,226,98,304,1,"LDO駆動WCKクロック","ジッタ低減＆高速復帰","#2563eb","start")}
          ${r(370,226,336,304,2,"オンダイECC＆メタデータ","高密度1cセルの宇宙線保護","#059669","start")}
          ${l(538,272,154,58,"ISSCC 2026 論文","Paper 15.7 / 37.3","1c nm世代 14.4 Gb/s実証","#2563eb")}
        `,cards:[{label:"構造・メカニズム",line1:"24bit（12+12）独立デュアルサブチャネル構成",line2:"LDO駆動WCKツリーと動的終端（NT-ODT）を統合"},{label:"撮影・画質への恩恵",line1:"30fps RAWプリ撮影＆8K動画の巨大帯域を確保",line2:"待機・再生時は片車線休止で電池持ちを大幅延長"},{label:"実機・2026学会諸元",line1:"データ速度 14.4 Gb/s/pin（1c nm DRAM世代）",line2:"ISSCC 2026 発表・内蔵ECCメタデータ標準対応"}]});case"xv2_glass_core_tgv":return o({badge:"X2-04",zone:"pkg35d",nodeTag:"GLASS CORE · TGV",title:"次世代ガラスコアパッケージ基板 ＆ レーザー改質貫通ガラスビア（TGV）",analogy:"反りやすい樹脂板を鏡面の特殊ガラス板へ置換、砂時計型の銅柱で超高密度貫通",metric:"平坦度 10倍 / 高周波損 1/4",scaleLabel:"TGV PITCH: 30–60 μm",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- Top ABF Build-up Layers -->
          <rect x="74" y="102" width="384" height="24" rx="4" fill="url(#${e}_emerald)" stroke="#059669"/>
          <text x="266" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">上側 微細RDLビルドアップ層（L/S &lt; 2/2 μm 超微細露光可能!）</text>

          <!-- Center Ultra-Flat Glass Core Slab -->
          <rect x="74" y="126" width="384" height="106" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="116" y="146" font-size="8.6" font-weight="800" fill="#0369a1">特殊ホウケイ酸ガラスコア（CTE 3–5 ppm/°C）</text>

          <!-- 4 Hourglass Copper-Filled TGVs -->
          ${[128,220,312,404].map(t=>`
            <polygon points="${t-18},126 ${t+18},126 ${t+9},179 ${t+18},232 ${t-18},232 ${t-9},179" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1.2"/>
            <polygon points="${t-12},126 ${t+12},126 ${t+5},179 ${t+12},232 ${t-12},232 ${t-5},179" fill="#fed7aa" opacity="0.35"/>
          `).join("")}
          ${S(220,179,312,179,"30–60 μm","#0f172a")}

          <!-- Bottom ABF Build-up Layers -->
          <rect x="74" y="232" width="384" height="24" rx="4" fill="url(#${e}_emerald)" stroke="#059669"/>
          <text x="266" y="248" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">下側 ビルドアップ配線 ＆ メイン基板BGAランド層</text>

          <!-- Right Comparison Panel: Organic BT Core vs Glass Core -->
          <rect x="480" y="96" width="212" height="162" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.15"/>
          <text x="586" y="114" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0f172a">樹脂コア vs ガラスコア比較</text>
          ${h(492,124,188,"従来有機BT基板：熱反り・粗面",!1)}
          <path d="M 498 164 Q 586 146 674 164" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <text x="586" y="177" text-anchor="middle" font-size="8.2" font-weight="700" fill="#991b1b">大型化すると反り大・焦点ボケ</text>

          ${h(492,192,188,"ガラスコア：鏡面平坦・Si整合",!0)}
          <line x1="498" y1="226" x2="674" y2="226" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
          <text x="586" y="246" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">誘電正接 tanδ ≈ 0.004（超低損失）</text>

          ${r(128,179,98,298,1,"砂時計型TGV（Through-Glass Via）","フェムト秒レーザー改質＋選択エッチング","#d97706","start")}
          ${r(360,126,360,298,2,"サブμm鏡面平坦性","RDL配線の焦点深度を確保","#0284c7","start")}
          ${l(538,268,154,62,"ガラスコア優位性","パターン密度 10×","240mm角超大型基板対応","#0284c7")}
        `,cards:[{label:"構造・メカニズム",line1:"フェムト秒レーザー改質＋フッ酸エッチで砂時計TGV形成",line2:"シリコンと熱膨張率を一致させリフロー反りを極小化"},{label:"撮影・画質への恩恵",line1:"SLVS-ECやPCIe Gen5のGHz帯損失を劇的低減",line2:"大型マルチチップレットを高信頼・薄型に一体化"},{label:"実機・2026学会諸元",line1:"誘電損失 tanδ ≈ 0.004（有機樹脂の約1/4）",line2:"ECTC 2026最重要トラック・TGV径 15–30μm級"}]});case"xv2_electro_optical_cpo":return o({badge:"X2-05",zone:"pkg35d",nodeTag:"ISSCC 2026 · Si Photonics",title:"ISSCC 2026 シリコンフォトニクス光電ルーター＆光インターポーザ（18ns切替）",analogy:"銅線の代わりに極細シリコン光導波路へレーザーを通し、マイクロリングで18ns瞬時切替",metric:"切替 18 ns / 電力 1/5",scaleLabel:"λ = 1310 nm · WG = 450 nm",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
          <!-- Silicon Photonics Optical Interposer Substrate -->
          <rect x="72" y="96" width="440" height="178" rx="10" fill="#0f172a" stroke="#ec4899" stroke-width="1.5"/>
          <text x="292" y="116" text-anchor="middle" font-size="10.0" font-weight="800" fill="#f9a8d4">シリコンフォトニクス光導波路インターポーザ（Oバンド 1310 nm DWDM）</text>

          <!-- Horizontal Optical Bus Waveguides -->
          <line x1="88" y1="154" x2="496" y2="154" stroke="url(#${e}_laser)" stroke-width="4.5"/>
          <line x1="88" y1="226" x2="496" y2="226" stroke="#38bdf8" stroke-width="4.5"/>
          <line x1="88" y1="154" x2="496" y2="154" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="8 6"/>

          <!-- 4 Tunable Micro-Ring Resonators (WDM Wavelength Switches!) -->
          ${[{cx:162,col:"#f43f5e",wl:"λ1"},{cx:248,col:"#f59e0b",wl:"λ2"},{cx:334,col:"#10b981",wl:"λ3"},{cx:420,col:"#38bdf8",wl:"λ4"}].map(t=>`
            <circle cx="${t.cx}" cy="190" r="24" fill="none" stroke="${t.col}" stroke-width="4.2"/>
            <circle cx="${t.cx}" cy="190" r="16" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 2" opacity="0.65"/>
            <text x="${t.cx}" y="194" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">${t.wl}</text>
          `).join("")}

          <!-- Laser Source & Photodiode End Caps -->
          <rect x="78" y="138" width="42" height="32" rx="4" fill="#be123c" stroke="#fda4af"/>
          <text x="99" y="158" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff">LD光源</text>
          <rect x="464" y="210" width="42" height="32" rx="4" fill="#0284c7" stroke="#bae6fd"/>
          <text x="485" y="230" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff">Ge PD</text>

          <!-- Right Panel: Electrical vs Optical Energy Comparison -->
          <rect x="528" y="96" width="166" height="142" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <text x="611" y="115" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">伝送エネルギー比較</text>
          <text x="540" y="138" font-size="8.4" font-weight="700" fill="#64748b">銅配線 SerDes (10cm)</text>
          <rect x="540" y="144" width="140" height="16" rx="4" fill="#ef4444"/>
          <text x="610" y="156" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">~10–15 pJ/bit</text>
          <text x="540" y="182" font-size="8.4" font-weight="800" fill="#be123c">SiPh 光インターポーザ</text>
          <rect x="540" y="188" width="46" height="16" rx="4" fill="url(#${e}_laser)"/>
          <text x="594" y="200" font-size="8.8" font-weight="900" fill="#db2777">~2 pJ/bit!</text>
          <text x="611" y="226" text-anchor="middle" font-size="8.4" font-weight="700" fill="#059669">距離に依存せず損失極小</text>

          ${r(248,190,108,308,1,"PNキャリア注入マイクロリング","熱方式(μs)の100倍速 18ns切替!","#db2777","start")}
          ${r(420,226,366,308,2,"DWDM 多波長多重導波路","1本で数Tbpsの同時光伝送","#0284c7","start")}
          ${l(538,250,156,76,"光スイッチ応答速度","18 ns","ISSCC 2026 CPO実証","#db2777")}
        `,cards:[{label:"構造・メカニズム",line1:"幅450nmシリコン光導波路へ多波長レーザーを多重化",line2:"キャリア注入マイクロリング共振器で18ns光路切替"},{label:"撮影・画質への恩恵",line1:"銅配線の表皮効果・発熱限界を光通信で完全突破",line2:"将来の超高解像シネマセンサー〜ISP間を極低消費電力直結"},{label:"実機・2026学会諸元",line1:"波長1310nm帯 DWDM / 光電変換効率 ~2 pJ/bit",line2:"ISSCC 2026 Silicon Photonics CPO光ルーター実証"}]});case"xv2_slvsec_pam4_cdr":return o({badge:"X2-06",zone:"pkg35d",nodeTag:"SLVS-EC v3.0 · PAM4",title:"センサー直結「SLVS-EC v3.0 / PAM4多値変調 SerDes受信器＆DSP CDR」",analogy:"2段階(0/1)ではなく4段階の電圧の波で1本の線に2倍のRAWデータを詰め込んで受信",metric:"4値PAM4 / 2倍帯域密度",scaleLabel:"EYE OPENING: 3-LEVEL PAM4",accent:"#0891b2",accentSoft:"#ecfeff",art:e=>`
          <!-- Left: PAM4 3-Eye Oscilloscope Display -->
          <rect x="72" y="88" width="256" height="176" rx="10" fill="#0f172a" stroke="#06b6d4" stroke-width="1.5"/>
          <text x="200" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#67e8f9">PAM4（4値振幅変調）3連アイパターン</text>
          <!-- 3 Stacked Eyes -->
          ${[{y:132,col:"#f59e0b",bits:"11"},{y:172,col:"#10b981",bits:"10"},{y:212,col:"#38bdf8",bits:"01"}].map(t=>`
            <path d="M 88 ${t.y+14} Q 134 ${t.y-16} 180 ${t.y+14} Q 226 ${t.y-16} 272 ${t.y+14}" fill="none" stroke="${t.col}" stroke-width="2.1"/>
            <path d="M 88 ${t.y-14} Q 134 ${t.y+16} 180 ${t.y-14} Q 226 ${t.y+16} 272 ${t.y-14}" fill="none" stroke="${t.col}" stroke-width="2.1" opacity="0.8"/>
            <text x="294" y="${t.y-4}" font-size="9.5" font-weight="900" fill="${t.col}" style="font-family: ui-monospace, monospace;">${t.bits}</text>
          `).join("")}
          <text x="294" y="236" font-size="9.5" font-weight="900" fill="#94a3b8" style="font-family: ui-monospace, monospace;">00</text>
          <text x="200" y="254" text-anchor="middle" font-size="8.4" font-weight="700" fill="#bae6fd">1シンボル＝2ビット同時伝送（NRZ比 2×帯域）</text>

          <!-- Right: Receiver Analog Front-End + DSP Pipeline -->
          <rect x="348" y="88" width="346" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.15"/>
          <text x="521" y="108" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">超高速レシーバ ＆ DSPクロック復元（CDR）</text>
          ${[{x:360,w:68,t:"T-Coil",s:"帯域拡張",c:"#0891b2"},{x:442,w:72,t:"CTLE",s:"高域補償",c:"#0284c7"},{x:528,w:72,t:"ADC+DFE",s:"波形復元",c:"#2563eb"},{x:614,w:68,t:"DSP CDR",s:"位相追従",c:"#059669"}].map((t,i)=>`
            <rect x="${t.x}" y="128" width="${t.w}" height="52" rx="7" fill="${t.c}"/>
            <text x="${t.x+t.w/2}" y="150" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">${t.t}</text>
            <text x="${t.x+t.w/2}" y="167" text-anchor="middle" font-size="8.2" font-weight="700" fill="#e0f2fe">${t.s}</text>
            ${i<3?`<line x1="${t.x+t.w}" y1="154" x2="${t.x+t.w+14}" y2="154" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>`:""}
          `).join("")}

          <!-- Embedded Clock Immunity Callout -->
          <rect x="362" y="198" width="318" height="52" rx="7" fill="#ecfeff" stroke="#06b6d4" stroke-width="1"/>
          <text x="521" y="217" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0e7490">埋込クロック方式（Embedded Clock）の絶大な強み</text>
          <text x="521" y="236" text-anchor="middle" font-size="8.6" font-weight="600" fill="#155e75">5軸IBISでセンサーFPCが高速屈曲してもレーン間スキュー完全ゼロ!</text>

          ${r(180,172,96,306,1,"4値レベル識別（00/01/10/11）","高周波減衰を抑え2倍のRAW伝送","#0891b2","start")}
          ${r(564,180,384,306,2,"適応DFE＋DSP CDR","FPC屈曲・温度変化をリアルタイム補償","#2563eb","start")}
          ${l(568,272,126,56,"センサー直結帯域","最大 >100 Gbps","66MP 30fps 16bit RAW","#0891b2")}
        `,cards:[{label:"構造・メカニズム",line1:"Tコイル帯域拡張＋CTLE＋ADCベースDFEで減衰を復元",line2:"データ内埋込クロックをDSP CDRで自動抽出・位相同期"},{label:"撮影・画質への恩恵",line1:"33–66MP 14/16bit RAW 30fpsを無誤差でISPへ直送",line2:"IBIS可動FPCの配線本数を半減し手ブレ補正負荷を軽減"},{label:"実機・2026学会諸元",line1:"Sony SLVS-EC v3.0 / 次世代PAM4多値SerDes互換",line2:"ビット誤り率 BER < 10⁻¹⁵ 級・FEC誤り訂正連携"}]});case"xv2_beol_airgap_ulk":return o({badge:"X2-07",zone:"beol",nodeTag:"BEOL · k < 2.2 ULK",title:"上層BEOL「ナノ・エアギャップ（空気絶縁すき間）＆ 超低誘電率SiCOH」",analogy:"銅線どうしの間に究極の絶縁体「空気のすき間」を彫り込み、電気の引っ張り合いを断つ",metric:"比誘電率 k ≈ 1.0 / RC -30%",scaleLabel:"AIR-GAP WIDTH: 18–24 nm",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
          <!-- Cross-section of Multi-Tier BEOL with Nano Air-Gaps -->
          <rect x="74" y="88" width="420" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="284" y="108" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">BEOL上層断面：多孔質SiCOH（k&lt;2.2）＋ ナノ空気空洞（k=1.0）</text>

          <!-- Upper Passivation Cap -->
          <rect x="92" y="122" width="384" height="20" rx="3" fill="url(#${e}_glass)" stroke="#0284c7"/>
          <text x="284" y="135" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">非コンフォーマルSiCNキャップ膜（空洞の上だけフタをする！）</text>

          <!-- Alternating Copper Lines & Air-Gap Cavities -->
          ${[112,198,284,370].map((t,i)=>`
            <rect x="${t}" y="142" width="48" height="72" rx="3" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1.2"/>
            <text x="${t+24}" y="182" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Cu M${6+i}</text>
            ${i<3?`<path d="M ${t+54} 142 L ${t+80} 142 Q ${t+84} 178 ${t+76} 214 L ${t+58} 214 Q ${t+50} 178 ${t+54} 142 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3 2"/>
                   <text x="${t+67}" y="175" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0284c7">空気</text>
                   <text x="${t+67}" y="188" text-anchor="middle" font-size="7.6" font-weight="800" fill="#0369a1">k=1.0</text>`:""}
          `).join("")}

          <!-- Porous SiCOH ULK Base -->
          <rect x="92" y="214" width="384" height="44" rx="3" fill="#e0f2fe" stroke="#38bdf8"/>
          ${Array.from({length:16},(t,i)=>`<circle cx="${108+i*23}" cy="${228+i%2*14}" r="3.2" fill="#ffffff" stroke="#7dd3fc"/>`).join("")}
          <text x="284" y="252" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">多孔質 ULK SiCOH 絶縁層（ナノ気孔で k &lt; 2.2）</text>

          <!-- Right Panel: Dielectric Constant Scale -->
          <rect x="514" y="88" width="180" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="604" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">絶縁材料の比誘電率 k</text>
          ${[{y:126,w:146,l:"SiO₂ (従来)",v:"k = 3.9",c:"#94a3b8"},{y:164,w:108,l:"Low-k SiOC",v:"k = 2.7",c:"#f59e0b"},{y:202,w:84,l:"多孔質ULK",v:"k &lt; 2.2",c:"#0ea5e9"},{y:240,w:42,l:"エアギャップ",v:"k ≈ 1.0!",c:"#059669"}].map(t=>`
            <text x="526" y="${t.y}" font-size="8.2" font-weight="700" fill="#334155">${t.l}</text>
            <rect x="526" y="${t.y+5}" width="${t.w}" height="15" rx="3" fill="${t.c}"/>
            <text x="${532+t.w}" y="${t.y+16}" font-size="8.5" font-weight="900" fill="${t.c}">${t.v}</text>
          `).join("")}

          ${r(179,178,92,314,1,"ナノ・エアギャップ空洞","隣接配線間容量 C_line を最大−35%削減","#0284c7","start")}
          ${r(308,182,372,314,2,"クロストーク＆発熱激減","1/2 C·V²·f の配線動的電力を抑制","#ea580c","start")}
        `,cards:[{label:"構造・メカニズム",line1:"配線間ULKをエッチング除去し上部のみキャップ封止",line2:"比誘電率1.0の空気空洞で線間静電容量Cを激減"},{label:"撮影・画質への恩恵",line1:"BIONZ XR2内部の広域データバス遅延を最大30%短縮",line2:"高フレームレート連写・動画処理時の動的発熱を低減"},{label:"実機・2026学会諸元",line1:"多孔質SiCOH（k<2.2）＋ ナノ空洞（実効k≈1.4–1.8）",line2:"2nm/A16 BEOL高周波クリティカル層へ選択導入"}]});case"xv2_ru_mo_m0_tracks":return o({badge:"X2-08",zone:"beol",nodeTag:"2nm BEOL · 21nm M0",title:"最下層M0/M1極細21nmピッチ「ルテニウム（Ru）／モリブデン（Mo）バリアレス配線」",analogy:"銅に必要な厚い保護シートを撤廃し、穴いっぱいに高融点金属を詰めて抵抗急増を回避",metric:"電子平均自由行程 1/6 (Ru)",scaleLabel:"M0 PITCH: 21 nm (CD ~10.5 nm)",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
          <!-- Left: Copper with Thick TaN Barrier Liner (BAD) -->
          ${h(74,84,200,"従来 Cu (幅10nm)：バリアで窒息",!1)}
          <rect x="114" y="116" width="120" height="122" rx="6" fill="#334155"/>
          <rect x="130" y="132" width="88" height="90" rx="4" fill="#94a3b8"/>
          <rect x="148" y="150" width="52" height="54" rx="3" fill="url(#${e}_cu)"/>
          <text x="174" y="180" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">狭いCu</text>
          <text x="174" y="128" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fde047">厚いTaNバリア膜(3nm×2)</text>
          <text x="174" y="256" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">Cu断面積が半分以下＆粒界散乱で抵抗爆増!</text>

          <!-- Right: Barrierless Ru / Mo (GOOD) -->
          ${h(300,84,204,"次世代 Ru / Mo：完全バリアレス",!0)}
          <rect x="340" y="116" width="124" height="122" rx="6" fill="url(#${e}_ru)" stroke="#0f172a" stroke-width="1.4"/>
          <text x="402" y="168" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">純 Ru / Mo 100%充填</text>
          <text x="402" y="188" text-anchor="middle" font-size="9.0" font-weight="800" fill="#1e293b">バリア膜 0 nm（拡散ゼロ）</text>
          <text x="402" y="206" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">EM耐性 100倍以上</text>
          <text x="402" y="256" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">10nm幅でも抵抗が跳ね上がらず高寿命!</text>

          <!-- Electron Mean Free Path Comparison Panel -->
          <rect x="524" y="88" width="170" height="176" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="609" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">電子平均自由行程 (λ)</text>
          <text x="609" y="121" text-anchor="middle" font-size="7.8" fill="#64748b">短いほど極細線で低抵抗!</text>
          <text x="536" y="144" font-size="8.4" font-weight="700" fill="#dc2626">Cu（銅）: 39.0 nm</text>
          <rect x="536" y="149" width="144" height="14" rx="3" fill="#ef4444"/>
          <text x="536" y="182" font-size="8.4" font-weight="800" fill="#0284c7">Mo（モリブデン）: 11.2 nm</text>
          <rect x="536" y="187" width="48" height="14" rx="3" fill="#0284c7"/>
          <text x="536" y="220" font-size="8.4" font-weight="900" fill="#059669">Ru（ルテニウム）: 6.6 nm!</text>
          <rect x="536" y="225" width="28" height="14" rx="3" fill="#059669"/>
          <text x="609" y="254" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">10nm線幅でCuを逆転!</text>

          ${r(402,238,118,308,1,"バリア膜撤廃で断面積2倍","SiO₂へ拡散しない高融点金属","#059669","start")}
          ${r(609,232,412,308,2,"サイズ効果による抵抗急増を回避","21nm→16nm M0微細化の要","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"電子平均自由行程が短いRu(6.6nm)/Mo(11.2nm)採用",line2:"絶縁膜へ拡散しないため高抵抗TaNバリア層を全廃"},{label:"撮影・画質への恩恵",line1:"トランジスタ直上の極細M0遅延とジュール発熱を抑制",line2:"高密度ISP論理の高速動作と10年超EM寿命を両立"},{label:"実機・2026学会諸元",line1:"配線ピッチ 21 nm（線幅 ~10.5 nm）・高融点>2,300°C",line2:"TSMC N2/A16・imec・IEDM 2025ポスト銅標準路線"}]});case"xv2_beol_metal_temp_sensor":return o({badge:"X2-09",zone:"beol",nodeTag:"ISSCC 2026 · SF2 2nm",title:"ISSCC 2026 Samsung SF2「BEOL上層金属抵抗式・超小型オンダイ温度センサー」",analogy:"トランジスタ用地を1ミリも使わず配線層のすき間に極細温度計を何百個も分散配置",metric:"面積 1% / 518倍高抵抗",scaleLabel:"FOOTPRINT: 1% vs BJT SENSOR",accent:"#ef4444",accentSoft:"#fef2f2",art:e=>`
          <!-- Upper BEOL Meander Metal Resistor sitting ABOVE FEOL Logic! -->
          <rect x="74" y="196" width="380" height="72" rx="8" fill="url(#${e}_si)" stroke="#475569"/>
          <text x="264" y="226" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">FEOL 2nm GAA 演算ロジック（AI NPU / ISP 発熱ホットスポット）</text>
          <text x="264" y="248" text-anchor="middle" font-size="8.8" fill="#fca5a5">従来BJT温度計はここを占有 → BEOL式は占有面積 0!</text>

          <!-- Rising Heat Plumes -->
          ${[136,222,308,394].map(t=>`<path d="M ${t} 196 Q ${t-8} 178 ${t} 162" fill="none" stroke="#f97316" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>`).join("")}

          <!-- Ultra-High-Resistance BEOL Serpentine Metal Sensor -->
          <rect x="74" y="96" width="380" height="64" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
          <text x="264" y="113" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">BEOL上層 高抵抗サーペンタイン金属抵抗センサー（R(T) = R₀(1 + αΔT)）</text>
          <path d="M 96 146 L 116 146 L 116 124 L 138 124 L 138 146 L 160 146 L 160 124 L 182 124 L 182 146 L 204 146 L 204 124 L 226 124 L 226 146 L 248 146 L 248 124 L 270 124 L 270 146 L 292 146 L 292 124 L 314 124 L 314 146 L 336 146 L 336 124 L 358 124 L 358 146 L 380 146 L 380 124 L 402 124 L 402 146 L 432 146" fill="none" stroke="url(#${e}_heat)" stroke-width="3.2" stroke-linejoin="round"/>

          <!-- Right Linear R(T) Plot & KPIs -->
          <rect x="476" y="92" width="216" height="176" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="584" y="111" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">金属抵抗リニア温度特性</text>
          <line x1="504" y1="226" x2="672" y2="226" stroke="#475569" stroke-width="1.3"/>
          <line x1="504" y1="126" x2="504" y2="226" stroke="#475569" stroke-width="1.3"/>
          <line x1="510" y1="216" x2="664" y2="136" stroke="#ef4444" stroke-width="2.8"/>
          <circle cx="586" cy="176" r="4" fill="#ef4444"/>
          <text x="588" y="242" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">接合温度 Tj (−40°C → +125°C)</text>
          <text x="598" y="168" font-size="8.4" font-weight="800" fill="#dc2626">518× 高抵抗化!</text>
          <text x="598" y="182" font-size="7.8" fill="#64748b">低電流・高感度読出</text>

          ${r(226,134,96,306,1,"面積 1/100 の超小型プローブ","発熱源の真上へ高密度マッピング","#ef4444","start")}
          ${r(360,196,370,306,2,"DVFS リアルタイム熱スロットル制御","4K120p録画の限界温度をミリ秒監視","#d97706","start")}
          ${l(546,274,146,54,"ISSCC 2026 SF2","面積 1% / 518×R","高精度リアルタイム熱監視","#ef4444")}
        `,cards:[{label:"構造・メカニズム",line1:"BEOL上層金属を518倍高抵抗蛇行抵抗体として構成",line2:"FEOL面積を奪わずホットスポット直上へ超高密度配置"},{label:"撮影・画質への恩恵",line1:"局所発熱をミリ秒検知し最適DVFSで熱停止を極限回避",line2:"8K/4K120p連続収録時の性能維持と安全保護を両立"},{label:"実機・2026学会諸元",line1:"従来BJT比 面積約1%・抵抗値518倍の高感度設計",line2:"ISSCC 2026 Samsung 2nm SF2 オンダイ温度計実証"}]});case"xv2_shpmim_decap":return o({badge:"X2-10",zone:"beol",nodeTag:"TSMC N2P · SHPMIM",title:"TSMC N2P「超高密度3DトレンチSHPMIM電源安定コンデンサ」",analogy:"配線層の真上へ巨大な立体貯水タンクを築き、AIフル稼働時の瞬間電力を即座に補給",metric:"容量密度 2×超 / 抵抗 1/2",scaleLabel:"3D HIGH-K TRENCH MIM",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- 3D High-Aspect-Ratio Multi-Fin SHPMIM Cross-Section -->
          <rect x="74" y="92" width="400" height="176" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.3"/>
          <text x="274" y="110" text-anchor="middle" font-size="10.0" font-weight="800" fill="#4c1d95">SHPMIM（Super-High-Performance MIM）立体多層トレンチ断面</text>

          <!-- Top VDD Plate -->
          <rect x="94" y="122" width="360" height="18" rx="3" fill="url(#${e}_cu)"/>
          <text x="274" y="135" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">上部電極プレート（VDD 電源直結・超低ESR）</text>

          <!-- Interdigitated 3D Trench Fins + Conformal High-k ZrO2/HfO2 Film -->
          ${Array.from({length:7},(t,i)=>{const f=112+i*48;return`
              <rect x="${f}" y="140" width="16" height="84" rx="2" fill="url(#${e}_cu)"/>
              <rect x="${f+16}" y="146" width="8" height="86" fill="url(#${e}_hfo2)"/>
              <rect x="${f+24}" y="152" width="16" height="84" rx="2" fill="url(#${e}_ru)"/>
              <rect x="${f+40}" y="146" width="8" height="86" fill="url(#${e}_hfo2)"/>
            `}).join("")}

          <!-- Bottom VSS Plate -->
          <rect x="94" y="236" width="360" height="18" rx="3" fill="url(#${e}_si)"/>
          <text x="274" y="249" text-anchor="middle" font-size="8.6" font-weight="900" fill="#e2e8f0">下部電極プレート（VSS グランド直結）</text>

          <!-- Right Panel: Droop Suppression Waveform -->
          <rect x="494" y="92" width="198" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="593" y="111" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">瞬間負荷時の電圧降下比較</text>
          <line x1="510" y1="142" x2="676" y2="142" stroke="#94a3b8" stroke-dasharray="3 2"/>
          <text x="676" y="138" text-anchor="end" font-size="7.6" fill="#64748b">V_nom 0.72V</text>
          <!-- Conventional deep droop -->
          <path d="M 510 142 L 542 142 Q 558 228 584 176 T 676 146" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="582" y="226" font-size="8.0" font-weight="800" fill="#dc2626">× 従来MIM: 深いドロップ</text>
          <!-- SHPMIM shallow droop -->
          <path d="M 510 142 L 542 142 Q 558 166 584 149 T 676 143" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
          <text x="594" y="180" font-size="8.2" font-weight="900" fill="#5b21b6">○ SHPMIM: 瞬時補償!</text>
          <text x="593" y="252" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">Vminマージン大幅改善 → +5%高速</text>

          ${r(180,186,94,306,1,"コンフォーマル高誘電ZrO₂/HfO₂","立体壁面で実効表面積を数倍化","#7c3aed","start")}
          ${r(354,130,356,306,2,"超低シート抵抗プレート","インダクタンス極小でGHz電流を即給電","#d97706","start")}
          ${l(554,274,138,54,"TSMC N2P 採用","容量密度 2×以上","抵抗 1/2・電源安定化","#7c3aed")}
        `,cards:[{label:"構造・メカニズム",line1:"BEOL上層に3D高アスペクト比トレンチ＋高誘電MIM形成",line2:"従来SHDMIM比で2倍超の容量密度とシート抵抗半減"},{label:"撮影・画質への恩恵",line1:"NPUと30fps連写一斉起動時の電源電圧揺れを瞬時吸収",line2:"BSPDNなしの表面給電N2Pでも高いクロックと安定性を達成"},{label:"実機・2026学会諸元",line1:"TSMC N2P（2026年量産）標準PDN強化モジュール",line2:"N2比 速度+5%または電力−5〜10%へ直接貢献"}]});case"xv2_em_reservoir_via":return o({badge:"X2-11",zone:"beol",nodeTag:"RELIABILITY · EM GUARD",title:"エレクトロマイグレーション防止「コバルト（Co）キャップ＆冗長ダブルビア」",analogy:"電子の激流で銅原子が流されるのをコバルトの屋根と二股の予備階段で100倍長寿命化",metric:"EM寿命 100倍超 / 冗長2ビア",scaleLabel:"J_max > 10⁶ A/cm² GUARD",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Left: Single Via EM Void Failure (BAD) -->
          ${h(74,84,198,"× 従来単一ビア：電子風で空洞断線",!1)}
          <rect x="86" y="118" width="174" height="32" rx="4" fill="url(#${e}_cu)"/>
          <rect x="158" y="150" width="28" height="44" fill="url(#${e}_cu)"/>
          <circle cx="172" cy="156" r="10" fill="#ffffff" stroke="#dc2626" stroke-width="2" stroke-dasharray="2 2"/>
          <text x="172" y="160" text-anchor="middle" font-size="7.2" font-weight="900" fill="#dc2626">ボイド</text>
          <rect x="86" y="194" width="174" height="32" rx="4" fill="url(#${e}_cu)"/>
          <path d="M 102 210 L 160 210" stroke="#fef08a" stroke-width="2.2" marker-end="url(#${e}_arr_gold)"/>
          <text x="173" y="246" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">Cu原子が電子風で流出 → オープン故障!</text>

          <!-- Right: Co-Cap + Redundant Double-Via + Reservoir (GOOD) -->
          ${h(298,84,240,"○ Coキャップ ＋ 冗長ダブルビア ＋ 銅リザーバ",!0)}
          <!-- Cobalt Cap Lid on Top -->
          <rect x="308" y="114" width="220" height="10" rx="2" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <text x="418" y="108" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">選択ALD コバルト（Co）キャップ膜（表面拡散を完全封止）</text>
          <rect x="308" y="124" width="220" height="30" rx="3" fill="url(#${e}_cu)"/>
          <!-- Redundant Double Vias -->
          <rect x="358" y="154" width="26" height="40" fill="url(#${e}_cu)" stroke="#7c2d12"/>
          <rect x="424" y="154" width="26" height="40" fill="url(#${e}_cu)" stroke="#7c2d12"/>
          <text x="404" y="178" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0f172a">並列2ビア</text>
          <!-- Lower Cu Track + Reservoir Extension -->
          <rect x="308" y="194" width="220" height="30" rx="3" fill="url(#${e}_cu)"/>
          <rect x="470" y="194" width="58" height="30" rx="3" fill="url(#${e}_gold)" fill-opacity="0.55" stroke="#b45309" stroke-dasharray="3 2"/>
          <text x="499" y="213" text-anchor="middle" font-size="8.0" font-weight="900" fill="#78350f">Cu貯蔵端</text>
          <path d="M 322 209 L 370 209 L 370 140 L 490 140" fill="none" stroke="#fef08a" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
          <path d="M 322 213 L 437 213 L 437 140" fill="none" stroke="#fef08a" stroke-width="2"/>

          <!-- Right Black's Equation Card -->
          <rect x="554" y="96" width="140" height="148" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="624" y="116" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">ブラックの寿命式</text>
          <text x="624" y="144" text-anchor="middle" font-size="10.2" font-weight="900" fill="#b45309" style="font-family: ui-monospace, monospace;">MTTF ∝ J⁻ⁿ·e^(Ea/kT)</text>
          <text x="624" y="170" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0369a1">Coキャップで活性化</text>
          <text x="624" y="184" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0369a1">エネルギーEa大幅増!</text>
          <text x="624" y="210" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">2ビア並列で電流密度J</text>
          <text x="624" y="224" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">を半減 → 寿命100×!</text>

          ${r(368,119,96,304,1,"選択コバルト(Co)界面蓋","Cu/絶縁膜界面の原子すべり移動を封鎖","#0284c7","start")}
          ${r(498,209,366,304,2,"Cuリザーバ＆冗長ダブルビア","長年の高温撮影でも断線ゼロを保証","#d97706","start")}
          ${l(554,256,140,68,"EM信頼性目標","> 10年 @ 105°C","プロ用連続録画耐久","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"Cu上面へ選択ALDコバルトキャップを被せ表面拡散を封鎖",line2:"高電流ノードへ冗長ダブルビア＆Cuリザーバ端を配置"},{label:"撮影・画質への恩恵",line1:"真夏の4K60p/8K長時間連続録画を何年続けても劣化ゼロ",line2:"プロ現場で求められる10年超のSoC高信頼性を担保"},{label:"実機・2026学会諸元",line1:"Black則活性化エネルギーEa向上 → EM寿命100倍超",line2:"2nm/A16 BEOL大電流電源＆クロック幹線の必須設計"}]});case"xv2_gaa_si_nanosheets":return o({badge:"X2-12",zone:"feol",nodeTag:"TSMC N2 / A16 · GAA",title:"2nm / A16世代「4段水平積層シリコン・ナノシート（GAAチャネル）」",analogy:"厚さわずか原子25個分の極薄シリコン橋を4階建てに積み、360°全周から電子を自在制御",metric:"シート厚 ~5 nm / 4段並列",scaleLabel:"SHEET THICKNESS: ~5 nm (4-STACK)",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- Left: FinFET (3-Side) vs Right: GAA Nanosheet (4-Side 360deg) -->
          ${h(72,82,168,"旧3nm FinFET（3面制御）",!1)}
          <rect x="116" y="132" width="80" height="106" rx="4" fill="url(#${e}_gold)" stroke="#a16207"/>
          <rect x="138" y="156" width="36" height="82" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <rect x="92" y="238" width="128" height="22" rx="3" fill="url(#${e}_si)"/>
          <text x="156" y="232" text-anchor="middle" font-size="8.0" font-weight="900" fill="#dc2626">↑ 底面から漏れ電流!</text>
          <text x="156" y="276" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">3面しか挟めずリーク限界</text>

          <!-- Right: True 4-Stack GAA Nanosheet Cross-Section -->
          ${h(260,82,266,"2nm/A16 GAAナノシート（360°全周×4段）",!0)}
          <!-- HKMG Full Surround Matrix -->
          <rect x="286" y="114" width="214" height="148" rx="8" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.5"/>
          <text x="393" y="129" text-anchor="middle" font-size="8.6" font-weight="900" fill="#713f12">360°全周包み込み HKMG ゲート</text>
          <!-- 4 Horizontal Suspended Silicon Nanosheets with HfO2 halo -->
          ${[140,170,200,230].map((t,i)=>`
            <rect x="304" y="${t-3}" width="178" height="22" rx="4" fill="url(#${e}_hfo2)"/>
            <rect x="309" y="${t}" width="168" height="16" rx="3" fill="url(#${e}_cyan)" stroke="#e0f2fe" stroke-width="0.9"/>
            <text x="393" y="${t+11.5}" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">Si ナノシート #${4-i}（厚さ ~5 nm · 弾道電子流）</text>
          `).join("")}
          <rect x="274" y="264" width="238" height="20" rx="3" fill="url(#${e}_si)"/>
          <text x="393" y="277" text-anchor="middle" font-size="8.2" font-weight="800" fill="#94a3b8">底面誘電体絶縁（BDI）＋ シリコン基板</text>

          <!-- Right Dimension & Performance Panel -->
          ${S(512,140,512,156,"5 nm","#0284c7")}
          <rect x="546" y="96" width="146" height="162" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="619" y="116" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">2nm GAA の飛躍</text>
          <text x="558" y="140" font-size="8.6" font-weight="800" fill="#0284c7">・有効チャネル幅 W_eff</text>
          <text x="564" y="154" font-size="8.4" font-weight="700" fill="#334155">2×4×(W + T) 連続可変</text>
          <text x="558" y="178" font-size="8.6" font-weight="800" fill="#059669">・同一速度で電力削減</text>
          <text x="564" y="193" font-size="10.2" font-weight="900" fill="#059669">−25 〜 −30%</text>
          <text x="558" y="218" font-size="8.6" font-weight="800" fill="#d97706">・同一電力で高速化</text>
          <text x="564" y="233" font-size="10.2" font-weight="900" fill="#d97706">+10 〜 +15%</text>
          <text x="619" y="251" text-anchor="middle" font-size="7.8" fill="#64748b">(vs 3nm FinFET)</text>

          ${r(312,208,90,312,1,"4面完全静電制御","DIBL・短チャネルリークを根絶","#0284c7","start")}
          ${r(472,178,368,312,2,"Si/SiGe超格子→選択エッチ解放","4枚同時浮遊チャネル形成","#7c3aed","start")}
          ${R(560,294,80,"5 nm Thick")}
        `,cards:[{label:"構造・メカニズム",line1:"Si/SiGe交互エピタキシャルからSiGeを除去し4層解放",line2:"各シート厚さ約5nmの全4面をゲートで完全包囲"},{label:"撮影・画質への恩恵",line1:"BIONZ XR2の消費電力を約30%削減し電池枚数大幅増",line2:"低電圧でも高駆動電流で30fps連写＆AI推論を爆速化"},{label:"実機・2026学会諸元",line1:"TSMC N2（2025 Q4量産）/ Intel 18A / Samsung SF2",line2:"速度+15% または 電力−30%・チップ密度 1.15×超"}]});case"xv2_hkmg_all_around":return o({badge:"X2-13",zone:"feol",nodeTag:"2nm FEOL · ALD HKMG",title:"360°全周包み込み「High-k ハフニウム酸化膜（HfO₂）＆ TiN/TiAl 仕事関数メタル」",analogy:"厚さ1.5nmの原子層バリアで量子トンネル漏れを塞ぎ、金属の配合でスイッチ感度を決める",metric:"EOT < 0.8 nm / 漏れ 1/1000",scaleLabel:"HfO₂: 1.5 nm (ALD CONFORMAL)",accent:"#f59e0b",accentSoft:"#fffbeb",art:e=>`
          <!-- Concentric 360-degree Atomic-Layer Gate Cross-Section around 1 Nanosheet -->
          <rect x="86" y="88" width="356" height="196" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="1.4"/>
          <text x="264" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fde047">ナノシート1本を包む360°同心多層ゲート（ALD原子層堆積）</text>

          <!-- Outer W / Al Low-Resistance Gate Fill -->
          <rect x="112" y="118" width="304" height="148" rx="14" fill="url(#${e}_ru)"/>
          <text x="264" y="133" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">低抵抗ゲート充填金属（W / TiAl）</text>
          <!-- Work-Function Metal (TiN / TiAlC WFM) -->
          <rect x="134" y="140" width="260" height="106" rx="12" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="264" y="154" text-anchor="middle" font-size="8.4" font-weight="900" fill="#713f12">仕事関数メタル WFM（TiN / TiAlC）</text>
          <!-- High-k HfO2 (1.5nm, k≈25) -->
          <rect x="158" y="160" width="212" height="66" rx="10" fill="url(#${e}_hfo2)" stroke="#e9d5ff"/>
          <text x="264" y="173" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">High-k HfO₂ (1.5nm · k≈25)</text>
          <!-- 0.5nm Interfacial Oxide IL -->
          <rect x="176" y="178" width="176" height="32" rx="7" fill="#67e8f9"/>
          <!-- Inner Si Nanosheet Core -->
          <rect x="184" y="183" width="160" height="22" rx="5" fill="url(#${e}_cyan)" stroke="#ffffff" stroke-width="0.9"/>
          <text x="264" y="198" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">Si ナノシート（電子チャネル）</text>

          <!-- Right Panel: Quantum Tunneling Barrier Diagram -->
          <rect x="462" y="88" width="230" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="577" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">なぜ HfO₂ (k≈25) なのか？</text>
          <text x="476" y="130" font-size="8.4" font-weight="700" fill="#dc2626">× SiO₂ (k=3.9): 薄すぎて電子貫通!</text>
          <rect x="526" y="138" width="16" height="44" fill="#cbd5e1" stroke="#dc2626"/>
          <path d="M 480 160 Q 505 144 526 160 Q 548 176 592 160" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_red)"/>
          <text x="630" y="164" font-size="8.2" font-weight="800" fill="#dc2626">量子トンネル漏れ</text>

          <text x="476" y="204" font-size="8.4" font-weight="800" fill="#7c3aed">○ HfO₂ (k≈25): 物理的に厚く高静電!</text>
          <rect x="526" y="212" width="44" height="44" fill="url(#${e}_hfo2)"/>
          <path d="M 480 234 Q 504 218 524 234" fill="none" stroke="#059669" stroke-width="2.4"/>
          <line x1="526" y1="224" x2="526" y2="244" stroke="#ef4444" stroke-width="3"/>
          <text x="630" y="238" text-anchor="middle" font-size="8.6" font-weight="900" fill="#059669">漏れ電流 1/1000!</text>

          ${r(180,172,92,314,1,"ALD原子層堆積（1原子ずつ）","シート間わずか8nmの隙間へ均一成膜","#7c3aed","start")}
          ${r(380,152,368,314,2,"WFM仕事関数エンジニアリング","nMOS/pMOSの最適Vthを精密設定","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"ALD原子層堆積で0.5nm IL＋1.5nm HfO₂＋WFMを360°成膜",line2:"狭いナノシート間（~8nm）へボイドゼロで金属充填"},{label:"撮影・画質への恩恵",line1:"ゲート漏れ電流を1/1000以下へ封じ待機消費電力を極小化",line2:"急峻なオン／オフ特性で低電圧・高クロック動作を実現"},{label:"実機・2026学会諸元",line1:"HfO₂比誘電率 k≈25 / 等価酸化膜厚 EOT < 0.8 nm",line2:"全2nm GAA（N2 / 18A / SF2）共通の中核ゲート構造"}]});case"xv2_hk_dipole_vth":return o({badge:"X2-14",zone:"feol",nodeTag:"ATOMIC DIPOLE · MULTI-Vth",title:"原子1層「ランタン（La）／アルミニウム（Al）界面ダイポール膜（マルチVth）」",analogy:"わずか原子1〜2層の極薄シートを挟むだけで、同じ金属ゲートのままスイッチの軽さを自在調整",metric:"ΔVth ±150 mV / 膜厚 0.3 nm",scaleLabel:"DIPOLE LAYER: ~0.3 nm (1 MONOLAYER)",accent:"#9333ea",accentSoft:"#faf5ff",art:e=>`
          <!-- Left: Atomic Dipole Layer Cross-Section -->
          <rect x="74" y="90" width="318" height="190" rx="10" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.3"/>
          <text x="233" y="109" text-anchor="middle" font-size="9.8" font-weight="800" fill="#581c87">HfO₂ / SiO₂ 界面の原子1層ダイポール電界</text>

          <rect x="94" y="122" width="278" height="32" rx="4" fill="url(#${e}_gold)"/>
          <text x="233" y="142" text-anchor="middle" font-size="9.2" font-weight="900" fill="#713f12">共通 WFM メタル（厚い多層WFM不要！）</text>

          <rect x="94" y="154" width="278" height="30" fill="url(#${e}_hfo2)"/>
          <text x="233" y="173" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">High-k HfO₂ 絶縁膜</text>

          <!-- Monolayer Dipole Row: Left La2O3 (nMOS Vth down) vs Right Al2O3 (pMOS Vth shift) -->
          <rect x="94" y="184" width="136" height="22" fill="#e0f2fe" stroke="#0284c7"/>
          <rect x="236" y="184" width="136" height="22" fill="#ffe4e6" stroke="#e11d48"/>
          ${[112,138,164,190,214].map(t=>`<circle cx="${t}" cy="195" r="5" fill="#0284c7"/><text x="${t}" y="198" text-anchor="middle" font-size="6.8" font-weight="900" fill="#fff">+</text>`).join("")}
          ${[254,280,306,332,356].map(t=>`<circle cx="${t}" cy="195" r="5" fill="#e11d48"/><text x="${t}" y="198" text-anchor="middle" font-size="7.6" font-weight="900" fill="#fff">−</text>`).join("")}
          <text x="162" y="218" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0369a1">LaOₓ（nMOS Vth 低減）</text>
          <text x="304" y="218" text-anchor="middle" font-size="8.0" font-weight="900" fill="#be123c">AlOₓ（pMOS Vth 調整）</text>

          <rect x="94" y="226" width="278" height="38" rx="4" fill="url(#${e}_cyan)"/>
          <text x="233" y="249" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Si ナノシート チャネル（幅5nm隙間でも省スペース）</text>

          <!-- Right: Multi-Vth Library Ladder -->
          <rect x="412" y="90" width="280" height="190" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="552" y="110" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">ダイポール熱拡散による6段マルチVth設計</text>
          ${[{y:126,w:230,t:"uLVT（超高速AI/ISP臨界路）",v:"0.18 V",c:"#dc2626"},{y:162,w:192,t:"LVT（高速演算コア）",v:"0.24 V",c:"#f59e0b"},{y:198,w:152,t:"SVT（標準バランス論理）",v:"0.31 V",c:"#0284c7"},{y:234,w:112,t:"HVT（超低リーク待機/SRAM）",v:"0.38 V",c:"#059669"}].map(t=>`
            <rect x="428" y="${t.y}" width="${t.w}" height="24" rx="5" fill="${t.c}"/>
            <text x="436" y="${t.y+15.5}" font-size="8.4" font-weight="800" fill="#ffffff">${t.t}</text>
            <text x="680" y="${t.y+15.5}" text-anchor="end" font-size="9.0" font-weight="900" fill="${t.c}" style="font-family: ui-monospace, monospace;">${t.v}</text>
          `).join("")}

          ${r(162,195,92,314,1,"体積ゼロの原子1層（0.3nm）","シート間の極狭空間を詰まらせない","#9333ea","start")}
          ${r(540,138,376,314,2,"同一チップ内で6種のVthを混載","爆速と超省電力を適材適所で両立","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"La₂O₃/Al₂O₃原子1層を熱拡散し界面電気双極子を形成",line2:"厚い金属種切替なしで実効仕事関数を±150mV制御"},{label:"撮影・画質への恩恵",line1:"高速AF推論はuLVT、待機部HVTでバッテリー寿命最大化",line2:"極狭シート間（~8nm）のGAA量産性を成立させる鍵"},{label:"実機・2026学会諸元",line1:"ダイポール膜厚 ~0.3 nm（1–2原子層）・ΔVth ±150mV",line2:"2nm N2 / A14 VT-Flex マルチVthライブラリ基盤"}]});case"xv2_sige_inner_spacer":return o({badge:"X2-15",zone:"feol",nodeTag:"GAA EXCLUSIVE · INNER SPACER",title:"GAA必須の極微細部品「三日月型 窒化ケイ素（SiN / SiBCN）インナースペーサー」",analogy:"ナノシートのすき間へ三日月形の絶縁クサビを差し込み、ゲートと電極の短絡・寄生容量を絶つ",metric:"横掘り精度 ±0.5 nm / 低k SiBCN",scaleLabel:"SPACER WIDTH: 5–6 nm",accent:"#4f46e5",accentSoft:"#eef2ff",art:e=>`
          <!-- Longitudinal Cross-Section along Channel (Source - Gate - Drain) -->
          <rect x="74" y="88" width="430" height="196" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.3"/>
          <text x="289" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="#312e81">GAAナノシート長手断面：三日月型インナースペーサーの精密配置</text>

          <!-- Source & Drain {111} Epitaxial Blocks -->
          <polygon points="94,142 152,142 166,192 152,248 94,248" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="126" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Source Epi</text>
          <polygon points="484,142 426,142 412,192 426,248 484,248" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="452" y="198" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Drain Epi</text>

          <!-- Central HKMG Metal Gate Stack -->
          <rect x="218" y="118" width="142" height="142" rx="4" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="289" y="132" text-anchor="middle" font-size="8.4" font-weight="900" fill="#713f12">HKMG メタルゲート</text>

          <!-- 3 Horizontal Si Nanosheets running from Source to Drain -->
          ${[148,184,220].map(t=>`
            <rect x="158" y="${t}" width="262" height="14" rx="2" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="0.9"/>
          `).join("")}

          <!-- Crescent-Shaped SiBCN Inner Spacers sitting BETWEEN nanosheets flanking the gate! -->
          ${[162,198,234].map(t=>`
            <path d="M 162 ${t} L 218 ${t} Q 204 ${t+11} 218 ${t+22} L 162 ${t+22} Z" fill="url(#${e}_hfo2)" stroke="#4338ca" stroke-width="1.2"/>
            <path d="M 416 ${t} L 360 ${t} Q 374 ${t+11} 360 ${t+22} L 416 ${t+22} Z" fill="url(#${e}_hfo2)" stroke="#4338ca" stroke-width="1.2"/>
          `).join("")}

          <!-- Right Panel: 3-Step Self-Aligned Fabrication Flow -->
          <rect x="520" y="88" width="174" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="607" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">形成3ステップ（世界最難関）</text>
          ${[{y:124,n:"STEP 1",t:"SiGe 横方向リセス",s:"±0.5nm等方エッチング",c:"#e11d48"},{y:174,n:"STEP 2",t:"低k SiBCN 充填",s:"ALDコンフォーマル成膜",c:"#4f46e5"},{y:224,n:"STEP 3",t:"三日月トリム成形",s:"寄生容量 C_gd −40%!",c:"#059669"}].map(t=>`
            <rect x="532" y="${t.y}" width="150" height="40" rx="6" fill="#ffffff" stroke="${t.c}" stroke-width="1.1"/>
            <text x="540" y="${t.y+14}" font-size="7.8" font-weight="900" fill="${t.c}" style="font-family: ui-monospace, monospace;">${t.n}</text>
            <text x="582" y="${t.y+14}" font-size="8.6" font-weight="800" fill="#0f172a">${t.t}</text>
            <text x="540" y="${t.y+30}" font-size="8.0" font-weight="600" fill="#475569">${t.s}</text>
          `).join("")}

          ${r(190,208,92,314,1,"三日月型 SiBCN クサビ絶縁","ゲートとS/Dの近接短絡＆寄生容量を遮断","#4f46e5","start")}
          ${r(386,208,384,314,2,"実効ゲート長 L_g を精密定義","三日月の深さがトランジスタ速度を決定","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"SiGe犠牲層の端を横5nm掘り低k SiBCNを三日月充填",line2:"金属ゲートとS/Dエピタキシャルの間の寄生容量を遮断"},{label:"撮影・画質への恩恵",line1:"GAA最大の弱点であるフリンジ容量C_gdを約40%削減",line2:"高周波スイッチング速度向上とBIONZ動的電力低減"},{label:"実機・2026学会諸元",line1:"幅 5–6 nm・低誘電率 SiBCN / SiOCN（k≈4.0–4.8）",line2:"FinFETには存在しない2nm GAA固有の最難関モジュール"}]});default:return null}}function H(n){switch(n){case"xv2_sd_epi_strain":return o({badge:"X2-16",zone:"feol",nodeTag:"STRAIN ENG · {111} EPI",title:"結晶ひずみエンジニアリング「{111}ダイヤモンド面 SiGe／SiP エピタキシャルS/D」",analogy:"原子の大きいSiGeで横から押し縮め、小さいSiPで引っ張り、電子と正孔の移動速度を倍増",metric:"キャリア移動度 最大 2×",scaleLabel:"STRESS: ±1.5–2.5 GPa",accent:"#0d9488",accentSoft:"#f0fdfa",art:e=>`
          <!-- Top: pMOS Compressive SiGe S/D -->
          <rect x="74" y="84" width="424" height="92" rx="9" fill="#fff1f2" stroke="#fda4af"/>
          <text x="286" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">pMOS：格子定数が大きい SiGe（Ge 40–50%）でチャネルを圧縮!</text>
          <polygon points="100,114 148,114 166,138 148,164 100,164 84,138" fill="url(#${e}_sige)" stroke="#881337" stroke-width="1.3"/>
          <polygon points="424,114 472,114 488,138 472,164 424,164 406,138" fill="url(#${e}_sige)" stroke="#881337" stroke-width="1.3"/>
          <text x="125" y="142" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">{111} SiGe</text>
          <text x="447" y="142" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">{111} SiGe</text>
          ${[122,136,150].map(t=>`<rect x="166" y="${t}" width="240" height="8" rx="2" fill="url(#${e}_cyan)"/>`).join("")}
          <line x1="172" y1="138" x2="218" y2="138" stroke="#be123c" stroke-width="2.6" marker-end="url(#${e}_arr_red)"/>
          <line x1="400" y1="138" x2="354" y2="138" stroke="#be123c" stroke-width="2.6" marker-end="url(#${e}_arr_red)"/>
          <text x="286" y="171" text-anchor="middle" font-size="8.4" font-weight="900" fill="#be123c">→ 圧縮ひずみ（−2 GPa）で正孔移動度 +80〜100% ←</text>

          <!-- Bottom: nMOS Tensile Si:P / Si:C S/D -->
          <rect x="74" y="188" width="424" height="92" rx="9" fill="#f0f9ff" stroke="#7dd3fc"/>
          <text x="286" y="205" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">nMOS：リン高濃度 Si:P エピタキシャルでチャネルを引張!</text>
          <polygon points="100,218 148,218 166,242 148,268 100,268 84,242" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <polygon points="424,218 472,218 488,242 472,268 424,268 406,242" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="125" y="246" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">{111} Si:P</text>
          <text x="447" y="246" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">{111} Si:P</text>
          ${[226,240,254].map(t=>`<rect x="166" y="${t}" width="240" height="8" rx="2" fill="url(#${e}_blue)"/>`).join("")}
          <line x1="230" y1="242" x2="180" y2="242" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${e}_arr_blue)"/>
          <line x1="342" y1="242" x2="392" y2="242" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${e}_arr_blue)"/>
          <text x="286" y="275" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0369a1">← 引張ひずみ（+1.5 GPa）で電子移動度 +50% →</text>

          <!-- Right Panel: Band Splitting Physics -->
          <rect x="516" y="88" width="178" height="192" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="605" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">エネルギー帯ひずみ効果</text>
          <path d="M 544 176 Q 605 122 666 176" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 2"/>
          <path d="M 556 176 Q 605 138 654 176" fill="none" stroke="#e11d48" stroke-width="2.4"/>
          <text x="605" y="194" text-anchor="middle" font-size="8.4" font-weight="800" fill="#be123c">有効質量 m* が軽くなる!</text>
          <text x="605" y="210" text-anchor="middle" font-size="8.0" fill="#475569">バレー縮退分離→散乱減少</text>
          ${l(530,220,150,52,"S/Dドーピング濃度","> 1×10²¹ cm⁻³","超低シート抵抗化","#0d9488")}

          ${r(148,138,92,314,1,"自然結晶{111}ダイヤモンド面","エピタキシャル選択成長で低欠陥化","#e11d48","start")}
          ${r(447,242,376,314,2,"レーザーアニール活性化","ナノ秒加熱で超高濃度ドーパント固定","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"pMOSにSiGe圧縮・nMOSにSi:P引張の{111}単結晶成長",line2:"結晶格子を意図的に歪ませ電子/正孔の有効質量を軽減"},{label:"撮影・画質への恩恵",line1:"電圧を上げずにトランジスタ駆動電流を大幅ブースト",line2:"BIONZ XR2の最高クロック向上と省エネ発熱抑制を両立"},{label:"実機・2026学会諸元",line1:"応力 ±1.5〜2.5 GPa / 活性ドーパント >10²¹ cm⁻³",line2:"ミリ秒〜ナノ秒レーザーアニール（LSA）結晶活性化"}]});case"xv2_mol_silicide_contact":return o({badge:"X2-17",zone:"feol",nodeTag:"2nm MOL · WRAP-AROUND",title:"MOL極低抵抗「ラップアラウンド TiSi₂ / NiPtSi シリサイド＆Co/Wコンタクト」",analogy:"上面だけでなく結晶の左右側面まで金属でぐるっと包み込み、出口の詰まり抵抗を1/3へ",metric:"接触抵抗 ρ_c < 1×10⁻⁹ Ω·cm²",scaleLabel:"SILICIDE WRAP: 3-SIDED",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
          <!-- Left: Top-Only Planar Contact (BAD) -->
          ${h(74,84,198,"× 従来上面コンタクト：面積不足",!1)}
          <rect x="130" y="120" width="86" height="44" rx="3" fill="url(#${e}_ru)"/>
          <rect x="136" y="164" width="74" height="8" fill="#dc2626"/>
          <polygon points="122,172 224,172 240,210 224,248 122,248 106,210" fill="url(#${e}_emerald)"/>
          <text x="173" y="214" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">S/D Epi</text>
          <text x="173" y="266" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">上面1面しか触れず抵抗が支配的!</text>

          <!-- Right: Wrap-Around 3-Sided Silicide + Co/W Trench Contact (GOOD) -->
          ${h(298,84,240,"○ ラップアラウンド・シリサイド（面積2.8×）",!0)}
          <!-- Co/W Trench Metal wrapping all 3 faces -->
          <path d="M 332 120 L 504 120 L 504 236 L 478 236 L 478 170 L 358 170 L 358 236 L 332 236 Z" fill="url(#${e}_ru)" stroke="#334155" stroke-width="1.3"/>
          <text x="418" y="146" text-anchor="middle" font-size="9.6" font-weight="900" fill="#0f172a">Co / W / Mo トレンチコンタクト</text>
          <!-- Glowing TiSi2 / NiPtSi Silicide Wrap Halo -->
          <polygon points="360,168 476,168 492,208 476,248 360,248 344,208" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.4"/>
          <polygon points="370,178 466,178 478,208 466,238 370,238 358,208" fill="url(#${e}_emerald)"/>
          <text x="418" y="212" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">S/D Epi結晶</text>
          <!-- Current Arrows entering from Top, Left, Right! -->
          <line x1="418" y1="154" x2="418" y2="178" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="342" y1="208" x2="366" y2="208" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="494" y1="208" x2="470" y2="208" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>

          <!-- Right Panel: Parasitic Resistance Pie/Bar -->
          <rect x="556" y="92" width="138" height="174" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="625" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">2nm R_on 内訳改善</text>
          <text x="566" y="136" font-size="8.0" font-weight="700" fill="#dc2626">上面のみ: R_c 55%</text>
          <rect x="566" y="142" width="116" height="16" rx="3" fill="#ef4444"/>
          <text x="566" y="178" font-size="8.0" font-weight="800" fill="#059669">全周ラップ: R_c 22%!</text>
          <rect x="566" y="184" width="48" height="16" rx="3" fill="#059669"/>
          ${l(564,210,122,48,"比接触抵抗率 ρ_c","< 10⁻⁹ Ω·cm²","ショットキー障壁低減","#0284c7")}

          ${r(358,200,96,308,1,"極薄 TiSi₂ / NiPtSi シリサイド膜","側面まで包み込み接触面積 2.8倍","#d97706","start")}
          ${r(492,144,376,308,2,"低抵抗Co/Moボトムアップ充填","2nm最大のボトルネックR_csdを突破","#475569","start")}
        `,cards:[{label:"構造・メカニズム",line1:"S/Dエピの上面＋両側面をTiSi₂/NiPtSiで3面ラップ",line2:"高導電Co/W/Moトレンチ金属でV字・側面同時接続"},{label:"撮影・画質への恩恵",line1:"2nmで最大の速度阻害要因となる寄生接触抵抗を半減以下",line2:"高周波ISPパイプラインのスイッチング遅延を大幅短縮"},{label:"実機・2026学会諸元",line1:"比接触抵抗率 ρ_c < 1×10⁻⁹ Ω·cm²（接触面積 2.5–3×）",line2:"TSMC N2/A16・IBM・AMAT 2nm MOL標準コンタクト構造"}]});case"xv2_monolithic_cfet":return o({badge:"X2-18",zone:"feol",nodeTag:"POST-A14 · 45nm CFET",title:"次世代究極トランジスタ「モノリシックCFET（nMOSをpMOS真上へ2階建て積層）」",analogy:"横並びだったnMOSとpMOSを2階建てアパートに縦積みし、インバータ面積を一気に約半分へ",metric:"セル面積 約 −40〜50%",scaleLabel:"CFET CPP: 45–48 nm (2-STORY)",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Left: 2D Side-by-Side GAA Inverter -->
          ${h(72,84,188,"現行2nm GAA（平屋・横並び）",!1)}
          <rect x="82" y="142" width="76" height="84" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <text x="120" y="188" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fff">nMOS</text>
          <rect x="174" y="142" width="76" height="84" rx="6" fill="url(#${e}_sige)" stroke="#9f1239"/>
          <text x="212" y="188" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fff">pMOS</text>
          ${S(82,244,250,244,"横幅 2W + 分離幅","#dc2626")}
          <text x="166" y="272" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">p-n分離スペースが面積の半分を消費</text>

          <path d="M 268 184 L 298 184" stroke="#7c3aed" stroke-width="3" marker-end="url(#${e}_arr_dark)"/>

          <!-- Right: Monolithic 2-Story CFET -->
          ${h(308,84,214,"モノリシックCFET（2階建て縦積み）",!0)}
          <!-- Upper Floor: nMOS 2-sheet -->
          <rect x="348" y="114" width="134" height="58" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
          <rect x="364" y="126" width="102" height="11" rx="2" fill="#e0f2fe"/>
          <rect x="364" y="146" width="102" height="11" rx="2" fill="#e0f2fe"/>
          <text x="415" y="168" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">2階：上層 nMOS (Si)</text>

          <!-- Middle Dielectric Isolation (MDI) -->
          <rect x="336" y="174" width="158" height="14" rx="3" fill="url(#${e}_gold)"/>
          <text x="415" y="184" text-anchor="middle" font-size="7.8" font-weight="900" fill="#713f12">中間誘電体分離層 (MDI)</text>

          <!-- Lower Floor: pMOS 2-sheet -->
          <rect x="348" y="190" width="134" height="58" rx="6" fill="url(#${e}_sige)" stroke="#9f1239" stroke-width="1.3"/>
          <rect x="364" y="202" width="102" height="11" rx="2" fill="#ffe4e6"/>
          <rect x="364" y="222" width="102" height="11" rx="2" fill="#ffe4e6"/>
          <text x="415" y="244" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">1階：下層 pMOS (SiGe)</text>

          <!-- Dual-WFM Vertical Shared Gate Spine -->
          <rect x="328" y="116" width="14" height="130" rx="3" fill="url(#${e}_hfo2)"/>
          <!-- Backside Power Direct Feed into Lower pMOS -->
          <rect x="348" y="252" width="134" height="16" rx="3" fill="url(#${e}_cu)"/>
          <text x="415" y="263" text-anchor="middle" font-size="7.8" font-weight="900" fill="#fff">裏面電源 BSPDN 直結</text>

          ${S(348,280,482,280,"面積ほぼ半減!","#059669")}

          <!-- Far Right KPIs -->
          ${l(542,102,150,72,"インバータ面積削減","−40 〜 −50%","3T〜4T超低セル高へ","#7c3aed")}
          ${l(542,188,150,72,"2026最新実証ピッチ","45 nm CPP","Intel / TSMC / imec","#0284c7")}

          ${r(335,178,92,314,1,"上下デュアルWFM共通ゲート","1本の縦ゲートでn/pを同時駆動","#7c3aed","start")}
          ${r(482,258,376,314,2,"表裏同時配線（前：信号／裏：電源）","CFETで初めて真価を発揮するBSPDN","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"単一エピ積層からMDI絶縁を挟みnMOS/pMOSを垂直積層",line2:"p-n分離距離をゼロ化し標準セル高を3T〜4T級へ極小化"},{label:"撮影・画質への恩恵",line1:"将来のαフラッグシップへ数倍規模のAI-NPUとキャッシュ搭載",line2:"オンチップ動画生成補正・超高速RAW認識の礎となる次世代構造"},{label:"実機・2026学会諸元",line1:"ゲートピッチ 45–48 nm（VLSI 2026 / IEDM 2025実証）",line2:"A10〜A7世代（2030年前後）の本命ポストGAAアーキテクチャ"}]});case"xv2_xbit_sram_cell":return o({badge:"X2-19",zone:"isp_mem",nodeTag:"ISSCC 2026 · 38.1 Mb/mm²",title:"ISSCC 2026「xBIT 10Tロジック型SRAM ＆ 2nm 38.1 Mb/mm² 超高密度キャッシュ」",analogy:"演算回路のすぐ隣に超高密度メモリの本棚を敷き詰め、外部DRAMへ取りに行くムダを根絶",metric:"38.1 Mb/mm² / 0.0175 μm²",scaleLabel:"2nm HD 6T: 0.021 → 0.0175 μm²",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Left: 10T xBIT / 6T Bitcell Schematic Layout -->
          <rect x="74" y="88" width="320" height="194" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="234" y="107" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1e3a8a">2nm GAA 超高密度SRAM ＆ 10Tデュアルポート分離読出</text>

          <!-- Cross-Coupled 6T Core Latch -->
          <rect x="128" y="124" width="212" height="84" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
          <rect x="144" y="138" width="76" height="56" rx="5" fill="url(#${e}_blue)"/>
          <text x="182" y="164" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">INV-L (Q)</text>
          <text x="182" y="180" text-anchor="middle" font-size="7.6" fill="#dbeafe">狭幅15nm GAA</text>

          <rect x="248" y="138" width="76" height="56" rx="5" fill="url(#${e}_cyan)"/>
          <text x="286" y="164" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">INV-R (QB)</text>
          <text x="286" y="180" text-anchor="middle" font-size="7.6" fill="#e0f2fe">狭幅15nm GAA</text>
          <line x1="220" y1="154" x2="248" y2="178" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="220" y1="178" x2="248" y2="154" stroke="#0f172a" stroke-width="1.6"/>

          <!-- Dedicated 4T Decoupled Read Buffer (xBIT 10T -> Zero Read Disturb!) -->
          <rect x="128" y="218" width="212" height="48" rx="7" fill="url(#${e}_emerald)" stroke="#059669"/>
          <text x="234" y="238" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">専用 4T 読出ポート（xBIT 10T構成）</text>
          <text x="234" y="254" text-anchor="middle" font-size="8.0" fill="#d1fae5">記憶ノードへ干渉ゼロ → 超低Vmin動作!</text>

          <!-- Bitline Rails Left & Right -->
          <line x1="98" y1="118" x2="98" y2="270" stroke="#ea580c" stroke-width="3"/>
          <text x="98" y="278" text-anchor="middle" font-size="7.8" font-weight="900" fill="#9a3412">BL</text>
          <line x1="368" y1="118" x2="368" y2="270" stroke="#ea580c" stroke-width="3"/>
          <text x="368" y="278" text-anchor="middle" font-size="7.8" font-weight="900" fill="#9a3412">BLB</text>

          <!-- Right Panel: SRAM Density Progression -->
          <rect x="412" y="88" width="280" height="194" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="552" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">SRAM マクロ密度の世代ブレイクスルー</text>
          ${[{y:126,w:146,l:"5nm / 3nm FinFET 停滞期",v:"~31.8 Mb/mm²",c:"#94a3b8"},{y:170,w:196,l:"TSMC N2 / Intel 18A GAA",v:"38.1 Mb/mm²",c:"#2563eb"},{y:214,w:236,l:"ISSCC 2026 xBIT / A14世代",v:"&lt;0.017 μm²/bit",c:"#059669"}].map(t=>`
            <text x="426" y="${t.y}" font-size="8.4" font-weight="800" fill="#334155">${t.l}</text>
            <rect x="426" y="${t.y+6}" width="${t.w}" height="18" rx="4" fill="${t.c}"/>
            <text x="${432+t.w*.5}" y="${t.y+18.5}" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">${t.v}</text>
          `).join("")}

          ${r(234,242,92,314,1,"リードディスターブ完全解消","低電圧でもデータ化けなし＆高速読出","#059669","start")}
          ${r(540,184,376,314,2,"NanoFlex狭幅シート＋DTCO","NPU直近へ数十MB級SRAMを搭載可能","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"2nm GAA狭幅シート＋専用読出ポートで低Vmin安定化",line2:"周辺回路DTCO圧縮により38.1 Mb/mm²の超高密度達成"},{label:"撮影・画質への恩恵",line1:"AI認識モデルの重みを外部DRAMへ取りに行かず省エネ推論",line2:"高解像度デモザイク用ラインバッファを大容量オンダイ格納"},{label:"実機・2026学会諸元",line1:"TSMC N2 38.1 Mb/mm² / ISSCC 2026 MediaTek xBIT",line2:"セル面積 0.021 → 0.0175 μm²（A14で<0.017 μm²へ）"}]});case"xv2_npu_systolic_mac":return o({badge:"X2-20",zone:"isp_mem",nodeTag:"BIONZ XR2 · AI NPU",title:"BIONZ XR2統合AI処理ユニット「INT4/INT8/FP8 シストリックMAC＆ゼロスキップ」",analogy:"数千個の掛け算器が心臓の鼓動のようにデータをリレーし、0の計算は自動スキップして超省エネ",metric:"INT4/FP8 / ゼロスキップ -60%",scaleLabel:"SYSTOLIC PE ARRAY: 64×64+",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Left: 4x4 Systolic MAC PE Array with Zero-Skip Highlighting -->
          <rect x="116" y="102" width="236" height="170" rx="10" fill="#0f172a" stroke="#a78bfa" stroke-width="1.5"/>
          <text x="234" y="120" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ddd6fe">シストリック積和演算（MAC）アレイ</text>
          ${Array.from({length:4},(t,i)=>Array.from({length:4},(f,a)=>{const x=132+a*52,d=130+i*33,s=i===1&&a===2||i===2&&a===0||i===3&&a===3;return`
                <rect x="${x}" y="${d}" width="44" height="26" rx="4" fill="${s?"#1e293b":"url(#"+e+"_hfo2)"}" stroke="${s?"#475569":"#c4b5fd"}" stroke-dasharray="${s?"3 2":"none"}"/>
                <text x="${x+22}" y="${d+16}" text-anchor="middle" font-size="7.8" font-weight="900" fill="${s?"#64748b":"#ffffff"}">${s?"SKIP 0":"MAC"}</text>
              `}).join("")).join("")}

          <!-- Input Activations from Left -->
          ${[143,176,209,242].map((t,i)=>`
            <line x1="74" y1="${t}" x2="116" y2="${t}" stroke="#38bdf8" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
            <text x="72" y="${t+3}" text-anchor="end" font-size="7.6" font-weight="800" fill="#0369a1">A${i}</text>
          `).join("")}

          <!-- Weights from Top -->
          ${[154,206,258,310].map((t,i)=>`
            <line x1="${t}" y1="78" x2="${t}" y2="102" stroke="#f59e0b" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
            <text x="${t}" y="75" text-anchor="middle" font-size="7.6" font-weight="800" fill="#b45309">W${i}</text>
          `).join("")}

          <!-- Right Panel: Mixed Precision + Zero-Skip Power Savings -->
          <rect x="378" y="92" width="314" height="184" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="535" y="112" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0f172a">混合精度量子化 ＆ ゼロスキップ省電力効果</text>
          ${[{y:128,t:"INT4（重み圧縮・高速骨格推論）",w:256,c:"#7c3aed",v:"4× TOPS/W"},{y:164,t:"INT8 / FP8（瞳AF・AI-AWB精密推論）",w:196,c:"#2563eb",v:"2× TOPS/W"},{y:200,t:"スパース性ゼロスキップ（ReLU後0値遮断）",w:158,c:"#059669",v:"電力 −60%"}].map(t=>`
            <text x="392" y="${t.y}" font-size="8.4" font-weight="800" fill="#334155">${t.t}</text>
            <rect x="392" y="${t.y+5}" width="${t.w}" height="17" rx="4" fill="${t.c}"/>
            <text x="${398+t.w*.5}" y="${t.y+17}" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">${t.v}</text>
          `).join("")}
          <text x="535" y="264" text-anchor="middle" font-size="8.6" font-weight="800" fill="#5b21b6">従来別チップだったAIユニットをBIONZ XR2へ完全統合!</text>

          ${r(258,176,94,314,1,"ハードウェア・ゼロスキップ","乗数0のときフリップフロップ時計を即停止","#059669","start")}
          ${r(490,146,378,314,2,"同一ダイ内ISP直結AI推論","フレーム遅延ゼロで60Hz AF＆AI-AWB実行","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"2次元シストリックPE配列でSRAM読出回数を極小化",line2:"INT4/INT8/FP8混合精度とゼロ値クロックゲーティング搭載"},{label:"撮影・画質への恩恵",line1:"人物骨格・動物・鳥・昆虫・車両を毎秒60回リアルタイム認識",line2:"ワンチップ統合によりα7 Vの省電力とAF追従を同時向上"},{label:"実機・2026学会諸元",line1:"Sony α7 V（ILCE-7M5）/ FX5 搭載 BIONZ XR2 統合NPU",line2:"ゼロスキップ電力削減 最大−60%・Transformer対応"}]});case"xv2_ai_awb_spectral_dsp":return o({badge:"X2-21",zone:"isp_mem",nodeTag:"α7 V NEW · AI-AWB",title:"α7 V 新搭載「AIオートホワイトバランス（AI-AWB）ディープラーニング光源推定」",analogy:"画面の背景色に惑わされず「光源の種類」をAIが見抜き、人肌と白を常に正しく再現",metric:"混在光源推定 / 肌色忠実再現",scaleLabel:"SPECTRUM: 380–780 nm AI",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Left: Mixed Lighting Scene Analysis -->
          <rect x="74" y="88" width="232" height="186" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="1.4"/>
          <text x="190" y="106" text-anchor="middle" font-size="9.4" font-weight="800" fill="#6ee7b7">混在光源シーンのAIセマンティック分離</text>
          <!-- Warm Tungsten vs Cool Daylight + Green Foliage Trap -->
          <rect x="90" y="118" width="96" height="62" rx="6" fill="#f59e0b" fill-opacity="0.28" stroke="#f59e0b"/>
          <text x="138" y="144" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">室内電球</text>
          <text x="138" y="160" text-anchor="middle" font-size="8.0" fill="#fef3c7">2800K</text>
          <rect x="194" y="118" width="96" height="62" rx="6" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8"/>
          <text x="242" y="144" text-anchor="middle" font-size="8.6" font-weight="800" fill="#bae6fd">窓の日陰</text>
          <text x="242" y="160" text-anchor="middle" font-size="8.0" fill="#e0f2fe">7200K</text>
          <rect x="90" y="188" width="200" height="72" rx="6" fill="#059669" fill-opacity="0.28" stroke="#34d399"/>
          <circle cx="190" cy="218" r="18" fill="#fed7aa" stroke="#fb923c" stroke-width="1.6"/>
          <text x="190" y="221" text-anchor="middle" font-size="8.0" font-weight="900" fill="#7c2d12">人物肌</text>
          <text x="190" y="251" text-anchor="middle" font-size="8.2" font-weight="800" fill="#a7f3d0">一面緑の背景でも緑被り補正ミスゼロ!</text>

          <!-- Right: Spectral Estimation + Gain Matrix -->
          <rect x="326" y="88" width="366" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="509" y="108" text-anchor="middle" font-size="10.0" font-weight="800" fill="#0f172a">ディープラーニング光源分光推定 → R/G/B適応ゲイン</text>
          <!-- Spectral Curve -->
          <path d="M 352 214 Q 402 132 452 174 T 552 142 T 658 206" fill="none" stroke="url(#${e}_laser)" stroke-width="2.6"/>
          <line x1="348" y1="216" x2="668" y2="216" stroke="#64748b" stroke-width="1.2"/>
          <text x="364" y="230" font-size="7.8" font-weight="800" fill="#2563eb">450nm (B)</text>
          <text x="488" y="230" font-size="7.8" font-weight="800" fill="#059669">550nm (G)</text>
          <text x="616" y="230" font-size="7.8" font-weight="800" fill="#dc2626">650nm (R)</text>
          ${h(348,242,152,"従来AWB: 緑背景で赤被り",!1)}
          ${h(512,242,162,"AI-AWB: 物体と光源を分離",!0)}

          ${r(190,218,92,314,1,"被写体×光源マップ同時推論","人物肌・白服・空・植物をAI識別","#059669","start")}
          ${r(508,164,376,314,2,"LEDフリッカー・演色性変化も補償","AWB精度大幅向上（α7 V公式機能）","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"統合AI NPUがシーンの意味理解から光源色温度を直接推定",line2:"IRセンサー頼みでなく画面領域別の分光分布マップを生成"},{label:"撮影・画質への恩恵",line1:"木陰・夕陽・室内LED混在でも自然なスキントーンを即再現",line2:"RAW現像時のホワイトバランス手直し工数を劇的に削減"},{label:"実機・2026学会諸元",line1:"Sony α7 V（ILCE-7M5）BIONZ XR2 新搭載 AI-AWB",line2:"16-bitリニア空間での高精度3×3適応色変換行列連動"}]});case"xv2_demosaic_ring_buffer":return o({badge:"X2-22",zone:"isp_mem",nodeTag:"16-BIT ISP · 7K→4K",title:"16bitリニアRAW「方向適応デモザイク ＆ 7K→4Kオーバーサンプリング縮小」",analogy:"モザイク状の画素から輪郭の向きを読み取ってフルカラー化し、7Kの緻密情報を4Kへ凝縮",metric:"7K→4K 超解像 / 16bit内部演算",scaleLabel:"7008×4672 → 3840×2160",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- Step 1: Bayer RGGB Mosaic -->
          <rect x="74" y="96" width="126" height="126" rx="8" fill="#0f172a" stroke="#0284c7" stroke-width="1.3"/>
          <text x="137" y="114" text-anchor="middle" font-size="8.8" font-weight="800" fill="#bae6fd">① ベイヤーRAW入力</text>
          ${Array.from({length:4},(t,i)=>Array.from({length:4},(f,a)=>{const x=(i+a)%2===1?"#22c55e":i%2===0?"#ef4444":"#3b82f6",d=(i+a)%2===1?"G":i%2===0?"R":"B";return`<rect x="${92+a*23}" y="${124+i*22}" width="20" height="19" rx="2" fill="${x}"/>
                      <text x="${102+a*23}" y="${137+i*22}" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fff">${d}</text>`}).join("")).join("")}

          <path d="M 204 162 L 228 162" stroke="#0284c7" stroke-width="2.5" marker-end="url(#${e}_arr_blue)"/>

          <!-- Step 2: 5x5 / 7x7 Direction-Adaptive Demosaic Ring Buffer -->
          <rect x="234" y="96" width="186" height="126" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
          <text x="327" y="114" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">② 方向適応エッジ補間</text>
          <rect x="252" y="126" width="150" height="44" rx="5" fill="#eff6ff" stroke="#38bdf8"/>
          <line x1="266" y1="162" x2="388" y2="132" stroke="#0f172a" stroke-width="2.6"/>
          <line x1="266" y1="154" x2="388" y2="124" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="327" y="186" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">斜めエッジに沿い偽色・ジッパー抑止</text>
          <text x="327" y="204" text-anchor="middle" font-size="8.0" font-weight="700" fill="#059669">SRAMリングバッファ 7行同時保持</text>

          <path d="M 424 162 L 448 162" stroke="#0284c7" stroke-width="2.5" marker-end="url(#${e}_arr_blue)"/>

          <!-- Step 3: 7K -> 4K Polyphase Oversampling -->
          <rect x="454" y="96" width="236" height="126" rx="8" fill="url(#${e}_blue)" stroke="#1d4ed8" stroke-width="1.4"/>
          <text x="572" y="116" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">③ 7K→4K ポリフェーズ縮小フィルタ</text>
          <rect x="470" y="128" width="84" height="58" rx="5" fill="#ffffff" fill-opacity="0.18" stroke="#93c5fd"/>
          <text x="512" y="154" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">7K (33MP)</text>
          <text x="512" y="170" text-anchor="middle" font-size="7.8" fill="#dbeafe">全画素読出</text>
          <path d="M 558 157 L 584 157" stroke="#fde047" stroke-width="2.6" marker-end="url(#${e}_arr_gold)"/>
          <rect x="590" y="136" width="84" height="44" rx="5" fill="#059669" stroke="#6ee7b7"/>
          <text x="632" y="156" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">4K 60p</text>
          <text x="632" y="170" text-anchor="middle" font-size="7.6" fill="#d1fae5">モアレ皆無!</text>
          <text x="572" y="206" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fef08a">約2.4倍の情報量を凝縮 → 圧倒的先鋭感</text>

          <!-- Bottom Telemetry Bar -->
          ${l(86,240,184,52,"内部演算ビット深度","16-bit Linear","丸め誤差・階調飛びゼロ","#0284c7")}
          ${l(292,240,184,52,"オーバーサンプリング比","7K → 4K (2.4×)","フルサイズ全画素読出","#059669")}
          ${l(498,240,184,52,"モアレ・偽色抑圧","多相Lanczos係数列","繊細な布地・建築に強い","#7c3aed")}
          ${r(327,222,120,320,1,"ラインバッファ直結ストリーム処理","DRAM往復を排し超低遅延","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"SRAMリングバッファで7×7近傍の方向勾配を解析し補間",line2:"7K全画素から多相ポリフェーズフィルタで4Kへ高品位縮小"},{label:"撮影・画質への恩恵",line1:"画素間引きなしでモアレ・ジャギー皆無の極上4K 60p映像",line2:"16bitリニア内部演算により暗部から明部まで極滑らか"},{label:"実機・2026学会諸元",line1:"Sony α7 V 7Kオーバーサンプリング フルサイズ4K 60p対応",line2:"演算精度 16-bitリニア・ライン単位ゼロ遅延パイプライン"}]});case"xv2_ibis_kalman_accelerator":return o({badge:"X2-23",zone:"isp_mem",nodeTag:"IBIS · 7.5–8.5 STOPS",title:"最大8.5段手ブレ補正対応「6軸ジャイロ＋映像オプティカルフロー融合カルマン演算器」",analogy:"角速度ジャイロの高速予測と映像のズレ解析を合体させ、1画素単位でブレを打ち消す頭脳",metric:"7.5–8.5段補正 / 1000Hz制御",scaleLabel:"SERVO LOOP: 1 kHz KALMAN",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
          <!-- Left Two Sensor Inputs -->
          <rect x="74" y="96" width="166" height="68" rx="8" fill="url(#${e}_cu)"/>
          <text x="157" y="120" text-anchor="middle" font-size="9.8" font-weight="900" fill="#fff">① 6軸ジャイロ / IMU</text>
          <text x="157" y="138" text-anchor="middle" font-size="8.2" fill="#ffedd5">Yaw/Pitch/Roll + X/Y/Z</text>
          <text x="157" y="152" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fef08a">高周波ブレを1kHz捕捉</text>

          <rect x="74" y="182" width="166" height="68" rx="8" fill="url(#${e}_cyan)"/>
          <text x="157" y="206" text-anchor="middle" font-size="9.8" font-weight="900" fill="#fff">② 映像オプティカルフロー</text>
          <text x="157" y="224" text-anchor="middle" font-size="8.2" fill="#e0f2fe">特徴点移動ベクトル解析</text>
          <text x="157" y="238" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fef08a">低周波ドリフト誤差を0化</text>

          <!-- Converging Arrows into Kalman Filter Core -->
          <path d="M 240 130 L 284 166" stroke="#ea580c" stroke-width="2.4" marker-end="url(#${e}_arr_gold)"/>
          <path d="M 240 216 L 284 182" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${e}_arr_blue)"/>

          <!-- Center: Dedicated Kalman Filter Fusion Engine -->
          <rect x="290" y="114" width="184" height="122" rx="10" fill="#0f172a" stroke="#f97316" stroke-width="1.8"/>
          <text x="382" y="138" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fdba74">専用カルマンフィルタ</text>
          <text x="382" y="156" text-anchor="middle" font-size="8.6" font-weight="700" fill="#e2e8f0">状態予測 x̂(k|k−1)</text>
          <text x="382" y="174" text-anchor="middle" font-size="8.6" font-weight="700" fill="#38bdf8">＋ 観測更新 K_k·(z − Hx̂)</text>
          <rect x="308" y="188" width="148" height="34" rx="5" fill="#ea580c" fill-opacity="0.25" stroke="#f97316"/>
          <text x="382" y="203" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fed7aa">ボディIBIS ＋ レンズOSS</text>
          <text x="382" y="216" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">協調制御指令を瞬時算出</text>

          <!-- Right: Dual Actuator Outputs -->
          <path d="M 474 152 L 512 132" stroke="#059669" stroke-width="2.4" marker-end="url(#${e}_arr_green)"/>
          <path d="M 474 198 L 512 218" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#${e}_arr_dark)"/>

          <rect x="518" y="96" width="174" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
          <text x="605" y="120" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">5軸センサーシフト駆動</text>
          <text x="605" y="138" text-anchor="middle" font-size="8.2" font-weight="700" fill="#047857">1画素精度の磁気浮上制御</text>
          <text x="605" y="153" text-anchor="middle" font-size="8.4" font-weight="900" fill="#059669">中央 7.5〜8.5段補正!</text>

          <rect x="518" y="182" width="174" height="68" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
          <text x="605" y="206" text-anchor="middle" font-size="9.6" font-weight="900" fill="#4c1d95">レンズOSS＆電子補正連動</text>
          <text x="605" y="224" text-anchor="middle" font-size="8.2" font-weight="700" fill="#5b21b6">超望遠角度ブレを最適分担</text>
          <text x="605" y="239" text-anchor="middle" font-size="8.4" font-weight="900" fill="#7c3aed">ダイナミックアクティブ対応</text>

          ${r(382,236,98,308,1,"ジャイロ＋映像の相補融合","手持ちスローシャッターでドリフトゼロ","#ea580c","start")}
          ${r(605,164,386,308,2,"周辺ブレまで抑える協調制御","α7 V 7.5段 / α1 II・α7R VI 8.5段級","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"1kHzジャイロ信号と映像動きベクトルをカルマン最適融合",line2:"ボディ5軸IBISとレンズOSSの補正配分をリアルタイム制御"},{label:"撮影・画質への恩恵",line1:"三脚なしの夜景1秒手持ち撮影や歩き撮り動画がピタリ静止",line2:"周辺部の回転・パース歪みブレまで徹底的に抑制"},{label:"実機・2026学会諸元",line1:"α7 V 中央7.5段 / フラッグシップ機 最大8.5段協調補正",line2:"専用ハードウェア行列演算器・1000Hz低遅延ループ"}]});case"xv2_c2pa_puf_ecdsa_core":return o({badge:"X2-24",zone:"isp_mem",nodeTag:"C2PA · ROOT OF TRUST",title:"ソニー真正性ソリューション（C2PA）専用 SRAM-PUF鍵生成＆ECDSA署名コア",analogy:"チップ固有の指紋(PUF)から複製不能な鍵を生み出し、撮影瞬間に写真の出生証明書を刻印",metric:"C2PA / ECDSA P-384 + SHA-384",scaleLabel:"HARDWARE ROOT OF TRUST",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- Step 1: SRAM-PUF Silicon Fingerprint -->
          <rect x="74" y="96" width="174" height="154" rx="9" fill="#0f172a" stroke="#eab308" stroke-width="1.5"/>
          <text x="161" y="116" text-anchor="middle" font-size="9.4" font-weight="900" fill="#fde047">① SRAM-PUF 物理指紋</text>
          ${Array.from({length:4},(t,i)=>Array.from({length:6},(f,a)=>{const x=(i*7+a*3)%2===0?1:0;return`<rect x="${92+a*23}" y="${128+i*22}" width="19" height="18" rx="3" fill="${x?"#eab308":"#1e293b"}" stroke="#475569"/>
                      <text x="${101.5+a*23}" y="${140+i*22}" text-anchor="middle" font-size="8.0" font-weight="900" fill="${x?"#0f172a":"#64748b"}">${x}</text>`}).join("")).join("")}
          <text x="161" y="236" text-anchor="middle" font-size="8.0" font-weight="700" fill="#fef08a">原子ばらつき＝複製不可能鍵</text>

          <path d="M 248 172 L 278 172" stroke="#eab308" stroke-width="2.6" marker-end="url(#${e}_arr_gold)"/>

          <!-- Step 2: Isolated Crypto Enclave -->
          <rect x="284" y="96" width="204" height="154" rx="9" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
          <text x="386" y="116" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0369a1">② 隔離ハードウェア署名核</text>
          <rect x="300" y="128" width="172" height="36" rx="6" fill="url(#${e}_cyan)"/>
          <text x="386" y="150" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">SHA-384 画素ハッシュ算出</text>
          <rect x="300" y="174" width="172" height="36" rx="6" fill="url(#${e}_gold)"/>
          <text x="386" y="196" text-anchor="middle" font-size="9.2" font-weight="900" fill="#713f12">ECDSA P-384 秘密鍵電子署名</text>
          <text x="386" y="234" text-anchor="middle" font-size="8.0" font-weight="800" fill="#dc2626">秘密鍵は一度も外部バスへ出ない!</text>

          <path d="M 488 172 L 518 172" stroke="#059669" stroke-width="2.6" marker-end="url(#${e}_arr_green)"/>

          <!-- Step 3: C2PA Verified Output -->
          <rect x="524" y="96" width="168" height="154" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
          <text x="608" y="118" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">③ C2PA 真贋証明</text>
          <circle cx="608" cy="158" r="24" fill="#059669"/>
          <text x="608" y="164" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">CR</text>
          <text x="608" y="202" text-anchor="middle" font-size="8.6" font-weight="800" fill="#047857">3D深度マップ＋撮影時刻</text>
          <text x="608" y="218" text-anchor="middle" font-size="8.6" font-weight="800" fill="#047857">JPEG / RAW リアルタイム刻印</text>
          <text x="608" y="236" text-anchor="middle" font-size="8.0" font-weight="700" fill="#065f46">生成AI偽造を即座に見破る!</text>

          ${r(161,224,92,308,1,"メモリに鍵を保存しないPUF","電源OFFで鍵消滅・解析攻撃を無効化","#d97706","start")}
          ${r(386,210,366,308,2,"30fps連写にも追従する専用演算器","全コマへ瞬時にC2PAマニフェスト埋込","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"2nm SRAM起動ばらつき（PUF）からチップ固有鍵を動的復元",line2:"隔離暗号核がSHA-384＋ECDSA P-384署名を高速実行"},{label:"撮影・画質への恩恵",line1:"シャッター瞬間に「実写の本物証明（C2PA）」を自動付与",line2:"生成AIディープフェイク時代の報道・プロ業務信頼を確立"},{label:"実機・2026学会諸元",line1:"Sony Camera Authenticity Solution / C2PA 2.x準拠",line2:"3D深度情報＋X.509証明書をRAW/JPEGへリアルタイム署名"}]});case"xv2_bpr_buried_rail":return o({badge:"X2-25",zone:"bspdn_cool",nodeTag:"BSPDN · BURIED RAIL",title:"トランジスタ地下埋設「ベリード・パワーレール（BPR：STI内部Ru電源レール）」",analogy:"地上の狭い道路を占領していた太い水道管を地下の溝へ埋め、地上の配線空間を劇的解放",metric:"セル高 −15〜20% / IR激減",scaleLabel:"BPR DEPTH: ~100 nm IN STI",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Cross-section of GAA Cells with Buried Power Rails inside Shallow Trench Isolation (STI) -->
          <rect x="74" y="88" width="440" height="196" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.3"/>
          <text x="294" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">STI浅溝分離の地下へ埋設されたルテニウム電源レール（BPR）</text>

          <!-- Frontside M0 Signal-Only Tracks -->
          <rect x="92" y="116" width="404" height="22" rx="3" fill="#e0f2fe" stroke="#38bdf8"/>
          ${[112,162,212,262,312,362,412,462].map(t=>`<rect x="${t}" y="121" width="24" height="12" rx="2" fill="url(#${e}_cyan)"/>`).join("")}
          <text x="294" y="149" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">表面M0は信号線100%専用化（電源線の邪魔ゼロ！）</text>

          <!-- Active GAA Transistors sitting above STI -->
          ${[160,326].map((t,i)=>`
            <rect x="${t}" y="158" width="102" height="50" rx="5" fill="${i===0?"url(#"+e+"_blue)":"url(#"+e+"_sige)"}" stroke="#0f172a"/>
            <text x="${t+51}" y="186" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">${i===0?"nMOS GAA":"pMOS GAA"}</text>
          `).join("")}

          <!-- STI Oxide Trench + Buried Ruthenium Power Rails (VDD / VSS) -->
          <rect x="92" y="208" width="404" height="62" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          <!-- 3 Deep BPR Rails embedded in STI -->
          ${[{x:112,t:"VSS",c:"#0284c7"},{x:278,t:"VDD",c:"#d97706"},{x:444,t:"VSS",c:"#0284c7"}].map(t=>`
            <rect x="${t.x}" y="198" width="32" height="58" rx="4" fill="${t.c}" stroke="#ffffff" stroke-width="1.3"/>
            <text x="${t.x+16}" y="232" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">${t.t}</text>
            <rect x="${t.x+10}" y="256" width="12" height="20" fill="url(#${e}_gold)"/>
          `).join("")}

          <!-- Right Panel: Benefits -->
          ${l(534,96,158,72,"標準セル面積縮小","−15 〜 −20%","M0電源トラック2本撤去","#d97706")}
          ${l(534,182,158,72,"BPR抵抗低減","約 1/5（極太埋設）","深さ方向へ断面積確保","#059669")}

          ${r(294,224,94,314,1,"STI絶縁溝内のRu/W埋設レール","高温FEOL工程に耐える高融点金属","#d97706","start")}
          ${r(294,266,376,314,2,"裏面nTSV着地ターゲット","裏面電源網（BM0）から直結給電","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"浅溝分離（STI）の地下へ縦長断面のRu/W電源線を埋設",line2:"裏面nTSVで裏面電源グリッドと直結し局所IR降下を抑制"},{label:"撮影・画質への恩恵",line1:"表面配線の渋滞解消によりISP論理密度と最大周波数を向上",line2:"電源配線の抵抗損失が減り連写時の電圧安定性が劇的改善"},{label:"実機・2026学会諸元",line1:"imec先駆BSPDN基礎構造・セル高 −15〜20%縮小",line2:"耐熱Ru/W埋設レール＋裏面nTSVランディング構造"}]});case"xv2_a16_spr_vb_contact":return o({badge:"X2-26",zone:"bspdn_cool",nodeTag:"TSMC A16 · VLSI 2026 T1.5",title:"TSMC A16「Super Power Rail（SPR）裏面直接S/D垂直コンタクト（VB）」",analogy:"BPRすら省き、ウェハー裏面からトランジスタの足元(S/D)へ電気を一直線に直刺し給電",metric:"速度 +8–10% / 電力 -15–20%",scaleLabel:"DIRECT BACKSIDE CONTACT (VB)",accent:"#f59e0b",accentSoft:"#fffbeb",art:e=>`
          <!-- Full Vertical Architecture: Frontside Signal Only + GAA + Direct VB -> Backside BM0 -->
          <rect x="74" y="86" width="414" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="281" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">表面 BEOL（100% 超高速信号配線専用 · 電源混雑ゼロ）</text>

          <!-- GAA Transistor Active Layer -->
          <rect x="74" y="130" width="414" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
          <polygon points="104,142 158,142 172,164 158,186 104,186 90,164" fill="url(#${e}_emerald)"/>
          <polygon points="404,142 458,142 472,164 458,186 404,186 390,164" fill="url(#${e}_emerald)"/>
          <text x="131" y="168" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">Source Epi</text>
          <text x="431" y="168" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">Drain Epi</text>
          <rect x="236" y="136" width="90" height="56" rx="4" fill="url(#${e}_gold)"/>
          ${[146,160,174].map(t=>`<rect x="172" y="${t}" width="218" height="8" rx="2" fill="url(#${e}_cyan)"/>`).join("")}

          <!-- Thinned 300nm Silicon + Direct Backside Via (VB) stabbing STRAIGHT into Source/Drain! -->
          <rect x="74" y="198" width="414" height="44" fill="url(#${e}_si)"/>
          <text x="281" y="224" text-anchor="middle" font-size="8.8" font-weight="700" fill="#94a3b8">極薄化シリコン基板（~300 nm）</text>
          <!-- Direct VB Contacts piercing straight into S/D underside -->
          <rect x="119" y="186" width="24" height="58" rx="3" fill="url(#${e}_gold)" stroke="#ffffff" stroke-width="1.3"/>
          <rect x="419" y="186" width="24" height="58" rx="3" fill="url(#${e}_gold)" stroke="#ffffff" stroke-width="1.3"/>
          <line x1="131" y1="242" x2="131" y2="190" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>
          <line x1="431" y1="242" x2="431" y2="190" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>

          <!-- Heavy Backside Metal Grid BM0 -->
          <rect x="74" y="242" width="414" height="36" rx="5" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1.4"/>
          <text x="281" y="264" text-anchor="middle" font-size="10.0" font-weight="900" fill="#ffffff">TSMC A16 Super Power Rail（裏面極太電源網 BM0–BM4）</text>

          <!-- Right Panel: VLSI 2026 T1.5 PPA Uplift vs N2P -->
          ${l(508,92,184,58,"A16 vs N2P 速度向上","+8 〜 +10%","同一消費電力あたり","#f59e0b")}
          ${l(508,160,184,58,"A16 vs N2P 消費電力","−15 〜 −20%","同一動作速度あたり","#059669")}
          ${l(508,228,184,58,"チップ密度向上","最大 1.10×","ゲート密度維持＆柔軟配置","#0284c7")}

          ${r(131,214,92,314,1,"裏面直接コンタクト VB","表面M0もBPRも迂回しない最短距離給電","#d97706","start")}
          ${r(281,108,376,314,2,"表面信号ルーティング解放","HPC・AIカメラSoCの配線遅延激減","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"裏面電源網から直接S/Dエピ底面へ垂直コンタクトVB直結",line2:"BPR用のセル間拡張や表面電源ダウンビアを完全に撤廃"},{label:"撮影・画質への恩恵",line1:"N2P比でさらに消費電力を15–20%削減しつつ動作高速化",line2:"高負荷8K/4K120p＋AI処理時のIRドロップを根底から払拭"},{label:"実機・2026学会諸元",line1:"TSMC A16（VLSI 2026 Paper T1.5・2026年末生産準備）",line2:"速度+8–10% / 電力−15–20% / 密度最大1.10×（vs N2P）"}]});case"xv2_backside_pdn_grid":return o({badge:"X2-27",zone:"bspdn_cool",nodeTag:"BSPDN · BM0–BM4 GRID",title:"ウェハー裏面「極低抵抗・極太バックサイド電源グリッド（BM0–BM4）」",analogy:"微細配線に遠慮せず裏側へ極太の銅ハイウェイを4段張り巡らせ、電圧降下を1/10へ抑え込む",metric:"動的電圧ドロップ 1/10!",scaleLabel:"BM0–BM4: 10× THICKER CU",accent:"#b45309",accentSoft:"#fffbeb",art:e=>`
          <!-- Inverted Power Delivery Pyramid: Thick BM4 -> BM3 -> BM2 -> BM1 -> BM0 -> nTSV -->
          <rect x="74" y="88" width="420" height="194" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.3"/>
          <text x="284" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">ウェハー裏面 4層極太電源メッシュ（表面の10倍以上の断面積）</text>

          <!-- Top: GAA Active Layer receiving uniform voltage -->
          <rect x="96" y="116" width="376" height="24" rx="4" fill="url(#${e}_cyan)"/>
          <text x="284" y="132" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">GAA トランジスタ層（全面へ均一 0.72V ±1% 供給!）</text>

          <!-- Upward nTSV Array -->
          ${Array.from({length:9},(t,i)=>`<rect x="${112+i*42}" y="140" width="8" height="22" fill="url(#${e}_gold)"/>`).join("")}

          <!-- BM0 / BM1 Fine Backside Rails -->
          <rect x="96" y="162" width="376" height="18" rx="2" fill="url(#${e}_ru)"/>
          <text x="284" y="174" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">BM0 / BM1：セル列直下ローカル給電メッシュ（Ru / Cu）</text>

          <!-- BM2 / BM3 Medium Backside Power Mesh -->
          <rect x="96" y="188" width="376" height="28" rx="3" fill="url(#${e}_cu)"/>
          <text x="284" y="206" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">BM2 / BM3：直交大電流メッシュ（抵抗 1/10）</text>

          <!-- BM4 Ultra-Thick Global Power Trunk + C4 Bumps -->
          <rect x="96" y="224" width="376" height="38" rx="4" fill="#9a3412" stroke="#fb923c" stroke-width="1.4"/>
          <text x="284" y="247" text-anchor="middle" font-size="10.0" font-weight="900" fill="#fef08a">BM4：極厚銅トランク ＆ パッケージC4バンプ直結</text>

          <!-- Right Panel: IR Drop Comparison -->
          <rect x="512" y="88" width="180" height="194" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="602" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">動的電圧ドロップ比較</text>
          <text x="524" y="132" font-size="8.2" font-weight="700" fill="#dc2626">従来表面FSPDN (15層経由)</text>
          <rect x="524" y="138" width="150" height="18" rx="4" fill="#ef4444"/>
          <text x="599" y="151" text-anchor="middle" font-size="8.4" font-weight="900" fill="#fff">ΔV = ~100 mV</text>

          <text x="524" y="182" font-size="8.2" font-weight="800" fill="#059669">BSPDN裏面直結 (BM0–4)</text>
          <rect x="524" y="188" width="34" height="18" rx="4" fill="#059669"/>
          <text x="566" y="201" font-size="9.4" font-weight="900" fill="#059669">~10 mV (1/10!)</text>
          ${l(524,218,156,52,"VLSI 2026 実測","配線面積 −11%","動的ドロップ 10×低減","#b45309")}

          ${r(284,204,96,314,1,"表面M0–M14の細いビアを一切通らない","電源経路インピーダンスを1桁圧縮","#b45309","start")}
          ${r(448,150,384,314,2,"全面均一給電によるVmin低減","30fps連写＋AI同時起動でも余裕動作","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"ウェハー裏面に4層の極厚銅電源メッシュ（BM0–BM4）構築",line2:"高密度nTSVで全セルの真下から均一・超低抵抗で垂直給電"},{label:"撮影・画質への恩恵",line1:"動的電圧ドロップを1/10へ圧縮し余分な電圧マージン削減",line2:"同一バッテリーでの撮影枚数増と高クロック動作を両立"},{label:"実機・2026学会諸元",line1:"Intel 18A PowerVia / TSMC A16 SPR / Samsung SF2Z",line2:"VLSI 2026報告：動的ドロップ10×改善・配線面積−11%"}]});case"xv2_backside_clock_tree":return o({badge:"X2-28",zone:"bspdn_cool",nodeTag:"BACKSIDE CLOCK · H-TREE",title:"次世代裏面グローバルクロック分配網（ルテニウム低スキューHツリー＆裏面MIM）",analogy:"チップ全体の指揮者リズムも裏面の極太H型道路へ移し、全演算器の拍子ズレをピコ秒以下へ",metric:"クロック電力 -25% / 低スキュー",scaleLabel:"SYMMETRIC BACKSIDE H-TREE",accent:"#eab308",accentSoft:"#fefce8",art:()=>`
          <!-- Symmetrical Backside H-Tree Clock Network -->
          <rect x="74" y="88" width="386" height="196" rx="10" fill="#0f172a" stroke="#eab308" stroke-width="1.5"/>
          <text x="267" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fef08a">ウェハー裏面 低抵抗・完全等長 H-Tree クロック分配網</text>

          <!-- Level 1 Main H -->
          <line x1="166" y1="186" x2="368" y2="186" stroke="#eab308" stroke-width="4.5"/>
          <line x1="166" y1="138" x2="166" y2="234" stroke="#eab308" stroke-width="4"/>
          <line x1="368" y1="138" x2="368" y2="234" stroke="#eab308" stroke-width="4"/>

          <!-- Level 2 Sub-H branches -->
          ${[[166,138],[166,234],[368,138],[368,234]].map(([e,t])=>`
            <line x1="${e-44}" y1="${t}" x2="${e+44}" y2="${t}" stroke="#38bdf8" stroke-width="2.6"/>
            <line x1="${e-44}" y1="${t-18}" x2="${e-44}" y2="${t+18}" stroke="#38bdf8" stroke-width="2.2"/>
            <line x1="${e+44}" y1="${t-18}" x2="${e+44}" y2="${t+18}" stroke="#38bdf8" stroke-width="2.2"/>
            <circle cx="${e-44}" cy="${t-18}" r="4" fill="#10b981"/>
            <circle cx="${e-44}" cy="${t+18}" r="4" fill="#10b981"/>
            <circle cx="${e+44}" cy="${t-18}" r="4" fill="#10b981"/>
            <circle cx="${e+44}" cy="${t+18}" r="4" fill="#10b981"/>
          `).join("")}

          <!-- Central PLL Injection Point -->
          <circle cx="267" cy="186" r="14" fill="#ea580c" stroke="#fef08a" stroke-width="2"/>
          <text x="267" y="190" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">PLL</text>

          <!-- Right Panel: Backside Clock + Backside MIM Benefits -->
          <rect x="478" y="88" width="214" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="585" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">裏面クロック化の3大メリット</text>
          ${[{y:124,t:"① 太い裏面配線でRC遅延激減",s:"中継バッファ段数を大幅削減",c:"#d97706"},{y:174,t:"② 表面クロストークから完全遮蔽",s:"裏面電源プレーンがシールド化",c:"#0284c7"},{y:224,t:"③ 空き領域へ裏面MIM容量内蔵",s:"クロックジッタと電源揺れを同時抑制",c:"#059669"}].map(e=>`
            <rect x="490" y="${e.y}" width="190" height="42" rx="6" fill="#f8fafc" stroke="${e.c}" stroke-width="1"/>
            <text x="498" y="${e.y+16}" font-size="8.5" font-weight="800" fill="${e.c}">${e.t}</text>
            <text x="498" y="${e.y+32}" font-size="8.0" font-weight="600" fill="#475569">${e.s}</text>
          `).join("")}

          ${r(267,186,94,314,1,"全16末端まで完全等長（ΔL = 0）","クロックスキューをピコ秒オーダーへ抑制","#d97706","start")}
          ${r(412,252,376,314,2,"裏面nTSVで表面FF群へ垂直供給","KAIST / 2026年最新BSPDNクロック実証","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"グローバルH-Treeクロックを裏面低抵抗金属層へ移設",line2:"空き領域の裏面MIMデカップリングと電源層でノイズ遮蔽"},{label:"撮影・画質への恩恵",line1:"チップ全体のクロック消費電力を約25%削減し発熱低減",line2:"スキュー極小化で高クロックISP・AI同期精度を向上"},{label:"実機・2026学会諸元",line1:"裏面等長H-Tree ＋ nTSV垂直タップ ＋ 裏面MIM容量",line2:"2026年先端BSPDN（電源＋クロック統合裏面網）動向"}]});case"xv2_selfheating_phonon_via":return o({badge:"X2-29",zone:"bspdn_cool",nodeTag:"THERMAL · CVD DIAMOND",title:"BSPDN「自己発熱パラドックス」対策：熱フォノン散逸ダミービア＆CVDダイヤモンド層",analogy:"極薄基板でこもりやすい熱の粒(フォノン)を、銅の熱抜け柱と人工ダイヤモンド板で瞬時放出",metric:"熱伝導率 ~2,000 W/m·K",scaleLabel:"CVD DIAMOND: 5× COPPER",accent:"#ef4444",accentSoft:"#fef2f2",art:e=>`
          <!-- Left: Self-Heating Trap in Thin BSPDN vs Right: Thermal Via + CVD Diamond Solution -->
          <rect x="74" y="88" width="424" height="196" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/>
          <text x="286" y="107" text-anchor="middle" font-size="9.6" font-weight="800" fill="#991b1b">GAA自己発熱ホットスポット → ダミー熱ビア → CVDダイヤモンド拡散</text>

          <!-- GAA Hotspot Layer -->
          <rect x="92" y="118" width="388" height="34" rx="4" fill="#fee2e2" stroke="#ef4444"/>
          ${[160,286,412].map(t=>`<ellipse cx="${t}" cy="135" rx="34" ry="12" fill="url(#${e}_heat)" opacity="0.88"/><text x="${t}" y="138" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fff">HOTSPOT</text>`).join("")}

          <!-- Insulating Oxide Layer pierced by Dense Thermal Dummy Vias -->
          <rect x="92" y="152" width="388" height="58" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="286" y="168" text-anchor="middle" font-size="8.0" font-weight="700" fill="#475569">絶縁膜は熱を通しにくい（SiO₂ k ≈ 1.4 W/m·K）</text>
          ${Array.from({length:8},(t,i)=>{const f=114+i*48;return`<rect x="${f}" y="152" width="14" height="58" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="0.7"/>
                    <line x1="${f+7}" y1="158" x2="${f+7}" y2="206" stroke="#fef08a" stroke-width="1.4" marker-end="url(#${e}_arr_red)"/>`}).join("")}

          <!-- Bottom CVD Diamond Heat Spreader Layer (k ≈ 2000 W/m·K!) -->
          <rect x="92" y="210" width="388" height="44" rx="5" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="2"/>
          <text x="286" y="229" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0c4a6e">CVD 人工ダイヤモンド熱拡散層（k ≈ 1,800–2,200 W/m·K）</text>
          <path d="M 270 242 L 112 242 M 302 242 L 460 242" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>

          <!-- Right Thermal Conductivity Bar Comparison -->
          <rect x="514" y="88" width="180" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="604" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">熱伝導率 k (W/m·K)</text>
          ${[{y:128,w:6,l:"SiO₂絶縁膜: 1.4",c:"#94a3b8"},{y:162,w:22,l:"Siシリコン: 148",c:"#0284c7"},{y:196,w:54,l:"純銅 Cu: 400",c:"#ea580c"},{y:230,w:152,l:"CVDダイヤモンド: ~2000!",c:"#059669"}].map(t=>`
            <text x="524" y="${t.y}" font-size="8.2" font-weight="800" fill="#334155">${t.l}</text>
            <rect x="524" y="${t.y+5}" width="${t.w}" height="15" rx="3" fill="${t.c}"/>
          `).join("")}

          ${r(216,182,92,314,1,"高密度サーマル・ダミービア","電気を流さず熱フォノンだけ垂直輸送","#ea580c","start")}
          ${r(380,232,372,314,2,"純銅の5倍の熱拡散スピード","300nm極薄基板の局所ΔTを−25°C超低減","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"GAA薄化基板＋絶縁膜包囲で生じる熱こもりを熱ビアで貫通",line2:"銅の約5倍の熱伝導率を持つCVDダイヤモンド層で瞬時面拡散"},{label:"撮影・画質への恩恵",line1:"BSPDN採用時の局所ホットスポットと熱暴走・寿命低下を回避",line2:"小型ボディでの長時間4K60p/8K収録の熱余裕を大幅拡大"},{label:"実機・2026学会諸元",line1:"CVDダイヤモンド k ≈ 1,800–2,200 W/m·K（絶縁性＋超高放熱）",line2:"2nm GAA＋BSPDN時代の必須サーマル・コデザイン"}]});case"xv2_unified_memory_noc":return o({badge:"X2-30",zone:"isp_mem",nodeTag:"BIONZ XR2 · COHERENT NoC",title:"BIONZ XR2 省電力の要「コヒーレント統合メモリNoC ＆ 細粒度パワーゲーティング環」",analogy:"ISP・AI・動画核が同じメモリをコピーなしで直接共有し、休む区画だけ電源を瞬時遮断",metric:"ゼロコピー共有 / 待機電力極小",scaleLabel:"RING / MESH NoC · QoS ARBITER",accent:"#0d9488",accentSoft:"#f0fdfa",art:()=>`
          <!-- Central Coherent Ring / Mesh NoC -->
          <rect x="74" y="88" width="440" height="196" rx="10" fill="#0f172a" stroke="#14b8a6" stroke-width="1.5"/>
          <text x="294" y="107" text-anchor="middle" font-size="9.6" font-weight="800" fill="#5eead4">コヒーレント統合メモリ NoC（ゼロコピー共有 ＆ 細粒度電源ドメイン）</text>

          <!-- Central Ring Highway -->
          <rect x="176" y="148" width="236" height="76" rx="38" fill="none" stroke="#14b8a6" stroke-width="8"/>
          <rect x="176" y="148" width="236" height="76" rx="38" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-dasharray="10 6"/>
          <text x="294" y="182" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">Coherent NoC 幹線</text>
          <text x="294" y="198" text-anchor="middle" font-size="8.0" fill="#99f6e4">キャッシュ一貫性(CHI/ACE) ＆ QoS制御</text>

          <!-- 6 Satellite Domains around the Ring (Some Active, Some Power-Gated!) -->
          ${[{x:90,y:122,t:"RAW ISP",on:!0,c:"#0284c7"},{x:244,y:116,t:"AI NPU",on:!0,c:"#7c3aed"},{x:398,y:122,t:"動画コーデック",on:!1,c:"#475569"},{x:90,y:230,t:"LPDDR6 Ctrl",on:!0,c:"#2563eb"},{x:244,y:238,t:"3D L3 SRAM",on:!0,c:"#059669"},{x:398,y:230,t:"Audio/HDMI",on:!1,c:"#475569"}].map(e=>`
            <rect x="${e.x}" y="${e.y}" width="100" height="34" rx="6" fill="${e.c}" stroke="${e.on?"#5eead4":"#94a3b8"}" stroke-dasharray="${e.on?"none":"3 2"}"/>
            <text x="${e.x+50}" y="${e.y+15}" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">${e.t}</text>
            <text x="${e.x+50}" y="${e.y+28}" text-anchor="middle" font-size="7.4" font-weight="800" fill="${e.on?"#fef08a":"#cbd5e1"}">${e.on?"● ACTIVE":"○ POWER-OFF"}</text>
          `).join("")}

          <!-- Right Panel: Zero-Copy + Power Gating Gains -->
          ${l(534,96,158,78,"ゼロコピー帯域節約","DRAM往復 −50%","ISP→AI→記録を同一ポインタ参照","#0d9488")}
          ${l(534,188,158,78,"細粒度パワーゲート","μs単位 電源遮断","静止画撮影中は動画核OFF","#059669")}

          ${r(294,152,92,314,1,"リアルタイムQoS帯域保証","30fpsセンサー取込を最優先確保","#14b8a6","start")}
          ${r(448,156,376,314,2,"MTCMOS細粒度島分割","不要ブロックのリーク電流を完全ゼロ化","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"キャッシュコヒーレントNoCで全演算核が共有メモリ直結",line2:"数十の独立電源アイランドをマイクロ秒単位で動的遮断"},{label:"撮影・画質への恩恵",line1:"AI認識とRAW現像間のデータ複製を排除しバッテリー大幅延長",line2:"α7 Vで同一NP-FZ100のまま撮影枚数 520→630–750枚へ躍進"},{label:"実機・2026学会諸元",line1:"BIONZ XR2 ワンチップ統合AI＋ISP コヒーレント基盤",line2:"ゼロコピー共有＋優先度QoS調停＋細粒度パワーゲート"}]});default:return null}}function v(n){switch(n){case"xv2_nanoflex_width_pair":return o({badge:"X2-31",zone:"feol",nodeTag:"TSMC N2/A16 · VLSI 2026 T1.5",title:"TSMC N2/A16「NanoFlex 可変シート幅 GAAナノシート対」（40nm高速／15nm省電力）",analogy:"水道管の本数ではなく「太さ」をセル単位で連続調整し、同一区画に爆速と超省エネを混載",metric:"W_ns = 15 nm 〜 40 nm 可変",scaleLabel:"NANOFLEX CONTINUOUS WIDTH",accent:"#0ea5e9",accentSoft:"#f0f9ff",art:e=>`
          <!-- Left: 40nm Wide High-Drive Cell -->
          <rect x="74" y="88" width="214" height="192" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
          <text x="181" y="108" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0369a1">広幅 40 nm（高速HPC・AI臨界路）</text>
          <rect x="96" y="122" width="170" height="118" rx="6" fill="url(#${e}_gold)" stroke="#a16207"/>
          ${[134,168,202].map(t=>`
            <rect x="108" y="${t}" width="146" height="22" rx="4" fill="url(#${e}_cyan)" stroke="#e0f2fe"/>
            <text x="181" y="${t+14.5}" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">40 nm 広幅ナノシート（大電流）</text>
          `).join("")}
          ${S(108,256,254,256,"W_ns = 40 nm","#0284c7")}

          <!-- Shared Continuous Gate Bridge -->
          <rect x="288" y="168" width="38" height="24" fill="url(#${e}_gold)"/>
          <text x="307" y="160" text-anchor="middle" font-size="7.8" font-weight="800" fill="#a16207">直結</text>

          <!-- Center: 15nm Narrow Ultra-Dense Cell -->
          <rect x="326" y="88" width="166" height="192" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>
          <text x="409" y="108" text-anchor="middle" font-size="9.6" font-weight="900" fill="#065f46">狭幅 15 nm（高密度・SRAM）</text>
          <rect x="366" y="122" width="86" height="118" rx="6" fill="url(#${e}_gold)" stroke="#a16207"/>
          ${[134,168,202].map(t=>`
            <rect x="378" y="${t}" width="62" height="22" rx="4" fill="url(#${e}_emerald)" stroke="#d1fae5"/>
            <text x="409" y="${t+14.5}" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff">15 nm</text>
          `).join("")}
          ${S(378,256,440,256,"15 nm","#059669")}

          <!-- Right Panel: PPA Trade-off Curve -->
          <rect x="510" y="88" width="182" height="192" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="601" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">FinFET量子化 vs NanoFlex</text>
          <line x1="528" y1="244" x2="676" y2="244" stroke="#475569" stroke-width="1.2"/>
          <line x1="528" y1="126" x2="528" y2="244" stroke="#475569" stroke-width="1.2"/>
          <!-- FinFET stepped discrete points -->
          <circle cx="556" cy="214" r="4.5" fill="#94a3b8"/>
          <circle cx="604" cy="180" r="4.5" fill="#94a3b8"/>
          <circle cx="652" cy="144" r="4.5" fill="#94a3b8"/>
          <!-- NanoFlex smooth continuous curve -->
          <path d="M 540 226 Q 596 172 666 132" fill="none" stroke="#0284c7" stroke-width="2.8"/>
          <text x="604" y="262" text-anchor="middle" font-size="8.0" font-weight="700" fill="#475569">セル面積 / リーク電力 →</text>
          <text x="604" y="125" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0284c7">連続最適化（1.7本Fin相当OK!）</text>

          ${r(181,214,92,314,1,"I_drive ∝ 2·N·(W_ns + T_ns)","必要箇所だけワイド幅で遅延短縮","#0284c7","start")}
          ${r(409,214,376,314,2,"同一ブロック内で無段混載","ブロック分割ロスなしでPPA最適化","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"FinFETの整数本数制約から脱却しシート幅を15–40nm連続可変",line2:"ショート/トール混載セルを単一ゲート列へシームレス配置"},{label:"撮影・画質への恩恵",line1:"AI瞳AF・8Kデコード急所を高速化し非臨界9割を極省電力化",line2:"チップ面積とバッテリー消費の最適バランスを自動達成"},{label:"実機・2026学会諸元",line1:"TSMC N2 / N2P / A16（VLSI 2026 Paper T1.5）標準技術",line2:"N3E比 速度+15–18% または 電力−30–36%へ直結"}]});case"xv2_hybrid_orient_cfet":return o({badge:"X2-32",zone:"feol",nodeTag:"IEDM 2025 · Paper 2.2",title:"ハイブリッド結晶方位モノリシックCFET「Si(110) pMOS × Si(100) nMOS」",analogy:"上階は電子が最速の結晶向き、下階は正孔が2.5倍速い結晶向きを直接貼り合わせた究極2階建て",metric:"正孔移動度 2.5倍! (Si110)",scaleLabel:"DIRECT BONDED HYBRID ORIENTATION",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Two-Story Hybrid-Orientation CFET Cross Section -->
          <rect x="74" y="88" width="384" height="196" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.3"/>
          <!-- Upper Tier: Si(100) Cubic Lattice for nMOS (Peak Electron Mobility) -->
          <rect x="96" y="102" width="340" height="68" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
          <text x="266" y="122" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">上層 nMOS：Si(100) 結晶方位（電子移動度 最大!）</text>
          ${Array.from({length:8},(t,i)=>`<rect x="${126+i*36}" y="136" width="14" height="14" fill="#e0f2fe" stroke="#0369a1"/>`).join("")}
          <text x="266" y="164" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e0f2fe">立方格子 &lt;100&gt; 配列 → 電子散乱最小</text>

          <!-- Direct Wafer-Bonded Ultra-Thin SiO2 Seam -->
          <rect x="90" y="176" width="352" height="18" rx="3" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="266" y="188.5" text-anchor="middle" font-size="8.4" font-weight="900" fill="#713f12">超薄直接ウェハー接合 SiO₂ シーム（異方位結晶を無欠陥融合）</text>

          <!-- Lower Tier: Si(110) 45-deg Diamond Lattice for pMOS (2.5x Hole Mobility!) -->
          <rect x="96" y="200" width="340" height="72" rx="6" fill="url(#${e}_sige)" stroke="#9f1239" stroke-width="1.3"/>
          <text x="266" y="220" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">下層 pMOS：Si(110) 結晶方位（正孔移動度 2.5倍!）</text>
          ${Array.from({length:8},(t,i)=>`<polygon points="${133+i*36},232 ${141+i*36},240 ${133+i*36},248 ${125+i*36},240" fill="#ffe4e6" stroke="#881337"/>`).join("")}
          <text x="266" y="264" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ffe4e6">45°回転 &lt;110&gt; 結晶面 → 正孔有効質量を劇的軽減</text>

          <!-- Right Mobility Chart -->
          <rect x="478" y="88" width="214" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="585" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">正孔移動度 μ_h 比較</text>
          <text x="492" y="136" font-size="8.4" font-weight="700" fill="#64748b">従来 Si(100) pMOS</text>
          <rect x="492" y="142" width="68" height="16" rx="4" fill="#94a3b8"/>
          <text x="568" y="154" font-size="8.6" font-weight="800" fill="#475569">1.0×</text>

          <text x="492" y="182" font-size="8.4" font-weight="900" fill="#be123c">Hybrid Si(110) pMOS</text>
          <rect x="492" y="188" width="172" height="18" rx="4" fill="url(#${e}_sige)"/>
          <text x="578" y="201" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">2.5× 正孔駆動力!</text>
          ${l(492,218,186,54,"n/p 対称スイッチング","立ち上がり遅延大幅短縮","IEDM 2025 Paper 2.2実証","#7c3aed")}

          ${r(266,185,92,314,1,"直接ウェハー貼り合わせ接合","単一エピでは不可能な異方位共存","#d97706","start")}
          ${r(360,240,376,314,2,"pMOSの弱点(遅い正孔)を結晶物理で突破","CMOSインバータ対称性大幅改善","#be123c","start")}
        `,cards:[{label:"構造・メカニズム",line1:"上層nMOSへSi(100)、下層pMOSへSi(110)をウェハー直接接合",line2:"電子と正孔それぞれに最適な結晶面方位を2階建て共存"},{label:"撮影・画質への恩恵",line1:"従来pMOSが足を引っ張っていたCMOS遅延を根本から解消",line2:"次世代CFET世代でさらに低い電圧・高いクロック動作を実現"},{label:"実機・2026学会諸元",line1:"正孔移動度 最大2.5×（vs 標準Si(100)チャネル）",line2:"IEDM 2025 Paper 2.2 ハイブリッド方位CFET実証"}]});case"xv2_2d_tmd_mos2_channel":return o({badge:"X2-33",zone:"feol",nodeTag:"IEDM 2025 / VLSI 2026 · 2D TMD",title:"0.7nm原子単層「2D TMD（MoS₂ / WSe₂）蜂の巣チャネルFET」",analogy:"シリコンが限界を迎える1nm以下で、原子わずか3層（0.7nm）の魔法シートが電子を無散乱輸送",metric:"チャネル厚 0.7 nm (原子3層)",scaleLabel:"MONOLAYER 2H-MoS₂: 0.65 nm",accent:"#9333ea",accentSoft:"#faf5ff",art:e=>`
          <!-- Left: Atomic-Scale Trigonal-Prismatic 2H-MoS2 Cross-Section & Bi/Sb vdW Contacts -->
          <rect x="74" y="88" width="406" height="196" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="1.5"/>
          <text x="277" y="107" text-anchor="middle" font-size="9.6" font-weight="800" fill="#e9d5ff">0.7nm 単層 2H-MoS₂（S–Mo–S 3原子層）＋ Bi/Sb 半金属 vdW 電極</text>

          <!-- Bi/Sb Semimetal Top Contacts (Zero Fermi-Level Pinning!) -->
          <rect x="96" y="122" width="76" height="44" rx="5" fill="url(#${e}_ru)" stroke="#cbd5e1"/>
          <text x="134" y="142" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a">Bi / Sb</text>
          <text x="134" y="156" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">Source</text>

          <rect x="382" y="122" width="76" height="44" rx="5" fill="url(#${e}_ru)" stroke="#cbd5e1"/>
          <text x="420" y="142" text-anchor="middle" font-size="9.0" font-weight="900" fill="#0f172a">Bi / Sb</text>
          <text x="420" y="156" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">Drain</text>

          <!-- Top Gate + High-k -->
          <rect x="206" y="118" width="142" height="24" rx="4" fill="url(#${e}_gold)"/>
          <text x="277" y="133.5" text-anchor="middle" font-size="8.4" font-weight="900" fill="#713f12">トップゲート (L_g &lt; 10nm)</text>
          <rect x="206" y="144" width="142" height="16" rx="2" fill="url(#${e}_hfo2)"/>
          <text x="277" y="155" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fff">SEED + ALD HfO₂</text>

          <!-- 0.7nm S-Mo-S Atomic Monolayer Chain (Zero Dangling Bonds!) -->
          <line x1="100" y1="184" x2="454" y2="184" stroke="#a855f7" stroke-width="2" opacity="0.55"/>
          ${Array.from({length:9},(t,i)=>{const f=114+i*41;return`
              <line x1="${f}" y1="184" x2="${f-10}" y2="173" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="${f}" y1="184" x2="${f-10}" y2="195" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="${f}" y1="184" x2="${f+12}" y2="173" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="${f}" y1="184" x2="${f+12}" y2="195" stroke="#94a3b8" stroke-width="1.4"/>
              <circle cx="${f-10}" cy="173" r="4.5" fill="#fde047"/>
              <circle cx="${f-10}" cy="195" r="4.5" fill="#fde047"/>
              <circle cx="${f}" cy="184" r="6.2" fill="#38bdf8" stroke="#ffffff" stroke-width="0.9"/>
            `}).join("")}
          <text x="277" y="214" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fde047">黄=硫黄(S) · 青=モリブデン(Mo) — 表面未結合手ゼロ!</text>

          <!-- Back-Gate High-k Stack -->
          <rect x="96" y="224" width="362" height="16" rx="2" fill="url(#${e}_hfo2)"/>
          <rect x="96" y="242" width="362" height="24" rx="4" fill="#334155"/>
          <text x="277" y="258" text-anchor="middle" font-size="8.6" font-weight="800" fill="#cbd5e1">デュアル・バックゲート ＆ シリコン基板</text>

          <!-- Right Panel: Why Silicon Fails Below 3nm Thickness -->
          <rect x="498" y="88" width="194" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="595" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">極薄化時の移動度劣化比較</text>
          <text x="510" y="132" font-size="8.2" font-weight="700" fill="#dc2626">Si (&lt; 3nm): 表面粗さ散乱で急落!</text>
          <path d="M 514 148 Q 560 150 618 196 L 672 204" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2"/>
          <text x="510" y="220" font-size="8.2" font-weight="900" fill="#7c3aed">2D MoS₂ (0.7nm): 原子平坦で維持!</text>
          <path d="M 514 148 L 672 152" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
          ${l(510,230,170,44,"Bi/Sb 半金属接触","R_c < 100 Ω·μm","ファンデルワールス無損傷接合","#9333ea")}

          ${r(134,166,92,314,1,"ファンデルワールス無損傷接触","フェルミ準位ピンニングを劇的抑制","#9333ea","start")}
          ${r(277,184,376,314,2,"ゲート長 < 10nm でもリーク極小","シリコンの物理限界を超えるポストA7切り札","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"0.7nm単層MoS₂(n)/WSe₂(p)は表面に未結合手が存在しない",line2:"Bi/Sb半金属コンタクトでショットキー障壁をほぼゼロ化"},{label:"撮影・画質への恩恵",line1:"A7以降の超微細ゲート長でも超高オン/オフ比と省電力を維持",line2:"2Dシートを縦多段積層する超大容量AIチップへの道を拓く"},{label:"実機・2026学会諸元",line1:"チャネル厚 ~0.65–0.7 nm（原子3層）・BEOL低温積層適合",line2:"TSMC / Intel / imec IEDM 2025 & VLSI 2026 300mm実証"}]});case"xv2_radical_ox_il_layer":return o({badge:"X2-34",zone:"feol",nodeTag:"imec · IEDM 2025 40-1",title:"無電荷「O* / H* ラジカル酸化 0.5nmインターフェース層（IL）」",analogy:"イオン衝撃ゼロの中性ラジカル霧で原子2層だけの完璧な下地膜を育て、劣化と漏れを極小化",metric:"IL 0.5 nm / EOT ≈ 0.75 nm",scaleLabel:"INTERFACE LAYER: 0.5 nm",accent:"#0891b2",accentSoft:"#ecfeff",art:e=>`
          <!-- Atomic 5-Layer MOS Stack Diagram -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#ffffff" stroke="#a5f3fc" stroke-width="1.3"/>
          <text x="268" y="107" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e7490">無電荷 O* / H* ラジカル酸化による 5層原子界面断面</text>

          <rect x="96" y="120" width="344" height="28" rx="4" fill="url(#${e}_gold)"/>
          <text x="268" y="138" text-anchor="middle" font-size="9.0" font-weight="900" fill="#713f12">⑤ WFM 仕事関数メタルゲート（TiN / TiAlC）</text>

          <rect x="96" y="150" width="344" height="32" rx="4" fill="url(#${e}_hfo2)"/>
          <text x="268" y="170" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">④ High-k HfO₂ 高誘電率絶縁膜（1.5 nm）</text>

          <!-- Ultra-thin 0.5nm Defect-Free Radical-Ox IL -->
          <rect x="96" y="184" width="344" height="24" rx="3" fill="#22d3ee" stroke="#0891b2" stroke-width="1.4"/>
          <text x="268" y="200" text-anchor="middle" font-size="9.0" font-weight="900" fill="#083344">③ 無電荷 O*/H* ラジカル酸化 IL膜（0.5 nm · 欠陥界面準位 D_it 極小!）</text>

          <!-- Si Channel -->
          <rect x="96" y="210" width="344" height="44" rx="4" fill="url(#${e}_cyan)"/>
          <text x="268" y="236" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">② GAA Si ナノシート単結晶表面（無損傷・原子平坦）</text>

          <!-- Radical Mist Particles Entering Uniformly -->
          <rect x="480" y="88" width="212" height="196" rx="10" fill="#0f172a" stroke="#22d3ee" stroke-width="1.4"/>
          <text x="586" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#67e8f9">プラズマ vs 無電荷ラジカル</text>
          ${h(494,120,184,"× イオン衝突: 結晶欠陥発生",!1)}
          ${h(494,148,184,"○ 中性O*/H*ラジカル: 損傷0",!0)}
          ${[514,548,586,624,658].map((t,i)=>`
            <circle cx="${t}" cy="${192+i%2*14}" r="7" fill="${i%2===0?"#22d3ee":"#fde047"}"/>
            <text x="${t}" y="${195+i%2*14}" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a">${i%2===0?"O*":"H*"}</text>
          `).join("")}
          ${l(496,224,180,50,"等価酸化膜厚 EOT","≈ 0.75 nm","NBTI/PBTI劣化を劇的抑制","#0891b2")}

          ${r(268,196,94,314,1,"360°全周等方・均一酸化","狭いシート裏側まで0.5nmぴったり成長","#0891b2","start")}
          ${r(586,198,376,314,2,"界面トラップ密度 D_it 極小化","経年劣化(BTI)と1/f雑音を大幅低減","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"電荷を持たない中性O*/H*ラジカルでSi表面を0.5nm等方酸化",line2:"プラズマイオン衝撃ゼロで極めて清浄なSi/SiO₂界面を形成"},{label:"撮影・画質への恩恵",line1:"長年の撮影使用によるトランジスタしきい値劣化（BTI）を抑制",line2:"EOT 0.75nmの極限薄化で2nm/A14の高速・低消費電力を実現"},{label:"実機・2026学会諸元",line1:"IL膜厚 ~0.5 nm / EOT ≈ 0.75 nm / 低D_it・低リーク",line2:"imec IEDM 2025 Paper 40-1 先端GAAゲートスタック実証"}]});case"xv2_cfet_nci_butt_contact":return o({badge:"X2-35",zone:"feol",nodeTag:"TSMC · IEDM 2025 2.5",title:"CFET「ナノシート切断隔離（NCI）＆ 垂直バットコンタクト（BCT）」",analogy:"2階建てトランジスタの間を剃刀の壁で仕切り、L字の垂直はしご配線で上下を一発直結",metric:"48nm CPP / 101段RO実証",scaleLabel:"TSMC CFET 6T SRAM: 48 nm CPP",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Cross Section: Twin CFET Cells split by NCI Razor Wall + L-Shaped BCT Bridge -->
          <rect x="74" y="88" width="424" height="196" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.3"/>
          <text x="286" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">TSMC 48nm CPP モノリシックCFET：NCI切断隔離 ＆ L字バットコンタクト</text>

          <!-- Left CFET Stack -->
          <rect x="98" y="122" width="114" height="58" rx="5" fill="url(#${e}_cyan)"/>
          <text x="155" y="154" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">上層 nFET (Cell A)</text>
          <rect x="98" y="196" width="114" height="58" rx="5" fill="url(#${e}_sige)"/>
          <text x="155" y="228" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">下層 pFET (Cell A)</text>

          <!-- NCI Razor Cut Isolation Wall -->
          <rect x="224" y="114" width="18" height="150" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.2"/>
          <text x="233" y="192" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fef08a" transform="rotate(-90 233 192)">NCI 切断隔離壁</text>

          <!-- Right CFET Stack -->
          <rect x="254" y="122" width="114" height="58" rx="5" fill="url(#${e}_cyan)"/>
          <text x="311" y="154" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">上層 nFET (Cell B)</text>
          <rect x="254" y="196" width="114" height="58" rx="5" fill="url(#${e}_sige)"/>
          <text x="311" y="228" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">下層 pFET (Cell B)</text>

          <!-- L-Shaped Vertical Butt Contact (BCT) shorting Upper nFET & Lower pFET Outputs Directly! -->
          <path d="M 368 150 L 424 150 L 424 226 L 368 226" fill="none" stroke="url(#${e}_gold)" stroke-width="14" stroke-linejoin="round"/>
          <path d="M 368 150 L 424 150 L 424 226 L 368 226" fill="none" stroke="#92400e" stroke-width="1.5" stroke-dasharray="4 2"/>
          <text x="454" y="192" text-anchor="middle" font-size="8.8" font-weight="900" fill="#b45309">L字 BCT</text>
          <text x="454" y="205" text-anchor="middle" font-size="7.6" font-weight="700" fill="#78350f">上下直結!</text>

          <!-- Right Panel: TSMC IEDM 2025 Proof Metrics -->
          ${l(514,96,178,56,"実証インバータ鎖","101段 Ring Osc","高歩留まり動作を初実証","#d97706")}
          ${l(514,162,178,56,"ゲートピッチ CPP","48 nm","CFET 6T SRAMセル実証","#0284c7")}
          ${l(514,228,178,54,"上層M0配線節約","ローカル直結化","BCTがセル内結線を完結","#059669")}

          ${r(233,256,94,314,1,"NCI（Nanosheet Cut Isolation）","2階建て貫通エッチングで隣接セル分離","#475569","start")}
          ${r(424,188,376,314,2,"垂直バットコンタクト（BCT）","BEOLへ上げずセル側面で上下出力直結","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"2階建てCFET間を深掘りNCI誘電体壁で一括切断隔離",line2:"L字型垂直BCTで上層nFETと下層pFETの出力を最短直結"},{label:"撮影・画質への恩恵",line1:"CFET最大の弱点「配線大渋滞」をセル内垂直結線で解消",line2:"将来の超大容量CFET 6T SRAM＆高密度ISPロジックを実現"},{label:"実機・2026学会諸元",line1:"TSMC IEDM 2025 Paper 2.5（48nm CPP 101段RO＆6T SRAM）",line2:"量産を見据えたモノリシックCFET必須モジュール実証"}]});case"xv2_cfet_epi_via_bdi":return o({badge:"X2-36",zone:"feol",nodeTag:"Intel / imec · VLSI 2026",title:"CFET「エピ対エピ垂直ビア ＆ 表裏ダブルBDI絶縁壁」（VLSI 2026）",analogy:"上下の結晶同士を直通エレベーター柱で繋ぎ抵抗を1/4以下へ、上下2枚の絶縁床で歩留まり倍増",metric:"抵抗 1753→378 Ω·μm / 歩留 85%",scaleLabel:"EPI-TO-EPI VIA + DUAL BDI",accent:"#0d9488",accentSoft:"#f0fdfa",art:e=>`
          <!-- Cross-Section showing Upper nFET Epi, Middle BDI, Lower pFET Epi, Bottom BDI, and Direct Epi-to-Epi Via! -->
          <rect x="74" y="88" width="400" height="196" rx="10" fill="#ffffff" stroke="#99f6e4" stroke-width="1.3"/>
          <text x="274" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f766e">直接エピ対エピ垂直ビア ＋ 中間/底面ダブルBDI絶縁構造</text>

          <!-- Upper nFET Epi -->
          <rect x="104" y="122" width="286" height="44" rx="5" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <text x="218" y="148" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">上層 nFET エピタキシャル S/D</text>

          <!-- Middle BDI Wall -->
          <rect x="92" y="168" width="352" height="16" rx="2" fill="#94a3b8"/>
          <text x="220" y="179.5" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">① 中間BDI絶縁壁（上下リーク遮断）</text>

          <!-- Lower pFET Epi -->
          <rect x="104" y="186" width="286" height="44" rx="5" fill="url(#${e}_sige)" stroke="#9f1239"/>
          <text x="218" y="212" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">下層 pFET エピタキシャル S/D（電流 5倍増!）</text>

          <!-- Bottom BDI Wall -->
          <rect x="92" y="232" width="352" height="18" rx="2" fill="#0f766e"/>
          <text x="220" y="244.5" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ccfbf1">② 底面BDI絶縁壁（基板リーク完全封鎖）</text>

          <!-- Direct Vertical Epi-to-Epi Metal Via Pillar! -->
          <rect x="336" y="120" width="34" height="114" rx="4" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.6"/>
          <text x="353" y="178" text-anchor="middle" font-size="8.2" font-weight="900" fill="#713f12" transform="rotate(-90 353 178)">Epi-to-Epi Via</text>

          <!-- Right Panel: Before -> After VLSI 2026 Measured Gains -->
          <rect x="492" y="88" width="200" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="592" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">VLSI 2026 実測ブレイクスルー</text>
          ${l(504,118,176,48,"垂直接続抵抗","1753 → 378 Ω·μm","約 1/4.6 へ劇的低抵抗化!","#d97706")}
          ${l(504,174,176,48,"下層pFET 駆動電流","5倍向上 (5×)","下層アクセスボトルネック突破","#e11d48")}
          ${l(504,230,176,46,"デバイス歩留まり","45% → 85%","ダブルBDIで短絡不良激減","#059669")}

          ${r(353,148,92,314,1,"エピ対エピ直接貫通ビア","細長い外側回り込み配線を全廃","#d97706","start")}
          ${r(220,240,376,314,2,"表裏ダブルBDI（Middle+Bottom）","寄生リーク根絶で歩留まり85%到達","#0d9488","start")}
        `,cards:[{label:"構造・メカニズム",line1:"上層nFETと下層pFETのエピタキシャル間を垂直ビア直結",line2:"中間＆底面の二重BDI絶縁壁で寄生短絡・リークを完全封鎖"},{label:"撮影・画質への恩恵",line1:"CFET下層トランジスタの駆動電流5倍化で論理性能が大幅飛躍",line2:"歩留まり45%→85%改善により次世代CFETの実用コスト化を実現"},{label:"実機・2026学会諸元",line1:"垂直接続抵抗 1753 → 378 Ω·μm（約78%削減）",line2:"Intel / imec VLSI 2026 CFETインテグレーション報告"}]});case"xv2_samsung_42nm_emdi_fet":return o({badge:"X2-37",zone:"feol",nodeTag:"Samsung · VLSI 2026 最優秀賞",title:"42nmゲートピッチ「3+3枚ナノシート＆内蔵eMDI縦積みFET」（VLSI 2026 Best Paper）",analogy:"わずか42nm間隔の極狭敷地に上3枚＋下3枚＝計6枚の超薄橋を詰め込んだ世界最高密度スタック",metric:"42 nm CPP / 3+3＝6段シート",scaleLabel:"WORLD-TIGHTEST 42 nm CPP",accent:"#4f46e5",accentSoft:"#eef2ff",art:e=>`
          <!-- 42nm Pitch Ultra-Tight 3+3 Nanosheet Stack with Embedded MDI -->
          <rect x="74" y="88" width="400" height="196" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.4"/>
          <text x="274" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#312e81">世界最狭 42 nm ゲートピッチ：3枚nMOS ＋ eMDI ＋ 3枚pMOS（計6層）</text>

          <!-- 2 Adjacent 42nm CPP Columns -->
          ${[166,336].map((t,i)=>`
            <rect x="${t-56}" y="116" width="112" height="148" rx="6" fill="url(#${e}_gold)" fill-opacity="0.32" stroke="#d97706"/>
            <!-- Top 3 nMOS Sheets -->
            ${[124,140,156].map(f=>`<rect x="${t-46}" y="${f}" width="92" height="10" rx="2" fill="url(#${e}_cyan)"/>`).join("")}
            <!-- Embedded Middle Dielectric Isolation (eMDI) -->
            <rect x="${t-52}" y="174" width="104" height="14" rx="2" fill="url(#${e}_gold)" stroke="#92400e"/>
            <text x="${t}" y="184" text-anchor="middle" font-size="7.6" font-weight="900" fill="#713f12">内蔵 eMDI 仕切り</text>
            <!-- Bottom 3 pMOS Sheets -->
            ${[196,212,228].map(f=>`<rect x="${t-46}" y="${f}" width="92" height="10" rx="2" fill="url(#${e}_sige)"/>`).join("")}
            <text x="${t}" y="256" text-anchor="middle" font-size="8.0" font-weight="800" fill="#334155">Gate #${i+1}</text>
          `).join("")}
          ${S(166,272,336,272,"CPP = 42 nm!","#4f46e5")}

          <!-- Right Panel: Samsung Best Paper Achievements -->
          ${l(492,92,200,56,"VLSI 2026 受賞","Best Paper Award","Samsung先端3Dスタック実証","#4f46e5")}
          ${l(492,158,200,56,"チャネル積層数","上3枚 ＋ 下3枚 = 6段","大電流駆動と超高密度を両立","#0284c7")}
          ${l(492,224,200,56,"中央分離技術","内蔵 eMDI 構造","42nmピッチで上下ゲート完全分離","#d97706")}

          ${r(212,181,92,314,1,"自己整合内蔵eMDI絶縁層","上下3+3枚の独立しきい値制御を実現","#d97706","start")}
          ${r(336,146,376,314,2,"上下各3シートで駆動力1.5倍","2+2枚CFETを超える高周波数性能","#4f46e5","start")}
        `,cards:[{label:"構造・メカニズム",line1:"わずか42nmピッチ内へ上3枚nFET＋下3枚pFETを縦積み",line2:"中央に自己整合eMDI（内蔵中間絶縁層）を精密形成"},{label:"撮影・画質への恩恵",line1:"超高密度化しつつ上下3枚ずつの大電流で高速演算を維持",line2:"次世代エッジAI・高解像カメラSoCの面積効率を極限化"},{label:"実機・2026学会諸元",line1:"ゲートピッチ 42 nm CPP / 合計6層ナノシート積層",line2:"Samsung Electronics VLSI 2026 Best Paper 受賞技術"}]});case"xv2_18ap_dual_power_boost":return o({badge:"X2-38",zone:"bspdn_cool",nodeTag:"Intel 18A-P · VLSI 2026",title:"Intel 18A-P「Power Boost 表裏デュアル同時給電コンタクト」（VLSI 2026）",analogy:"大電流を使う急所だけ「表と裏の両側からサンドイッチ給電」して瞬間パワーを倍増",metric:"並列抵抗 1/2 / Perf/W +8%",scaleLabel:"DUAL FRONT + BACKSIDE CLAMP",accent:"#f97316",accentSoft:"#fff7ed",art:e=>`
          <!-- Dual Front + Back Simultaneous Power Clamp -->
          <rect x="74" y="88" width="406" height="196" rx="10" fill="#ffffff" stroke="#fdba74" stroke-width="1.3"/>
          <text x="277" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9a3412">臨界高速セル限定：表面M0＋裏面PowerViaの表裏サンドイッチ同時給電</text>

          <!-- Top Frontside Boost Power Rail -->
          <rect x="106" y="118" width="342" height="24" rx="4" fill="url(#${e}_cu)"/>
          <text x="277" y="134" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">① 表面ブースト電源レール（臨界ブロックへ並列補助給電）</text>
          <line x1="158" y1="142" x2="158" y2="164" stroke="#dc2626" stroke-width="2.8" marker-end="url(#${e}_arr_red)"/>
          <line x1="396" y1="142" x2="396" y2="164" stroke="#dc2626" stroke-width="2.8" marker-end="url(#${e}_arr_red)"/>

          <!-- RibbonFET Core Sandwiched in Middle -->
          <rect x="128" y="166" width="298" height="46" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.4"/>
          <text x="277" y="186" text-anchor="middle" font-size="10.0" font-weight="900" fill="#ffffff">RibbonFET GAA 高駆動セル（表裏並列給電）</text>
          <text x="277" y="202" text-anchor="middle" font-size="8.2" fill="#e0f2fe">R_total = R_front // R_back ≈ 1/2 抵抗!</text>

          <!-- Bottom Backside PowerVia Grid -->
          <line x1="158" y1="236" x2="158" y2="214" stroke="#d97706" stroke-width="2.8" marker-end="url(#${e}_arr_gold)"/>
          <line x1="396" y1="236" x2="396" y2="214" stroke="#d97706" stroke-width="2.8" marker-end="url(#${e}_arr_gold)"/>
          <rect x="106" y="238" width="342" height="28" rx="4" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="277" y="256" text-anchor="middle" font-size="9.0" font-weight="900" fill="#713f12">② 裏面 PowerVia（nTSV主給電網 · メイン大電流ルート）</text>

          <!-- Right Panel: Parallel Resistance Formula & Gain -->
          ${l(498,94,194,56,"並列電源インピーダンス","R_eff = R_F // R_B","局所ホットセルのIR降下を半減","#f97316")}
          ${l(498,160,194,56,"18A-P 性能/電力向上","Perf/W 最大 +8%","18A設計ルール完全互換","#059669")}
          ${l(498,226,194,54,"適用ターゲット","AI MAC / 時刻臨界路","必要区画のみ選択投入","#0284c7")}

          ${r(158,154,92,314,1,"表裏並列クランプ（Power Boost）","大電流ピーク時の局所電圧落ちを根絶","#ea580c","start")}
          ${r(396,226,376,314,2,"18A PowerViaの成熟拡張版","VLSI 2026 Intel 18A-P公式強化モジュール","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"裏面PowerVia主給電に加え高負荷セル上面からも並列給電",line2:"表裏の電源経路を並列接続し局所アクセス抵抗を半減"},{label:"撮影・画質への恩恵",line1:"高クロックAI・動画演算コアのピーク電流耐性を大幅向上",line2:"同一チップ設計のまま追加クロック＆省電力マージン獲得"},{label:"実機・2026学会諸元",line1:"Intel 18A-P（50nm CPP・18A比 Perf/W最大+8%）",line2:"VLSI 2026 Power Boost 同時表裏給電技術発表"}]});case"xv2_sru_16nm_fsav_airgap":return o({badge:"X2-39",zone:"beol",nodeTag:"imec · IEDM 2025 33-7",title:"16nmピッチ「減算エッチング・ルテニウム（sRu）空洞配線＆完全自己整合ビア（FSAV）」",analogy:"溝に詰めるのをやめ、金属板を削り出して間に空気を残す逆転製法で16nm極細配線を実現",metric:"16 nmピッチ / 容量 -35%",scaleLabel:"SUBTRACTIVE Ru: 16 nm PITCH",accent:"#64748b",accentSoft:"#f1f5f9",art:e=>`
          <!-- Subtractive Ru (sRu) Cross-Section with Keyhole Air-Gaps & FSAV -->
          <rect x="74" y="88" width="420" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
          <text x="284" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">16nmピッチ減算エッチング Ru（sRu）＋ 鍵穴エアギャップ ＋ 完全自己整合ビア</text>

          <!-- Upper M(n+1) Orthogonal Bar & Fully Self-Aligned Via (FSAV) -->
          <rect x="96" y="118" width="376" height="22" rx="3" fill="url(#${e}_ru)" stroke="#334155"/>
          <text x="284" y="132.5" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">上層 sRu 配線 M1（減算エッチングで高アスペクト比形成）</text>

          <!-- FSAV Self-Aligned Via sitting strictly on recessed Ru -->
          <rect x="266" y="140" width="36" height="32" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="284" y="159" text-anchor="middle" font-size="7.8" font-weight="900" fill="#713f12">FSAV</text>

          <!-- 4 Tall Subtractive Ru Lines with Natural Keyhole Air-Gaps Between Them! -->
          ${[112,198,284,370].map((t,i)=>`
            <rect x="${t}" y="172" width="44" height="82" rx="2" fill="url(#${e}_ru)" stroke="#1e293b" stroke-width="1.2"/>
            <text x="${t+22}" y="216" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0f172a">sRu</text>
            ${i<3?`<path d="M ${t+50} 174 L ${t+80} 174 Q ${t+86} 214 ${t+74} 252 L ${t+56} 252 Q ${t+44} 214 ${t+50} 174 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
                   <text x="${t+65}" y="214" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0369a1">鍵穴</text>
                   <text x="${t+65}" y="225" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0284c7">空気</text>`:""}
          `).join("")}
          ${S(134,266,220,266,"Pitch = 16 nm!","#0f172a")}

          <!-- Right Panel: Why Subtractive Beats Damascene at 16nm -->
          <rect x="510" y="88" width="184" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="602" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">ダマシン限界の突破</text>
          ${h(520,120,164,"× ダマシン: 8nm溝に詰まらぬ",!1)}
          ${h(520,148,164,"○ 減算sRu: 全面成膜→削出!",!0)}
          ${l(520,180,164,46,"線間静電容量 C","−35% 削減","自然形成鍵穴エアギャップ","#0284c7")}
          ${l(520,232,164,44,"FSAV 位置ズレ耐性","短絡リスク 0","リセス自己整合着地","#d97706")}

          ${r(177,214,94,314,1,"鍵穴エアギャップ自然形成","追加マスクなしで隣接容量35%カット","#0284c7","start")}
          ${r(284,156,376,314,2,"完全自己整合ビア（FSAV）","16nm極狭ピッチの露光ズレ短絡を防止","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"全面成膜したRuをHigh-NA EUVで削り出す減算（Subtractive）法",line2:"高アスペクト比Ru間に自然に鍵穴エアギャップとFSAVを形成"},{label:"撮影・画質への恩恵",line1:"A10/A7世代の極細16nm配線でもRC遅延爆発を劇的に抑止",line2:"高密度ISP・AIキャッシュ配線の電力と速度を次世代へ拡張"},{label:"実機・2026学会諸元",line1:"金属ピッチ 16 nm（線幅 ~8 nm）・容量−35%削減",line2:"imec IEDM 2025 Paper 33-7 / VLSI 2026 実証"}]});case"xv2_highna_euv_mor_ler":return o({badge:"X2-40",zone:"beol",nodeTag:"ASML EXE:5200B · 0.55 NA",title:"High-NA EUV（0.55 NA）「アナモルフィック露光 ＆ 金属酸化物レジスト（MOR）」",analogy:"縦8倍・横4倍の変形レンズと超硬質スズ酸化物レジストで、8nmの極細線を一発彫刻",metric:"分解能 8 nm / LER大幅低減",scaleLabel:"λ = 13.5 nm · 0.55 NA HIGH-NA",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Left: High-NA Anamorphic 4x/8x Optical Path -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#0f172a" stroke="#a78bfa" stroke-width="1.4"/>
          <text x="268" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ddd6fe">High-NA EUV（0.55 NA）アナモルフィック縮小光学系（4× / 8×）</text>

          <!-- Mo/Si Bragg Reflective Reticle at Top -->
          <rect x="132" y="116" width="272" height="18" rx="3" fill="url(#${e}_gold)"/>
          <text x="268" y="128.5" text-anchor="middle" font-size="8.2" font-weight="900" fill="#713f12">Mo/Si 多層ブラッグ反射フォトマスク（レチクル）</text>

          <!-- Asymmetric Converging EUV Beam Cone (13.5 nm) -->
          <polygon points="154,134 382,134 304,226 232,226" fill="url(#${e}_hfo2)" fill-opacity="0.34" stroke="#c4b5fd" stroke-width="1.3"/>
          <!-- Central Obscuration & High-NA 0.55 Mirrors -->
          <path d="M 140 178 Q 268 158 396 178" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
          <text x="268" y="168" text-anchor="middle" font-size="8.4" font-weight="900" fill="#bae6fd">Zeiss 0.55 NA 非球面反射鏡群（X=4×, Y=8×縮小）</text>
          <text x="268" y="204" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fef08a">13.5 nm 極端紫外線（単一露光で8nm解像!）</text>

          <!-- Sn-Oxo MOR Resist on Wafer -->
          <rect x="128" y="226" width="280" height="22" rx="3" fill="url(#${e}_emerald)"/>
          <text x="268" y="240.5" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">金属酸化物レジスト MOR（Sn-oxo 高EUV吸収・極薄20nm）</text>
          <rect x="116" y="248" width="304" height="22" rx="3" fill="#334155"/>
          <text x="268" y="262.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#cbd5e1">300 mm シリコンウェハー（マルチパターニング不要化）</text>

          <!-- Right Panel: CAR vs MOR Line-Edge Roughness (LER) Comparison -->
          <rect x="480" y="88" width="212" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="586" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">線幅ガタツキ（LER）比較</text>
          <text x="494" y="130" font-size="8.2" font-weight="700" fill="#dc2626">× 従来ポリマーCAR（酸拡散ぼけ）</text>
          <path d="M 498 144 Q 518 136 538 148 T 578 140 T 618 149 T 672 142" fill="none" stroke="#dc2626" stroke-width="4"/>
          <text x="494" y="176" font-size="8.2" font-weight="900" fill="#059669">○ スズ酸化物 MOR（極小分子1nm）</text>
          <line x1="498" y1="190" x2="672" y2="190" stroke="#059669" stroke-width="4.5" stroke-linecap="round"/>
          ${l(494,212,184,58,"分解能（Rayleigh式）","CD = 8 nm（1回露光）","0.33 NA比 1.7×解像・3×密度","#7c3aed")}

          ${r(268,178,92,314,1,"アナモルフィック4×/8×光学系","マスク斜入射シャドーイングを物理回避","#7c3aed","start")}
          ${r(586,190,376,314,2,"Sn-oxo 金属酸化物レジスト","EUV吸収率5倍・パターン倒壊＆LER激減","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"開口数0.33→0.55 NAへ大型化しX4倍/Y8倍の非対称縮小露光",line2:"高EUV吸収Sn-oxo金属酸化物レジストで線縁粗さLERを大幅改善"},{label:"撮影・画質への恩恵",line1:"複雑な二重露光を1回露光へ統合し1.4nm/A14の歩留まり向上",line2:"トランジスタ寸法ばらつき激減により高クロック安定性を確保"},{label:"実機・2026学会諸元",line1:"ASML Twinscan EXE:5200B（λ=13.5nm / NA=0.55 / 解像8nm）",line2:"Intel 14A・imec A14/A7世代の2026年量産導入開始"}]});case"xv2_a7_gear_ratio_m1":return o({badge:"X2-41",zone:"beol",nodeTag:"imec · VLSI 2026 A7 DTCO",title:"A7世代「ギア比 2:1 M0→M1 ピンアクセス配線コム」（imec VLSI 2026）",analogy:"トランジスタ1区間に対しM1配線を2本通せる2:1歯車比で、超微細セルの配線詰まりを完全解消",metric:"Gear Ratio 2:1 (CPP:M1P)",scaleLabel:"CPP / M1 PITCH = 2 : 1",accent:"#d97736",accentSoft:"#fff7ed",art:e=>`
          <!-- Left: GR 1:1 (Congested) vs Right: GR 2:1 (2x Pin Accessibility!) -->
          ${h(74,84,196,"× 従来2nm ギア比 1:1（配線渋滞）",!1)}
          <rect x="82" y="114" width="180" height="142" rx="7" fill="#ffffff" stroke="#fca5a5"/>
          <!-- Gate pitch vertical bars -->
          ${[114,172,230].map(t=>`<rect x="${t-8}" y="124" width="16" height="122" fill="#e2e8f0" stroke="#94a3b8"/>`).join("")}
          <!-- M1 tracks at 1:1 pitch (only 1 track per CPP!) -->
          ${[114,172,230].map(t=>`<rect x="${t-5}" y="124" width="10" height="122" fill="#ef4444" opacity="0.72"/>`).join("")}
          <text x="172" y="272" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">ピン出口が1本のみ → 迂回ロス大</text>

          <!-- Right: A7 Gear Ratio 2:1 (2 M1 Tracks per 1 CPP!) -->
          ${h(294,84,218,"○ A7 ギア比 2:1（ピン到達性 2倍!）",!0)}
          <rect x="302" y="114" width="202" height="142" rx="7" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/>
          ${[342,412,482].map(t=>`<rect x="${t-8}" y="124" width="16" height="122" fill="#e2e8f0" stroke="#94a3b8"/>`).join("")}
          <!-- Horizontal M0 Pins -->
          ${[144,184,224].map(t=>`<rect x="314" y="${t}" width="178" height="10" rx="2" fill="url(#${e}_cyan)"/>`).join("")}
          <!-- Twice as dense M1 Vertical Tracks (GR 2:1!) -->
          ${[324,359,394,429,464].map((t,i)=>`
            <rect x="${t-4}" y="122" width="8" height="126" rx="1" fill="url(#${e}_cu)"/>
            <circle cx="${t}" cy="${149+i%3*40}" r="4.5" fill="#fde047" stroke="#92400e" stroke-width="1"/>
          `).join("")}
          <text x="403" y="272" text-anchor="middle" font-size="8.4" font-weight="900" fill="#166534">1 CPPあたりM1が2本 → 面積効率最大化!</text>

          <!-- Right Panel: imec VLSI 2026 DTCO Result -->
          ${l(530,96,162,66,"ギア比定義","GR = CPP / M1P","1:1 → 2:1 へ高密度化","#d97736")}
          ${l(530,174,162,74,"必須リソグラフィ","High-NA EUV 単露光","M1極細ピッチの一発形成","#7c3aed")}

          ${r(359,189,92,314,1,"ピンアクセス衝突の劇的減少","ND2D1など複合CFETセルの配線率向上","#d97736","start")}
          ${r(429,149,376,314,2,"imec VLSI 2026 DTCO実証","電力・性能を損なわずブロック面積を圧縮","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"ゲートピッチ（CPP）対 M1配線ピッチの比を1:1から2:1へ倍増",line2:"High-NA EUV単露光で極細M1コムを実現しピン到達性を改善"},{label:"撮影・画質への恩恵",line1:"CFET時代の深刻なセル内配線渋滞を解消し実効密度を引上げ",line2:"自動配置配線（P&R）の迂回遅延を減らし省エネ化に貢献"},{label:"実機・2026学会諸元",line1:"ギア比 GR = 2:1（A7ノード CFET標準セル設計）",line2:"imec VLSI 2026 DTCO研究（ND2D1等ベンチマーク検証）"}]});case"xv2_nbti_pbti_trap_monitor":return o({badge:"X2-42",zone:"beol",nodeTag:"RELIABILITY · BTI CANARY",title:"オンダイ原子水素トラップ「NBTI / PBTI 経年劣化リアルタイム監視カナリアセル」",analogy:"炭鉱のカナリアのように少し早く年を取る監視セルを内蔵し、数年後の劣化を先読み補正",metric:"ΔVth リアルタイム補償",scaleLabel:"10-YEAR AGING GUARD",accent:"#ef4444",accentSoft:"#fef2f2",art:e=>`
          <!-- Twin Ring Oscillator Canary Architecture (Stressed vs Unstressed Reference) -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/>
          <text x="268" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#991b1b">ツイン・リングオシレータ劣化監視（ストレスセル vs 基準セル）</text>

          <!-- Top: Stressed Canary Ring (Accelerates NBTI/PBTI!) -->
          <rect x="94" y="120" width="164" height="62" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.4"/>
          <text x="176" y="140" text-anchor="middle" font-size="9.0" font-weight="900" fill="#dc2626">① 加速ストレス RO</text>
          <text x="176" y="156" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">常時DCバイアス印加</text>
          <text x="176" y="170" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ef4444">f_stress 低下（ΔVth↑）</text>

          <!-- Bottom: Fresh Unstressed Reference Ring -->
          <rect x="94" y="198" width="164" height="62" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
          <text x="176" y="218" text-anchor="middle" font-size="9.0" font-weight="900" fill="#065f46">② 無劣化リファレンス RO</text>
          <text x="176" y="234" text-anchor="middle" font-size="7.8" font-weight="700" fill="#047857">測定時のみ一瞬ON</text>
          <text x="176" y="248" text-anchor="middle" font-size="8.0" font-weight="800" fill="#059669">f_ref 一定（初期値保持）</text>

          <!-- Beat Frequency Comparator -> AVFS Voltage Trim -->
          <path d="M 258 151 L 298 184" stroke="#ef4444" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>
          <path d="M 258 229 L 298 198" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_green)"/>

          <rect x="304" y="146" width="142" height="90" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="375" y="168" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fde047">ビート周波数比較器</text>
          <text x="375" y="186" text-anchor="middle" font-size="8.4" font-weight="800" fill="#38bdf8">Δf = f_ref − f_stress</text>
          <text x="375" y="204" text-anchor="middle" font-size="8.0" fill="#e2e8f0">→ PMICへ +ΔV_DD 補正</text>
          <text x="375" y="222" text-anchor="middle" font-size="8.0" font-weight="800" fill="#6ee7b7">初期ガードバンド大幅削減!</text>

          <!-- Right Panel: Si-H Bond Breaking Physics -->
          <rect x="480" y="88" width="212" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="586" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">BTI 経年劣化の原子メカニズム</text>
          <circle cx="536" cy="148" r="14" fill="url(#${e}_cyan)"/>
          <text x="536" y="152" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">Si</text>
          <line x1="550" y1="148" x2="594" y2="148" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2"/>
          <text x="572" y="140" text-anchor="middle" font-size="7.6" font-weight="900" fill="#dc2626">切断!</text>
          <circle cx="608" cy="148" r="11" fill="#fde047" stroke="#a16207"/>
          <text x="608" y="152" text-anchor="middle" font-size="8.4" font-weight="900" fill="#713f12">H</text>
          <text x="586" y="180" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">高温＋電界でSi-H結合が乖離し</text>
          <text x="586" y="194" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">界面トラップ(D_it)が増加 → Vth上昇</text>
          ${l(496,212,180,58,"AVFS 適応電圧補正","初期余剰電力 −8〜12%","10年後の劣化分を先払いしない!","#059669")}

          ${r(375,236,94,314,1,"ビート周波数でサブmV劣化検知","ΔVth変化をリアルタイム数値化","#ef4444","start")}
          ${r(586,236,376,314,2,"適応電圧周波数制御（AVFS）連携","新品時は超低電圧・経年時に最適微増","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"加速ストレスROと基準ROのビート周波数差でΔVthを測定",line2:"Si-H結合乖離によるNBTI/PBTI進行をオンダイ常時診断"},{label:"撮影・画質への恩恵",line1:"新品時に10年劣化分の無駄な高電圧を掛けず省エネ撮影",line2:"何年使い込んでも30fps連写や4K録画の安定性を維持"},{label:"実機・2026学会諸元",line1:"サブmV解像度 ΔVth 検知 ＋ AVFS動的電源トリミング",line2:"2nm GAA高電界環境における10年寿命保証の中核回路"}]});case"xv2_backside_ntsv_landing":return o({badge:"X2-43",zone:"bspdn_cool",nodeTag:"BSPDN · nTSV LANDING",title:"裏面「ナノTSV シリサイド着地パッド ＆ キャリアウェハー接合シーム」",analogy:"従来の1/500断面積の極細縦穴を裏側から掘り、六角形シリサイドの的にピタリ着地させる神業",metric:"断面積 従来TSVの 1/500",scaleLabel:"nTSV DIA: ~100–250 nm",accent:"#b45309",accentSoft:"#fffbeb",art:e=>`
          <!-- Cross Section: Carrier Wafer Bond Seam (Top) -> Frontside -> GAA -> nTSV Landing Pad -> Backside BM0 -->
          <rect x="74" y="88" width="406" height="196" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.3"/>
          <text x="277" y="105" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">反転処理構造：キャリア接合シーム ＆ 裏面nTSVシリサイド着地断面</text>

          <!-- Top Carrier Wafer + SiCN Fusion Seam -->
          <rect x="94" y="114" width="366" height="22" rx="3" fill="#475569"/>
          <text x="277" y="128.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#e2e8f0">支持キャリアウェハー（薄化時の機械剛性を保持）</text>
          <rect x="94" y="136" width="366" height="8" fill="#38bdf8"/>

          <!-- Frontside BEOL + GAA Layer -->
          <rect x="94" y="144" width="366" height="36" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="277" y="165" text-anchor="middle" font-size="8.8" font-weight="900" fill="#1e3a8a">表面 BEOL 信号配線 ＆ 2nm GAA トランジスタ層</text>

          <!-- Hexagonal TiSi2 / W Landing Pads -->
          ${[166,277,388].map(t=>`
            <polygon points="${t-26},180 ${t+26},180 ${t+18},194 ${t-18},194" fill="url(#${e}_gold)" stroke="#92400e" stroke-width="1.2"/>
          `).join("")}

          <!-- Thinned 300nm Silicon traversed by Tapered High-AR nTSVs with Oxide Liner! -->
          <rect x="94" y="194" width="366" height="50" fill="url(#${e}_si)"/>
          ${[166,277,388].map(t=>`
            <polygon points="${t-15},194 ${t+15},194 ${t+19},244 ${t-19},244" fill="#bae6fd"/>
            <polygon points="${t-10},194 ${t+10},194 ${t+14},244 ${t-14},244" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="0.9"/>
          `).join("")}

          <!-- Backside Metal BM0 -->
          <rect x="94" y="244" width="366" height="26" rx="3" fill="url(#${e}_cu)"/>
          <text x="277" y="261" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">裏面電源メタル BM0（極低抵抗 垂直給電バス）</text>

          <!-- Right Panel: Conventional 3D TSV vs BSPDN nTSV -->
          <rect x="498" y="88" width="194" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="595" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">3D TSV vs ナノTSV</text>
          <circle cx="552" cy="162" r="34" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/>
          <text x="552" y="165" text-anchor="middle" font-size="8.0" font-weight="800" fill="#334155">従来TSV</text>
          <text x="552" y="176" text-anchor="middle" font-size="7.4" fill="#475569">φ 5 μm</text>
          <circle cx="642" cy="162" r="5" fill="#ea580c" stroke="#9a3412" stroke-width="1.2"/>
          <text x="642" y="182" text-anchor="middle" font-size="8.2" font-weight="900" fill="#b45309">nTSV</text>
          <text x="642" y="194" text-anchor="middle" font-size="7.4" font-weight="800" fill="#9a3412">φ ~150nm</text>
          ${l(510,212,170,58,"断面積スケール比","約 1 / 500 縮小!","超高密度セル直下へ着地","#b45309")}

          ${r(277,187,94,314,1,"TiSi₂ シリサイド着地パッド","オーバーエッチを防ぎ接触抵抗を極小化","#d97706","start")}
          ${r(388,220,376,314,2,"酸化膜ライナー＋W/Mo/Cu充填","300nm極薄Siを無ボイド貫通","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"SiCN融合キャリア接合後に300nm薄化し高AR極細nTSV開口",line2:"側壁絶縁ライナー＋W/Mo充填でシリサイド着地パッドへ直結"},{label:"撮影・画質への恩恵",line1:"従来の1/500断面積で全セル列直下へ高密度給電を実現",line2:"BSPDNの歩留まりと長期電気的信頼性を支える決定構造"},{label:"実機・2026学会諸元",line1:"nTSV径 ~100–250 nm（従来3D-TSV比 断面積1/500）",line2:"Intel PowerVia / TSMC A16 SPR / imec BSPDN中核工程"}]});default:return null}}function W(n){switch(n){case"xv2_scfet_5t1_sram":return o({badge:"X2-44",zone:"isp_mem",nodeTag:"imec · VLSI 2026 sCFET",title:"imec VLSI 2026「5T+1 スプリットゲート sCFET 超高密度SRAMセル」（面積−12.5%）",analogy:"2階建てCFETのゲートを上下別々に動かせるスプリット構造で、6T SRAMをさらに12.5%縮小",metric:"セル面積 −12.5% (5T+1)",scaleLabel:"SPLIT-GATE sCFET BITCELL",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Split-Gate sCFET 5T+1 Topology vs Standard 6T CFET -->
          <rect x="74" y="88" width="402" height="196" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="275" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1e3a8a">スプリットゲート sCFET 5T+1 SRAM（独立上下ゲート制御）</text>

          <!-- 3 Vertical CFET Columns inside Bitcell -->
          ${[{x:112,top:"PG-L (n)",bot:"PD-L (n)",split:!0},{x:226,top:"PU-L (p)",bot:"PU-R (p)",split:!1},{x:340,top:"PG-R (n)",bot:"PD-R (n)",split:!0}].map(t=>`
            <rect x="${t.x}" y="124" width="84" height="46" rx="5" fill="${t.split?"url(#"+e+"_cyan)":"url(#"+e+"_sige)"}"/>
            <text x="${t.x+42}" y="151" text-anchor="middle" font-size="8.8" font-weight="900" fill="#fff">${t.top}</text>
            <rect x="${t.x-4}" y="174" width="92" height="12" rx="2" fill="${t.split?"#f59e0b":"#94a3b8"}"/>
            <text x="${t.x+42}" y="183" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a">${t.split?"SPLIT GATE":"SHARED"}</text>
            <rect x="${t.x}" y="190" width="84" height="46" rx="5" fill="${t.split?"url(#"+e+"_blue)":"url(#"+e+"_sige)"}"/>
            <text x="${t.x+42}" y="217" text-anchor="middle" font-size="8.8" font-weight="900" fill="#fff">${t.bot}</text>
          `).join("")}

          <text x="275" y="258" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">通常CFETでは別列が必要なパスゲート(PG)を真上へ統合!</text>

          <!-- Right Panel: Area Reduction Chart -->
          ${l(494,94,198,58,"SRAMセル面積削減","−12.5%（vs 標準CFET）","GAA比では約−45%級圧縮","#2563eb")}
          ${l(494,162,198,56,"ビットセル構造","5T + 1 Split-Gate","読出・書込マージン維持","#059669")}
          ${l(494,228,198,52,"最新学会出典","imec VLSI 2026","A7世代超高密度キャッシュ","#7c3aed")}

          ${r(154,180,92,314,1,"上下分離スプリットゲート","ワード線(WL)と記憶ノードを縦に独立制御","#d97706","start")}
          ${r(382,214,376,314,2,"超コンパクト3列構成","オンダイAI/ISPキャッシュ容量を大幅増","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"2階建てCFETのゲートを上下分離し独立制御するsCFET構造",line2:"5T＋1スプリットゲート配置で標準CFET 6T比面積−12.5%"},{label:"撮影・画質への恩恵",line1:"超微細世代でも大容量L1/L2キャッシュの面積壁を突破",line2:"BIONZ次世代のオンチップAI推論＆RAW処理速度を引上げ"},{label:"実機・2026学会諸元",line1:"imec VLSI 2026 発表（sCFET 5T+1 SRAMセル）",line2:"A7ノード（CFET＋BSPDN）におけるSRAMスケーリング本命"}]});case"xv2_3d_fefet_2tnf_cim":return o({badge:"X2-45",zone:"isp_mem",nodeTag:"IEDM 2025 · 5.7 / 28.3",title:"3D垂直「2TnF HfZrO₂ 強誘電体ゲインセル AI-Attention CIM」",analogy:"データを置いたメモリ柱の中でそのままAIの掛け算を実行し、データ移動エネルギーを激減",metric:"不揮発メモリ内演算 (CIM)",scaleLabel:"3D VERTICAL HfZrO₂ FeFET",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- 3D Vertical 2TnF FeFET Pillar Cross-Section -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#0f172a" stroke="#a78bfa" stroke-width="1.5"/>
          <text x="268" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ddd6fe">3D垂直 Hf₀.₅Zr₀.₅O₂（HZO）強誘電体 FeFET マルチレベルCIM柱</text>

          <!-- 3 Vertical 3D FeFET Pillars with Stacked Wordline Rings -->
          ${[156,268,380].map((t,i)=>`
            <!-- Vertical Oxide Channel Core -->
            <rect x="${t-14}" y="122" width="28" height="142" rx="4" fill="url(#${e}_cyan)"/>
            <!-- Ferroelectric HfZrO2 Collar -->
            <rect x="${t-22}" y="132" width="8" height="122" fill="url(#${e}_hfo2)"/>
            <rect x="${t+14}" y="132" width="8" height="122" fill="url(#${e}_hfo2)"/>
            <!-- 3 Stacked Gate Wordline Rings (nF Ferroelectric Weights!) -->
            ${[142,182,222].map((f,a)=>`
              <rect x="${t-44}" y="${f}" width="22" height="20" rx="2" fill="url(#${e}_gold)"/>
              <rect x="${t+22}" y="${f}" width="22" height="20" rx="2" fill="url(#${e}_gold)"/>
              <text x="${t}" y="${f+13}" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">W${i}${a}</text>
            `).join("")}
          `).join("")}
          <text x="268" y="276" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fde047">キルヒホッフ電流和 I_out = Σ(V_in · G_ij) で行列積を一発演算!</text>

          <!-- Right Panel: Ferroelectric Polarization Hysteresis & CIM Gain -->
          <rect x="480" y="88" width="212" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="586" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">HZO 強誘電体ヒステリシス</text>
          <!-- Hysteresis Loop -->
          <path d="M 526 196 C 546 196 558 134 612 134 L 646 134 C 626 134 614 196 560 196 Z" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>
          <line x1="516" y1="165" x2="656" y2="165" stroke="#94a3b8" stroke-width="1"/>
          <line x1="586" y1="122" x2="586" y2="206" stroke="#94a3b8" stroke-width="1"/>
          <text x="646" y="146" font-size="8.0" font-weight="900" fill="#7c3aed">+P (多値)</text>
          <text x="524" y="190" font-size="8.0" font-weight="900" fill="#0284c7">−P (保持)</text>
          ${l(496,214,180,56,"Compute-in-Memory","データ移動電力 −90%","Transformer Attention直結","#7c3aed")}

          ${r(248,192,92,314,1,"HfZrO₂(HZO) 直交相強誘電体","CMOS完全互換・電源OFFでも重み保持","#7c3aed","start")}
          ${r(380,260,376,314,2,"3D垂直2TnFゲインセル構成","超高密度＆非破壊アナログ積和演算","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"垂直チャネル周囲に強誘電体HfZrO₂膜を巻き付けた3D FeFET",line2:"各セルのコンダクタンス重みでアナログ積和演算（CIM）を直接実行"},{label:"撮影・画質への恩恵",line1:"AI被写体認識Transformerのメモリ帯域ボトルネックを打破",line2:"不揮発性によりカメラ起動0.1秒で即AI認識スタンバイ可能"},{label:"実機・2026学会諸元",line1:"3D 2TnF HfZrO₂ FeFET（多値記憶・超高耐久・低書込電圧）",line2:"IEDM 2025 Paper 5.7 / 28.3 AI-Attention CIM実証"}]});case"xv2_igzo_2t0c_edram":return o({badge:"X2-46",zone:"isp_mem",nodeTag:"IEDM 2025 40-5 · IGZO 2T0C",title:"PE-ALD水素アニール「IGZO 2T0C コンデンサレス組込みDRAM」",analogy:"漏れ電流が100億分の1の酸化物スイッチを使い、巨大コンデンサなしで記憶を長時間保持",metric:"I_off < 10⁻²⁰ A / 保持 >1000s",scaleLabel:"CAPACITORLESS 2T0C BEOL",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Left: 2T0C Circuit & BEOL Stacked Cross-Section -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.3"/>
          <text x="268" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">IGZO 2T0C コンデンサレス eDRAM（配線層BEOLへ3D直接積層!）</text>

          <!-- Write Transistor (IGZO Ultra-Low Leakage!) -->
          <rect x="96" y="128" width="128" height="58" rx="7" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="160" y="150" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">Write Tr (IGZO)</text>
          <text x="160" y="168" text-anchor="middle" font-size="8.0" font-weight="800" fill="#d1fae5">I_off &lt; 10⁻²⁰ A/μm!</text>

          <!-- Floating Storage Node SN (Zero External Capacitor Needed!) -->
          <line x1="224" y1="157" x2="294" y2="157" stroke="#059669" stroke-width="3"/>
          <circle cx="259" cy="157" r="14" fill="#fef08a" stroke="#d97706" stroke-width="2"/>
          <text x="259" y="161" text-anchor="middle" font-size="9.0" font-weight="900" fill="#78350f">SN</text>
          <text x="259" y="186" text-anchor="middle" font-size="7.8" font-weight="800" fill="#b45309">ゲート容量のみで記憶!</text>

          <!-- Read Transistor (Non-Destructive Gain Read!) -->
          <rect x="294" y="128" width="144" height="58" rx="7" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
          <text x="366" y="150" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">Read Tr（非破壊読出）</text>
          <text x="366" y="168" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e0f2fe">リフレッシュ電力 −99%!</text>

          <!-- Stacked above 2nm Si CMOS Logic -->
          <rect x="96" y="210" width="342" height="54" rx="6" fill="url(#${e}_si)"/>
          <text x="267" y="233" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">下層：2nm GAA ISP / AI ロジック（低温&lt;350°Cで熱損傷ゼロ）</text>
          <text x="267" y="250" text-anchor="middle" font-size="8.0" fill="#6ee7b7">PE-ALD 成膜 ＋ 精密水素アニールで移動度・信頼性を同時向上</text>

          <!-- Right Panel: Retention Comparison -->
          <rect x="480" y="88" width="212" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="586" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">データ保持時間（無電源更新）</text>
          <text x="494" y="136" font-size="8.2" font-weight="700" fill="#dc2626">通常Si 1T1C DRAM</text>
          <rect x="494" y="142" width="32" height="16" rx="3" fill="#ef4444"/>
          <text x="534" y="154" font-size="8.6" font-weight="800" fill="#dc2626">64 ms（頻繁リフレッシュ）</text>
          <text x="494" y="182" font-size="8.2" font-weight="900" fill="#059669">IGZO 2T0C eDRAM</text>
          <rect x="494" y="188" width="180" height="18" rx="4" fill="url(#${e}_emerald)"/>
          <text x="584" y="201" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">&gt; 1,000 秒超（15,000倍!）</text>
          ${l(496,218,180,52,"SRAM比セル密度","3× 〜 4× 高密度","コンデンサ0個の極小2T構造","#059669")}

          ${r(160,186,92,314,1,"ワイドバンドギャップ酸化物IGZO","電子1個すら通さない超高絶縁オフ状態","#059669","start")}
          ${r(366,186,376,314,2,"BEOL配線層への多段3D積層","ISP直上へ数百MBの超高速キャッシュ実現","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"超低リークIGZO書込Tr＋読出Trの2T0C（コンデンサゼロ）構成",line2:"PE-ALD＋水素アニール制御で350°C以下のBEOL直接積層を実現"},{label:"撮影・画質への恩恵",line1:"SRAMの3–4倍密度で巨大フレームバッファを演算直上へ内蔵",line2:"リフレッシュ電力ほぼゼロでプリ撮影待機時の電池消耗を激減"},{label:"実機・2026学会諸元",line1:"オフ電流 <10⁻²⁰ A/μm・データ保持 >1,000s（DRAM比1.5万倍）",line2:"IEDM 2025 Paper 40-5 / ACS Nano 2026 実証"}]});case"xv2_sot_mram_mtj_weights":return o({badge:"X2-47",zone:"isp_mem",nodeTag:"IEDM 2025 · SOT-MRAM",title:"垂直磁化「SOT-MRAM スピン軌道トルク MTJ重みナノ柱」（IEDM 2025実証）",analogy:"電子の磁石の向き(スピン)を横流し電流でサブナノ秒反転し、AIモデルを無劣化・不揮発記憶",metric:"書込 < 1 ns / 耐久 > 10¹⁵回",scaleLabel:"p-MTJ NANOPILLAR: φ ~25 nm",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
          <!-- Perpendicular SOT-MRAM MTJ Nanopillar Cross-Section -->
          <rect x="74" y="88" width="388" height="196" rx="10" fill="#0f172a" stroke="#f472b6" stroke-width="1.5"/>
          <text x="268" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fbcfe8">3端子 垂直磁化 SOT-MRAM（読出経路と高速書込経路を完全分離!）</text>

          <!-- Top Electrode -->
          <rect x="206" y="118" width="124" height="16" rx="3" fill="url(#${e}_gold)"/>
          <text x="268" y="129.5" text-anchor="middle" font-size="7.8" font-weight="900" fill="#713f12">上部読出電極 (BL)</text>

          <!-- SAF Reference Layer (Fixed Magnetization UP) -->
          <rect x="218" y="136" width="100" height="26" rx="3" fill="url(#${e}_cyan)"/>
          <text x="268" y="153" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">↑ 固定磁化 SAF層 ↑</text>

          <!-- 1nm MgO Tunnel Barrier -->
          <rect x="218" y="164" width="100" height="12" fill="#fef08a"/>
          <text x="268" y="173" text-anchor="middle" font-size="7.4" font-weight="900" fill="#78350f">MgO トンネル障壁 (~1 nm)</text>

          <!-- Free Magnetic Layer (CoFeB: Switches UP/DOWN via Spin Hall Torque!) -->
          <rect x="218" y="178" width="100" height="28" rx="3" fill="url(#${e}_laser)" stroke="#ffffff" stroke-width="1.1"/>
          <text x="268" y="196" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">↕ 自由磁化 CoFeB層</text>

          <!-- Heavy-Metal Spin-Orbit Channel (β-W / Pt) carrying lateral write current! -->
          <rect x="106" y="208" width="324" height="28" rx="4" fill="url(#${e}_ru)" stroke="#e2e8f0" stroke-width="1.2"/>
          <line x1="124" y1="222" x2="404" y2="222" stroke="#f43f5e" stroke-width="2.6" marker-end="url(#${e}_arr_red)"/>
          <text x="268" y="225.5" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">重金属SOTチャネル（β-W / Pt：横電流 → 垂直スピン注入!）</text>
          <text x="268" y="258" text-anchor="middle" font-size="8.2" font-weight="700" fill="#f9a8d4">書込大電流がMgO障壁を通らない → 絶縁破壊ゼロ＆10¹⁵回書換耐久!</text>

          <!-- Right Panel: TMR & Speed KPIs -->
          ${l(480,94,212,56,"超高速スイッチング","< 0.5 〜 1.0 ns","L2/L3キャッシュ置換級速度","#db2777")}
          ${l(480,160,212,56,"書換耐久・不揮発","> 10¹⁵ サイクル","電源OFFでもAI重みを保持","#059669")}
          ${l(480,226,212,54,"待機電力（リーク）","完全 0 W","インスタント起動カメラ実現","#0284c7")}

          ${r(268,170,92,314,1,"磁気抵抗比 TMR > 200%","平行(低抵抗0)/反平行(高抵抗1)を高速判定","#d97706","start")}
          ${r(164,222,376,314,2,"スピンホール効果による無磁界反転","IEDM 2025 垂直SOT-MRAM量産適合実証","#db2777","start")}
        `,cards:[{label:"構造・メカニズム",line1:"β-W/Pt重金属のスピン軌道トルクでCoFeB磁化をサブns反転",line2:"書込電流がMgO障壁を通過しない3端子分離で耐久10¹⁵回超"},{label:"撮影・画質への恩恵",line1:"AI被写体認識の全重みを不揮発保持し電源ON即AF作動",line2:"SRAMの待機リーク電力を完全にゼロ化しバッテリー長寿命化"},{label:"実機・2026学会諸元",line1:"書込 <1 ns / 耐久 >10¹⁵回 / TMR >200% / 宇宙線耐性◎",line2:"IEDM 2025 垂直磁化SOT-MRAM＋BEOL統合実証"}]});case"xv2_gan_si_monolithic_ivr":return o({badge:"X2-48",zone:"bspdn_cool",nodeTag:"Intel / UCSD · VLSI 2026",title:"300mmモノリシック「GaN nMOS ＋ Si pMOS オンダイIVR電源ステージ」",analogy:"従来は基板の外に並べていた大電力降圧回路を、次世代GaN半導体でチップ内部へ直載せ",metric:"100MHz+ 駆動 / 効率 >90%",scaleLabel:"300mm MONOLITHIC GaN-on-Si",accent:"#eab308",accentSoft:"#fefce8",art:e=>`
          <!-- Monolithic 300mm GaN-on-Si Power Stage + On-Die Magnetic Inductor -->
          <rect x="74" y="88" width="424" height="196" rx="10" fill="#ffffff" stroke="#fde047" stroke-width="1.4"/>
          <text x="286" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#854d0e">300mmモノリシック GaN HEMT (高耐圧nMOS) ＋ Si pMOS オンダイ降圧IVR</text>

          <!-- High-Side GaN HEMT + Low-Side Si pMOS Bridge -->
          <rect x="94" y="122" width="144" height="72" rx="7" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.4"/>
          <text x="166" y="144" text-anchor="middle" font-size="9.8" font-weight="900" fill="#713f12">GaN HEMT (nMOS)</text>
          <text x="166" y="162" text-anchor="middle" font-size="8.0" font-weight="800" fill="#78350f">2DEG 高移動度電子ガス</text>
          <text x="166" y="178" text-anchor="middle" font-size="7.8" font-weight="700" fill="#92400e">バッテリー 7.2V→0.7V直変換!</text>

          <rect x="256" y="122" width="110" height="72" rx="7" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.3"/>
          <text x="311" y="146" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">Si pMOS</text>
          <text x="311" y="164" text-anchor="middle" font-size="7.8" fill="#e0f2fe">同一300mmウェハー</text>
          <text x="311" y="178" text-anchor="middle" font-size="7.8" font-weight="800" fill="#fef08a">3Dモノリシック融合</text>

          <!-- On-Die Spiral Magnetic Core Inductor -->
          <rect x="382" y="122" width="98" height="72" rx="7" fill="#0f172a" stroke="#eab308"/>
          <ellipse cx="431" cy="154" rx="34" ry="18" fill="none" stroke="#f59e0b" stroke-width="3.2"/>
          <ellipse cx="431" cy="154" rx="22" ry="10" fill="none" stroke="#fde047" stroke-width="2.2"/>
          <text x="431" y="185" text-anchor="middle" font-size="7.8" font-weight="800" fill="#fef08a">オンダイ極小コイル</text>

          <!-- Output Clean Multi-Domain Rails -->
          <rect x="94" y="212" width="386" height="52" rx="6" fill="#0f172a"/>
          <text x="287" y="232" text-anchor="middle" font-size="9.0" font-weight="900" fill="#6ee7b7">ドメイン別超高速DVFS出力（ナノ秒単位で電圧個別調整!）</text>
          <text x="287" y="250" text-anchor="middle" font-size="8.2" fill="#e2e8f0">ISP: 0.68V  |  AI NPU: 0.74V  |  SRAM: 0.55V  |  待機島: 0.0V</text>

          <!-- Right Panel: GaN Advantage Metrics -->
          ${l(514,94,178,56,"スイッチング周波数","> 100 MHz","外付け大型コイル全廃!","#eab308")}
          ${l(514,160,178,56,"オンダイ変換効率","ピーク > 90%","GaN低オン抵抗×低Q_g","#059669")}
          ${l(514,226,178,54,"基板面積削減","外付けPMIC縮小","超小型αボディ実現","#0284c7")}

          ${r(166,194,92,314,1,"300mm GaN-on-Si 異種統合","シリコンCMOS工場ラインで量産適合","#d97706","start")}
          ${r(431,194,376,314,2,"100MHz超高速オンダイIVR","30fps連写起動の電圧切替をナノ秒応答","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"300mmウェハー上で高耐圧GaN nMOSとSi pMOSをモノリシック融合",line2:"100MHz超の超高速スイッチングでオンダイ極小コイル降圧を実現"},{label:"撮影・画質への恩恵",line1:"外付け大型PMIC・インダクタを激減しカメラ本体をさらに小型化",line2:"各ISP/AIブロック電圧をナノ秒最適化し電力効率を極限まで向上"},{label:"実機・2026学会諸元",line1:"Intel / UCSD VLSI 2026 300mm GaN+Si オンダイIVR実証",line2:"駆動 >100 MHz・変換効率 >90%・高電力密度供給"}]});case"xv2_ucie_s_56g_d2d_phy":return o({badge:"X2-49",zone:"pkg35d",nodeTag:"ISSCC 2026 · UCIe-S 56G",title:"ISSCC 2026「UCIe-S 56 Gb/s/lane 超高密度チップレットD2D PHY」（>4 Tbps/mm）",analogy:"チップの端わずか1ミリ幅から毎秒4テラビット超のデータを送り出す、世界標準チップレット高速港",metric:"> 4 Tbps/mm / 0.25 pJ/bit",scaleLabel:"UCIe-S: 56 Gb/s/LANE",accent:"#0284c7",accentSoft:"#f0f9ff",art:e=>`
          <!-- Chiplet A <-> UCIe-S Shoreline Micro-Bundle <-> Chiplet B -->
          <rect x="74" y="90" width="164" height="178" rx="9" fill="url(#${e}_emerald)" stroke="#059669" stroke-width="1.4"/>
          <text x="156" y="116" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fff">Chiplet A (ISP)</text>
          <rect x="92" y="132" width="128" height="44" rx="5" fill="#0f172a" fill-opacity="0.35"/>
          <text x="156" y="152" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d1fae5">UCIe Protocol Layer</text>
          <text x="156" y="166" text-anchor="middle" font-size="7.6" fill="#fef08a">CRC + リトライ自動再送</text>
          <rect x="92" y="186" width="128" height="64" rx="5" fill="#0f172a" fill-opacity="0.55"/>
          <text x="156" y="208" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">56G TX/RX PHY</text>
          <text x="156" y="224" text-anchor="middle" font-size="7.8" fill="#6ee7b7">64データ＋冗長レーン</text>
          <text x="156" y="238" text-anchor="middle" font-size="7.8" fill="#fde047">省エネ 0.25 pJ/bit!</text>

          <!-- Ultra-Dense Shoreline Lanes (1mm edge > 4 Tbps!) -->
          <rect x="238" y="128" width="132" height="118" rx="4" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.3"/>
          ${Array.from({length:8},(t,i)=>{const f=140+i*13,a=i===7;return`<line x1="242" y1="${f}" x2="366" y2="${f}" stroke="${a?"#f59e0b":"#0284c7"}" stroke-width="${a?"2":"2.4"}" stroke-dasharray="${a?"4 2":"none"}"/>`}).join("")}
          <text x="304" y="118" text-anchor="middle" font-size="8.8" font-weight="900" fill="#0369a1">56 Gb/s × 高密度マイクロレーン</text>
          <text x="304" y="262" text-anchor="middle" font-size="8.2" font-weight="800" fill="#d97706">破線＝自動リペア予備レーン</text>

          <!-- Chiplet B -->
          <rect x="370" y="90" width="144" height="178" rx="9" fill="url(#${e}_hfo2)" stroke="#7c3aed" stroke-width="1.4"/>
          <text x="442" y="116" text-anchor="middle" font-size="10.2" font-weight="900" fill="#fff">Chiplet B (AI)</text>
          <rect x="384" y="138" width="116" height="50" rx="5" fill="#0f172a" fill-opacity="0.4"/>
          <text x="442" y="160" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ede9fe">先進パッケージ直結</text>
          <text x="442" y="176" text-anchor="middle" font-size="7.6" fill="#fef08a">CoWoS-L / EMIB-T</text>
          <rect x="384" y="198" width="116" height="52" rx="5" fill="#0f172a" fill-opacity="0.55"/>
          <text x="442" y="220" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">レイテンシ &lt; 2 ns</text>
          <text x="442" y="236" text-anchor="middle" font-size="7.8" fill="#c4b5fd">モノリシック同等遅延!</text>

          <!-- Right Panel KPIs -->
          ${l(530,94,162,56,"海岸線帯域密度","> 4.0 Tbps/mm","1mm幅で4K動画2万本分","#0284c7")}
          ${l(530,160,162,56,"転送エネルギー効率","~0.25 pJ/bit","従来PCIeの約 1/20","#059669")}
          ${l(530,226,162,54,"標準化規格","UCIe 2.0 / 3.0","ISSCC 2026 56G実証","#7c3aed")}

          ${r(304,178,92,314,1,"ソース同期フォワードクロック","低消費電力で56G PAM4/NRZを受信","#0284c7","start")}
          ${r(304,232,376,314,2,"IEEE 1838連携レーン自動修復","バンプ不良1本でも予備線へ即切替","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"UCIe-S標準に準拠した56 Gb/s/lane超高密度ダイ間PHY",line2:"シリコンブリッジ直結＋フォワードクロック＋予備レーン修復"},{label:"撮影・画質への恩恵",line1:"ISP・AI・動画チップレットを1枚の巨大チップのように結合",line2:"α・FX・VENICE各機種へ共通チップレットを自在組合せ展開"},{label:"実機・2026学会諸元",line1:"帯域密度 >4 Tbps/mm・エネルギー ~0.25 pJ/bit・遅延<2ns",line2:"ISSCC 2026 UCIe-S 56G/lane チップレットD2D最新実証"}]});case"xv2_hbm4_2048b_base_die":return o({badge:"X2-50",zone:"pkg35d",nodeTag:"ISSCC 2026 · HBM4 2048b",title:"HBM4「2048ビット超広幅ベースダイ・ロジックインターフェース」（>2 TB/s）",analogy:"データ道路の幅を一気に2,048車線へ倍増し、底面のカスタム演算ベースダイで超広帯域処理",metric:"2048-bit / > 2.0 TB/s",scaleLabel:"HBM4: 12-HI / 16-HI + LOGIC BASE",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Left: 12-Hi HBM4 DRAM Stack + Custom Foundry Logic Base Die -->
          <rect x="76" y="88" width="290" height="196" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="221" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">HBM4 12–16段積層DRAM ＋ ロジックベースダイ</text>

          <!-- 8 Visual DRAM Tiers representing 12-16 Hi Stack pierced by TSVs -->
          ${Array.from({length:6},(t,i)=>`
            <rect x="100" y="${116+i*16}" width="242" height="12" rx="2" fill="url(#${e}_blue)" stroke="#1e40af" stroke-width="0.7"/>
          `).join("")}
          ${[138,178,221,264,304].map(t=>`<rect x="${t-3}" y="116" width="6" height="96" fill="#fde047" opacity="0.88"/>`).join("")}
          <text x="221" y="166" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">12〜16段積層 1c DRAM ダイ群（TSV貫通）</text>

          <!-- Custom Foundry Logic Base Die (TSMC N4/N3/N2 Base Die!) -->
          <rect x="92" y="216" width="258" height="32" rx="4" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="221" y="236" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">先端ファウンドリ製 カスタムロジックベースダイ</text>

          <!-- 2048-bit Ultra-Wide Micro-Bump Highway -->
          ${Array.from({length:16},(t,i)=>`<rect x="${104+i*15}" y="250" width="7" height="16" rx="1" fill="url(#${e}_cu)"/>`).join("")}
          <text x="221" y="278" text-anchor="middle" font-size="8.4" font-weight="900" fill="#b45309">2,048-bit 超広幅並列バス（HBM3E 1024-bitの2倍!）</text>

          <!-- Right Panel: HBM3E vs HBM4 Comparison -->
          <rect x="386" y="88" width="306" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="539" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">HBM3E vs HBM4 世代比較（1スタック）</text>
          ${l(398,120,134,68,"I/O バス幅","1024 → 2048 bit","2倍の超並列車線化!","#2563eb")}
          ${l(546,120,134,68,"実効帯域/スタック","> 2.0 TB/s","16K RAW・巨大AIモデル即読","#059669")}
          <rect x="398" y="200" width="282" height="72" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="539" y="220" text-anchor="middle" font-size="9.0" font-weight="900" fill="#1e40af">ベースダイ・ロジック化の革新（2026年標準）</text>
          <text x="539" y="238" text-anchor="middle" font-size="8.2" font-weight="600" fill="#1e3a8a">最下層ベースダイへ先端CMOSロジック（カスタムPHY・</text>
          <text x="539" y="254" text-anchor="middle" font-size="8.2" font-weight="600" fill="#1e3a8a">Near-Memory AI前処理）を直接作り込み低電圧・高速化!</text>

          ${r(221,232,92,314,1,"32独立チャネル×64bit並列制御","マルチストリームISP＆AIアクセス無衝突","#059669","start")}
          ${r(221,260,376,314,2,"2048本同時・低クロック省エネ駆動","高周波化せず帯域倍増で発熱を抑制","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"I/O幅を1024→2048bitへ倍増し32独立チャネルで並列アクセス",line2:"最下層ベースダイに先端ロジックCMOSを採用しPHY/演算統合"},{label:"撮影・画質への恩恵",line1:"将来のプロシネマ機で16K RAW連写＆マルチモーダルAIを同時処理",line2:"低動作クロックのまま2TB/s超帯域を稼ぎ省電力化を実現"},{label:"実機・2026学会諸元",line1:"JEDEC HBM4（2048-bit・>2.0 TB/s/stack・12–16Hi積層）",line2:"ISSCC 2026 発表・2026年サンプル→量産立ち上げ世代"}]});case"xv2_gesi_110ghz_eam_cpo":return o({badge:"X2-51",zone:"pkg35d",nodeTag:"imec · IEDM 2025 41-3",title:">110 GHz Cバンド「GeSi電界吸収型光変調器（EAM）＆ Ge受光素子」",analogy:"わずか数十μmの極小GeSi結晶で毎秒1100億回以上レーザー光を点滅させる超高速光シャッター",metric:"帯域 >110 GHz / 200G+/lane",scaleLabel:"GeSi EAM: LENGTH ~40 μm",accent:"#e11d48",accentSoft:"#fff1f2",art:e=>`
          <!-- GeSi EAM Waveguide + GSG RF Traveling-Wave Electrodes -->
          <rect x="74" y="88" width="424" height="196" rx="10" fill="#0f172a" stroke="#f43f5e" stroke-width="1.5"/>
          <text x="286" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fda4af">Cバンド（1550 nm）GeSi 量子閉じ込めシュタルク効果（FK効果）光変調器</text>

          <!-- Continuous CW Laser In -->
          <line x1="88" y1="186" x2="174" y2="186" stroke="#f43f5e" stroke-width="5"/>
          <text x="128" y="174" text-anchor="middle" font-size="8.4" font-weight="900" fill="#fda4af">CW 連続レーザー</text>
          <text x="128" y="206" text-anchor="middle" font-size="7.6" fill="#94a3b8">1550 nm C-Band</text>

          <!-- Compact GeSi EAM Active Core sandwiched by GSG RF Electrodes -->
          <rect x="174" y="132" width="142" height="24" rx="3" fill="url(#${e}_gold)"/>
          <text x="245" y="147.5" text-anchor="middle" font-size="8.0" font-weight="900" fill="#713f12">GSG 高周波RF電極 (>110GHz)</text>
          <rect x="174" y="160" width="142" height="52" rx="6" fill="url(#${e}_sige)" stroke="#fda4af" stroke-width="1.5"/>
          <text x="245" y="182" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">GeSi 電界吸収コア</text>
          <text x="245" y="198" text-anchor="middle" font-size="7.8" fill="#ffe4e6">電界ONで光吸収 / OFFで透過</text>
          <rect x="174" y="216" width="142" height="20" rx="3" fill="url(#${e}_gold)"/>
          <text x="245" y="229.5" text-anchor="middle" font-size="7.8" font-weight="900" fill="#713f12">GND 電極（超低容量 &lt; 20 fF）</text>

          <!-- Modulated >200 Gb/s Optical Pulses Out -> Ge Photodiode -->
          ${[328,356,384,412].map(t=>`<rect x="${t}" y="178" width="16" height="16" rx="8" fill="#ec4899" stroke="#ffffff" stroke-width="0.9"/>`).join("")}
          <rect x="440" y="162" width="46" height="48" rx="6" fill="url(#${e}_cyan)" stroke="#bae6fd"/>
          <text x="463" y="184" text-anchor="middle" font-size="8.6" font-weight="900" fill="#fff">Ge</text>
          <text x="463" y="198" text-anchor="middle" font-size="7.6" font-weight="800" fill="#e0f2fe">PD受光</text>
          <text x="380" y="214" text-anchor="middle" font-size="8.2" font-weight="900" fill="#f9a8d4">200+ Gb/s PAM4 光パルス!</text>

          <!-- Right Panel: Frequency Response Plot >110 GHz -->
          <rect x="514" y="88" width="178" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="603" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">光電応答帯域（S₂₁）</text>
          <line x1="530" y1="208" x2="678" y2="208" stroke="#475569" stroke-width="1.2"/>
          <line x1="530" y1="126" x2="530" y2="208" stroke="#475569" stroke-width="1.2"/>
          <line x1="530" y1="164" x2="676" y2="164" stroke="#94a3b8" stroke-dasharray="3 2"/>
          <text x="676" y="160" text-anchor="end" font-size="7.4" fill="#64748b">−3 dBライン</text>
          <path d="M 530 134 L 610 140 Q 648 148 662 168 L 674 192" fill="none" stroke="#e11d48" stroke-width="2.6"/>
          <circle cx="660" cy="164" r="4" fill="#e11d48"/>
          <text x="646" y="198" text-anchor="end" font-size="8.6" font-weight="900" fill="#be123c">&gt; 110 GHz!</text>
          ${l(524,218,158,54,"素子長（超小型）","~40 μm（MZMの1/50）","低消費電力・高密度実装","#e11d48")}

          ${r(245,186,92,314,1,"フランツ・ケルディッシュ電界吸収","リング型と違い温度ドリフト耐性が抜群","#e11d48","start")}
          ${r(463,210,376,314,2,"同一Siフォトニクス上のGe受光器","送受信ワンチップCPOの心臓部","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"長さ約40μmのGeSi導波路で電界により光吸収率を高速変調",line2:"従来マッハツェンダー変調器の1/50サイズで110GHz超を達成"},{label:"撮影・画質への恩恵",line1:"温度変化に強く放送・シネマ撮影現場の屋外でも安定光通信",line2:"1レーン200Gb/s超の光伝送を極小フットプリントで実現"},{label:"実機・2026学会諸元",line1:"EO帯域 >110 GHz（Cバンド 1550 nm）/ 極小容量 <20 fF",line2:"imec IEDM 2025 Paper 41-3 GeSi EAM＆Ge PD実証"}]});case"xv2_microfluidic_si_cooler":return o({badge:"X2-52",zone:"bspdn_cool",nodeTag:"imec · IEDM 2025 17-3",title:"シリコン直彫り「3D ICマイクロ流体・極微ピンフィン液冷マニホールド」",analogy:"グリスも銅板も介さず、チップのシリコン背面へ直接ミクロの水路を彫り冷却液を流す究極放熱",metric:"熱流束 > 1 kW/cm² / TIM不要",scaleLabel:"MICRO-PIN FIN: 50 μm PITCH",accent:"#0891b2",accentSoft:"#ecfeff",art:e=>`
          <!-- Direct-to-Silicon Microfluidic Cutaway Cross-Section -->
          <rect x="74" y="88" width="424" height="196" rx="10" fill="#ffffff" stroke="#67e8f9" stroke-width="1.4"/>
          <text x="286" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e7490">チップ背面シリコン直彫り マイクロ流体ジェット衝突＆ピンフィン冷却</text>

          <!-- Top: Active 2nm GAA / 3D IC Heat-Generating Core -->
          <rect x="94" y="116" width="384" height="32" rx="4" fill="url(#${e}_heat)"/>
          <text x="286" y="136" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffffff">2nm GAA / 3D積層チップ 発熱面（ホットスポット直下）</text>

          <!-- Direct-Etched Silicon Micro-Pin-Fin Array bathed in Coolant! -->
          <rect x="94" y="148" width="384" height="68" fill="#cffafe" stroke="#06b6d4" stroke-width="1.3"/>
          ${Array.from({length:11},(t,i)=>`
            <rect x="${112+i*33}" y="148" width="14" height="48" rx="2" fill="url(#${e}_si)" stroke="#0e7490" stroke-width="0.7"/>
          `).join("")}
          <!-- Turbulent Coolant Flow Arrows -->
          <path d="M 102 204 Q 148 186 196 204 T 290 204 T 384 204 T 466 204" fill="none" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${e}_arr_blue)"/>
          <text x="286" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0369a1">冷却流体（誘電液／純水）高速乱流通過 — 熱界面抵抗 R_TIM = 0!</text>

          <!-- Bottom Jet-Impingement Nozzle Manifold -->
          <rect x="94" y="218" width="384" height="44" rx="5" fill="#1e293b"/>
          <text x="158" y="244" text-anchor="middle" font-size="8.8" font-weight="900" fill="#38bdf8">← 低温流入 (Inlet)</text>
          <text x="412" y="244" text-anchor="middle" font-size="8.8" font-weight="900" fill="#fb7185">温水排出 (Outlet) →</text>
          <path d="M 244 252 L 244 218 M 328 252 L 328 218" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#${e}_arr_blue)"/>

          <!-- Right Panel: Thermal Resistance Comparison -->
          <rect x="514" y="88" width="178" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="603" y="108" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">界面熱抵抗 R_th 比較</text>
          ${h(524,120,158,"× 従来TIM+IHS: 界面大",!1)}
          ${h(524,148,158,"○ Si直彫液冷: 界面ゼロ!",!0)}
          ${l(524,178,158,46,"除去可能熱流束","> 1,000 W/cm²","空冷の約10倍の冷却力","#0891b2")}
          ${l(524,230,158,44,"温度上昇 ΔT","従来比 −50%以下","imec IEDM 2025 17-3","#059669")}

          ${r(216,174,92,314,1,"DRIEシリコン直彫りピンフィン","熱伝達表面積を数倍化し乱流熱交換","#0891b2","start")}
          ${r(328,224,376,314,2,"マイクロジェット衝突ノズル","局所ホットスポットをピンポイント冷却","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"シリコンダイ背面を直接DRIEエッチングして極微ピンフィン形成",line2:"TIMグリスを排除し発熱源から数十μmの位置へ冷却液を直噴射"},{label:"撮影・画質への恩恵",line1:"3D積層チップの熱密度限界を突破し8K/120p無制限収録へ道筋",line2:"ジャンクション温度を劇的に下げリーク電力と暗電流雑音を抑制"},{label:"実機・2026学会諸元",line1:"ピンフィンピッチ ~50 μm / 冷却能力 >1 kW/cm² 級",line2:"imec IEDM 2025 Paper 17-3 3D-ICオンチップ液冷実証"}]});case"xv2_si_baw_clock_resonator":return o({badge:"X2-53",zone:"bspdn_cool",nodeTag:"IEDM 2025 · Paper 13-1",title:"マルチせん断モード「シリコンBAW オンダイ超高精度クロック共振器」",analogy:"外付け水晶振動子を追放し、チップ内部の極小AlScN/Si音叉で超高純度GHz基準拍を刻む",metric:"外付け水晶不要 / 高Q値",scaleLabel:"AlScN / Si BRAGG BAW",accent:"#eab308",accentSoft:"#fefce8",art:e=>`
          <!-- Multi-Shear Mode AlScN/Si BAW Resonator over Acoustic Bragg Reflector -->
          <rect x="74" y="88" width="414" height="196" rx="10" fill="#ffffff" stroke="#fde047" stroke-width="1.4"/>
          <text x="281" y="106" text-anchor="middle" font-size="9.6" font-weight="800" fill="#854d0e">オンダイ AlScN圧電 ／ シリコンマルチせん断モード BAW共振器断面</text>

          <!-- Top Interdigitated Excitation Electrodes -->
          ${[166,224,282,340,398].map(t=>`<rect x="${t-16}" y="118" width="32" height="14" rx="2" fill="url(#${e}_gold)" stroke="#a16207"/>`).join("")}
          <!-- AlScN Piezo Film -->
          <rect x="130" y="132" width="302" height="24" rx="3" fill="url(#${e}_emerald)"/>
          <text x="281" y="147.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">AlScN 圧電励振膜（電気 ⇄ 超高周波せん断音波）</text>

          <!-- Single-Crystal Silicon Acoustic Resonant Body with Standing Shear Wave! -->
          <rect x="130" y="158" width="302" height="44" rx="3" fill="url(#${e}_cyan)"/>
          <path d="M 142 180 Q 178 162 214 180 T 286 180 T 358 180 T 420 180" fill="none" stroke="#fef08a" stroke-width="2.6"/>
          <path d="M 142 180 Q 178 198 214 180 T 286 180 T 358 180 T 420 180" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="3 2"/>
          <text x="281" y="197" text-anchor="middle" font-size="7.8" font-weight="900" fill="#083344">単結晶Si マルチせん断モード定在波（高Q値・低TCF）</text>

          <!-- Acoustic Bragg Reflector Mirror (Alternating High/Low Impedance SiO2 / W Layers!) -->
          ${[204,218,232,246].map((t,i)=>`
            <rect x="116" y="${t}" width="330" height="11" fill="${i%2===0?"#cbd5e1":"#334155"}"/>
          `).join("")}
          <text x="281" y="272" text-anchor="middle" font-size="8.2" font-weight="800" fill="#334155">音響ブラッグ反射鏡（SiO₂/W多層膜で振動エネルギーを完全閉じ込め!）</text>

          <!-- Right Panel: Benefits vs External Quartz Crystal -->
          ${l(506,94,186,56,"外付けTCXO比較","体積 1/100 統合","基板実装面積＆耐衝撃性向上","#eab308")}
          ${l(506,160,186,56,"共振モード","マルチせん断BAW","高Q値・サブ100fs基準源","#059669")}
          ${l(506,226,186,54,"最新学会出典","IEDM 2025 Paper 13-1","CMOSオンダイ直接集積","#0284c7")}

          ${r(281,180,92,314,1,"AlScN＋単結晶Si複合共振","落下衝撃・シャッター振動でも周波数不変","#059669","start")}
          ${r(380,232,376,314,2,"音響ブラッグミラー反射壁","基板への音響漏れを防ぎ超高Q値達成","#475569","start")}
        `,cards:[{label:"構造・メカニズム",line1:"AlScN圧電膜と単結晶Siのマルチせん断モード音響共振を利用",line2:"直下のSiO₂/W音響ブラッグ鏡で振動を閉じ込め超高Q値を実現"},{label:"撮影・画質への恩恵",line1:"外付け水晶振動子の落下割れリスクと基板占有スペースを解消",line2:"高周波GHz直接発振でADPLLのジッタと消費電力を大幅削減"},{label:"実機・2026学会諸元",line1:"CMOSプロセス完全適合オンダイBAW共振器（高Q・耐振動）",line2:"IEDM 2025 Paper 13-1 オンダイ高精度クロック源実証"}]});case"xv2_sidechannel_ecc_guard":return o({badge:"X2-54",zone:"bspdn_cool",nodeTag:"2026 SECURITY · WDDL + ECC",title:"デュアルレール「サイドチャネル電力マスキング ＆ AI重みECC自動修復ガード」",analogy:"常に「表と裏のペア」で同じ電気を使い秘密鍵のクセを消し去り、宇宙線1bit化けも即修復",metric:"DPA相関 → 0 / SECDED ECC",scaleLabel:"WDDL MASKING + ACTIVE SHIELD",accent:"#0d9488",accentSoft:"#f0fdfa",art:e=>`
          <!-- Top Active Faraday Tamper Mesh Canopy -->
          <rect x="74" y="86" width="424" height="32" rx="6" fill="url(#${e}_cu)" stroke="#9a3412" stroke-width="1.3"/>
          <path d="M 88 102 H 484 M 118 88 V 116 M 178 88 V 116 M 238 88 V 116 M 298 88 V 116 M 358 88 V 116 M 418 88 V 116" stroke="#fde047" stroke-width="1.3" opacity="0.75"/>
          <text x="286" y="106" text-anchor="middle" font-size="9.0" font-weight="900" fill="#ffffff">最上層アクティブ・ファラデー改ざん検知メッシュ（プローブ切断→鍵即消去）</text>

          <!-- Left: Conventional Single-Rail Power Trace (Leaks Secret Key!) -->
          <rect x="74" y="130" width="204" height="154" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          ${h(84,138,184,"× 通常回路: 電力波形で鍵漏洩",!1)}
          <path d="M 92 224 L 108 176 L 124 224 L 146 218 L 166 176 L 184 224 L 204 220 L 224 176 L 244 224" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <text x="108" y="172" text-anchor="middle" font-size="8.0" font-weight="900" fill="#dc2626">1</text>
          <text x="146" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#64748b">0</text>
          <text x="166" y="172" text-anchor="middle" font-size="8.0" font-weight="900" fill="#dc2626">1</text>
          <text x="204" y="212" text-anchor="middle" font-size="8.0" font-weight="900" fill="#64748b">0</text>
          <text x="176" y="260" text-anchor="middle" font-size="8.2" font-weight="700" fill="#991b1b">「1」だけ電力スパイク → 秘密鍵解読!</text>

          <!-- Right: Dual-Rail WDDL Masked Trace (Flat Constant Power!) -->
          <rect x="292" y="130" width="206" height="154" rx="8" fill="#ffffff" stroke="#5eead4" stroke-width="1.3"/>
          ${h(302,138,186,"○ デュアルレール: 電力完全平坦",!0)}
          <!-- True + Complement Rails summing to FLAT line! -->
          <path d="M 310 210 L 328 182 L 346 210 L 368 210 L 386 182 L 404 210" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3 2"/>
          <path d="M 310 182 L 328 210 L 346 182 L 368 182 L 386 210 L 404 182" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2"/>
          <line x1="308" y1="172" x2="482" y2="172" stroke="#0d9488" stroke-width="3.2"/>
          <text x="395" y="236" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f766e">I(True) + I(Comp) = 常に一定!</text>
          <text x="395" y="256" text-anchor="middle" font-size="8.0" font-weight="700" fill="#047857">DPA/EMAサイドチャネル相関 → 0</text>

          <!-- Far Right: Cosmic-Ray AI Weight SECDED ECC Scrubber -->
          <rect x="514" y="88" width="178" height="196" rx="10" fill="#0f172a" stroke="#14b8a6" stroke-width="1.4"/>
          <text x="603" y="108" text-anchor="middle" font-size="9.4" font-weight="900" fill="#5eead4">宇宙線ソフトエラー修復</text>
          <rect x="526" y="122" width="154" height="44" rx="5" fill="#1e293b" stroke="#f43f5e"/>
          <text x="603" y="140" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fda4af">高山・航空機で中性子衝突</text>
          <text x="603" y="156" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff" style="font-family: ui-monospace, monospace;">0110[1→0]101</text>
          <path d="M 603 166 L 603 190" stroke="#10b981" stroke-width="2.4" marker-end="url(#${e}_arr_green)"/>
          <rect x="526" y="194" width="154" height="46" rx="5" fill="#065f46" stroke="#34d399"/>
          <text x="603" y="213" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">SECDED ECC 常時巡回</text>
          <text x="603" y="229" text-anchor="middle" font-size="8.0" fill="#a7f3d0">1-bit 即自動修復・2-bit 検知</text>
          <text x="603" y="264" text-anchor="middle" font-size="8.0" font-weight="700" fill="#99f6e4">AI重み・SRAM無停止保護</text>

          ${r(395,172,92,314,1,"相補デュアルレール WDDL論理","C2PA ECDSA秘密鍵への電力解析を無効化","#0d9488","start")}
          ${r(603,218,376,314,2,"バックグラウンドECCスクラビング","2nm極小電荷セルの宇宙線誤動作ゼロ","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"相補デュアルレール電力平坦化＋最上層アクティブ改ざん遮蔽網",line2:"AI重み＆SRAMキャッシュの常時SECDED ECCバックグラウンド修復"},{label:"撮影・画質への恩恵",line1:"報道用C2PA電子署名の秘密鍵を高度な物理攻撃から鉄壁防御",line2:"航空機・高山など放射線が多い環境でもAI-AF暴走・停止を防止"},{label:"実機・2026学会諸元",line1:"WDDL電力マスキング ＋ Active Shield ＋ SECDED ECC",line2:"2026年フラッグシップC2PA真正性カメラ必須セキュリティ基盤"}]});case"xv2_coupe_35d_interposer":return o({badge:"X2-55",zone:"pkg35d",nodeTag:"TSMC 3.5D · COUPE VLSI 2026",title:"TSMC 3.5D「COUPE 4.5μmピッチ光電融合マイクロインターポーザ」（VLSI 2026）",analogy:"電子ICと光ICを4.5μm縦積み直結し、4隅のV溝マイクロレンズから毎秒200Gbps超の光を放つ王冠",metric:"4.5 μm SoIC / >200 Gb/s/lane",scaleLabel:"TSMC COUPE: 4.5 μm EIC-on-PIC",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
          <!-- Cross Section: EIC Stacked via 4.5um SoIC directly on PIC + KOH V-Groove Microlens Fiber Dock! -->
          <rect x="74" y="88" width="446" height="196" rx="10" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.4"/>
          <text x="297" y="106" text-anchor="middle" font-size="9.6" font-weight="900" fill="#9d174d">TSMC 3.5D COUPE：電子IC（EIC）を光IC（PIC）真上へ 4.5 μm SoIC 直積!</text>

          <!-- Upper EIC Driver Die (N6 / 65nm CMOS) -->
          <rect x="96" y="118" width="212" height="44" rx="6" fill="url(#${e}_blue)" stroke="#1d4ed8" stroke-width="1.3"/>
          <text x="202" y="138" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">上層 電子IC（EIC：N6 高速ドライバ）</text>
          <text x="202" y="153" text-anchor="middle" font-size="7.8" fill="#dbeafe">寄生容量激減・超省エネ200G+変調駆動</text>

          <!-- 4.5um-Pitch SoIC-X Cu-Cu Vertical Micro-Columns -->
          ${Array.from({length:9},(t,i)=>`<rect x="${112+i*22}" y="162" width="10" height="22" fill="url(#${e}_cu)"/>`).join("")}
          <text x="202" y="176.5" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">4.5 μm SoIC-X 垂直接合</text>

          <!-- Lower PIC Silicon Photonics Die + Optical Waveguide -->
          <rect x="96" y="184" width="276" height="48" rx="6" fill="#0f172a" stroke="#ec4899" stroke-width="1.4"/>
          <line x1="112" y1="208" x2="366" y2="208" stroke="url(#${e}_laser)" stroke-width="4.2"/>
          <circle cx="176" cy="208" r="11" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
          <circle cx="242" cy="208" r="11" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="202" y="226" text-anchor="middle" font-size="8.0" font-weight="800" fill="#f9a8d4">下層 光IC（PIC：Si導波路＋WDM共振器）</text>

          <!-- Microlens + KOH-Etched V-Groove Single-Mode Fiber Array -->
          <ellipse cx="384" cy="208" rx="10" ry="18" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.6"/>
          <polygon points="400,224 504,224 504,242 400,242" fill="#94a3b8"/>
          <rect x="402" y="198" width="102" height="20" rx="10" fill="url(#${e}_laser)" stroke="#ffffff" stroke-width="1.2"/>
          <text x="453" y="211" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">単一モード光ファイバ</text>
          <text x="453" y="256" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0369a1">V溝自己整合＋レンズ (&lt;1dB)</text>

          <!-- CoWoS Base Interposer -->
          <rect x="96" y="242" width="276" height="28" rx="4" fill="url(#${e}_emerald)"/>
          <text x="234" y="260" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">3.5D CoWoS パッケージ基板（演算ダイ＋HBM4＋光統合）</text>

          <!-- Right Panel: COUPE Roadmap -->
          ${l(534,94,158,56,"EIC–PIC 垂直接合","4.5 μm SoIC-X","電気配線比 電力 1/3–1/5","#db2777")}
          ${l(534,160,158,56,"光伝送レート","> 200 Gb/s/lane","1.6T → 6.4T 光エンジン","#0284c7")}
          ${l(534,226,158,54,"光結合損失","< 1.0 dB","KOH V溝＋マイクロレンズ","#059669")}

          ${r(202,173,92,314,1,"4.5μm SoIC-X 3D光電融合","横並び配線を廃し寄生インダクタンス0","#db2777","start")}
          ${r(384,208,376,314,2,"4隅V溝＋マイクロレンズ結合","銅配線の物理限界を超える光の王冠","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"電子IC（EIC）を光IC（PIC）真上へ4.5μm SoIC-Xで垂直接合",line2:"4隅KOHエッチングV溝とマイクロレンズで光ファイバー低損失結合"},{label:"撮影・画質への恩恵",line1:"電気配線の距離・発熱限界を突破し超高速・超省エネデータ伝送",line2:"次世代プロシネマ・超高解像システムの光電融合標準インターフェース"},{label:"実機・2026学会諸元",line1:"TSMC 3.5D COUPE（SoIC 4.5μm + CoWoS + >200Gb/s/lane）",line2:"VLSI 2026 / TSMC 3DFabric 2026–2028年実用展開ロードマップ"}]});default:return null}}function K(n){switch(n){case"xv2_a14_nanoflex_pro_boost":return o({badge:"X2-56",zone:"feol",nodeTag:"TSMC A14 · IEDM 2026 3-2",title:"TSMC A14「NanoFlex Pro 第2世代GAA ＆ Boost Cell 異種セル高融合」",analogy:"狭い小道(省電力)と広い高速道路(爆速)の2種類の幅のナノシートを1ブロック内で自在に混載",metric:"SRAM < 0.017 μm²",scaleLabel:"SCALE: 10 nm · A14 2nd-GAA",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- Left: Mixed-Height Standard Cell Block (High-Density vs Boost Cell) -->
          <rect x="68" y="84" width="388" height="196" rx="10" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.3"/>
          <text x="262" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">同一セルブロック内 NanoFlex Pro 異種セル幅（W_eff）ダイナミック混載</text>

          <!-- Narrow Low-Power / High-Density Cell -->
          <rect x="84" y="114" width="144" height="148" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.15" stroke-dasharray="4 2"/>
          <text x="156" y="129" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">HD / 超省電力セル (狭W)</text>
          <!-- 3 Narrow GAA Nanosheets (nMOS + pMOS) -->
          ${[148,172,196].map(t=>`
            <rect x="106" y="${t}" width="36" height="10" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="0.8"/>
            <rect x="170" y="${t}" width="36" height="10" rx="3" fill="url(#${e}_sige)" stroke="#9f1239" stroke-width="0.8"/>
          `).join("")}
          <rect x="98" y="142" width="116" height="72" rx="4" fill="url(#${e}_hfo2)" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.1"/>
          <text x="156" y="232" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0f172a">待機リーク極小・面積最小</text>
          <text x="156" y="246" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">SRAM &lt; 0.017 μm²</text>

          <!-- Wide Boost Cell (High-Speed Critical Path) -->
          <rect x="242" y="114" width="198" height="148" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.35"/>
          <text x="341" y="129" text-anchor="middle" font-size="8.4" font-weight="800" fill="#c2410c">Boost Cell (広W_eff 臨界パス専用)</text>
          <!-- 4 Wide GAA Nanosheets -->
          ${[144,164,184,204].map(t=>`
            <rect x="256" y="${t}" width="76" height="11" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="0.9"/>
            <rect x="350" y="${t}" width="76" height="11" rx="3" fill="url(#${e}_sige)" stroke="#9f1239" stroke-width="0.9"/>
          `).join("")}
          <rect x="250" y="139" width="182" height="82" rx="4" fill="url(#${e}_cu)" fill-opacity="0.12" stroke="#ea580c" stroke-width="1.2"/>
          <text x="341" y="235" text-anchor="middle" font-size="8.0" font-weight="800" fill="#9a3412">駆動電流大幅ブースト (+15%速度)</text>
          <text x="341" y="248" text-anchor="middle" font-size="7.6" font-weight="700" fill="#c2410c">臨界パス遅延を局所的に即解消!</text>

          <!-- Right KPI Stack -->
          ${l(470,86,224,58,"A14 性能 / 電力ゲイン (vs N2)","+15% 速度 ／ −30% 電力","同電力で高速 or 同速度で省電力","#0284c7")}
          ${l(470,154,224,58,"世界最小クラス A14 SRAM","< 0.017 μm²","8年ぶりの大幅SRAMスケーリング","#7c3aed")}
          ${l(470,222,224,58,"ロジック密度向上","1.23× (異種セル最適化)","AI推論コアとISP制御を高密度融合","#059669")}

          ${r(142,177,84,314,1,"第2世代GAA 狭チャネルセル","常時稼働する背景ロジックを極小電力化","#0284c7","start")}
          ${r(332,170,356,314,2,"Boost Cell 広幅ナノシート","AF/AI演算のボトルネック経路だけを爆速化","#ea580c","start")}
        `,cards:[{label:"構造・メカニズム",line1:"第2世代GAAナノシート幅とセル高を柔軟混載するNanoFlex Pro",line2:"臨界パスのみ広幅Boost Cellを局所配置し面積増なく動作周波数向上"},{label:"撮影・画質への恩恵",line1:"AI被写体認識や30fps連写時のピーク演算を低発熱のまま瞬時処理",line2:"超高密度SRAM（<0.017μm²）でオンダイ画像キャッシュを大容量化"},{label:"実機・2026学会諸元",line1:"TSMC A14（1.4nm級）：N2比 速度+15%／消費電力−30%／密度1.23×",line2:"IEDM 2026 Paper 3-2（NanoFlex Pro & Boost Cell高融合実証）"}]});case"xv2_14a_ribbonfet2_powerdirect":return o({badge:"X2-57",zone:"feol",nodeTag:"Intel 14A · PDK 0.9 (2026)",title:"Intel 14A「RibbonFET 2 ＋ PowerDirect 直接S/D裏面給電 ＆ Turbo Cells」",analogy:"電気が表面の信号線に一切寄り道せず、床下の専用エレベータで各トランジスタの足元へ直結供給",metric:"直接S/D裏面給電 (PowerDirect)",scaleLabel:"PITCH: ~42 nm CPP · DIRECT BSPDN",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Cross-Section: Signal BEOL Top | RibbonFET 2 Center | PowerDirect Bottom -->
          <rect x="68" y="84" width="398" height="198" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
          <text x="267" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e3a8a">PowerDirect：ソース／ドレイン底面への完全直接コンタクト断面</text>

          <!-- Top: Signal-Only M0/M1 BEOL -->
          <rect x="84" y="112" width="366" height="32" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
          ${[112,166,224,286,348,402].map(t=>`<rect x="${t}" y="118" width="28" height="10" rx="2" fill="url(#${e}_blue)"/>`).join("")}
          <text x="267" y="139" text-anchor="middle" font-size="7.6" font-weight="800" fill="#334155">表面 BEOL（信号専用・電源配線ゼロで混雑解消!）</text>

          <!-- Middle: RibbonFET 2 (4 Stacked Ribbons + Epi S/D) -->
          <rect x="116" y="152" width="66" height="62" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.2"/>
          <text x="149" y="186" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">Source</text>
          <rect x="352" y="152" width="66" height="62" rx="6" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.2"/>
          <text x="385" y="186" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">Drain</text>

          <!-- Central Gate Stack wrapping 4 horizontal nanoribbons -->
          <rect x="182" y="148" width="170" height="70" rx="5" fill="url(#${e}_hfo2)" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.2"/>
          ${[156,171,186,201].map(t=>`
            <rect x="184" y="${t}" width="166" height="8.5" rx="3" fill="url(#${e}_si)" stroke="#38bdf8" stroke-width="1"/>
          `).join("")}
          <text x="267" y="145" text-anchor="middle" font-size="7.8" font-weight="800" fill="#5b21b6">RibbonFET 2（第2世代 水平積層ナノリボン）</text>

          <!-- Bottom: PowerDirect Direct Backside S/D Contacts + Thick Cu BSPDN -->
          <rect x="136" y="214" width="26" height="32" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.2"/>
          <rect x="372" y="214" width="26" height="32" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.2"/>
          <line x1="149" y1="244" x2="149" y2="218" stroke="#ffffff" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
          <line x1="385" y1="244" x2="385" y2="218" stroke="#ffffff" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
          <rect x="84" y="246" width="366" height="26" rx="4" fill="url(#${e}_cu)"/>
          <text x="267" y="263" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">裏面極太電源レール BSPDN（VDD / VSS → S/D底面へ最短直結!）</text>

          <!-- Right Panel: PowerVia vs PowerDirect Comparison -->
          ${h(482,86,212,"従来 PowerVia: 表面M0経由回り道",!1)}
          ${h(482,114,212,"PowerDirect: S/D底面へ直接着地",!0)}
          ${l(482,146,212,62,"14A ワット性能 (vs 18A)","+15–20% Perf/W","または同性能で消費電力 −25–35%","#2563eb")}
          ${l(482,218,212,62,"Turbo Cells + High-NA EUV","最高周波数を局所強化","0.55 NA 単一露光で微細化精度向上","#d97706")}

          ${r(149,230,86,314,1,"直接S/D裏面コンタクト","表面M0配線や埋設レールを介さずIRドロップ極小","#d97706","start")}
          ${r(267,182,344,314,2,"RibbonFET 2 ＋ Turbo Cells","静電制御強化と高駆動チャネルで超高速応答","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"第2世代GAA RibbonFET 2のS/D底面へ裏面電源が直接着地するPowerDirect",line2:"表面M0迂回を完全排除し、配線抵抗とIRドロップを劇的に最小化"},{label:"撮影・画質への恩恵",line1:"4K120p＋リアルタイムAI AF同時稼働時の局所電圧降下を抑止",line2:"Turbo Cellsの局所配置によりバッテリー持続時間と最高応答を両立"},{label:"実機・2026学会諸元",line1:"Intel 14A（2026 PDK 0.9）：18A比 Perf/W +15–20%・電力−25–35%",line2:"High-NA EUV（0.55 NA）単一パターニング＋PowerDirect量産世代"}]});case"xv2_outer_wall_forksheet_fet":return o({badge:"X2-58",zone:"feol",nodeTag:"imec A10 · VLSI 2025/26",title:"imec A10「アウターウォール・フォークシート（Outer-Wall Forksheet）FET」",analogy:"隣り合う細胞同士の間に極薄セラミック障壁を外壁として立て、狭小化と歪みパワーを同時回復",metric:"SRAM −22% / 駆動 +33%",scaleLabel:"p-p / n-n WALL: < 8 nm SiN",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Side-by-side: Inner-Wall (Old) vs Outer-Wall Forksheet (2025/26 Breakthrough) -->
          <rect x="68" y="84" width="212" height="196" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="174" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">従来 Inner-Wall Forksheet</text>
          <!-- Central Wall between nMOS & pMOS -->
          <rect x="167" y="118" width="14" height="114" rx="2" fill="#94a3b8" stroke="#475569"/>
          <!-- nMOS left, pMOS right touching central wall -->
          ${[132,160,188].map(t=>`
            <rect x="108" y="${t}" width="57" height="14" rx="2" fill="url(#${e}_cyan)"/>
            <rect x="183" y="${t}" width="57" height="14" rx="2" fill="url(#${e}_sige)"/>
          `).join("")}
          <text x="174" y="252" text-anchor="middle" font-size="8.0" font-weight="800" fill="#b91c1c">× 中央壁がp-n間の歪み応力を阻害</text>
          <text x="174" y="266" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">コンタクト抵抗・プロセス難度も増大</text>

          <!-- Right: Outer-Wall Forksheet (imec A10 Breakthrough) -->
          <rect x="292" y="84" width="240" height="196" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.45"/>
          <text x="412" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#5b21b6">新世代 Outer-Wall Forksheet（A10）</text>
          <!-- Outer SiN Walls on Left & Right Perimeter! -->
          <rect x="304" y="118" width="12" height="116" rx="2" fill="url(#${e}_hfo2)"/>
          <rect x="508" y="118" width="12" height="116" rx="2" fill="url(#${e}_hfo2)"/>
          <!-- Forked Gate wrapping 3 sides (top/bottom/inner) -->
          <rect x="318" y="122" width="188" height="106" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
          ${[134,162,190].map(t=>`
            <rect x="318" y="${t}" width="78" height="14" rx="2" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="0.9"/>
            <rect x="428" y="${t}" width="78" height="14" rx="2" fill="url(#${e}_sige)" stroke="#9f1239" stroke-width="0.9"/>
          `).join("")}
          <!-- Stress arrows inside channel -->
          <line x1="398" y1="169" x2="426" y2="169" stroke="#059669" stroke-width="2" marker-start="url(#${e}_arr_green)" marker-end="url(#${e}_arr_green)"/>
          <text x="412" y="248" text-anchor="middle" font-size="8.0" font-weight="800" fill="#065f46">○ 外壁配置でフルひずみ応力維持!</text>
          <text x="412" y="264" text-anchor="middle" font-size="7.8" font-weight="800" fill="#5b21b6">駆動電流 +33%回復 ＆ セル間超近接</text>

          <!-- Far Right KPIs -->
          ${l(544,86,152,58,"SRAM 面積削減","−22% (vs A14)","p-p / n-n間隔を極小化","#7c3aed")}
          ${l(544,154,152,58,"駆動電流回復","+33% Ion","完全チャネルひずみ保持","#059669")}
          ${l(544,222,152,58,"世代ブリッジ","GAA → CFET","imec A10 (1nm級) 本命","#0284c7")}

          ${r(310,174,86,314,1,"アウターSiN誘電体壁","セル外周に壁を移設し隣セルとの絶縁距離を圧縮","#7c3aed","start")}
          ${r(412,169,368,314,2,"連続チャネルひずみ開放","中央を完全解放し高移動度＋低容量を両立","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"誘電体分離壁をn-p間ではなくセル外周へ移したOuter-Wall Forksheet",line2:"フォーク型三面ゲート制御を維持しつつチャネルひずみ応力を完全保存"},{label:"撮影・画質への恩恵",line1:"GAAとCFETの狭間であるA10世代でSRAM面積をさらに22%圧縮",line2:"ISPのフレームバッファ＆AI重み保持SRAMを高歩留まりで大規模化"},{label:"実機・2026学会諸元",line1:"imec VLSI 2025/2026 実証（A10ノード向けOuter-Wall Forksheet）",line2:"SRAM面積−22%、従来フォークシート比で駆動電流+33%回復"}]});case"xv2_full_bdi_subfin_stopper":return o({badge:"X2-59",zone:"feol",nodeTag:"2nm Bulk GAA · Full BDI",title:"2nm GAA必須「全面ボトム誘電体絶縁（Full BDI）＆ サブチャネル遮断層」",analogy:"トンネルの床下全面に分厚い防水コンクリートを敷き詰め、地下水(リーク電流)の抜け道を完全に塞ぐ",metric:"床下パンチスルー −99%",scaleLabel:"Full BDI: ~12 nm SiN/SiO₂",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Cross-Section: Without BDI (Left) vs Full BDI (Right) -->
          <rect x="68" y="84" width="222" height="196" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="179" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">× 従来PTSドープ（BDIなし）</text>
          <!-- S/D + Channels + Bulk Si -->
          <rect x="86" y="186" width="186" height="48" rx="4" fill="url(#${e}_si)"/>
          <rect x="92" y="130" width="38" height="62" rx="3" fill="url(#${e}_cyan)"/>
          <rect x="228" y="130" width="38" height="62" rx="3" fill="url(#${e}_cyan)"/>
          ${[136,152,168].map(t=>`<rect x="130" y="${t}" width="98" height="8" rx="2" fill="#38bdf8"/>`).join("")}
          <!-- Parasitic Sub-fin Leakage Arrows! -->
          <path d="M 112 192 C 145 216 212 216 246 192" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#${e}_arr_red)"/>
          <text x="179" y="224" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fca5a5">寄生サブチャネル漏洩!</text>
          <text x="179" y="254" text-anchor="middle" font-size="7.8" font-weight="800" fill="#b91c1c">× 不純物散乱・待機電力増大・変動大</text>

          <!-- Right: Full Bottom Dielectric Isolation (Full BDI) -->
          <rect x="302" y="84" width="248" height="196" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.45"/>
          <text x="426" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">○ 全面ボトム誘電体絶縁（Full BDI）</text>
          <!-- Bulk Si Substrate -->
          <rect x="320" y="200" width="212" height="36" rx="4" fill="url(#${e}_si)"/>
          <text x="426" y="222" text-anchor="middle" font-size="7.8" font-weight="700" fill="#94a3b8">バルクSi基板（完全電気絶縁）</text>
          <!-- FULL BDI Continuous Dielectric Barrier! -->
          <rect x="320" y="184" width="212" height="16" rx="2" fill="url(#${e}_emerald)" stroke="#047857" stroke-width="1.2"/>
          <text x="426" y="195" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">Full BDI（SiN / SiO₂ 連続絶縁床）</text>
          <!-- S/D & GAA Sheets sitting cleanly ABOVE Full BDI -->
          <rect x="328" y="126" width="42" height="58" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <rect x="482" y="126" width="42" height="58" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <rect x="370" y="122" width="112" height="62" rx="3" fill="url(#${e}_hfo2)" fill-opacity="0.2" stroke="#7c3aed"/>
          ${[132,148,164].map(t=>`<rect x="370" y="${t}" width="112" height="8.5" rx="2" fill="#0284c7"/>`).join("")}
          <text x="426" y="254" text-anchor="middle" font-size="8.0" font-weight="800" fill="#065f46">○ SOI基板並の完全絶縁をバルク安価実現!</text>
          <text x="426" y="268" text-anchor="middle" font-size="7.6" font-weight="700" fill="#047857">S/D底面〜ゲート直下の漏洩路を100%物理遮断</text>

          <!-- Right Process KPIs -->
          ${l(562,86,134,58,"犠牲層エッチング","高Ge ~45% SiGe","最下層を選択除去→充填","#059669")}
          ${l(562,154,134,58,"オフ電流削減","I_off 桁違い低減","PTS高濃度ドープ不要化","#0284c7")}
          ${l(562,222,134,58,"寄生容量 C_j","S/D底面大幅削減","高速スイッチ＆低消費電力","#7c3aed")}

          ${r(426,192,92,314,1,"Full BDI 連続誘電体フロア","ゲート直下とS/D底面を一括遮断し寄生電流ゼロへ","#059669","start")}
          ${r(426,148,376,314,2,"純粋3段GAAチャネル動作","サブフィン寄生がなく理想的なサブスレッショルド特性","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"最下層の高Ge（~45%）SiGe犠牲層を選択除去しSiN/SiO₂で全面充填",line2:"ゲート直下からS/D底面まで連続絶縁するFull BDIでバルク漏洩を根絶"},{label:"撮影・画質への恩恵",line1:"カメラ待機中や撮影間のアイドルリーク電流を激減し電池持ちを改善",line2:"S/D接合容量の低減により高クロック駆動時の発熱も同時に抑制"},{label:"実機・2026学会諸元",line1:"2nm Bulk GAA量産必須構造（高Ge SiGe犠牲エッチ＋コンフォーマルBDI）",line2:"高価なSOIウェハーを使わずにSOI級の完全絶縁＆Vthばらつき低減を実現"}]});case"xv2_sdb_sagc_cell_isolation":return o({badge:"X2-60",zone:"feol",nodeTag:"2nm / A14 · 1-CPP Isolation",title:"標準セル高縮小の極意「SDB（シングル拡散ブレーク）＆ SAGC（自己整合ゲートカット）」",analogy:"マンションの部屋の間仕切りを2枚壁から極薄1枚壁(SDB)にし、廊下も幅12nm未満のレーザー刃(SAGC)で寸断",metric:"1 CPP分離 / カット幅 < 12 nm",scaleLabel:"CPP: 42–48 nm · SAGC < 12 nm",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Top-Down SEM Layout Plan View showing orthogonal SDB (vertical) & SAGC (horizontal) -->
          <rect x="68" y="84" width="388" height="196" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.35"/>
          <text x="262" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">標準セル上面レイアウト：直交する SDB（横分離）× SAGC（縦分離）</text>

          <!-- 4 Standard Cells (2x2 Grid) -->
          <!-- Active Diffusion Stripes -->
          <rect x="88" y="122" width="154" height="28" rx="4" fill="url(#${e}_cyan)" fill-opacity="0.85"/>
          <rect x="88" y="160" width="154" height="28" rx="4" fill="url(#${e}_sige)" fill-opacity="0.85"/>
          <rect x="276" y="122" width="160" height="28" rx="4" fill="url(#${e}_cyan)" fill-opacity="0.85"/>
          <rect x="276" y="160" width="160" height="28" rx="4" fill="url(#${e}_sige)" fill-opacity="0.85"/>

          <rect x="88" y="210" width="154" height="24" rx="4" fill="url(#${e}_sige)" fill-opacity="0.85"/>
          <rect x="88" y="242" width="154" height="24" rx="4" fill="url(#${e}_cyan)" fill-opacity="0.85"/>
          <rect x="276" y="210" width="160" height="24" rx="4" fill="url(#${e}_sige)" fill-opacity="0.85"/>
          <rect x="276" y="242" width="160" height="24" rx="4" fill="url(#${e}_cyan)" fill-opacity="0.85"/>

          <!-- Metal Gate Lines crossing vertically -->
          ${[112,150,188,224,298,336,374,412].map(t=>`
            <rect x="${t}" y="116" width="10" height="76" rx="1.5" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="0.7"/>
            <rect x="${t}" y="206" width="10" height="64" rx="1.5" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="0.7"/>
          `).join("")}

          <!-- VERTICAL SDB (Single Diffusion Break) Trench: 1 CPP only! -->
          <rect x="250" y="112" width="18" height="160" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
          <text x="259" y="196" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff" transform="rotate(-90 259 196)">SDB (1 CPP SiN壁)</text>

          <!-- HORIZONTAL SAGC (Self-Aligned Gate Cut) Blade: < 12nm! -->
          <rect x="82" y="193" width="360" height="11" rx="2" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.1"/>
          <text x="168" y="201.5" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">SAGC 自己整合ゲートカット (&lt;12nm)</text>

          <!-- Right Panel: DDB -> SDB Area Savings + KPIs -->
          ${h(472,86,222,"旧世代 DDB: ダミー2本分ムダ (2 CPP)",!1)}
          ${h(472,114,222,"2nm SDB: 単一深掘り壁 (1 CPP)",!0)}
          ${l(472,146,222,62,"セル面積スケーリング","約 −15–20% 縮小","ダミーゲート半減＋セル高圧縮","#d97706")}
          ${l(472,218,222,62,"SAGC 位置合わせ誤差耐性","自己整合ゼロ短絡","ゲート形成前後にSiN刃で精密寸断","#7c3aed")}

          ${r(259,140,86,314,1,"SDB (シングル拡散ブレーク)","単一ダミーゲートをエッチ除去し深掘りSiN絶縁壁へ置換","#dc2626","start")}
          ${r(354,198,368,314,2,"SAGC (自己整合ゲートカット)","隣接セル上下のメタルゲートを<12nm幅で寸断し高密度化","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"単一ダミーゲートを掘削・SiN充填するSDB（1 CPP横分離）を採用",line2:"直交する自己整合ゲートカット（SAGC, <12nm幅）で上下セル間を寸断"},{label:"撮影・画質への恩恵",line1:"標準ロジックセル群の無駄スペースを削ぎ落としBIONZダイ面積を圧縮",line2:"より多くのISPパイプラインとAI推論MACアレイを同一チップ内へ収容"},{label:"実機・2026学会諸元",line1:"SDB（1 CPP境界絶縁トレンチ）＋ SAGC（<12nm高アスペクトSiN刃）",line2:"従来のDDB（2 CPP）比でロジック密度を15〜20%向上する2nm/A14基盤技術"}]});case"xv2_gaa_active_backside_esd":return o({badge:"X2-61",zone:"bspdn_cool",nodeTag:"EOS/ESD Roadmap · 300nm Si",title:"超薄膜300nm基板「アクティブ裏面垂直ESD保護ダイオード ＆ CDMクランプ」",analogy:"紙のように薄い300nm基板の落雷(静電気)を、横ではなく真下の極厚金属アース海へ垂直逃がし",metric:"Si厚 ~300 nm 垂直熱放散",scaleLabel:"THINNED Si: ~300 nm · CDM SAFE",accent:"#dc2626",accentSoft:"#fef2f2",art:e=>`
          <!-- Cross-Section: Ultra-Thin 300nm Si + Vertical Active Backside ESD Diode + BSM Heatsink -->
          <rect x="68" y="84" width="406" height="196" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.35"/>
          <text x="271" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#991b1b">300nm極薄BSPDN基板の静電気（HBM/CDM）垂直シャント＆裏面放熱経路</text>

          <!-- Top ESD Surge Pad & Frontside BEOL -->
          <rect x="196" y="110" width="150" height="22" rx="4" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="271" y="124.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#0f172a">I/O PAD（±2kV 静電サージ侵入）</text>
          <!-- Lightning Bolt -->
          <path d="M 164 106 L 176 118 L 168 118 L 182 132" fill="none" stroke="#dc2626" stroke-width="2.4"/>

          <!-- Ultra-Thin 300nm Silicon Active Layer -->
          <rect x="86" y="146" width="370" height="58" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.15"/>
          ${S(98,146,98,204,"300nm","#dc2626")}

          <!-- Vertical p+/n-well/n+ Active Backside Diode inside the 300nm Si! -->
          <rect x="180" y="148" width="182" height="18" fill="url(#${e}_cyan)"/>
          <text x="271" y="160.5" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff">n+ カソード（表面コンタクト直結）</text>
          <rect x="180" y="166" width="182" height="18" fill="#fef3c7"/>
          <text x="271" y="178.5" text-anchor="middle" font-size="8.0" font-weight="800" fill="#92400e">低抵抗 i / n- ドリフト層（均一垂直電流）</text>
          <rect x="180" y="184" width="182" height="18" fill="url(#${e}_sige)"/>
          <text x="271" y="196.5" text-anchor="middle" font-size="8.2" font-weight="900" fill="#fff">p+ アクティブ裏面エピ（Active Backside）</text>

          <!-- Vertical Surge Current Arrows straight down into Backside Metal! -->
          ${[216,271,326].map(t=>`<line x1="${t}" y1="134" x2="${t}" y2="226" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${e}_arr_red)"/>`).join("")}

          <!-- Thick Backside Metal (BSM) Power/GND Plane acting as thermal & electrical sink -->
          <rect x="86" y="218" width="370" height="44" rx="5" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1.2"/>
          <text x="271" y="238" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">極厚 裏面電源/GND銅プレーン（BSM ヒートシンク兼アース海）</text>
          <text x="271" y="253" text-anchor="middle" font-size="7.8" font-weight="700" fill="#ffedd5">熱拡散長不足(4.5μm→0.3μm)による瞬時熱破壊を裏面直結で完全回避!</text>

          <!-- Right KPI Panel -->
          ${l(488,86,206,58,"従来の危機 (BSPDN薄化)","熱容量 1/15 激減","横型ダイオードは即座に溶断破壊","#dc2626")}
          ${l(488,154,206,58,"アクティブ裏面 垂直ESD","均一大面積＆低C_esd","超高速I/O（PCIe/MIPI）波形を阻害せず","#059669")}
          ${l(488,222,206,58,"CDM 超高速クランプ","ピコ秒立上り保護","EOS/ESD 2027 ロードマップ必須解","#0284c7")}

          ${r(271,193,86,314,1,"p+ アクティブ裏面エピ層","裏面全面を能動接合に活用し電流集中を防止","#dc2626","start")}
          ${r(326,240,368,314,2,"BSM極厚銅プレーン直結放熱","サージジュール熱を金属層へ瞬時に逃がす","#ea580c","start")}
        `,cards:[{label:"構造・メカニズム",line1:"300nmまで極薄化されたSi基板にp+アクティブ裏面エピと垂直ダイオードを形成",line2:"静電気サージ電流とジュール熱を直下の極厚裏面銅（BSM）へ最短垂直放散"},{label:"撮影・画質への恩恵",line1:"乾燥した冬場のレンズ交換やCFexpress抜き差し時の静電破壊からBIONZを守護",line2:"寄生容量が極めて低く、高速MIPI/HDMI/USB-C信号のアイ開口を劣化させない"},{label:"実機・2026学会諸元",line1:"残存Si厚 ~300nm（熱拡散長4.5μm未満の極薄領域向け垂直ESD＋CDMクランプ）",line2:"EOS/ESD Roadmap 2027 提唱のBSPDN時代必須の信頼性アーキテクチャ"}]});case"xv2_ald_mon_linerless_mo_via":return o({badge:"X2-62",zone:"beol",nodeTag:"IEDM 2025 / VLSI 2026",title:"ALD MoN転換「完全バリアレス・純モリブデン（Linerless Mo）超低抵抗ビア＆M0」",analogy:"細い水道管の内張りを丸ごと撤去し、内径いっぱいを電子がぶつかりにくい新金属モリブデンで満たす",metric:"RC遅延 −30%+ / 故障 −94%",scaleLabel:"MFP: Mo 11.2nm vs Cu 39nm",accent:"#0d9488",accentSoft:"#f0fdfa",art:e=>`
          <!-- Left: Conventional Copper + Thick TaN Barrier/Liner vs Right: Linerless Pure Mo -->
          <rect x="68" y="84" width="194" height="196" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="165" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">× 従来 Cu + 厚いTaNバリア</text>
          <!-- Narrow Via Trench filled mostly by high-R TaN barrier! -->
          <rect x="114" y="118" width="102" height="120" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          <path d="M 136 118 L 146 234 L 184 234 L 194 118 Z" fill="#475569"/>
          <path d="M 152 118 L 158 220 L 172 220 L 178 118 Z" fill="url(#${e}_cu)"/>
          <text x="165" y="176" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">極細Cu</text>
          <text x="165" y="254" text-anchor="middle" font-size="7.8" font-weight="800" fill="#b91c1c">× 高抵抗TaNが断面積を圧迫</text>
          <text x="165" y="268" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991b1b">電子散乱増(MFP 39nm)で抵抗爆増</text>

          <!-- Center: ALD MoN Seed -> Linerless Pure Mo Bottom-Up Fill -->
          <rect x="274" y="84" width="222" height="196" rx="10" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.45"/>
          <text x="385" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#115e59">○ 完全バリアレス純Moボトムアップ充填</text>
          <rect x="314" y="118" width="142" height="120" rx="4" fill="#cbd5e1" stroke="#0d9488"/>
          <!-- Full-Width Pure Mo Super-Via (NO Barrier Liner!) -->
          <path d="M 334 118 L 344 234 L 426 234 L 436 118 Z" fill="url(#${e}_ru)" stroke="#0f766e" stroke-width="1.6"/>
          <!-- Bottom ALD MoN conversion seed -->
          <rect x="344" y="224" width="82" height="10" fill="#0d9488"/>
          <text x="385" y="158" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0f172a">100% 純モリブデン (Mo)</text>
          <text x="385" y="174" text-anchor="middle" font-size="7.8" font-weight="800" fill="#115e59">バリア層ゼロ＝断面積最大化!</text>
          <!-- Bottom-up growth arrows -->
          <line x1="364" y1="220" x2="364" y2="188" stroke="#0d9488" stroke-width="2" marker-end="url(#${e}_arr_green)"/>
          <line x1="406" y1="220" x2="406" y2="188" stroke="#0d9488" stroke-width="2" marker-end="url(#${e}_arr_green)"/>
          <text x="385" y="254" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0f766e">○ MFP 11.2nm（Cuの1/3）で超細線でも低抵抗!</text>
          <text x="385" y="268" text-anchor="middle" font-size="7.5" font-weight="700" fill="#115e59">高融点(2623°C)でEM断線ゼロ級</text>

          <!-- Right KPI Panel -->
          ${l(508,86,186,58,"ビア / M0 RC遅延","−30% 以上削減","バリア除去＋サイズ効果抑制","#0d9488")}
          ${l(508,154,186,58,"ボイド / 初期故障率","−94% 激減","ALD MoNシード転換ボトムアップ","#059669")}
          ${l(508,222,186,58,"電子平均自由行程","Mo 11.2 nm","Cu 39nmより細線散乱が激小","#0284c7")}

          ${r(385,229,86,314,1,"ALD MoN シード転換層","底部からの選択的結晶成長でシーム・ボイドを根絶","#0d9488","start")}
          ${r(422,162,368,314,2,"バリアレス純Mo配線導体","Ruより低コストかつCu超えの耐エレクトロマイグレーション","#0f766e","start")}
        `,cards:[{label:"構造・メカニズム",line1:"底部ALD MoNシード転換によりバリア層不要で純モリブデンをボトムアップ充填",line2:"電子平均自由行程11.2nm（Cuの1/3以下）により10nm級細線での抵抗急増を回避"},{label:"撮影・画質への恩恵",line1:"最下層ローカル配線（M0/ビア）のRC遅延30%以上削減でISP演算周波数を向上",line2:"高融点Moによる圧倒的EM耐性で長期連続4K/8K録画でも配線劣化ゼロ"},{label:"実機・2026学会諸元",line1:"IEDM 2025 / VLSI 2026（ALD MoN転換ライナーレス純Moビア実証）",line2:"従来Cu＋TaN比でRC遅延30%超削減、初期ボイド故障率−94%達成"}]});case"xv2_self_aligned_sac_v0_cap":return o({badge:"X2-63",zone:"beol",nodeTag:"2nm / A14 MOL · 42nm CPP",title:"極細42nmピッチ短絡ゼロ「自己整合コンタクト（SAC）SiNキャップ ＆ エアーギャップV0」",analogy:"金属ゲートの頭に頑丈な絶縁ヘルメット(SACキャップ)を被せ、隣の金属柱が少々ズレても絶対にショートしない",metric:"CPP 42–48nm 短絡ゼロ",scaleLabel:"CPP: 42 nm · AIR-GAP k ≈ 1.0",accent:"#6366f1",accentSoft:"#eef2ff",art:e=>`
          <!-- Cross-Section of MOL SAC + Air-Gap V0 at 42nm Gate Pitch -->
          <rect x="68" y="84" width="404" height="196" rx="10" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.35"/>
          <text x="270" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#3730a3">42nm ゲートピッチ（CPP）自己整合コンタクト（SAC）＆ エアーギャップV0断面</text>

          <!-- Bottom Silicon + S/D -->
          <rect x="84" y="232" width="372" height="32" rx="3" fill="url(#${e}_si)"/>
          <!-- 3 Metal Gates with Protective SiN SAC Helmets -->
          ${[112,236,360].map(t=>`
            <rect x="${t}" y="178" width="54" height="54" rx="2" fill="url(#${e}_gold)" stroke="#a16207"/>
            <text x="${t+27}" y="210" text-anchor="middle" font-size="8.0" font-weight="900" fill="#0f172a">Gate</text>
            <!-- High-Selectivity SiN SAC Helmet Cap! -->
            <rect x="${t-6}" y="146" width="66" height="32" rx="5" fill="url(#${e}_hfo2)" stroke="#4c1d95" stroke-width="1.3"/>
            <text x="${t+27}" y="165" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">SiN Helmet</text>
            <!-- Sidewall Low-k Spacers -->
            <rect x="${t-12}" y="178" width="6" height="54" fill="#c7d2fe"/>
            <rect x="${t+54}" y="178" width="6" height="54" fill="#c7d2fe"/>
          `).join("")}

          <!-- Self-Aligned Trench Contacts (Co/W) safely overlapping SiN Helmets! -->
          ${[178,302].map(t=>`
            <polygon points="${t-10},122 ${t+56},122 ${t+46},232 ${t},232" fill="url(#${e}_cyan)" fill-opacity="0.88" stroke="#0369a1" stroke-width="1.2"/>
            <text x="${t+23}" y="198" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">SAC</text>
            <text x="${t+23}" y="210" text-anchor="middle" font-size="7.2" font-weight="800" fill="#e0f2fe">Co/W</text>
            <!-- Air-Gap V0 Pocket right alongside V0 -->
            <rect x="${t-16}" y="124" width="10" height="22" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1" stroke-dasharray="2 1.5"/>
          `).join("")}

          <!-- M0 Local Interconnect Top -->
          <rect x="84" y="110" width="372" height="14" rx="3" fill="url(#${e}_ru)"/>
          <text x="270" y="120" text-anchor="middle" font-size="7.8" font-weight="900" fill="#0f172a">M0 ローカル配線層（V0ビア直結）</text>

          ${S(139,250,263,250,"42nm CPP","#f8fafc")}

          <!-- Right KPI Panel -->
          ${l(486,86,208,58,"エッチング選択比","SiN vs SiO₂ 高選択","目合わせズレ時ヘルメットが完全防御","#6366f1")}
          ${l(486,154,208,58,"エアーギャップV0","k ≈ 1.0 (空気絶縁)","ゲート–コンタクト寄生容量を大幅低減","#0284c7")}
          ${l(486,222,208,58,"MOL 歩留まり効果","短絡不良ゼロ化","2nm / A14超高密度ロジックの要","#059669")}

          ${r(263,158,86,314,1,"SAC SiNゲート保護ヘルメット","コンタクト開口が少しズレてもゲート金属へ絶対貫通しない","#6366f1","start")}
          ${r(291,134,376,314,2,"エアーギャップV0空洞","比誘電率1.0の空気層で隣接配線のクロストークを遮断","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"高エッチング選択比SiNゲートキャップが金属ゲート頭部を完全防護（SAC）",line2:"Co/Wトレンチコンタクト脇に空気空洞（Air-Gap V0, k≈1.0）を設け容量低減"},{label:"撮影・画質への恩恵",line1:"42nm極細ゲートピッチでの寄生容量とスイッチング電力を大幅削減",line2:"高歩留まりで大規模なBIONZ XR2演算コアを安定量産できる基盤技術"},{label:"実機・2026学会諸元",line1:"ゲートピッチ（CPP）42〜48nm級 MOL自己整合コンタクト＋低k SiBCNスペーサ",line2:"ゲート–コンタクト間フリンジ容量を20%以上削減し最高周波数を向上"}]});case"xv2_bspdn_sige_etch_stop_thinning":return o({badge:"X2-64",zone:"bspdn_cool",nodeTag:"BSPDN Wafer Thinning",title:"BSPDN極限薄化「エピタキシャルSiGeエッチストップ（TTV < 40nm）＆ 赤外アライメント」",analogy:"分厚い775μmウェハーを2,500分の1の0.3μmまで削り、特殊な赤色ブレーキ層(SiGe)で原子数個手前にピタリ停止",metric:"775μm→300nm (TTV<40nm)",scaleLabel:"STOP LAYER: Epi SiGe · IR ALIGN",accent:"#e11d48",accentSoft:"#fff1f2",art:e=>`
          <!-- 4-Step Wafer Flip & Thinning Flow -->
          <rect x="68" y="84" width="626" height="196" rx="10" fill="#ffffff" stroke="#fda4af" stroke-width="1.3"/>
          <text x="381" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">BSPDN 裏面電源製造：300mmウェハー極限薄化 ＆ 透過赤外（IR）ナノ位置合わせ工程</text>

          <!-- Step 1: Flip & Carrier Bond -->
          <g transform="translate(82, 114)">
            <rect x="0" y="0" width="136" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="68" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">① 反転・キャリア接合</text>
            <rect x="16" y="26" width="104" height="52" rx="2" fill="url(#${e}_si)"/>
            <text x="68" y="55" text-anchor="middle" font-size="7.8" font-weight="800" fill="#cbd5e1">Si 775 μm (上向き)</text>
            <rect x="16" y="78" width="104" height="7" fill="url(#${e}_sige)"/>
            <rect x="16" y="85" width="104" height="18" fill="url(#${e}_cyan)"/>
            <rect x="16" y="103" width="104" height="24" rx="2" fill="#94a3b8"/>
            <text x="68" y="118" text-anchor="middle" font-size="7.4" font-weight="800" fill="#fff">SiCN 仮支持基板</text>
            <text x="68" y="140" text-anchor="middle" font-size="7.2" font-weight="700" fill="#475569">表裏反転して支持接合</text>
          </g>

          <!-- Step 2: Grinding + CMP -->
          <g transform="translate(236, 114)">
            <rect x="0" y="0" width="136" height="148" rx="8" fill="#fff7ed" stroke="#fdba74"/>
            <text x="68" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#9a3412">② 機械研削 ＋ CMP</text>
            <rect x="16" y="34" width="104" height="14" rx="4" fill="#ea580c"/>
            <text x="68" y="44" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fff">研削ホイール高速削除</text>
            <line x1="68" y1="50" x2="68" y2="66" stroke="#ea580c" stroke-width="2" marker-end="url(#${e}_arr_red)"/>
            <rect x="16" y="68" width="104" height="10" fill="#475569"/>
            <rect x="16" y="78" width="104" height="7" fill="url(#${e}_sige)"/>
            <rect x="16" y="85" width="104" height="18" fill="url(#${e}_cyan)"/>
            <rect x="16" y="103" width="104" height="24" rx="2" fill="#94a3b8"/>
            <text x="68" y="140" text-anchor="middle" font-size="7.2" font-weight="700" fill="#9a3412">残数μmまで荒削り</text>
          </g>

          <!-- Step 3: Selective SiGe Etch-Stop! -->
          <g transform="translate(390, 114)">
            <rect x="0" y="0" width="136" height="148" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
            <text x="68" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#9f1239">③ SiGeエッチストップ</text>
            <rect x="16" y="74" width="104" height="11" fill="url(#${e}_sige)"/>
            <text x="68" y="66" text-anchor="middle" font-size="7.8" font-weight="900" fill="#be123c">高選択ウェットで自動停止!</text>
            <rect x="16" y="85" width="104" height="18" fill="url(#${e}_cyan)"/>
            <text x="68" y="97" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fff">残Si 300nm (TTV&lt;40nm)</text>
            <rect x="16" y="103" width="104" height="24" rx="2" fill="#94a3b8"/>
            <text x="68" y="140" text-anchor="middle" font-size="7.2" font-weight="800" fill="#9f1239">全面均一にピタリ露出</text>
          </g>

          <!-- Step 4: Through-Si IR Alignment Vernier -->
          <g transform="translate(544, 114)">
            <rect x="0" y="0" width="136" height="148" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.3"/>
            <text x="68" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0369a1">④ 赤外透過アライメント</text>
            <!-- IR Beam passing through thin Si -->
            <line x1="68" y1="26" x2="68" y2="90" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_red)"/>
            <text x="68" y="48" text-anchor="middle" font-size="7.4" font-weight="900" fill="#be123c">IR 透過光 (λ=1.2μm)</text>
            <!-- Vernier Mark -->
            <rect x="40" y="72" width="56" height="12" fill="none" stroke="#0284c7" stroke-width="1.2"/>
            <line x1="52" y1="72" x2="52" y2="84" stroke="#0284c7" stroke-width="1.2"/>
            <line x1="68" y1="72" x2="68" y2="84" stroke="#e11d48" stroke-width="1.6"/>
            <line x1="84" y1="72" x2="84" y2="84" stroke="#0284c7" stroke-width="1.2"/>
            <rect x="16" y="85" width="104" height="18" fill="url(#${e}_cyan)"/>
            <rect x="16" y="103" width="104" height="24" rx="2" fill="#94a3b8"/>
            <text x="68" y="140" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0369a1">誤差 &lt; 2nmで裏面ビア開口</text>
          </g>

          <!-- Flow arrows -->
          <line x1="220" y1="186" x2="234" y2="186" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>
          <line x1="374" y1="186" x2="388" y2="186" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>
          <line x1="528" y1="186" x2="542" y2="186" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>

          ${r(458,194,86,314,1,"エピSiGeエッチストップ層","300mm全面で厚みばらつきTTV<40nmの超平坦薄化","#e11d48","start")}
          ${r(612,190,368,314,2,"透過赤外バーニアマーク","Siを透視して表面トランジスタと裏面電源をnm精度整合","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"775μmウェハーを反転接合し、エピタキシャルSiGeエッチストップで300nmへ停止",line2:"Siを透過する赤外（IR）アライメントバーニアで表面と裏面をサブ2nm整合"},{label:"撮影・画質への恩恵",line1:"BSPDN（裏面給電）を300mmウェハー全面で高歩留まりに実現する核心工程",line2:"高密度裏面ビアの抵抗ばらつきを抑え、BIONZの高速動作安定性を担保"},{label:"実機・2026学会諸元",line1:"残存Si厚 300〜500nm ／ 300mmウェハー全面厚みばらつき TTV < 40 nm",line2:"SiCNフュージョン仮接合＋高選択ウェットエッチング＋IRスルーアライメント"}]});case"xv2_die_crackstop_mob_seal_ring":return o({badge:"X2-65",zone:"beol",nodeTag:"Die Perimeter Armor · ULK Safe",title:"ダイ外周装甲「クラックストップ（Crack-Stop）＆ 防湿酸化バリア（MOB）シールリング」",analogy:"チップの城郭を囲む「地震のひび止め堀(外側)」と「湿気・錆を遮断する6重の銅城壁(内側)」の二重防御",metric:"6層連続Cu防湿城壁",scaleLabel:"RING WIDTH: ~15–25 μm",accent:"#b45309",accentSoft:"#fffbeb",art:e=>`
          <!-- Cross-Section from Scribe Saw Street -> Crack-Stop -> MOB Seal Ring -> Active ULK Core -->
          <rect x="68" y="84" width="444" height="196" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.35"/>
          <text x="290" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#78350f">ダイ外周断面：ダイシング亀裂 ＆ 水分侵入を二重阻止する装甲構造</text>

          <!-- Substrate Base -->
          <rect x="82" y="238" width="416" height="30" rx="3" fill="url(#${e}_si)"/>
          <text x="290" y="257" text-anchor="middle" font-size="8.0" font-weight="700" fill="#cbd5e1">Si基板（アンカー接地・p+ガード拡散）</text>

          <!-- Far Left: Dicing Street with Saw Crack trying to propagate! -->
          <rect x="82" y="116" width="62" height="122" fill="#fee2e2" stroke="#fca5a5" stroke-dasharray="3 2"/>
          <text x="113" y="134" text-anchor="middle" font-size="7.8" font-weight="800" fill="#991b1b">ダイシング</text>
          <text x="113" y="146" text-anchor="middle" font-size="7.8" font-weight="800" fill="#991b1b">切断縁</text>
          <!-- Jagged Crack Stopped Dead at Crack-Stop! -->
          <polyline points="82,168 102,178 118,172 136,188 152,184" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="113" y="206" text-anchor="middle" font-size="7.6" font-weight="900" fill="#dc2626">切断クラック!</text>

          <!-- Outer Layer: Crack-Stop (CS) Sacrificial Metal Anchor Wall -->
          <rect x="152" y="118" width="26" height="124" rx="2" fill="url(#${e}_ru)" stroke="#334155" stroke-width="1.3"/>
          <text x="165" y="182" text-anchor="middle" font-size="7.8" font-weight="900" fill="#0f172a" transform="rotate(-90 165 182)">Crack-Stop壁</text>
          <!-- Moisture droplets blocked -->
          <circle cx="192" cy="142" r="5" fill="#38bdf8"/>
          <circle cx="192" cy="166" r="5" fill="#38bdf8"/>
          <text x="192" y="194" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0284c7">H₂O</text>
          <text x="192" y="204" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0284c7">遮断</text>

          <!-- Inner Layer: 6-Tier Stacked Cu + Continuous Slit Via-Bar MOB Seal Ring! -->
          <g>
            ${[122,142,162,182,202,220].map((t,i)=>`
              <rect x="210" y="${t}" width="64" height="11" rx="1.5" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="0.8"/>
              ${i<5?`<rect x="224" y="${t+11}" width="12" height="9" fill="#d97706"/><rect x="248" y="${t+11}" width="12" height="9" fill="#d97706"/>`:""}
            `).join("")}
            <rect x="224" y="231" width="36" height="9" fill="#9a3412"/>
            <text x="242" y="115" text-anchor="middle" font-size="7.8" font-weight="900" fill="#9a3412">6層 Cu-MOB 防湿城壁</text>
          </g>

          <!-- Protected Core: Fragile Porous Low-k ULK Interconnects -->
          <rect x="290" y="118" width="204" height="118" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.3"/>
          <text x="392" y="140" text-anchor="middle" font-size="9.0" font-weight="800" fill="#065f46">保護領域：多孔質低k（ULK）内部回路</text>
          ${[156,178,200].map(t=>`
            <rect x="310" y="${t}" width="164" height="10" rx="2" fill="url(#${e}_cyan)"/>
          `).join("")}
          <text x="392" y="226" text-anchor="middle" font-size="7.8" font-weight="800" fill="#047857">○ 亀裂・湿気・Na+汚染を完全シャットアウト</text>

          <!-- Right KPIs -->
          ${l(524,86,170,58,"外側: Crack-Stop","ダイシング亀裂遮断","脆いULK層へのチッピング防止","#dc2626")}
          ${l(524,154,170,58,"内側: MOBシールリング","水分 / イオン 100%遮断","M0〜最上層 連続スリットビア壁","#b45309")}
          ${l(524,222,170,58,"過酷環境信頼性","85°C / 85%RH 耐久","雨天・雪山・熱帯撮影で長寿命","#059669")}

          ${r(165,184,86,314,1,"基板アンカー付クラックストップ","切断刃の応力波を反射・吸収し内部破損を阻止","#dc2626","start")}
          ${r(242,188,368,314,2,"6層銅連続スリットビア MOB壁","多孔質ULK層への吸湿による比誘電率悪化・腐食を防止","#b45309","start")}
        `,cards:[{label:"構造・メカニズム",line1:"外側にSi基板アンカー付きCrack-Stop壁、内側に6層連続CuスリットビアMOB壁",line2:"脆い多孔質ULK（低誘電率）層をダイシング亀裂・水分・移動性イオンから完全防護"},{label:"撮影・画質への恩恵",line1:"高温多湿のジャングルや厳冬期結露環境でもSoC内部配線の腐食・性能劣化を防止",line2:"数年〜10年クラスの過酷なプロ運用に耐えるカメラ頭脳の機械的・化学的信頼性"},{label:"実機・2026学会諸元",line1:"外周二重装甲（Crack-Stop ＋ M0〜最上層Cu連続MOBシールリング）",line2:"耐湿加速試験（HAST / 85°C 85%RH）および熱衝撃サイクルに対する必須防御構造"}]});case"xv2_dti_mixed_signal_guard_ring":return o({badge:"X2-66",zone:"beol",nodeTag:"Mixed-Signal Isolation · −40 dB",title:"アナログ／デジタル干渉遮断「深溝分離（DTI）＆ トリプルウェル防護ガードリング」",analogy:"爆音のデジタル工事現場と静かな精密アナログ時計工房の間に、深い絶縁のお堀と2重の消音アース壁を建設",metric:"基板ノイズ遮断 −25〜40 dB",scaleLabel:"DTI DEPTH: 5–10 μm SiO₂",accent:"#0891b2",accentSoft:"#ecfeff",art:e=>`
          <!-- Cross-Section: Noisy Digital ISP/AI Left | DTI + Double Guard Ring | Quiet Analog PLL/BGR Right -->
          <rect x="68" y="84" width="452" height="196" rx="10" fill="#ffffff" stroke="#67e8f9" stroke-width="1.35"/>
          <text x="294" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#155e75">オンチップ混載ノイズ隔離：DTI深溝お堀 × 二重ガードリング × Deep N-Well</text>

          <!-- P-Type Bulk Silicon Substrate -->
          <rect x="82" y="156" width="424" height="110" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          <text x="294" y="258" text-anchor="middle" font-size="7.8" font-weight="800" fill="#334155">共通 p-型シリコン基板（スイッチングノイズ伝搬媒質）</text>

          <!-- Left: Noisy High-Speed Digital Switching Core -->
          <rect x="94" y="122" width="118" height="36" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="153" y="138" text-anchor="middle" font-size="8.4" font-weight="900" fill="#991b1b">高速デジタル演算核</text>
          <text x="153" y="151" text-anchor="middle" font-size="7.4" font-weight="700" fill="#b91c1c">GHz切替ノイズ発生源</text>
          <!-- Noise Ripple Waves traveling right toward DTI -->
          <path d="M 156 168 Q 178 190 212 184" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#${e}_arr_red)"/>
          <path d="M 140 176 Q 178 214 218 206" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#${e}_arr_red)"/>

          <!-- Center Barrier: High-Aspect-Ratio Deep Trench Isolation (DTI) Oxide Moat! -->
          <rect x="226" y="142" width="16" height="104" rx="2" fill="url(#${e}_cyan)" stroke="#0e7490" stroke-width="1.4"/>
          <text x="234" y="196" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff" transform="rotate(-90 234 196)">DTI SiO₂ 深溝</text>

          <!-- Double Concentric p+ / n+ Guard Rings -->
          <rect x="252" y="146" width="20" height="18" rx="2" fill="#059669"/>
          <text x="262" y="158" text-anchor="middle" font-size="7.2" font-weight="900" fill="#fff">p+</text>
          <rect x="278" y="146" width="20" height="18" rx="2" fill="#2563eb"/>
          <text x="288" y="158" text-anchor="middle" font-size="7.2" font-weight="900" fill="#fff">n+</text>
          <line x1="262" y1="146" x2="262" y2="122" stroke="#059669" stroke-width="1.6"/>
          <text x="275" y="118" text-anchor="middle" font-size="7.6" font-weight="900" fill="#047857">専用AVSS吸収</text>

          <!-- Right: Quiet Analog Island inside Buried Deep N-Well (Triple-Well Faraday Basin) -->
          <rect x="310" y="164" width="184" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="402" y="228" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0369a1">埋込 Deep N-Well ファラデー遮蔽槽</text>
          <rect x="326" y="172" width="152" height="42" rx="5" fill="#f0fdf4" stroke="#059669" stroke-width="1.2"/>
          <rect x="334" y="122" width="136" height="36" rx="5" fill="#dcfce7" stroke="#059669" stroke-width="1.3"/>
          <text x="402" y="138" text-anchor="middle" font-size="8.4" font-weight="900" fill="#065f46">静穏アナログ精密核</text>
          <text x="402" y="151" text-anchor="middle" font-size="7.4" font-weight="700" fill="#047857">ADPLL / BGR / 温度センサ</text>
          <text x="402" y="196" text-anchor="middle" font-size="8.2" font-weight="900" fill="#065f46">静寂アイランド (−40 dB)</text>

          <!-- Right KPI Panel -->
          ${l(532,86,162,58,"基板ノイズ遮断比","−25 〜 −40 dB","広帯域クロストーク抑止","#0891b2")}
          ${l(532,154,162,58,"三重防御アーキ","DTI＋二重Ring＋DNW","水平＆垂直の回り込み遮断","#059669")}
          ${l(532,222,162,58,"画質・ジッタ効果","PLL位相雑音極小","HDMI/MIPIエラー率を劇減","#2563eb")}

          ${r(234,210,86,314,1,"高アスペクト DTI 絶縁お堀","水平伝搬するデジタル高周波電流を物理分断","#0891b2","start")}
          ${r(402,226,368,314,2,"埋込 Deep N-Well 遮蔽槽","底面から回り込むノイズをガードリング経由でAVSS排出","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"高アスペクト比DTI絶縁トレンチ＋p+/n+二重ガードリング＋埋込Deep N-Well",line2:"GHzデジタル回路が基板へ吐き出すスイッチング雑音を水平・底面から三重隔離"},{label:"撮影・画質への恩恵",line1:"超低ジッタADPLLや2.1ppm基準電源（BGR）をデジタル爆音から完全防護",line2:"高ビットレートMIPI/HDMI通信エラーやアナログ基準揺らぎによる画質劣化を根絶"},{label:"実機・2026学会諸元",line1:"基板ノイズ遮断性能 −25〜−40 dB（専用AVSS分離接地配線直結）",line2:"大規模AI/ISPと精密アナログ回路を1ダイに共存させる必須ミックスドシグナル技術"}]});case"xv2_m3d_si_igo_hybrid_sram":return o({badge:"X2-67",zone:"isp_mem",nodeTag:"Aug 2026 · M3D Si+IGO",title:"モノリシック3D異種積層「Siナノシート × BEOL二重ゲートIGO酸化物 6T SRAM」",analogy:"1階を爆速シリコン4T記憶部、2階を極低リーク酸化物半導体パスゲート2Tへ立体配置して床面積を25%削減",metric:"面積 −25% / 書込電力 −42.2%",scaleLabel:"M3D MONOLITHIC · DG-IGO + HZH",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- 2-Story Monolithic 3D Hybrid 6T SRAM Architecture -->
          <rect x="68" y="84" width="424" height="196" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.35"/>
          <text x="280" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">モノリシック3D異種積層（M3D）6T SRAM：2階建セル断面構造</text>

          <!-- 2nd Floor: BEOL Double-Gate Ga-In2O3 (IGO) Oxide Pass-Gate Transistors -->
          <rect x="86" y="114" width="388" height="66" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
          <text x="280" y="129" text-anchor="middle" font-size="8.4" font-weight="900" fill="#5b21b6">2階（BEOL低温成膜 &lt;300°C）：二重ゲート（DG）GaドープIn₂O₃（IGO）パスゲート 2T</text>
          ${[124,314].map((t,i)=>`
            <rect x="${t}" y="138" width="122" height="8" rx="2" fill="url(#${e}_gold)"/>
            <rect x="${t+12}" y="146" width="98" height="12" rx="2" fill="url(#${e}_emerald)" stroke="#065f46"/>
            <text x="${t+61}" y="155" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">DG-IGO PG-${i===0?"L":"R"} (HZH膜)</text>
            <rect x="${t}" y="158" width="122" height="8" rx="2" fill="url(#${e}_gold)"/>
          `).join("")}

          <!-- Ultra-Short Monolithic Inter-Tier Vias (MIVs, ~30nm) -->
          <rect x="178" y="180" width="14" height="24" fill="url(#${e}_cu)"/>
          <rect x="368" y="180" width="14" height="24" fill="url(#${e}_cu)"/>
          <text x="280" y="195" text-anchor="middle" font-size="7.8" font-weight="900" fill="#c2410c">← 極短 MIV 層間ビア (直結) →</text>

          <!-- 1st Floor: FEOL 2nm Si-Nanosheet 4T Cross-Coupled Latch + BPR -->
          <rect x="86" y="204" width="388" height="64" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
          <text x="280" y="219" text-anchor="middle" font-size="8.4" font-weight="900" fill="#1e3a8a">1階（FEOL 2nm GAA）：Siナノシート 4T交差結合インバータラッチ ＋ BPR</text>
          ${[106,198,290,382].map((t,i)=>`
            <rect x="${t}" y="228" width="76" height="26" rx="4" fill="${i%2===0?"url(#"+e+"_cyan)":"url(#"+e+"_sige)"}"/>
            <text x="${t+38}" y="244" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">${["PU-L (p)","PD-L (n)","PU-R (p)","PD-R (n)"][i]}</text>
          `).join("")}

          <!-- Right KPI Panel -->
          ${l(506,86,188,58,"ビットセル面積","−25% 縮小","パスゲート2Tを真上へ立体積載","#7c3aed")}
          ${l(506,154,188,58,"書込エネルギー削減","−42.2% 低減","HZH三層膜＋低リークIGO効果","#059669")}
          ${l(506,222,188,58,"2026年8月最新研究","M3D Si + DG-IGO","BEOL低温成膜で1階Si無劣化","#0284c7")}

          ${r(375,152,86,314,1,"BEOL 二重ゲート IGO ＋ HZH膜","低温成膜酸化物チャネルでオフ電流超極小＆高駆動","#7c3aed","start")}
          ${r(236,240,368,314,2,"1階 2nm Si-NS 4Tラッチ","高速保持のSiと省電力の酸化物を単一セル内で黄金分業","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"1階FEOLに2nm Siナノシート4Tラッチ、2階BEOLに二重ゲートIGOパスゲートを立体積層",line2:"三層HZHゲート絶縁膜（HfO₂/ZrO₂/HfO₂）と低温成膜で下層劣化なく高信頼化"},{label:"撮影・画質への恩恵",line1:"AI推論＆RAW処理用オンダイSRAMの面積を25%縮小し書込エネルギーを42.2%削減",line2:"チップ面積と発熱の両方を同時に抑え込み、次世代BIONZのキャッシュ壁を突破"},{label:"実機・2026学会諸元",line1:"2026年8月最新論文実証（M3DハイブリッドSi-NS＋BEOL DG-IGO 6T SRAM）",line2:"面積−25%、書込エネルギー−42.2%、極低ビット線リーク＆高速MIV縦接続"}]});case"xv2_sub100fs_adpll_dtcloop":return o({badge:"X2-68",zone:"isp_mem",nodeTag:"ISSCC 2026 · 71.47 fs",title:"ISSCC 2026 超低ジッタ「71.5 fs 電源耐性フラクショナルN ADPLL ＆ デュアルランプDTC」",analogy:"1兆分の0.07秒の狂いも許さない原子時計級メトロノームで、電圧が揺れても映像・通信リズムが微動だにしない",metric:"RMSジッタ 71.47 fs",scaleLabel:"SPUR: −60 dBc · LC-DCO",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- Block Diagram of Fractional-N ADPLL + Dual-Ramp Time-Amplifying DTC + Octagonal LC-DCO -->
          <rect x="68" y="84" width="438" height="196" rx="10" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.35"/>
          <text x="287" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0369a1">電源揺らぎ耐性 フラクショナルN 全デジタルPLL（ADPLL）閉ループ構成</text>

          <!-- Ref Clock -> Dual-Ramp TA-DTC -> BB-PD -> DLF -> Octagonal LC-DCO -> Output -->
          <rect x="82" y="122" width="60" height="42" rx="6" fill="#f1f5f9" stroke="#64748b"/>
          <text x="112" y="140" text-anchor="middle" font-size="7.8" font-weight="900" fill="#0f172a">REF CLK</text>
          <text x="112" y="153" text-anchor="middle" font-size="7.0" font-weight="700" fill="#475569">水晶基準</text>

          <rect x="160" y="116" width="96" height="54" rx="7" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.2"/>
          <text x="208" y="136" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fff">Dual-Ramp</text>
          <text x="208" y="149" text-anchor="middle" font-size="7.8" font-weight="900" fill="#e0f2fe">時間増幅 DTC</text>
          <text x="208" y="161" text-anchor="middle" font-size="6.8" font-weight="700" fill="#bae6fd">電源雑音キャンセル</text>

          <rect x="274" y="122" width="76" height="42" rx="6" fill="url(#${e}_hfo2)" stroke="#5b21b6"/>
          <text x="312" y="140" text-anchor="middle" font-size="7.8" font-weight="900" fill="#fff">PD ＋ DLF</text>
          <text x="312" y="153" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ede9fe">デジタル濾波</text>

          <!-- Octagonal LC-DCO Resonator! -->
          <polygon points="384,116 446,116 462,132 462,154 446,170 384,170 368,154 368,132" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.5"/>
          <text x="415" y="140" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">八角形</text>
          <text x="415" y="154" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">LC-DCO</text>

          <!-- Connecting Arrows -->
          <line x1="142" y1="143" x2="158" y2="143" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="256" y1="143" x2="272" y2="143" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="350" y1="143" x2="366" y2="143" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="462" y1="143" x2="496" y2="143" stroke="#059669" stroke-width="2.4" marker-end="url(#${e}_arr_green)"/>

          <!-- Feedback Fractional-N Divider + Delta-Sigma Modulator -->
          <rect x="266" y="198" width="136" height="36" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.15"/>
          <text x="334" y="214" text-anchor="middle" font-size="8.0" font-weight="800" fill="#1e3a8a">分数分周器 (÷N.f) ＋ ΔΣ変調</text>
          <text x="334" y="227" text-anchor="middle" font-size="7.2" font-weight="700" fill="#3b82f6">量子化誤差をDTCへ先読み相殺</text>
          <polyline points="476,143 476,216 404,216" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#${e}_arr_blue)"/>
          <polyline points="266,216 208,216 208,172" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#${e}_arr_blue)"/>

          <!-- Phase Noise / Jitter Waveform Comparison Strip -->
          <rect x="82" y="244" width="408" height="26" rx="5" fill="#0f172a"/>
          <path d="M 94 257 L 110 257 L 110 248 L 128 248 L 128 265 L 146 265 L 146 248 L 164 248 L 164 265 L 182 265 L 182 248 L 200 248" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="348" y="260.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#7dd3fc">超鮮鋭クロックエッジ：71.47 fs RMS / スプリアス −60 dBc</text>

          <!-- Right KPI Panel -->
          ${l(520,86,174,58,"積分RMSジッタ","71.47 fs","サブ100フェムト秒級超低雑音","#0284c7")}
          ${l(520,154,174,58,"分数スプリアス抑圧","−60 dBc","Dual-Ramp DTC線形化効果","#7c3aed")}
          ${l(520,222,174,58,"電源耐性 (PSRR)","ドロップ環境でも安定","MIPI/HDMI/PCIe同期を死守","#059669")}

          ${r(208,152,86,314,1,"デュアルランプ時間増幅DTC","2本の傾斜波で電源変動を相殺し超高精度な位相補正","#0284c7","start")}
          ${r(415,162,368,314,2,"八角形スパイラル LC-DCO","高Q値インダクタ共振器で熱位相雑音を物理最小化","#d97706","start")}
        `,cards:[{label:"構造・メカニズム",line1:"デュアルランプ時間増幅DTCと八角形LC-DCOを組み合わせた分数N ADPLL",line2:"電源ノイズによる遅延揺らぎを2ランプ差分で相殺し71.47 fsの超低ジッタ達成"},{label:"撮影・画質への恩恵",line1:"HDMI 2.1（48Gbps）やPCIe Gen5・超高速センサー読出のビットエラーを極小化",line2:"29.97/59.94/23.976fpsなど分数フレームレートの映像音声同期を寸分違わず維持"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 発表（積分RMSジッタ 71.47 fs・分数スプリアス −60 dBc）",line2:"電源電圧変動に強いSupply-Resilient構成で大規模デジタル混載SoCに最適"}]});case"xv2_droop_adaptive_clock_fll":return o({badge:"X2-69",zone:"isp_mem",nodeTag:"ISSCC 2026 · Adaptive FLL",title:"ISSCC 2026 ナノ秒応答「動的電圧ドロップ検知 ＆ 適応型クロック伸縮器（Adaptive FLL）」",analogy:"急に電源電圧が落ちた数ナノ秒の瞬間だけクロックの歩幅を反射的に緩め、演算ミスと余分な電圧マージンを同時解消",metric:"1–2サイクル応答 / 電圧−12%",scaleLabel:"DROOP: 75–115 mV · GLITCHLESS",accent:"#ea580c",accentSoft:"#fff7ed",art:()=>`
          <!-- Synchronized Dual Oscilloscope Waveform: VDD Droop (Top) + Stretched Clock (Bottom) -->
          <rect x="68" y="84" width="440" height="196" rx="10" fill="#0f172a" stroke="#fb923c" stroke-width="1.4"/>
          <text x="288" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fed7aa">実時間波形：急峻 di/dt 電圧ドロップ発生 → ナノ秒グリッチレス伸縮</text>

          <!-- Top Scope: VDD Supply Voltage Trace -->
          <line x1="88" y1="126" x2="490" y2="126" stroke="#334155" stroke-width="0.9" stroke-dasharray="3 3"/>
          <text x="92" y="121" font-size="7.6" font-weight="800" fill="#94a3b8">V_nom ≈ 0.70V</text>
          <!-- Droop Threshold Line -->
          <line x1="88" y1="150" x2="490" y2="150" stroke="#ef4444" stroke-width="1" stroke-dasharray="4 2"/>
          <text x="486" y="146" text-anchor="end" font-size="7.4" font-weight="800" fill="#fca5a5">検知閾値 (−75mV)</text>
          <!-- VDD Waveform dropping sharply then recovering -->
          <path d="M 88 126 L 176 126 Q 192 126 206 174 Q 222 184 268 172 Q 314 156 356 128 L 490 126" fill="none" stroke="#facc15" stroke-width="2.6"/>
          <rect x="196" y="114" width="144" height="154" rx="4" fill="#ef4444" fill-opacity="0.14" stroke="#f97316" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="268" y="166" text-anchor="middle" font-size="7.8" font-weight="900" fill="#fde047">di/dt ドロップ −115mV!</text>

          <!-- Bottom Scope: Adaptive Stretched Clock Waveform -->
          <text x="92" y="206" font-size="7.8" font-weight="800" fill="#7dd3fc">Adaptive FLL クロック出力</text>
          <!-- Fast normal clock -> Stretched wide pulses during droop -> Fast recovery -->
          <path d="M 88 248 L 100 248 100 218 112 218 112 248 124 248 124 218 136 218 136 248 148 248 148 218 160 218 160 248 172 248 172 218 184 218 184 248 202 248 202 218 228 218 228 248 258 248 258 218 288 218 288 248 318 248 318 218 342 218 342 248 358 248 358 218 370 218 370 248 382 248 382 218 394 218 394 248 406 248 406 218 418 218 418 248 430 248 430 218 442 218 442 248 454 248 454 218 466 218 466 248 486 248" fill="none" stroke="#38bdf8" stroke-width="2.1"/>
          <text x="268" y="264" text-anchor="middle" font-size="8.0" font-weight="900" fill="#34d399">← 1–2サイクルで即座に周期伸縮（タイミングエラー0!） →</text>

          <!-- Right KPI Panel -->
          ${l(522,86,172,58,"検知〜伸縮応答","数 ns (1–2 cycle)","グリッチレス反射制御","#ea580c")}
          ${l(522,154,172,58,"ガードバンド回収","動作電圧 −10–15%","過剰な安全マージン電圧を削減","#059669")}
          ${l(522,222,172,58,"電力削減ゲイン","動的電力 −20%超","P ∝ V²f の二乗効果で大幅省エネ","#0284c7")}

          ${r(210,172,86,314,1,"オンダイ高速 di/dt 検知器","75–115mV級電圧降下を遅延線モニタでナノ秒捕捉","#f59e0b","start")}
          ${r(274,232,368,314,2,"適応クロック伸縮 FLL","ドロップ期間だけ自動的に周波数を緩め暴走を絶対防止","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"急峻な75–115mV電源ドロップを1–2サイクル以内に検知するオンダイセンサー",line2:"グリッチレス適応型クロック伸縮器（FLL）が周期を自動延長し誤動作をゼロ化"},{label:"撮影・画質への恩恵",line1:"連写開始やAI顔認識急増時の瞬間大電流でも安全マージン電圧を10–15%削れる",line2:"電圧二乗（V²）の法則でBIONZ消費電力と発熱を20%超削減し長時間4K録画を支援"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 実証（数ns応答 di/dt Droop Detector ＋ Adaptive FLL）",line2:"V_nom ~0.70V環境での過剰ガードバンドを回収する最新省電力プロセッサ技術"}]});case"xv2_2nm_clock_edge_lowpower":return o({badge:"X2-70",zone:"isp_mem",nodeTag:"ISSCC 2026 · Paper 10.3",title:"ISSCC 2026「2nm クロックエッジ駆動アーキテクチャ ＆ マルチビット・パルスラッチ」",analogy:"全社員が個別に腕時計(FF)を動かすのをやめ、4人班ごとに共有ストップウォッチ(パルス生成器)で電力を激減",metric:"クロック電力 大幅削減",scaleLabel:"2nm GAA · QUAD PULSE LATCH",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Left: Conventional Master-Slave Flip-Flops vs Right: Shared Pulse Gen + Quad-Bit Pulse Latch -->
          <rect x="68" y="84" width="188" height="196" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="162" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#991b1b">× 従来 4× 個別MS-FF</text>
          ${[116,150,184,218].map((t,i)=>`
            <rect x="86" y="${t}" width="64" height="24" rx="4" fill="#fecaca" stroke="#dc2626"/>
            <text x="118" y="${t+15}" text-anchor="middle" font-size="7.6" font-weight="800" fill="#7f1d1d">Master ${i}</text>
            <rect x="156" y="${t}" width="64" height="24" rx="4" fill="#fca5a5" stroke="#dc2626"/>
            <text x="188" y="${t+15}" text-anchor="middle" font-size="7.6" font-weight="800" fill="#7f1d1d">Slave ${i}</text>
          `).join("")}
          <text x="162" y="256" text-anchor="middle" font-size="7.6" font-weight="800" fill="#b91c1c">× 計8ラッチ＋4倍のクロック負荷</text>
          <text x="162" y="270" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991b1b">全チップ電力の30–40%を空費!</text>

          <!-- Center: ISSCC 2026 Paper 10.3 Shared Clock-Edge Pulse Gen + Quad Pulse Latch -->
          <rect x="268" y="84" width="244" height="196" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.45"/>
          <text x="390" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#065f46">○ 2nm クロックエッジ駆動＋クワッドラッチ</text>

          <!-- Shared Twin-Edge Pulse Generator -->
          <rect x="282" y="138" width="76" height="84" rx="7" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="320" y="164" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">共有</text>
          <text x="320" y="177" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">エッジパルス</text>
          <text x="320" y="190" text-anchor="middle" font-size="7.6" font-weight="800" fill="#d1fae5">生成器</text>
          <path d="M 294 210 L 306 210 308 198 312 210 326 210 328 198 332 210 344 210" fill="none" stroke="#fde047" stroke-width="1.8"/>

          <!-- Quad-Bit Low-C Pulse Latches (Half transistor count!) -->
          ${[116,150,184,218].map((t,i)=>`
            <line x1="358" y1="180" x2="386" y2="${t+12}" stroke="#059669" stroke-width="1.5"/>
            <rect x="388" y="${t}" width="108" height="24" rx="4" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="1.1"/>
            <text x="442" y="${t+15}" text-anchor="middle" font-size="7.8" font-weight="900" fill="#ffffff">1段 Pulse Latch #${i}</text>
          `).join("")}
          <text x="390" y="256" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">○ ラッチ数半減＆ローカル配線容量C_clk激減!</text>
          <text x="390" y="270" text-anchor="middle" font-size="7.4" font-weight="700" fill="#047857">2nm高抵抗配線ボトルネックに最適化</text>

          <!-- Right KPI Panel -->
          ${l(524,86,170,58,"クロックツリー電力","大幅削減 (共有化)","4ビットで1パルス生成器を共用","#059669")}
          ${l(524,154,170,58,"遅延・タイムボロー","D-to-Q 短縮","1段ラッチ透過で高速パイプライン","#0284c7")}
          ${l(524,222,170,58,"最新学会出典","ISSCC 2026 10.3","2nm GAAプロセッサ実装検証","#7c3aed")}

          ${r(320,180,86,314,1,"共有クロックエッジ・パルス生成器","極細パルスを4ラッチへ一括供給し駆動電力を激減","#059669","start")}
          ${r(442,196,368,314,2,"低C_clk クワッド・パルスラッチ","従来の2段MS-FFを1段へ簡素化し面積＆発熱を大幅圧縮","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"共有クロックエッジ・パルス生成器と4ビット一括の低容量パルスラッチを統合",line2:"2段マスター・スレーブFFを1段へ置換し2nmローカル配線容量とクロック負荷を圧縮"},{label:"撮影・画質への恩恵",line1:"SoC総消費電力の3〜4割を占めるクロック分配電力を根本から削減",line2:"無数のパイプライン段を持つISP/AI回路の省電力化で長時間4K60p連続撮影を支える"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 Paper 10.3（2nm GAAクロックエッジ駆動アーキテクチャ）",line2:"共有パルス生成＋クワッドパルスラッチにより面積・遅延・動的電力を三位一体改善"}]});default:return null}}function U(n){switch(n){case"xv2_curvature_comp_bgr_ref":return o({badge:"X2-71",zone:"isp_mem",nodeTag:"ISSCC 2026 · 2.1 ppm/°C",title:"ISSCC 2026「2.1 ppm/°C 高次曲率補償バンドギャップ基準電源（Super-PTAT BGR）」",analogy:"真夏の砂漠(+125°C)でも極寒の雪山(−40°C)でも目盛りが0.06%しか狂わない超精密・温度無敵の電圧ものさし",metric:"2.1–3.7 ppm/°C (±0.06%)",scaleLabel:"RANGE: −40°C to +125°C",accent:"#0d9488",accentSoft:"#f0fdfa",art:e=>`
          <!-- Left: Temperature Compensation Curve Plot (-40°C to +125°C) -->
          <rect x="68" y="84" width="386" height="196" rx="10" fill="#ffffff" stroke="#5eead4" stroke-width="1.35"/>
          <text x="261" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#115e59">温度補償カーブ：CTAT ＋ PTAT ＋ 高次Super-PTAT（T·ln T）相殺</text>

          <!-- Axes -->
          <line x1="104" y1="238" x2="432" y2="238" stroke="#64748b" stroke-width="1.2"/>
          <line x1="104" y1="116" x2="104" y2="238" stroke="#64748b" stroke-width="1.2"/>
          <text x="104" y="252" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">−40°C</text>
          <text x="268" y="252" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">+40°C</text>
          <text x="424" y="252" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">+125°C</text>

          <!-- Component Curves: CTAT (falling), PTAT (rising) -->
          <path d="M 110 134 L 424 222" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="122" y="128" font-size="7.6" font-weight="800" fill="#64748b">CTAT (V_BE 負勾配)</text>
          <path d="M 110 222 L 424 134" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="352" y="128" font-size="7.6" font-weight="800" fill="#64748b">PTAT (ΔV_BE 正勾配)</text>

          <!-- Conventional 1st-Order Bowed BGR Curve -->
          <path d="M 110 194 Q 268 158 424 196" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 2"/>
          <text x="268" y="206" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">× 従来1次BGR（放物線曲がり ~20 ppm/°C）</text>

          <!-- ISSCC 2026 Super-PTAT Curvature-Compensated Flat Line! -->
          <path d="M 110 172 C 190 170 340 174 424 172" fill="none" stroke="#0d9488" stroke-width="3.2"/>
          <rect x="172" y="148" width="196" height="18" rx="9" fill="#0d9488"/>
          <text x="270" y="160.5" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">○ Super-PTAT 高次平坦化 (2.1 ppm/°C!)</text>

          <!-- Right Panel: 3x3 Common-Centroid PNP Array + KPIs -->
          <rect x="468" y="84" width="226" height="92" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="581" y="101" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">3×3 共通重心（Common-Centroid）PNP</text>
          ${[0,1,2].map(t=>[0,1,2].map(i=>`
            <rect x="${531+i*34}" y="${108+t*20}" width="28" height="16" rx="3" fill="${t===1&&i===1?"url(#"+e+"_gold)":"url(#"+e+"_cyan)"}" stroke="#0f172a" stroke-width="0.6"/>
            <text x="${545+i*34}" y="${119+t*20}" text-anchor="middle" font-size="7.0" font-weight="900" fill="${t===1&&i===1?"#0f172a":"#fff"}">${t===1&&i===1?"Q1":"Q2"}</text>
          `).join("")).join("")}
          ${l(468,184,110,96,"温度係数 TC","2.1 ppm/°C","ピンポンチョッパ搭載","#0d9488")}
          ${l(584,184,110,96,"3σ 電圧精度","±0.06%","2点工場トリミング","#2563eb")}

          ${r(270,172,86,314,1,"高次 Super-PTAT 曲率相殺","V_BEの非線形T·ln(T)項を精密打ち消しし超平坦基準","#0d9488","start")}
          ${r(581,136,368,314,2,"3×3 共通重心PNP＋チョッパ","応力勾配とオフセット雑音を空間・時間で完全平均化","#2563eb","start")}
        `,cards:[{label:"構造・メカニズム",line1:"CTAT＋PTATに非線形Super-PTAT項を加算し高次温度曲率を打ち消すBGR",line2:"3×3共通重心PNPアレイ＋ピンポンチョッパによりオフセットと応力勾配を除去"},{label:"撮影・画質への恩恵",line1:"極寒−40°Cから酷暑・連続録画時の高温ダイまで内部ADC・電源基準が狂わない",line2:"正確なダイ温度監視（サーマルスロットリング制御）と色・露出演算精度を保証"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 実証（温度係数 2.1–3.7 ppm/°C、3σ精度 ±0.06%）",line2:"2点トリミング・動作範囲 −40°C〜+125°C の超高精度オンチップ電圧標準"}]});case"xv2_350mv_sram_assist_otp":return o({badge:"X2-72",zone:"isp_mem",nodeTag:"ISSCC 2026 · Paper 15.2",title:"ISSCC 2026「350mV 単一電源2nm SRAM書込アシスト（NBL）＆ アンチヒューズOTP冗長救済」",analogy:"超低電圧0.35Vでもビット線を一瞬だけマイナスへ引っ張り確実に書き込み、不良行は不可逆ヒューズで自動置換",metric:"V_min 350mV · 21.04 Mb/mm²",scaleLabel:"2nm GAA · ACCESS 102 ps",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- Left: Negative Bitline (NBL) Write-Assist Circuit & Waveform -->
          <rect x="68" y="84" width="322" height="196" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.35"/>
          <text x="229" y="102" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">350mV 単一電源 負ビット線（NBL）書込アシスト</text>

          <!-- 6T SRAM Core + Boost Cap -->
          <rect x="90" y="118" width="128" height="72" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
          <text x="154" y="138" text-anchor="middle" font-size="8.4" font-weight="900" fill="#1e3a8a">2nm GAA 6T セル</text>
          <text x="154" y="155" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0369a1">VDD = 350 mV (極低)</text>
          <text x="154" y="172" text-anchor="middle" font-size="7.6" font-weight="800" fill="#059669">密度 21.04 Mb/mm²</text>

          <!-- Capacitive Coupling NBL Driver -->
          <rect x="242" y="118" width="132" height="72" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.25"/>
          <text x="308" y="136" text-anchor="middle" font-size="8.2" font-weight="900" fill="#92400e">NBL 容量結合ブースタ</text>
          <!-- NBL Pulse dipping below 0V! -->
          <line x1="256" y1="164" x2="360" y2="164" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3 2"/>
          <text x="258" y="160" font-size="7.0" font-weight="700" fill="#64748b">0V</text>
          <path d="M 258 148 L 284 148 L 292 180 L 332 180 L 340 148 L 360 148" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <text x="312" y="176" text-anchor="middle" font-size="7.4" font-weight="900" fill="#dc2626">−ΔV_NBL!</text>

          <line x1="242" y1="154" x2="220" y2="154" stroke="#dc2626" stroke-width="2" marker-end="url(#${e}_arr_red)"/>

          <!-- Bottom Speed & Margin Strip -->
          <rect x="86" y="204" width="288" height="62" rx="7" fill="#f0fdf4" stroke="#10b981"/>
          <text x="230" y="224" text-anchor="middle" font-size="8.6" font-weight="900" fill="#065f46">V_gs = VDD − (−ΔV_NBL) で書込駆動力を大幅増強!</text>
          <text x="230" y="242" text-anchor="middle" font-size="8.0" font-weight="800" fill="#047857">読出アクセス時間：102 ps（超高速 ＆ 単一電源で実装簡単）</text>
          <text x="230" y="258" text-anchor="middle" font-size="7.4" font-weight="700" fill="#334155">デュアルレール電源不要でチップ配線面積も節約</text>

          <!-- Right Panel: Gate-Oxide Breakdown Anti-Fuse OTP Redundancy -->
          <rect x="404" y="84" width="290" height="196" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.35"/>
          <text x="549" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#5b21b6">アンチヒューズOTP 不揮発冗長救済＆鍵格納</text>

          <!-- SRAM Array with 1 Faulty Row -> Remapped to Spare Row via OTP -->
          <rect x="420" y="114" width="124" height="84" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          ${[122,136,150,164,178].map((t,i)=>`
            <rect x="428" y="${t}" width="108" height="10" rx="2" fill="${i===2?"#fee2e2":i===4?"#dcfce7":"#e0f2fe"}" stroke="${i===2?"#dc2626":i===4?"#16a34a":"#38bdf8"}"/>
            <text x="482" y="${t+8}" text-anchor="middle" font-size="6.8" font-weight="800" fill="${i===2?"#b91c1c":i===4?"#166534":"#0369a1"}">${i===2?"× 欠陥行 (自動切離)":i===4?"○ 予備冗長行へ置換!":"正常SRAM行 #"+i}</text>
          `).join("")}

          <!-- Anti-Fuse Breakdown Cell Illustration -->
          <rect x="556" y="114" width="124" height="84" rx="5" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
          <text x="618" y="128" text-anchor="middle" font-size="7.6" font-weight="900" fill="#5b21b6">ゲート絶縁膜 破壊OTP</text>
          <rect x="576" y="138" width="84" height="14" fill="url(#${e}_gold)"/>
          <rect x="576" y="152" width="84" height="8" fill="url(#${e}_hfo2)"/>
          <!-- Breakdown conductive filament -->
          <rect x="614" y="152" width="8" height="10" fill="#dc2626"/>
          <rect x="576" y="160" width="84" height="14" fill="url(#${e}_si)"/>
          <text x="618" y="188" text-anchor="middle" font-size="7.2" font-weight="800" fill="#6d28d9">不可逆フィラメント導通</text>

          ${l(420,206,260,62,"OTP マルチ用途（工場出荷焼込）","不良行救済 ＋ 暗号鍵 ＋ 個体校正","高電圧1回書込で電源OFFも永久保持","#7c3aed")}

          ${r(312,178,86,314,1,"NBL 負ビット線アシスト","350mV極低電圧でも確実書込し待機電力を極小化","#dc2626","start")}
          ${r(618,156,368,314,2,"ゲート酸化膜アンチヒューズOTP","追加マスクゼロで冗長アドレスとカメラ固有鍵を永久記録","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"単一電源350mVで負ビット線（NBL）アシストを搭載した超高密度2nm SRAM",line2:"ゲート酸化膜の不可逆絶縁破壊を使うアンチヒューズOTPで欠陥行置換＆鍵保存"},{label:"撮影・画質への恩恵",line1:"102psの高速アクセスと350mV極低電圧動作でAI/ISPキャッシュの電力と発熱を最小化",line2:"カメラ個体ごとのレンズ校正・認証鍵・冗長救済情報をセキュアかつ永久保持"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 Paper 15.2（V_min 350mV・密度 21.04 Mb/mm²・読出 102 ps）",line2:"追加マスク不要の標準2nm GAA互換アンチヒューズOTP＋BIST自動修復回路"}]});case"xv2_ieee1838_3dic_dft_slm":return o({badge:"X2-73",zone:"pkg35d",nodeTag:"IEEE Std 1838 · 3D-IC DFT",title:"3D積層チップ検査網「IEEE 1838 ダイラッパー（DWR）／FPP ＆ シリコン寿命監視（SLM）」",analogy:"何層にも積み重なった3Dチップの全フロアをエレベータ検査管で貫通し、出荷後も老化(寿命)を24時間健康診断",metric:"IEEE 1838 ＋ SLM健康監視",scaleLabel:"PTAP / STAP / FPP / UCIe REPAIR",accent:"#0891b2",accentSoft:"#ecfeff",art:e=>`
          <!-- 3-Tier Stacked 3D-IC with IEEE 1838 Serial & Flexible Parallel Port (FPP) Elevator -->
          <rect x="68" y="84" width="424" height="196" rx="10" fill="#ffffff" stroke="#67e8f9" stroke-width="1.35"/>
          <text x="280" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#155e75">IEEE Std 1838 垂直3Dテスト階梯（PTAP / STAP / DWR / FPP）＋ SLM</text>

          <!-- 3 Stacked Dies -->
          ${[{y:114,name:"Die 2（上層：AI / HBM4スタック）",col:"#ede9fe",stroke:"#7c3aed",slm:"SLM 温度/遅延モニタ"},{y:164,name:"Die 1（中層：BIONZ XR2 演算ダイ）",col:"#e0f2fe",stroke:"#0284c7",slm:"UCIe 冗長レーン修復"},{y:214,name:"Die 0（下層：ベースインターポーザ）",col:"#ecfdf5",stroke:"#059669",slm:"Primary TAP (PTAP)"}].map(t=>`
            <rect x="86" y="${t.y}" width="388" height="38" rx="6" fill="${t.col}" stroke="${t.stroke}" stroke-width="1.25"/>
            <text x="150" y="${t.y+16}" font-size="8.2" font-weight="900" fill="#0f172a">${t.name}</text>
            <rect x="150" y="${t.y+21}" width="114" height="13" rx="3" fill="#ffffff" stroke="${t.stroke}" stroke-width="0.9"/>
            <text x="207" y="${t.y+30.5}" text-anchor="middle" font-size="7.2" font-weight="800" fill="${t.stroke}">DWR (Die Wrapper Reg)</text>
            <rect x="334" y="${t.y+10}" width="130" height="20" rx="4" fill="${t.stroke}"/>
            <text x="399" y="${t.y+23}" text-anchor="middle" font-size="7.4" font-weight="800" fill="#ffffff">${t.slm}</text>
          `).join("")}

          <!-- Vertical IEEE 1838 Serial & FPP High-Speed Scan Elevators piercing all 3 dies! -->
          <rect x="98" y="108" width="16" height="156" rx="3" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="106" y="186" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a" transform="rotate(-90 106 186)">Serial TAP</text>
          <rect x="120" y="108" width="22" height="156" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <text x="131" y="186" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff" transform="rotate(-90 131 186)">FPP 並列高速網</text>

          <!-- Vertical Repair / Health bus -->
          <line x1="296" y1="252" x2="296" y2="116" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#${e}_arr_green)"/>
          <text x="304" y="190" font-size="7.2" font-weight="900" fill="#047857" transform="rotate(-90 304 190)">SSN / SLM監視</text>

          <!-- Right KPI Panel -->
          ${l(506,86,188,58,"並列スキャン帯域","FPP + SSN 網","巨大3Dチップのテスト時間激減","#0891b2")}
          ${l(506,154,188,58,"ハイブリッド接合診断","UCIe レーン修復","断線バンプを予備レーンへ切替","#2563eb")}
          ${l(506,222,188,58,"SLM 経年劣化予兆","BTI / HCI 実時間検知","10年運用でも故障前に電圧補正","#059669")}

          ${r(131,146,86,314,1,"FPP 柔軟並列ポート","積層した全ダイの内部をピン制約なく超高速並列テスト","#0284c7","start")}
          ${r(399,134,368,314,2,"SLM シリコン寿命モニタ","実稼働中の遅延劣化・温度を監視し長期信頼性を維持","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"IEEE Std 1838準拠のPTAP/STAP/DWR/FPPテストエレベータで3D全層を貫通検査",line2:"UCIeレーン自動修復とSLM（シリコン寿命監視）パス遅延エージェントをオンダイ統合"},{label:"撮影・画質への恩恵",line1:"超複雑な3.5D積層BIONZの不良混入を出荷前に100%摘出し歩留まりと信頼性を担保",line2:"経年劣化（BTI/EM）の予兆をカメラ実運用中に自動検知し長期安定動作を実現"},{label:"実機・2026学会諸元",line1:"IEEE Std 1838-2019 ＋ ストリーミングスキャン網（SSN）＋ 予備レーン自動救済",line2:"3D-ICハイブリッド接合・チップレット時代の必須DFT＆ライフサイクル管理規格"}]});case"xv2_sub500nm_sicn_hybrid_bond":return o({badge:"X2-74",zone:"pkg35d",nodeTag:"ECTC 2026 · 200–450nm HB",title:"ECTC 2026 限界突破「200–450nmピッチ Cu/SiCN直接接合 ＆ 曲面波ボイド零化界面」",analogy:"鏡より滑らかな2枚のチップを中央1点から波紋のように押し広げ、空気の泡(ボイド)をゼロで銅同士を原子融合",metric:"200nm W2W / 歩留 98–99%",scaleLabel:"OVERLAY < 40 nm · Cu/SiCN",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
          <!-- Left: Center-to-Edge Curved Bonding Wave (ASE ECTC 2026 Void 2.8% -> 99% Yield) -->
          <rect x="68" y="84" width="210" height="196" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.35"/>
          <text x="173" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#9a3412">曲面ボンディング波・ボイド追出し</text>

          <!-- Top Wafer curving down at center pin -->
          <line x1="173" y1="112" x2="173" y2="146" stroke="#ea580c" stroke-width="2.4" marker-end="url(#${e}_arr_red)"/>
          <path d="M 88 134 Q 173 166 258 134 L 258 148 Q 173 180 88 148 Z" fill="url(#${e}_cyan)" stroke="#0369a1"/>
          <!-- Bottom Wafer flat -->
          <rect x="88" y="168" width="170" height="16" rx="2" fill="url(#${e}_si)"/>
          <!-- Outward air-expulsion arrows -->
          <line x1="158" y1="163" x2="96" y2="152" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_green)"/>
          <line x1="188" y1="163" x2="250" y2="152" stroke="#059669" stroke-width="2" marker-end="url(#${e}_arr_green)"/>
          <text x="173" y="206" text-anchor="middle" font-size="8.2" font-weight="900" fill="#065f46">中央→外周 最適波面角制御!</text>
          ${h(82,218,182,"平面接触: ボイド残留 2.8%",!1)}
          ${h(82,246,182,"波面角最適化: 無ボイド 99%",!0)}

          <!-- Center: 200-450nm Pitch Sub-nm CMP Dishing Cu/SiCN Atomic Diffusion -->
          <rect x="290" y="84" width="218" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
          <text x="399" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">200–450nm Cu/SiCN 原子拡散界面</text>
          <!-- Top Die SiCN + Cu Pads -->
          <rect x="306" y="114" width="186" height="44" fill="#cbd5e1" stroke="#475569"/>
          <!-- Bottom Die SiCN + Cu Pads -->
          <rect x="306" y="158" width="186" height="44" fill="#e2e8f0" stroke="#475569"/>
          <!-- Plasma-activated SiCN Interface Line -->
          <line x1="306" y1="158" x2="492" y2="158" stroke="#7c3aed" stroke-width="2.2"/>
          <!-- 4 Sub-500nm Cu Direct Bond Columns (fused thermally!) -->
          ${[322,366,410,454].map(t=>`
            <rect x="${t}" y="118" width="24" height="80" rx="2" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1"/>
            <line x1="${t+2}" y1="158" x2="${t+22}" y2="158" stroke="#fde047" stroke-width="1.4" stroke-dasharray="2 1"/>
          `).join("")}
          ${S(334,214,378,214,"200–450nm","#ea580c")}
          <text x="399" y="242" text-anchor="middle" font-size="8.0" font-weight="900" fill="#5b21b6">SiCNプラズマ共有結合（室温）</text>
          <text x="399" y="258" text-anchor="middle" font-size="7.8" font-weight="800" fill="#c2410c">＋ 低温アニールでCu熱膨張・直接融合</text>

          <!-- Right KPI Panel -->
          ${l(520,86,174,58,"W2W 世界最微細","200 nm ピッチ","imec/EVG 精度 <40nm 3σ","#ea580c")}
          ${l(520,154,174,58,"量産実証 (450nm)","歩留まり 98%+","AMAT/EVG 高速量産領域","#059669")}
          ${l(520,222,174,58,"接続密度 / 電力","2,500万本/mm²","バンプレス極低インダクタンス","#0284c7")}

          ${r(173,166,86,314,1,"中心開始ボイド零化波面","接合波角度を制御し界面エアトラップを完全排除","#ea580c","start")}
          ${r(422,158,368,314,2,"Cu/SiCN サブnmディッシング界面","はんだ完全不要の原子間銅融合で超広帯域3D接続","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"プラズマ活性化SiCN絶縁体とサブnmディッシング微細Cuによる200–450nm直接接合",line2:"中央から外周へ波面角を制御して押し広げる接合波によりボイドを完全排除（99%）"},{label:"撮影・画質への恩恵",line1:"BIONZ演算ダイ・AIエンジン・積層メモリ間を数千万本/mm²の超並列配線で直結",line2:"はんだレス化により信号遅延と消費電力を1桁以上削減し超高速RAW処理を加速"},{label:"実機・2026学会諸元",line1:"ECTC 2026 実証（200nm W2W <40nm精度 ／ 450nm 歩留98% ／ ASEボイド改善99%）",line2:"次世代3D積層センサー＆3.5D BIONZ XR2統合チップレットの心臓接合技術"}]});case"xv2_emib_t_silicon_bridge_tsv":return o({badge:"X2-75",zone:"pkg35d",nodeTag:"EMIB-T / LSI-TSV · 3.5D",title:"次世代3.5D「貫通TSV内蔵・能動シリコンブリッジ（EMIB-T / LSI-TSV）」",analogy:"隣チップ同士を結ぶ高架の超高速データ橋の橋脚そのものに、真下から電力を送る極太パイプ(TSV)を内蔵",metric:"RDL 0.8/0.8μm ⊥ TSV給電",scaleLabel:"UCIe-S / HBM4 POWER-THROUGH",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- Cross-Section: Two Chiplets (Compute + HBM4) bridged by EMIB-T with Vertical Power TSVs inside Substrate -->
          <rect x="68" y="84" width="446" height="196" rx="10" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.35"/>
          <text x="291" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0369a1">EMIB-T / LSI-TSV 断面：水平データ超高速RDL ⊥ 垂直TSV電力貫通</text>

          <!-- Top Two Chiplets -->
          <rect x="88" y="114" width="186" height="44" rx="6" fill="url(#${e}_blue)" stroke="#1e3a8a" stroke-width="1.2"/>
          <text x="181" y="133" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">BIONZ XR2 演算チップレット</text>
          <text x="181" y="148" text-anchor="middle" font-size="7.4" font-weight="700" fill="#dbeafe">2nm / A14 SoC Die</text>

          <rect x="308" y="114" width="186" height="44" rx="6" fill="url(#${e}_hfo2)" stroke="#4c1d95" stroke-width="1.2"/>
          <text x="401" y="133" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">HBM4 / AIアクセラレータ</text>
          <text x="401" y="148" text-anchor="middle" font-size="7.4" font-weight="700" fill="#ede9fe">2048-bit 超広帯域</text>

          <!-- Micro-Bumps -->
          ${Array.from({length:14},(t,i)=>`<circle cx="${106+i*28}" cy="164" r="3.6" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="0.6"/>`).join("")}

          <!-- Organic / Glass Package Substrate with Embedded EMIB-T Silicon Bridge! -->
          <rect x="82" y="170" width="418" height="96" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.15"/>
          <text x="134" y="254" text-anchor="middle" font-size="7.6" font-weight="800" fill="#475569">有機 / ガラスコア基板</text>
          <text x="448" y="254" text-anchor="middle" font-size="7.6" font-weight="800" fill="#475569">基板貫通ビア (TGV)</text>

          <!-- Embedded Silicon Bridge (EMIB-T) in center cavity -->
          <rect x="196" y="172" width="190" height="66" rx="5" fill="url(#${e}_si)" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Fine Horizontal RDL Layers at top of bridge (0.8/0.8 μm) -->
          <line x1="210" y1="182" x2="372" y2="182" stroke="#38bdf8" stroke-width="2.4" marker-start="url(#${e}_arr_blue)" marker-end="url(#${e}_arr_blue)"/>
          <line x1="210" y1="191" x2="372" y2="191" stroke="#7dd3fc" stroke-width="2"/>
          <text x="291" y="205" text-anchor="middle" font-size="7.6" font-weight="900" fill="#bae6fd">微細RDL (L/S=0.8μm 水平UCIe-S)</text>

          <!-- VERTICAL Cu-TSVs piercing straight through EMIB-T Bridge for Power! -->
          ${[228,268,314,354].map(t=>`
            <rect x="${t}" y="170" width="10" height="96" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="0.8"/>
            <line x1="${t+5}" y1="262" x2="${t+5}" y2="176" stroke="#fef08a" stroke-width="1.3" marker-end="url(#${e}_arr_gold)"/>
          `).join("")}
          <text x="291" y="232" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fed7aa">貫通 Cu-TSV 垂直電力柱 (EMIB-T)</text>

          <!-- Right KPI Panel -->
          ${l(526,86,168,58,"水平信号密度","0.8 / 0.8 μm RDL","高価な巨大インターポーザ不要","#0284c7")}
          ${l(526,154,168,58,"垂直給電革新","ブリッジ貫通 Cu-TSV","チップレット縁の電源遮蔽を解消","#ea580c")}
          ${l(526,222,168,58,"コスト / 反り利点","部分埋設ブリッジ","大型ガラスコア基板と相性抜群","#059669")}

          ${r(291,186,86,314,1,"水平微細RDL (0.8μmピッチ)","演算ダイとHBM4/AI間を数千本の超高速信号で直結","#0284c7","start")}
          ${r(319,224,368,314,2,"垂直貫通 Cu-TSV 電力列","従来EMIBの弱点だったブリッジ直上の電力影を完全解消","#ea580c","start")}
        `,cards:[{label:"構造・メカニズム",line1:"基板に埋設した局所シリコンブリッジに貫通Cu-TSVを統合したEMIB-T構造",line2:"水平0.8μm微細RDL信号配線と垂直TSV大電流給電を立体直交で同時実現"},{label:"撮影・画質への恩恵",line1:"BIONZ演算コアとAI・HBM4チップレットを低遅延・低コスト・低反りで超高密度統合",line2:"ブリッジ直上領域への給電インピーダンスを劇減し高負荷時の電圧安定性を確保"},{label:"実機・2026学会諸元",line1:"EMIB-T / LSI-TSV（水平RDL L/S=0.8/0.8μm ＋ 垂直Cu-TSVパワー貫通）",line2:"ガラスコア基板＆UCIe-S / HBM4 3.5Dパッケージングの最新主流アーキテクチャ"}]});case"xv2_embedded_stc_package_decap":return o({badge:"X2-76",zone:"pkg35d",nodeTag:"Glass Core · eSTC + Coax TGV",title:"パッケージ直下内蔵「超高密度シリコン・トレンチコンデンサ（eSTC）＆ 同軸シールドTGV」",analogy:"チップの真下の床下に極微細な蜂の巣タンク(eSTC)を埋め込み、同軸ケーブル型エレベータで電気の瞬発力を極限化",metric:">1.5 μF/mm² · ESL < 10 pH",scaleLabel:"DRIE TRENCH MIM · 5-VIA COAX TGV",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Left: Embedded eSTC inside Glass-Core Cavity directly below BIONZ Die -->
          <rect x="68" y="84" width="268" height="196" rx="10" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.35"/>
          <text x="202" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">演算ダイ直下埋設：DRIE深溝 eSTC</text>

          <!-- BIONZ Compute Die on Top -->
          <rect x="92" y="112" width="220" height="24" rx="4" fill="url(#${e}_blue)"/>
          <text x="202" y="127.5" text-anchor="middle" font-size="8.2" font-weight="900" fill="#ffffff">BIONZ XR2 演算ダイ（瞬時電流需要）</text>

          <!-- Glass Core Substrate Cavity housing eSTC -->
          <rect x="82" y="144" width="240" height="106" rx="6" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.2"/>
          <!-- Deep-Trench Si Capacitor (eSTC) with high-aspect DRIE pillars! -->
          <rect x="114" y="156" width="176" height="72" rx="4" fill="url(#${e}_si)" stroke="#059669" stroke-width="1.5"/>
          ${Array.from({length:12},(t,i)=>`
            <rect x="${124+i*13}" y="162" width="6" height="58" rx="1.5" fill="url(#${e}_emerald)" stroke="#a7f3d0" stroke-width="0.6"/>
          `).join("")}
          <text x="202" y="242" text-anchor="middle" font-size="7.8" font-weight="900" fill="#0369a1">ガラスコア内キャビティ直下配置 (ESL &lt; 10pH!)</text>
          <!-- Ultra-short vertical current arrows -->
          <line x1="156" y1="156" x2="156" y2="138" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_green)"/>
          <line x1="248" y1="156" x2="248" y2="138" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_green)"/>
          <text x="202" y="268" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">高アスペクトDRIE深溝MIM：表面積 100× 拡大</text>

          <!-- Center/Right: 5-Via Coaxial-Shielded Through-Glass Via (TGV) Top View -->
          <rect x="348" y="84" width="186" height="196" rx="10" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.35"/>
          <text x="441" y="102" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">5ビア同軸シールド TGV</text>
          <!-- Center Signal TGV surrounded by 4 Ground Shield TGVs in Glass -->
          <circle cx="441" cy="174" r="56" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 2"/>
          <!-- 4 Outer GND TGVs -->
          ${[[441,130],[441,218],[397,174],[485,174]].map(([t,i])=>`
            <circle cx="${t}" cy="${i}" r="14" fill="url(#${e}_ru)" stroke="#334155" stroke-width="1.3"/>
            <text x="${t}" y="${i+3}" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a">GND</text>
          `).join("")}
          <!-- Center High-Speed Signal TGV -->
          <circle cx="441" cy="174" r="16" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1.6"/>
          <text x="441" y="177" text-anchor="middle" font-size="7.6" font-weight="900" fill="#ffffff">SIG</text>
          <text x="441" y="250" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0369a1">擬似同軸50Ωインピーダンス整合</text>
          <text x="441" y="264" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">224G PAM4 高周波損失を極小化</text>

          <!-- Far Right KPIs -->
          ${l(546,86,148,58,"eSTC 静電容量密度","> 1.5 μF/mm²","MLCCより圧倒的低ESL","#059669")}
          ${l(546,154,148,58,"寄生インダクタンス","ESL < 10 pH","GHz帯インピーダンス平坦","#0284c7")}
          ${l(546,222,148,58,"同軸TGV クロストーク","−40 dB 以下","ガラス低tanδ＋4重GND遮蔽","#7c3aed")}

          ${r(202,192,86,314,1,"DRIE 深溝シリコンキャパシタ","ダイ真下へ最短距離埋設しナノ秒の突入電流を即供給","#059669","start")}
          ${r(441,174,368,314,2,"同軸シールド貫通ガラスビア","4本のGNDビアで信号線を包囲し超高速通信波形を死守","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"ガラスコア直下キャビティにDRIE深溝MIMキャパシタ（eSTC, >1.5μF/mm²）を埋設",line2:"信号TGVを4本のGND TGVで囲む5ビア同軸シールド構造で高周波反射と漏話を抑制"},{label:"撮影・画質への恩恵",line1:"10pH未満の超低ESLで数GHz帯の瞬間電圧ドロップをゼロ遅延で緩衝吸収",line2:"超高速センサー入力・HBM4・光通信I/Oの信号品質（SI）と電源品質（PI）を両立"},{label:"実機・2026学会諸元",line1:"内蔵eSTC（>1.5 μF/mm²・ESL <10 pH）＋ ガラスコア同軸シールドTGV",line2:"従来の表面実装MLCCでは届かない数GHz領域を制圧する次世代3.5D PDN基盤"}]});case"xv2_bga_micro_c4_imc_underfill":return o({badge:"X2-77",zone:"pkg35d",nodeTag:"25–35μm μBump · IMC + CUF",title:"パッケージ接合信頼性「無鉛Cuピラー・マイクロバンプ（IMC）＆ ナノシリカ・アンダーフィル」",analogy:"銅の柱とニッケルの防波堤で無鉛はんだを支え、隙間を70%シリカ入り特殊樹脂で固めて熱伸縮の破壊を防ぐ",metric:"ピッチ 25–35 μm · 70wt% CUF",scaleLabel:"Cu / Ni BARRIER / SnAg Cu₆Sn₅",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Magnified Micro-Bump Metallurgical Stack surrounded by Nano-Silica Capillary Underfill -->
          <rect x="68" y="84" width="414" height="196" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.35"/>
          <text x="275" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">25–35μm マイクロバンプ金属間化合物（IMC）＆ ナノシリカCUF断面</text>

          <!-- Top Silicon Die -->
          <rect x="86" y="112" width="378" height="22" rx="3" fill="url(#${e}_si)"/>
          <text x="275" y="126.5" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e2e8f0">上層チップレット Si（CTE ≈ 2.6 ppm/°C）</text>

          <!-- Capillary Underfill (CUF) Resin Matrix with 60-70wt% Nano-Silica Spheres! -->
          <rect x="86" y="134" width="378" height="106" fill="#fef3c7" fill-opacity="0.55"/>
          ${[[106,154],[122,178],[104,206],[128,224],[248,152],[268,174],[254,198],[282,222],[300,158],[296,192],[426,154],[444,182],[430,216],[448,226]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="5.5" fill="#ffffff" stroke="#b45309" stroke-width="0.9"/>`).join("")}

          <!-- 2 Detailed Cu-Pillar Micro-Bumps -->
          ${[184,366].map(t=>`
            <!-- UBM + Electrolytic Cu Pillar -->
            <rect x="${t-32}" y="134" width="64" height="36" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1.1"/>
            <text x="${t}" y="156" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">電解Cuピラー</text>
            <!-- Ni Diffusion Barrier -->
            <rect x="${t-32}" y="170" width="64" height="10" fill="url(#${e}_ru)" stroke="#334155" stroke-width="0.8"/>
            <text x="${t}" y="177.5" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0f172a">Ni 拡散バリア</text>
            <!-- Scalloped Cu6Sn5 / (Cu,Ni)6Sn5 IMC + SnAg Solder Cap -->
            <path d="M ${t-34} 180 Q ${t-42} 206 ${t-30} 228 L ${t+30} 228 Q ${t+42} 206 ${t+34} 180 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
            <text x="${t}" y="201" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0f172a">SnAg 無鉛はんだ</text>
            <path d="M ${t-30} 218 Q ${t-16} 211 ${t} 218 Q ${t+16} 211 ${t+30} 218 L ${t+30} 228 L ${t-30} 228 Z" fill="#f59e0b" stroke="#92400e" stroke-width="0.8"/>
            <text x="${t}" y="226" text-anchor="middle" font-size="6.6" font-weight="900" fill="#451a03">Cu₆Sn₅ IMC層</text>
            <!-- Substrate Cu Pad -->
            <rect x="${t-34}" y="228" width="68" height="12" fill="url(#${e}_cu)"/>
          `).join("")}

          <!-- Bottom Interposer / Substrate -->
          <rect x="86" y="240" width="378" height="24" rx="3" fill="#0f766e"/>
          <text x="275" y="255.5" text-anchor="middle" font-size="8.0" font-weight="800" fill="#ccfbf1">パッケージ基板（CTE ≈ 12–15 ppm/°C → CUFで応力分散!）</text>

          ${S(184,272,366,272,"ピッチ 25–35 μm","#b45309")}

          <!-- Right KPI Panel -->
          ${l(496,86,198,58,"Ni 拡散バリア役割","カーケンダル空孔抑止","過度のCu-Sn合金化・脆化を防ぐ","#475569")}
          ${l(496,154,198,58,"ナノシリカ CUF樹脂","フィラー 60–70 wt%","低CTE化で熱サイクル疲労10×長寿命","#d97706")}
          ${l(496,222,198,58,"耐落下・熱衝撃性能","プロ機−20〜+85°C","毛細管充填でボイドゼロ密着","#059669")}

          ${r(184,175,86,314,1,"Cuピラー＋Ni拡散バリア＋IMC","エレクトロマイグレーションと脆性破断を冶金制御","#b45309","start")}
          ${r(276,194,368,314,2,"高充填ナノシリカ CUF","Siと基板の熱膨張差せん断応力を全面へ均一分散","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"電解Cuピラー＋Ni拡散バリア＋無鉛SnAgはんだ（Cu₆Sn₅ IMC制御）による25–35μm接続",line2:"60–70wt%ナノシリカ球を含む低CTEキャピラリアンダーフィル（CUF）で隙間を毛細管充填"},{label:"撮影・画質への恩恵",line1:"4K60p録画の発熱と寒冷地電源OFFを繰り返す激しい熱衝撃でもはんだクラックを防止",line2:"カメラ落下や激しい振動でもチップレット接合断線ゼロの堅牢なプロ機信頼性を維持"},{label:"実機・2026学会諸元",line1:"25–35μmピッチ Cuピラー/Ni/SnAgマイクロバンプ ＋ 60–70wt%ナノシリカCUF",line2:"Niバリアによるカーケンダルボイド抑止と熱疲労寿命10倍以上向上を同時達成"}]});case"xv2_stim_cu_diamond_thermal_lid":return o({badge:"X2-78",zone:"bspdn_cool",nodeTag:"BOTTOM GRAND CROWN · 600 W/m·K",title:"【底面グランド構造】銀焼結／インジウム金属sTIM ＆ CVD銅ダイヤモンド複合ヒートスプレッダ",analogy:"グリスではなく純金属(銀・インジウム)で接着し、銅の1.5倍も熱を運ぶ人工ダイヤモンド複合金属蓋で瞬時拡散",metric:"Cu-Diamond ~600 W/m·K",scaleLabel:"sTIM: ~220 W/m·K · LOW-CTE LID",accent:"#dc2626",accentSoft:"#fef2f2",art:e=>`
          <!-- Thermal Stack Cross-Section: BIONZ Die -> Sintered-Ag sTIM -> CVD Cu-Diamond Composite Lid -> Chassis -->
          <rect x="68" y="84" width="424" height="196" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.35"/>
          <text x="280" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#991b1b">超低熱抵抗スタック：焼結ナノ銀 sTIM × CVD銅ダイヤモンド複合蓋</text>

          <!-- Top: Hot BIONZ XR2 Die -->
          <rect x="132" y="112" width="296" height="28" rx="4" fill="url(#${e}_heat)" stroke="#991b1b"/>
          <text x="280" y="129.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">BIONZ XR2 演算ダイ（局所ホットスポット熱流束）</text>

          <!-- Sintered Nano-Ag / Indium Metallic sTIM Layer (~220 W/mK!) -->
          <rect x="132" y="140" width="296" height="16" fill="url(#${e}_ru)" stroke="#475569" stroke-width="1.1"/>
          <text x="280" y="151" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0f172a">銀焼結ナノAg / In 金属 sTIM (~220 W/m·K ・熱抵抗極小!)</text>

          <!-- Grand Crown: CVD Cu-Diamond Composite Heat Spreader Lid (~600 W/mK) with Diamond Grains! -->
          <path d="M 86 156 L 474 156 L 474 228 L 434 228 L 434 206 L 126 206 L 126 228 L 86 228 Z" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1.4"/>
          <!-- Synthetic Diamond Particles embedded inside Cu matrix -->
          ${[[114,178],[148,184],[186,174],[222,188],[260,176],[298,186],[336,174],[374,188],[412,178],[448,184]].map(([t,i])=>`<polygon points="${t},${i-8} ${t+8},${i} ${t},${i+8} ${t-8},${i}" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>`).join("")}
          <text x="280" y="200" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">CVD 銅ダイヤモンド複合ヒートスプレッダ（Cu-Diamond ≈ 600 W/m·K）</text>

          <!-- Heat Spreading Fan-Out Arrows -->
          <line x1="220" y1="138" x2="148" y2="236" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>
          <line x1="280" y1="138" x2="280" y2="236" stroke="#dc2626" stroke-width="2.4" marker-end="url(#${e}_arr_red)"/>
          <line x1="340" y1="138" x2="412" y2="236" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>

          <!-- Magnesium Chassis / Graphite Sheet Sink -->
          <rect x="86" y="242" width="388" height="24" rx="4" fill="#1e293b"/>
          <text x="280" y="257.5" text-anchor="middle" font-size="8.0" font-weight="800" fill="#f8fafc">カメラ Σ型グラファイト放熱シート ＆ Mg合金ボディ筐体へ広域排熱</text>

          <!-- Right Panel: Thermal Conductivity Bar Comparison -->
          <rect x="506" y="84" width="188" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="600" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">熱伝導率比較 (W/m·K)</text>
          ${[{y:118,name:"従来グリス TIM",val:"8",w:12,col:"#94a3b8"},{y:152,name:"銀焼結 sTIM",val:"220",w:68,col:"#0284c7"},{y:186,name:"純銅 IHS",val:"400",w:110,col:"#ea580c"},{y:220,name:"Cu-Diamond",val:"600+",w:158,col:"#dc2626"}].map(t=>`
            <text x="518" y="${t.y}" font-size="7.8" font-weight="800" fill="#334155">${t.name}</text>
            <rect x="518" y="${t.y+4}" width="${t.w}" height="14" rx="3" fill="${t.col}"/>
            <text x="${524+t.w}" y="${t.y+14}" font-size="7.8" font-weight="900" fill="${t.col}">${t.val}</text>
          `).join("")}
          <text x="600" y="264" text-anchor="middle" font-size="7.6" font-weight="800" fill="#059669">CTEもSiに近い ~7 ppm/°C!</text>

          ${r(210,148,86,314,1,"焼結ナノ銀 / In 金属sTIM","グリス比25倍超の熱伝導＆ポンプアウト劣化ゼロ","#475569","start")}
          ${r(336,174,368,314,2,"CVD 銅ダイヤモンド複合母材","600W/m·K超の水平拡散と低CTEで反り・熱停止を同時克服","#dc2626","start")}
        `,cards:[{label:"構造・メカニズム",line1:"焼結ナノ銀（~220 W/m·K）金属sTIMでダイとCVD銅ダイヤモンド蓋（~600 W/m·K）を直結",line2:"人工ダイヤモンド粒子の超高熱伝導と低CTE（~7ppm/°C）により水平拡散と低応力を両立"},{label:"撮影・画質への恩恵",line1:"4K60p/120p 10bit動画の長時間連続撮影で悩まされる「熱停止」限界を劇的に引き上げ",line2:"高負荷AI演算時の局所ホットスポット温度（T_j）を大幅低下させリーク電力も削減"},{label:"実機・2026学会諸元",line1:"金属sTIM（焼結Ag ~220 / In ~82 W/m·K）＋ CVD Cu-Diamond蓋（550–650 W/m·K）",line2:"底面グランド構造としてインバー固定スカートと一体でパッケージ反りも強力抑制"}]});case"xv2_35d_stiffener_mt_ferrule_frame":return o({badge:"X2-79",zone:"pkg35d",nodeTag:"TOP GRAND CROWN · ECTC 2026",title:"【頂面グランド構造】3.5D 低CTEインバー反り抑制枠 ＆ 着脱式光MTフェルール結合ドック",analogy:"大型3.5D基板を反り15μm未満に保つ最強の金属額縁と、4隅へ光ファイバーをカチッと着脱できる精密光学ドック",metric:"平坦度 < 15 μm · 4隅MT光着脱",scaleLabel:"INVAR STIFFENER + DFAU MT LATCH",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Top-Down Isometric Blueprint of Open-Center Invar Stiffener + 4-Corner Optical MT Ferrule Docks -->
          <rect x="68" y="84" width="424" height="196" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.35"/>
          <text x="280" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">頂面グランド構造：中空開口インバースティフナー ＆ 4隅着脱式光MTドック</text>

          <!-- Outer Invar Open-Center Stiffener Frame -->
          <rect x="116" y="114" width="328" height="150" rx="10" fill="url(#${e}_ru)" stroke="#334155" stroke-width="1.8"/>
          <!-- Open Center Window exposing BIONZ XR2 + HBM4 + CPO Dies -->
          <rect x="150" y="138" width="260" height="102" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>
          <rect x="196" y="152" width="108" height="74" rx="4" fill="url(#${e}_blue)" stroke="#7dd3fc"/>
          <text x="250" y="185" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">BIONZ XR2</text>
          <text x="250" y="199" text-anchor="middle" font-size="7.2" font-weight="700" fill="#bae6fd">3.5D Compute</text>
          <rect x="312" y="152" width="44" height="74" rx="3" fill="url(#${e}_hfo2)"/>
          <text x="334" y="192" text-anchor="middle" font-size="7.2" font-weight="900" fill="#fff">HBM4</text>
          <rect x="362" y="152" width="38" height="74" rx="3" fill="url(#${e}_emerald)"/>
          <text x="381" y="192" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fff">CPO</text>

          <!-- BeCu EMI Spring Fingers along frame edge -->
          ${[184,214,244,274,304,334,364].map(t=>`
            <rect x="${t}" y="117" width="14" height="8" rx="1.5" fill="url(#${e}_gold)"/>
            <rect x="${t}" y="253" width="14" height="8" rx="1.5" fill="url(#${e}_gold)"/>
          `).join("")}

          <!-- 4-Corner Detachable Optical MT/MPO Ferrule Latch Docks (DFAU) + Optical Ribbons! -->
          ${[{x:96,y:120,side:"L"},{x:96,y:224,side:"L"},{x:430,y:120,side:"R"},{x:430,y:224,side:"R"}].map(t=>`
            <rect x="${t.x}" y="${t.y}" width="34" height="32" rx="4" fill="url(#${e}_laser)" stroke="#831843" stroke-width="1.2"/>
            <!-- Precision Guide Dowel Pins -->
            <circle cx="${t.x+17}" cy="${t.y+8}" r="2.6" fill="#fde047"/>
            <circle cx="${t.x+17}" cy="${t.y+24}" r="2.6" fill="#fde047"/>
            <!-- Fiber Ribbon entering/leaving -->
            <line x1="${t.side==="L"?74:464}" y1="${t.y+16}" x2="${t.side==="L"?t.x:486}" y2="${t.y+16}" stroke="#ec4899" stroke-width="3.2"/>
          `).join("")}

          <!-- Right KPI Panel -->
          ${l(506,86,188,58,"大型3.5D 反り抑制","平坦度 < 15 μm","低CTEインバー額縁剛性","#475569")}
          ${l(506,154,188,58,"着脱式光結合 (DFAU)","4隅 MTフェルール","リフロー後に光ファイバー装着","#db2777")}
          ${l(506,222,188,58,"EMI 遮蔽スプリング","BeCu 接地フィンガー","2.4/5/6GHz Wi-Fiノイズ封鎖","#d97706")}

          ${r(140,126,86,314,1,"中空インバー反り抑制枠","熱膨張極小の金属フレームで3.5D基板の反りを15μm未満へ","#334155","start")}
          ${r(447,136,368,314,2,"着脱式 MTフェルール光ドック","ダウエルピンμm位置決めでリフロー熱を回避し光保守も自在","#db2777","start")}
        `,cards:[{label:"構造・メカニズム",line1:"低熱膨張インバー中空開口スティフナー枠で大型3.5D基板の反りを15μm未満に拘束",line2:"4隅に精密ガイドピン付き着脱式MT/MPO光フェルールドック（DFAU）とBeCu EMI接触子を統合"},{label:"撮影・画質への恩恵",line1:"はんだリフロー高温工程の後に光ファイバーをワンタッチ着脱でき量産性と保守性を劇的向上",line2:"BeCu接地バネが高速GHzクロック放射ノイズを封鎖しWi-Fi 6Eやマイク音声への干渉を防止"},{label:"実機・2026学会諸元",line1:"ECTC 2026 最新動向（Detachable Fiber Attach Unit / 低CTEインバー枠・平坦度<15μm）",line2:"光電融合CPOチップレット時代の3.5Dパッケージ頂面を完成させる機械・光学グランド構造"}]});case"xv2_pdaf_759_pose_af_engine":return o({badge:"X2-80",zone:"isp_mem",nodeTag:"α7 V · BIONZ XR2 AF+",title:"BIONZ XR2「759点像面位相差AF相関演算器 ＆ 60回/秒 AI骨格・瞳3D姿勢推定」",analogy:"画面の94%を覆う759個の測距眼と、骨格から「振り返る前から瞳の位置を予測する」毎秒60回の超人AI脳が直結",metric:"759点PDAF · 60回/秒 AF",scaleLabel:"COVERAGE: 94% · REAL-TIME AF+",accent:"#0284c7",accentSoft:"#e0f2fe",art:()=>`
          <!-- Viewfinder 759-Point PDAF Grid + 3D Skeletal Pose & Eye Lock-On Visualization -->
          <rect x="68" y="84" width="388" height="196" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="262" y="101" text-anchor="middle" font-size="9.2" font-weight="800" fill="#bae6fd">撮像領域 94% カバー：759点像面位相差（PDAF）× 3D骨格姿勢推定マップ</text>

          <!-- 94% AF Frame Area with 759-pt Micro Grid -->
          <rect x="88" y="110" width="348" height="156" rx="4" fill="#1e293b" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="4 2"/>
          ${Array.from({length:11},(e,t)=>Array.from({length:5},(i,f)=>`
            <rect x="${102+t*31}" y="${122+f*28}" width="10" height="8" rx="1" fill="#38bdf8" fill-opacity="0.22"/>
          `).join("")).join("")}

          <!-- AI 3D Skeletal Pose Wireframe (Runner / Portrait Subject) -->
          <g stroke="#34d399" stroke-width="2.4" stroke-linecap="round">
            <!-- Head -> Neck -> Shoulders -> Spine -> Hips -> Limbs -->
            <circle cx="242" cy="144" r="16" fill="#065f46" fill-opacity="0.35" stroke="#34d399" stroke-width="2"/>
            <line x1="242" y1="160" x2="242" y2="210"/>
            <line x1="210" y1="172" x2="274" y2="172"/>
            <line x1="210" y1="172" x2="188" y2="202"/>
            <line x1="274" y1="172" x2="300" y2="196"/>
            <line x1="242" y1="210" x2="218" y2="252"/>
            <line x1="242" y1="210" x2="268" y2="252"/>
          </g>
          <!-- Skeletal Keypoint Nodes -->
          ${[[242,160],[210,172],[274,172],[242,210],[188,202],[300,196]].map(([e,t])=>`
            <circle cx="${e}" cy="${t}" r="3.4" fill="#fde047" stroke="#0f172a" stroke-width="1"/>
          `).join("")}

          <!-- Real-Time Eye AF Lock-On Green Box! -->
          <rect x="234" y="136" width="18" height="16" rx="2" fill="none" stroke="#22c55e" stroke-width="2.2"/>
          <circle cx="243" cy="144" r="2.5" fill="#22c55e"/>
          <text x="262" y="138" font-size="8.0" font-weight="900" fill="#4ade80">EYE LOCK (60Hz)</text>

          <!-- Phase Correlation Curve Mini-Inset (L vs R pupil shift Δx) -->
          <rect x="322" y="196" width="104" height="62" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
          <text x="374" y="208" text-anchor="middle" font-size="7.2" font-weight="800" fill="#7dd3fc">位相差相関 Δx</text>
          <path d="M 332 246 Q 354 214 374 246" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <path d="M 350 246 Q 372 214 392 246" fill="none" stroke="#f472b6" stroke-width="1.8"/>
          <line x1="354" y1="226" x2="372" y2="226" stroke="#fde047" stroke-width="1.6"/>
          <text x="374" y="255" text-anchor="middle" font-size="6.8" font-weight="800" fill="#fde047">デフォーカス量即算出</text>

          <!-- Right KPI Panel -->
          ${l(470,86,224,58,"像面位相差測距点","759点 (画面94%)","低輝度EV-4.0でも高速合焦","#0284c7")}
          ${l(470,154,224,58,"AF / AE 追従演算","最大 60回 / 秒","30fps連写中に倍速でピント補正","#059669")}
          ${l(470,222,224,58,"AI認識対象 (内蔵NPU)","人/動物/鳥/昆虫/車/飛行機","後ろ姿でも骨格姿勢から頭部予測","#7c3aed")}

          ${r(243,144,86,314,1,"骨格3D姿勢＋瞳認識 AF+","BIONZ XR2統合AI処理で従来機比+30%認識精度向上","#059669","start")}
          ${r(374,228,368,314,2,"759点 ハードウェア相関DSP","左右像ズレΔxを1パス演算しXDリニアモーターへ指令","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"759点像面位相差（画面94%）専用相関DSPとBIONZ XR2統合AI骨格推定核が直結",line2:"毎秒60回のAF/AE演算と3D姿勢推定により顔が見えない後ろ姿や鳥の瞳まで粘着追従"},{label:"撮影・画質への恩恵",line1:"秒間30コマの高速連写中も1コマ間に2回のピント再計算を行い歩留まりを劇的改善",line2:"AIユニットとISPのオンダイ統合により認識遅延を最小化し突発的な動きにも対応"},{label:"実機・2026学会諸元",line1:"Sony α7 V（BIONZ XR2）：759点像面位相差AF・最大60回/秒演算・認識精度+30%",line2:"Real-time Recognition AF+（人物骨格・瞳・動物・鳥・昆虫・車・列車・飛行機）"}]});case"xv2_16stop_dual_gain_hdr_fusion":return o({badge:"X2-81",zone:"isp_mem",nodeTag:"α7 V · 16-Stop HDR Fusion",title:"BIONZ XR2「16ストップ広DR デュアルゲイン合成 ＆ コンポジットRAWマルチフレームNR」",analogy:"暗部くっきり高ゲイン像と白飛び知らず低ゲイン像を16bit空間で継ぎ目なく融合し、さらに複数枚重ねでノイズを消去",metric:"16ストップ DR · 16-bit融合",scaleLabel:"HCG + LCG BLEND · 1/√N MFNR",accent:"#d97706",accentSoft:"#fffbeb",art:e=>`
          <!-- Left: HCG + LCG Dual-Gain 16-Stop Tone Curve Blending Diagram -->
          <rect x="68" y="84" width="386" height="196" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.35"/>
          <text x="261" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">16-bit リニア Dual-Gain（HCG / LCG）最適SNR合成パイプライン</text>

          <!-- Input Stream 1: HCG (Shadow Clear) -->
          <rect x="82" y="116" width="118" height="46" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="141" y="135" text-anchor="middle" font-size="8.2" font-weight="900" fill="#38bdf8">HCG 高ゲイン信号</text>
          <text x="141" y="150" text-anchor="middle" font-size="7.2" font-weight="700" fill="#cbd5e1">暗部ノイズ極小・黒潰れゼロ</text>

          <!-- Input Stream 2: LCG (Highlight Rich) -->
          <rect x="82" y="172" width="118" height="46" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
          <text x="141" y="191" text-anchor="middle" font-size="8.2" font-weight="900" fill="#c2410c">LCG 低ゲイン信号</text>
          <text x="141" y="206" text-anchor="middle" font-size="7.2" font-weight="700" fill="#9a3412">強烈な太陽光も白飛びゼロ</text>

          <!-- 16-bit Linear Optimal-SNR Blender Core -->
          <rect x="224" y="128" width="100" height="78" rx="8" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.4"/>
          <text x="274" y="154" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">16-bit リニア</text>
          <text x="274" y="169" text-anchor="middle" font-size="8.4" font-weight="900" fill="#0f172a">SNR重み融合</text>
          <text x="274" y="186" text-anchor="middle" font-size="7.2" font-weight="800" fill="#78350f">α·HCG + (1−α)·LCG</text>

          <line x1="200" y1="139" x2="222" y2="154" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
          <line x1="200" y1="195" x2="222" y2="180" stroke="#ea580c" stroke-width="2" marker-end="url(#${e}_arr_red)"/>

          <!-- Output: 16-Stop Smooth Gradient Strip -->
          <rect x="344" y="124" width="98" height="86" rx="7" fill="url(#${e}_si)" stroke="#059669" stroke-width="1.4"/>
          <rect x="352" y="134" width="82" height="24" rx="3" fill="url(#${e}_heat)"/>
          <text x="393" y="150" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">16 STOPS!</text>
          <text x="393" y="176" text-anchor="middle" font-size="7.6" font-weight="800" fill="#a7f3d0">階調段差ゼロ</text>
          <text x="393" y="191" text-anchor="middle" font-size="7.2" font-weight="700" fill="#e2e8f0">14bit/16bit RAW</text>
          <line x1="324" y1="167" x2="342" y2="167" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_green)"/>

          <!-- Bottom Bar: Sub-Pixel Motion-Compensated Composite RAW MFNR (4–32 frames) -->
          <rect x="82" y="228" width="360" height="40" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
          <text x="262" y="244" text-anchor="middle" font-size="8.2" font-weight="900" fill="#065f46">コンポジットRAW MFNR（4〜32枚サブピクセル動き補償合成）</text>
          <text x="262" y="259" text-anchor="middle" font-size="7.6" font-weight="800" fill="#047857">ランダムショット雑音を 1/√N に低減（16枚で −12 dB = ISO 4段分改善!）</text>

          <!-- Right KPI Panel -->
          ${l(470,86,224,58,"公称ダイナミックレンジ","最大 16 ストップ","α7 V × BIONZ XR2 驚異の階調","#d97706")}
          ${l(470,154,224,58,"デュアルゲイン融合","16-bit リニア演算","暗部〜ハイライト継ぎ目ゼロ","#0284c7")}
          ${l(470,222,224,58,"マルチフレームNR","4〜32枚 コンポジット","手持ち夜景でもISO100級クリア","#059669")}

          ${r(274,168,86,314,1,"最適SNR 16bit ブレンダー","HCG/LCGの切替境界をノイズ最小重みで滑らか合成","#d97706","start")}
          ${r(262,248,368,314,2,"サブピクセル動体補償 MFNR","手ブレや揺れを画素未満で位置合わせしゴーストなしNR","#059669","start")}
        `,cards:[{label:"構造・メカニズム",line1:"暗部用高ゲイン（HCG）と明部用低ゲイン（LCG）を16-bitリニア空間で最適SNR合成",line2:"さらにサブピクセル動き補償付きコンポジットRAW NRで最大32枚を重ねノイズ1/√N低減"},{label:"撮影・画質への恩恵",line1:"逆光ポートレートや明暗差の激しい建築・風景でも白飛び黒潰れのない16ストップ階調",line2:"暗所高感度撮影でもディテールを潰さず驚異的な低ノイズRAWファイルを生成"},{label:"実機・2026学会諸元",line1:"Sony α7 V 公式スペック：最大16ストップ・ダイナミックレンジ（メカ/デュアルゲイン）",line2:"16-bitリニアHDR融合パイプライン ＋ マルチフレームコンポジットRAW NR演算器"}]});case"xv2_xavc_hs_10bit_422_codec":return o({badge:"X2-82",zone:"isp_mem",nodeTag:"BIONZ XR2 · XAVC HS / AV1",title:"BIONZ XR2 映像圧縮核「4K 60p/120p 10bit 4:2:2 XAVC HS（HEVC / AV1）エンコーダ」",analogy:"毎秒ギガバイト級の生4K映像を、動き予測と周波数圧縮の専用工場ラインで低発熱・超高画質のままリアルタイム凝縮",metric:"7K→4K 60p / S35 4K 120p",scaleLabel:"10-BIT 4:2:2 · HEVC / S-I / AV1",accent:"#7c3aed",accentSoft:"#f5f3ff",art:e=>`
          <!-- Hardware Video Encoder Pipeline Diagram -->
          <rect x="68" y="84" width="626" height="196" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.35"/>
          <text x="381" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">ハードウェア動画圧縮パイプライン：7K超解像4K60p ／ 4K120p 10-bit 4:2:2 リアルタイム符号化</text>

          <!-- Stage 1: 7K -> 4K Oversampling / CTU Quadtree Split -->
          <g transform="translate(82, 116)">
            <rect x="0" y="0" width="116" height="96" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
            <text x="58" y="16" text-anchor="middle" font-size="8.0" font-weight="900" fill="#1e3a8a">① CTU 適応分割</text>
            <!-- Quadtree block split visual -->
            <rect x="22" y="24" width="72" height="52" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
            <line x1="58" y1="24" x2="58" y2="76" stroke="#2563eb" stroke-width="1"/>
            <line x1="22" y1="50" x2="94" y2="50" stroke="#2563eb" stroke-width="1"/>
            <line x1="76" y1="24" x2="76" y2="50" stroke="#0284c7" stroke-width="0.9"/>
            <line x1="58" y1="37" x2="94" y2="37" stroke="#0284c7" stroke-width="0.9"/>
            <text x="58" y="89" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0369a1">64×64→4×4 細分化</text>
          </g>

          <!-- Stage 2: Parallel Motion Estimation (ME/MC) -->
          <g transform="translate(212, 116)">
            <rect x="0" y="0" width="120" height="96" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
            <text x="60" y="16" text-anchor="middle" font-size="8.0" font-weight="900" fill="#5b21b6">② 並列動き推定</text>
            <rect x="16" y="28" width="38" height="36" rx="3" fill="#ddd6fe" stroke="#7c3aed"/>
            <rect x="64" y="34" width="38" height="36" rx="3" fill="#c4b5fd" stroke="#5b21b6"/>
            <line x1="36" y1="46" x2="80" y2="52" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>
            <text x="60" y="88" text-anchor="middle" font-size="7.2" font-weight="800" fill="#6d28d9">1/4画素ベクトル探索</text>
          </g>

          <!-- Stage 3: Systolic DCT/DST + Quantization + SAO -->
          <g transform="translate(346, 116)">
            <rect x="0" y="0" width="120" height="96" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.25"/>
            <text x="60" y="16" text-anchor="middle" font-size="8.0" font-weight="900" fill="#065f46">③ DCT変換＋量子化</text>
            <rect x="16" y="26" width="88" height="22" rx="4" fill="url(#${e}_emerald)"/>
            <text x="60" y="40" text-anchor="middle" font-size="7.6" font-weight="900" fill="#fff">シストリックDCT</text>
            <rect x="16" y="54" width="88" height="22" rx="4" fill="#d1fae5" stroke="#059669"/>
            <text x="60" y="68" text-anchor="middle" font-size="7.4" font-weight="800" fill="#065f46">デブロック＋SAO濾波</text>
            <text x="60" y="89" text-anchor="middle" font-size="7.2" font-weight="800" fill="#047857">10-bit 4:2:2 維持</text>
          </g>

          <!-- Stage 4: CABAC Entropy Coder -> Bitstream -->
          <g transform="translate(480, 116)">
            <rect x="0" y="0" width="198" height="96" rx="7" fill="#0f172a" stroke="#a855f7" stroke-width="1.4"/>
            <text x="99" y="17" text-anchor="middle" font-size="8.2" font-weight="900" fill="#e9d5ff">④ CABAC 算術エントロピー符号化</text>
            <rect x="14" y="26" width="170" height="22" rx="4" fill="#7c3aed"/>
            <text x="99" y="40" text-anchor="middle" font-size="7.8" font-weight="900" fill="#fff">XAVC HS (HEVC) / XAVC S-I</text>
            <rect x="14" y="54" width="170" height="20" rx="4" fill="#0284c7"/>
            <text x="99" y="67" text-anchor="middle" font-size="7.6" font-weight="900" fill="#fff">次世代 AV1 ハードウェア対応</text>
            <text x="99" y="88" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fde047">生データ比 1/20〜1/50 超高効率圧縮!</text>
          </g>

          <!-- Stage Connecting Arrows -->
          <line x1="198" y1="164" x2="210" y2="164" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>
          <line x1="332" y1="164" x2="344" y2="164" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>
          <line x1="466" y1="164" x2="478" y2="164" stroke="#334155" stroke-width="2" marker-end="url(#${e}_arr_dark)"/>

          <!-- Bottom Performance Metrics Strip -->
          <rect x="82" y="224" width="596" height="44" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="182" y="243" text-anchor="middle" font-size="8.4" font-weight="900" fill="#1e3a8a">FF 7K超解像 → 4K 60p</text>
          <text x="182" y="258" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">モアレ極小＆先鋭シネマ解像</text>
          <line x1="286" y1="230" x2="286" y2="262" stroke="#cbd5e1"/>
          <text x="386" y="243" text-anchor="middle" font-size="8.4" font-weight="900" fill="#7c3aed">S35 4K 120p 10-bit 4:2:2</text>
          <text x="386" y="258" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">5倍滑らかスローモーション収録</text>
          <line x1="486" y1="230" x2="486" y2="262" stroke="#cbd5e1"/>
          <text x="582" y="243" text-anchor="middle" font-size="8.4" font-weight="900" fill="#059669">専用ASIC 低消費電力</text>
          <text x="582" y="258" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">CPU比1/100電力で熱停止抑止</text>

          ${r(272,168,86,314,1,"並列CTU 動き推定エンジン","フレーム間差分を専用ハードで超高速探索しビットレート圧縮","#7c3aed","start")}
          ${r(579,174,368,314,2,"10-bit 4:2:2 XAVC HS / S-I / AV1","10億色グレーディング耐性と極小容量を両立する放送・映画規格","#0284c7","start")}
        `,cards:[{label:"構造・メカニズム",line1:"並列CTU動き推定・シストリックDCT/量子化・SAO・CABACを専用ハードウェア化",line2:"7Kオーバーサンプリング4K60pと4K120p 10bit 4:2:2を極低消費電力で実時間圧縮"},{label:"撮影・画質への恩恵",line1:"10bit（10億色）4:2:2色情報を残したまま高効率記録し、Logカラーグレーディングで破綻ゼロ",line2:"CPU処理より圧倒的に低発熱な専用ASIC符号化により長回し4K動画収録を支える"},{label:"実機・2026学会諸元",line1:"フルサイズ7K→4K 60p ／ Super 35 4K 120p（10-bit 4:2:2）リアルタイム対応",line2:"XAVC HS（HEVC/H.265）・XAVC S-I（All-Intra）・次世代AV1ハードウェアエンコーダ"}]});case"xv2_3d_lut_breathing_warp_isp":return o({badge:"X2-83",zone:"isp_mem",nodeTag:"BIONZ XR2 · 33³ LUT + Warp",title:"BIONZ XR2 光学・色彩核「33³四面体3D LUT ＆ 1パス収差・ブリージング補正ワープ回路」",analogy:"レンズの歪み・色ズレ・ピント呼吸をゴム地図のように1回で矯正し、直後に3万5千点の立体色キューブで映画色へ変換",metric:"33³ (35,937点) ＆ 1パス補正",scaleLabel:"TETRAHEDRAL 3D LUT · BICUBIC WARP",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
          <!-- Left: Single-Pass Bicubic Lens Distortion / LatCA / Breathing / Active-IS Geometry Warp -->
          <rect x="68" y="84" width="302" height="196" rx="10" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.35"/>
          <text x="219" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9d174d">① 1パス 2Dジオメトリワープ補正（歪曲/色収差/呼吸/手ブレ）</text>

          <!-- Distorted Barrel Grid (Before) -->
          <g transform="translate(84, 118)">
            <text x="48" y="10" text-anchor="middle" font-size="7.6" font-weight="800" fill="#b91c1c">歪曲＋呼吸＋揺れ</text>
            <path d="M 16 24 Q 48 16 80 24 Q 88 54 80 84 Q 48 92 16 84 Q 8 54 16 24 Z" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
            <path d="M 14 54 Q 48 50 82 54 M 48 20 Q 52 54 48 88" fill="none" stroke="#f87171" stroke-width="1"/>
            <!-- LatCA RGB fringe hint -->
            <path d="M 18 24 Q 48 17 78 24" fill="none" stroke="#2563eb" stroke-width="1.2" opacity="0.7"/>
          </g>

          <line x1="184" y1="172" x2="218" y2="172" stroke="#db2777" stroke-width="2.4" marker-end="url(#${e}_arr_pink)"/>
          <text x="201" y="164" text-anchor="middle" font-size="7.2" font-weight="900" fill="#9d174d">1パス</text>
          <text x="201" y="185" text-anchor="middle" font-size="7.2" font-weight="800" fill="#9d174d">Bicubic</text>

          <!-- Rectified Crisp Grid (After) -->
          <g transform="translate(226, 118)">
            <text x="64" y="10" text-anchor="middle" font-size="7.6" font-weight="800" fill="#065f46">完全直線・画角固定!</text>
            <rect x="20" y="22" width="88" height="66" rx="2" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
            <line x1="20" y1="55" x2="108" y2="55" stroke="#10b981" stroke-width="1"/>
            <line x1="64" y1="22" x2="64" y2="88" stroke="#10b981" stroke-width="1"/>
          </g>

          <rect x="84" y="224" width="270" height="44" rx="6" fill="#fdf2f8" stroke="#f472b6"/>
          <text x="219" y="241" text-anchor="middle" font-size="7.8" font-weight="900" fill="#9d174d">歪曲・R/G/B倍率色収差・ブリージング・Active IS統合</text>
          <text x="219" y="257" text-anchor="middle" font-size="7.4" font-weight="700" fill="#be185d">再サンプリング劣化を1回のみに抑え極上のシャープネス保持!</text>

          <!-- Right: 33x33x33 Tetrahedral 3D Color LUT Cube (35,937 Lattice Points) -->
          <rect x="382" y="84" width="312" height="196" rx="10" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.35"/>
          <text x="538" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#3730a3">② 33³（35,937点）四面体補間 3D Color LUT</text>

          <!-- Isometric 3D RGB Color Cube -->
          <g transform="translate(412, 114)">
            <!-- Cube Faces -->
            <polygon points="56,12 118,36 56,60 -6,36" fill="#fef08a" fill-opacity="0.7" stroke="#4f46e5" stroke-width="1.3"/>
            <polygon points="-6,36 56,60 56,124 -6,100" fill="#60a5fa" fill-opacity="0.65" stroke="#4f46e5" stroke-width="1.3"/>
            <polygon points="56,60 118,36 118,100 56,124" fill="#f472b6" fill-opacity="0.68" stroke="#4f46e5" stroke-width="1.3"/>
            <!-- Highlighted Tetrahedral Interpolation Sub-Simplex inside Cube -->
            <polygon points="56,60 88,48 76,88 34,82" fill="#ffffff" fill-opacity="0.65" stroke="#dc2626" stroke-width="1.8"/>
            <circle cx="64" cy="70" r="3.5" fill="#dc2626"/>
            <text x="56" y="140" text-anchor="middle" font-size="7.8" font-weight="900" fill="#3730a3">R × G × B 33³ 立体格子</text>
          </g>

          <!-- Cinema Looks & User LUT Stack -->
          ${l(548,114,134,48,"シネマ色彩再現","S-Cinetone","VENICE譲りの人肌表現","#db2777")}
          ${l(548,168,134,48,"広階調Log収録","S-Log3 / .cube","ユーザーLUT実時間焼込","#4f46e5")}
          ${l(548,222,134,48,"四面体補間精度","無彩色ズレ 0","三線形より色相再現が精密","#059669")}

          ${r(219,172,86,314,1,"1パス統合 光学メッシュワープ","複数補正を座標変換合成し解像感劣化なくブリージング除去","#db2777","start")}
          ${r(476,184,368,314,2,"33³ 四面体補間 3D LUT","立方体を6個の四面体へ分割し人肌や空のグラデを滑らか変換","#4f46e5","start")}
        `,cards:[{label:"構造・メカニズム",line1:"歪曲・倍率色収差・フォーカスブリージング・Active IS手ブレを1パスで統合座標ワープ",line2:"直後に33×33×33（35,937点）四面体補間3D LUTでS-Cinetoneやユーザー.cube LUTを適用"},{label:"撮影・画質への恩恵",line1:"動画のピント送り時に画角が変わる不自然さを自動除去しシネマレンズ級の品位を実現",line2:"編集なし撮って出しでも映画機VENICE譲りの美しい人肌と深みある発色をゼロ遅延再現"},{label:"実機・2026学会諸元",line1:"33³（35,937点）四面体補間ハードウェア3D LUT ＋ 1パスBicubicジオメトリワープ",line2:"S-Cinetone / S-Log3 / S-Gamut3.Cine / Creative Look / ユーザーLUT即時プレビュー＆記録"}]});case"xv2_precapture_ring_dma_cfe":return o({badge:"X2-84",zone:"isp_mem",nodeTag:"α7 V · Pre-Capture DMA",title:"BIONZ XR2 高速記録核「30fps 1秒遡りプリ撮影リングDMA ＆ CFexpress / デュアルUSB-C」",analogy:"シャッター半押し中ずっと30fps RAWを回転メリーゴーランドに蓄え、全押し瞬間に1秒過去まで遡って超高速書出し",metric:"30fps · 最大1.0秒遡り記録",scaleLabel:"ZERO-COPY RING DMA · PCIe / USB-C×2",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- Left: Circular 1.0s Pre-Capture Zero-Copy Ring Buffer (30 RAW Slots) -->
          <rect x="68" y="84" width="286" height="196" rx="10" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.35"/>
          <text x="211" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#065f46">1.0秒遡り プリ撮影（Pre-Capture）円環リングバッファ</text>

          <!-- Circular Ring Slots (representing 30fps x 1.0s = 30 14-bit RAW frames) -->
          <circle cx="192" cy="184" r="64" fill="none" stroke="#e2e8f0" stroke-width="16"/>
          <path d="M 192 120 A 64 64 0 1 1 130 202" fill="none" stroke="#10b981" stroke-width="16" stroke-dasharray="9 3"/>
          <path d="M 130 202 A 64 64 0 0 1 192 120" fill="none" stroke="#f59e0b" stroke-width="16" stroke-dasharray="9 3"/>
          <!-- Center Shutter Trigger Indicator -->
          <circle cx="192" cy="184" r="42" fill="#0f172a" stroke="#059669" stroke-width="2"/>
          <text x="192" y="176" text-anchor="middle" font-size="9.0" font-weight="900" fill="#34d399">30 fps RAW</text>
          <text x="192" y="191" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fde047">最大 −1.0秒</text>
          <text x="192" y="204" text-anchor="middle" font-size="7.2" font-weight="700" fill="#cbd5e1">循環上書き保持</text>

          <!-- Trigger Callout -->
          <rect x="266" y="122" width="78" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
          <text x="305" y="140" text-anchor="middle" font-size="7.8" font-weight="900" fill="#92400e">全押し瞬間!</text>
          <text x="305" y="155" text-anchor="middle" font-size="7.2" font-weight="800" fill="#b45309">過去30枚即凍結</text>
          <line x1="266" y1="144" x2="246" y2="152" stroke="#d97706" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>

          <text x="211" y="268" text-anchor="middle" font-size="7.8" font-weight="800" fill="#047857">CPUコピー無しのゼロコピーDMAポインタ切替!</text>

          <!-- Right: Multi-Lane High-Speed Storage & External I/O DMA Hub -->
          <rect x="366" y="84" width="328" height="196" rx="10" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.35"/>
          <text x="530" y="102" text-anchor="middle" font-size="9.0" font-weight="800" fill="#1e3a8a">超高速 並列ゼロコピー DMA コントローラ群</text>

          <!-- Central DMA Switch -->
          <rect x="380" y="138" width="76" height="92" rx="7" fill="url(#${e}_blue)" stroke="#1e3a8a"/>
          <text x="418" y="176" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">Ring</text>
          <text x="418" y="191" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">DMA</text>
          <text x="418" y="206" text-anchor="middle" font-size="7.2" font-weight="700" fill="#dbeafe">司令塔</text>

          <!-- Output Targets -->
          ${[{y:116,title:"CFexpress Type A (NVMe)",sub:"PCIe Gen4/5 超高速連続書込",col:"#0284c7"},{y:164,title:"デュアル UHS-II SD 同時記録",sub:"プロ現場向けリアルタイム冗長",col:"#059669"},{y:212,title:"デュアル USB-C (10Gbps+PD) / Wi-Fi 6E",sub:"α7 V新搭載・給電しながら高速テザー",col:"#7c3aed"}].map(t=>`
            <line x1="456" y1="184" x2="484" y2="${t.y+19}" stroke="${t.col}" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
            <rect x="488" y="${t.y}" width="194" height="38" rx="6" fill="#ffffff" stroke="${t.col}" stroke-width="1.3"/>
            <text x="498" y="${t.y+15}" font-size="8.0" font-weight="900" fill="${t.col}">${t.title}</text>
            <text x="498" y="${t.y+29}" font-size="7.2" font-weight="700" fill="#475569">${t.sub}</text>
          `).join("")}

          <line x1="354" y1="184" x2="378" y2="184" stroke="#059669" stroke-width="2.4" marker-end="url(#${e}_arr_green)"/>

          ${r(192,120,86,314,1,"円環ゼロコピー・リングバッファ","半押し中14bit RAWを30fps循環記憶し決定的瞬間を遡り捕獲","#059669","start")}
          ${r(585,231,368,314,2,"α7 V デュアルUSB-C ＆ Wi-Fi 6E","PD給電と10Gbps高速データ転送・6GHz無線送信を同時捌き","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"シャッター半押し中に30fps 14-bit RAWを最大1.0秒分循環保持する円環リングDMA",line2:"全押しと同時にポインタを凍結しCFexpress Type A / SD / デュアルUSB-Cへゼロコピー転送"},{label:"撮影・画質への恩恵",line1:"野鳥の飛び立ちやスポーツの決定的瞬間を人間の反射神経の遅れを帳消しにして確実に捕獲",line2:"α7 V新搭載のデュアルUSB-CによりPD給電しながらの高速スタジオテザーやSSD収録に対応"},{label:"実機・2026学会諸元",line1:"Sony α7 V プリ撮影（最大1.0秒・30fps RAW）＋ CFexpress Type A（NVMe PCIe）",line2:"デュアルUSB-C（10Gbpsデータ＋USB-PD独立制御）＆ Wi-Fi 6E（6GHz帯）DMA統合"}]});case"xv2_blackoutfree_evf_hdmi_disp":return o({badge:"X2-85",zone:"isp_mem",nodeTag:"BIONZ XR2 · EVF + HDMI 2.1",title:"BIONZ XR2 映像出力核「ブラックアウトフリー240Hz EVF合成器 ＆ 48Gbps HDMI 2.1 16bit RAW」",analogy:"フレーム丸ごと待たず「数ライン単位」で即座にEVFへ流し込み、30fps連写中も暗転ゼロでプロ用外部録画も同時出力",metric:"遅延 < 5ms · HDMI 48 Gbps",scaleLabel:"LINE-SLICED 240Hz · 4-LANE FRL",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- Top Branch: Line-Sliced Ultra-Low-Latency Blackout-Free EVF Compositor (<5ms) -->
          <rect x="68" y="84" width="440" height="106" rx="10" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.35"/>
          <text x="288" y="101" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">① ラインスライス超低遅延 ブラックアウトフリー EVFコンポジタ（&lt; 5 ms）</text>

          <!-- Line-Sliced Streaming Illustration -->
          <rect x="82" y="110" width="96" height="68" rx="6" fill="#0f172a" stroke="#38bdf8"/>
          <text x="130" y="124" text-anchor="middle" font-size="7.4" font-weight="800" fill="#bae6fd">数ライン即転送</text>
          ${[132,143,154,165].map((t,i)=>`
            <rect x="92" y="${t}" width="76" height="7" rx="1.5" fill="${i<3?"#38bdf8":"#facc15"}"/>
          `).join("")}

          <line x1="178" y1="144" x2="204" y2="144" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>

          <!-- Multi-Layer OSD Hardware Blender -->
          <rect x="208" y="110" width="128" height="68" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
          <text x="272" y="125" text-anchor="middle" font-size="7.8" font-weight="900" fill="#1e3a8a">多層OSDリアルタイム合成</text>
          <rect x="218" y="132" width="108" height="11" rx="2" fill="#dcfce7"/><text x="272" y="140.5" text-anchor="middle" font-size="6.8" font-weight="800" fill="#166534">AI瞳AF枠 ＋ 電子水準器</text>
          <rect x="218" y="146" width="108" height="11" rx="2" fill="#fef3c7"/><text x="272" y="154.5" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">ピーキング ＋ ゼブラ</text>
          <rect x="218" y="160" width="108" height="11" rx="2" fill="#e0f2fe"/><text x="272" y="168.5" text-anchor="middle" font-size="6.8" font-weight="800" fill="#0369a1">波形モニタ / LUTプレビュー</text>

          <line x1="336" y1="144" x2="362" y2="144" stroke="#059669" stroke-width="2.2" marker-end="url(#${e}_arr_green)"/>

          <!-- 120/240Hz OLED EVF -->
          <rect x="366" y="110" width="128" height="68" rx="7" fill="url(#${e}_emerald)" stroke="#065f46" stroke-width="1.3"/>
          <text x="430" y="133" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">120 / 240Hz</text>
          <text x="430" y="148" text-anchor="middle" font-size="8.2" font-weight="900" fill="#d1fae5">OLED EVF</text>
          <text x="430" y="165" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fef08a">30fps連写中も暗転ゼロ!</text>

          <!-- Bottom Branch: 4-Lane 48Gbps HDMI 2.1 FRL 16-bit RAW External Output -->
          <rect x="68" y="198" width="440" height="82" rx="10" fill="#f8fafc" stroke="#c4b5fd" stroke-width="1.35"/>
          <text x="288" y="215" text-anchor="middle" font-size="9.0" font-weight="800" fill="#5b21b6">② 4レーン 48Gbps HDMI 2.1（FRL）非圧縮 16-bit RAW 出力エンジン</text>
          <rect x="82" y="224" width="128" height="44" rx="6" fill="url(#${e}_hfo2)"/>
          <text x="146" y="242" text-anchor="middle" font-size="8.0" font-weight="900" fill="#ffffff">16-bit Linear RAW</text>
          <text x="146" y="256" text-anchor="middle" font-size="7.2" font-weight="700" fill="#ede9fe">or 4K60 10-bit 4:2:2</text>

          <!-- 4 FRL High-Speed Differential Lanes -->
          ${[230,240,250,260].map((t,i)=>`
            <line x1="212" y1="${t}" x2="344" y2="${t}" stroke="#7c3aed" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
            ${i===0?'<text x="278" y="227" text-anchor="middle" font-size="7.2" font-weight="900" fill="#5b21b6">4×12Gbps FRL (48Gbps)</text>':""}
          `).join("")}

          <rect x="348" y="224" width="146" height="44" rx="6" fill="#0f172a" stroke="#a855f7" stroke-width="1.2"/>
          <text x="421" y="242" text-anchor="middle" font-size="8.0" font-weight="900" fill="#e9d5ff">外部シネマレコーダ</text>
          <text x="421" y="256" text-anchor="middle" font-size="7.2" font-weight="700" fill="#94a3b8">フルサイズType-A HDMI</text>

          <!-- Right KPI Panel -->
          ${l(522,86,172,58,"EVF 表示遅延","< 5 ms (ライン分割)","光学ファインダー並の追従感","#059669")}
          ${l(522,154,172,58,"連写ブラックアウト","完全ゼロ (30fps)","動体を一瞬も見失わない","#0284c7")}
          ${l(522,222,172,58,"HDMI 2.1 FRL 帯域","最大 48 Gbps","16-bit RAW / 4K60p同時出力","#7c3aed")}

          ${r(130,148,86,314,1,"ラインスライス直結駆動","1フレーム蓄積を待たず走査線単位でMIPI-DSIへ即時送出","#0284c7","start")}
          ${r(278,246,368,314,2,"4レーン HDMI 2.1 FRL PHY","71.5fs ADPLLクロック同期で非圧縮16bit RAWを外部出力","#7c3aed","start")}
        `,cards:[{label:"構造・メカニズム",line1:"フレーム蓄積を待たず数ライン単位で流すラインスライスEVFコンポジタ＋多層OSD重畳",line2:"並行して4レーン最大48GbpsのHDMI 2.1（FRL）が非圧縮16-bit RAWを外部レコーダーへ出力"},{label:"撮影・画質への恩恵",line1:"30fps連写中でもEVFが1ミリ秒も暗転（ブラックアウト）せず高速スポーツ・野鳥を追従可能",line2:"ピーキング・ゼブラ・LUT適用済み映像をEVFで見ながら外部レコーダーへ生16bit RAW記録"},{label:"実機・2026学会諸元",line1:"120Hz/240Hz ブラックアウトフリーEVF（表示遅延<5ms・MIPI-DSI直結）",line2:"フルサイズHDMI Type-A：HDMI 2.1 FRL（48Gbps・16-bit RAW / 4K60 10-bit 4:2:2出力）"}]});default:return null}}function m(n,e,t,i,f,a,x,d,s,y){const c=f-11,$=f+2,w=301,b=a-9;return`
    <g>
      <polyline points="${n},${e} ${n},${w} ${c},${w} ${c},${b}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="${n},${e} ${n},${w} ${c},${w} ${c},${b}" fill="none" stroke="${y}" stroke-width="1.35" stroke-dasharray="3 2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${n}" cy="${e}" r="3.0" fill="${y}" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="${c}" cy="${a}" r="8.4" fill="${y}" stroke="#ffffff" stroke-width="1.4"/>
      <text x="${c}" y="${a+3.2}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">${x}</text>
      <text x="${$}" y="${a-1.2}" font-size="9.0" font-weight="800" fill="#0f172a">${g(d)}</text>
      <text x="${$}" y="${a+10.6}" font-size="7.5" font-weight="600" fill="#475569">${g(s)}</text>
    </g>`}function j(n){switch(n){case"xv2_2d_tmd_sb_bi_vdw_contact":return o({badge:"X2-86",zone:"feol",nodeTag:"NSR 2026 · TSMC / IEDM",title:"2D半導体 vdW半金属コンタクト「Sb(01-12) 0.285nm極近接 ＆ Sb-Pt MIGS消去接合」",analogy:"原子1層の極薄シートを傷つけず0.285nmの量子距離で重ね、電気の関所(MIGS)をゼロにするオーミック橋",metric:"Rc 42 Ω·μm · 1.23 mA/μm",scaleLabel:"vdW GAP 0.285nm · EOT 0.67nm",accent:"#0891b2",accentSoft:"#ecfeff",defsExtra:e=>`
          <radialGradient id="${e}_sb_atom" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/>
          </radialGradient>
          <radialGradient id="${e}_mo_atom" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#67e8f9"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/>
          </radialGradient>
          <radialGradient id="${e}_s_atom" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/>
          </radialGradient>
        `,art:e=>`
          <!-- LEFT PANEL: Authentic HAADF-STEM Atomic Ball-and-Stick Lattice Cross-Section -->
          <rect x="64" y="78" width="322" height="214" rx="9" fill="#0f172a" stroke="#0891b2" stroke-width="1.35"/>
          <rect x="64" y="78" width="322" height="22" rx="9" fill="#164e63"/>
          <rect x="64" y="90" width="322" height="10" fill="#164e63"/>
          <text x="225" y="93" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ecfeff">HAADF-STEM 原子分解能断面：Sb(01-12) / 1L MoS₂ 圧縮vdW界面</text>

          <!-- Top 4-layer Rhombohedral Sb(01-12) Semimetal Crystal Bilayers -->
          ${[0,1,2].map(t=>Array.from({length:10},(i,f)=>{const a=84+f*24+t%2*11,x=114+t*17;return`
                ${f<9?`<line x1="${a}" y1="${x}" x2="${a+24}" y2="${x}" stroke="#f59e0b" stroke-width="1.1" opacity="0.55"/>`:""}
                ${t<2?`<line x1="${a}" y1="${x}" x2="${a+(t%2===0?11:-11)}" y2="${x+17}" stroke="#fbbf24" stroke-width="1.2" opacity="0.65"/>`:""}
                <circle cx="${a}" cy="${x}" r="5.4" fill="url(#${e}_sb_atom)" stroke="#fef3c7" stroke-width="0.6"/>
              `}).join("")).join("")}
          <text x="348" y="124" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fde68a">Sb(01-12)</text>
          <text x="348" y="136" text-anchor="middle" font-size="6.4" font-weight="700" fill="#cbd5e1">融点 &gt;600°C</text>
          <text x="348" y="147" text-anchor="middle" font-size="6.4" font-weight="700" fill="#94a3b8">d=0.315nm</text>

          <!-- Compressed 0.285 nm (2.85 Å) van der Waals Tunneling Plane (Zero Covalent Damage!) -->
          <rect x="74" y="158" width="242" height="19" rx="3" fill="#0891b2" fill-opacity="0.22" stroke="#22d3ee" stroke-width="1" stroke-dasharray="4 2"/>
          ${Array.from({length:8},(t,i)=>`<line x1="${92+i*28}" y1="159" x2="${92+i*28}" y2="176" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="2 2"/>`).join("")}
          <rect x="319" y="159" width="60" height="17" rx="4" fill="#06b6d4"/>
          <text x="349" y="170.5" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a">0.285 nm!</text>

          <!-- Trigonal-Prismatic 1L MoS2 (S - Mo - S atomic sandwich) -->
          ${Array.from({length:10},(t,i)=>{const f=86+i*23,a=f+11.5;return`
              <line x1="${f}" y1="196" x2="${a}" y2="183" stroke="#38bdf8" stroke-width="1.35"/>
              <line x1="${f}" y1="196" x2="${a}" y2="209" stroke="#38bdf8" stroke-width="1.35"/>
              ${i>0?`<line x1="${f}" y1="196" x2="${f-11.5}" y2="183" stroke="#38bdf8" stroke-width="1.35"/><line x1="${f}" y1="196" x2="${f-11.5}" y2="209" stroke="#38bdf8" stroke-width="1.35"/>`:""}
              <circle cx="${a}" cy="183" r="4.0" fill="url(#${e}_s_atom)"/>
              <circle cx="${a}" cy="209" r="4.0" fill="url(#${e}_s_atom)"/>
              <circle cx="${f}" cy="196" r="5.2" fill="url(#${e}_mo_atom)" stroke="#e0f2fe" stroke-width="0.6"/>
            `}).join("")}
          <text x="350" y="194" text-anchor="middle" font-size="7.4" font-weight="900" fill="#38bdf8">1L MoS₂</text>
          <text x="350" y="206" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fde047">S-Mo-S 無損傷</text>

          <!-- Hybrid Gate Dielectric Stack: 1nm Sb2O3 Seed + 2nm HfO2 (EOT = 0.67 nm, SS = 62.8 mV/dec) -->
          <rect x="74" y="220" width="302" height="14" rx="2" fill="#7c3aed" fill-opacity="0.75" stroke="#c4b5fd" stroke-width="0.8"/>
          <text x="225" y="230" text-anchor="middle" font-size="7.0" font-weight="800" fill="#f5f3ff">1 nm vdW Sb₂O₃ 緩衝層 ＋ 2 nm HfO₂ ゲート絶縁膜（EOT = 0.67 nm）</text>
          <rect x="74" y="237" width="302" height="16" rx="2" fill="url(#${e}_ru)"/>
          <text x="225" y="248" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0f172a">バックゲート電極（SS = 62.8 mV/dec @ V_DD = 0.4 V）</text>

          <!-- Bottom pFET Complement Strip inside Left Panel -->
          <rect x="74" y="258" width="302" height="26" rx="5" fill="#064e3b" stroke="#34d399" stroke-width="1"/>
          <text x="225" y="269" text-anchor="middle" font-size="7.4" font-weight="900" fill="#6ee7b7">相補 pFET (1L WSe₂): SnS₂/WSe₂ vdW電荷移動 ＆ Sb-Pt合金コンタクト</text>
          <text x="225" y="280.5" text-anchor="middle" font-size="6.9" font-weight="700" fill="#d1fae5">Rc = 41 Ω·μm · I_on = 2.30 mA/μm (20nm長) · 正孔密度 p_2D = 1.49×10¹⁴ cm⁻²</text>

          <!-- RIGHT TOP PANEL: Authentic Quantum Energy-Band & DOS(E) Comparison (MIGS Pinning vs Semimetal) -->
          <rect x="394" y="78" width="304" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="546" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">金属−2D界面 エネルギーバンド図 ＆ 状態密度 DOS(E)</text>

          <!-- Sub-box A: Conventional 3D Metal (Huge DOS -> MIGS Pinning -> High Φ_SB) -->
          ${h(402,99,138,"従来金属: MIGSピニング",!1)}
          <rect x="404" y="124" width="48" height="76" fill="#e2e8f0" stroke="#64748b" stroke-width="0.9"/>
          <!-- Filled metal DOS -->
          <path d="M 404 156 L 444 156 L 444 200 L 404 200 Z" fill="#94a3b8" opacity="0.6"/>
          <line x1="404" y1="156" x2="538" y2="156" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 2"/>
          <text x="428" y="152" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0f172a">E_F (高DOS)</text>
          <!-- MIGS gap states leaking into MoS2 -->
          <path d="M 452 140 Q 472 158 452 178" fill="#ef4444" fill-opacity="0.45" stroke="#dc2626" stroke-width="1"/>
          <text x="478" y="164" font-size="6.4" font-weight="900" fill="#b91c1c">MIGS</text>
          <!-- Bent conduction & valence bands showing large Schottky barrier Φ_SB -->
          <path d="M 452 130 Q 486 138 536 144" fill="none" stroke="#0284c7" stroke-width="2"/>
          <path d="M 452 178 Q 486 186 536 192" fill="none" stroke="#0284c7" stroke-width="2"/>
          <text x="526" y="138" text-anchor="end" font-size="6.8" font-weight="800" fill="#0369a1">E_c</text>
          <text x="526" y="197" text-anchor="end" font-size="6.8" font-weight="800" fill="#0369a1">E_v</text>
          <line x1="459" y1="132" x2="459" y2="156" stroke="#dc2626" stroke-width="1.5"/>
          <text x="498" y="149" text-anchor="middle" font-size="6.8" font-weight="900" fill="#dc2626">Φ_SB 大 (高Rc)</text>

          <!-- Sub-box B: Semimetal Sb(01-12) (Dirac pinch DOS≈0 -> MIGS vanishes -> Ohmic!) -->
          ${h(550,99,140,"Sb半金属: Φ_SB≈0 導通!",!0)}
          <rect x="552" y="124" width="46" height="76" fill="#fefce8" stroke="#d97706" stroke-width="0.9"/>
          <!-- Dirac-cone semimetal DOS pinch right at E_F! -->
          <polygon points="552,124 584,124 596,154 552,154" fill="#fde047" opacity="0.55"/>
          <polygon points="552,154 596,154 584,200 552,200" fill="#f59e0b" opacity="0.65"/>
          <path d="M 584 124 L 596 154 L 584 200" fill="none" stroke="#b45309" stroke-width="1.3"/>
          <text x="574" y="148" text-anchor="middle" font-size="6.4" font-weight="900" fill="#78350f">DOS→0</text>
          <!-- Clean vdW gap & flat E_c aligned to E_F (Ohmic electron injection!) -->
          <rect x="598" y="124" width="8" height="76" fill="#e0f2fe" stroke="#06b6d4" stroke-dasharray="2 1" stroke-width="0.8"/>
          <line x1="552" y1="154" x2="688" y2="154" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
          <path d="M 606 152 L 688 152" fill="none" stroke="#059669" stroke-width="2.2"/>
          <path d="M 606 192 L 688 192" fill="none" stroke="#059669" stroke-width="2"/>
          <line x1="590" y1="146" x2="660" y2="146" stroke="#0284c7" stroke-width="1.8" marker-end="url(#${e}_arr_blue)"/>
          <text x="648" y="141" text-anchor="middle" font-size="6.8" font-weight="900" fill="#047857">e⁻ 無障壁注入!</text>
          <text x="684" y="164" text-anchor="end" font-size="6.8" font-weight="800" fill="#065f46">E_c≈E_F</text>
          <text x="648" y="182" text-anchor="middle" font-size="6.6" font-weight="800" fill="#0369a1">n_2D=3×10¹³cm⁻²</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(394,219,148,73,"世界最小級 接触抵抗 Rc","42 / 41 Ω·μm","n-MoS₂ / p-WSe₂ 量子限界肉薄","#0891b2")}
          ${l(550,219,148,73,"駆動電流 I_on & 耐熱","1.23–2.3 mA/μm","Sb融点 >600°C (BEOL互換)","#059669")}

          <!-- CLEAN UNOBSTRUCTED BOTTOM PINS (ZERO LINE CROSSINGS OVER TEXT!) -->
          ${m(154,290,154,300,82,319,1,"0.285 nm 超近接ファンデルワールス界面","MoS₂層間(0.615nm)より短く、共有結合損傷ゼロで波動関数が直接重畳","#0891b2")}
          ${m(472,292,472,300,380,319,2,"n/p相補 2D-CFET ＋ 極薄EOT 0.67nm","Sb(01-12)とSnS₂/Sb-Ptで両極オーミック化、A5以降ポストSi CMOSへ","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"フェルミ面の状態密度が極小の半金属Sb(01-12)を1L MoS₂上へ0.285nm間隔で非破壊接合",line2:"金属誘起ギャップ準位(MIGS)を根本消滅させ、ショットキー障壁Φ_SB≈0のオーミック注入を実現"},{label:"撮影・画質への恩恵",line1:"A5〜A2世代2D-CFETの寄生抵抗を42Ω·μmへ極小化し1.23–2.30mA/μmの高駆動電流を解放",line2:"EOT 0.67nm(SS 62.8mV/dec)の0.4V超低電圧動作で8K動画やAI推論の電力を劇的削減"},{label:"実機・2025/26学会諸元",line1:"National Science Review 2026年3月 / TSMC IEDM実証（vdW距離 0.285nm・Rc 42/41 Ω·μm）",line2:"n_2D = 3×10¹³ / p_2D = 1.49×10¹⁴ cm⁻²・1nm Sb₂O₃+2nm HfO₂・Sb高融点 >600°C"}]});case"xv2_mwald_hfalo_gate_dielectric":return o({badge:"X2-87",zone:"feol",nodeTag:"AVS / IEDM 2025 · MW-ALD",title:"2.45 GHz マイクロ波支援ALD「完全無粒界アモルファス高誘電合金 Hf₀.₄₄Al₀.₅₆O 絶縁膜」",analogy:"マイクロ波プラズマで原子膜の隙間を締め上げ、結晶のひび割れリークを完全に塞ぐ8 MV/cm耐圧バリア",metric:"8 MV/cm · 10 nA/cm²",scaleLabel:"κ +68% vs Al₂O₃ · 2.45 GHz ECR",accent:"#7c3aed",accentSoft:"#f5f3ff",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="334" cy="193" r="41"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: High-Aspect Trench TEM Cutaway (Crystalline HfO2 Leakage vs MW-ALD Amorphous HfAlO) -->
          <rect x="64" y="78" width="328" height="214" rx="9" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.3"/>
          <rect x="64" y="78" width="328" height="21" rx="9" fill="#f5f3ff"/>
          <rect x="64" y="89" width="328" height="10" fill="#f5f3ff"/>
          <text x="228" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#5b21b6">高温アニール後 TEM構造比較：多結晶HfO₂粒界リーク vs MW-ALD Hf₀.₄₄Al₀.₅₆O</text>

          <!-- Left Trench: Crystallized HfO2 with grain boundaries & V_O percolation leakage -->
          ${h(74,104,118,"純HfO₂: 結晶粒界リーク",!1)}
          <rect x="76" y="130" width="114" height="14" fill="url(#${e}_ru)"/>
          <text x="133" y="140" text-anchor="middle" font-size="6.6" font-weight="900" fill="#0f172a">TiN 上部ゲート電極</text>
          <!-- Polygonal crystalline grains -->
          <rect x="76" y="144" width="114" height="72" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
          <polygon points="76,144 114,144 106,182 76,176" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="0.8"/>
          <polygon points="114,144 156,144 162,188 106,182" fill="#c4b5fd" stroke="#8b5cf6" stroke-width="0.8"/>
          <polygon points="156,144 190,144 190,180 162,188" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="0.8"/>
          <polygon points="76,176 106,182 118,216 76,216" fill="#c4b5fd" stroke="#8b5cf6" stroke-width="0.8"/>
          <polygon points="106,182 162,188 152,216 118,216" fill="#ede9fe" stroke="#8b5cf6" stroke-width="0.8"/>
          <!-- Red V_O grain-boundary hopping leakage arrows -->
          <polyline points="114,144 106,182 118,216" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_red)"/>
          <polyline points="156,144 162,188 152,216" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#${e}_arr_red)"/>
          ${[[111,158],[108,178],[113,198],[159,166],[158,196]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="2.6" fill="#fef08a" stroke="#dc2626" stroke-width="1"/>`).join("")}
          <rect x="76" y="216" width="114" height="14" fill="url(#${e}_si)"/>
          <text x="133" y="226" text-anchor="middle" font-size="6.6" font-weight="800" fill="#e2e8f0">Siチャネル / 下部電極</text>
          <text x="133" y="244" text-anchor="middle" font-size="6.9" font-weight="900" fill="#b91c1c">酸素欠損 V_O 沿いTAT漏れ</text>
          <text x="133" y="255" text-anchor="middle" font-size="6.6" font-weight="700" fill="#7f1d1d">450°Cで多結晶化→早期破壊</text>

          <!-- Center Trench: 2.45GHz MW-ALD Conformal Super-Cycle Amorphous Hf0.44Al0.56O -->
          ${h(200,104,182,"MW-ALD Hf₀.₄₄Al₀.₅₆O: 完全無粒界!",!0)}
          <!-- 2.45 GHz ECR Microwave Plasma Shower -->
          <path d="M 206 130 Q 214 124 222 130 T 238 130 T 254 130 T 270 130" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="238" y="139" text-anchor="middle" font-size="6.4" font-weight="900" fill="#b45309">2.45GHz O₂*ラジカル</text>
          <!-- Smooth Conformal 5-Layer Super-Cycle Trench Cutaway -->
          <rect x="202" y="144" width="76" height="72" rx="3" fill="url(#${e}_hfo2)"/>
          ${[156,168,180,192,204].map(t=>`<line x1="204" y1="${t}" x2="276" y2="${t}" stroke="#ede9fe" stroke-width="0.9" stroke-dasharray="4 2" opacity="0.65"/>`).join("")}
          <text x="240" y="176" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">Hf₀.₄₄Al₀.₅₆O</text>
          <text x="240" y="189" text-anchor="middle" font-size="6.3" font-weight="700" fill="#fde047">アモルファス緻密</text>
          <text x="240" y="201" text-anchor="middle" font-size="6.3" font-weight="700" fill="#e0f2fe">粒界 0 · V_O消去</text>
          <rect x="202" y="216" width="76" height="14" fill="url(#${e}_si)"/>

          <!-- Circular TEM Magnified Loupe Inset: Amorphous Hf-O-Al Random Tetrahedral Network -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="334" cy="193" r="41" fill="#1e1b4b"/>
            ${[[316,177,333,186],[333,186,352,175],[333,186,329,206],[329,206,351,211],[316,177,309,198],[309,198,329,206],[352,175,359,197],[359,197,351,211]].map(([t,i,f,a])=>`<line x1="${t}" y1="${i}" x2="${f}" y2="${a}" stroke="#a78bfa" stroke-width="1.3"/>`).join("")}
            ${[[316,177,"#7c3aed","Hf"],[352,175,"#7c3aed","Hf"],[329,206,"#7c3aed","Hf"],[333,186,"#06b6d4","Al"],[309,198,"#06b6d4","Al"],[359,197,"#06b6d4","Al"],[351,211,"#ef4444","O"]].map(([t,i,f,a])=>`
              <circle cx="${t}" cy="${i}" r="5.6" fill="${f}" stroke="#ffffff" stroke-width="0.9"/>
              <text x="${t}" y="${i+2.1}" text-anchor="middle" font-size="5.3" font-weight="900" fill="#ffffff">${a}</text>
            `).join("")}
            <text x="334" y="226" text-anchor="middle" font-size="5.8" font-weight="800" fill="#fde047">無秩序網目(無結晶)</text>
          </g>
          ${p(334,193,41,"アモルファス原子網","#7c3aed")}

          <!-- Bottom Super-Cycle Timing Waveform Bar inside Left Panel -->
          <rect x="74" y="264" width="308" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="80" y="278" font-size="6.6" font-weight="900" fill="#4c1d95">ALD周期:</text>
          <path d="M 122 281 L 128 281 L 128 269 L 152 269 L 152 281 L 166 281 L 166 269 L 194 269 L 194 281 L 208 281 L 208 269 L 234 269 L 234 281 L 248 281 L 248 269 L 278 269 L 278 281 L 372 281" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="140" y="278" text-anchor="middle" font-size="6.0" font-weight="900" fill="#5b21b6">Hf</text>
          <text x="180" y="278" text-anchor="middle" font-size="6.0" font-weight="900" fill="#d97706">MW O₂*</text>
          <text x="221" y="278" text-anchor="middle" font-size="6.0" font-weight="900" fill="#0284c7">Al</text>
          <text x="263" y="278" text-anchor="middle" font-size="6.0" font-weight="900" fill="#d97706">MW O₂*</text>
          <text x="328" y="278" text-anchor="middle" font-size="6.2" font-weight="800" fill="#059669">C/V_O極限除去</text>

          <!-- RIGHT TOP PANEL: Authentic Log-Scale J-E Leakage & Dielectric Breakdown Plot -->
          <rect x="400" y="78" width="298" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="549" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">電界強度 E vs リーク電流密度 J（実測対数プロット）</text>
          <!-- Plot axes & gridlines -->
          <line x1="436" y1="104" x2="436" y2="192" stroke="#475569" stroke-width="1.1"/>
          <line x1="436" y1="192" x2="684" y2="192" stroke="#475569" stroke-width="1.1"/>
          ${[118,142,166,190].map((t,i)=>`
            <line x1="436" y1="${t}" x2="684" y2="${t}" stroke="#e2e8f0" stroke-width="0.8"/>
            <text x="432" y="${t+2.5}" text-anchor="end" font-size="6.3" font-weight="700" fill="#64748b">${["10⁻²","10⁻⁴","10⁻⁶","10⁻⁸"][i]}</text>
          `).join("")}
          ${[0,2,4,6,8,10].map((t,i)=>`
            <line x1="${436+i*48}" y1="104" x2="${436+i*48}" y2="192" stroke="#f1f5f9" stroke-width="0.8"/>
            <text x="${436+i*48}" y="203" text-anchor="middle" font-size="6.5" font-weight="700" fill="#475569">${t}</text>
          `).join("")}
          <text x="560" y="210.5" text-anchor="middle" font-size="6.6" font-weight="800" fill="#334155">印加電界 E (MV/cm)</text>

          <!-- Curve 1: Pure crystallized HfO2 breaks down around 4.5 MV/cm -->
          <path d="M 438 176 Q 486 168 522 146 L 544 108" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
          <circle cx="544" cy="108" r="3" fill="#dc2626"/>
          <text x="536" y="119" text-anchor="end" font-size="6.6" font-weight="900" fill="#b91c1c">純HfO₂ (早期破壊)</text>

          <!-- Curve 2: MW-ALD Hf0.44Al0.56O holds 10 nA/cm2 @ 3 MV/cm up to 8 MV/cm! -->
          <path d="M 438 189 L 508 186 Q 574 182 612 162 L 628 110" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
          <circle cx="508" cy="186" r="3.6" fill="#059669" stroke="#ffffff" stroke-width="1"/>
          <text x="514" y="175" font-size="6.5" font-weight="900" fill="#047857">10 nA/cm² @3MV/cm</text>
          <circle cx="628" cy="110" r="3.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1"/>
          <line x1="628" y1="110" x2="628" y2="192" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="692" y="124" text-anchor="end" font-size="6.6" font-weight="900" fill="#5b21b6">E_BD = 8 MV/cm</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(400,219,145,73,"比誘電率 κ 向上","+68% vs Al₂O₃","高密度MIM & 薄EOT両立","#7c3aed")}
          ${l(553,219,145,73,"リーク電流密度 J","10 nA/cm²","@ 3 MV/cm · E_BD 8 MV/cm","#059669")}

          ${m(240,290,240,300,82,319,1,"Hf₀.₄₄Al₀.₅₆O アモルファス相安定化","Al混晶で結晶化温度を上昇させ高温アニール後も粒界リーク経路を絶無化","#7c3aed")}
          ${m(548,292,548,300,386,319,2,"2.45GHz ECRプラズマ MW-ALD緻密化","低温高密度O₂*ラジカルで酸素欠損V_Oと残留炭素を修復しTDDB寿命延伸","#d97706")}
        `,cards:[{label:"構造・メカニズム",line1:"2.45 GHzマイクロ波プラズマ支援ALDでHfO₂/Al₂O₃を原子層混晶化したHf₀.₄₄Al₀.₅₆O",line2:"高温アニール後も完全アモルファス網目を維持し、多結晶粒界沿いのTATリーク経路を遮断"},{label:"撮影・画質への恩恵",line1:"高κ(+68%)と極低リーク(10 nA/cm²)を両立し、待機電力と高温撮影時の暗電流熱源を削減",line2:"8 MV/cmの高耐圧によりBIONZ XR2の高密度オンチップMIM容量と長期TDDB信頼性を確保"},{label:"実機・2025学会諸元",line1:"AVS 2025 / IEDM 2025 実証（Al₂O₃比 +68%高κ・絶縁破壊電界 E_BD = 8 MV/cm）",line2:"3 MV/cm印加時 J_leak = 10 nA/cm²・2.45 GHz ECR酸素ラジカル低温緻密化プロセス"}]});case"xv2_odometer_fmax_aging_rtn_sensor":return o({badge:"X2-88",zone:"feol",nodeTag:"IEEE CICC 2025 · UMN RARE",title:"IEEE CICC 2025「ビート周波数オドメータ劣化計 ＆ 8bit DCO / RTN・HCIリアルタイム診断」",analogy:"新品リング発振器と酷使リング発振器の「うなり」を1万分の1精度で数え、チップの老化を走行距離計のように監視",metric:"42マクロ · Δf <0.01%",scaleLabel:"0.3–1.6 GHz DCO · INV/NAND/NOR",accent:"#e11d48",accentSoft:"#fff1f2",art:e=>`
          <!-- LEFT PANEL: Authentic Gate-Level Synthesizable Beat-Frequency Odometer Circuit + Beat Waveform -->
          <rect x="64" y="78" width="356" height="214" rx="9" fill="#ffffff" stroke="#fda4af" stroke-width="1.3"/>
          <rect x="64" y="78" width="356" height="21" rx="9" fill="#fff1f2"/>
          <rect x="64" y="89" width="356" height="10" fill="#fff1f2"/>
          <text x="242" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#9f1239">標準セル合成オドメータ回路：基準RO vs ストレスRO 位相比較 ＆ ビート波形</text>

          <!-- Top Ring: Unstressed Reference RO (INV/NAND/NOR Logic Gate Symbols!) -->
          <rect x="74" y="105" width="164" height="44" rx="6" fill="#ecfeff" stroke="#0891b2" stroke-width="1.1"/>
          <text x="80" y="116" font-size="6.8" font-weight="900" fill="#0e7490">非ストレス基準 RO (f_REF · 通常OFF)</text>
          ${[0,1,2,3,4].map(t=>{const i=84+t*28;return`
              <polygon points="${i},122 ${i+14},129 ${i},136" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
              <circle cx="${i+16.5}" cy="129" r="2.2" fill="#ffffff" stroke="#0284c7" stroke-width="1.1"/>
              ${t<4?`<line x1="${i+19}" y1="129" x2="${i+28}" y2="129" stroke="#0284c7" stroke-width="1.2"/>`:""}
            `}).join("")}
          <polyline points="215,129 224,129 224,143 79,143 79,129 84,129" fill="none" stroke="#0284c7" stroke-width="1.1"/>

          <!-- Bottom Ring: Stressed Aged RO (Switchable INV / NAND / NOR separating BTI/HCI/RTN) -->
          <rect x="74" y="154" width="164" height="44" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.1"/>
          <text x="80" y="165" font-size="6.8" font-weight="900" fill="#be123c">ストレス負荷 RO (f_AGED · INV/NAND/NOR)</text>
          ${[0,1,2,3,4].map(t=>{const i=84+t*28;return`
              <polygon points="${i},171 ${i+14},178 ${i},185" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
              <circle cx="${i+16.5}" cy="178" r="2.2" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.1"/>
              ${t<4?`<line x1="${i+19}" y1="178" x2="${i+28}" y2="178" stroke="#e11d48" stroke-width="1.2"/>`:""}
            `}).join("")}
          <polyline points="215,178 224,178 224,192 79,192 79,178 84,178" fill="none" stroke="#e11d48" stroke-width="1.1"/>

          <!-- Phase Detector D-FF (Samples f_REF with f_AGED clock -> extracts beat frequency Δf!) -->
          <line x1="238" y1="129" x2="262" y2="142" stroke="#0891b2" stroke-width="1.6" marker-end="url(#${e}_arr_blue)"/>
          <line x1="238" y1="178" x2="262" y2="164" stroke="#e11d48" stroke-width="1.6" marker-end="url(#${e}_arr_red)"/>
          <rect x="266" y="126" width="56" height="52" rx="6" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.1"/>
          <text x="274" y="143" font-size="7.2" font-weight="900" fill="#0f172a">D</text>
          <polygon points="266,161 273,165 266,169" fill="#0f172a"/>
          <text x="296" y="148" text-anchor="middle" font-size="7.4" font-weight="900" fill="#0f172a">PFD</text>
          <text x="296" y="160" text-anchor="middle" font-size="6.8" font-weight="800" fill="#78350f">D-FF</text>
          <text x="296" y="172" text-anchor="middle" font-size="6.4" font-weight="900" fill="#0f172a">Δf抽出</text>

          <!-- Digital Beat Counter & Shift-Scan Out -->
          <line x1="322" y1="152" x2="340" y2="152" stroke="#334155" stroke-width="1.6" marker-end="url(#${e}_arr_dark)"/>
          <rect x="344" y="126" width="66" height="52" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.1"/>
          <text x="377" y="142" text-anchor="middle" font-size="7.0" font-weight="900" fill="#38bdf8">ビート計数</text>
          <text x="377" y="155" text-anchor="middle" font-size="8.0" font-weight="900" fill="#fde047">N_beat</text>
          <text x="377" y="169" text-anchor="middle" font-size="6.4" font-weight="700" fill="#cbd5e1">Δf/f=1/N</text>

          <!-- Real Beat-Frequency Oscilloscope Trace Window (Dark CRT) -->
          <rect x="74" y="205" width="336" height="78" rx="6" fill="#0f172a" stroke="#334155"/>
          <text x="82" y="216" font-size="6.6" font-weight="800" fill="#38bdf8">f_REF</text>
          <text x="82" y="236" font-size="6.6" font-weight="800" fill="#fb7185">f_AGED</text>
          <text x="82" y="264" font-size="6.6" font-weight="900" fill="#fde047">BEAT</text>
          <!-- Fast Ref square wave -->
          <path d="M 114 218 ${Array.from({length:14},(t,i)=>`L ${114+i*20} 210 L ${124+i*20} 210 L ${124+i*20} 218 L ${134+i*20} 218`).join(" ")}" fill="none" stroke="#38bdf8" stroke-width="1.2"/>
          <!-- Slightly slower Aged square wave (phase visibly slipping!) -->
          <path d="M 114 238 ${Array.from({length:13},(t,i)=>`L ${114+i*21.8} 230 L ${125+i*21.8} 230 L ${125+i*21.8} 238 L ${135.8+i*21.8} 238`).join(" ")}" fill="none" stroke="#fb7185" stroke-width="1.2"/>
          <!-- Extracted Beat Envelope Output -->
          <path d="M 114 268 L 114 252 L 246 252 L 246 268 L 382 268 L 382 252 L 402 252" fill="none" stroke="#fde047" stroke-width="2.0"/>
          <text x="180" y="263" text-anchor="middle" font-size="6.8" font-weight="900" fill="#fde047">← T_beat = 1 / (f_REF − f_AGED) →</text>
          <text x="314" y="279" text-anchor="middle" font-size="6.3" font-weight="700" fill="#94a3b8">PVT温度/電圧ドリフト共通モード相殺</text>

          <!-- RIGHT TOP PANEL: Log-Log Power-Law Aging Plot (Δf = A·t^n) + Single-Trap RTN Step Inset -->
          <rect x="428" y="78" width="270" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="563" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">ストレス時間 vs Δf/f₀ べき乗則 (Δf = A·tⁿ) ＆ RTN跳躍</text>
          <line x1="460" y1="104" x2="460" y2="192" stroke="#475569" stroke-width="1.1"/>
          <line x1="460" y1="192" x2="686" y2="192" stroke="#475569" stroke-width="1.1"/>
          ${[116,141,166,191].map((t,i)=>`
            <line x1="460" y1="${t}" x2="686" y2="${t}" stroke="#e2e8f0" stroke-width="0.8"/>
            <text x="456" y="${t+2.5}" text-anchor="end" font-size="6.2" font-weight="700" fill="#64748b">${["10%","1%","0.1%","0.01%"][i]}</text>
          `).join("")}
          ${["10¹s","10³s","10⁵s","10⁷s (10yr)"].map((t,i)=>`<text x="${474+i*64}" y="203" text-anchor="middle" font-size="6.3" font-weight="700" fill="#475569">${t}</text>`).join("")}
          <!-- 25°C Log-Log Power Law Line -->
          <line x1="468" y1="184" x2="678" y2="146" stroke="#0284c7" stroke-width="2.1"/>
          <text x="676" y="168" text-anchor="end" font-size="6.8" font-weight="800" fill="#0284c7">25°C (n≈0.18)</text>
          <!-- 100°C Accelerated Aging Line + discrete RTN telegraphic trap jumps -->
          <polyline points="468,170 520,154 522,149 560,140 562,145 612,131 678,116" fill="none" stroke="#e11d48" stroke-width="2.3"/>
          <circle cx="522" cy="149" r="3" fill="#f59e0b" stroke="#e11d48"/>
          <text x="518" y="130" text-anchor="middle" font-size="6.4" font-weight="900" fill="#b45309">単一トラップRTN跳躍</text>
          <text x="676" y="112" text-anchor="end" font-size="6.8" font-weight="900" fill="#be123c">100°C 加速劣化</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(428,219,131,73,"CICC 2025 実証","42基 · 3ドメイン","8bit DCO 0.3–1.6 GHz","#e11d48")}
          ${l(567,219,131,73,"周波数シフト分解能","< 0.01%","過剰電圧マージン削減","#0284c7")}

          ${m(294,290,294,300,82,319,1,"ビート周波数差動カウント (Δf = f₁−f₂)","INV/NAND/NOR切替でBTI・HCI・TDDB・単一トラップRTNを分離診断","#e11d48")}
          ${m(563,292,563,300,386,319,2,"RARE 3ドメイン適応ガードバンド制御","ロックステップCPU＋ノイズ注入器と連動し10年運用の最適DVFSを実現","#0284c7")}
        `,cards:[{label:"構造・メカニズム",line1:"無劣化の基準ROと負荷ROの周波数差(ビート)をPFDとカウンタで計数する合成可能オドメータ",line2:"INV/NAND/NOR切替によりNBTI・PBTI・HCI・単一トラップRTNのFmax劣化寄与を分離測定"},{label:"撮影・画質への恩恵",line1:"新品時の過剰な安全マージン電圧を削減し8K長時間録画や30fps連写時の消費電力を低減",line2:"プロ機10年運用に伴う経年劣化を常時監視し、実寿命に応じた最適DVFSで信頼性を確保"},{label:"実機・2025学会諸元",line1:"IEEE CICC 2025 (Chris Kim / UMN RAREチップ)・42基メモリマップド構成・3電源ドメイン",line2:"8bit DCO (300 MHz–1.6 GHz @ 0.9V)・Δf分解能 <0.01%・対数べき乗則Δf=A·tⁿ追跡"}]});case"xv2_nbp_topological_semimetal_line":return o({badge:"X2-89",zone:"beol",nodeTag:"Stanford · Science Jan 2025",title:"Stanford Science 2025「極薄1.5nm NbP ワイル半金属・フェルミアーク表面伝導配線」",analogy:"細いほど渋滞する銅配線とは真逆に、薄くするほど表面の量子高速レーンが効いて抵抗が1/6へ激減する革新的配線",metric:"34 μΩ·cm @ 1.5 nm",scaleLabel:"−66% vs Cu (<5nm) · 400°C BEOL",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- LEFT PANEL: Authentic Published Log-Log Resistivity ρ(t) vs Film Thickness (1–100 nm) -->
          <rect x="64" y="78" width="332" height="214" rx="9" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.3"/>
          <rect x="64" y="78" width="332" height="21" rx="9" fill="#e0f2fe"/>
          <rect x="64" y="89" width="332" height="10" fill="#e0f2fe"/>
          <text x="230" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">Science 2025 実測：膜厚 t vs 室温抵抗率 ρ（5nm以下でCuと逆転!）</text>

          <!-- Quantum Surface-Dominated Shaded Crossover Zone (<5 nm) -->
          <rect x="102" y="106" width="114" height="154" fill="#e0f2fe" fill-opacity="0.55"/>
          <text x="159" y="117" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0369a1">表面伝導支配域 (&lt;5nm)</text>

          <!-- Axes & Log Gridlines -->
          <line x1="102" y1="106" x2="102" y2="260" stroke="#475569" stroke-width="1.2"/>
          <line x1="102" y1="260" x2="384" y2="260" stroke="#475569" stroke-width="1.2"/>
          ${[{y:120,lbl:"300"},{y:162,lbl:"100"},{y:208,lbl:"34"},{y:244,lbl:"10"}].map(t=>`
            <line x1="102" y1="${t.y}" x2="384" y2="${t.y}" stroke="#e2e8f0" stroke-width="0.9"/>
            <text x="98" y="${t.y+2.8}" text-anchor="end" font-size="6.6" font-weight="800" fill="${t.lbl==="34"?"#0284c7":"#64748b"}">${t.lbl}</text>
          `).join("")}
          <text x="72" y="185" text-anchor="middle" font-size="6.8" font-weight="800" fill="#334155" transform="rotate(-90 72 185)">抵抗率 ρ (μΩ·cm)</text>
          ${[{x:118,lbl:"1.5nm"},{x:162,lbl:"3nm"},{x:216,lbl:"5nm"},{x:266,lbl:"10nm"},{x:332,lbl:"50nm"},{x:374,lbl:"80nm"}].map(t=>`
            <line x1="${t.x}" y1="106" x2="${t.x}" y2="260" stroke="${t.lbl==="5nm"?"#f59e0b":"#f1f5f9"}" stroke-width="${t.lbl==="5nm"?"1.3":"0.8"}" ${t.lbl==="5nm"?'stroke-dasharray="4 2"':""}/>
            <text x="${t.x}" y="272" text-anchor="middle" font-size="6.6" font-weight="${t.lbl==="1.5nm"||t.lbl==="5nm"?"900":"700"}" fill="${t.lbl==="5nm"?"#b45309":t.lbl==="1.5nm"?"#0284c7":"#475569"}">${t.lbl}</text>
          `).join("")}
          <text x="242" y="284" text-anchor="middle" font-size="6.8" font-weight="800" fill="#334155">配線膜厚 t (nm · 対数スケール)</text>

          <!-- Curve 1: Conventional Copper (Fuchs-Sondheimer + TaN barrier skyrocketing <5nm!) -->
          <path d="M 374 252 C 324 250 278 242 246 218 C 216 192 178 152 118 118" fill="none" stroke="#ea580c" stroke-width="2.4"/>
          <text x="176" y="138" font-size="7.2" font-weight="900" fill="#c2410c">× Cu (表面散乱+TaNで急騰)</text>
          <!-- Curve 2: Ru reference -->
          <path d="M 374 236 C 310 232 256 218 216 196 C 176 172 142 150 118 138" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 2"/>
          <text x="292" y="232" font-size="6.6" font-weight="800" fill="#475569">Ru 単体</text>

          <!-- Curve 3: Stanford NbP Weyl Semimetal (DROPS 6x as thickness shrinks from 80nm -> 1.5nm!) -->
          <path d="M 374 134 C 330 140 282 156 244 176 C 204 196 154 206 118 208" fill="none" stroke="#0284c7" stroke-width="3.0"/>
          ${[[374,134],[326,144],[266,166],[202,196],[154,205],[118,208]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="3.4" fill="#0284c7" stroke="#ffffff" stroke-width="1.1"/>`).join("")}
          <circle cx="118" cy="208" r="5.2" fill="#0284c7" stroke="#fde047" stroke-width="1.6"/>
          <rect x="126" y="213" width="84" height="17" rx="4" fill="#0284c7"/>
          <text x="168" y="224.5" text-anchor="middle" font-size="7.0" font-weight="900" fill="#ffffff">34 μΩ·cm @1.5nm</text>
          <text x="318" y="128" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0369a1">○ NbP (薄化で1/6へ低下!)</text>

          <!-- RIGHT TOP PANEL: HAADF-STEM Stack Cross-Section + Weyl k-Space Fermi-Arc Diagram -->
          <rect x="404" y="78" width="294" height="134" rx="9" fill="#0f172a" stroke="#0284c7" stroke-width="1.2"/>
          <text x="551" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#e0f2fe">HAADF-STEM 多層断面 ＆ Weylノード Fermi-Arc 表面伝導</text>

          <!-- Left Half: Physical Stack (SiN Cap / 1.5nm NbP / Nb(001) Seed / SiO2) -->
          <rect x="414" y="102" width="164" height="13" rx="2" fill="#475569"/>
          <text x="496" y="111.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#e2e8f0">SiN 酸化保護キャップ (空気劣化&lt;10%)</text>
          <!-- Top Fermi-Arc Highway -->
          <rect x="414" y="116" width="164" height="11" fill="url(#${e}_cyan)"/>
          <line x1="422" y1="121.5" x2="570" y2="121.5" stroke="#fde047" stroke-width="1.6" stroke-dasharray="6 3" marker-end="url(#${e}_arr_gold)"/>
          <!-- 1.5nm Amorphous+Nanocrystalline NbP Core -->
          <rect x="414" y="127" width="164" height="24" fill="#64748b"/>
          <text x="496" y="138" text-anchor="middle" font-size="7.2" font-weight="900" fill="#ffffff">1.5–2.6 nm 非晶質/ナノ結晶 NbP</text>
          <text x="496" y="148" text-anchor="middle" font-size="6.0" font-weight="700" fill="#fde047">4a_NbP ≈ 1.34 nm · 400°C成膜</text>
          <!-- Bottom Fermi-Arc Highway -->
          <rect x="414" y="151" width="164" height="11" fill="url(#${e}_cyan)"/>
          <line x1="422" y1="156.5" x2="570" y2="156.5" stroke="#fde047" stroke-width="1.6" stroke-dasharray="6 3" marker-end="url(#${e}_arr_gold)"/>
          <!-- Nb(001) Seed Layer -->
          <rect x="414" y="163" width="164" height="13" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="0.7"/>
          <text x="496" y="172.5" text-anchor="middle" font-size="6.3" font-weight="800" fill="#cbd5e1">1–4 nm Nb(001) シード層 / SiO₂</text>
          <text x="496" y="191" text-anchor="middle" font-size="6.5" font-weight="800" fill="#34d399">金属的 dρ/dT &gt; 0 を 5 K 低温まで維持!</text>
          <text x="496" y="203" text-anchor="middle" font-size="6.2" font-weight="700" fill="#94a3b8">対比: 純4nm Nbは4日で90%酸化劣化</text>

          <!-- Right Half: Weyl k-Space Fermi-Arc Box -->
          <rect x="586" y="102" width="104" height="102" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="0.9"/>
          <text x="638" y="114" text-anchor="middle" font-size="6.7" font-weight="900" fill="#7dd3fc">k空間 Fermi-Arc</text>
          <line x1="596" y1="154" x2="680" y2="154" stroke="#475569" stroke-width="0.8"/>
          <line x1="638" y1="118" x2="638" y2="190" stroke="#475569" stroke-width="0.8"/>
          <!-- Chiral Weyl Nodes W+ / W- linked by open Fermi Arc -->
          <path d="M 612 142 Q 638 124 664 142" fill="none" stroke="#fde047" stroke-width="2.2"/>
          <path d="M 612 166 Q 638 184 664 166" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
          <circle cx="612" cy="142" r="4" fill="#ef4444"/><text x="605" y="136" font-size="6.2" font-weight="900" fill="#fca5a5">W⁺</text>
          <circle cx="664" cy="142" r="4" fill="#22c55e"/><text x="671" y="136" font-size="6.2" font-weight="900" fill="#86efac">W⁻</text>
          <circle cx="612" cy="166" r="4" fill="#22c55e"/>
          <circle cx="664" cy="166" r="4" fill="#ef4444"/>
          <text x="638" y="198" text-anchor="middle" font-size="6.2" font-weight="800" fill="#fde047">後方散乱抑止チャネル</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(404,219,143,73,"1.5 nm 室温抵抗率","34 μΩ·cm","80nmバルク比 1/6 へ激減","#0284c7")}
          ${l(555,219,143,73,"対Cu抵抗率削減","−66% 以上","単結晶不要 400°C成膜","#059669")}

          ${m(158,290,158,300,82,319,1,"膜厚5nm以下の銅限界を逆転","細線化するほど表面フェルミアーク伝導比が増し平均抵抗率が低下","#0284c7")}
          ${m(496,292,496,300,386,319,2,"非晶質/ナノ結晶 BEOL完全互換","400°Cスパッタ＋SiN保護で酸化耐性<10%と量産性を同時クリア","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"ワイル型トポロジカル半金属NbPをNb(001)シード上へ1.5nm成膜した表面伝導ナノ配線",line2:"トポロジカル保護されたFermi-Arc表面チャネルが支配的となり細線ほど抵抗率が低下"},{label:"撮影・画質への恩恵",line1:"A5〜A2世代の超微細BEOLにおけるRC遅延と発熱の壁を打ち破り動作クロックを延伸",line2:"単結晶不要の400°C成膜・高耐酸化性(<10%劣化)により次世代BIONZ量産ラインへ直結"},{label:"実機・2025学会諸元",line1:"Stanford Eric Pop研 (Khan et al., Science 2025年1月) 実証・1.5nmで ~34 μΩ·cm",line2:"5nm以下Cu(>100 μΩ·cm)比で66%以上低抵抗・5 K低温まで金属的dρ/dT>0を保持"}]});case"xv2_rual_intermetallic_supervia":return o({badge:"X2-90",zone:"beol",nodeTag:"imec · IEDM 2025 BEOL",title:"imec IEDM 2025「B2規則合金RuAl ＆ グラフェン被覆Cu・1層スキップM0→M2スーパービア」",analogy:"途中階(M1)の乗換えと狭いバリア壁を撤去し、M0からM2へ直通ノンストップで繋ぐ超低抵抗エレベーター",metric:"垂直RC −35% · MFP ~6nm",scaleLabel:"16–21 nm PITCH · SKIP-M1",accent:"#d97706",accentSoft:"#fffbeb",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="352" cy="198" r="37"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: Dual-Damascene Stacked Via vs Monolithic Barrierless M0->M2 Supervia + B2 RuAl Atomic Loupe -->
          <rect x="64" y="78" width="336" height="214" rx="9" fill="#ffffff" stroke="#fcd34d" stroke-width="1.3"/>
          <rect x="64" y="78" width="336" height="21" rx="9" fill="#fffbeb"/>
          <rect x="64" y="89" width="336" height="10" fill="#fffbeb"/>
          <text x="232" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">BEOL多層断面比較：従来2段スタックビア vs バリアレスM0→M2スーパービア</text>

          ${h(74,104,126,"従来: TaN×2+M1占有",!1)}
          ${h(208,104,182,"Supervia: M1貫通直結!",!0)}

          <!-- Conventional Stacked Via (M2 -> V1+TaN -> M1 landing pad -> V0+TaN -> M0) -->
          <rect x="78" y="132" width="118" height="18" rx="2" fill="url(#${e}_cu)"/>
          <text x="137" y="144" text-anchor="middle" font-size="7.2" font-weight="900" fill="#ffffff">M2 Cu</text>
          <!-- V1 with thick red TaN barrier liner -->
          <rect x="122" y="150" width="30" height="28" fill="#dc2626"/>
          <rect x="127" y="150" width="20" height="24" fill="url(#${e}_cu)"/>
          <text x="100" y="166" text-anchor="middle" font-size="6.2" font-weight="900" fill="#b91c1c">2nm TaN</text>
          <!-- M1 Landing Pad wasting an entire routing track! -->
          <rect x="78" y="178" width="118" height="18" rx="2" fill="url(#${e}_cu)" stroke="#b91c1c" stroke-width="1"/>
          <text x="137" y="190" text-anchor="middle" font-size="6.8" font-weight="900" fill="#ffffff">M1着地パッド(配線渋滞)</text>
          <!-- V0 with thick red TaN barrier liner -->
          <rect x="122" y="196" width="30" height="28" fill="#dc2626"/>
          <rect x="127" y="196" width="20" height="24" fill="url(#${e}_cu)"/>
          <rect x="78" y="224" width="118" height="18" rx="2" fill="url(#${e}_cu)"/>
          <text x="137" y="236" text-anchor="middle" font-size="7.2" font-weight="900" fill="#ffffff">M0 Cu</text>
          <text x="137" y="256" text-anchor="middle" font-size="6.8" font-weight="900" fill="#b91c1c">4界面抵抗 ＋ 寄生容量C_f増</text>
          <text x="137" y="268" text-anchor="middle" font-size="6.4" font-weight="700" fill="#7f1d1d">目ズレ(EPE)でM1短絡リスク</text>

          <!-- Monolithic Barrierless M0->M2 Supervia threading cleanly between Graphene-capped Cu M1 tracks -->
          <rect x="210" y="132" width="102" height="18" rx="2" fill="url(#${e}_gold)" stroke="#a16207"/>
          <text x="261" y="144" text-anchor="middle" font-size="7.0" font-weight="900" fill="#0f172a">M2 (Gr-Cu / RuAl)</text>
          <!-- Intact adjacent M1 tracks capped with 1L Graphene (black top cap) -->
          <rect x="210" y="178" width="34" height="18" rx="2" fill="url(#${e}_cu)"/>
          <rect x="210" y="174" width="34" height="4" fill="#0f172a"/>
          <text x="227" y="190" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff">M1</text>
          <rect x="278" y="178" width="34" height="18" rx="2" fill="url(#${e}_cu)"/>
          <rect x="278" y="174" width="34" height="4" fill="#0f172a"/>
          <text x="295" y="190" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff">M1</text>
          <!-- Straight Barrierless Monolithic Supervia Pillar! -->
          <rect x="250" y="150" width="22" height="74" fill="url(#${e}_ru)" stroke="#059669" stroke-width="1.5"/>
          <line x1="261" y1="218" x2="261" y2="156" stroke="#fde047" stroke-width="1.8" marker-end="url(#${e}_arr_gold)"/>
          <!-- Bottom B2 Ordered RuAl M0 Rail -->
          <rect x="210" y="224" width="102" height="18" rx="2" fill="url(#${e}_ru)" stroke="#475569"/>
          <text x="261" y="236" text-anchor="middle" font-size="7.0" font-weight="900" fill="#0f172a">M0 B2-RuAl (16nm)</text>
          <text x="261" y="256" text-anchor="middle" font-size="6.8" font-weight="900" fill="#047857">バリアレス直通 → RC −35%!</text>
          <text x="261" y="268" text-anchor="middle" font-size="6.4" font-weight="700" fill="#065f46">M1配線トラック完全開放</text>

          <!-- Circular TEM Loupe: B2 CsCl-Type Ordered RuAl Cubic Lattice + 1L Graphene Cap -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="352" cy="198" r="37" fill="#0f172a"/>
            <!-- 3D B2 Cubic Cell Wireframe -->
            <rect x="333" y="182" width="28" height="28" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
            <rect x="343" y="174" width="28" height="28" fill="none" stroke="#64748b" stroke-width="1.0" stroke-dasharray="2 1"/>
            <line x1="333" y1="182" x2="343" y2="174" stroke="#94a3b8" stroke-width="1"/>
            <line x1="361" y1="182" x2="371" y2="174" stroke="#94a3b8" stroke-width="1"/>
            <line x1="333" y1="210" x2="343" y2="202" stroke="#94a3b8" stroke-width="1"/>
            <line x1="361" y1="210" x2="371" y2="202" stroke="#94a3b8" stroke-width="1"/>
            <!-- Corner Ru atoms + Body-Center Al atom -->
            ${[[333,182],[361,182],[333,210],[361,210],[343,174],[371,174],[371,202]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="3.8" fill="#e2e8f0" stroke="#475569" stroke-width="0.8"/>`).join("")}
            <circle cx="352" cy="192" r="5.4" fill="#f59e0b" stroke="#fef3c7" stroke-width="1"/>
            <text x="352" y="194.2" text-anchor="middle" font-size="5.5" font-weight="900" fill="#0f172a">Al</text>
            <text x="352" y="225" text-anchor="middle" font-size="5.6" font-weight="900" fill="#fde047">B2 RuAl (λ≈6nm)</text>
          </g>
          ${p(352,198,37,"B2規則 RuAl","#d97706")}

          <!-- RIGHT TOP PANEL: Quantitative ρ₀×λ FOM & Via Resistance Breakdown Chart -->
          <rect x="408" y="78" width="290" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="553" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">細線サイズ効果指標 ρ₀×λ ＆ 垂直ビア抵抗 R_via 削減内訳</text>

          ${[{name:"Cu+2nm TaN",val:"MFP 39nm (細線激増)",w:146,col:"#ea580c"},{name:"単体 Ru",val:"MFP 6.6nm (バリア無)",w:84,col:"#64748b"},{name:"B2 RuAl",val:"MFP ~6.0nm (高EM)",w:72,col:"#d97706"},{name:"Supervia",val:"R_via −35% (直通!)",w:48,col:"#059669"}].map((t,i)=>`
            <text x="416" y="${116+i*23}" font-size="7.2" font-weight="800" fill="#0f172a">${t.name}</text>
            <rect x="486" y="${106+i*23}" width="${t.w}" height="13" rx="3" fill="${t.col}"/>
            <text x="${492+t.w}" y="${115.5+i*23}" font-size="6.6" font-weight="800" fill="${i===3?"#047857":"#334155"}">${t.val}</text>
          `).join("")}
          <rect x="416" y="195" width="274" height="13" rx="3" fill="#ecfdf5"/>
          <text x="553" y="204" text-anchor="middle" font-size="6.6" font-weight="800" fill="#065f46">単層グラフェン被覆(Gr-Cu)でCu拡散・酸化を封止しエレクトロマイグレーション寿命倍増</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(408,219,141,73,"垂直RC遅延削減","−30〜40%","M1着地パッド＆TaN撤廃","#d97706")}
          ${l(557,219,141,73,"最先端BEOLピッチ","16–21 nm","3層スキップSupervia実証","#059669")}

          ${m(261,290,261,300,82,319,1,"バリアレス M0→M2 貫通スーパービア","V0+M1着地+V1の4界面を1本の直通柱へ統合し垂直抵抗と容量を同時削減","#d97706")}
          ${m(553,292,553,300,386,319,2,"B2規則合金RuAl ＋ グラフェン被覆Cu","短い電子MFP(~6nm)と高凝集エネルギーで16nm細線でも低抵抗・高信頼維持","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"B2規則金属間化合物RuAl・グラフェン被覆Cuと、M1を飛び越す直通M0→M2スーパービア",line2:"中間層の着地パッドと高抵抗TaNバリア界面を丸ごと廃し垂直RC遅延を30〜40%短縮"},{label:"撮影・画質への恩恵",line1:"高密度AI積和アレイやSRAMマクロのM1配線詰まりを解消しSoC面積と消費電力を削減",line2:"高EM信頼性により高温8K/4K120p長時間録画での微細配線ボイド断線を防止"},{label:"実機・2025学会諸元",line1:"imec IEDM 2025 / arXiv 2504.19676 実証（16–21 nmピッチ・バリアレスSupervia）",line2:"B2 RuAl MFP ~6.0 nm（Cu 39 nmの約1/6）・単層グラフェン拡散防止キャップ併用"}]});case"xv2_isscc26_ca_hybrid_dldo":return o({badge:"X2-91",zone:"beol",nodeTag:"ISSCC 2026 · Paper 8.5 SNU",title:"ISSCC 2026「コマンド先読み複合電源 CA-HLDO（8.7mV極小ドループ・400ps整定）」",analogy:"大電流が来る0.4ナノ秒前にメモリ命令を先読みして電気を先行注入し、電圧の落ち込みを95%防ぐ予知電源",metric:"8.7 mV · 400 ps整定",scaleLabel:"ONLY 20 pF · PSIJ 10.8 ps",accent:"#059669",accentSoft:"#ecfdf5",art:e=>`
          <!-- LEFT PANEL: Authentic Transistor-Level Hybrid Analog+Digital CA-HLDO Circuit Schematic -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#ecfdf5"/>
          <rect x="64" y="89" width="346" height="10" fill="#ecfdf5"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">CA-HLDO トランジスタ級回路構成：先読みDLDO ＋ 並列Op-Amp ALDO</text>

          <!-- Top VDD_IN Power Rail -->
          <line x1="78" y1="112" x2="394" y2="112" stroke="#dc2626" stroke-width="2.2"/>
          <text x="82" y="109" font-size="7.0" font-weight="900" fill="#b91c1c">VDD_IN (1.1V)</text>

          <!-- Left: Command Snooper & Lookahead Decoder (ACTCMD / WDQS) -->
          <rect x="74" y="124" width="102" height="54" rx="6" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="1.1"/>
          <text x="125" y="140" text-anchor="middle" font-size="7.6" font-weight="900" fill="#0f172a">コマンド先読み器</text>
          <text x="125" y="153" text-anchor="middle" font-size="6.9" font-weight="800" fill="#78350f">ACTCMD / WDQS</text>
          <text x="125" y="166" text-anchor="middle" font-size="6.3" font-weight="800" fill="#0f172a">負荷急変を事前復号</text>

          <!-- Feedforward Bus to Segmented PMOS DLDO Power Array -->
          <line x1="176" y1="151" x2="210" y2="151" stroke="#d97706" stroke-width="2.2" marker-end="url(#${e}_arr_gold)"/>
          <text x="193" y="144" text-anchor="middle" font-size="6.2" font-weight="900" fill="#b45309">先行FF</text>

          <!-- Segmented Binary-Weighted PMOS DLDO Array (Real MOSFET Symbols!) -->
          <rect x="214" y="122" width="128" height="62" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.1"/>
          <text x="278" y="134" text-anchor="middle" font-size="7.2" font-weight="900" fill="#0369a1">デジタルLDO (2ⁿ PMOSアレイ)</text>
          ${[0,1,2,3].map(t=>{const i=228+t*28;return`
              <line x1="${i+8}" y1="112" x2="${i+8}" y2="145" stroke="#dc2626" stroke-width="1.2"/>
              <line x1="${i}" y1="145" x2="${i}" y2="165" stroke="#0284c7" stroke-width="1.6"/>
              <circle cx="${i-2.6}" cy="155" r="2.2" fill="#ffffff" stroke="#0284c7" stroke-width="1"/>
              <line x1="${i+4}" y1="145" x2="${i+4}" y2="165" stroke="#0f172a" stroke-width="1.4"/>
              <line x1="${i+4}" y1="147" x2="${i+12}" y2="147" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="${i+4}" y1="163" x2="${i+12}" y2="163" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="${i+12}" y1="163" x2="${i+12}" y2="196" stroke="#059669" stroke-width="1.2"/>
              <text x="${i+6}" y="177" text-anchor="middle" font-size="5.8" font-weight="800" fill="#0369a1">${["1×","2×","4×","8×"][t]}</text>
            `}).join("")}

          <!-- Bottom-Left: Continuous Parallel Analog LDO (Error Op-Amp Triangle + PMOS Pass Device) -->
          <rect x="74" y="198" width="174" height="72" rx="6" fill="#f0fdf4" stroke="#059669" stroke-width="1.1"/>
          <text x="161" y="210" text-anchor="middle" font-size="7.2" font-weight="900" fill="#065f46">並列アナログLDO (ALDO 残留リップル補償)</text>
          <!-- Op-Amp Symbol -->
          <polygon points="104,220 104,256 140,238" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
          <text x="110" y="233" font-size="8.0" font-weight="900" fill="#059669">−</text>
          <text x="110" y="250" font-size="8.0" font-weight="900" fill="#dc2626">+</text>
          <text x="88" y="232" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0f172a">V_REF</text>
          <line x1="94" y1="229" x2="104" y2="229" stroke="#334155" stroke-width="1.1"/>
          <line x1="140" y1="238" x2="178" y2="238" stroke="#059669" stroke-width="1.4"/>
          <!-- ALDO PMOS Pass Transistor -->
          <line x1="184" y1="224" x2="184" y2="252" stroke="#059669" stroke-width="1.8"/>
          <circle cx="180.5" cy="238" r="2.6" fill="#ffffff" stroke="#059669" stroke-width="1.1"/>
          <line x1="190" y1="224" x2="190" y2="252" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="190" y1="228" x2="206" y2="228" stroke="#dc2626" stroke-width="1.3"/>
          <line x1="190" y1="248" x2="206" y2="248" stroke="#059669" stroke-width="1.4"/>
          <line x1="206" y1="248" x2="206" y2="196" stroke="#059669" stroke-width="1.5"/>
          <text x="226" y="236" text-anchor="middle" font-size="6.3" font-weight="800" fill="#047857">連続線形</text>
          <text x="226" y="247" text-anchor="middle" font-size="6.3" font-weight="800" fill="#047857">精密制御</text>

          <!-- Shared Regulated Output Bus VDD_IO + Tiny 20pF Cap + HBM/DDR Load -->
          <line x1="206" y1="196" x2="394" y2="196" stroke="#059669" stroke-width="2.6"/>
          <text x="348" y="191" font-size="7.2" font-weight="900" fill="#047857">VDD_IO 出力</text>
          <!-- 20 pF Capacitor Symbol -->
          <line x1="286" y1="196" x2="286" y2="226" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="272" y1="226" x2="300" y2="226" stroke="#d97706" stroke-width="2.2"/>
          <line x1="272" y1="234" x2="300" y2="234" stroke="#d97706" stroke-width="2.2"/>
          <line x1="286" y1="234" x2="286" y2="258" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="276" y1="258" x2="296" y2="258" stroke="#0f172a" stroke-width="1.4"/>
          <text x="286" y="272" text-anchor="middle" font-size="7.2" font-weight="900" fill="#b45309">C_out = 20 pF</text>
          <!-- High-Speed I/O Load Block -->
          <rect x="330" y="212" width="68" height="44" rx="5" fill="#0f172a" stroke="#34d399"/>
          <text x="364" y="231" text-anchor="middle" font-size="7.0" font-weight="900" fill="#34d399">高速I/O負荷</text>
          <text x="364" y="244" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fde047">HBM4/DDR</text>

          <!-- RIGHT TOP PANEL: Synchronized Transient Oscilloscope (ACTCMD Trigger + 185mV vs 8.7mV Droop) -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#0f172a" stroke="#059669" stroke-width="1.2"/>
          <text x="558" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#d1fae5">負荷ステップ応答波形：従来ALDO (−185mV) vs CA-HLDO (−8.7mV)</text>
          <!-- Grid -->
          <line x1="432" y1="128" x2="686" y2="128" stroke="#334155" stroke-dasharray="3 2"/>
          <line x1="432" y1="158" x2="686" y2="158" stroke="#1e293b" stroke-dasharray="3 2"/>
          <line x1="432" y1="186" x2="686" y2="186" stroke="#1e293b" stroke-dasharray="3 2"/>

          <!-- Pre-Trigger ACTCMD pulse (arrives BEFORE load step!) -->
          <path d="M 434 116 L 460 116 L 460 103 L 488 103 L 488 116 L 494 116" fill="none" stroke="#fde047" stroke-width="1.6"/>
          <path d="M 488 103 L 540 103" fill="none" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 2"/>
          <text x="544" y="106.5" font-size="6.4" font-weight="900" fill="#fde047">← ACTCMD 先読み発火!</text>

          <!-- Conventional ALDO Massive -185 mV Droop Crash -->
          <path d="M 434 126 L 494 126 L 512 192 C 534 192 568 152 624 132 L 684 127" fill="none" stroke="#f87171" stroke-width="2.1" stroke-dasharray="4 2"/>
          <text x="598" y="187" text-anchor="middle" font-size="7.2" font-weight="900" fill="#f87171">× 従来ALDO: −185 mV 暴落</text>

          <!-- CA-HLDO Ultra-Tight -8.7 mV Dip settled in 400 ps! -->
          <path d="M 434 126 L 494 126 L 502 135 L 518 126 L 684 126" fill="none" stroke="#34d399" stroke-width="2.8"/>
          <circle cx="502" cy="135" r="3.4" fill="#34d399" stroke="#ffffff" stroke-width="1"/>
          <rect x="526" y="136" width="144" height="19" rx="4" fill="#065f46" stroke="#34d399"/>
          <text x="598" y="148.5" text-anchor="middle" font-size="7.3" font-weight="900" fill="#ffffff">○ CA-HLDO: 僅か 8.7 mV (400 ps!)</text>
          ${S(494,118,520,118,"400ps","#34d399")}
          <text x="558" y="205" text-anchor="middle" font-size="6.6" font-weight="700" fill="#94a3b8">全帯域 電源除去比 PSR ≤ −10 dB · PSIJ = 10.8 ps</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"ドループ 95.3% 削減","185 → 8.7 mV","400 ps 超速整定","#059669")}
          ${l(562,219,136,73,"電源起因ジッタ PSIJ","10.8 ps","オンチップ容量 僅か20pF","#0284c7")}

          ${m(125,290,125,300,82,319,1,"ACTCMD / WDQS コマンド先読み注入","大電流バーストの直前に2ⁿ PMOS DLDOを先制開放し帰還遅延を突破","#d97706")}
          ${m(558,292,558,300,386,319,2,"僅か20pFで8.7mV抑圧＆PSIJ 10.8ps","巨大デカップ容量を不要化しHBM4/LPDDR6高速I/Oのジッタを最小化","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"メモリアクセス命令(ACTCMD/WDQS)を先読みしDLDOで即時電流注入＋並列ALDOで残留補償",line2:"フィードバック遅延の壁を超え僅か20pF容量で8.7mVドループ・400ps整定を実現"},{label:"撮影・画質への恩恵",line1:"30fps連写時のHBM4/LPDDR6バースト書込に伴う電源起因ジッタ(PSIJ)を10.8psへ圧縮",line2:"高速SerDesやクロックのビットエラーを根絶し大容量RAW/8K動画の転送信頼性を確保"},{label:"実機・2026学会諸元",line1:"ISSCC 2026 Paper 8.5 (ソウル大学) 実証（185mV→8.7mV・95.3%ドループ削減）",line2:"整定時間 400 ps・オンチップ容量 20 pF・全周波数帯域 PSR ≤ −10 dB"}]});case"xv2_tdc_supply_noise_oscilloscope":return o({badge:"X2-92",zone:"beol",nodeTag:"IEEE JSSC / ISSCC · PDM",title:"オンダイ電源オシロスコープ「全デジタルVCO＋バーニアTDC 電源ノイズ波形サンプラ」",analogy:"チップ内部の電源直下に埋め込んだピコ秒オシロで、1次ドループとパッケージ共振Z_PDNを実稼働中に生観測",metric:"<2 ps 分解能 · Z_PDN同定",scaleLabel:"VERNIER TDC · 1st+2nd DROOP",accent:"#db2777",accentSoft:"#fdf2f8",art:e=>`
          <!-- LEFT PANEL: Calibrated High-Speed Droop CRT + Real Vernier Delay-Line TDC Schematic -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#fdf2f8"/>
          <rect x="64" y="89" width="346" height="10" fill="#fdf2f8"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#9d174d">オンダイ電源過渡キャプチャ画面 ＆ 全デジタル VCO＋バーニアTDC回路</text>

          <!-- Calibrated Dark CRT Oscilloscope showing 1st Droop (L·di/dt) + 2nd Droop -->
          <rect x="74" y="104" width="326" height="84" rx="6" fill="#0b1120" stroke="#334155"/>
          ${[122,144,166].map(t=>`<line x1="82" y1="${t}" x2="392" y2="${t}" stroke="#1e293b" stroke-width="0.9"/>`).join("")}
          ${[120,165,210,255,300,345].map(t=>`<line x1="${t}" y1="108" x2="${t}" y2="184" stroke="#1e293b" stroke-width="0.8"/>`).join("")}
          <line x1="82" y1="126" x2="392" y2="126" stroke="#475569" stroke-dasharray="3 2"/>
          <!-- Trigger marker -->
          <line x1="126" y1="108" x2="126" y2="184" stroke="#fbbf24" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="129" y="117" font-size="6.2" font-weight="900" fill="#fbbf24">TRIG (di/dt励振)</text>
          <!-- Captured Damped Ringing Waveform (1st Droop ~100MHz + 2nd Droop envelope) -->
          <path d="M 82 126 L 126 126 L 138 176 L 154 116 L 172 164 L 192 122 L 214 152 L 238 128 L 266 144 L 298 134 L 336 142 L 390 128" fill="none" stroke="#f472b6" stroke-width="2.2"/>
          <text x="144" y="180" font-size="6.4" font-weight="900" fill="#fb7185">1st Droop (L_pkg·di/dt)</text>
          <text x="322" y="156" text-anchor="middle" font-size="6.3" font-weight="800" fill="#38bdf8">2nd Droop</text>
          <text x="388" y="117" text-anchor="end" font-size="6.3" font-weight="800" fill="#34d399">Δτ = τ₁−τ₂ = 1.5 ps</text>

          <!-- Lower Schematic: Local VDD -> VCO -> Dual-Chain Vernier TDC (τ1 vs τ2 + Arbiters) -> SRAM Trace -->
          <rect x="74" y="196" width="76" height="84" rx="5" fill="#eff6ff" stroke="#2563eb"/>
          <text x="112" y="210" text-anchor="middle" font-size="7.0" font-weight="900" fill="#1e40af">VCO 電圧→周期</text>
          <circle cx="112" cy="236" r="15" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 3"/>
          <text x="112" y="239" text-anchor="middle" font-size="6.6" font-weight="900" fill="#1e40af">f(VDD)</text>
          <text x="112" y="264" text-anchor="middle" font-size="6.0" font-weight="700" fill="#334155">標準デジタルセル</text>
          <text x="112" y="274" text-anchor="middle" font-size="6.0" font-weight="800" fill="#2563eb">アナログADC不要</text>

          <line x1="150" y1="226" x2="164" y2="226" stroke="#2563eb" stroke-width="1.5" marker-end="url(#${e}_arr_blue)"/>
          <line x1="150" y1="252" x2="164" y2="252" stroke="#db2777" stroke-width="1.5" marker-end="url(#${e}_arr_pink)"/>

          <!-- Vernier Delay-Line TDC Chains -->
          <rect x="166" y="196" width="152" height="84" rx="5" fill="#fdf2f8" stroke="#db2777"/>
          <text x="242" y="209" text-anchor="middle" font-size="7.0" font-weight="900" fill="#9d174d">バーニア遅延線 TDC (τ₁ vs τ₂)</text>
          <!-- Chain 1 (slow τ1) & Chain 2 (fast τ2) + D-FF Arbiters -->
          ${[0,1,2,3].map(t=>{const i=176+t*34;return`
              <polygon points="${i},216 ${i+13},222 ${i},228" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
              <polygon points="${i},246 ${i+13},252 ${i},258" fill="#fce7f3" stroke="#db2777" stroke-width="1"/>
              <rect x="${i+16}" y="229" width="12" height="16" rx="2" fill="#0f172a"/>
              <text x="${i+22}" y="239" text-anchor="middle" font-size="5.6" font-weight="900" fill="#fde047">FF</text>
              ${t<3?`<line x1="${i+13}" y1="222" x2="${i+34}" y2="222" stroke="#2563eb" stroke-width="1"/><line x1="${i+13}" y1="252" x2="${i+34}" y2="252" stroke="#db2777" stroke-width="1"/>`:""}
            `}).join("")}
          <text x="242" y="272" text-anchor="middle" font-size="6.2" font-weight="800" fill="#9d174d">τ₁=15ps · τ₂=13.5ps → Δτ=1.5ps</text>

          <!-- Synthetic Crowbar Load & SRAM Buffer -->
          <line x1="318" y1="238" x2="328" y2="238" stroke="#334155" stroke-width="1.5" marker-end="url(#${e}_arr_dark)"/>
          <rect x="330" y="196" width="70" height="40" rx="5" fill="#0f172a"/>
          <text x="365" y="213" text-anchor="middle" font-size="6.8" font-weight="900" fill="#38bdf8">SRAMトレース</text>
          <text x="365" y="227" text-anchor="middle" font-size="6.0" font-weight="700" fill="#cbd5e1">波形連続格納</text>
          <rect x="330" y="240" width="70" height="40" rx="5" fill="#fffbeb" stroke="#d97706"/>
          <text x="365" y="257" text-anchor="middle" font-size="6.8" font-weight="900" fill="#92400e">合成負荷バンク</text>
          <text x="365" y="271" text-anchor="middle" font-size="6.0" font-weight="700" fill="#b45309">di/dt掃引励振</text>

          <!-- RIGHT TOP PANEL: Log-Log PDN Impedance Profile |Z_PDN(f)| (1MHz - 10GHz) -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="558" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">オンダイ実測 PDNインピーダンス |Z_PDN(f)| 共振解析</text>
          <line x1="452" y1="104" x2="452" y2="192" stroke="#475569" stroke-width="1.1"/>
          <line x1="452" y1="192" x2="686" y2="192" stroke="#475569" stroke-width="1.1"/>
          <!-- Z_target limit dashed line -->
          <line x1="452" y1="138" x2="686" y2="138" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 2"/>
          <text x="684" y="135" text-anchor="end" font-size="6.4" font-weight="900" fill="#059669">Z_target 上限</text>
          ${["1MHz","10MHz","100MHz","1GHz","10GHz"].map((t,i)=>`
            <line x1="${462+i*54}" y1="104" x2="${462+i*54}" y2="192" stroke="#f1f5f9" stroke-width="0.8"/>
            <text x="${462+i*54}" y="203" text-anchor="middle" font-size="6.2" font-weight="700" fill="#475569">${t}</text>
          `).join("")}
          <text x="448" y="114" text-anchor="end" font-size="6.1" font-weight="700" fill="#64748b">100mΩ</text>
          <text x="448" y="152" text-anchor="end" font-size="6.1" font-weight="700" fill="#64748b">10mΩ</text>
          <text x="448" y="188" text-anchor="end" font-size="6.1" font-weight="700" fill="#64748b">1mΩ</text>
          <!-- Impedance Curve with prominent Package-Die Anti-Resonance Peak ~85 MHz -->
          <path d="M 456 184 Q 492 178 514 166 Q 536 172 562 114 Q 588 168 626 176 L 682 154" fill="none" stroke="#db2777" stroke-width="2.5"/>
          <circle cx="562" cy="114" r="4" fill="#db2777" stroke="#ffffff" stroke-width="1"/>
          <text x="572" y="116" font-size="6.9" font-weight="900" fill="#be185d">反共振ピーク f_res (85MHz)</text>
          <text x="492" y="186" font-size="6.0" font-weight="700" fill="#64748b">PCB</text>
          <text x="636" y="186" font-size="6.0" font-weight="700" fill="#0284c7">On-Die MIM</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"実装アーキテクチャ","100% デジタル","標準セルのみで配置可","#db2777")}
          ${l(562,219,136,73,"実機PIデバッグ","Z_PDN(f) 自動掃引","OS稼働中/BSPDN直下観測","#2563eb")}

          ${m(242,290,242,300,82,319,1,"バーニアTDC ピコ秒波形サンプラ","2系統遅延線の時間差Δτ=1.5psで外部プローブ不能な1次ドループを生録","#db2777")}
          ${m(558,292,558,300,386,319,2,"合成di/dt負荷による反共振ピーク同定","パッケージLとダイCの共振f_resを特定しクロック/電源ゲーティングを最適化","#d97706")}
        `,cards:[{label:"構造・メカニズム",line1:"標準デジタルセルのリングVCO＋2系統バーニア遅延線TDC(Δτ<2ps)＋合成di/dt電流負荷",line2:"パッケージ内部のローカルVDD 1次/2次ドループ波形と共振インピーダンスZ_PDN(f)を実測"},{label:"撮影・画質への恩恵",line1:"8K録画・AF・NPU同時起動時の最悪電源共振を特定し電源/クロックゲーティングを精密制御",line2:"外部計測不可能な2nm BSPDN直下の電源品質を保証しフリーズやノイズ画質劣化を防止"},{label:"実機・学会諸元",line1:"IEEE JSSC / ISSCC Power Delivery Monitor (PDM) 全デジタル構成・スキャン/OS稼働時対応",line2:"バーニアTDCピコ秒時間分解能・50–250 MHz パッケージ共振ピーク自動検出＆SRAMトレース内蔵"}]});case"xv2_cozrta_magnetic_fivr_inductor":return o({badge:"X2-93",zone:"beol",nodeTag:"CMOS FIVR · CoZrTaB / 4nm AlN",title:"BEOL薄膜磁性インダクタ「積層CoZrTa(CZTB)/4nm AlN 閉磁路FIVRインダクタアレイ」",analogy:"基板上の大きなコイルを積層ナノ磁性フィルムへ圧縮し、空芯比51倍の電力変換密度を生むオンチップ磁心",metric:"127–290 nH/mm² · 97.8%",scaleLabel:"100–200 MHz · Q=15–30 · k=0.89",accent:"#b45309",accentSoft:"#fef3c7",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="342" cy="186" r="42"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: Detailed Foundry Cross-Section of Laminated CoZrTaB/4nm AlN + Finger-Patterned Closure Vias -->
          <rect x="64" y="78" width="336" height="214" rx="9" fill="#ffffff" stroke="#fbbf24" stroke-width="1.3"/>
          <rect x="64" y="78" width="336" height="21" rx="9" fill="#fef3c7"/>
          <rect x="64" y="89" width="336" height="10" fill="#fef3c7"/>
          <text x="232" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">積層CoZrTaB/4nm AlN 閉磁路ソレノイド断面 ＆ フィンガー型磁性ビア</text>

          <!-- Top 5-Layer Laminated CoZrTaB / 4nm AlN Soft-Magnetic Yoke -->
          <rect x="78" y="114" width="218" height="24" rx="3" fill="url(#${e}_si)"/>
          ${[119,124,129,134].map(t=>`<line x1="81" y1="${t}" x2="293" y2="${t}" stroke="#38bdf8" stroke-width="1.2"/>`).join("")}
          <text x="187" y="110" text-anchor="middle" font-size="6.9" font-weight="900" fill="#1e293b">上部 5層積層 CoZrTaB / 4nm AlN ヨーク（渦電流遮断）</text>

          <!-- Finger-Patterned CZTB Magnetic Closure Vias (+30% GHz Q-Factor!) -->
          <rect x="78" y="138" width="16" height="66" fill="url(#${e}_si)"/>
          <line x1="86" y1="142" x2="86" y2="200" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4 2"/>
          <rect x="280" y="138" width="16" height="66" fill="url(#${e}_si)"/>
          <line x1="288" y1="142" x2="288" y2="200" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4 2"/>

          <!-- Thick 5μm Electroplated Cu Helical Windings with Current ⊙ / ⊗ & Closed B-Flux Arrows -->
          ${[0,1,2,3].map(t=>{const i=104+t*44;return`
              <rect x="${i}" y="146" width="32" height="50" rx="4" fill="url(#${e}_cu)" stroke="#7c2d12" stroke-width="1.1"/>
              <circle cx="${i+16}" cy="171" r="7.5" fill="#fffbeb" stroke="#7c2d12" stroke-width="1"/>
              ${t%2===0?`<circle cx="${i+16}" cy="171" r="2.6" fill="#7c2d12"/>`:`<path d="M ${i+12} 167 L ${i+20} 175 M ${i+20} 167 L ${i+12} 175" stroke="#7c2d12" stroke-width="1.4"/>`}
            `}).join("")}

          <!-- Closed Magnetic Flux Loop (B-field dashed cyan/gold circuit around Cu windings) -->
          <rect x="86" y="126" width="202" height="90" rx="8" fill="none" stroke="#fde047" stroke-width="1.6" stroke-dasharray="6 3"/>
          <line x1="168" y1="126" x2="206" y2="126" stroke="#fde047" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
          <line x1="206" y1="216" x2="168" y2="216" stroke="#fde047" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>

          <!-- Bottom 5-Layer Laminated CoZrTaB / 4nm AlN Yoke -->
          <rect x="78" y="204" width="218" height="24" rx="3" fill="url(#${e}_si)"/>
          ${[209,214,219,224].map(t=>`<line x1="81" y1="${t}" x2="293" y2="${t}" stroke="#38bdf8" stroke-width="1.2"/>`).join("")}
          <text x="187" y="241" text-anchor="middle" font-size="6.9" font-weight="900" fill="#92400e">フィンガー分割磁性ビア（GHz Q値 +30%）＋ 閉磁路Bループ</text>
          <rect x="76" y="249" width="222" height="32" rx="5" fill="#fef3c7" stroke="#d97706"/>
          <text x="187" y="262" text-anchor="middle" font-size="7.1" font-weight="900" fill="#78350f">空芯比 51× 密度 (L利得 最大9.1×)</text>
          <text x="187" y="274.5" text-anchor="middle" font-size="6.6" font-weight="800" fill="#92400e">5μm厚Cu 39巻 · 高さ150μm · k = 0.5–0.89</text>

          <!-- Circular Microscope Loupe: Hard-Axis Anisotropic Domain Rotation (No Domain-Wall Hysteresis!) -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="342" cy="186" r="42" fill="#0f172a"/>
            <!-- Easy-axis parallel magnetic spins rotating coherently under RF H_rf field -->
            ${[-20,-6,8,22].map(t=>`
              <line x1="312" y1="${186+t}" x2="368" y2="${186+t}" stroke="#38bdf8" stroke-width="1.2" opacity="0.45"/>
              <line x1="322" y1="${186+t}" x2="358" y2="${186+t-7}" stroke="#fde047" stroke-width="1.7" marker-end="url(#${e}_arr_gold)"/>
            `).join("")}
            <text x="342" y="156" text-anchor="middle" font-size="6.2" font-weight="900" fill="#38bdf8">H_rf 困難軸励磁</text>
            <text x="342" y="220" text-anchor="middle" font-size="6.0" font-weight="900" fill="#fde047">磁壁損失ゼロ!</text>
          </g>
          ${p(342,186,42,"困難軸スピン回転","#b45309")}

          <!-- RIGHT TOP PANEL: L-Density & Quality Factor Q vs Frequency Plot (10 MHz - 1 GHz) -->
          <rect x="408" y="78" width="290" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="553" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">周波数 vs インダクタンス密度 ＆ Q値（100–200 MHz帯域）</text>
          <line x1="444" y1="104" x2="444" y2="190" stroke="#475569" stroke-width="1.1"/>
          <line x1="444" y1="190" x2="684" y2="190" stroke="#475569" stroke-width="1.1"/>
          ${["10M","50M","100M","200M","500M","1GHz"].map((t,i)=>`
            <line x1="${452+i*44}" y1="104" x2="${452+i*44}" y2="190" stroke="#f1f5f9" stroke-width="0.8"/>
            <text x="${452+i*44}" y="201" text-anchor="middle" font-size="6.1" font-weight="700" fill="#475569">${t}</text>
          `).join("")}
          <!-- Air-core flat low line -->
          <line x1="446" y1="184" x2="682" y2="184" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="486" y="181" font-size="6.3" font-weight="800" fill="#64748b">空芯 (~5 nH/mm²)</text>
          <!-- Laminated CZTB/AlN L-density flat plateau -->
          <path d="M 446 118 L 584 118 Q 624 120 656 144 L 680 166" fill="none" stroke="#b45309" stroke-width="2.5"/>
          <text x="518" y="114" text-anchor="middle" font-size="6.9" font-weight="900" fill="#b45309">CZTB/AlN: 127–290 nH/mm²</text>
          <!-- Q-factor bell curve peaking 100-200 MHz -->
          <path d="M 446 176 Q 510 144 558 128 Q 604 134 654 176" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="562" cy="128" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1"/>
          <text x="562" y="144" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0369a1">Q = 15–30</text>
          <text x="564" y="209.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#059669">FIVR 1.8V→0.9V · 効率 96.0–97.8% · L/R_DC=323 nH/Ω · &lt;100ns DVFS</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(408,219,141,73,"L密度 & 電流密度","127–290 nH/mm²",">11 A/mm² · HF 3500nH記録","#b45309")}
          ${l(557,219,141,73,"ピーク変換効率 η","96.0–97.8%","L/R_DC = 323 nH/Ω","#059669")}

          ${m(187,290,187,300,82,319,1,"積層CoZrTaB / 4nm AlN ＋ 磁性ビア","4nm絶縁層とフィンガー分割ビアで200MHz帯の渦電流損を徹底抑制","#b45309")}
          ${m(553,292,553,300,386,319,2,"多相結合FIVR (<100ns独立DVFS)","NPU/ISP/CPU各コアへ最適電圧を瞬間供給し撮影と待機の電池寿命を延伸","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"異方性軟磁性CoZrTaB(CZTB)と4nm AlN絶縁膜を多層積層＋フィンガー磁性ビアで閉磁路化",line2:"困難軸スピン回転と厚膜Cuソレノイド巻線で100–200MHz帯の高Q(15–30)と空芯比51倍密度を実現"},{label:"撮影・画質への恩恵",line1:"基板外の大型コイルをチップ上へ統合し100ns未満の超高速コア別DVFS省電力制御を実現",line2:"96.0–97.8%の高効率変換により8K動画やAI処理中の発熱とバッテリー消費を劇的低減"},{label:"実機・学会諸元",line1:"モノリシックCMOS薄膜磁性FIVR実証（127–290 nH/mm²・L/R_DC = 323 nH/Ω・最大9.1×L利得）",line2:"電流密度 >11 A/mm²・結合係数 k = 0.5–0.89・フィンガー磁性ビアでGHz帯Q値 +30%向上"}]});case"xv2_sic_single_crystal_interposer":return o({badge:"X2-94",zone:"pkg35d",nodeTag:"TSMC 2026 · 4H-SiC Interposer",title:"TSMC 2026「単結晶4H-SiC 超高熱伝導・高剛性・光電統合インターポーザ」",analogy:"銅より速く熱を逃がしシリコンの2.6倍硬い宝石級基板で、巨大3Dチップの反り・熱・高圧電源・光配線を一挙制圧",metric:"~490 W/m·K · 410 GPa",scaleLabel:"3.3× Si THERMAL · 2.6× STIFF",accent:"#0d9488",accentSoft:"#f0fdfa",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="354" cy="190" r="36"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: 3-in-1 Multi-Physics 4H-SiC Interposer Cross-Section + 4H ABCB Stacking Loupe -->
          <rect x="64" y="78" width="338" height="214" rx="9" fill="#ffffff" stroke="#5eead4" stroke-width="1.3"/>
          <rect x="64" y="78" width="338" height="21" rx="9" fill="#f0fdfa"/>
          <rect x="64" y="89" width="338" height="10" fill="#f0fdfa"/>
          <text x="233" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#115e59">熱・電力・光 三位一体 4H-SiC インターポーザ断面 ＆ レーザTSCV貫通構造</text>

          <!-- Top Chiplets: 2nm XR2 SoC + 8-Hi HBM4 Tower + HV-IVR + Optical Engine -->
          <rect x="74" y="114" width="66" height="32" rx="3" fill="url(#${e}_blue)"/>
          <text x="107" y="128" text-anchor="middle" font-size="7.0" font-weight="900" fill="#ffffff">2nm SoC</text>
          <text x="107" y="139" text-anchor="middle" font-size="6.0" font-weight="700" fill="#fde047">高熱流束源</text>

          <!-- 8-Hi Discrete HBM4 Tower -->
          ${Array.from({length:8},(t,i)=>`<rect x="148" y="${142-i*4.2}" width="54" height="3.2" rx="0.8" fill="${i===0?"#0f172a":"#eab308"}" stroke="#78350f" stroke-width="0.4"/>`).join("")}
          <text x="175" y="109" text-anchor="middle" font-size="6.6" font-weight="900" fill="#92400e">8-Hi HBM4</text>

          <!-- HV-IVR & Optical Engine -->
          <rect x="210" y="120" width="44" height="26" rx="3" fill="url(#${e}_hfo2)"/>
          <text x="232" y="135" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">HV-IVR</text>
          <rect x="260" y="120" width="44" height="26" rx="3" fill="url(#${e}_laser)"/>
          <text x="282" y="135" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">CPO光</text>

          <!-- Fine 2/2 μm RDL Routing Layer + Micro-bumps -->
          <rect x="74" y="150" width="230" height="12" rx="2" fill="url(#${e}_cu)"/>
          <text x="189" y="158.5" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">2/2 μm 微細RDL再配線 ＋ ハイブリッド接合</text>

          <!-- Main Single-Crystal 4H-SiC Interposer Slab with Laser-Drilled TSCVs + Lateral Heat Spread Arrows -->
          <rect x="74" y="164" width="230" height="72" rx="4" fill="url(#${e}_emerald)" stroke="#0f766e" stroke-width="1.2"/>
          <!-- 4 Laser-Drilled TSCVs with Annular SiO2 Isolation Liners -->
          ${[94,152,224,280].map(t=>`
            <rect x="${t-7}" y="164" width="14" height="72" fill="#e0f2fe"/>
            <rect x="${t-4}" y="164" width="8" height="72" fill="url(#${e}_cu)"/>
          `).join("")}
          <!-- Lateral 490 W/mK Heat Spreading Arrows (Faster than Copper!) -->
          <line x1="112" y1="184" x2="210" y2="184" stroke="#fde047" stroke-width="2.2" marker-end="url(#${e}_arr_gold)"/>
          <line x1="112" y1="204" x2="186" y2="204" stroke="#fde047" stroke-width="1.8" marker-end="url(#${e}_arr_gold)"/>
          <rect x="116" y="168" width="102" height="13" rx="3" fill="#064e3b" fill-opacity="0.88"/>
          <text x="167" y="177" text-anchor="middle" font-size="6.6" font-weight="900" fill="#fde047">水平放熱 490 W/m·K!</text>
          <!-- Optical Waveguide Core inside Transparent SiC -->
          <line x1="234" y1="220" x2="298" y2="220" stroke="#f472b6" stroke-width="2.6" marker-end="url(#${e}_arr_pink)"/>
          <text x="258" y="213" text-anchor="middle" font-size="6.0" font-weight="900" fill="#fbcfe8">低損失光導波</text>

          <!-- Bottom Package Substrate + C4 Bumps -->
          ${Array.from({length:10},(t,i)=>`<circle cx="${86+i*23}" cy="242" r="4.5" fill="url(#${e}_ru)"/>`).join("")}
          <rect x="74" y="248" width="230" height="16" rx="3" fill="#334155"/>
          <text x="189" y="259" text-anchor="middle" font-size="6.8" font-weight="800" fill="#e2e8f0">大型ABFパッケージ基板（反り激減：410–450 GPa高剛性）</text>
          <text x="189" y="278" text-anchor="middle" font-size="6.7" font-weight="900" fill="#0f766e">レーザ貫通TSCV＋SiO₂ライナで熱・高耐圧電源(2.8MV/cm)・光を単一基板化</text>

          <!-- Circular Crystal Loupe: 4H-SiC Hexagonal ABCB Stacking Polytype -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="354" cy="190" r="36" fill="#0f172a"/>
            ${[{y:166,lbl:"A",off:0},{y:180,lbl:"B",off:7},{y:194,lbl:"C",off:14},{y:208,lbl:"B",off:7}].map((t,i)=>`
              <line x1="330" y1="${t.y}" x2="378" y2="${t.y}" stroke="#14b8a6" stroke-width="1" opacity="0.6"/>
              <circle cx="${338+t.off}" cy="${t.y}" r="4.0" fill="#14b8a6" stroke="#ffffff" stroke-width="0.6"/>
              <circle cx="${358+t.off*.5}" cy="${t.y}" r="3.0" fill="#fde047"/>
              <text x="325" y="${t.y+2.3}" font-size="6.0" font-weight="900" fill="#5eead4">${t.lbl}</text>
              ${i<3?`<line x1="${338+t.off}" y1="${t.y}" x2="${338+[7,14,7][i]}" y2="${t.y+14}" stroke="#5eead4" stroke-width="1.2"/>`:""}
            `).join("")}
            <text x="354" y="220" text-anchor="middle" font-size="5.6" font-weight="900" fill="#fde047">4H-SiC 強共有結合</text>
          </g>
          ${p(354,190,36,"4H-SiC ABCB","#0d9488")}

          <!-- RIGHT TOP PANEL: Multi-Physics Benchmark (Si vs Glass vs Single-Crystal 4H-SiC) -->
          <rect x="410" y="78" width="288" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="554" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">インターポーザ材料3大物性比較：Si vs ガラス vs 4H-SiC</text>
          ${[{lbl:"熱伝導 κ (W/m·K)",bars:[{n:"Si",v:"148",w:48,c:"#94a3b8"},{n:"4H-SiC",v:"490 (3.3×!)",w:158,c:"#0d9488"}]},{lbl:"ヤング率 E (GPa)",bars:[{n:"Si",v:"165",w:58,c:"#94a3b8"},{n:"4H-SiC",v:"410–450 (2.6×!)",w:146,c:"#0284c7"}]},{lbl:"破壊電界 (MV/cm)",bars:[{n:"Si",v:"0.3",w:18,c:"#94a3b8"},{n:"4H-SiC",v:"2.8 (9.3×!)",w:156,c:"#7c3aed"}]}].map((t,i)=>`
            <text x="418" y="${111+i*34}" font-size="6.9" font-weight="900" fill="#0f172a">${t.lbl}</text>
            <rect x="418" y="${114+i*34}" width="${t.bars[0].w}" height="9" rx="2" fill="${t.bars[0].c}"/>
            <text x="${422+t.bars[0].w}" y="${121+i*34}" font-size="6.2" font-weight="800" fill="#475569">${t.bars[0].n}: ${t.bars[0].v}</text>
            <rect x="418" y="${125+i*34}" width="${t.bars[1].w}" height="11" rx="2.5" fill="${t.bars[1].c}"/>
            <text x="${423+t.bars[1].w}" y="${133+i*34}" font-size="6.6" font-weight="900" fill="${t.bars[1].c}">${t.bars[1].v}</text>
          `).join("")}

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(410,219,140,73,"銅(400)超え熱拡散","~490 W/m·K","HBM4/光素子への熱干渉遮断","#0d9488")}
          ${l(558,219,140,73,"超大型反り抑制","410–450 GPa","9.5×レチクル平坦維持","#0284c7")}

          ${m(189,290,189,300,82,319,1,"銅を上回る単結晶4H-SiC横方向放熱","基板自体がヒートスプレッダとなりSoCの熱からHBM4・光変調器を隔離","#0d9488")}
          ${m(554,292,554,300,386,319,2,"2.8 MV/cm高耐圧＋光透過の3機能統合","HV-IVR電源とCPO光導波路を単一SiCインターポーザへ直接集積","#7c3aed")}
        `,cards:[{label:"構造・メカニズム",line1:"シリコンに替わり単結晶4H-SiCとレーザ貫通TSCVを採用した次世代3機能統合インターポーザ",line2:"銅を超える約490 W/m·Kの熱伝導率と410–450 GPaの高剛性で巨大3Dパッケージ反りを制圧"},{label:"撮影・画質への恩恵",line1:"発熱の激しいAI/ISPチップレットから隣接する熱敏感な8-Hi HBM4や光素子への熱漏れを遮断",line2:"極低反りと高耐圧により長時間撮影の温度サイクル下でも微細ハイブリッド接合の信頼性を保護"},{label:"実機・2026学会諸元",line1:"TSMC 2026先端パッケージ探索戦略（9.5×レチクル次世代CoWoS・HV-IVR/CPO統合）",line2:"熱伝導率 ~370–490 W/m·K (Si比 3.3×)・ヤング率 410–450 GPa (2.6×)・破壊電界 2.8 MV/cm"}]});case"xv2_tsmc_copos_panel_packaging":return o({badge:"X2-95",zone:"pkg35d",nodeTag:"TSMC 2026 · CoPoS 310mm",title:"TSMC CoPoS（Chip-on-Panel-on-Substrate）「310×310 mm 角型パネルレベルRDL」",analogy:"丸いウェハ外周の無駄な切り落としを無くし、18インチ相当の角型パネルへ大型パッケージを隙間なく敷き詰める革命",metric:"310×310 mm · 96,100 mm²",scaleLabel:"TTV ≤2μm · Ra<0.5nm · 128-CMP",accent:"#4f46e5",accentSoft:"#eef2ff",art:e=>`
          <!-- LEFT PANEL: Geometric Ø300mm Wafer Waste vs 310x310mm Chamfered CoPoS Panel + Stack Cross-Section -->
          <rect x="64" y="78" width="342" height="214" rx="9" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.3"/>
          <rect x="64" y="78" width="342" height="21" rx="9" fill="#eef2ff"/>
          <rect x="64" y="89" width="342" height="10" fill="#eef2ff"/>
          <text x="235" y="92.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#3730a3">丸型Ø300mmウェハ(CoWoS) vs 角型310×310mmパネル(CoPoS) 取得面積比較</text>

          <!-- Left Circle: Ø300 mm Wafer with Red Hatched Edge Waste -->
          <circle cx="144" cy="166" r="56" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
          <circle cx="144" cy="166" r="56" fill="url(#${e}_hatch)"/>
          ${[0,1].map(t=>[0,1].map(i=>`
            <rect x="${109+i*36}" y="${133+t*34}" width="33" height="31" rx="2.5" fill="url(#${e}_ru)" stroke="#334155" stroke-width="0.9"/>
          `).join("")).join("")}
          <text x="144" y="233" text-anchor="middle" font-size="6.9" font-weight="900" fill="#b91c1c">× Ø300mm円盤 (70,685 mm²)</text>
          <text x="144" y="243" text-anchor="middle" font-size="6.3" font-weight="700" fill="#7f1d1d">外周デッド域大 → 大型4個のみ</text>

          <!-- Transition Arrow -->
          <line x1="205" y1="166" x2="232" y2="166" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#${e}_arr_blue)"/>
          <text x="218" y="159" text-anchor="middle" font-size="6.3" font-weight="900" fill="#4f46e5">+36%</text>

          <!-- Right Square: 310x310mm Chamfered-Corner CoPoS Panel (438mm diag = 18" ingot) -->
          <polygon points="246,108 352,108 360,116 360,216 352,224 246,224 238,216 238,116" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
          ${[0,1,2].map(t=>[0,1,2].map(i=>`
            <rect x="${244+i*37}" y="${114+t*35}" width="34" height="32" rx="2" fill="url(#${e}_blue)"/>
            <rect x="${247+i*37}" y="${118+t*35}" width="15" height="24" rx="1" fill="url(#${e}_cyan)"/>
            <rect x="${264+i*37}" y="${118+t*35}" width="10" height="10" rx="1" fill="url(#${e}_gold)"/>
            <rect x="${264+i*37}" y="${132+t*35}" width="10" height="10" rx="1" fill="url(#${e}_gold)"/>
          `).join("")).join("")}
          <text x="299" y="233" text-anchor="middle" font-size="6.9" font-weight="900" fill="#047857">○ 310×310mm角型 (96,100 mm²)</text>
          <text x="299" y="243" text-anchor="middle" font-size="6.3" font-weight="800" fill="#065f46">4辺面取りEFEM · 9個高密度取得!</text>

          <!-- Bottom Mini Cross-Section: 128-Zone Dynamic CMP + Si3N4 Stress-Comp + Glass Core TGV -->
          <rect x="74" y="250" width="322" height="34" rx="5" fill="#0f172a" stroke="#6366f1"/>
          <rect x="82" y="255" width="306" height="8" rx="1.5" fill="url(#${e}_cu)"/>
          <text x="235" y="261.5" text-anchor="middle" font-size="6.0" font-weight="900" fill="#ffffff">128ゾーン動的圧力CMP (±3% · TTV ≤ 2 μm · Ra &lt; 0.5 nm RMS) ＋ 2/2 μm RDL</text>
          <rect x="82" y="265" width="306" height="9" rx="1.5" fill="url(#${e}_glass)" stroke="#6366f1"/>
          <text x="235" y="272" text-anchor="middle" font-size="6.0" font-weight="900" fill="#1e1b4b">400–800 μm ガラスコア(TGV) ＋ 裏面 Si₃N₄ 応力補償膜 (反り ≤ 75 μm)</text>

          <!-- RIGHT TOP PANEL: TSMC CoPoS Scaling Roadmap (2026 Pilot -> 2028 HVM -> 2030 510x515mm) -->
          <rect x="414" y="78" width="284" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="556" y="93" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0f172a">TSMC CoPoS 量産ロードマップ ＆ 帯域拡張カーブ</text>
          <line x1="444" y1="106" x2="444" y2="188" stroke="#475569" stroke-width="1.1"/>
          <line x1="444" y1="188" x2="684" y2="188" stroke="#475569" stroke-width="1.1"/>
          <!-- Roadmap Milestones as Ascending Bar + Bandwidth Curve -->
          ${[{x:462,yr:"2026 試作",sz:"310×310",bw:"歩留68%",h:36,c:"#818cf8"},{x:540,yr:"2028 量産",sz:"310×310",bw:"15 TB/s",h:58,c:"#4f46e5"},{x:618,yr:"2030 次世代",sz:"510×515",bw:"30 TB/s!",h:78,c:"#059669"}].map(t=>`
            <rect x="${t.x}" y="${188-t.h}" width="54" height="${t.h}" rx="4" fill="${t.c}"/>
            <text x="${t.x+27}" y="${184-t.h}" text-anchor="middle" font-size="6.8" font-weight="900" fill="${t.c}">${t.bw}</text>
            <text x="${t.x+27}" y="198" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0f172a">${t.yr}</text>
            <text x="${t.x+27}" y="178" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff">${t.sz}</text>
          `).join("")}
          <text x="564" y="209" text-anchor="middle" font-size="6.3" font-weight="800" fill="#3730a3">4× Rubin級SoC+12 HBM4 (2028) → 9-Reticle+36 HBM4E (2030)</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(414,219,138,73,"パネル平面度 / 粗さ","TTV ≤ 2 μm","Ra < 0.5 nm · 反り ≤ 75μm","#4f46e5")}
          ${l(560,219,138,73,"大型ダイ有効取得","最大 2.0× 増",'18"相当角型インゴット切出',"#059669")}

          ${m(235,290,235,300,82,319,1,"128ゾーンCMP ＋ Si₃N₄反り補償ガラスコア","310mm角型の巨大反りを75μm以下へ抑え2/2μm微細RDL歩留りを確立","#4f46e5")}
          ${m(556,292,556,300,386,319,2,"310×310mm → 510×515mm パネル拡張","大型マルチレチクル実装コストを劇減させ先端3.5D実装をカメラSoCへ波及","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"円形Ø300mmウェハから角型310×310mm(96,100mm²・対角438mm)へ移行するTSMC CoPoS",line2:"128ゾーン動的圧力CMP(TTV≤2μm・Ra<0.5nm)とSi₃N₄応力補償ガラスコアで2/2μm RDLを統合"},{label:"撮影・画質への恩恵",line1:"BIONZ XR2＋AIチップレット＋HBM4の超大型マルチダイ実装コストと供給制約を根本解消",line2:"外周ロス撲滅により大型パッケージ有効取得数を最大2倍へ引き上げ先端3.5D実装を普及"},{label:"実機・2026学会諸元",line1:"TSMC 2026年パイロット(歩留68%)→2028年量産(13–15 TB/s)→510×515mm(9レチクル・36 HBM4E)",line2:"面積 96,100 mm²(300mm比+36%)・Siインターポーザ100–200μm/ガラスコア400–800μm・反り≤75μm"}]});default:return null}}function k(n,e,t,i,f,a,x,d,s,y){const c=f-11,$=f+2,w=301,b=a-9;return`
    <g>
      <polyline points="${n},${e} ${n},${w} ${c},${w} ${c},${b}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="${n},${e} ${n},${w} ${c},${w} ${c},${b}" fill="none" stroke="${y}" stroke-width="1.35" stroke-dasharray="3 2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${n}" cy="${e}" r="3.0" fill="${y}" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="${c}" cy="${a}" r="8.4" fill="${y}" stroke="#ffffff" stroke-width="1.4"/>
      <text x="${c}" y="${a+3.2}" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">${x}</text>
      <text x="${$}" y="${a-1.2}" font-size="9.0" font-weight="800" fill="#0f172a">${g(d)}</text>
      <text x="${$}" y="${a+10.6}" font-size="7.5" font-weight="600" fill="#475569">${g(s)}</text>
    </g>`}function X(n){switch(n){case"xv2_tfln_400g_pockels_modulator":return o({badge:"X2-96",zone:"pkg35d",nodeTag:"OFC 2026 · TFLN 400G/512G",title:"OFC 2026「60°傾斜TFLNリッジ導波路 ＆ 容量装荷CL-TWE 400G/512Gポッケルス光変調器」",analogy:"シリコン光変調の壁(75GHz)を超え、電界で結晶の屈折率を直線的に瞬間変調する220GHz級無歪み光シャッター",metric:"0.77 dB @110GHz · 512G",scaleLabel:"60° 1μm×200nm · VπL 1.08V·cm",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- LEFT PANEL TOP: True 60°-Slanted Etched Trapezoidal TFLN Ridge Waveguide SEM Cross-Section -->
          <rect x="64" y="78" width="346" height="106" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.25"/>
          <text x="237" y="92" text-anchor="middle" font-size="8.2" font-weight="800" fill="#e0f2fe">SEM横断面：X-Cut LNOI 60°傾斜リッジ導波路 ＋ 1.4μm Au CL-TWE電極</text>

          <!-- 600nm SiO2 Upper Cladding + 4.7um BOX Oxide -->
          <rect x="76" y="102" width="322" height="46" fill="#1e293b"/>
          <rect x="76" y="148" width="322" height="18" fill="#334155"/>
          <text x="237" y="160" text-anchor="middle" font-size="6.6" font-weight="800" fill="#cbd5e1">4.7 μm BOX SiO₂ 埋込酸化膜 / 高抵抗Si基板</text>
          <!-- Thin-Film LiNbO3 Slab + Two 60°-Slanted Trapezoidal 1um x 200nm Ridges -->
          <rect x="76" y="139" width="322" height="9" fill="url(#${e}_cyan)" opacity="0.85"/>
          <polygon points="154,139 162,123 182,123 190,139" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
          <polygon points="284,139 292,123 312,123 320,139" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
          <!-- Glowing TE0 Optical Mode Ovals inside both 60° ridges -->
          <ellipse cx="172" cy="133" rx="9" ry="5" fill="#fde047" opacity="0.9"/>
          <ellipse cx="302" cy="133" rx="9" ry="5" fill="#fde047" opacity="0.9"/>

          <!-- 1.4um Electroplated Au GSG CL-TWE Electrodes flanking the G=5-6um gaps -->
          <rect x="86" y="108" width="54" height="28" rx="2" fill="url(#${e}_gold)"/>
          <text x="113" y="125" text-anchor="middle" font-size="7.4" font-weight="900" fill="#0f172a">GND</text>
          <rect x="206" y="108" width="62" height="28" rx="2" fill="url(#${e}_cu)"/>
          <text x="237" y="125" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">SIG (1.4μm)</text>
          <rect x="334" y="108" width="54" height="28" rx="2" fill="url(#${e}_gold)"/>
          <text x="361" y="125" text-anchor="middle" font-size="7.4" font-weight="900" fill="#0f172a">GND</text>

          <!-- Push-Pull Horizontal Pockels Electric Field Arrows (E_z pointing opposite through left/right ridges!) -->
          <line x1="204" y1="131" x2="144" y2="131" stroke="#f43f5e" stroke-width="1.6" marker-end="url(#${e}_arr_red)"/>
          <line x1="270" y1="131" x2="330" y2="131" stroke="#f43f5e" stroke-width="1.6" marker-end="url(#${e}_arr_red)"/>
          <text x="172" y="116" text-anchor="middle" font-size="6.4" font-weight="900" fill="#fca5a5">← E_z (+Δn)</text>
          <text x="302" y="116" text-anchor="middle" font-size="6.4" font-weight="900" fill="#fca5a5">E_z (−Δn) →</text>
          <text x="237" y="177" text-anchor="middle" font-size="6.6" font-weight="800" fill="#38bdf8">60°側壁 1μm×200nm リッジ · ギャップ G=5–6μm · 600nm SiO₂クラッド · n_RF = n_opt</text>

          <!-- LEFT PANEL BOTTOM: Top-Down Push-Pull MZI + Periodic Capacitive T-Rail Stubs + 50Ω TaN Load -->
          <rect x="64" y="190" width="346" height="102" rx="9" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.2"/>
          <text x="237" y="203" text-anchor="middle" font-size="8.0" font-weight="800" fill="#0369a1">上面レイアウト：1×2 MMI/PSR ＋ 周期TレールCL-TWE ＋ 50Ω TaN終端</text>
          <!-- GSG Bars + 10 Periodic Capacitive T-Stubs -->
          <rect x="130" y="210" width="204" height="12" rx="2" fill="url(#${e}_gold)"/>
          <rect x="130" y="238" width="204" height="13" rx="2" fill="url(#${e}_cu)"/>
          <rect x="130" y="267" width="204" height="12" rx="2" fill="url(#${e}_gold)"/>
          ${Array.from({length:10},(t,i)=>{const f=138+i*20;return`
              <rect x="${f}" y="222" width="4" height="7" fill="#d97706"/>
              <rect x="${f-3}" y="227" width="10" height="3" fill="#eab308"/>
              <rect x="${f}" y="232" width="4" height="6" fill="#ea580c"/>
              <rect x="${f}" y="251" width="4" height="6" fill="#ea580c"/>
              <rect x="${f-3}" y="255" width="10" height="3" fill="#eab308"/>
              <rect x="${f}" y="260" width="4" height="7" fill="#d97706"/>
            `}).join("")}
          <!-- MZI Optical Waveguides + MMI Splitter/Combiner + 50-Ohm Load -->
          <path d="M 74 244 L 106 244 L 130 231 L 334 231 L 358 244 L 398 244" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <path d="M 106 244 L 130 258 L 334 258 L 358 244" fill="none" stroke="#06b6d4" stroke-width="2.6"/>
          <rect x="94" y="236" width="22" height="16" rx="2" fill="#0f172a"/><text x="105" y="246.5" text-anchor="middle" font-size="5.6" font-weight="900" fill="#38bdf8">MMI</text>
          <rect x="348" y="236" width="22" height="16" rx="2" fill="#0f172a"/><text x="359" y="246.5" text-anchor="middle" font-size="5.6" font-weight="900" fill="#38bdf8">MMI</text>
          <rect x="336" y="210" width="14" height="69" rx="2" fill="#dc2626"/><text x="343" y="247" text-anchor="middle" font-size="5.5" font-weight="900" fill="#fff" transform="rotate(-90 343 247)">50Ω TaN</text>
          <text x="84" y="236" text-anchor="middle" font-size="6.2" font-weight="900" fill="#0369a1">CW光</text>
          <text x="388" y="236" text-anchor="middle" font-size="6.2" font-weight="900" fill="#dc2626">512G</text>
          <text x="237" y="288" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0369a1">自由キャリア吸収 0 · チャープ 0 · 電気光学係数 r₃₃ = 30.8 pm/V</text>

          <!-- RIGHT TOP PANEL: 4-Level 400G/512G PAM4 Open Optical Eye Diagram + EO S21 Bandwidth Plot -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#0b1120" stroke="#0284c7" stroke-width="1.2"/>
          <text x="558" y="92" text-anchor="middle" font-size="8.0" font-weight="800" fill="#e0f2fe">400G/512G PAM4 光アイ開口 ＆ EO S21 帯域特性</text>

          <!-- Left Half: Authentic 4-Level PAM4 Eye Diagram (3 crisp vertically stacked open eyes!) -->
          <rect x="426" y="100" width="124" height="94" rx="5" fill="#020617" stroke="#334155"/>
          ${[112,134,156,178].map((t,i)=>`
            <line x1="432" y1="${t}" x2="544" y2="${t}" stroke="#1e293b" stroke-width="0.8"/>
            <text x="541" y="${t+2.5}" text-anchor="end" font-size="5.8" font-weight="800" fill="#94a3b8">${["11","10","01","00"][i]}</text>
          `).join("")}
          <!-- PAM4 Eye Traces spanning 2 UI -->
          ${["M 432 112 C 452 112 464 134 484 134 C 504 134 516 112 536 112","M 432 134 C 452 134 464 112 484 112 C 504 112 516 134 536 134","M 432 134 C 452 134 464 156 484 156 C 504 156 516 134 536 134","M 432 156 C 452 156 464 134 484 134 C 504 134 516 156 536 156","M 432 156 C 452 156 464 178 484 178 C 504 178 516 156 536 156","M 432 178 C 452 178 464 156 484 156 C 504 156 516 178 536 178","M 432 112 C 454 112 464 178 484 178 C 504 178 516 112 536 112","M 432 178 C 454 178 464 112 484 112 C 504 112 516 178 536 178"].map(t=>`<path d="${t}" fill="none" stroke="#38bdf8" stroke-width="1.35" opacity="0.82"/>`).join("")}
          <text x="488" y="205" text-anchor="middle" font-size="6.4" font-weight="900" fill="#38bdf8">PAM4 3段アイ鮮明開口</text>

          <!-- Right Half: EO S21 Roll-off Plot (0.77 dB @ 110 GHz -> 220 GHz extrapolated!) -->
          <rect x="556" y="100" width="134" height="94" rx="5" fill="#0f172a" stroke="#334155"/>
          <line x1="568" y1="146" x2="684" y2="146" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3 2"/>
          <text x="571" y="142" font-size="5.8" font-weight="800" fill="#94a3b8">−3dB</text>
          <!-- Si PN curve falling off at ~75 GHz -->
          <path d="M 568 112 C 588 114 604 134 618 184" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="572" y="176" font-size="6.0" font-weight="800" fill="#f87171">Si PN (~75G)</text>
          <!-- TFLN CL-TWE curve: only 0.77 dB drop at 110 GHz -> 220 GHz 3dB! -->
          <path d="M 568 112 C 606 113 640 120 682 146" fill="none" stroke="#34d399" stroke-width="2.4"/>
          <circle cx="628" cy="120" r="3.2" fill="#fde047" stroke="#0f172a"/>
          <text x="628" y="112" text-anchor="middle" font-size="6.1" font-weight="900" fill="#fde047">0.77dB@110G</text>
          <text x="682" y="160" text-anchor="end" font-size="6.2" font-weight="900" fill="#34d399">外挿220GHz!</text>
          <text x="624" y="205" text-anchor="middle" font-size="6.4" font-weight="800" fill="#34d399">EO S21 帯域 vs Si限界</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"EO S21 減衰 & 帯域","0.77dB @110G","外挿3dB帯域 220 GHz!","#0284c7")}
          ${l(562,219,136,73,"駆動効率 Vπ·L & 速度","1.08–1.33 V·cm","400G / 512G DP-TFLN","#059669")}

          ${k(237,290,237,300,82,319,1,"60°傾斜リッジ＋周期容量装荷CL-TWE","1.4μm Au Tレールで群速度整合し0.77dB@110GHzを実現","#0284c7")}
          ${k(558,292,558,300,386,319,2,"純粋ポッケルス線形変調 (400G/512G)","自由キャリア損失ゼロで200GBaud PAM4の3段アイを開口","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"X-cut LNOIに60°傾斜1μm×200nmリッジ導波路と1.4μm Au容量装荷CL-TWEを統合",line2:"1×2 MMI/PSR・EO等化器・50Ω TaN終端により光波とRF群速度を完全一致させ220GHz級動作"},{label:"撮影・画質への恩恵",line1:"非圧縮16bit RAW 8K/120p級の大容量データを外部レコーダーやAI演算器へ超低遅延光伝送",line2:"Vπ·L 1.08–1.33 V·cmの低振幅駆動と無チャープ線形変調で光I/Oの電力効率を飛躍向上"},{label:"実機・2026学会諸元",line1:"OFC 2026 / Nov 2025実証（110 GHzで僅か0.77 dB減衰・外挿3dB帯域 220 GHz）",line2:"400G/レーン・512 Gb/s/λ DP-TFLN対応・G=5–6μmギャップ・600nm SiO₂クラッド"}]});case"xv2_inp_on_si_cwdfb_laser_pic":return o({badge:"X2-97",zone:"pkg35d",nodeTag:"OFC 2026 · OpenLight PH18DA",title:"OFC 2026「InP-on-Si 直接接合CW-DFBレーザー集積PIC ＆ 99GHz 400G差動駆動EML」",analogy:"発光できないシリコン導波路へ直接遷移InP量子井戸を常温直接接合し、チップ自身が単色発光する光集積回路",metric:"1.6T / 3.2T DR8 PIC",scaleLabel:"350nm MQW · 99GHz · >50dB",accent:"#dc2626",accentSoft:"#fef2f2",art:e=>`
          <!-- LEFT PANEL: Full Longitudinal Heterogeneous InP-on-Si CW-DFB -> Adiabatic Taper -> 400G DD-EML -> V-Groove -->
          <rect x="64" y="78" width="352" height="214" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/>
          <rect x="64" y="78" width="352" height="21" rx="9" fill="#fef2f2"/>
          <rect x="64" y="89" width="352" height="10" fill="#fef2f2"/>
          <text x="240" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">III-V/Si 異種直接接合断面：CW-DFBレーザー → 断熱テーパ → 差動EML → V溝</text>

          <!-- Direct-Bonded 350nm AlGaInAs/InGaAsP MQW PIN Mesa Stack -->
          <rect x="82" y="108" width="138" height="11" rx="2" fill="url(#${e}_gold)"/>
          <text x="151" y="116" text-anchor="middle" font-size="6.4" font-weight="900" fill="#0f172a">Au p側アノード (H⁺プロトン閉じ込め)</text>
          <rect x="82" y="119" width="138" height="14" fill="#be123c"/>
          <text x="151" y="129" text-anchor="middle" font-size="6.5" font-weight="900" fill="#ffffff">p-InP クラッドリブ</text>
          <!-- 5-Layer Active MQW Quantum Wells Stripes! -->
          <rect x="82" y="133" width="138" height="16" fill="#fef08a" stroke="#dc2626" stroke-width="0.9"/>
          ${[136,140,144,147].map(t=>`<line x1="84" y1="${t}" x2="218" y2="${t}" stroke="#dc2626" stroke-width="1.2"/>`).join("")}
          <text x="151" y="144" text-anchor="middle" font-size="6.2" font-weight="900" fill="#7f1d1d">350nm AlGaInAs MQW発光層</text>
          <rect x="82" y="149" width="138" height="12" fill="#9f1239"/>
          <text x="151" y="158" text-anchor="middle" font-size="6.3" font-weight="800" fill="#ffe4e6">n-InP 接合層 (RT直接接合+300°C 2h)</text>

          <!-- Adiabatic III-V-to-Si Inverted Taper Horn -->
          <polygon points="220,133 266,161 220,161" fill="url(#${e}_sige)"/>
          <text x="244" y="122" text-anchor="middle" font-size="6.1" font-weight="900" fill="#be123c">断熱テーパ</text>
          <text x="244" y="131" text-anchor="middle" font-size="5.5" font-weight="800" fill="#475569">光結合</text>

          <!-- SOI Silicon Waveguide with λ/4 Phase-Shifted Bragg Grating (center phase defect highlighted!) -->
          <rect x="74" y="162" width="332" height="22" rx="2" fill="url(#${e}_cyan)"/>
          ${Array.from({length:12},(t,i)=>`<rect x="${86+i*10+(i>=6?5:0)}" y="162" width="5" height="6" fill="#0f172a"/>`).join("")}
          <rect x="145" y="161" width="6" height="8" fill="#fde047"/>
          <text x="176" y="179" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">Si導波路 ＋ λ/4 Bragg格子 (200–353nm)</text>

          <!-- Downstream 400G Differential-Drive EML (99 GHz 6-dB, 0.75 Vpp/arm) -->
          <rect x="274" y="118" width="78" height="44" rx="5" fill="url(#${e}_hfo2)" stroke="#4c1d95"/>
          <text x="313" y="134" text-anchor="middle" font-size="7.2" font-weight="900" fill="#ffffff">400G 差動EML</text>
          <text x="313" y="146" text-anchor="middle" font-size="6.4" font-weight="800" fill="#fde047">99 GHz 6-dB</text>
          <text x="313" y="157" text-anchor="middle" font-size="6.2" font-weight="800" fill="#ede9fe">0.75 Vpp/arm</text>
          <!-- Optical Output Beam into Etched Si V-Groove Passive Fiber Array -->
          <line x1="220" y1="173" x2="360" y2="173" stroke="#fde047" stroke-width="2.4" marker-end="url(#${e}_arr_gold)"/>
          <polygon points="362,158 406,158 406,188 362,188 370,173" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>
          <line x1="366" y1="173" x2="404" y2="173" stroke="#ef4444" stroke-width="3.2"/>
          <text x="385" y="153" text-anchor="middle" font-size="6.2" font-weight="900" fill="#334155">Si V溝調心</text>

          <!-- BOX & Si Substrate + Transverse Cross-Section Mini Inset -->
          <rect x="74" y="185" width="332" height="17" fill="url(#${e}_glass)" stroke="#94a3b8"/>
          <text x="240" y="196.5" text-anchor="middle" font-size="6.8" font-weight="800" fill="#0f172a">BOX 埋込酸化膜 ＋ 200/300mm Si量産ウェハー（InP基板は剥離除去済）</text>

          <!-- Bottom 8-Channel LAN-WDM Integration Strip -->
          <rect x="74" y="210" width="332" height="72" rx="6" fill="#0f172a" stroke="#ef4444"/>
          <text x="240" y="224" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fca5a5">8チャネル LAN-WDM 集積PIC（1272.55 – 1310.19 nm Oバンド無分散）</text>
          ${Array.from({length:8},(t,i)=>{const f=86+i*39;return`
              <rect x="${f}" y="232" width="32" height="16" rx="2.5" fill="url(#${e}_sige)"/>
              <text x="${f+16}" y="242.5" text-anchor="middle" font-size="6.0" font-weight="900" fill="#ffffff">λ${i+1}</text>
              <line x1="${f+16}" y1="248" x2="${f+16}" y2="262" stroke="#fde047" stroke-width="1.3"/>
              <rect x="${f}" y="262" width="32" height="12" rx="2" fill="#4f46e5"/>
              <text x="${f+16}" y="270.5" text-anchor="middle" font-size="5.6" font-weight="800" fill="#ffffff">400G</text>
            `}).join("")}

          <!-- RIGHT TOP PANEL: Authentic Optical Spectrum Analyzer (OSA) Trace (SMSR > 50 dB!) -->
          <rect x="424" y="78" width="274" height="134" rx="9" fill="#0b1120" stroke="#dc2626" stroke-width="1.2"/>
          <text x="561" y="92" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fee2e2">光スペクトラムアナライザ実測：DFB単一モード (SMSR &gt;50dB)</text>
          <line x1="454" y1="102" x2="454" y2="188" stroke="#475569" stroke-width="1"/>
          <line x1="454" y1="188" x2="686" y2="188" stroke="#475569" stroke-width="1"/>
          ${[112,138,164,186].map((t,i)=>`
            <line x1="454" y1="${t}" x2="686" y2="${t}" stroke="#1e293b" stroke-width="0.8"/>
            <text x="450" y="${t+2.5}" text-anchor="end" font-size="6.0" font-weight="700" fill="#94a3b8">${["0","-20","-40","-60dB"][i]}</text>
          `).join("")}
          <!-- Noise floor + Bragg stopband + towering single λ/4 mode peak -->
          <path d="M 456 184 L 486 182 L 496 172 L 504 182 L 534 182 L 544 170 L 552 182 L 566 110 L 574 182 L 594 171 L 604 182 L 642 183 L 684 184" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
          <circle cx="566" cy="110" r="3.4" fill="#fde047" stroke="#dc2626"/>
          <!-- SMSR vertical dimension arrow -->
          ${S(592,110,592,171,">50dB","#34d399")}
          <text x="566" y="106" text-anchor="middle" font-size="6.6" font-weight="900" fill="#fde047">λ₀ = 1310 nm</text>
          <text x="646" y="138" text-anchor="middle" font-size="6.5" font-weight="800" fill="#38bdf8">線幅 &lt;100 kHz</text>
          <text x="646" y="150" text-anchor="middle" font-size="6.3" font-weight="700" fill="#cbd5e1">効率 &gt;0.35 W/A</text>
          <text x="570" y="203" text-anchor="middle" font-size="6.4" font-weight="700" fill="#94a3b8">波長 λ (nm) · 外部レーザー調心レスで3.2T DR8高密度化</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(424,219,133,73,"異種接合PIC帯域","1.6T / 3.2T DR8","OpenLight / Tower PH18DA","#dc2626")}
          ${l(565,219,133,73,"400G 差動駆動EML","0.75 Vpp/arm","99 GHz 6-dB · 低消費電力","#7c3aed")}

          ${k(151,290,151,300,82,319,1,"RT直接接合 350nm AlGaInAs MQW + λ/4格子","InP基板剥離後にSi側Bragg格子へ光結合しSMSR>50dB単一波長発振","#dc2626")}
          ${k(561,292,561,300,386,319,2,"99 GHz 400G差動EML ＋ Si V溝パッシブ調心","外付けレーザー結合ロスを撲滅し8ch 3.2T超小型光エンジンを量産","#7c3aed")}
        `,cards:[{label:"構造・メカニズム",line1:"SOI Si導波路上へ350nm AlGaInAs MQWを常温直接接合＋300°CアニールしたCW-DFB PIC",line2:"Si側のλ/4位相シフトBragg格子と断熱テーパで光を移し99GHz 400G差動EML・Si V溝へ直結"},{label:"撮影・画質への恩恵",line1:"外付けレーザー光源や精密光ファイバ調心を廃し、カメラ内部の超小型・低損光バスを実現",line2:"0.75 Vpp/armの極小振幅駆動と1310nm無分散伝送で超高速イメージャー直結リンクを省電力化"},{label:"実機・2026学会諸元",line1:"OFC 2026 (OpenLight / Tower PH18DA 1.6T・3.2T DR8 PIC / Paper Tu3J.6)",line2:"99 GHz 6-dB EO帯域・SMSR >50 dB・スロープ効率 >0.35 W/A・Oバンド8波長対応"}]});case"xv2_4f2_vct_cop_3d_dram":return o({badge:"X2-98",zone:"pkg35d",nodeTag:"ISSCC / IEDM 2026 · 4F² VCT",title:"ISSCC / IEDM 2026「4F² 垂直チャネルVCT / FBC ＆ Cu-Cuウェハー貼合（CoP）3D DRAM」",analogy:"平屋の6F²メモリを縦に起立させ、さらに制御回路を地下階(CoP)へ直結して記憶密度を2倍にする立体高層DRAM",metric:"4F² (−33%) · 85°C 170s",scaleLabel:"41×47.3nm PITCH · Cu-Cu CoP",accent:"#9333ea",accentSoft:"#faf5ff",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="348" cy="182" r="41"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: Authentic TEM Cross-Section of 4F^2 VCT + Shielded BL + Cu-Cu CoP + 6F^2 vs 4F^2 Cell Loupe -->
          <rect x="64" y="78" width="342" height="214" rx="9" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.3"/>
          <rect x="64" y="78" width="342" height="21" rx="9" fill="#faf5ff"/>
          <rect x="64" y="89" width="342" height="10" fill="#faf5ff"/>
          <text x="235" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#6b21a8">4F² 垂直ゲート柱（VCT/FBC）＋ シールドBL ＋ Cu-Cu周辺貼合（CoP）TEM断面</text>

          <!-- Top Common Plate Electrode V_plate -->
          <rect x="74" y="106" width="226" height="11" rx="2" fill="url(#${e}_ru)"/>
          <text x="187" y="114" text-anchor="middle" font-size="6.4" font-weight="900" fill="#0f172a">上部共通プレート電極 V_plate</text>

          <!-- 4 Vertical 4F^2 VCT Columns: Cylindrical TiN/ZrO2/TiN Cap -> GIDL Underlap -> Asymmetric Double-Gate -> Shielded BL -->
          ${[0,1,2,3].map(t=>{const i=100+t*56;return`
              <!-- Cylindrical TiN/ZrO2/TiN Storage Cap (concentric cut!) -->
              <rect x="${i-14}" y="117" width="28" height="36" rx="3" fill="url(#${e}_cyan)" stroke="#0369a1" stroke-width="0.9"/>
              <rect x="${i-8}" y="119" width="16" height="32" rx="1.5" fill="#e0f2fe"/>
              <rect x="${i-4}" y="121" width="8" height="28" rx="1" fill="url(#${e}_gold)"/>
              <!-- GIDL-suppressing Underlap Neck -->
              <rect x="${i-7}" y="153" width="14" height="10" fill="#c4b5fd"/>
              <!-- Vertical Single-Crystal Si Channel Pillar -->
              <rect x="${i-8}" y="163" width="16" height="34" fill="url(#${e}_si)"/>
              <!-- Asymmetric Double-Gate (Front WL + Back-Gate Oxide) -->
              <rect x="${i-18}" y="167" width="10" height="22" rx="1.5" fill="url(#${e}_gold)" stroke="#a16207" stroke-width="0.8"/>
              <rect x="${i+8}" y="167" width="7" height="22" rx="1.5" fill="#9333ea"/>
              <!-- Shielded Bitline Crosstalk Wall between adjacent columns -->
              ${t<3?`<rect x="${i+25}" y="193" width="6" height="16" fill="#475569"/>`:""}
            `}).join("")}
          <rect x="118" y="153" width="138" height="11" rx="3" fill="#ffffff" fill-opacity="0.92" stroke="#c4b5fd" stroke-width="0.7"/>
          <text x="187" y="160.8" text-anchor="middle" font-size="6.0" font-weight="900" fill="#5b21b6">GIDL抑制アンダーラップ</text>
          <rect x="116" y="173" width="142" height="12" rx="3" fill="#0f172a" fill-opacity="0.88" stroke="#fde047" stroke-width="0.7"/>
          <text x="187" y="181.2" text-anchor="middle" font-size="6.1" font-weight="900" fill="#fef08a">非対称二重ゲート柱 (41×47.3nm)</text>

          <!-- Shielded Bitlines + Cu-Cu Direct Wafer-Bonding Hybrid Plane -->
          <rect x="74" y="198" width="226" height="11" fill="url(#${e}_ru)"/>
          <text x="187" y="206" text-anchor="middle" font-size="6.3" font-weight="900" fill="#0f172a">クロストーク遮蔽シールド付ビット線 (BL)</text>
          <rect x="74" y="211" width="226" height="13" fill="#ede9fe" stroke="#9333ea" stroke-width="0.8"/>
          ${Array.from({length:8},(t,i)=>`<rect x="${84+i*28}" y="212" width="14" height="11" rx="1" fill="url(#${e}_cu)"/>`).join("")}
          <rect x="128" y="212.5" width="118" height="10" rx="2.5" fill="#0f172a" fill-opacity="0.84"/>
          <text x="187" y="219.8" text-anchor="middle" font-size="6.0" font-weight="900" fill="#fde047">Cu-Cu ウェハー直接貼合界面</text>

          <!-- Bottom Bonded CoP Peripheral CMOS Sense-Amp & Near-Memory Processing (NMP) Die -->
          <rect x="74" y="226" width="226" height="36" rx="4" fill="url(#${e}_hfo2)"/>
          <text x="187" y="241" text-anchor="middle" font-size="7.4" font-weight="900" fill="#ffffff">貼合周辺回路ダイ (CoP / POC)</text>
          <text x="187" y="254" text-anchor="middle" font-size="6.4" font-weight="700" fill="#f3e8ff">センスアンプ ＋ 近メモリ演算NMP直下統合</text>
          <text x="187" y="278" text-anchor="middle" font-size="6.7" font-weight="900" fill="#6b21a8">ウェハー取得ダイ数 +20%超 (Samsung ISSCC26) · 実効密度 ~2.0×</text>

          <!-- Circular Plan-View Loupe: 6F^2 Planar Cell vs 4F^2 Vertical Pillar Cell (-33% Area!) -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="348" cy="182" r="41" fill="#0f172a"/>
            <!-- 6F^2 dashed rectangle -->
            <rect x="321" y="160" width="54" height="36" fill="none" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 2"/>
            <text x="348" y="156" text-anchor="middle" font-size="5.8" font-weight="900" fill="#fca5a5">従来 6F²</text>
            <!-- 4F^2 compact square (2F x 2F) -->
            <rect x="321" y="160" width="36" height="36" fill="#9333ea" fill-opacity="0.4" stroke="#34d399" stroke-width="1.8"/>
            <circle cx="339" cy="178" r="9.5" fill="#38bdf8" stroke="#fde047" stroke-width="1.5"/>
            <text x="339" y="180.5" text-anchor="middle" font-size="6.3" font-weight="900" fill="#0f172a">4F²</text>
            <text x="348" y="209" text-anchor="middle" font-size="6.2" font-weight="900" fill="#34d399">面積 −33%!</text>
          </g>
          ${p(348,182,41,"上面 6F²→4F²","#9333ea")}

          <!-- RIGHT TOP PANEL: SK hynix IEDM 2026 Paper 11-1 Capacitorless 4F^2 FBC Retention Plot -->
          <rect x="414" y="78" width="284" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="556" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">IEDM 2026 講演11-1：4F²浮遊ボディ(FBC) 驚異のデータ保持時間</text>
          <line x1="448" y1="106" x2="448" y2="188" stroke="#475569" stroke-width="1.1"/>
          <line x1="448" y1="188" x2="684" y2="188" stroke="#475569" stroke-width="1.1"/>
          <!-- Log-scale Retention Bar Comparison -->
          ${[{x:464,lbl:"従来DRAM規格",val:"64 ms",h:14,c:"#94a3b8"},{x:540,lbl:"FBC @ 85°C",val:"170 秒!",h:48,c:"#9333ea"},{x:616,lbl:"FBC @ 25°C",val:"8,000 秒!",h:72,c:"#059669"}].map(t=>`
            <rect x="${t.x}" y="${188-t.h}" width="54" height="${t.h}" rx="4" fill="${t.c}"/>
            <text x="${t.x+27}" y="${183-t.h}" text-anchor="middle" font-size="7.2" font-weight="900" fill="${t.c}">${t.val}</text>
            <text x="${t.x+27}" y="199" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0f172a">${t.lbl}</text>
          `).join("")}
          <text x="566" y="209.5" text-anchor="middle" font-size="6.3" font-weight="800" fill="#6b21a8">対数スケール：非対称二重ゲート＋バックゲート酸化膜でリフレッシュ激減!</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(414,219,138,73,"ISSCC 2026 Samsung","16Gb 4F² VCT","41×47.3nm · ダイ数+20%","#9333ea")}
          ${l(560,219,138,73,"IEDM 2026 SK hynix","85°C 170秒保持","25°C 8,000s (キャパシタ無)","#059669")}

          ${k(187,290,187,300,82,319,1,"4F² 垂直ゲート柱＋シールド付ビット線","平面セルを垂直起立し非対称ゲートとアンダーラップでGIDLリークを激減","#9333ea")}
          ${k(556,292,556,300,386,319,2,"Cu-Cu貼合CoP ＋ 近メモリ演算NMP統合","周辺回路をセル真下へ移し30fps無限連写バッファとAI重み容量を倍増","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"アクセストランジスタを垂直起立した4F² VCT/FBCセルと周辺回路Cu-Cu貼合(CoP)の融合",line2:"シールド付ビット線・非対称二重ゲート・アンダーラップ接合でGIDLリークを極小化"},{label:"撮影・画質への恩恵",line1:"同一フットプリントでDRAM容量を約2倍へ拡張し30fps連写バッファや巨大AIモデルを常駐",line2:"リフレッシュ電力激減と周辺ダイ近メモリ演算(NMP)で8K長時間撮影の電池持ちを延伸"},{label:"実機・2026学会諸元",line1:"Samsung ISSCC 2026 (16Gb 4F² VCT・41×47.3nm・ダイ数+20%超) ＆ SK hynix IEDM 2026",line2:"SK hynix 講演11-1 4F²浮遊ボディ(FBC)は85°C 170秒 / 25°C 8,000秒のデータ保持を実証"}]});case"xv2_ectc26_cow_angle_d_hb_wave":return o({badge:"X2-99",zone:"pkg35d",nodeTag:"IEEE ECTC 2026 · ASE / Shibaura",title:"ECTC 2026「ボンド波面角度(Angle D)制御 ＆ Boschプラズマダイシング 無ボイドCoW接合」",analogy:"保護フィルムを中央から計算された角度で空気を押し出しながら貼り、気泡ゼロ・歩留99%を叩き出す接合力学",metric:"歩留 2.8% → 99%!",scaleLabel:"0.03mm DIE · 102.4μm WARP",accent:"#ea580c",accentSoft:"#fff7ed",art:e=>`
          <!-- LEFT PANEL: Angle A (Trapped Air Voids + Dark CSAM) vs Angle D (Center-to-Edge Gas Expulsion + Clean CSAM) -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#ffffff" stroke="#fdba74" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#fff7ed"/>
          <rect x="64" y="89" width="346" height="10" fill="#fff7ed"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#9a3412">CoWハイブリッド接合力学：Angle A 気泡封込 vs Angle D 完全排気 ＆ CSAM像</text>

          ${h(74,104,152,"Angle A: 多点接触→ボイド",!1)}
          ${h(234,104,166,"Angle D: 波面排気→99%!",!0)}

          <!-- Angle A Side Cross-Section (Flat touch trapping central gas pocket!) -->
          <rect x="82" y="132" width="136" height="14" rx="2" fill="url(#${e}_blue)"/>
          <ellipse cx="150" cy="153" rx="34" ry="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
          <text x="150" y="155.5" text-anchor="middle" font-size="6.4" font-weight="900" fill="#b91c1c">封込ボイド!</text>
          <rect x="82" y="162" width="136" height="16" rx="2" fill="url(#${e}_si)"/>
          ${[94,114,134,166,186,206].map(t=>`<rect x="${t-4}" y="159" width="8" height="4" fill="url(#${e}_cu)"/>`).join("")}

          <!-- Angle A CSAM Ultrasonic Scan Box (blotchy white/red void defects!) -->
          <rect x="92" y="184" width="116" height="44" rx="4" fill="#1e293b" stroke="#dc2626" stroke-width="1.2"/>
          <text x="150" y="194" text-anchor="middle" font-size="6.0" font-weight="800" fill="#fca5a5">CSAM 超音波探傷像 (歩留 2.8%)</text>
          <ellipse cx="132" cy="212" rx="16" ry="9" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
          <ellipse cx="168" cy="209" rx="12" ry="7" fill="#fee2e2" stroke="#ef4444" stroke-width="1.2"/>
          <circle cx="152" cy="218" r="5" fill="#ffffff"/>

          <!-- Angle D Side Cross-Section (Shibaura TFC-6500 Plunger initiating controlled tilt wave expelling air!) -->
          <rect x="306" y="124" width="22" height="12" rx="2" fill="#475569"/>
          <g transform="translate(317, 141) rotate(-9)">
            <rect x="-66" y="-8" width="132" height="12" rx="2" fill="url(#${e}_emerald)"/>
          </g>
          <line x1="296" y1="156" x2="386" y2="152" stroke="#0284c7" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>
          <text x="348" y="160" text-anchor="middle" font-size="6.0" font-weight="900" fill="#0369a1">波面→排気!</text>
          <rect x="248" y="162" width="138" height="16" rx="2" fill="url(#${e}_si)"/>
          ${[260,280,300,320,340,360,376].map(t=>`<rect x="${t-4}" y="159" width="8" height="4" fill="url(#${e}_cu)"/>`).join("")}

          <!-- Angle D CSAM Ultrasonic Scan Box (100% uniform spotless bonding!) -->
          <rect x="256" y="184" width="124" height="44" rx="4" fill="#064e3b" stroke="#10b981" stroke-width="1.3"/>
          <text x="318" y="194" text-anchor="middle" font-size="6.0" font-weight="900" fill="#6ee7b7">CSAM 像：完全無ボイド (95–99%!)</text>
          <rect x="266" y="199" width="104" height="23" rx="2" fill="#0f766e" stroke="#34d399" stroke-width="0.8"/>
          <text x="318" y="213.5" text-anchor="middle" font-size="6.8" font-weight="900" fill="#ecfdf5">6μmピッチ (3μm Cu) 全面密着</text>

          <!-- Bottom Clean Pre-Process Flow: Water-Soluble PL -> Laser Groove -> Bosch Plasma Dicing -> Rinse -->
          <rect x="74" y="238" width="326" height="44" rx="6" fill="#fff7ed" stroke="#ea580c"/>
          <text x="237" y="251" text-anchor="middle" font-size="7.1" font-weight="900" fill="#9a3412">無塵前工程：水溶性保護膜(PL) → レーザ溝 → Boschプラズマダイシング → 純水洗浄</text>
          ${["1. 水溶性PL保護","2. レーザ溝加工","3. Boschプラズマ","4. 無塵0.03mmダイ"].map((t,i)=>`
            <rect x="${80+i*80}" y="257" width="74" height="19" rx="4" fill="${i===2?"#ea580c":"#ffffff"}" stroke="#ea580c" stroke-width="0.9"/>
            <text x="${117+i*80}" y="269.5" text-anchor="middle" font-size="6.1" font-weight="900" fill="${i===2?"#ffffff":"#9a3412"}">${t}</text>
          `).join("")}

          <!-- RIGHT TOP PANEL: Ultra-Thin Die Warpage Tolerance Chart (0.10 / 0.05 / 0.03 mm -> 102.4 um warp!) -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="558" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">極薄ダイ反り量 vs Angle D 無ボイド接合実績 (ASE ECTC26)</text>
          ${[{t:"0.10mm 厚",warp:"反り 14.7 μm",res:"○ 0ボイド",w:28,c:"#f59e0b",inside:!1},{t:"0.05mm 厚",warp:"反り 41.3 μm",res:"○ 2.8%→99%!",w:68,c:"#f97316",inside:!0},{t:"0.03mm 極薄",warp:"反り 102.4 μm!",res:"○ 0ボイド達成!",w:120,c:"#dc2626",inside:!0}].map((t,i)=>`
            <text x="426" y="${120+i*29}" font-size="7.1" font-weight="900" fill="#0f172a">${t.t}</text>
            <rect x="488" y="${108+i*29}" width="${t.w}" height="17" rx="3.5" fill="${t.c}"/>
            <text x="${t.inside?493:493+t.w}" y="${119.5+i*29}" font-size="6.6" font-weight="900" fill="${t.inside?"#ffffff":"#b45309"}">${t.warp}</text>
            <text x="690" y="${119.5+i*29}" text-anchor="end" font-size="7.0" font-weight="900" fill="#047857">${t.res}</text>
          `).join("")}
          <rect x="426" y="194" width="264" height="13" rx="3" fill="#ecfdf5"/>
          <text x="558" y="203" text-anchor="middle" font-size="6.4" font-weight="800" fill="#065f46">SiCN / TEOS / 有機ハイブリッド異種界面すべてで 95–99% CSAM歩留り実証</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"歩留り劇的改善","2.8% → 99%","8×12×0.05mmダイ実証","#ea580c")}
          ${l(562,219,136,73,"高精度ボンダー","1 μm (3σ)","Shibaura TFC-6500制御","#0284c7")}

          ${k(318,290,318,300,82,319,1,"初期接触角 Angle D による単一波面排気","多点接触による気泡封じ込めを防ぎ30μm極薄102μm反りダイも無ボイド化","#ea580c")}
          ${k(558,292,558,300,386,319,2,"Boschプラズマダイシング ＋ 6μmピッチ","機械ブレード屑ゼロの清浄端面と1μm 3σ精度でCoW量産品質を確立","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"Shibaura TFC-6500でCoW接合初期角(Angle D)を精密制御し中央→外周へ界面ガスを完全排出",line2:"水溶性保護膜(PL)＋レーザ溝＋Boschプラズマダイシングで微粒子・再凝固屑を根本遮断"},{label:"撮影・画質への恩恵",line1:"良品チップレットのみを積層するCoW実装の致命傷(界面ボイド)を撲滅し長期品質を保証",line2:"0.03mm極薄ダイの102.4μm大反りでも無ボイド接合し超薄型3DカメラSoCパッケージを実現"},{label:"実機・2026学会諸元",line1:"IEEE 76th ECTC 2026 (ASE発表)・8×12×0.05mmダイでCSAM歩留り 2.8% → 99% 改善",line2:"6μmピッチ(3μm Cuパッド) SiCN/TEOS/有機異種界面で95–99%歩留・精度 1 μm (3σ)"}]});case"xv2_pqc_mlkem_mldsa_clatch_trng":return o({badge:"X2-100",zone:"isp_mem",nodeTag:"NIST FIPS 203/204 · OJCAS 2026",title:"耐量子暗号PQC「ML-KEM/ML-DSA 統合バタフライNTT核 ＆ 38.1 fJ/bit 自動零点C-Latch乱数器」",analogy:"未来の量子計算機でも破れない格子暗号で写真署名を永年保護し、極小電力で完全な熱雑音乱数を生む金庫",metric:"FIPS 203/204 · 38.1 fJ/b",scaleLabel:"162.48 Mb/s TRNG · 6σ AUTO-ZERO",accent:"#ca8a04",accentSoft:"#fefce8",art:e=>`
          <!-- LEFT PANEL: Authentic Cooley-Tukey / Gentleman-Sande Butterfly NTT Signal-Flow Graph + Module-LWE Lattice -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#ffffff" stroke="#fde047" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#fefce8"/>
          <rect x="64" y="89" width="346" height="10" fill="#fefce8"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#854d0e">統合多項式NTTバタフライ演算網（ML-KEM q=3329 / ML-DSA q=8380417共用）</text>

          <!-- Top-Left: Mini 2D Module-LWE Lattice & SVP Shortest Vector Hardness Diagram -->
          <rect x="74" y="106" width="110" height="96" rx="6" fill="#0f172a" stroke="#eab308"/>
          <text x="129" y="118" text-anchor="middle" font-size="6.6" font-weight="900" fill="#fde047">Module-LWE 格子空間</text>
          ${[0,1,2,3].map(t=>[0,1,2,3].map(i=>`
            <circle cx="${90+i*24+t*4}" cy="${130+t*17}" r="2.6" fill="${(t+i)%2===0?"#38bdf8":"#fde047"}"/>
          `).join("")).join("")}
          <line x1="90" y1="181" x2="118" y2="164" stroke="#34d399" stroke-width="1.6" marker-end="url(#${e}_arr_green)"/>
          <line x1="90" y1="181" x2="146" y2="132" stroke="#f43f5e" stroke-width="2.0" marker-end="url(#${e}_arr_red)"/>
          <text x="148" y="195" text-anchor="end" font-size="6.0" font-weight="800" fill="#fca5a5">b = A·s + e (量子解読不能)</text>

          <!-- Top-Right: Authentic Mixed-Radix-4/2 Cooley-Tukey / Gentleman-Sande Butterfly Graph -->
          <rect x="192" y="106" width="208" height="96" rx="6" fill="#fefce8" stroke="#ca8a04"/>
          <text x="296" y="118" text-anchor="middle" font-size="6.8" font-weight="900" fill="#713f12">CT / GS 切替バタフライ (a ± ω·b mod q)</text>
          <!-- 4 Input/Output Lanes with Crossed Butterfly Edges + Modular Multiplier Nodes -->
          ${[132,150,168,186].map((t,i)=>`
            <circle cx="206" cy="${t}" r="3.4" fill="#0284c7"/>
            <text x="199" y="${t+2.5}" text-anchor="end" font-size="5.8" font-weight="900" fill="#0f172a">x${i}</text>
            <circle cx="386" cy="${t}" r="3.4" fill="#059669"/>
          `).join("")}
          <!-- Stage 1 Crosses (0-1, 2-3) -->
          <line x1="206" y1="132" x2="274" y2="132" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="206" y1="132" x2="274" y2="150" stroke="#ca8a04" stroke-width="1.2"/>
          <line x1="206" y1="150" x2="274" y2="132" stroke="#ca8a04" stroke-width="1.2"/>
          <line x1="206" y1="150" x2="274" y2="150" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="206" y1="168" x2="274" y2="168" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="206" y1="168" x2="274" y2="186" stroke="#ca8a04" stroke-width="1.2"/>
          <line x1="206" y1="186" x2="274" y2="168" stroke="#ca8a04" stroke-width="1.2"/>
          <line x1="206" y1="186" x2="274" y2="186" stroke="#0284c7" stroke-width="1.2"/>
          <!-- Twiddle-Factor Montgomery Multiplier Pills -->
          <rect x="274" y="125" width="38" height="68" rx="4" fill="#0f172a" stroke="#eab308"/>
          <text x="293" y="148" text-anchor="middle" font-size="6.4" font-weight="900" fill="#fde047">× ω^k</text>
          <text x="293" y="162" text-anchor="middle" font-size="5.6" font-weight="800" fill="#38bdf8">Barrett</text>
          <text x="293" y="174" text-anchor="middle" font-size="5.6" font-weight="800" fill="#34d399">mod q</text>
          <!-- Stage 2 Crosses (0-2, 1-3) -->
          <line x1="312" y1="132" x2="386" y2="132" stroke="#059669" stroke-width="1.2"/>
          <line x1="312" y1="132" x2="386" y2="168" stroke="#d97706" stroke-width="1.2"/>
          <line x1="312" y1="168" x2="386" y2="132" stroke="#d97706" stroke-width="1.2"/>
          <line x1="312" y1="150" x2="386" y2="186" stroke="#d97706" stroke-width="1.2"/>
          <line x1="312" y1="186" x2="386" y2="150" stroke="#d97706" stroke-width="1.2"/>
          <line x1="312" y1="186" x2="386" y2="186" stroke="#059669" stroke-width="1.2"/>

          <!-- Bottom Flow: SHAKE-256 Keccak-f[1600] + C2PA Quantum-Safe Photo Signing Pipeline -->
          <rect x="74" y="210" width="326" height="72" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="237" y="224" text-anchor="middle" font-size="7.4" font-weight="900" fill="#0f172a">30fps RAW写真 リアルタイム耐量子C2PA署名パイプライン</text>
          ${[{t:"RAW画像ハッシュ",s:"SHAKE-256 XOF",c:"#eff6ff",b:"#2563eb"},{t:"Keccak-f[1600]",s:"5×5スポンジ棄却",c:"#fefce8",b:"#ca8a04"},{t:"UniPAM NTT",s:"ML-DSA(Dilithium)",c:"#ecfdf5",b:"#059669"}].map((t,i)=>`
            <rect x="${82+i*106}" y="232" width="94" height="36" rx="5" fill="${t.c}" stroke="${t.b}"/>
            <text x="${129+i*106}" y="247" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0f172a">${t.t}</text>
            <text x="${129+i*106}" y="260" text-anchor="middle" font-size="6.1" font-weight="700" fill="#475569">${t.s}</text>
            ${i<2?`<line x1="${176+i*106}" y1="250" x2="${186+i*106}" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#${e}_arr_dark)"/>`:""}
          `).join("")}

          <!-- RIGHT TOP PANEL: Authentic Transistor-Level Mismatch Auto-Zeroing C-Latch TRNG Circuit -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>
          <text x="558" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">2026 ミスマッチ自動零点 C-Latch 真性乱数器 (TRNG) 回路</text>

          <!-- Auto-Zeroing Coupling Capacitors + Cross-Coupled Inverter Pair -->
          <rect x="428" y="102" width="160" height="84" rx="6" fill="#ecfdf5" stroke="#059669"/>
          <!-- Left Inverter + C_az1 -->
          <polygon points="444,124 468,136 444,148" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="471" cy="136" r="2.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
          <!-- Coupling Cap C_az1 -->
          <line x1="474" y1="136" x2="492" y2="136" stroke="#059669" stroke-width="1.4"/>
          <line x1="492" y1="127" x2="492" y2="145" stroke="#ca8a04" stroke-width="2.2"/>
          <line x1="498" y1="127" x2="498" y2="145" stroke="#ca8a04" stroke-width="2.2"/>
          <line x1="498" y1="136" x2="520" y2="136" stroke="#059669" stroke-width="1.4"/>
          <text x="495" y="123" text-anchor="middle" font-size="6.0" font-weight="900" fill="#b45309">C_az</text>
          <!-- Right Inverter (flipped feedback!) -->
          <polygon points="564,148 540,160 564,172" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="537" cy="160" r="2.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
          <!-- Coupling Cap C_az2 -->
          <line x1="534" y1="160" x2="514" y2="160" stroke="#059669" stroke-width="1.4"/>
          <line x1="514" y1="151" x2="514" y2="169" stroke="#ca8a04" stroke-width="2.2"/>
          <line x1="508" y1="151" x2="508" y2="169" stroke="#ca8a04" stroke-width="2.2"/>
          <line x1="508" y1="160" x2="438" y2="160" stroke="#059669" stroke-width="1.4"/>
          <!-- Cross-feedback loop wires -->
          <polyline points="438,160 438,136 444,136" fill="none" stroke="#059669" stroke-width="1.3"/>
          <polyline points="520,136 574,136 574,160 564,160" fill="none" stroke="#059669" stroke-width="1.3"/>
          <text x="508" y="114" text-anchor="middle" font-size="6.4" font-weight="900" fill="#065f46">Φ_AZ(6σ自動零点) → Φ_EVAL(熱雑音)</text>
          <text x="508" y="180" text-anchor="middle" font-size="6.0" font-weight="800" fill="#047857">電源ノイズ注入攻撃を容量平衡で無効化</text>

          <!-- 4-bit von Neumann Debiaser + NIST SP800-90B -->
          <line x1="588" y1="144" x2="602" y2="144" stroke="#059669" stroke-width="1.8" marker-end="url(#${e}_arr_green)"/>
          <rect x="606" y="104" width="84" height="80" rx="6" fill="#0f172a" stroke="#38bdf8"/>
          <text x="648" y="122" text-anchor="middle" font-size="6.8" font-weight="900" fill="#38bdf8">4bit</text>
          <text x="648" y="135" text-anchor="middle" font-size="6.8" font-weight="900" fill="#fde047">フォンノイマン</text>
          <text x="648" y="149" text-anchor="middle" font-size="6.2" font-weight="700" fill="#cbd5e1">バイアス除去</text>
          <text x="648" y="166" text-anchor="middle" font-size="6.0" font-weight="800" fill="#34d399">NIST SP800</text>
          <text x="648" y="177" text-anchor="middle" font-size="6.0" font-weight="800" fill="#34d399">-22 / 90B 適合</text>
          <text x="558" y="203" text-anchor="middle" font-size="6.4" font-weight="800" fill="#334155">0.4V〜0.9V 広動作電圧 · 真性エントロピー 0.9999/bit</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"TRNG エネルギー効率","38.1 fJ/bit","@ 0.4V 超省エネ熱雑音","#059669")}
          ${l(562,219,136,73,"乱数スループット","162.48 Mb/s","@ 0.9V 30fps即時鍵生成","#ca8a04")}

          ${k(237,290,237,300,82,319,1,"Mixed-Radix-4/2 統合NTTバタフライ","ML-KEM(鍵交換)とML-DSA(電子署名)の多項式乗算を単一核で共用","#ca8a04")}
          ${k(558,292,558,300,386,319,2,"結合容量C_az 自動零点C-Latch TRNG","6σプロセスばらつきを消去し純粋熱雑音のみで耐量子秘密鍵を生成","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"NIST標準FIPS 203(ML-KEM)＆204(ML-DSA)を単一CT/GSバタフライNTTで処理する耐量子核",line2:"結合容量インバータ自動零点化(6σ耐性)＋4bitフォンノイマン補正のC-Latch TRNGを直結"},{label:"撮影・画質への恩恵",line1:"報道・法執行向けソニーC2PA写真真正性署名を将来の量子コンピュータ解読から永続防衛",line2:"38.1 fJ/bitの極小エネルギー乱数供給により30fps連写の全コマへ遅延ゼロで鍵署名"},{label:"実機・2026学会諸元",line1:"IEEE OJCAS 2025/2026 UniPAM 統合ML-KEM/ML-DSA ＋ 2026 自動零点C-Latch TRNG",line2:"TRNG効率 38.1 fJ/bit (@0.4V)・速度 162.48 Mb/s (@0.9V)・NIST SP800-22/90B完全適合"}]});case"xv2_lfi_optical_bulk_current_mesh":return o({badge:"X2-101",zone:"isp_mem",nodeTag:"ISSCC / IEEE TDMR · LFI Defense",title:"レーザー物理攻撃防御網「286 F²/cell バルク電流センサ(BBICS) ＆ 1サイクル鍵消去」",analogy:"チップ裏から秘密鍵を盗む近赤外レーザー攻撃を、基板全域の光電流センサが1ナノ秒未満で検知し即自爆消去",metric:"286 F²/cell · <1ns検知",scaleLabel:"1064 nm NIR LFI · BULK CURRENT",accent:"#dc2626",accentSoft:"#fef2f2",art:e=>`
          <!-- LEFT PANEL: Silicon Depth Cross-Section + Transistor-Level BBICS Current-Mirror Sensor -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#fef2f2"/>
          <rect x="64" y="89" width="346" height="10" fill="#fef2f2"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">裏面1064nmレーザー攻撃(LFI) 光電キャリア発生 ＆ BBICSカレントミラー検知</text>

          <!-- Top Metal Serpentine Active Anti-Probe Shield + C2PA Crypto Vault -->
          <rect x="74" y="104" width="326" height="11" rx="2" fill="url(#${e}_cu)"/>
          <text x="237" y="112" text-anchor="middle" font-size="6.3" font-weight="900" fill="#ffffff">最上層蛇行アクティブ防探針メッシュ（表面FIB改ざん検知）</text>

          <!-- BBICS Transistor-Level Current-Mirror & Latch Strip monitoring N/P Wells -->
          <rect x="74" y="118" width="326" height="50" rx="5" fill="#0f172a" stroke="#dc2626"/>
          <text x="152" y="131" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fde047">暗号コア (C2PA/PQC秘密鍵レジスタ)</text>
          <rect x="86" y="137" width="132" height="24" rx="3" fill="#1e293b" stroke="#38bdf8"/>
          <text x="152" y="152" text-anchor="middle" font-size="6.8" font-weight="900" fill="#38bdf8">1サイクル セキュアフラッシュ → 0x00</text>
          <!-- Mini BBICS Current-Mirror Schematic Box -->
          <rect x="232" y="123" width="160" height="40" rx="4" fill="#450a0a" stroke="#f87171"/>
          <text x="312" y="134" text-anchor="middle" font-size="6.6" font-weight="900" fill="#fca5a5">286 F²/cell BBICS カレントミラー検知</text>
          <text x="312" y="146" text-anchor="middle" font-size="6.3" font-weight="800" fill="#fde047">I_bulk &gt; I_th → ラッチ即トリップ!</text>
          <text x="312" y="157" text-anchor="middle" font-size="5.9" font-weight="700" fill="#fecaca">M1–M4最小構成 · 時分割で極低待機電力</text>
          <line x1="232" y1="148" x2="220" y2="148" stroke="#fde047" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>

          <!-- Twin P-Well / N-Well Active Layer with Distributed Well-Tap Sensors -->
          <rect x="74" y="170" width="106" height="32" fill="#e2e8f0" stroke="#64748b"/>
          <text x="127" y="189" text-anchor="middle" font-size="6.8" font-weight="800" fill="#334155">正常 P-Well</text>
          <rect x="180" y="170" width="114" height="32" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="237" y="184" text-anchor="middle" font-size="7.0" font-weight="900" fill="#b91c1c">被弾 N/P-Well!</text>
          <text x="237" y="196" text-anchor="middle" font-size="6.3" font-weight="900" fill="#dc2626">I_ph スパイク流出 ↑</text>
          <rect x="294" y="170" width="106" height="32" fill="#e2e8f0" stroke="#64748b"/>
          <text x="347" y="189" text-anchor="middle" font-size="6.8" font-weight="800" fill="#334155">正常 N-Well</text>
          <!-- Upward bulk current arrows into BBICS -->
          <line x1="237" y1="176" x2="237" y2="162" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${e}_arr_red)"/>

          <!-- Transmissive Silicon Substrate + Backside 1064nm NIR Laser Cone + e-/h+ Plasma Funnel -->
          <rect x="74" y="202" width="326" height="38" fill="url(#${e}_ru)"/>
          <text x="128" y="224" text-anchor="middle" font-size="6.8" font-weight="800" fill="#0f172a">Si基板 (1064nm透過)</text>
          <!-- Glowing Laser Cone + Electron-Hole Pairs -->
          <polygon points="237,278 208,200 266,200" fill="url(#${e}_laser)" opacity="0.82"/>
          ${[[228,212],[244,216],[236,226],[226,232],[248,228]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="2.5" fill="#fde047" stroke="#dc2626" stroke-width="0.7"/>`).join("")}
          <text x="342" y="224" text-anchor="middle" font-size="6.4" font-weight="900" fill="#7f1d1d">e⁻/h⁺光電プラズマ</text>
          <!-- Micro-Objective Lens below backside -->
          <ellipse cx="237" cy="276" rx="28" ry="6" fill="url(#${e}_glass)" stroke="#0284c7" stroke-width="1.2"/>
          <text x="338" y="274" text-anchor="middle" font-size="6.8" font-weight="900" fill="#be123c">▲ 裏面 1064nm NIR攻撃</text>

          <!-- RIGHT TOP PANEL: Synchronized Attack-vs-Zeroization High-Speed Timing Waveform (Dark CRT) -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#0b1120" stroke="#dc2626" stroke-width="1.2"/>
          <text x="558" y="92" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fee2e2">LFI検知 → 単一サイクル秘密鍵消去 タイミング波形</text>

          <!-- Trace 1: 1064nm Laser Pulse -->
          <text x="426" y="114" font-size="6.2" font-weight="800" fill="#f472b6">LASER</text>
          <path d="M 464 118 L 510 118 L 516 102 L 534 102 L 540 118 L 686 118" fill="none" stroke="#f43f5e" stroke-width="2"/>
          <!-- Trace 2: Well Bulk Photocurrent I_ph crossing I_th -->
          <text x="426" y="142" font-size="6.2" font-weight="800" fill="#fbbf24">I_bulk</text>
          <line x1="464" y1="136" x2="686" y2="136" stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="3 2"/>
          <text x="684" y="133" text-anchor="end" font-size="5.8" font-weight="800" fill="#94a3b8">I_th 閾値</text>
          <path d="M 464 148 L 514 148 L 524 124 Q 542 132 568 148 L 686 148" fill="none" stroke="#fbbf24" stroke-width="2.1"/>
          <!-- Trace 3: BBICS Alarm Trip (<1ns!) -->
          <text x="426" y="169" font-size="6.2" font-weight="800" fill="#38bdf8">ALARM</text>
          <path d="M 464 174 L 524 174 L 526 158 L 686 158" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <!-- Trace 4: C2PA Key Vault State (Wiped to 0x0000 BEFORE faulty output!) -->
          <text x="426" y="196" font-size="6.2" font-weight="800" fill="#34d399">KEY</text>
          <rect x="464" y="185" width="76" height="14" rx="2" fill="#1e3a8a" stroke="#38bdf8"/>
          <text x="502" y="194.5" text-anchor="middle" font-size="6.0" font-weight="900" fill="#ffffff">C2PA 秘密鍵</text>
          <rect x="542" y="185" width="142" height="14" rx="2" fill="#065f46" stroke="#34d399"/>
          <text x="613" y="194.5" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff">0x0000... (即時ゼロ化完了!)</text>
          <line x1="524" y1="100" x2="524" y2="202" stroke="#fde047" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="598" y="114" text-anchor="middle" font-size="6.4" font-weight="900" fill="#fde047">&lt; 1 ns 異常検知 → 改ざん阻止</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"超小型センサ面積","286 F²/cell","暗号全面へ高密度分散","#dc2626")}
          ${l(562,219,136,73,"多層物理防御","裏面NIR + FIB","TDC IRドロップ検知併用","#059669")}

          ${k(237,290,237,300,82,319,1,"裏面1064nm貫通レーザー光電流検知","Siを透過する近赤外光で生じるウエル基板バウンス電流を局所捕捉","#dc2626")}
          ${k(558,292,558,300,386,319,2,"セキュアフラッシュ 1サイクル鍵消去","フォールト誘発の偽C2PA署名が出力される前に秘密鍵を完全ゼロ化","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"286 F²/cellの極小バルク組込電流センサ(BBICS)を暗号領域ウエル全域に高密度分散配置",line2:"シリコンを透過する1064nm裏面レーザー照射時の光電バルク電流を<1nsでカレントミラー検知"},{label:"撮影・画質への恩恵",line1:"カメラ分解でC2PA秘密鍵を抜き取る物理フォールト攻撃(LFI)をハードウェア層で完全阻止",line2:"異常検知と同時にセキュアフラッシュが1クロックで鍵をゼロ化し報道写真真正性を死守"},{label:"実機・学会諸元",line1:"ISSCC / IEEE TDMR 2024–2026 実証（286 F²/cell 分散BBICS＋セキュアフラッシュ鍵消去）",line2:"時分割監視による極低待機電力・最上層アクティブメッシュ＆TDC電圧降下検知と多層協調"}]});case"xv2_xr2_dynamic_active_framing_eis":return o({badge:"X2-102",zone:"isp_mem",nodeTag:"Sony α7 V / α1 II · BIONZ XR2",title:"BIONZ XR2「ダイナミックアクティブ(+30% EIS) ＆ AI姿勢推定オートフレーミング核」",analogy:"走りながら撮ってもジンバル級の水平を保ち、17関節AI骨格認識でカメラ内カメラマンが被写体を常時追尾",metric:"手ブレ補正 +30%強化",scaleLabel:"7K→4K60p · GYRO + FLOW + AI POSE",accent:"#0284c7",accentSoft:"#e0f2fe",art:e=>`
          <!-- LEFT PANEL: 7K Full-Sensor Overscan Homography + Rolling-Shutter Mesh Warp + 17-Keypoint AI Skeleton -->
          <rect x="64" y="78" width="346" height="214" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/>
          <rect x="64" y="78" width="346" height="21" rx="9" fill="#0c4a6e"/>
          <rect x="64" y="89" width="346" height="10" fill="#0c4a6e"/>
          <text x="237" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#e0f2fe">7K全画素読出余白ホモグラフィ歪み補正 ＋ 密オプティカルフロー ＋ AI骨格追尾</text>

          <!-- Outer 7K Overscan Margin Frame -->
          <rect x="78" y="108" width="318" height="156" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 3"/>
          <text x="86" y="119" font-size="6.4" font-weight="800" fill="#94a3b8">7Kオーバーサンプリング読出面 (動的EISマージン)</text>

          <!-- Curved Rolling-Shutter Warped Perspective Grid showing raw shake compensation -->
          ${[0,1,2,3,4].map(t=>`<path d="M 86 ${128+t*28} Q 237 ${120+t*28+(t-2)*3} 388 ${134+t*28}" fill="none" stroke="#475569" stroke-width="0.9"/>`).join("")}
          ${[0,1,2,3,4,5].map(t=>`<path d="M ${108+t*52} 118 Q ${100+t*52} 186 ${118+t*52} 256" fill="none" stroke="#475569" stroke-width="0.9"/>`).join("")}

          <!-- Dense Golden Optical-Flow Motion Vectors around perimeter -->
          ${[[94,140,118,148],[94,186,120,192],[94,232,118,224],[380,140,356,148],[380,186,354,192],[380,232,356,224]].map(([t,i,f,a])=>`<line x1="${t}" y1="${i}" x2="${f}" y2="${a}" stroke="#fde047" stroke-width="1.6" marker-end="url(#${e}_arr_gold)"/>`).join("")}

          <!-- Floating Dead-Level Stabilized 4K Dynamic Active Output Window -->
          <rect x="134" y="130" width="206" height="114" rx="4" fill="#0284c7" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="237" y="238" text-anchor="middle" font-size="7.0" font-weight="900" fill="#7dd3fc">出力 4K60p フレーム（水平＆被写体位置ロック!）</text>

          <!-- Articulated AI Human Pose Skeleton inside Crimson Framing-Stabilizer Target Reticle -->
          <rect x="196" y="138" width="82" height="86" rx="4" fill="none" stroke="#f43f5e" stroke-width="1.3" stroke-dasharray="6 3"/>
          <!-- Reticle corner ticks -->
          <path d="M 196 150 L 196 138 L 208 138 M 266 138 L 278 138 L 278 150 M 196 212 L 196 224 L 208 224 M 266 224 L 278 224 L 278 212" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
          <!-- Skeleton bones & joints (head, shoulders, elbows, wrists, spine, hips, knees) -->
          <circle cx="237" cy="152" r="7.5" fill="none" stroke="#fde047" stroke-width="1.8"/>
          <line x1="237" y1="160" x2="237" y2="188" stroke="#34d399" stroke-width="2.2"/>
          <line x1="216" y1="166" x2="258" y2="166" stroke="#34d399" stroke-width="2.0"/>
          <line x1="216" y1="166" x2="207" y2="184" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="258" y1="166" x2="268" y2="180" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="237" y1="188" x2="225" y2="216" stroke="#38bdf8" stroke-width="2.0"/>
          <line x1="237" y1="188" x2="250" y2="216" stroke="#38bdf8" stroke-width="2.0"/>
          ${[[237,152],[237,166],[216,166],[258,166],[207,184],[268,180],[237,188],[225,216],[250,216]].map(([t,i])=>`<circle cx="${t}" cy="${i}" r="2.6" fill="#f43f5e" stroke="#ffffff" stroke-width="0.7"/>`).join("")}
          <text x="237" y="280" text-anchor="middle" font-size="6.8" font-weight="800" fill="#fde047">6軸ジャイロ四元数 × 密動きベクトル × AI骨格座標(17関節) リアルタイム融合</text>

          <!-- RIGHT TOP PANEL: Residual Camera-Shake Attenuation Spectrum (0.5–20 Hz Jogging/Walk) -->
          <rect x="418" y="78" width="280" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="558" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">手持ち走行時の残留ブレ振幅スペクトル（IBIS vs Dynamic Active）</text>
          <line x1="450" y1="104" x2="450" y2="188" stroke="#475569" stroke-width="1.1"/>
          <line x1="450" y1="188" x2="686" y2="188" stroke="#475569" stroke-width="1.1"/>
          ${["0.5Hz","2Hz(歩行)","5Hz(走行)","10Hz","20Hz"].map((t,i)=>`
            <line x1="${460+i*54}" y1="104" x2="${460+i*54}" y2="188" stroke="#f1f5f9" stroke-width="0.8"/>
            <text x="${460+i*54}" y="199" text-anchor="middle" font-size="6.1" font-weight="700" fill="#475569">${t}</text>
          `).join("")}
          <!-- Curve 1: IBIS Off (huge shake peak around 2-5 Hz!) -->
          <path d="M 454 148 Q 492 108 534 114 Q 584 128 682 162" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="536" y="111" text-anchor="middle" font-size="6.3" font-weight="800" fill="#64748b">補正OFF (大ブレ)</text>
          <!-- Curve 2: Conventional Active Mode -->
          <path d="M 454 166 Q 504 146 558 148 Q 618 156 682 176" fill="none" stroke="#f59e0b" stroke-width="2.1"/>
          <text x="612" y="140" font-size="6.4" font-weight="800" fill="#b45309">従来アクティブ</text>
          <!-- Curve 3: BIONZ XR2 Dynamic Active (+30% further reduction!) -->
          <path d="M 454 178 Q 512 168 564 170 Q 624 176 682 184" fill="none" stroke="#0284c7" stroke-width="2.8"/>
          ${S(558,148,558,170,"+30%抑制!","#0284c7")}
          <text x="568" y="209.5" text-anchor="middle" font-size="6.3" font-weight="800" fill="#0369a1">Catalyst Browse用高精度ジャイロメタデータ同期記録にも対応</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(418,219,136,73,"手ブレ補正強化","約 +30% 向上","対アクティブ比 (走行安定)","#0284c7")}
          ${l(562,219,136,73,"AIオートフレーミング","被写体構図固定","三脚自動パン/並走追尾","#059669")}

          ${k(237,290,237,300,82,319,1,"ライン毎RS歪み除去 ＋ 密オプティカルフロー","7K全画素余白と6軸ジャイロ四元数で手持ち走行でもジンバル級安定化","#0284c7")}
          ${k(558,292,558,300,386,319,2,"AI骨格推定連動 フレーミング補正","被写体の頭・骨格座標へ4K切出窓を滑らかに追従させ理想構図を維持","#dc2626")}
        `,cards:[{label:"構造・メカニズム",line1:"6軸ジャイロ四元数・ライン毎RS歪み除去・密オプティカルフローを統合する動画ワープ核",line2:"17関節AI姿勢推定座標へ動的4Kクロップ窓を追従させるフレーミング補正＆オートフレーミング内蔵"},{label:"撮影・画質への恩恵",line1:"ジンバル無しの手持ち走り撮りでも従来アクティブ比約+30%強力な極滑らか4K60p動画を実現",line2:"ワンマン三脚収録や並走撮影でもカメラが自動でパン・ズームしプロ並みの構図を自動維持"},{label:"実機・ソニー仕様",line1:"Sony α7 V / α1 II / ZV-E1 / FX2 搭載 BIONZ XR2 専用動画EIS・AI構図エンジン",line2:"7Kオーバーサンプリング4K60p対応・Catalyst Browse向け高精度ジャイロメタデータ同期出力"}]});case"xv2_xr2_var_shutter_lossless_raw":return o({badge:"X2-103",zone:"isp_mem",nodeTag:"Sony α7 V / α1 II · XR2 ISP",title:"BIONZ XR2「高周波フリッカーレス可変シャッター(1/100.3s) ＆ ロスレスRAW／10bit HEIF核」",analogy:"LED看板の高速点滅に0.1刻みでシャッターをピタリ同期して縞を消し、14bit RAWを無劣化で半分へ圧縮",metric:"0.1刻み同期 · RAW −50%",scaleLabel:"T_exp = N·T_PWM · 14bit LOSSLESS",accent:"#16a34a",accentSoft:"#f0fdf4",art:e=>`
          <!-- LEFT PANEL: Authentic High-Frequency LED PWM Phase-Lock Timing & Rolling-Shutter Integration -->
          <rect x="64" y="78" width="332" height="214" rx="9" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/>
          <rect x="64" y="78" width="332" height="21" rx="9" fill="#f0fdf4"/>
          <rect x="64" y="89" width="332" height="10" fill="#f0fdf4"/>
          <text x="230" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#166534">LED高速PWM点滅周期 vs 電子シャッター露光窓 T_exp 位相同期原理</text>

          <!-- Top Dark Timing Oscilloscope: High-Frequency LED PWM Square Wave -->
          <rect x="74" y="104" width="312" height="66" rx="5" fill="#0f172a" stroke="#334155"/>
          <text x="80" y="115" font-size="6.2" font-weight="900" fill="#fde047">LED PWM光源 (f_PWM = 1003 Hz)</text>
          <path d="M 80 135 ${Array.from({length:12},(t,i)=>`L ${80+i*25} 135 L ${80+i*25} 120 L ${94+i*25} 120 L ${94+i*25} 135`).join(" ")} L 380 135" fill="none" stroke="#fde047" stroke-width="1.5"/>
          <!-- Conventional 1/100s non-integer window (red) vs Variable 1/100.3s exact integer window (green)! -->
          <rect x="86" y="140" width="136" height="11" rx="2" fill="#dc2626" fill-opacity="0.6" stroke="#f87171"/>
          <text x="154" y="148" text-anchor="middle" font-size="6.0" font-weight="900" fill="#ffffff">× 1/100s (非整数倍→行毎に光量差!)</text>
          <rect x="80" y="155" width="150" height="11" rx="2" fill="#16a34a" fill-opacity="0.7" stroke="#4ade80"/>
          <text x="155" y="163" text-anchor="middle" font-size="6.0" font-weight="900" fill="#ffffff">○ 1/100.3s = N × T_PWM (全行同一光量!)</text>
          <text x="378" y="163" text-anchor="end" font-size="6.1" font-weight="900" fill="#34d399">μs精度自動同調</text>

          <!-- Side-by-Side Visual Banding Result Comparison -->
          ${h(74,177,150,"1/100s: 黒縞バンディング",!1)}
          ${h(234,177,152,"1/100.3s: 縞完全消去!",!0)}

          <!-- Banded LED Stadium Frame -->
          <rect x="78" y="203" width="142" height="58" rx="4" fill="#cbd5e1" stroke="#64748b"/>
          ${[208,222,236,250].map(t=>`<rect x="78" y="${t}" width="142" height="7" fill="#0f172a" opacity="0.76"/>`).join("")}
          <text x="149" y="274" text-anchor="middle" font-size="6.6" font-weight="800" fill="#b91c1c">数kHz LEDビジョンで明暗縞が発生</text>

          <!-- Uniform Clean LED Stadium Frame -->
          <rect x="238" y="203" width="144" height="58" rx="4" fill="url(#${e}_glass)" stroke="#16a34a" stroke-width="1.5"/>
          <text x="310" y="229" text-anchor="middle" font-size="8.0" font-weight="900" fill="#14532d">完全均一露光!</text>
          <text x="310" y="244" text-anchor="middle" font-size="6.6" font-weight="800" fill="#047857">サイレント電子シャッター無縞</text>
          <text x="310" y="274" text-anchor="middle" font-size="6.6" font-weight="900" fill="#047857">0.1刻み可変シャッター(1/64.2s等)</text>

          <!-- RIGHT TOP PANEL: Bit-Exact 14-bit Lossless RAW (L/M/S) Predictor + Residual Distribution + Golomb-Rice -->
          <rect x="404" y="78" width="294" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="551" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">完全可逆14bit RAW圧縮（L/M/S）＆ 10bit 4:2:2 HEIF 処理核</text>

          <!-- Mini RGGB Bayer 2x2 Grid -> 2D Causal Predictor -> Laplacian Residual Peak -> Golomb-Rice -->
          <rect x="414" y="106" width="18" height="18" fill="#ef4444"/><text x="423" y="118" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fff">R</text>
          <rect x="432" y="106" width="18" height="18" fill="#22c55e"/><text x="441" y="118" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fff">G</text>
          <rect x="414" y="124" width="18" height="18" fill="#22c55e"/><text x="423" y="136" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fff">G</text>
          <rect x="432" y="124" width="18" height="18" fill="#0ea5e9"/><text x="441" y="136" text-anchor="middle" font-size="7.0" font-weight="900" fill="#fff">B</text>
          <text x="432" y="154" text-anchor="middle" font-size="6.1" font-weight="800" fill="#334155">14bit Bayer</text>

          <line x1="452" y1="124" x2="466" y2="124" stroke="#334155" stroke-width="1.5" marker-end="url(#${e}_arr_dark)"/>
          <!-- 2D Spatial Predictor + Laplacian Residual Histogram -->
          <rect x="468" y="104" width="108" height="58" rx="5" fill="#eff6ff" stroke="#2563eb"/>
          <text x="522" y="115" text-anchor="middle" font-size="6.4" font-weight="900" fill="#1e40af">2D空間予測 e=x−(N+W)/2</text>
          <!-- Sharp Laplacian zero-centered peak -->
          <path d="M 476 156 Q 508 154 522 122 Q 536 154 568 156" fill="#38bdf8" fill-opacity="0.35" stroke="#0284c7" stroke-width="1.8"/>
          <text x="522" y="154" text-anchor="middle" font-size="6.0" font-weight="900" fill="#0369a1">残差0集中分布</text>

          <line x1="576" y1="133" x2="590" y2="133" stroke="#334155" stroke-width="1.5" marker-end="url(#${e}_arr_dark)"/>
          <!-- Adaptive Golomb-Rice Bit-Exact Encoder -->
          <rect x="592" y="104" width="96" height="58" rx="5" fill="#dcfce7" stroke="#16a34a"/>
          <text x="640" y="119" text-anchor="middle" font-size="6.8" font-weight="900" fill="#166534">適応ゴロム・ライス</text>
          <text x="640" y="132" text-anchor="middle" font-size="6.5" font-weight="900" fill="#b45309">完全可逆 (誤差 0)</text>
          <text x="640" y="145" text-anchor="middle" font-size="6.6" font-weight="900" fill="#047857">容量 −45〜50%!</text>
          <text x="640" y="156" text-anchor="middle" font-size="5.9" font-weight="800" fill="#334155">L / M / S 30fps並列</text>

          <!-- Bottom Strip inside Right Top Panel: 10-bit HEIF + 16-Shot Pixel-Shift -->
          <rect x="414" y="170" width="274" height="34" rx="5" fill="#faf5ff" stroke="#7c3aed"/>
          <text x="551" y="184" text-anchor="middle" font-size="7.0" font-weight="900" fill="#5b21b6">10bit 4:2:2 HEIF (10億色・JPEG比1/2容量) ＆ 16枚ピクセルシフト同期</text>
          <text x="551" y="197" text-anchor="middle" font-size="6.3" font-weight="700" fill="#475569">IBIS 0.5px精密シフトと連写タイミングを直結し最大240MP合成を支援</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(404,219,143,73,"高周波フリッカーレス","0.1刻み同期","1/100.3s等 LED縞ゼロ","#16a34a")}
          ${l(555,219,143,73,"完全可逆RAW圧縮","−45〜50% 容量","画質劣化0 · 連写数倍増","#d97706")}

          ${k(230,290,230,300,82,319,1,"LED PWM整数倍位相同期シャッター","露光時間T_expをLED点滅周期の厳密整数倍へ合わせ電子シャッター縞を根絶","#16a34a")}
          ${k(551,292,551,300,386,319,2,"2D空間予測＋ゴロム・ライス完全可逆核","14bit RAWをビット誤差ゼロで半減圧縮しバッファ詰まりと容量を同時解決","#d97706")}
        `,cards:[{label:"構造・メカニズム",line1:"数kHz LED光源のPWM周期を解析し0.1刻み(1/100.3s等)で厳密同期する可変シャッター制御核",line2:"14bit Bayer 2D空間予測＋適応ゴロム・ライス完全可逆RAW圧縮＆10bit 4:2:2 HEIF符号化器"},{label:"撮影・画質への恩恵",line1:"LEDビジョン背景のスポーツ・コンサートでもサイレント電子シャッターの黒縞を完全回避",line2:"画質劣化ゼロでRAWサイズを約半分へ圧縮し30fps連写継続枚数の倍増とカード節約を両立"},{label:"実機・ソニー仕様",line1:"Sony α7 V / α1 II / α7R V 搭載 高周波フリッカーレス撮影＋ロスレス圧縮RAW (L/M/S)",line2:"10bit HEIF (4:2:2/4:2:0) ハードウェア出力・4/16枚ピクセルシフトマルチ撮影同期内蔵"}]});case"xv2_aln_phonon_thermal_dielectric":return o({badge:"X2-104",zone:"bspdn_cool",nodeTag:"Stanford AFM 2025 · IEDM 2025",title:"Stanford AFM 2025「<200°C c軸[0001]配向 柱状AlNフォノン導熱絶縁膜 (92–150 W/m·K)」",analogy:"電気は6.2eVの壁で完全遮断しつつ、熱(フォノン)だけは従来SiO₂の100倍の速さで縦に逃がす魔法の柱状結晶膜",metric:"92–150 W/m·K (100×)",scaleLabel:"20–30nm GRAIN · TBC 300MW/m²K",accent:"#0891b2",accentSoft:"#ecfeff",defsExtra:e=>`
          <clipPath id="${e}_loupe"><circle cx="352" cy="186" r="40"/></clipPath>
        `,art:e=>`
          <!-- LEFT PANEL: TEM Columnar Grain Cross-Section (Amorphous SiO2 Trap vs Type-II [0001] AlN + Wurtzite Loupe) -->
          <rect x="64" y="78" width="342" height="214" rx="9" fill="#ffffff" stroke="#67e8f9" stroke-width="1.3"/>
          <rect x="64" y="78" width="342" height="21" rx="9" fill="#ecfeff"/>
          <rect x="64" y="89" width="342" height="10" fill="#ecfeff"/>
          <text x="235" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#155e75">3D-IC 層間絶縁膜 TEM断面：非晶質SiO₂熱封込 vs c軸[0001]柱状AlNフォノン高速路</text>

          ${h(74,104,100,"SiO₂: 1.4 W/mK",!1)}
          ${h(180,104,128,"Type-II AlN: ~150!",!0)}

          <!-- Left Slice: Amorphous SiO2 Thermal Trap with Bouncing Red Phonon Paths -->
          <rect x="76" y="130" width="96" height="14" fill="url(#${e}_si)"/>
          <rect x="76" y="144" width="96" height="84" fill="#fef2f2" stroke="#dc2626"/>
          <!-- Chaotic bounced phonon zigzag -->
          <polyline points="94,222 108,198 88,186 122,174 102,162 138,182 124,208" fill="none" stroke="#dc2626" stroke-width="1.7"/>
          <polyline points="146,222 136,196 160,180 144,158" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="124" y="156" text-anchor="middle" font-size="6.4" font-weight="900" fill="#991b1b">非晶質SiO₂ 散乱蓄熱</text>
          <rect x="76" y="228" width="96" height="18" fill="url(#${e}_heat)"/>
          <text x="124" y="240" text-anchor="middle" font-size="6.6" font-weight="900" fill="#ffffff">GAA 過熱ホットスポット</text>

          <!-- Center Slice: Type-II Columnar 20-30nm [0001] AlN Grains + 14nm SiO2 TBC Interface + CVD Diamond Cap -->
          <rect x="182" y="130" width="124" height="14" fill="url(#${e}_glass)" stroke="#0891b2"/>
          <text x="244" y="140" text-anchor="middle" font-size="6.3" font-weight="900" fill="#0e7490">CVDダイヤモンド拡散層</text>
          <rect x="182" y="144" width="124" height="74" fill="#ecfeff" stroke="#0891b2"/>
          <!-- 5 Tall Columnar 20-30nm [0001] AlN Grains + Straight Upward Ballistic Phonon Vectors! -->
          ${[0,1,2,3,4].map(t=>`
            <rect x="${187+t*23.5}" y="146" width="20" height="70" rx="2" fill="url(#${e}_cyan)" opacity="0.88" stroke="#0369a1" stroke-width="0.6"/>
            <line x1="${197+t*23.5}" y1="212" x2="${197+t*23.5}" y2="152" stroke="#fde047" stroke-width="1.8" marker-end="url(#${e}_arr_gold)"/>
          `).join("")}
          <!-- 14nm amorphous SiO2 interface (TBC 150-300 MW/m^2K) -->
          <rect x="182" y="218" width="124" height="10" fill="#c4b5fd"/>
          <text x="244" y="225.5" text-anchor="middle" font-size="5.8" font-weight="900" fill="#3b0764">14nm SiO₂ (TBC 150–300MW/m²K)</text>
          <rect x="182" y="228" width="124" height="18" fill="url(#${e}_emerald)"/>
          <text x="244" y="240" text-anchor="middle" font-size="6.6" font-weight="900" fill="#ffffff">低温冷却された3D GAA層!</text>

          <text x="190" y="264" text-anchor="middle" font-size="6.9" font-weight="900" fill="#0e7490">E_g = 6.2 eV (完全電気絶縁) × [0001]フォノン縦貫通</text>
          <text x="190" y="276" text-anchor="middle" font-size="6.4" font-weight="700" fill="#475569">酸素不純物 O &lt; 5% · 反応性DCスパッタ &lt;200°C成膜 (BEOL適合)</text>

          <!-- Circular Crystal Loupe: Hexagonal Wurtzite Al-N [0001] c-Axis Crystal Cell -->
          <g clip-path="url(#${e}_loupe)">
            <circle cx="352" cy="186" r="40" fill="#0f172a"/>
            <!-- Hexagonal prism wireframe + vertical [0001] c-axis arrow -->
            <polygon points="352,156 374,166 374,194 352,204 330,194 330,166" fill="#0891b2" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.3"/>
            <line x1="352" y1="156" x2="352" y2="204" stroke="#fde047" stroke-width="2" marker-end="url(#${e}_arr_gold)"/>
            ${[[352,156],[374,166],[330,166],[352,180],[374,194],[330,194],[352,204]].map(([t,i],f)=>`<circle cx="${t}" cy="${i}" r="${f%2===0?4.2:3.2}" fill="${f%2===0?"#38bdf8":"#fde047"}"/>`).join("")}
            <text x="352" y="218" text-anchor="middle" font-size="6.2" font-weight="900" fill="#fde047">[0001] c軸配向</text>
          </g>
          ${p(352,186,40,"ウルツ鉱 AlN結晶","#0891b2")}

          <!-- RIGHT TOP PANEL: Authentic XRD (0002) Rocking Curve (2θ = 35.95°) & TDTR Type-I vs Type-II Plot -->
          <rect x="414" y="78" width="284" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="556" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">XRD (0002) 結晶配向ピーク (2θ=35.95°) ＆ TDTR実測熱伝導</text>
          <line x1="448" y1="104" x2="448" y2="188" stroke="#475569" stroke-width="1.1"/>
          <line x1="448" y1="188" x2="684" y2="188" stroke="#475569" stroke-width="1.1"/>
          <!-- Broad weak Type-I peak (O > 5%, κ < 25 W/mK) -->
          <path d="M 454 185 Q 520 184 558 168 Q 596 184 676 185" fill="#fee2e2" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="454" y="156" font-size="6.3" font-weight="800" fill="#b91c1c">Type-I (O&gt;5%): &lt;25 W/m·K</text>
          <!-- Razor-sharp towering Type-II (0002) peak at 2θ = 35.95°! -->
          <path d="M 454 186 L 544 184 Q 554 178 560 110 Q 566 178 576 184 L 676 186" fill="#06b6d4" fill-opacity="0.28" stroke="#0891b2" stroke-width="2.6"/>
          <circle cx="560" cy="110" r="3.6" fill="#0891b2" stroke="#ffffff" stroke-width="1"/>
          <text x="628" y="118" text-anchor="middle" font-size="6.9" font-weight="900" fill="#0e7490">Type-II AlN (O&lt;5%)</text>
          <text x="628" y="130" text-anchor="middle" font-size="6.8" font-weight="900" fill="#059669">κ_⊥ = 92±20 → 150 W/m·K</text>
          <text x="628" y="142" text-anchor="middle" font-size="6.2" font-weight="700" fill="#475569">ピコ秒TDTR実測 (sub-300nm)</text>
          <text x="560" y="199" text-anchor="middle" font-size="6.5" font-weight="900" fill="#0f172a">2θ = 35.95° — AlN (0002) Braggピーク</text>
          <text x="566" y="209.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#64748b">結晶粒径 20–30 nm 柱状グレイン · 界面コンダクタンス TBC 150–300 MW/m²K</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(414,219,138,73,"垂直熱伝導率 κ_⊥","92–150 W/m·K","SiO₂(1.4)の約100倍!","#0891b2")}
          ${l(560,219,138,73,"界面熱伝導 TBC","150–300 MW/m²K","<200°C BEOL低温成膜","#059669")}

          ${k(244,290,244,300,82,319,1,"20–30nm 柱状[0001] c軸配向AlN結晶","低酸素(O<5%)反応性スパッタでフォノンを結晶柱沿いに垂直高速排出","#0891b2")}
          ${k(556,292,556,300,386,319,2,"200°C未満BEOL適合＋ダイヤモンド熱橋","3D積層GAAの層間絶縁膜断熱問題を打破し炎天下8K録画の熱停止を遅延","#059669")}
        `,cards:[{label:"構造・メカニズム",line1:"200°C未満の反応性DCスパッタで成膜する20–30nm柱状[0001] c軸配向Type-II AlN熱絶縁膜",line2:"6.2eVワイドギャップで電気を完全絶縁しつつSiO₂比約100倍(92–150 W/m·K)のフォノン導熱を実現"},{label:"撮影・画質への恩恵",line1:"3D積層チップ内部の絶縁膜が熱の壁になる宿命を打破しGAA局所ホットスポット温度を激減",line2:"炎天下での4K120p・8K連続収録時におけるサーマルスロットリングと暗電流ノイズ上昇を抑制"},{label:"実機・2025学会諸元",line1:"Stanford Eric Pop研 (Vaziri et al., AFM 2025) ＆ NTU/NYCU IEDM 2025 実証",line2:"sub-300nm薄膜でκ_⊥ 92±20〜150 W/m·K・XRD (0002) 2θ=35.95°・TBC 150–300 MW/m²K"}]});case"xv2_twophase_evaporative_pinfin_jet":return o({badge:"X2-105",zone:"bspdn_cool",nodeTag:"ASME JEP 25/26 · ITherm 25",title:"ASME/ITherm「Si直印6花弁六角LPBF銅ウィック ＆ 3経路SLM相分離二相ジェット冷却器」",analogy:"グリス無しでSiへ直印した六角形6花弁ウィックへ液ジェットを噴射し、液と蒸気の経路を完全分離する最強二相冷却",metric:"CHF 1,000 W/cm² · R_th −29%",scaleLabel:"0 TIM · 3-PATH · R1233zd(E)",accent:"#2563eb",accentSoft:"#eff6ff",art:e=>`
          <!-- LEFT PANEL: Dual View — Top-Down 6-Petal Hexagonal LPBF Copper Wick Unit Cell + 3-Path SLM 316L Cross-Section -->
          <rect x="64" y="78" width="352" height="214" rx="9" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
          <rect x="64" y="78" width="352" height="21" rx="9" fill="#eff6ff"/>
          <rect x="64" y="89" width="352" height="10" fill="#eff6ff"/>
          <text x="240" y="92.5" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">Si直印六角6花弁LPBF銅ウィック（上面）＆ 3経路SLM 316L相分離断面（右）</text>

          <!-- Left Half: Authentic Top-Down 6-Petal Hexagonal LPBF Copper Wick Unit Cell! -->
          <rect x="72" y="104" width="154" height="150" rx="6" fill="#0f172a" stroke="#3b82f6"/>
          <text x="149" y="116" text-anchor="middle" font-size="6.8" font-weight="900" fill="#93c5fd">六角セル上面 (6花弁＋6放射溝)</text>
          <!-- 6 Triangular Porous Copper Boiling Petals arranged radially around central liquid jet hub! -->
          ${Array.from({length:6},(t,i)=>{const f=Math.PI/3*i-.36,a=Math.PI/3*i+.36,x=149,d=180,s=14,y=54,c=[`${(x+Math.cos(f)*s).toFixed(1)},${(d+Math.sin(f)*s).toFixed(1)}`,`${(x+Math.cos(f)*y).toFixed(1)},${(d+Math.sin(f)*y).toFixed(1)}`,`${(x+Math.cos(a)*y).toFixed(1)},${(d+Math.sin(a)*y).toFixed(1)}`,`${(x+Math.cos(a)*s).toFixed(1)},${(d+Math.sin(a)*s).toFixed(1)}`].join(" "),$=Math.PI/3*i+Math.PI/6,w=x+Math.cos($)*14,b=d+Math.sin($)*14,C=x+Math.cos($)*56,u=d+Math.sin($)*56;return`
              <polygon points="${c}" fill="url(#${e}_cu)" stroke="#fde68a" stroke-width="0.9"/>
              <line x1="${w.toFixed(1)}" y1="${b.toFixed(1)}" x2="${C.toFixed(1)}" y2="${u.toFixed(1)}" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="3 2"/>
              <circle cx="${C.toFixed(1)}" cy="${u.toFixed(1)}" r="4.4" fill="#94a3b8" stroke="#38bdf8" stroke-width="1"/>
            `}).join("")}
          <!-- Central Liquid Inlet Jet Nozzle Hub -->
          <circle cx="149" cy="180" r="11" fill="#2563eb" stroke="#ffffff" stroke-width="1.4"/>
          <text x="149" y="182.5" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff">JET</text>
          <text x="149" y="247" text-anchor="middle" font-size="6.1" font-weight="800" fill="#fde047">橙:露出沸騰花弁 · 青:被覆給液溝 · 灰:6液排口</text>

          <!-- Right Half: Authentic 3-Path SLM 316L Phase-Separating Cross-Section (ZERO TIM on Si!) -->
          <rect x="232" y="104" width="176" height="150" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="320" y="116" text-anchor="middle" font-size="6.8" font-weight="900" fill="#1e3a8a">SLM 316L 3経路・液気相分離断面</text>

          <!-- Path 3: Separate Top Vapor Exhaust Plenum -->
          <rect x="240" y="121" width="160" height="18" rx="3" fill="#fef3c7" stroke="#d97706"/>
          <text x="320" y="132.5" text-anchor="middle" font-size="6.3" font-weight="900" fill="#92400e">経路3: 分離蒸気排気プレナム ↑</text>

          <!-- Path 1 (Center Liquid Jet Nozzle) & Path 2 (Side Saturated Liquid Return + Ligament Covers) -->
          <rect x="307" y="139" width="26" height="32" fill="url(#${e}_blue)"/>
          <text x="320" y="148.5" text-anchor="middle" font-size="5.8" font-weight="900" fill="#fde047">経路1</text>
          <line x1="320" y1="152" x2="320" y2="188" stroke="#ffffff" stroke-width="2" marker-end="url(#${e}_arr_blue)"/>

          <!-- Ligament cover plates & Rising dry vapor bubbles escaping straight up from exposed petals! -->
          <rect x="244" y="160" width="22" height="12" rx="1.5" fill="#64748b"/>
          <rect x="374" y="160" width="22" height="12" rx="1.5" fill="#64748b"/>
          <line x1="255" y1="176" x2="255" y2="144" stroke="#0284c7" stroke-width="1.5" marker-end="url(#${e}_arr_blue)"/>
          <line x1="385" y1="176" x2="385" y2="144" stroke="#0284c7" stroke-width="1.5" marker-end="url(#${e}_arr_blue)"/>
          <!-- Rising Vapor Plumes from Exposed Petals (Path 3!) -->
          ${[286,354].map(t=>`
            <circle cx="${t}" cy="176" r="4.2" fill="#e0f2fe" stroke="#d97706" stroke-width="1"/>
            <circle cx="${t+3}" cy="162" r="5" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
            <line x1="${t}" y1="158" x2="${t}" y2="140" stroke="#d97706" stroke-width="1.6" marker-end="url(#${e}_arr_gold)"/>
          `).join("")}

          <!-- Direct-on-Si LPBF Porous Copper Wick (ZERO TIM!) -->
          <rect x="240" y="190" width="160" height="22" rx="2" fill="url(#${e}_cu)" stroke="#7c2d12"/>
          <text x="320" y="203.5" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">LPBF多孔質銅ウィック (Si直接印刷!)</text>
          <rect x="240" y="212" width="160" height="18" rx="2" fill="url(#${e}_heat)"/>
          <text x="320" y="223.5" text-anchor="middle" font-size="6.4" font-weight="900" fill="#ffffff">Si熱源ダイ (TIMゼロ・界面抵抗極小!)</text>
          <text x="320" y="245" text-anchor="middle" font-size="6.2" font-weight="900" fill="#047857">液気衝突を遮断 → 熱抵抗 R_th −23〜29%!</text>

          <text x="240" y="276" text-anchor="middle" font-size="6.9" font-weight="900" fill="#1e40af">誘電冷媒 R1233zd(E) 1U GPU 200時間実証 ＋ 水二相ジェット CHF 1,000 W/cm²</text>

          <!-- RIGHT TOP PANEL: Authentic Nukiyama Boiling Curve (Heat Flux q'' vs Wall Superheat ΔT_sat) -->
          <rect x="424" y="78" width="274" height="134" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="561" y="93" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f172a">沸騰熱伝達曲線：壁面過熱度 ΔT_sat vs 熱流束 q″ (W/cm²)</text>
          <line x1="458" y1="104" x2="458" y2="188" stroke="#475569" stroke-width="1.1"/>
          <line x1="458" y1="188" x2="686" y2="188" stroke="#475569" stroke-width="1.1"/>
          ${[{y:112,l:"1000"},{y:138,l:"350"},{y:162,l:"150"},{y:184,l:"50"}].map(t=>`
            <line x1="458" y1="${t.y}" x2="686" y2="${t.y}" stroke="#e2e8f0" stroke-width="0.8"/>
            <text x="454" y="${t.y+2.5}" text-anchor="end" font-size="6.1" font-weight="800" fill="#64748b">${t.l}</text>
          `).join("")}
          ${["5K","10K","20K","40K"].map((t,i)=>`<text x="${486+i*56}" y="199" text-anchor="middle" font-size="6.2" font-weight="700" fill="#475569">${t}</text>`).join("")}

          <!-- Single-Phase Cold Plate (linear, steep ΔT penalty!) -->
          <line x1="460" y1="186" x2="674" y2="152" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="676" y="164" text-anchor="end" font-size="6.2" font-weight="800" fill="#64748b">単相液冷板</text>

          <!-- Dielectric R1233zd(E) 3-Path Hex Wick -->
          <path d="M 462 186 Q 518 176 558 142" fill="none" stroke="#0ea5e9" stroke-width="2.2"/>
          <circle cx="558" cy="142" r="3.2" fill="#0ea5e9"/>
          <text x="580" y="144" font-size="6.4" font-weight="900" fill="#0284c7">誘電液 R1233zd(E)</text>

          <!-- Two-Phase Water Jet + LPBF Capillary Wick shooting to CHF 1,000 W/cm2 at low ΔT! -->
          <path d="M 462 186 Q 496 168 518 112" fill="none" stroke="#2563eb" stroke-width="2.8"/>
          <circle cx="518" cy="112" r="4.0" fill="#2563eb" stroke="#fde047" stroke-width="1.4"/>
          <text x="526" y="114" font-size="6.9" font-weight="900" fill="#1e40af">水ジェット二相 CHF 1,000!</text>
          <text x="572" y="209.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#059669">潜熱 ΔH_vap により極小ΔTで全面等温化 (HTC 30–400 kW/m²K)</text>

          <!-- RIGHT BOTTOM KPI CARDS -->
          ${l(424,219,133,73,"限界熱流束 & HTC","1,000 W/cm²","HTC 30–400 kW/m²·K","#2563eb")}
          ${l(565,219,133,73,"相分離 熱抵抗削減","−23〜29% R_th","0.247°C/W · 0 TIM直印","#059669")}

          ${k(149,290,149,300,82,319,1,"Si直印 六角6花弁LPBF多孔質銅ウィック","TIMを介さず6つの露出沸騰花弁と放射給液溝でドライアウトを完全防止","#ea580c")}
          ${k(561,292,561,300,386,319,2,"3経路SLM 316Lマニホールド液気相分離","中央液ジェット・外周液回収・上部蒸気排気を分離し熱抵抗を最大29%低減","#2563eb")}
        `,cards:[{label:"構造・メカニズム",line1:"TIM無しでSi裏面へLPBF直印した六角6花弁多孔質銅ウィック＋3経路SLM 316L相分離マニホールド",line2:"中央液ジェット・リガメント被覆放射溝・露出花弁からの上部蒸気排気を完全分離し−23〜29%低熱抵抗"},{label:"撮影・画質への恩恵",line1:"将来のキロワット級シネマカメラ・3D積層AI演算チップの熱密度限界を潜熱沸騰で突破",line2:"ダイ全面を極小ΔTで等温化し、隣接イメージセンサーへの熱拡散と暗電流ノイズを極限抑制"},{label:"実機・2025/26学会諸元",line1:"ASME JEP 2025/2026 (R1233zd(E) 1U GPU 200h実証・−23〜29% R_th) ＆ IEEE ITherm 2025",line2:"水ジェット二相 CHF 350–1,000 W/cm²・HTC 30–400 kW/m²·K・熱抵抗 R_th = 0.247 °C/W"}]});default:return null}}function Z(n){return V(n)??H(n)??v(n)??W(n)??K(n)??U(n)??j(n)??X(n)}export{Z as renderBionzV2HdSchematicSvg};
