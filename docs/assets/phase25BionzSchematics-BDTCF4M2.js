function h(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function f(r,t,e,i){return`
    <circle cx="${r}" cy="${t}" r="8.5" fill="${i}" stroke="#ffffff" stroke-width="1.6"/>
    <text x="${r}" y="${t+3.8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${e}</text>
  `}function n(r,t,e,i,o){const x=i?"#dcfce7":"#fee2e2",d=i?"#16a34a":"#dc2626",a=i?"#166534":"#991b1b",c=i?"○":"×";return`
    <rect x="${r}" y="${t}" width="${e}" height="22" rx="6" fill="${x}" stroke="${d}" stroke-width="1.2"/>
    <text x="${r+e*.5}" y="${t+15}" text-anchor="middle" font-size="11" font-weight="800" fill="${a}">${c} ${h(o)}</text>
  `}function b(r){let t=0;for(const e of r)t+=e.charCodeAt(0)<=127?.56:1;return t}function s(r,t,e,i=8.2){const o=Math.max(1,b(r)),x=t/(o*1.04);return Math.max(i,Math.min(e,+x.toFixed(2)))}function y(r,t,e,i,o){const d=s(i,108,9.4,7.8);return`
    <circle cx="${r}" cy="${t}" r="${e}" fill="none" stroke="${o}" stroke-width="2.6"/>
    <circle cx="${r}" cy="${t}" r="${e+2.5}" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.9"/>
    <rect x="${r-122*.5}" y="${t-e-18}" width="122" height="17" rx="8.5" fill="${o}"/>
    <text x="${r}" y="${t-e-6}" text-anchor="middle" font-size="${d}" font-weight="700" fill="#ffffff">${h(i)}</text>
  `}const m=[{id:0,short:"蓋・PoP",range:[1,8],scale:"PACKAGE / 100 μm – 1 mm",tag:"PKG 放熱・PoP階層"},{id:1,short:"ISP/AI",range:[9,25],scale:"SILICON DIE / 0.1 – 12 mm",tag:"SoC 演算コア階層"},{id:2,short:"FEOL",range:[26,31],scale:"TRANSISTOR / 4 nm – 50 μm",tag:"微細配線・2.5D接合"},{id:3,short:"ABF",range:[32,36],scale:"SUBSTRATE / 9 μm – 400 μm",tag:"ABF基板・BGA階層"},{id:4,short:"電源・基板",range:[37,53],scale:"SY-1122 / 0.4 – 30 mm",tag:"電源PDN・メイン基板"},{id:5,short:"周辺IC",range:[54,70],scale:"SYSTEM I/O / 0.5 – 20 mm",tag:"SY-1122 周辺システム"}];function S(r){const t=parseInt(r.replace(/[^0-9]/g,""),10)||1;return m.find(e=>t>=e.range[0]&&t<=e.range[1])??m[0]}function l(r){const t=r.code,e=S(r.badge),i=s(r.title,396,15.2,11.4),o=s(r.metric,174,11,8.8),x=s(r.analogyLine1,560,11.4,9),d=s(r.analogyLine2,560,11,8.8),a=s(r.chipHow,198,12,8.8),c=s(r.chipBenefit,198,12,8.8),$=s(r.chipSpec,198,11.6,8.6),u=m.map((k,z)=>{const w=76+z*45,g=k.id===e.id;return`
      <rect x="14" y="${w}" width="32" height="39" rx="6" fill="${g?r.accent:"#f1f5f9"}" stroke="${g?r.accent:"#cbd5e1"}" stroke-width="${g?"1.3":"0.9"}"/>
      <text x="30" y="${w+16}" text-anchor="middle" font-size="7.4" font-weight="800" fill="${g?"#ffffff":"#64748b"}" style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">L${z+1}</text>
      <text x="30" y="${w+29}" text-anchor="middle" font-size="6.8" font-weight="700" fill="${g?"#f8fafc":"#475569"}">${k.short}</text>
      ${g?`<polygon points="46,${w+15} 52,${w+19.5} 46,${w+24}" fill="${r.accent}"/>`:""}
    `}).join(""),p=r.showGrid!==!1?`<rect x="55" y="71" width="652" height="284" rx="10" fill="url(#${t}_grid)" opacity="0.65"/>`:"";return`<svg class="evf-hd-svg bionz-hd-svg" data-bionz-diagram="${t}" data-bionz-tier="v1" data-bionz-zone="L${e.id+1}" data-bionz-badge="${h(r.badge)}" viewBox="0 0 720 500" xmlns="http://www.w3.org/2000/svg" style="font-family: 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic UI', system-ui, -apple-system, sans-serif;">
    <defs>
      <linearGradient id="${t}_sus" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="48%" stop-color="#94a3b8"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <linearGradient id="${t}_cu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fb923c"/>
        <stop offset="50%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#9a3412"/>
      </linearGradient>
      <linearGradient id="${t}_gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="55%" stop-color="#eab308"/>
        <stop offset="100%" stop-color="#a16207"/>
      </linearGradient>
      <linearGradient id="${t}_si" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="55%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
      <linearGradient id="${t}_si_blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
      <linearGradient id="${t}_dram" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa"/>
        <stop offset="50%" stop-color="#2563eb"/>
        <stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
      <linearGradient id="${t}_pcb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#22c55e"/>
        <stop offset="45%" stop-color="#15803d"/>
        <stop offset="100%" stop-color="#14532d"/>
      </linearGradient>
      <linearGradient id="${t}_emc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#475569"/>
        <stop offset="50%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="${t}_heat" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#dc2626"/>
        <stop offset="55%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#facc15"/>
      </linearGradient>
      <linearGradient id="${t}_violet" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#a78bfa"/>
        <stop offset="50%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </linearGradient>
      <linearGradient id="${t}_teal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2dd4bf"/>
        <stop offset="55%" stop-color="#0d9488"/>
        <stop offset="100%" stop-color="#115e59"/>
      </linearGradient>
      <radialGradient id="${t}_solder" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="45%" stop-color="#cbd5e1"/>
        <stop offset="100%" stop-color="#64748b"/>
      </radialGradient>
      <pattern id="${t}_grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#dbe4f0" stroke-width="0.65"/>
        <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
      </pattern>
      <pattern id="${t}_hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.2" opacity="0.45"/>
      </pattern>
      <marker id="${t}_arr_blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
      </marker>
      <marker id="${t}_arr_red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
      <marker id="${t}_arr_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>
      </marker>
      <marker id="${t}_arr_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#16a34a"/>
      </marker>
      <marker id="${t}_arr_purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed"/>
      </marker>
      <marker id="${t}_arr_dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155"/>
      </marker>
      <filter id="${t}_shadow" x="-8%" y="-8%" width="116%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#0f172a" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- Outer Engineering Monograph Sheet -->
    <rect x="1.5" y="1.5" width="717" height="497" rx="14" fill="#f8fafc" stroke="#d5dfe9" stroke-width="1.2"/>

    <!-- Zone 1: Editorial Monograph Header -->
    <rect x="12" y="10" width="696" height="52" rx="11" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.1"/>
    <rect x="19" y="17" width="60" height="38" rx="8" fill="${r.accent}"/>
    <text x="49" y="34" text-anchor="middle" font-size="13.8" font-weight="900" fill="#ffffff" style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">${h(r.badge)}</text>
    <text x="49" y="47" text-anchor="middle" font-size="7.4" font-weight="700" fill="#ffffff" opacity="0.88">BIONZ V1</text>

    <text x="88" y="32" font-size="${i}" font-weight="800" fill="#0f172a">${h(r.title)}</text>
    <text x="88" y="49" font-size="9.4" font-weight="700" fill="#64748b" style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">${h(e.tag)}  ·  ${h(e.scale)}</text>

    <rect x="514" y="20" width="186" height="32" rx="16" fill="${r.accentSoft}" stroke="${r.accent}" stroke-width="1.15"/>
    <text x="607" y="40" text-anchor="middle" font-size="${o}" font-weight="800" fill="${r.accentDark}">${h(r.metric)}</text>

    <!-- Zone 2A: Left 6-Tier Package / SY-1122 Stack Locator Rail -->
    <rect x="11" y="70" width="38" height="286" rx="8" fill="#ffffff" stroke="#dbe3ee" stroke-width="1"/>
    ${u}

    <!-- Zone 2B: Main Ultra-HD Vector Technical Illustration Stage (654x286) -->
    <rect x="54" y="70" width="654" height="286" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.15"/>
    ${p}
    <!-- Precision CAD corner registration marks -->
    <path d="M 62 84 L 62 77 L 69 77 M 700 84 L 700 77 L 693 77 M 62 342 L 62 349 L 69 349 M 700 342 L 700 349 L 693 349" fill="none" stroke="#94a3b8" stroke-width="1" opacity="0.65"/>

    <g transform="translate(49.2, 15.1) scale(1.185)">
      ${r.art(t)}
    </g>

    <!-- Bottom-right engineering calibration watermark inside stage -->
    <rect x="540" y="336" width="160" height="15" rx="4" fill="#f8fafc" fill-opacity="0.9" stroke="#e2e8f0" stroke-width="0.8"/>
    <text x="620" y="346.5" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569" style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">${h(r.badge)} · ${h(e.scale)}</text>

    <!-- Zone 3A: Editorial Plain-Japanese Analogy Strip -->
    <rect x="12" y="364" width="696" height="46" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.1"/>
    <rect x="20" y="373" width="76" height="28" rx="7" fill="#d97706"/>
    <text x="58" y="391" text-anchor="middle" font-size="10.4" font-weight="800" fill="#ffffff">たとえると</text>
    <text x="106" y="383" font-size="${x}" font-weight="700" fill="#78350f">${h(r.analogyLine1)}</text>
    <text x="106" y="400" font-size="${d}" font-weight="500" fill="#92400e">${h(r.analogyLine2)}</text>

    <!-- Zone 3B: 3-Column Deep Monograph Summary Cards -->
    <g transform="translate(12, 418)">
      <rect x="0" y="0" width="224" height="72" rx="10" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.1"/>
      <rect x="0" y="0" width="224" height="24" rx="10" fill="${r.accentSoft}"/>
      <rect x="0" y="15" width="224" height="9" fill="${r.accentSoft}"/>
      <line x1="0" y1="24" x2="224" y2="24" stroke="${r.accent}" stroke-opacity="0.22" stroke-width="1"/>
      <text x="12" y="16" font-size="9.6" font-weight="800" fill="${r.accentDark}">01  構造・しくみの要点</text>
      <text x="112" y="52" text-anchor="middle" font-size="${a}" font-weight="800" fill="#0f172a">${h(r.chipHow)}</text>
    </g>

    <g transform="translate(248, 418)">
      <rect x="0" y="0" width="224" height="72" rx="10" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.1"/>
      <rect x="0" y="0" width="224" height="24" rx="10" fill="#ecfdf5"/>
      <rect x="0" y="15" width="224" height="9" fill="#ecfdf5"/>
      <line x1="0" y1="24" x2="224" y2="24" stroke="#16a34a" stroke-opacity="0.22" stroke-width="1"/>
      <text x="12" y="16" font-size="9.6" font-weight="800" fill="#15803d">02  撮影・画質へのメリット</text>
      <text x="112" y="52" text-anchor="middle" font-size="${c}" font-weight="800" fill="#14532d">${h(r.chipBenefit)}</text>
    </g>

    <g transform="translate(484, 418)">
      <rect x="0" y="0" width="224" height="72" rx="10" fill="#ffffff" stroke="#dbe3ee" stroke-width="1.1"/>
      <rect x="0" y="0" width="224" height="24" rx="10" fill="#f1f5f9"/>
      <rect x="0" y="15" width="224" height="9" fill="#f1f5f9"/>
      <line x1="0" y1="24" x2="224" y2="24" stroke="#64748b" stroke-opacity="0.24" stroke-width="1"/>
      <text x="12" y="16" font-size="9.6" font-weight="800" fill="#334155">03  実機物理・設計諸元</text>
      <text x="112" y="52" text-anchor="middle" font-size="${$}" font-weight="800" fill="#0f172a" style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">${h(r.chipSpec)}</text>
    </g>
  </svg>`}function _(r){switch(r){case"xr_emi_conformal_shield":return l({code:"xr01",badge:"XR01",accent:"#475569",accentSoft:"#f1f5f9",accentDark:"#1e293b",title:"全面スパッタEMIシールド＆刻印リッド",metric:"極薄4μm / 遮蔽-45dB",analogyLine1:"高速計算チップ全体をすっぽり包む「超うす型・金属ヘルメット」です。",analogyLine2:"中で飛び交う邪魔な電波を閉じ込め、外からのノイズも跳ね返します。",chipHow:"SUS/Cu/SUS 3層スパッタ",chipBenefit:"写真縞ノイズ・Wi-Fi混信防止",chipSpec:"膜厚4μm / 360°接地",art:t=>`
          <!-- Left: Package Cross-Section Wrapped in Conformal Shield -->
          <text x="165" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">パッケージ断面：360°の電波バリア</text>
          <!-- Outer Conformal Shield Helmet -->
          <path d="M 46 218 L 46 112 Q 46 96 62 96 L 268 96 Q 284 96 284 112 L 284 218" fill="none" stroke="url(#${t}_sus)" stroke-width="11" stroke-linejoin="round"/>
          <path d="M 52 218 L 52 114 Q 52 103 63 103 L 267 103 Q 278 103 278 114 L 278 218" fill="none" stroke="url(#${t}_cu)" stroke-width="3.2"/>
          <!-- EMC Body & Internal Silicon Die -->
          <rect x="57" y="108" width="216" height="106" rx="4" fill="url(#${t}_emc)"/>
          <rect x="88" y="138" width="154" height="44" rx="4" fill="url(#${t}_teal)" stroke="#5eead4" stroke-width="1.2"/>
          <text x="165" y="157" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">BIONZ XR / XR2 シリコン</text>
          <text x="165" y="172" text-anchor="middle" font-size="9.5" fill="#ccfbf1">数GHzで超高速動作（電波発生源）</text>
          <!-- PCB Ground Base & Spring Fingers -->
          <rect x="28" y="216" width="274" height="24" rx="4" fill="url(#${t}_pcb)"/>
          <text x="165" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dcfce7">基板 GND（アースへ電波ノイズを逃がす）</text>
          <!-- Grounding Foot Tabs -->
          <rect x="40" y="210" width="16" height="10" rx="2" fill="url(#${t}_gold)"/>
          <rect x="274" y="210" width="16" height="10" rx="2" fill="url(#${t}_gold)"/>
          <!-- Internal EMI Waves Bouncing Back -->
          <path d="M 118 138 Q 112 121 124 112 Q 134 121 130 134" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#${t}_arr_red)"/>
          <path d="M 205 138 Q 212 121 200 112 Q 190 121 194 134" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#${t}_arr_red)"/>
          <text x="165" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fda4af">内部ノイズを跳ね返す!</text>
          <!-- External Wi-Fi/Noise Blocked -->
          <path d="M 16 146 Q 26 138 35 148" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="34" y1="142" x2="40" y2="154" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="40" y1="142" x2="34" y2="154" stroke="#dc2626" stroke-width="2.2"/>
          <text x="29" y="170" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0369a1">外部電波</text>
          <text x="29" y="181" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">侵入NG</text>
          <!-- Laser Etched Top Label Callout -->
          <line x1="165" y1="91" x2="165" y2="80" stroke="#475569" stroke-width="1.2"/>
          <text x="165" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">① 4隅の接地フィンガーで全周を基板アースへ直結</text>
          ${f(48,200,"1","#d97706")}

          <!-- Zoom Callout Connector to Loupe -->
          <circle cx="278" cy="112" r="10" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2"/>
          <line x1="288" y1="112" x2="352" y2="112" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>

          <!-- Right: Microscope Loupe of 3-Layer Sputter Film -->
          <clipPath id="${t}_loupe"><circle cx="428" cy="166" r="68"/></clipPath>
          <circle cx="428" cy="166" r="68" fill="#f8fafc"/>
          <g clip-path="url(#${t}_loupe)">
            <!-- Layer 1: Top SUS -->
            <rect x="355" y="114" width="146" height="24" fill="url(#${t}_sus)"/>
            <text x="428" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">SUS 保護膜 (0.5μm)</text>
            <!-- Layer 2: Copper Core -->
            <rect x="355" y="138" width="146" height="36" fill="url(#${t}_cu)"/>
            <text x="428" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">純銅 Cu 遮蔽層 (3μm)</text>
            <text x="428" y="167" text-anchor="middle" font-size="8.8" fill="#ffedd5">電波エネルギーを吸収!</text>
            <!-- Layer 3: Adhesion SUS -->
            <rect x="355" y="174" width="146" height="20" fill="#64748b"/>
            <text x="428" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">SUS 密着下地 (0.5μm)</text>
            <!-- EMC Substrate Below -->
            <rect x="355" y="194" width="146" height="44" fill="#1e293b"/>
            <text x="428" y="214" text-anchor="middle" font-size="9.5" fill="#94a3b8">パッケージ樹脂表面</text>
          </g>
          ${y(428,166,68,"拡大：4μm 3層膜","#475569")}
          ${f(368,156,"2","#d97706")}
          <text x="428" y="256" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">② 髪の毛の1/20の薄さで</text>
          <text x="428" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">GHzノイズを1/180以下へ遮断</text>
        `});case"xr_nickel_cu_ihs":return l({code:"xr02",badge:"XR02",accent:"#ea580c",accentSoft:"#fff7ed",accentDark:"#9a3412",title:"ニッケルめっき無酸素銅ヒートスプレッダ",metric:"熱拡散面積 2.5倍!",analogyLine1:"火の一点集中を広い面へ瞬時に広げる「分厚い銅のフライパン底」です。",analogyLine2:"熱いチップを直接押さえ、4K/8K長回し録画でも熱ダレを遅らせます。",chipHow:"無酸素銅＋Ni防錆めっき",chipBenefit:"4K60p/8Kの長時間録画安定",chipSpec:"k=398 W/m·K / C1020",art:t=>`
          <!-- Left Panel: BAD (No IHS -> Local Hotspot) -->
          <rect x="24" y="64" width="218" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(34,72,198,!1,"銅の蓋(IHS)がない場合")}
          <!-- Small Die with Intense Red Hotspot -->
          <ellipse cx="133" cy="144" rx="34" ry="30" fill="#ef4444" opacity="0.22"/>
          <ellipse cx="133" cy="150" rx="20" ry="18" fill="#dc2626" opacity="0.45"/>
          <path d="M 133 166 L 133 116" stroke="#dc2626" stroke-width="3.2" marker-end="url(#${t}_arr_red)"/>
          <rect x="93" y="168" width="80" height="28" rx="4" fill="url(#${t}_si)"/>
          <text x="133" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">発熱チップ</text>
          <rect x="52" y="196" width="162" height="18" rx="3" fill="url(#${t}_pcb)"/>
          <text x="133" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">狭い1点に熱が集中!</text>
          <text x="133" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">すぐに高温警告が出て</text>
          <text x="133" y="252" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">動画撮影が止まってしまう</text>

          <!-- Right Panel: GOOD (OFHC Copper IHS Spreading Heat 2.5x) -->
          <rect x="256" y="64" width="280" height="206" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>
          ${n(266,72,260,!0,"Niめっき無酸素銅 IHS あり")}

          <!-- Heat Spreading Arrows Upward -->
          ${[296,344,396,448,496].map(e=>`<line x1="${e}" y1="128" x2="${e}" y2="104" stroke="#f97316" stroke-width="2.2" marker-end="url(#${t}_arr_gold)"/>`).join("")}
          <text x="396" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">広い面全体からボディへ一気に放熱!</text>

          <!-- Nickel Coating Rim + Thick Copper IHS Body + Stepped Pedestal -->
          <path d="M 276 130 L 516 130 L 516 196 L 496 196 L 496 154 L 444 154 L 444 166 L 348 166 L 348 154 L 296 154 L 296 196 L 276 196 Z" fill="url(#${t}_cu)" stroke="#64748b" stroke-width="2.6" stroke-linejoin="round"/>
          <text x="396" y="144" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">無酸素銅 IHS（表面はNiめっき）</text>
          <!-- Internal Diagonal Heat Conduction Arrows -->
          <path d="M 380 168 L 320 150" stroke="#fef08a" stroke-width="2.2" marker-end="url(#${t}_arr_gold)"/>
          <path d="M 412 168 L 472 150" stroke="#fef08a" stroke-width="2.2" marker-end="url(#${t}_arr_gold)"/>
          <!-- Main Die & Cetus Companion Die Below -->
          <rect x="352" y="168" width="88" height="26" rx="3" fill="url(#${t}_teal)"/>
          <text x="396" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">BIONZ 主ダイ</text>
          <rect x="450" y="172" width="36" height="22" rx="2" fill="url(#${t}_violet)"/>
          <text x="468" y="186" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">副脳</text>
          <rect x="272" y="196" width="248" height="16" rx="3" fill="url(#${t}_pcb)"/>
          ${f(286,138,"1","#475569")}
          ${f(396,158,"2","#dc2626")}
          <text x="396" y="233" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">① Niめっきが錆を防ぎ外圧からダイを保護</text>
          <text x="396" y="250" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">② 熱を横へ素早く広げて面積2.5倍で冷却</text>
        `});case"xr_tim1_indium_bond":return l({code:"xr03",badge:"XR03",accent:"#0284c7",accentSoft:"#f0f9ff",accentDark:"#0369a1",title:"チップ直結 TIM1（インジウム金属接合）",metric:"熱伝導 グリス比30倍",analogyLine1:"目に見えない表面のデコボコを隙間なく埋める「やわらかい金属のり」です。",analogyLine2:"熱を通さない“空気のすき間”を追い出し、熱の渋滞をゼロにします。",chipHow:"BSM金下地＋純インジウム",chipBenefit:"熱暴走防止・チップ割れ吸収",chipSpec:"k≈86 W/m·K / 融点156℃",art:t=>`
          <!-- Left: BAD (Dry Contact -> Air Gaps Block Heat) -->
          <rect x="24" y="64" width="234" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(34,72,214,!1,"TIM1なし（ミクロの空気の隙間）")}
          <!-- Upper Copper IHS with Jagged Micro-Roughness -->
          <path d="M 38 106 L 244 106 L 244 134 L 222 142 L 198 130 L 172 144 L 146 130 L 118 143 L 92 131 L 66 142 L 38 133 Z" fill="url(#${t}_cu)"/>
          <text x="141" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">銅 IHS（拡大すると凹凸）</text>
          <!-- Air Pockets -->
          <text x="90" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">空気</text>
          <text x="146" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">空気</text>
          <text x="200" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">空気</text>
          <!-- Lower Silicon Die with Roughness -->
          <path d="M 38 164 L 66 156 L 92 167 L 118 157 L 146 168 L 172 156 L 198 166 L 222 157 L 244 164 L 244 196 L 38 196 Z" fill="url(#${t}_si)"/>
          <text x="141" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e2e8f0">シリコンダイ（高温）</text>
          <!-- Blocked Heat Arrows -->
          <path d="M 90 174 L 90 158" stroke="#dc2626" stroke-width="2.2"/>
          <path d="M 198 174 L 198 158" stroke="#dc2626" stroke-width="2.2"/>
          <text x="141" y="220" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">空気は断熱材（k=0.026）!</text>
          <text x="141" y="238" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">点接触しかせず熱が逃げられない</text>

          <!-- Right: GOOD (Indium STIM + AuIn2 + BSM) -->
          <rect x="272" y="64" width="264" height="206" rx="8" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.2"/>
          ${n(282,72,244,!0,"インジウム金属TIM1で完全密着")}
          <!-- Upper IHS -->
          <path d="M 288 106 L 520 106 L 520 130 L 494 136 L 466 128 L 434 136 L 404 128 L 372 136 L 340 128 L 310 136 L 288 130 Z" fill="url(#${t}_cu)"/>
          <text x="404" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">銅ヒートスプレッダ (IHS)</text>
          <!-- Filled Indium STIM Layer -->
          <path d="M 288 130 L 310 136 L 340 128 L 372 136 L 404 128 L 434 136 L 466 128 L 494 136 L 520 130 L 520 164 L 288 164 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
          <text x="404" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">純インジウム金属はんだ (STIM)</text>
          <!-- Gold BSM Wetting Flash Layer -->
          <rect x="288" y="164" width="232" height="7" fill="url(#${t}_gold)"/>
          <!-- Silicon Die -->
          <rect x="288" y="171" width="232" height="25" rx="2" fill="url(#${t}_si)"/>
          <text x="404" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">シリコンダイ裏面（BSM金下地）</text>
          <!-- Fast Heat Arrows Passing Smoothly -->
          ${[322,362,404,446,486].map(e=>`<line x1="${e}" y1="176" x2="${e}" y2="112" stroke="#facc15" stroke-width="2.2" marker-end="url(#${t}_arr_gold)"/>`).join("")}
          ${f(302,148,"1","#0284c7")}
          ${f(506,167,"2","#ca8a04")}
          <text x="404" y="218" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0369a1">① 柔らかい金属が凹凸を100%充填＆膨張吸収</text>
          <text x="404" y="236" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0369a1">② 金下地(BSM)＋AuIn₂合金で剥がれゼロ</text>
          <text x="404" y="254" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">熱抵抗を極小化し高温からダイを守る!</text>
        `});case"xr_pop_lpddr5x_package":return l({code:"xr04",badge:"XR04",accent:"#2563eb",accentSoft:"#eff6ff",accentDark:"#1e40af",title:"PoP 2階建てメモリ封止（LPDDR5X）",metric:"配線長 <1mm / 面積半減",analogyLine1:"頭脳(SoC)のすぐ真上に作業机(メモリ)を重ねた「2階建てオフィス」です。",analogyLine2:"隣町まで歩く代わりに真上へ手渡しできるため、超高速＆省スペース!",chipHow:"Package-on-Package積層",chipBenefit:"小型ボディ＆超高速連写処理",chipSpec:"Micron 4NA47 D8DNH",art:t=>`
          <!-- Left: Traditional Side-by-Side (Slow & Wide) -->
          <rect x="24" y="64" width="222" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(34,72,202,!1,"従来の横並び配置（PC基板型）")}
          <rect x="38" y="132" width="66" height="40" rx="5" fill="url(#${t}_teal)"/>
          <text x="71" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">SoC</text>
          <text x="71" y="163" text-anchor="middle" font-size="9" fill="#ccfbf1">頭脳</text>
          <rect x="166" y="132" width="66" height="40" rx="5" fill="url(#${t}_dram)"/>
          <text x="199" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">DRAM</text>
          <text x="199" y="163" text-anchor="middle" font-size="9" fill="#dbeafe">メモリ</text>
          <rect x="32" y="172" width="206" height="20" rx="3" fill="url(#${t}_pcb)"/>
          <!-- Long Winding Route -->
          <path d="M 104 156 L 116 182 L 154 182 L 166 156" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 2" marker-end="url(#${t}_arr_red)"/>
          <text x="135" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">配線が長い (20〜40mm)</text>
          <text x="135" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">・基板が広くなりカメラ大型化</text>
          <text x="135" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">・長い配線で遅延＆電力ロス増</text>

          <!-- Right: PoP 2-Story Package (BIONZ XR) -->
          <rect x="260" y="64" width="276" height="206" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
          ${n(270,72,256,!0,"BIONZ XR の PoP 2階建て構造")}

          <!-- 2nd Floor: Molded PoP DRAM Package -->
          <rect x="296" y="106" width="166" height="42" rx="6" fill="url(#${t}_emc)" stroke="#60a5fa" stroke-width="1.6"/>
          <rect x="314" y="116" width="130" height="22" rx="3" fill="url(#${t}_dram)"/>
          <text x="379" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">2階：LPDDR5X-8533 メモリ</text>
          <!-- Vertical PoP Balls -->
          ${[312,330,428,446].map(e=>`<circle cx="${e}" cy="154" r="5" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1"/><rect x="${e-3}" y="159" width="6" height="24" fill="url(#${t}_cu)"/>`).join("")}
          <!-- Bidirectional Vertical Data Arrow -->
          <line x1="379" y1="150" x2="379" y2="176" stroke="#2563eb" stroke-width="2.6" marker-start="url(#${t}_arr_blue)" marker-end="url(#${t}_arr_blue)"/>
          <!-- 1st Floor: BIONZ XR SoC -->
          <rect x="296" y="176" width="166" height="32" rx="5" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="1.4"/>
          <text x="379" y="196" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1階：BIONZ XR / XR2 頭脳</text>
          <rect x="284" y="208" width="190" height="14" rx="3" fill="url(#${t}_pcb)"/>

          <!-- Right Side Annotations -->
          ${f(476,126,"1","#2563eb")}
          <text x="490" y="124" font-size="9.8" font-weight="800" fill="#1e3a8a">真上に</text>
          <text x="490" y="137" font-size="9.8" font-weight="800" fill="#1e3a8a">立体積層</text>
          ${f(476,164,"2","#d97706")}
          <text x="490" y="162" font-size="9.8" font-weight="800" fill="#9a3412">距離&lt;1mm</text>
          <text x="490" y="175" font-size="9.8" font-weight="800" fill="#9a3412">最短直結</text>
          <text x="398" y="242" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">実装面積 約50%削減 ＋ 超高速・低発熱!</text>
          <text x="398" y="258" text-anchor="middle" font-size="9.8" fill="#1e3a8a">刻印例: Micron 4NA47 D8DNH（1βプロセス）</text>
        `});case"xr_pop_dram_dies":return l({code:"xr05",badge:"XR05",accent:"#1d4ed8",accentSoft:"#eff6ff",accentDark:"#1e3a8a",title:"4段積層 LPDDR5X-8533 DRAMダイ群",metric:"40μm極薄 × 4階建て",analogyLine1:"コピー用紙の半分より薄いメモリ板を4段重ねた「超大型・高速作業机」です。",analogyLine2:"秒間30コマの連写RAWや8K映像を一瞬で受け止め、待ち時間を消します。",chipHow:"階段オフセット4段＋DAF",chipBenefit:"途切れない高速連写＆プリ撮影",chipSpec:"8533 MT/s / 16バンク×4",art:t=>`
          <!-- Left: 4-Tier Staircase Stacked DRAM Silicon Dies -->
          <text x="176" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">4段階段スタック構造（各層に16メモリ区画）</text>
          ${[0,1,2,3].map(e=>{const i=36+e*16,o=186-e*30,x=216-e*16,d=["#1e3a8a","#1d4ed8","#2563eb","#3b82f6"];return`
                ${e>0?`<rect x="${i+2}" y="${o+22}" width="${x-4}" height="7" rx="1" fill="#f59e0b" opacity="0.88"/>`:""}
                <rect x="${i}" y="${o}" width="${x}" height="22" rx="3" fill="${d[e]}" stroke="#93c5fd" stroke-width="1"/>
                <rect x="${i+8}" y="${o+4}" width="${x-34}" height="14" rx="2" fill="#ffffff" opacity="0.14"/>
                <text x="${i+(x-22)*.5}" y="${o+14.5}" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">Die ${e+1}（16バンク / 40μm極薄）</text>
                <rect x="${i+x-18}" y="${o+3}" width="12" height="5" rx="1" fill="url(#${t}_gold)"/>
                <rect x="${i+x-18}" y="${o+13}" width="12" height="5" rx="1" fill="url(#${t}_gold)"/>
              `}).join("")}
          <!-- Base Die Attach + Interposer -->
          <rect x="28" y="210" width="256" height="16" rx="3" fill="url(#${t}_pcb)"/>
          <text x="156" y="222" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dcfce7">PoP 上層インターポーザ基板</text>
          <!-- Callout for Staggered Pad Terraces & DAF -->
          ${f(270,128,"1","#eab308")}
          <text x="156" y="246" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">① 少しずつズラして積み、全4段の金電極を露出</text>
          <text x="156" y="262" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">② 黄色いDAF極薄接着フィルムで4層を歪みゼロ固定</text>

          <!-- Right: Thickness Comparison & Bandwidth Box -->
          <rect x="310" y="70" width="224" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
          <text x="422" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">どれくらい薄くて速いの？</text>
          <!-- Hair vs DRAM Scale Comparison -->
          <rect x="330" y="104" width="184" height="18" rx="9" fill="#475569"/>
          <text x="422" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">人間の髪の毛：約 80 μm</text>
          <rect x="330" y="128" width="92" height="14" rx="7" fill="#2563eb"/>
          <text x="428" y="139" font-size="9.2" font-weight="800" fill="#1d4ed8">40μm（髪の半分!）</text>

          <!-- 4-Channel Parallel Burst Flow -->
          <rect x="326" y="158" width="192" height="94" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
          <text x="422" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">4段同時アクセス＝超広帯域</text>
          ${[0,1,2,3].map(e=>`<rect x="${338+e*44}" y="186" width="36" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/><text x="${356+e*44}" y="201" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">CH${e+1}</text>`).join("")}
          <text x="422" y="226" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">最大 64〜100 GB/s の高速書込</text>
          <text x="422" y="242" text-anchor="middle" font-size="9.6" fill="#334155">1秒間のプリ連写も丸ごと一時保管!</text>
        `});case"xr_pop_wirebond_interposer":return l({code:"xr06",badge:"XR06",accent:"#ca8a04",accentSoft:"#fefce8",accentDark:"#854d0e",title:"階段状・純金ワイヤボンド＆中継基板",metric:"φ18μm 純金アーチ48本+",analogyLine1:"髪の毛の1/4の細さの「純金のつり橋」で4段のメモリと基板をつなぎます。",analogyLine2:"高さの違う4つの階から1本も絡まず、最短距離で電気を運びます。",chipHow:"ボール→アーチ→ステッチ接合",chipBenefit:"高速メモリ信号のタイミング一致",chipSpec:"φ18μm Au / 4層BT基板",art:t=>`
          <!-- Left: Cascading Gold Wirebond Arches from 4 Stacked Dies -->
          <text x="172" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e">4段メモリから基板へ降りる純金アーチ橋</text>
          <!-- 4 Stacked Dies on Left -->
          ${[0,1,2,3].map(e=>{const i=186-e*26,o=152-e*16;return`
                <rect x="34" y="${i}" width="${o}" height="20" rx="2" fill="url(#${t}_dram)" stroke="#93c5fd"/>
                <text x="${34+o*.44}" y="${i+13.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">DRAM ${e+1}段目</text>
                <circle cx="${34+o-8}" cy="${i}" r="3.6" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="0.8"/>
                <path d="M ${34+o-8} ${i} C ${34+o+26} ${i-26}, ${222+e*20} ${i+12}, ${212+e*22} 214" fill="none" stroke="url(#${t}_gold)" stroke-width="2.4"/>
                <rect x="${204+e*22}" y="212" width="16" height="5" rx="1" fill="url(#${t}_gold)"/>
              `}).join("")}
          <!-- Interposer PCB Below -->
          <rect x="24" y="216" width="296" height="22" rx="4" fill="url(#${t}_pcb)"/>
          <text x="172" y="231" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dcfce7">PoP 多層インターポーザ（千鳥配列ENIG金パッド）</text>
          <!-- Micro MLCC on Corner -->
          <rect x="296" y="205" width="16" height="11" rx="2" fill="#d97706" stroke="#92400e"/>
          <rect x="294" y="205" width="4" height="11" fill="#cbd5e1"/>
          <rect x="310" y="205" width="4" height="11" fill="#cbd5e1"/>
          ${f(234,140,"1","#ca8a04")}
          <text x="172" y="256" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">① ループ高さを精密制御し、隣の金線と絶対ショートさせない!</text>
          <text x="172" y="271" text-anchor="middle" font-size="9.8" font-weight="700" fill="#15803d">② 等長配線＋4隅 01005コンデンサで8533MT/sの波を安定化</text>

          <!-- Right: Microscope Loupe of Ball-to-Stitch Weld -->
          <clipPath id="${t}_loupe"><circle cx="434" cy="166" r="68"/></clipPath>
          <circle cx="434" cy="166" r="68" fill="#fefce8"/>
          <g clip-path="url(#${t}_loupe)">
            <!-- Die Pad + Gold Ball Bond -->
            <rect x="366" y="176" width="52" height="58" fill="url(#${t}_dram)"/>
            <rect x="380" y="170" width="26" height="7" fill="url(#${t}_gold)"/>
            <circle cx="393" cy="162" r="10" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="1.4"/>
            <!-- Arch Wire -->
            <path d="M 393 152 C 398 118, 466 118, 474 186" fill="none" stroke="url(#${t}_gold)" stroke-width="5"/>
            <!-- Interposer Pad + Wedge Stitch -->
            <rect x="444" y="190" width="60" height="44" fill="url(#${t}_pcb)"/>
            <rect x="456" y="185" width="32" height="6" fill="url(#${t}_gold)"/>
            <ellipse cx="474" cy="184" rx="10" ry="4" fill="#facc15" stroke="#854d0e" stroke-width="1"/>
            <!-- Labels Inside Loupe -->
            <text x="394" y="140" text-anchor="middle" font-size="9" font-weight="800" fill="#854d0e">超音波ボール</text>
            <text x="466" y="152" text-anchor="middle" font-size="9" font-weight="800" fill="#854d0e">φ18μm</text>
            <text x="472" y="206" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dcfce7">ステッチ圧着</text>
          </g>
          ${y(434,166,68,"拡大：超音波金接合","#ca8a04")}
          <text x="434" y="254" text-anchor="middle" font-size="10" font-weight="800" fill="#854d0e">超音波振動で原子レベル接合</text>
          <text x="434" y="269" text-anchor="middle" font-size="9.5" fill="#713f12">（髪の毛80μmの約1/4の細さ!）</text>
        `});case"xr_tmv_pop_balls":return l({code:"xr07",badge:"XR07",accent:"#d97706",accentSoft:"#fff7ed",accentDark:"#9a3412",title:"TMV / TIV 垂直銅ピラー＆PoP接続球",metric:"200本超 垂直直通柱",analogyLine1:"1階の頭脳(SoC)と2階のメモリを直結する「200基以上の専用エレベーター」です。",analogyLine2:"わずか0.3mmの上下移動だけで、写真データを秒速100GB級で運びます。",chipHow:"レーザー開孔TMV＋垂直銅柱",chipBenefit:"超低遅延＆8K/高速連写処理",chipSpec:"距離0.3mm / 2重リング配列",art:t=>`
          <!-- Left: Full Cross-Section of PoP Vertical Elevator Architecture -->
          <text x="176" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">パッケージ断面：1階と2階を結ぶ垂直銅柱</text>
          <!-- 2nd Floor PoP DRAM Interposer -->
          <rect x="28" y="84" width="296" height="24" rx="4" fill="url(#${t}_dram)" stroke="#1e3a8a"/>
          <text x="176" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">2階：PoP LPDDR5X メモリパッケージ</text>
          <!-- Mold Compound Surrounding Central SoC -->
          <rect x="28" y="128" width="296" height="72" rx="3" fill="url(#${t}_emc)" opacity="0.92"/>
          <!-- Central BIONZ XR SoC -->
          <rect x="116" y="148" width="120" height="44" rx="4" fill="url(#${t}_teal)" stroke="#5eead4" stroke-width="1.3"/>
          <text x="176" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1階：BIONZ XR</text>
          <text x="176" y="182" text-anchor="middle" font-size="9" fill="#ccfbf1">頭脳チップ本体</text>
          <!-- 4 Vertical TMV / TIV Copper Pillars + Conical Funnels + PoP Solder Balls -->
          ${[52,86,266,300].map(e=>`
                <rect x="${e-8}" y="108" width="16" height="4" fill="url(#${t}_gold)"/>
                <circle cx="${e}" cy="119" r="8.5" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1.1"/>
                <polygon points="${e-10},128 ${e+10},128 ${e+6},139 ${e-6},139" fill="#94a3b8"/>
                <rect x="${e-5.5}" y="136" width="11" height="64" fill="url(#${t}_cu)" stroke="#7c2d12" stroke-width="0.9"/>
                <rect x="${e-8}" y="198" width="16" height="4" fill="url(#${t}_gold)"/>
              `).join("")}
          <!-- Bottom ABF Substrate with Internal Trace Routing SoC <-> Pillars -->
          <rect x="28" y="202" width="296" height="28" rx="4" fill="url(#${t}_pcb)"/>
          <path d="M 86 204 V 216 H 146 V 192" fill="none" stroke="#facc15" stroke-width="2.4" marker-end="url(#${t}_arr_gold)"/>
          <path d="M 266 204 V 216 H 206 V 192" fill="none" stroke="#facc15" stroke-width="2.4" marker-end="url(#${t}_arr_gold)"/>
          <text x="176" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dcfce7">ABF基板内を経由し最短0.3mmでSoCと直結</text>
          ${f(52,166,"1","#d97706")}
          ${f(300,119,"2","#475569")}
          <text x="176" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">① 外周2重リングに並んだ200本超の垂直銅ピラー</text>
          <text x="176" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">② 上端はSAC305はんだ球で2階メモリと自動整列接合</text>

          <!-- Right: Microscope Loupe of Single TMV + Cu6Sn5 IMC Joint -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#fff7ed"/>
          <g clip-path="url(#${t}_loupe)">
            <rect x="366" y="98" width="140" height="16" fill="url(#${t}_dram)"/>
            <rect x="410" y="114" width="52" height="7" fill="url(#${t}_gold)"/>
            <circle cx="436" cy="136" r="21" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1.5"/>
            <text x="436" y="139" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">SAC305球</text>
            <!-- Cu6Sn5 IMC Collar -->
            <rect x="412" y="159" width="48" height="10" rx="2" fill="#cbd5e1" stroke="#334155"/>
            <text x="436" y="167" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0f172a">Cu₆Sn₅合金</text>
            <!-- Conical TMV Mold Wall -->
            <polygon points="366,154 406,154 418,174 418,236 366,236" fill="url(#${t}_emc)"/>
            <polygon points="506,154 466,154 454,174 454,236 506,236" fill="url(#${t}_emc)"/>
            <!-- Vertical Copper TIV Pillar -->
            <rect x="418" y="166" width="36" height="68" fill="url(#${t}_cu)"/>
            <text x="436" y="204" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">電解Cu</text>
            <text x="436" y="216" text-anchor="middle" font-size="9" fill="#ffedd5">垂直柱</text>
          </g>
          ${y(436,166,68,"拡大：TMV垂直接合","#d97706")}
          <text x="436" y="254" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">レーザー開孔漏斗(TMV)で</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.5" fill="#7c2d12">はんだ球をズレなく確実に受け止め!</text>
        `});case"xr_emc_mold_frame":return l({code:"xr08",badge:"XR08",accent:"#334155",accentSoft:"#f1f5f9",accentDark:"#0f172a",title:"高シリカEMC封止＆反り防止枠",metric:"シリカ88%＋SUS430枠",analogyLine1:"ガラスの超微粒子を88%練り込んだ「鉄筋コンクリート装甲」です。",analogyLine2:"氷点下の雪山から猛暑の炎天下まで、チップの歪みや湿気侵入を防ぎます。",chipHow:"低膨張EMC＋SUSスティフナー",chipBenefit:"過酷環境でも長寿命・反りゼロ",chipSpec:"CTE≈8ppm / 低α線シリカ",art:t=>`
          <!-- Left: Package Cross-Section Showing Stiffener + EMC + Thermal Expansion Match -->
          <text x="172" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">熱による「反り」を抑え込む2重プロテクタ</text>
          <!-- Top SUS430 Anti-Warpage Stiffener Ring -->
          <rect x="34" y="88" width="276" height="16" rx="3" fill="url(#${t}_sus)" stroke="#334155" stroke-width="1.3"/>
          <rect x="96" y="88" width="152" height="16" fill="#ffffff" stroke="#64748b" stroke-dasharray="3 2"/>
          <text x="172" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">SUS430 反り防止ステンレス枠（8スリット付）</text>
          <!-- Black Silica EMC Mold Frame -->
          <rect x="34" y="104" width="276" height="58" rx="4" fill="url(#${t}_emc)" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="108" y="114" width="128" height="36" rx="3" fill="url(#${t}_teal)"/>
          <text x="172" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">BIONZ シリコンダイ保護</text>
          <!-- ABF Substrate -->
          <rect x="34" y="162" width="276" height="14" rx="2" fill="url(#${t}_pcb)"/>
          ${f(48,96,"1","#475569")}
          ${f(64,132,"2","#0f172a")}

          <!-- CTE Thermal Expansion Bar Chart (Super Clear for Beginners!) -->
          <rect x="28" y="186" width="288" height="84" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="172" y="202" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e293b">熱での伸びやすさ比較（近いほど割れない!）</text>
          <text x="38" y="220" font-size="9.5" font-weight="700" fill="#0f766e">シリコン</text>
          <rect x="98" y="211" width="26" height="11" rx="3" fill="#0d9488"/>
          <text x="130" y="220" font-size="9.2" font-weight="700" fill="#0f766e">3 ppm（基準）</text>
          <text x="38" y="238" font-size="9.5" font-weight="700" fill="#1e293b">高シリカEMC</text>
          <rect x="98" y="229" width="54" height="11" rx="3" fill="#334155"/>
          <text x="158" y="238" font-size="9.2" font-weight="800" fill="#16a34a">8 ppm（近い→○反らない）</text>
          <text x="38" y="256" font-size="9.5" font-weight="700" fill="#b91c1c">普通のプラ</text>
          <rect x="98" y="247" width="142" height="11" rx="3" fill="#ef4444"/>
          <text x="246" y="256" font-size="9.2" font-weight="800" fill="#dc2626">60ppm ×</text>

          <!-- Right: Microscope Loupe of 88wt% Fused-Silica Filler Beads -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#1e293b"/>
          <g clip-path="url(#${t}_loupe)">
            ${[[400,128,16],[436,122,18],[472,134,15],[392,164,17],[430,160,21],[470,168,17],[402,200,18],[440,202,16],[476,200,14],[416,142,7],[456,148,8],[416,182,8],[456,184,7],[382,144,6],[488,152,7]].map(([e,i,o])=>`<circle cx="${e}" cy="${i}" r="${o}" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1"/>`).join("")}
            <rect x="376" y="156" width="120" height="22" rx="5" fill="#0f172a" opacity="0.86"/>
            <text x="436" y="171" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">球状シリカ 88wt%</text>
          </g>
          ${y(436,166,68,"拡大：EMC内部構造","#334155")}
          <text x="436" y="254" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">極低α線シリカ球をぎっしり充填</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.5" fill="#475569">湿気・衝撃・ソフトエラーも遮断</text>
        `});case"xr_die_bulk_silicon":return l({code:"xr09",badge:"XR09",accent:"#0369a1",accentSoft:"#f0f9ff",accentDark:"#0c4a6e",title:"11N単結晶シリコン基板＆封止リング",metric:"純度 99.999999999%",analogyLine1:"爪先サイズ(約10mm角)の超高純度結晶の上に築かれた「電子のメガシティ」です。",analogyLine2:"外周を2重の銅・金城壁で囲い、切断時のヒビや湿気から街を守ります。",chipHow:"150μm薄化Si＋2重シール環",chipBenefit:"数十億回路の安定＆高放熱",chipSpec:"11N単結晶 / 16-IP統合",art:t=>`
          <!-- Left: 300mm Wafer -> Cutout to 10x10mm BIONZ XR Die -->
          <text x="108" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">300mm 11Nシリコン円盤</text>
          <circle cx="108" cy="156" r="68" fill="url(#${t}_si_blue)" stroke="#0284c7" stroke-width="2"/>
          <!-- Wafer Die Grid -->
          ${[-44,-22,0,22,44].map(e=>`<line x1="${108+e}" y1="92" x2="${108+e}" y2="220" stroke="#bae6fd" stroke-width="0.7" opacity="0.55"/><line x1="44" y1="${156+e}" x2="172" y2="${156+e}" stroke="#bae6fd" stroke-width="0.7" opacity="0.55"/>`).join("")}
          <!-- Highlighted Single BIONZ Die on Wafer -->
          <rect x="108" y="134" width="22" height="22" fill="#facc15" stroke="#ffffff" stroke-width="1.6"/>
          <path d="M 130 134 L 224 88 M 130 156 L 224 236" stroke="#eab308" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="108" y="246" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">不純物 1000億分の1以下</text>
          <text x="108" y="261" text-anchor="middle" font-size="9.5" fill="#475569">（11ナイン単結晶ウエハ）</text>

          <!-- Center-Right: Enlarged 10x10mm Die with Dual Crack-Stop Seal Ring & 16-IP City -->
          <rect x="224" y="84" width="154" height="154" rx="8" fill="#1e293b" stroke="url(#${t}_cu)" stroke-width="5"/>
          <rect x="232" y="92" width="138" height="138" rx="5" fill="none" stroke="url(#${t}_gold)" stroke-width="2.2"/>
          <!-- 4x4 IP City Blocks -->
          ${[["SLVS","#06b6d4"],["RAW","#0ea5e9"],["NR","#14b8a6"],["LUT","#f59e0b"],["AI NPU","#8b5cf6"],["ARM×4","#2563eb"],["AF DSP","#0d9488"],["8K動画","#e11d48"],["音声","#10b981"],["SRAM","#0284c7"],["DDR5X","#1d4ed8"],["C2PA","#d97706"],["CFx","#ea580c"],["EVF","#0284c7"],["USB/RF","#6366f1"],["PLL","#ec4899"]].map(([e,i],o)=>{const x=Math.floor(o/4),a=240+o%4*31,c=100+x*31;return`<rect x="${a}" y="${c}" width="27" height="27" rx="3" fill="${i}" opacity="0.92"/><text x="${a+13.5}" y="${c+16.5}" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fff">${e}</text>`}).join("")}
          ${f(224,108,"1","#d97706")}
          ${f(301,161,"2","#7c3aed")}
          <text x="301" y="256" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">約10×10mm に16専門区画を集積</text>

          <!-- Far Right: Vertical Back-Grind Cross-Section -->
          <rect x="394" y="84" width="142" height="154" rx="8" fill="#f0f9ff" stroke="#7dd3fc"/>
          <text x="465" y="102" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0c4a6e">横から見た断面</text>
          <rect x="410" y="114" width="110" height="16" rx="2" fill="url(#${t}_cu)"/>
          <text x="465" y="125" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fff">極薄回路層 (約10μm)</text>
          <rect x="410" y="130" width="110" height="58" rx="2" fill="url(#${t}_si)"/>
          <text x="465" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0">裏面を150μmまで</text>
          <text x="465" y="170" text-anchor="middle" font-size="9.5" font-weight="700" fill="#38bdf8">薄く研磨して放熱!</text>
          <text x="465" y="206" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9a3412">① 銅＋金の2重防壁が</text>
          <text x="465" y="220" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9a3412">ダイ切断ヒビを阻止</text>
          <text x="465" y="256" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">② XR2はAI NPUも1ダイ統合</text>
        `});case"xr_slvsec_rx_phy":return l({code:"xr10",badge:"XR10",accent:"#0891b2",accentSoft:"#ecfeff",accentDark:"#155e75",title:"SLVS-EC v3.0 8レーン超高速受信PHY",metric:"最大10Gbps × 8車線",analogyLine1:"センサーから殺到する膨大な画素データを受け止める「8車線ETC料金所」です。",analogyLine2:"1レーン毎に時計リズムを埋め込み、ズレずに同時到着させます。",chipHow:"クロック埋込 8車線SerDes",chipBenefit:"66MP連写・8Kを0遅延で取込",chipSpec:"8b/10b・ECC誤り訂正内蔵",art:t=>`
          <!-- Step 1: Exmor R Full-Frame CMOS Sensor -->
          <rect x="24" y="88" width="96" height="142" rx="8" fill="url(#${t}_si)" stroke="#06b6d4" stroke-width="1.8"/>
          <rect x="34" y="102" width="76" height="72" rx="4" fill="url(#${t}_teal)"/>
          <text x="72" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Exmor R</text>
          <text x="72" y="148" text-anchor="middle" font-size="9.5" fill="#ccfbf1">CMOSセンサー</text>
          <text x="72" y="164" text-anchor="middle" font-size="8.8" fill="#fef08a">33〜66MP RAW</text>
          <text x="72" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#67e8f9">毎秒数十億画素</text>
          <text x="72" y="212" text-anchor="middle" font-size="9.2" fill="#cbd5e1">の光を電気へ変換</text>
          ${f(34,96,"1","#0891b2")}

          <!-- Step 2: 8 Parallel SLVS-EC Differential Lanes with Embedded Clock -->
          <text x="206" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#155e75">8車線 SLVS-EC 超高速ハイウェイ</text>
          ${[0,1,2,3,4,5,6,7].map(e=>{const i=96+e*17;return`
                <line x1="122" y1="${i}" x2="288" y2="${i}" stroke="${e%2===0?"#06b6d4":"#0284c7"}" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>
                <rect x="${152+e%3*26}" y="${i-5}" width="24" height="10" rx="4" fill="#ffffff" stroke="#0891b2" stroke-width="1"/>
                <text x="${164+e%3*26}" y="${i+3}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0e7490">L${e}</text>
              `}).join("")}
          <rect x="134" y="230" width="144" height="36" rx="6" fill="#ecfeff" stroke="#06b6d4"/>
          <text x="206" y="245" text-anchor="middle" font-size="9.5" font-weight="800" fill="#155e75">クロック埋込＋低振幅200mV</text>
          <text x="206" y="259" text-anchor="middle" font-size="9" fill="#0e7490">車線ズレゼロ＆省電力伝送!</text>
          ${f(206,88,"2","#0284c7")}

          <!-- Step 3: On-Die RX PHY Equalizer + CDR + Deserializer + ECC -->
          <rect x="294" y="84" width="240" height="178" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.6"/>
          <text x="414" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">BIONZ XR 内部 SLVS-EC RX PHY</text>
          <!-- Sub-stage A: CTLE & CDR -->
          <rect x="308" y="114" width="96" height="62" rx="6" fill="#ffffff" stroke="#06b6d4" stroke-width="1.3"/>
          <text x="356" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">CTLE + CDR</text>
          <path d="M 320 156 Q 332 142 344 156 T 368 156 T 392 156" fill="none" stroke="#06b6d4" stroke-width="2"/>
          <text x="356" y="170" text-anchor="middle" font-size="8.6" fill="#334155">波形復元＆時計抽出</text>
          <!-- Arrow -->
          <line x1="406" y1="145" x2="424" y2="145" stroke="#0284c7" stroke-width="2.2" marker-end="url(#${t}_arr_blue)"/>
          <!-- Sub-stage B: Deserializer & ECC -->
          <rect x="428" y="114" width="94" height="62" rx="6" fill="#0284c7"/>
          <text x="475" y="133" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">並列復元＋ECC</text>
          <text x="475" y="149" text-anchor="middle" font-size="9" fill="#e0f2fe">直列→16bit画素</text>
          <text x="475" y="164" text-anchor="middle" font-size="9" fill="#fef08a">通信ミス自動修復</text>
          <!-- Output to ISP -->
          <rect x="308" y="190" width="214" height="58" rx="6" fill="#ffffff" stroke="#0284c7"/>
          <text x="415" y="210" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">③ 次の RAW ISP（XR11）へ直送!</text>
          <text x="415" y="227" text-anchor="middle" font-size="9.5" fill="#334155">1レーン最大10Gbps級 × 8〜16車線で</text>
          <text x="415" y="241" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">プロ連写でもデータ詰まり一切なし</text>
          ${f(308,98,"3","#0369a1")}
        `});case"xr_raw_isp_frontend":return l({code:"xr11",badge:"XR11",accent:"#0284c7",accentSoft:"#eff6ff",accentDark:"#1e40af",title:"16bit RAW フロントエンド現像ISP",metric:"内部16bit / 65,536階調",analogyLine1:"赤・緑・青の点画(ベイヤー配列)を瞬時にフルカラー写真へ変える「最初の厨房」です。",analogyLine2:"同時にレンズの歪みや色のズレも自動で真っ直ぐ補正します。",chipHow:"16bitデモザイク＋光学補正",chipBenefit:"滑らかな空＆白飛び・偽色抑制",chipSpec:"16bit線形演算 / 欠陥補正",art:t=>`
          <!-- Stage 1: Raw RGGB Bayer Mosaic Grid -->
          <rect x="22" y="72" width="128" height="196" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
          <text x="86" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">① センサーの生データ</text>
          ${[0,1,2,3].flatMap(e=>[0,1,2,3].map(i=>{const o=["#ef4444","#22c55e","#22c55e","#3b82f6"],x=["R","G","G","B"],d=e%2*2+i%2;return`<rect x="${38+i*24}" y="${102+e*24}" width="22" height="22" rx="3" fill="${o[d]}"/><text x="${49+i*24}" y="${117+e*24}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${x[d]}</text>`})).join("")}
          <text x="86" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">各マスは1色しか</text>
          <text x="86" y="230" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">記録していない点画</text>
          <text x="86" y="252" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">＋ レンズ歪み・欠陥点あり</text>
          ${f(30,80,"1","#ef4444")}

          <!-- Arrow 1 -> 2 -->
          <line x1="152" y1="168" x2="174" y2="168" stroke="#0284c7" stroke-width="2.8" marker-end="url(#${t}_arr_blue)"/>

          <!-- Stage 2: 16-bit Front-End ISP Processing Stack -->
          <rect x="178" y="72" width="186" height="196" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="271" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">② RAW フロントISP (4工程)</text>
          ${[["黒レベル(BLC)＆欠陥画素修復","#0f766e","真っ暗の基準合わせ＆白い点消し"],["16bit 高精度デモザイク計算","#2563eb","周囲のR/G/Bから全画素をフルカラー化"],["レンズ歪曲＆周辺光量補正","#7c3aed","樽型ゆがみ・四隅の暗さを自動修正"],["倍率色収差＆ブリージング補正","#d97706","輪郭の紫フリンジ・画角変化を抑制"]].map(([e,i,o],x)=>`
                <rect x="188" y="${102+x*39}" width="166" height="33" rx="6" fill="#ffffff" stroke="${i}" stroke-width="1.3"/>
                <rect x="188" y="${102+x*39}" width="6" height="33" rx="2" fill="${i}"/>
                <text x="200" y="${116+x*39}" font-size="9.6" font-weight="800" fill="#0f172a">${e}</text>
                <text x="200" y="${129+x*39}" font-size="8.4" fill="#475569">${o}</text>
              `).join("")}
          ${f(186,80,"2","#2563eb")}

          <!-- Arrow 2 -> 3 -->
          <line x1="366" y1="168" x2="388" y2="168" stroke="#16a34a" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>

          <!-- Stage 3: Smooth 16-bit Full-Color Photo Output -->
          <rect x="392" y="72" width="146" height="196" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
          <text x="465" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">③ 滑らかフルカラー</text>
          <!-- Mini Sunset Landscape Illustrating 16-bit Smooth Tones -->
          <defs>
            <linearGradient id="${t}_sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="55%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#fde047"/>
            </linearGradient>
          </defs>
          <rect x="406" y="102" width="118" height="86" rx="6" fill="url(#${t}_sky)" stroke="#16a34a" stroke-width="1.2"/>
          <circle cx="486" cy="136" r="14" fill="#fef9c3" opacity="0.92"/>
          <path d="M 406 188 L 444 150 L 474 172 L 496 154 L 524 188 Z" fill="#1e293b"/>
          <text x="465" y="208" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">65,536階調/色</text>
          <text x="465" y="224" text-anchor="middle" font-size="9.4" fill="#14532d">夕焼けのグラデーションも</text>
          <text x="465" y="238" text-anchor="middle" font-size="9.4" fill="#14532d">段差(バンディング)ゼロ!</text>
          <text x="465" y="256" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">偽色・モアレも大幅低減</text>
          ${f(400,80,"3","#16a34a")}
        `});case"xr_nr_detail_engine":return l({code:"xr12",badge:"XR12",accent:"#0d9488",accentSoft:"#f0fdfa",accentDark:"#115e59",title:"領域分割NR・回折低減＆7K縮小エンジン",metric:"質感維持＋7K→4K縮小",analogyLine1:"「ザラザラ雑音」と「まつ毛・髪の繊細な線」を自動で見分ける凄腕レタッチャーです。",analogyLine2:"夜空はツルツルに磨きつつ、人物の輪郭や細部の立体感はクッキリ残します。",chipHow:"領域分割ウェーブレットNR",chipBenefit:"高ISO夜景でも高精細＆立体感",chipSpec:"7K→4K オーバーサンプル",art:t=>`
          <!-- Top-Left: Ordinary NR (Blurs Hair Too!) -->
          <rect x="22" y="64" width="166" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(30,72,150,!1,"普通のノイズ除去")}
          <!-- Blurred Night Sky + Blurred Silhouette -->
          <rect x="34" y="102" width="142" height="94" rx="6" fill="#334155"/>
          <circle cx="105" cy="144" r="24" fill="#94a3b8" opacity="0.55"/>
          <path d="M 80 148 Q 105 112 130 148" fill="none" stroke="#cbd5e1" stroke-width="7" opacity="0.5"/>
          <text x="105" y="185" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fca5a5">髪も輪郭ものっぺりボケる</text>
          <text x="105" y="216" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">画面全体を一律に</text>
          <text x="105" y="232" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">ぼかしてしまうため</text>
          <text x="105" y="248" text-anchor="middle" font-size="9.8" font-weight="800" fill="#dc2626">質感や解像感が失われる</text>

          <!-- Center: Area-Specific NR (BIONZ XR) -->
          <rect x="198" y="64" width="186" height="206" rx="8" fill="#f0fdfa" stroke="#2dd4bf" stroke-width="1.4"/>
          ${n(206,72,170,!0,"領域分割NR（BIONZ XR）")}
          <!-- Split Scene: Smooth Night Sky + Razor-Sharp Hair/Edge -->
          <rect x="210" y="102" width="162" height="94" rx="6" fill="#0f172a"/>
          <!-- Smooth Sky Label -->
          <rect x="216" y="108" width="70" height="22" rx="4" fill="#0d9488"/>
          <text x="251" y="122" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fff">平坦な夜空→強NR</text>
          <!-- Crisp Detail Hair/Eyelash Strands -->
          ${[0,1,2,3,4,5].map(e=>`<path d="M ${260+e*14} 188 Q ${274+e*12} 146 ${298+e*11} 138" fill="none" stroke="#facc15" stroke-width="1.8"/>`).join("")}
          <rect x="290" y="168" width="78" height="22" rx="4" fill="#d97706"/>
          <text x="329" y="182" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">髪・輪郭→くっきり!</text>
          ${f(214,110,"1","#0d9488")}
          ${f(281,178,"2","#d97706")}
          <text x="291" y="216" text-anchor="middle" font-size="9.8" font-weight="800" fill="#115e59">① 平坦部だけノイズ強力消去</text>
          <text x="291" y="233" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9a3412">② 繊細な線はエッジ保護＆復元</text>
          <text x="291" y="251" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">＋ F16絞り時の回折ボケも補正</text>

          <!-- Right: 7K -> 4K Polyphase Oversampling Funnel -->
          <rect x="394" y="64" width="144" height="206" rx="8" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.3"/>
          <text x="466" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">③ 7K→4K 縮小</text>
          <!-- 7K Dense Bars -->
          <rect x="408" y="96" width="116" height="36" rx="5" fill="#1d4ed8"/>
          <text x="466" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">7K (33MP全域)</text>
          <text x="466" y="125" text-anchor="middle" font-size="8.6" fill="#bfdbfe">2.4倍の情報量で読出</text>
          <!-- Converging Funnel -->
          <polygon points="416,134 516,134 494,168 438,168" fill="#38bdf8" opacity="0.45" stroke="#0284c7" stroke-width="1.2"/>
          <text x="466" y="155" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">全画素凝縮!</text>
          <!-- 4K Ultra Crisp Output -->
          <rect x="424" y="170" width="84" height="36" rx="5" fill="#0d9488"/>
          <text x="466" y="186" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">超高精細 4K</text>
          <text x="466" y="199" text-anchor="middle" font-size="8.6" fill="#ccfbf1">モアレ・偽色激減</text>
          <text x="466" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">画素を間引かずに</text>
          <text x="466" y="241" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">ぎゅっと凝縮するので</text>
          <text x="466" y="256" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0d9488">4Kとは思えない解像感!</text>
          ${f(404,74,"3","#2563eb")}
        `});case"xr_color_3dlut_engine":return l({code:"xr13",badge:"XR13",accent:"#db2777",accentSoft:"#fdf2f8",accentDark:"#9d174d",title:"3D-LUT 色彩科学＆階調(DRO)エンジン",metric:"10bit 10億色 / S-Cinetone",analogyLine1:"映画監督の色作りを瞬時に再現する「チップ内蔵のプロ専属カラリスト」です。",analogyLine2:"AIが照明の色を見抜き、撮って出しでも人肌を美しく映画調に仕上げます。",chipHow:"立体3D-LUT＋AIホワイトバランス",chipBenefit:"編集なしでも美しい肌＆映画色",chipSpec:"33³立体表 / 10bit 4:2:2",art:t=>`
          <!-- Left: Deep Learning AWB + 3D-LUT Isometric RGB Color Cube -->
          <rect x="22" y="64" width="234" height="206" rx="8" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.2"/>
          <text x="139" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">① 3D-LUT 立体カラー変換キューブ</text>
          <!-- 3D Isometric Cube -->
          <polygon points="139,96 200,122 139,148 78,122" fill="#f472b6" stroke="#831843" stroke-width="1.4"/>
          <polygon points="78,122 139,148 139,208 78,182" fill="#34d399" stroke="#065f46" stroke-width="1.4"/>
          <polygon points="200,122 139,148 139,208 200,182" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.4"/>
          <!-- Lattice Grid Lines on 3D Cube -->
          <line x1="108" y1="109" x2="170" y2="135" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <line x1="170" y1="109" x2="108" y2="135" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <line x1="108" y1="135" x2="108" y2="195" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <line x1="170" y1="135" x2="170" y2="195" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <line x1="78" y1="152" x2="139" y2="178" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <line x1="200" y1="152" x2="139" y2="178" stroke="#fff" stroke-width="1" opacity="0.7"/>
          <!-- Axis Labels -->
          <text x="64" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">G(緑)</text>
          <text x="216" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">B(青)</text>
          <text x="139" y="126" text-anchor="middle" font-size="10" font-weight="800" fill="#831843">R(赤)</text>
          <!-- Deep Learning AWB Pill -->
          <rect x="34" y="218" width="210" height="42" rx="6" fill="#ffffff" stroke="#ec4899"/>
          <text x="139" y="234" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9d174d">AIディープラーニング AWB連動</text>
          <text x="139" y="250" text-anchor="middle" font-size="9.2" fill="#475569">日陰・電球下でも人肌と白を自然に再現</text>
          ${f(34,76,"1","#db2777")}

          <!-- Flow Arrows -->
          <path d="M 258 124 L 284 106 M 258 164 L 284 164 M 258 204 L 284 222" stroke="#db2777" stroke-width="2.4" marker-end="url(#${t}_arr_purple)"/>

          <!-- Right: 3 Vivid Color Modes Output -->
          <!-- Mode 1: S-Cinetone -->
          <rect x="290" y="66" width="246" height="62" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.3"/>
          <rect x="298" y="75" width="76" height="44" rx="5" fill="#e11d48"/>
          <text x="336" y="95" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">S-Cinetone</text>
          <text x="336" y="109" text-anchor="middle" font-size="8.6" fill="#ffe4e6">シネマ肌色</text>
          <text x="384" y="91" font-size="10.2" font-weight="800" fill="#9f1239">② 撮って出し映画ルック</text>
          <text x="384" y="107" font-size="9.2" fill="#475569">シネマ機VENICE譲りの</text>
          <text x="384" y="120" font-size="9.2" fill="#475569">柔らかく自然な肌とハイライト</text>

          <!-- Mode 2: S-Log3 + Custom User LUT -->
          <rect x="290" y="136" width="246" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
          <rect x="298" y="145" width="76" height="44" rx="5" fill="#2563eb"/>
          <text x="336" y="165" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">S-Log3</text>
          <text x="336" y="179" text-anchor="middle" font-size="8.6" fill="#dbeafe">15+Stop階調</text>
          <text x="384" y="161" font-size="10.2" font-weight="800" fill="#1e40af">③ 10bit 10億色＆独自LUT</text>
          <text x="384" y="177" font-size="9.2" fill="#475569">白飛び・黒潰れを広く残し</text>
          <text x="384" y="190" font-size="9.2" fill="#475569">好みのLUT適用しながら収録可</text>

          <!-- Mode 3: Creative Look & DRO Lv8 -->
          <rect x="290" y="206" width="246" height="62" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3"/>
          <rect x="298" y="215" width="76" height="44" rx="5" fill="#d97706"/>
          <text x="336" y="235" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">DRO Lv8</text>
          <text x="336" y="249" text-anchor="middle" font-size="8.6" fill="#fef3c7">逆光救済</text>
          <text x="384" y="231" font-size="10.2" font-weight="800" fill="#92400e">④ クリエイティブルック＆DRO</text>
          <text x="384" y="247" font-size="9.2" fill="#475569">10種の雰囲気プリセットと</text>
          <text x="384" y="260" font-size="9.2" fill="#475569">逆光の暗い顔だけ明るく補正</text>
        `});case"xr_ai_npu_systolic":return l({code:"xr14",badge:"XR14",accent:"#7c3aed",accentSoft:"#f5f3ff",accentDark:"#5b21b6",title:"統合AIプロセッシングユニット（NPU）",metric:"骨格・瞳を60回/秒推論",analogyLine1:"何百万枚もの写真で鍛えたAI頭脳を心臓部へ合体させた「超高速・掛け算工場」です。",analogyLine2:"後ろ向きの人の姿勢や飛ぶ鳥の瞳まで1秒に60回見抜き、ピントを離しません。",chipHow:"シストリックMAC行列(1ダイ統合)",chipBenefit:"人骨格・鳥・昆虫・車に爆速AF",chipSpec:"INT8/FP16 並列推論エンジン",art:t=>`
          <!-- Left: Input Live View Frame -->
          <rect x="22" y="76" width="114" height="178" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
          <text x="79" y="95" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">① 入力映像</text>
          <rect x="32" y="104" width="94" height="92" rx="6" fill="#e2e8f0" stroke="#64748b"/>
          <!-- Simple Silhouette of Person Turning Away + Bird -->
          <circle cx="62" cy="130" r="10" fill="#475569"/>
          <path d="M 48 164 Q 62 142 76 164 L 72 190 L 52 190 Z" fill="#475569"/>
          <path d="M 92 126 Q 102 116 114 124 Q 104 128 96 134 Z" fill="#0f766e"/>
          <text x="79" y="216" text-anchor="middle" font-size="9.4" font-weight="700" fill="#475569">後ろ向きの人や</text>
          <text x="79" y="230" text-anchor="middle" font-size="9.4" font-weight="700" fill="#475569">高速で飛ぶ野鳥</text>
          ${f(30,84,"1","#64748b")}

          <!-- Arrow 1 -> 2 -->
          <line x1="138" y1="162" x2="162" y2="162" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#${t}_arr_purple)"/>

          <!-- Center: Systolic MAC Tensor Array (Weights from Top, Pixels from Left) -->
          <rect x="166" y="64" width="196" height="206" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="264" y="83" text-anchor="middle" font-size="10.8" font-weight="800" fill="#5b21b6">② AI シストリックMAC配列</text>
          <!-- North Weight SRAM -->
          <rect x="206" y="92" width="136" height="22" rx="4" fill="#4c1d95"/>
          <text x="274" y="107" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ede9fe">AI学習済み重みデータ ↓</text>
          <!-- West Activation FIFO -->
          <rect x="174" y="122" width="24" height="106" rx="4" fill="#d97706"/>
          <text x="186" y="176" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" transform="rotate(-90 186 176)">画像特徴 →</text>
          <!-- 4x4 Systolic MAC Grid -->
          ${[0,1,2,3].flatMap(e=>[0,1,2,3].map(i=>{const o=208+i*34,x=122+e*27,d=(e+i)%2===0;return`<rect x="${o}" y="${x}" width="29" height="22" rx="4" fill="${d?"#7c3aed":"#8b5cf6"}" stroke="#ddd6fe"/><text x="${o+14.5}" y="${x+14.5}" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">×＋</text>`})).join("")}
          <text x="264" y="247" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">数千個の「掛け算＋足し算」を同時実行!</text>
          <text x="264" y="261" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">XR2世代は同一ダイ統合で低遅延＆省電力</text>
          ${f(174,72,"2","#7c3aed")}

          <!-- Arrow 2 -> 3 -->
          <line x1="364" y1="162" x2="388" y2="162" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Right: Real-Time Skeleton Pose & Eye-AF Recognition Output -->
          <rect x="392" y="64" width="146" height="206" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
          <text x="465" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">③ 姿勢＆瞳ロック!</text>
          <rect x="404" y="92" width="122" height="106" rx="6" fill="#0f172a"/>
          <!-- Human Skeleton Pose Nodes + Green Eye-AF Box -->
          <circle cx="446" cy="116" r="8" fill="none" stroke="#22c55e" stroke-width="1.8"/>
          <rect x="436" y="106" width="20" height="20" fill="none" stroke="#4ade80" stroke-width="1.6"/>
          <line x1="446" y1="124" x2="446" y2="156" stroke="#38bdf8" stroke-width="2"/>
          <line x1="428" y1="138" x2="464" y2="138" stroke="#38bdf8" stroke-width="2"/>
          <line x1="446" y1="156" x2="434" y2="184" stroke="#38bdf8" stroke-width="2"/>
          <line x1="446" y1="156" x2="458" y2="184" stroke="#38bdf8" stroke-width="2"/>
          ${[[446,124],[428,138],[464,138],[446,156],[434,184],[458,184]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="3.2" fill="#facc15"/>`).join("")}
          <!-- Bird Eye AF Box -->
          <rect x="484" y="114" width="28" height="22" rx="2" fill="none" stroke="#4ade80" stroke-width="1.6"/>
          <circle cx="498" cy="125" r="3" fill="#4ade80"/>
          <text x="498" y="148" text-anchor="middle" font-size="8.2" font-weight="700" fill="#4ade80">鳥の瞳AF</text>
          <!-- Recognized Subject Chips -->
          <text x="465" y="216" text-anchor="middle" font-size="9.6" font-weight="800" fill="#166534">認識できる被写体</text>
          <text x="465" y="233" text-anchor="middle" font-size="9.2" font-weight="700" fill="#14532d">人骨格・動物・鳥・昆虫</text>
          <text x="465" y="248" text-anchor="middle" font-size="9.2" font-weight="700" fill="#14532d">車・列車・飛行機まで自動!</text>
          ${f(400,72,"3","#16a34a")}
        `});case"xr_arm_cpu_cluster":return l({code:"xr15",badge:"XR15",accent:"#2563eb",accentSoft:"#eff6ff",accentDark:"#1e40af",title:"4コア ARM CPUクラスタ（2つのOS分業）",metric:"Linux ＋ μITRON 協調",analogyLine1:"メニュー画面係(Linux)とシャッター瞬時係(RTOS)を別チームに分けた司令塔です。",analogyLine2:"Wi-Fi通信中でもシャッターの反応が0.001秒も遅れない秘密の仕組みです。",chipHow:"4×Cortex-A35 非対称AMP",chipBenefit:"0.5秒爆速起動＆無遅延シャッター",chipSpec:'CXD90057 "Mira" 4コア',art:t=>`
          <!-- Left Team: Core 0-1 Linux OS (UI / Network / File System) -->
          <rect x="24" y="66" width="246" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <rect x="34" y="74" width="226" height="24" rx="6" fill="#2563eb"/>
          <text x="147" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">① Linux OS 担当（Core 0・Core 1）</text>
          <rect x="38" y="106" width="104" height="44" rx="5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.3"/>
          <text x="90" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e40af">Core 0</text>
          <text x="90" y="140" text-anchor="middle" font-size="8.8" fill="#475569">L1 I$/D$ + NEON</text>
          <rect x="152" y="106" width="104" height="44" rx="5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.3"/>
          <text x="204" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e40af">Core 1</text>
          <text x="204" y="140" text-anchor="middle" font-size="8.8" fill="#475569">L1 I$/D$ + NEON</text>
          <text x="147" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">担当：メニュー画面・タッチ操作</text>
          <text x="147" y="188" text-anchor="middle" font-size="9.5" fill="#334155">スマホ連携・Wi-Fi/USB・カード管理</text>
          <text x="147" y="203" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">→ 豊富な機能と使いやすさを重視!</text>

          <!-- Right Team: Core 2-3 uITRON RTOS (Hard Real-Time Camera Control) -->
          <rect x="290" y="66" width="246" height="148" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
          <rect x="300" y="74" width="226" height="24" rx="6" fill="#0d9488"/>
          <text x="413" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">② μITRON RTOS 担当（Core 2・3）</text>
          <rect x="304" y="106" width="104" height="44" rx="5" fill="#ffffff" stroke="#14b8a6" stroke-width="1.3"/>
          <text x="356" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#115e59">Core 2</text>
          <text x="356" y="140" text-anchor="middle" font-size="8.8" fill="#475569">マイクロ秒割込</text>
          <rect x="418" y="106" width="104" height="44" rx="5" fill="#ffffff" stroke="#14b8a6" stroke-width="1.3"/>
          <text x="470" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#115e59">Core 3</text>
          <text x="470" y="140" text-anchor="middle" font-size="8.8" fill="#475569">撮影シーケンス</text>
          <text x="413" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#115e59">担当：シャッター・露出・レンズ制御</text>
          <text x="413" y="188" text-anchor="middle" font-size="9.5" fill="#334155">AF指令・フラッシュ同調・連写リズム</text>
          <text x="413" y="203" text-anchor="middle" font-size="9" font-weight="700" fill="#0d9488">→ 1ミリ秒の遅れも許さない絶対優先!</text>

          <!-- Bottom Shared Coherent L2 Cache & IPC Crossbar -->
          <path d="M 147 214 L 147 228 M 413 214 L 413 228" stroke="#d97706" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>
          <rect x="24" y="230" width="512" height="42" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
          <text x="280" y="248" text-anchor="middle" font-size="10.6" font-weight="800" fill="#92400e">③ 共有L2キャッシュ ＋ GIC高速割込クロスバー（2つのOSを瞬時連携）</text>
          <text x="280" y="264" text-anchor="middle" font-size="9.5" fill="#78350f">電源ONから約0.5秒で即撮影スタンバイ！通信中でもシャッターの切れ味が落ちない</text>
        `});default:return null}}function C(r){switch(r){case"xr_sa_dsp_af_core":return l({code:"xr16",badge:"XR16",accent:"#d97706",accentSoft:"#fffbeb",accentDark:"#92400e",title:'ソニー独自 SA DSP ("sabin") AF/IBIS核',metric:"毎秒60〜120回 ピント演算",analogyLine1:"飛ぶ野鳥の距離計算と手ブレ打ち消しを同時に解く「ソニー秘伝の算術エンジン」です。",analogyLine2:"人の脳より何十倍も速くレンズモーターと5軸手ブレ補正へ指令を出します。",chipHow:"32bit独自DSP＋位相差相関器",chipBenefit:"動体ガチピン＆8.0段手ブレ補正",chipSpec:"759点PDAF / 60–120Hz制御",art:t=>`
          <!-- Left: Left/Right Phase-Detection Waveforms (PDAF) -->
          <rect x="22" y="66" width="166" height="202" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="105" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">① 左右の像のズレ検出</text>
          <!-- Wave Box -->
          <rect x="32" y="96" width="146" height="84" rx="6" fill="#0f172a"/>
          <path d="M 42 156 Q 62 156 72 114 Q 82 156 102 156" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
          <path d="M 74 156 Q 94 156 104 114 Q 114 156 134 156" fill="none" stroke="#fb923c" stroke-width="2.4"/>
          <line x1="72" y1="108" x2="104" y2="108" stroke="#facc15" stroke-width="1.8" marker-start="url(#${t}_arr_gold)" marker-end="url(#${t}_arr_gold)"/>
          <text x="88" y="104" text-anchor="middle" font-size="8.5" font-weight="800" fill="#facc15">ズレ量 Δ</text>
          <text x="64" y="172" text-anchor="middle" font-size="8.5" font-weight="700" fill="#38bdf8">左画素</text>
          <text x="122" y="172" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fb923c">右画素</text>
          <!-- Gyro Input -->
          <rect x="32" y="190" width="146" height="66" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
          <text x="105" y="208" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">＋ 高速ジャイロセンサー</text>
          <text x="105" y="224" text-anchor="middle" font-size="9" fill="#78350f">カメラの上下・左右・回転</text>
          <text x="105" y="238" text-anchor="middle" font-size="9" fill="#78350f">手ブレ角度を1秒1000回測定</text>
          ${f(30,74,"1","#0284c7")}

          <!-- Arrow 1 -> 2 -->
          <line x1="190" y1="164" x2="214" y2="164" stroke="#d97706" stroke-width="2.8" marker-end="url(#${t}_arr_gold)"/>

          <!-- Center: Sony SA DSP "sabin" Real-Time Core -->
          <rect x="218" y="84" width="136" height="162" rx="10" fill="url(#${t}_cu)" stroke="#7c2d12" stroke-width="1.8" filter="url(#${t}_shadow)"/>
          <text x="286" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">SA DSP</text>
          <text x="286" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fef08a">"sabin" 32bit</text>
          <rect x="230" y="138" width="112" height="42" rx="5" fill="#7c2d12" opacity="0.6"/>
          <text x="286" y="155" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">759点 位相差相関</text>
          <text x="286" y="170" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fef08a">距離＆未来位置予測</text>
          <rect x="230" y="188" width="112" height="44" rx="5" fill="#7c2d12" opacity="0.6"/>
          <text x="286" y="206" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">5軸 PIDサーボ計算</text>
          <text x="286" y="221" text-anchor="middle" font-size="9" fill="#ffedd5">毎秒60〜120回同時指令!</text>
          ${f(226,92,"2","#92400e")}

          <!-- Arrows 2 -> 3A & 3B -->
          <path d="M 356 138 L 382 122 M 356 194 L 382 212" stroke="#d97706" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <!-- Right Top: XD Linear Motor AF Drive -->
          <rect x="386" y="68" width="152" height="94" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <text x="462" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">③ レンズAF即座駆動</text>
          <rect x="404" y="98" width="116" height="24" rx="12" fill="#dbeafe" stroke="#2563eb"/>
          <ellipse cx="462" cy="110" rx="10" ry="12" fill="#38bdf8" stroke="#1e40af" stroke-width="1.4"/>
          <line x1="416" y1="110" x2="444" y2="110" stroke="#2563eb" stroke-width="2" marker-end="url(#${t}_arr_blue)"/>
          <line x1="508" y1="110" x2="480" y2="110" stroke="#2563eb" stroke-width="2" marker-end="url(#${t}_arr_blue)"/>
          <text x="462" y="139" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">ズレ量から移動量を1発算出</text>
          <text x="462" y="153" text-anchor="middle" font-size="9" fill="#334155">迷いゼロでピタッと合焦!</text>

          <!-- Right Bottom: 5-Axis IBIS Sensor Shift -->
          <rect x="386" y="172" width="152" height="96" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <text x="462" y="192" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">④ 5軸IBIS 逆向き補正</text>
          <rect x="434" y="202" width="56" height="32" rx="4" fill="url(#${t}_teal)" stroke="#0f766e"/>
          <text x="462" y="221" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">センサー</text>
          <path d="M 416 218 H 430 M 508 218 H 494 M 462 195 V 200 M 462 241 V 236" stroke="#16a34a" stroke-width="2"/>
          <text x="462" y="256" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">手ブレと真逆へ1μm制御</text>
        `});case"xr_video_codec_hevc":return l({code:"xr17",badge:"XR17",accent:"#e11d48",accentSoft:"#fff1f2",accentDark:"#9f1239",title:"8K/4K 10bit 4:2:2 動画HEVC圧縮エンジン",metric:"画質維持で 約1/30圧縮",analogyLine1:"巨大な生動画を、見た目の美しさを保ったまま1/30へ畳む「超高速・自動圧縮工場」です。",analogyLine2:"専用ハード回路が担当するため、CPUが熱くならず長時間の4K/8K録画ができます。",chipHow:"CTU四分木＋動き予測＋CABAC",chipBenefit:"低発熱・長時間4K60p/8K収録",chipSpec:"HEVC 10bit 4:2:2 / 600Mbps",art:t=>`
          <!-- Step 1: Giant Uncompressed Video Stream -->
          <rect x="22" y="76" width="112" height="178" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="78" y="96" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e40af">① 巨大な生映像</text>
          ${[0,1,2,3,4].map(e=>`<rect x="${34+e*3}" y="${108+e*16}" width="76" height="22" rx="3" fill="#2563eb" opacity="${.55+e*.1}" stroke="#ffffff"/>`).join("")}
          <text x="78" y="208" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">約 12 Gbps超!</text>
          <text x="78" y="224" text-anchor="middle" font-size="9" fill="#334155">そのまま保存すると</text>
          <text x="78" y="238" text-anchor="middle" font-size="9" fill="#334155">1分でカードが満杯!</text>
          ${f(30,84,"1","#2563eb")}

          <line x1="136" y1="164" x2="158" y2="164" stroke="#e11d48" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>

          <!-- Step 2: HEVC Recursive CTU Quadtree + Motion Estimation + CABAC -->
          <rect x="162" y="64" width="224" height="206" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
          <text x="274" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">② HEVC 専用圧縮回路（賢く間引く）</text>
          <!-- Visual Recursive CTU Quadtree Grid (64 -> 32 -> 16 -> 8) -->
          <rect x="176" y="94" width="108" height="108" rx="4" fill="#0f172a" stroke="#e11d48" stroke-width="1.6"/>
          <!-- Big 64x64 Quiet Sky Block -->
          <rect x="178" y="96" width="52" height="52" fill="#0284c7" opacity="0.7" stroke="#facc15" stroke-width="1.2"/>
          <text x="204" y="120" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">平坦な空</text>
          <text x="204" y="132" text-anchor="middle" font-size="8" fill="#fef08a">大きく64×64</text>
          <!-- Medium 32x32 Blocks -->
          <rect x="230" y="96" width="52" height="26" fill="#0d9488" opacity="0.7" stroke="#facc15" stroke-width="1"/>
          <rect x="178" y="148" width="52" height="52" fill="#475569" opacity="0.7" stroke="#facc15" stroke-width="1"/>
          <!-- Fine 16x16 & 8x8 Detailed Face/Moving Subject Blocks -->
          ${[0,1].flatMap(e=>[0,1].map(i=>`<rect x="${230+i*26}" y="${122+e*26}" width="26" height="26" fill="#e11d48" opacity="0.78" stroke="#facc15" stroke-width="1"/>`)).join("")}
          ${[0,1,2,3].flatMap(e=>[0,1,2,3].map(i=>`<rect x="${230+i*13}" y="${174+e*6.5}" width="13" height="6.5" fill="#fb7185" stroke="#fef08a" stroke-width="0.6"/>`)).join("")}
          <text x="256" y="152" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">動く顔は</text>
          <text x="256" y="164" text-anchor="middle" font-size="8" font-weight="800" fill="#fef08a">細かく分割!</text>

          <!-- Right Sub-steps inside Codec -->
          <rect x="292" y="96" width="84" height="48" rx="5" fill="#ffffff" stroke="#fb7185"/>
          <text x="334" y="113" text-anchor="middle" font-size="9.4" font-weight="800" fill="#9f1239">動き予測(ME)</text>
          <text x="334" y="127" text-anchor="middle" font-size="8.4" fill="#475569">前コマとの</text>
          <text x="334" y="138" text-anchor="middle" font-size="8.4" fill="#475569">差分だけ記録</text>

          <rect x="292" y="152" width="84" height="50" rx="5" fill="#be123c"/>
          <text x="334" y="170" text-anchor="middle" font-size="9.4" font-weight="800" fill="#ffffff">CABAC圧縮</text>
          <text x="334" y="184" text-anchor="middle" font-size="8.4" fill="#ffe4e6">統計記号化で</text>
          <text x="334" y="196" text-anchor="middle" font-size="8.4" fill="#fef08a">ムダを極限削減</text>

          <text x="274" y="226" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9f1239">CPUを使わず専用シリコン回路だけで処理!</text>
          <text x="274" y="242" text-anchor="middle" font-size="9.2" fill="#475569">→ 消費電力と発熱を劇的にカット</text>
          <text x="274" y="258" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">10bit 4:2:2 豊かな色情報も劣化なし</text>
          ${f(170,72,"2","#e11d48")}

          <line x1="388" y1="164" x2="408" y2="164" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Step 3: Compact Pro XAVC Output -->
          <rect x="412" y="76" width="126" height="178" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <text x="475" y="96" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">③ 高画質ファイル</text>
          <rect x="426" y="110" width="98" height="40" rx="6" fill="#be123c"/>
          <text x="475" y="128" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">XAVC HS</text>
          <text x="475" y="142" text-anchor="middle" font-size="8.6" fill="#ffe4e6">高効率 HEVC/H.265</text>
          <rect x="426" y="158" width="98" height="40" rx="6" fill="#d97706"/>
          <text x="475" y="176" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">XAVC S-I</text>
          <text x="475" y="190" text-anchor="middle" font-size="8.6" fill="#fef3c7">All-Intra 600Mbps</text>
          <text x="475" y="218" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">編集もサクサク</text>
          <text x="475" y="234" text-anchor="middle" font-size="9.2" fill="#14532d">カードへ余裕保存!</text>
          ${f(420,84,"3","#16a34a")}
        `});case"xr_audio_dsp_noisecut":return l({code:"xr18",badge:"XR18",accent:"#0891b2",accentSoft:"#ecfeff",accentDark:"#155e75",title:"4ch音声DSP ＆ AI風切り音ノイズ除去",metric:"4ch / 32bit Float対応",analogyLine1:"風音やレンズ駆動音だけを見分けて消し、声だけを浮かび上がらせる「内蔵音響ミキサー」です。",analogyLine2:"映像フレームと同じ時計で録音するため、長時間撮影でも音ズレしません。",chipHow:"FFT周波数分離＋AIノイズ低減",chipBenefit:"屋外ロケでも声クリア・音割れ無",chipSpec:"4ch 24bit/32bit Float",art:t=>`
          <!-- Step 1: Noisy Mic Input Waveform -->
          <rect x="22" y="70" width="144" height="194" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="94" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="#991b1b">① マイク入力（雑音混在）</text>
          <rect x="32" y="100" width="124" height="76" rx="6" fill="#0f172a"/>
          <!-- Red Wind Rumble + Cyan Voice Wave Combined -->
          <path d="M 38 138 Q 48 106 58 138 T 78 138 T 98 138 T 118 138 T 148 138" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 2"/>
          <path d="M 38 138 L 44 126 L 50 152 L 56 112 L 64 162 L 72 118 L 80 154 L 88 122 L 96 158 L 104 114 L 112 152 L 122 128 L 132 148 L 146 138" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="94" y="194" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">× 風のボボボ音</text>
          <text x="94" y="210" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">× ズーム/AF駆動音</text>
          <text x="94" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0369a1">＋ 人の話し声（4ch）</text>
          <text x="94" y="248" text-anchor="middle" font-size="8.8" fill="#475569">MIシュー直接デジタル入力</text>
          ${f(30,78,"1","#dc2626")}

          <line x1="168" y1="158" x2="188" y2="158" stroke="#0891b2" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>

          <!-- Step 2: 8-Band FFT AI Spectral Subtraction Equalizer -->
          <rect x="192" y="64" width="184" height="206" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
          <text x="284" y="84" text-anchor="middle" font-size="10.6" font-weight="800" fill="#155e75">② 音声DSP（AI周波数分離）</text>
          <rect x="204" y="94" width="160" height="96" rx="6" fill="#0f172a"/>
          <!-- 8 FFT Bars: Low wind cut (red crossed), Mid voice preserved (emerald/cyan), High hiss cut -->
          ${[[24,"#ef4444","風",!0],[20,"#ef4444","揺",!0],[56,"#22c55e","声",!1],[70,"#22c55e","声",!1],[62,"#22c55e","声",!1],[48,"#38bdf8","倍",!1],[24,"#f97316","モ",!0],[18,"#ef4444","雑",!0]].map(([e,i,o,x],d)=>{const a=212+d*18.5,c=Number(e);return`
                <rect x="${a}" y="${174-c}" width="13" height="${c}" rx="2" fill="${i}" opacity="${x?.38:.95}"/>
                ${x?`<line x1="${a}" y1="${174-c}" x2="${a+13}" y2="174" stroke="#fca5a5" stroke-width="1.5"/>`:""}
                <text x="${a+6.5}" y="185" text-anchor="middle" font-size="7.6" font-weight="700" fill="#e2e8f0">${o}</text>
              `}).join("")}
          <text x="284" y="210" text-anchor="middle" font-size="9.6" font-weight="800" fill="#155e75">AIが雑音帯域だけリアルタイム削減!</text>
          <text x="284" y="227" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">32bit Float演算で急な大声も音割れゼロ</text>
          <text x="284" y="246" text-anchor="middle" font-size="9.2" fill="#334155">映像フレームと完全リップシンク同期</text>
          ${f(200,72,"2","#0891b2")}

          <line x1="378" y1="158" x2="398" y2="158" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Step 3: Clean Lip-Synced 4-Ch Output -->
          <rect x="402" y="70" width="136" height="194" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <text x="470" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">③ クリアな音声完成</text>
          <rect x="412" y="100" width="116" height="76" rx="6" fill="#0f172a"/>
          <path d="M 418 138 Q 432 138 442 122 Q 452 154 462 114 Q 472 162 482 122 Q 492 152 502 136 Q 512 138 522 138" fill="none" stroke="#4ade80" stroke-width="2.4"/>
          <text x="470" y="196" text-anchor="middle" font-size="9.8" font-weight="800" fill="#166534">声だけクッキリ抽出!</text>
          <text x="470" y="214" text-anchor="middle" font-size="9" fill="#14532d">CH1–2：メイン指向性</text>
          <text x="470" y="229" text-anchor="middle" font-size="9" fill="#14532d">CH3–4：環境音/保険</text>
          <text x="470" y="248" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">後編集いらずのプロ音質</text>
          ${f(410,78,"3","#16a34a")}
        `});case"xr_sram_linebuffer":return l({code:"xr19",badge:"XR19",accent:"#0284c7",accentSoft:"#f0f9ff",accentDark:"#0369a1",title:"オンダイ超高速 6T-SRAM ラインバッファ",metric:"応答 <1ns / 消費電力1/10",analogyLine1:"料理人のすぐ手元にある「超高速・食材トレイ」です。",analogyLine2:"いちいち冷蔵庫(外部DRAM)へ取りに行かず、目の前で連続調理するため爆速＆省エネ!",chipHow:"6トランジスタSRAM 並列配列",chipBenefit:"電池長持ち＆低遅延ISP処理",chipSpec:"遅延 <1ns / ECC誤り訂正付",art:t=>`
          <!-- Top: Fast On-Die SRAM Loop (1ns, Low Power) -->
          <rect x="22" y="64" width="320" height="114" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
          <text x="182" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">① チップ内蔵 SRAM（目の前の手元トレイ）</text>
          <rect x="36" y="94" width="96" height="58" rx="6" fill="url(#${t}_teal)"/>
          <text x="84" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">ISP / AI NPU</text>
          <text x="84" y="134" text-anchor="middle" font-size="9" fill="#ccfbf1">計算中の画素</text>
          <path d="M 134 114 H 188" stroke="#16a34a" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>
          <path d="M 188 134 H 134" stroke="#16a34a" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>
          <text x="161" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">&lt; 1 ns!</text>
          <!-- 8-Bank Butterfly SRAM Array Visual -->
          <rect x="192" y="94" width="136" height="58" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="1.4"/>
          ${[0,1,2,3].map(e=>`<rect x="200" y="${100+e*12}" width="54" height="9" rx="2" fill="#7dd3fc"/><rect x="266" y="${100+e*12}" width="54" height="9" rx="2" fill="#7dd3fc"/>`).join("")}
          <rect x="257" y="98" width="6" height="49" fill="#facc15"/>
          <text x="182" y="168" text-anchor="middle" font-size="9.8" font-weight="800" fill="#15803d">外へ出ずに超高速往復 → 往復電力 1/10 以下!</text>

          <!-- Bottom: Slow External DRAM Comparison -->
          <rect x="22" y="186" width="320" height="86" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="182" y="205" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">比較：毎回 外部DRAM(2階)へ往復すると…</text>
          <rect x="36" y="215" width="76" height="32" rx="5" fill="#64748b"/>
          <text x="74" y="235" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">計算回路</text>
          <path d="M 114 231 H 236" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3" marker-start="url(#${t}_arr_red)" marker-end="url(#${t}_arr_red)"/>
          <text x="175" y="224" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">待ち時間 約30倍・発熱大!</text>
          <rect x="240" y="215" width="88" height="32" rx="5" fill="#1e40af"/>
          <text x="284" y="235" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">外部DRAM</text>
          <text x="182" y="263" text-anchor="middle" font-size="9.2" fill="#7f1d1d">だから処理途中の行データ(ライン)は必ず内蔵SRAMに置く!</text>

          <!-- Right: 6T-SRAM Cell & Line-Buffer Window Illustration -->
          <rect x="354" y="64" width="184" height="208" rx="8" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="446" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">② ラインバッファの働き</text>
          <!-- Image Sensor Scanning Lines -->
          <rect x="368" y="96" width="156" height="72" rx="5" fill="#0f172a"/>
          ${[0,1,2,3,4].map(e=>`<rect x="376" y="${104+e*12}" width="140" height="8" rx="2" fill="${e>=1&&e<=3?"#38bdf8":"#334155"}"/>`).join("")}
          <rect x="373" y="114" width="146" height="36" rx="3" fill="none" stroke="#facc15" stroke-width="1.8"/>
          <rect x="392" y="123" width="108" height="17" rx="4" fill="#0f172a" opacity="0.88"/>
          <text x="446" y="135" text-anchor="middle" font-size="9" font-weight="800" fill="#fef08a">上下数行を同時保持!</text>
          <text x="446" y="186" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0c4a6e">上下左右の画素を同時に参照</text>
          <text x="446" y="202" text-anchor="middle" font-size="9" fill="#334155">デモザイク・ノイズ除去・</text>
          <text x="446" y="216" text-anchor="middle" font-size="9" fill="#334155">AI畳み込みを1回で一気に計算!</text>
          <rect x="368" y="228" width="156" height="34" rx="5" fill="#ffffff" stroke="#0284c7"/>
          <text x="446" y="243" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">6トランジスタ(6T)セル構造</text>
          <text x="446" y="256" text-anchor="middle" font-size="8.6" fill="#475569">リフレッシュ不要＆ECC自動修復</text>
        `});case"xr_ddr_mem_controller":return l({code:"xr20",badge:"XR20",accent:"#1d4ed8",accentSoft:"#eff6ff",accentDark:"#1e3a8a",title:"256bit メモリ制御＆プリ連写リング調停",metric:"QoS優先制御 / 256bit幅",analogyLine1:"EVF・連写・AI・8Kが同時にメモリを使っても渋滞させない「凄腕の交通整理員」です。",analogyLine2:"シャッター半押し中の1秒間を常時ループ録画する“プリ撮影”もここが管理します。",chipHow:"優先度QoS調停＋リングバッファ",chipBenefit:"連写中もEVF滑らか＆プリ連写",chipSpec:"256bit幅 / 8533 MT/s PHY",art:t=>`
          <!-- Left: 4 Competing High-Speed Clients -->
          <text x="86" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">① 同時に押し寄せる4要求</text>
          ${[["最優先! EVF表示","#dc2626","#fef2f2","途切れ絶対NG"],["高優先 RAW連写","#d97706","#fffbeb","30コマ/秒書込"],["中優先 AI NPU","#7c3aed","#f5f3ff","骨格・瞳推論"],["通常 8K動画保存","#0284c7","#f0f9ff","カードへ順次"]].map(([e,i,o,x],d)=>`
                <rect x="20" y="${82+d*47}" width="134" height="39" rx="6" fill="${o}" stroke="${i}" stroke-width="1.4"/>
                <text x="87" y="${99+d*47}" text-anchor="middle" font-size="9.6" font-weight="800" fill="${i}">${e}</text>
                <text x="87" y="${113+d*47}" text-anchor="middle" font-size="8.4" fill="#475569">${x}</text>
                <line x1="156" y1="${101+d*47}" x2="196" y2="154" stroke="${i}" stroke-width="2" marker-end="url(#${t}_arr_blue)"/>
              `).join("")}

          <!-- Center: QoS Traffic Arbiter + Pre-Capture Circular Ring-Buffer Wheel -->
          <rect x="200" y="68" width="184" height="202" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="292" y="88" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1e40af">② QoS信号機＆リング保存</text>
          <!-- Pre-Capture Circular Ring Buffer Illustration -->
          <circle cx="292" cy="152" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="10"/>
          <path d="M 292 106 A 46 46 0 1 1 250 172" fill="none" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
          <circle cx="292" cy="152" r="24" fill="#1e40af"/>
          <text x="292" y="149" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">QoS</text>
          <text x="292" y="162" text-anchor="middle" font-size="8.4" fill="#fde047">交通整理</text>
          <text x="292" y="102" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1d4ed8">最新コマ上書↻</text>
          <!-- Pre-Capture Explanation -->
          <rect x="212" y="210" width="160" height="50" rx="6" fill="#ffffff" stroke="#93c5fd"/>
          <text x="292" y="226" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">プリ撮影リングバッファ</text>
          <text x="292" y="240" text-anchor="middle" font-size="8.6" fill="#334155">全押しする最大1秒前の瞬間も</text>
          <text x="292" y="253" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0d9488">輪っか状メモリから遡って記録!</text>
          ${f(208,76,"2","#2563eb")}

          <!-- Right: 4x64bit (=256bit) LPDDR5X PHY Lanes to PoP Memory -->
          ${[112,146,180,214].map(e=>`<line x1="386" y1="${e}" x2="420" y2="${e}" stroke="#1d4ed8" stroke-width="2.8" marker-start="url(#${t}_arr_blue)" marker-end="url(#${t}_arr_blue)"/><text x="403" y="${e-5}" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">64b</text>`).join("")}
          <rect x="424" y="76" width="114" height="186" rx="8" fill="url(#${t}_dram)" stroke="#1e3a8a" stroke-width="1.5"/>
          <text x="481" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">③ LPDDR5X</text>
          <text x="481" y="118" text-anchor="middle" font-size="9.4" fill="#dbeafe">PoP 4段DRAM</text>
          <rect x="436" y="132" width="90" height="50" rx="5" fill="#ffffff" opacity="0.16"/>
          <text x="481" y="152" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fef08a">256bit 並列</text>
          <text x="481" y="168" text-anchor="middle" font-size="9" fill="#ffffff">8533 MT/s 駆動</text>
          <text x="481" y="206" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">EVFを最優先して</text>
          <text x="481" y="222" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fef08a">カクつきゼロ保証!</text>
          <text x="481" y="246" text-anchor="middle" font-size="8.6" fill="#bfdbfe">省電力モード自動切替</text>
          ${f(432,84,"3","#1e3a8a")}
        `});case"xr_c2pa_crypto_enclave":return l({code:"xr21",badge:"XR21",accent:"#d97706",accentSoft:"#fffbeb",accentDark:"#92400e",title:"C2PA 真正性・ハードウェア暗号金庫",metric:"改ざん不能 電子署名刻印",analogyLine1:"「AI偽造ではなくカメラで撮った本物の写真だ」と証明するチップ内蔵の鉄壁金庫です。",analogyLine2:"もし誰かがチップを削って鍵を盗もうとすると、金線の網が切れて鍵を瞬時消去します。",chipHow:"秘密鍵金庫＋蛇行タンパー網",chipBenefit:"報道・作品の「本物証明」対応",chipSpec:"C2PA / ECDSA + SHA-256",art:t=>`
          <!-- Step 1: Real Camera Capture -->
          <rect x="20" y="80" width="114" height="170" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
          <text x="77" y="100" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e293b">① 撮影の瞬間</text>
          <!-- Camera Icon -->
          <rect x="42" y="118" width="70" height="48" rx="7" fill="#334155"/>
          <rect x="58" y="110" width="24" height="10" rx="2" fill="#475569"/>
          <circle cx="77" cy="142" r="15" fill="#0ea5e9" stroke="#e2e8f0" stroke-width="2.5"/>
          <circle cx="77" cy="142" r="7" fill="#0f172a"/>
          <text x="77" y="188" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">撮った瞬間の</text>
          <text x="77" y="203" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">RAW画素＋3D深度</text>
          <text x="77" y="220" text-anchor="middle" font-size="9" fill="#0369a1">ハッシュ指紋を作成</text>
          ${f(28,88,"1","#475569")}

          <line x1="136" y1="164" x2="160" y2="164" stroke="#d97706" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <!-- Step 2: Octagonal Crypto Vault Armored with Serpentine Active-Shield Mesh -->
          <rect x="164" y="64" width="218" height="206" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <text x="273" y="83" text-anchor="middle" font-size="10.8" font-weight="800" fill="#92400e">② チップ内蔵・耐タンパー金庫</text>
          <!-- Octagonal Fortress -->
          <polygon points="236,96 310,96 344,126 344,180 310,210 236,210 202,180 202,126" fill="#1e293b" stroke="url(#${t}_gold)" stroke-width="3.2"/>
          <!-- Continuous Gold Serpentine Active-Shield Mesh Over Vault -->
          <path d="M 218 122 H 328 V 134 H 218 V 146 H 328 V 158 H 218 V 170 H 328 V 182 H 218" fill="none" stroke="#eab308" stroke-width="1.5" opacity="0.55"/>
          <!-- Central Key & Lock Icon -->
          <rect x="242" y="128" width="62" height="52" rx="7" fill="#0f172a" stroke="#facc15" stroke-width="1.8"/>
          <circle cx="273" cy="147" r="9" fill="none" stroke="#facc15" stroke-width="2.4"/>
          <rect x="263" y="153" width="20" height="17" rx="3" fill="#facc15"/>
          <text x="273" y="198" text-anchor="middle" font-size="9" font-weight="800" fill="#fde047">個体秘密鍵（外部不出!）</text>
          <text x="273" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">金色の蛇行メッシュで厳重ガード</text>
          <text x="273" y="246" text-anchor="middle" font-size="9" fill="#78350f">物理ハッキングを検知すると鍵を自動消去!</text>
          <text x="273" y="261" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b45309">工場の最終出荷時に署名鍵を焼き込み</text>
          ${f(172,72,"2","#d97706")}

          <line x1="384" y1="164" x2="408" y2="164" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Step 3: C2PA Certified Authentic Image -->
          <rect x="412" y="72" width="126" height="186" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
          <text x="475" y="92" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">③ 本物の写真証明</text>
          <!-- Photo Card with Verified C2PA Seal -->
          <rect x="426" y="104" width="98" height="72" rx="6" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
          <rect x="434" y="112" width="82" height="36" rx="3" fill="#bae6fd"/>
          <path d="M 434 148 L 460 126 L 480 140 L 496 128 L 516 148 Z" fill="#0f766e"/>
          <circle cx="508" cy="162" r="14" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>
          <text x="508" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">✓</text>
          <text x="462" y="165" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">C2PA署名済</text>
          <text x="475" y="198" text-anchor="middle" font-size="9.4" font-weight="800" fill="#166534">1ピクセルでも改ざん</text>
          <text x="475" y="213" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">→ 即座に見抜ける!</text>
          <text x="475" y="236" text-anchor="middle" font-size="8.8" fill="#14532d">生成AIフェイク対策の</text>
          <text x="475" y="249" text-anchor="middle" font-size="8.8" fill="#14532d">国際標準「出生証明書」</text>
          ${f(420,80,"3","#16a34a")}
        `});case"xr_pcie_cfx_dma":return l({code:"xr22",badge:"XR22",accent:"#ea580c",accentSoft:"#fff7ed",accentDark:"#9a3412",title:"PCIe Gen4 CFexpress DMA 爆速書出",metric:"最大1.6GB/s / 同時2枚記録",analogyLine1:"CPUの手を借りずに連写データをカードへ直送する「全自動・高速ベルトコンベア」です。",analogyLine2:"書き込み中でもカメラ操作やAFが一切重くならず、2枚同時バックアップも余裕です。",chipHow:"CPU迂回DMA＋NVMe並列制御",chipBenefit:"連写後の待ち時間ほぼゼロ!",chipSpec:"PCIe Gen4 / UHS-II 同時対応",art:t=>`
          <!-- Top Comparison: BAD (CPU Copying Manually) -->
          <rect x="22" y="64" width="516" height="66" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(32,72,168,!1,"もしCPUが自分で運ぶと…")}
          <rect x="212" y="74" width="66" height="24" rx="4" fill="#1d4ed8"/>
          <text x="245" y="90" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">DRAM</text>
          <line x1="280" y1="86" x2="314" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#${t}_arr_red)"/>
          <rect x="318" y="74" width="76" height="24" rx="4" fill="#dc2626"/>
          <text x="356" y="90" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">CPUパンク!</text>
          <line x1="396" y1="86" x2="430" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#${t}_arr_red)"/>
          <rect x="434" y="74" width="90" height="24" rx="4" fill="#64748b"/>
          <text x="479" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">カード書込</text>
          <text x="280" y="118" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">書き込み中にメニューが固まったり、次のシャッターが切れなくなってしまう!</text>

          <!-- Bottom: GOOD (Dedicated PCIe Gen4 DMA Conveyor Bypassing CPU!) -->
          <rect x="22" y="138" width="516" height="134" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
          ${n(32,146,224,!0,"BIONZ XR 専用DMA直通コンベア")}
          <!-- Free CPU Resting Up Top -->
          <rect x="278" y="146" width="122" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
          <text x="339" y="163" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">ARM CPU：手ぶらで自由!</text>

          <!-- DRAM Buffer -> DMA Conveyor -> Dual Slots -->
          <rect x="34" y="188" width="96" height="54" rx="6" fill="url(#${t}_dram)"/>
          <text x="82" y="211" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">LPDDR5X</text>
          <text x="82" y="227" text-anchor="middle" font-size="8.8" fill="#dbeafe">連写バッファ</text>

          <!-- Belt Conveyor DMA Engine -->
          <rect x="158" y="190" width="166" height="50" rx="8" fill="url(#${t}_cu)" stroke="#9a3412" stroke-width="1.5"/>
          <text x="241" y="211" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">専用DMA 爆速直送回路</text>
          <text x="241" y="227" text-anchor="middle" font-size="9" fill="#fef08a">CPUを通らず自動リレー転送!</text>
          <line x1="132" y1="215" x2="154" y2="215" stroke="#ea580c" stroke-width="3" marker-end="url(#${t}_arr_gold)"/>

          <!-- Fork to Dual Card Slots -->
          <path d="M 326 205 L 360 192 M 326 226 L 360 240" stroke="#ea580c" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <!-- Slot 1: CFexpress Type A -->
          <rect x="366" y="176" width="158" height="36" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
          <text x="445" y="192" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9a3412">Slot 1：CFexpress Type A</text>
          <text x="445" y="205" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">PCIe Gen4 NVMe / 1.6GB/s級</text>

          <!-- Slot 2: SDXC UHS-II -->
          <rect x="366" y="220" width="158" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
          <text x="445" y="236" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369a1">Slot 2：SDXC UHS-II</text>
          <text x="445" y="249" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0284c7">ハードウェア同時ミラー保存!</text>

          ${f(166,196,"1","#9a3412")}
          <text x="194" y="261" text-anchor="middle" font-size="9.4" font-weight="800" fill="#9a3412">① 1000枚超の連続撮影でもバッファ詰まりなし!</text>
        `});case"xr_display_evf_hdmi_tx":return l({code:"xr23",badge:"XR23",accent:"#0284c7",accentSoft:"#eff6ff",accentDark:"#1d4ed8",title:"EVF・液晶・HDMI 3画面同時出力エンジン",metric:"240fps EVF＋16bit RAW",analogyLine1:"ファインダー・背面液晶・外部モニターの3画面へ同時に映像を届ける「放送局スイッチャー」です。",analogyLine2:"緑のAF枠や水準器も遅延ゼロで重ね描きし、肉眼のように滑らかに見せます。",chipHow:"OSD合成＋3系統独立TX出力",chipBenefit:"ブラックアウト無の連写＆RAW出力",chipSpec:"MIPI-DSI 240Hz / HDMI 48G",art:t=>`
          <!-- Left: Processed Image + Zero-Latency Hardware OSD Layer -->
          <rect x="22" y="72" width="128" height="190" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
          <text x="86" y="92" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e293b">① 映像＋OSD合成</text>
          <!-- Layer 1: Live Video -->
          <rect x="34" y="104" width="104" height="52" rx="5" fill="#0284c7"/>
          <text x="86" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">ライブ撮影映像</text>
          <text x="86" y="143" text-anchor="middle" font-size="8.4" fill="#bae6fd">10bit HDR 映像</text>
          <!-- Plus Sign -->
          <text x="86" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">＋</text>
          <!-- Layer 2: Hardware OSD Graphics -->
          <rect x="34" y="178" width="104" height="52" rx="5" fill="#0f172a" stroke="#22c55e" stroke-width="1.3"/>
          <rect x="52" y="188" width="24" height="20" fill="none" stroke="#4ade80" stroke-width="1.6"/>
          <line x1="88" y1="198" x2="124" y2="198" stroke="#facc15" stroke-width="1.5"/>
          <text x="86" y="222" text-anchor="middle" font-size="8.4" font-weight="700" fill="#4ade80">AF枠・ゼブラ・水準器</text>
          <text x="86" y="250" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">遅延ゼロで重畳!</text>
          ${f(30,80,"1","#0284c7")}

          <line x1="152" y1="166" x2="178" y2="166" stroke="#2563eb" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>

          <!-- Center: Multi-Stream Display Compositor -->
          <rect x="182" y="110" width="106" height="112" rx="10" fill="url(#${t}_si_blue)" stroke="#1e3a8a" stroke-width="1.6"/>
          <text x="235" y="142" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">② 3系統同時</text>
          <text x="235" y="159" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">映像分配器</text>
          <text x="235" y="182" text-anchor="middle" font-size="8.8" fill="#fef08a">色空間・解像度を</text>
          <text x="235" y="196" text-anchor="middle" font-size="8.8" fill="#fef08a">画面ごとに自動最適</text>
          ${f(190,118,"2","#1e40af")}

          <!-- Fan-out to 3 Screens -->
          <path d="M 290 136 L 328 100 M 290 166 L 328 166 M 290 196 L 328 232" stroke="#2563eb" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>

          <!-- Screen 1: 9.44M OLED EVF -->
          <rect x="334" y="66" width="204" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <rect x="342" y="75" width="54" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="369" cy="97" r="13" fill="#0284c7"/>
          <text x="369" y="100" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">EVF</text>
          <text x="404" y="90" font-size="10.2" font-weight="800" fill="#1e40af">944万ドット OLED EVF</text>
          <text x="404" y="106" font-size="9" fill="#334155">MIPI-DSI 最大240Hz駆動</text>
          <text x="404" y="119" font-size="8.8" font-weight="700" fill="#0d9488">連写時も画面真っ暗にならない!</text>

          <!-- Screen 2: 4-Axis Rear LCD -->
          <rect x="334" y="136" width="204" height="62" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.4"/>
          <rect x="342" y="145" width="54" height="44" rx="5" fill="#115e59" stroke="#5eead4" stroke-width="1.4"/>
          <text x="369" y="171" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">背面LCD</text>
          <text x="404" y="160" font-size="10.2" font-weight="800" fill="#115e59">バリアングル背面液晶</text>
          <text x="404" y="176" font-size="9" fill="#334155">タッチAF・メニューUI連携</text>
          <text x="404" y="189" font-size="8.8" font-weight="700" fill="#0f766e">屋外でも見やすい高輝度表示</text>

          <!-- Screen 3: Full-Size HDMI 2.1 -->
          <rect x="334" y="206" width="204" height="62" rx="8" fill="#fff7ed" stroke="#d97706" stroke-width="1.4"/>
          <rect x="342" y="215" width="54" height="44" rx="5" fill="#9a3412" stroke="#fbbf24" stroke-width="1.4"/>
          <text x="369" y="241" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">HDMI</text>
          <text x="404" y="230" font-size="10.2" font-weight="800" fill="#9a3412">フルサイズ HDMI 2.1 出力</text>
          <text x="404" y="246" font-size="9" fill="#334155">最大48Gbps / 16bit RAW対応</text>
          <text x="404" y="259" font-size="8.8" font-weight="700" fill="#b45309">外部プロレコーダーへ直接収録</text>
        `});case"xr_usb_network_hub":return l({code:"xr24",badge:"XR24",accent:"#6366f1",accentSoft:"#eef2ff",accentDark:"#3730a3",title:"USB 10Gbps ＆ Wi-Fi 6E 外交通信ハブ",metric:"4K60p配信＋高速無線転送",analogyLine1:"PC・スマホ・クラウドとカメラを繋ぐ「超高速・総合外交窓口」です。",analogyLine2:"USBケーブル1本で4K高画質Webカメラになり、撮った写真も即スマホへ飛びます。",chipHow:"UVC配信MAC＋RFスパイラル整合",chipBenefit:"4Kライブ配信＆即時クラウド共有",chipSpec:"USB 10Gbps / Wi-Fi 6E 2×2",art:t=>`
          <!-- Left: BIONZ XR Internal RF Balun Coils + USB 10Gbps MAC -->
          <rect x="22" y="68" width="194" height="198" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
          <text x="119" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3730a3">① チップ内蔵 通信エンジン</text>
          <!-- Twin Octagonal RF Spiral Balun Coils -->
          ${[76,162].map(e=>`
                <polygon points="${e-26},110 ${e-12},98 ${e+12},98 ${e+26},110 ${e+26},134 ${e+12},146 ${e-12},146 ${e-26},134" fill="#1e293b" stroke="#eab308" stroke-width="2.2"/>
                <polygon points="${e-18},114 ${e-8},105 ${e+8},105 ${e+18},114 ${e+18},130 ${e+8},139 ${e-8},139 ${e-18},130" fill="none" stroke="#facc15" stroke-width="1.8"/>
                <polygon points="${e-10},118 ${e-4},113 ${e+4},113 ${e+10},118 ${e+10},126 ${e+4},131 ${e-4},131 ${e-10},126" fill="none" stroke="#fb923c" stroke-width="1.5"/>
              `).join("")}
          <text x="119" y="162" text-anchor="middle" font-size="9.2" font-weight="800" fill="#854d0e">双発 八角形RFスパイラルコイル</text>
          <text x="119" y="175" text-anchor="middle" font-size="8.4" fill="#475569">（6GHz電波をノイズなく送受信）</text>
          <!-- USB 3.2 Gen2 10G MAC -->
          <rect x="36" y="186" width="166" height="68" rx="6" fill="#3730a3"/>
          <text x="119" y="206" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">USB 3.2 Gen2 (10Gbps)</text>
          <text x="119" y="222" text-anchor="middle" font-size="9" fill="#c7d2fe">UVC / UAC 規格内蔵</text>
          <text x="119" y="238" text-anchor="middle" font-size="8.6" fill="#fef08a">変換機なしで4K配信OK!</text>
          ${f(30,76,"1","#4f46e5")}

          <!-- Connection Arrows -->
          <path d="M 218 118 L 266 100 M 218 168 L 266 168 M 218 220 L 266 234" stroke="#6366f1" stroke-width="2.4" marker-end="url(#${t}_arr_purple)"/>

          <!-- Right: 3 External Workflows -->
          <!-- Channel 1: USB-C 4K60p Live Streaming -->
          <rect x="272" y="66" width="264" height="62" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <rect x="282" y="76" width="76" height="42" rx="6" fill="#16a34a"/>
          <text x="320" y="95" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">USB-C</text>
          <text x="320" y="109" text-anchor="middle" font-size="8.6" fill="#dcfce7">10Gbps</text>
          <text x="366" y="91" font-size="9.8" font-weight="800" fill="#166534">② ケーブル1本で4K60p配信</text>
          <text x="366" y="106" font-size="8.5" fill="#334155">PC接続で即Webカメラ＆高音質化</text>
          <text x="366" y="119" font-size="8.5" fill="#15803d">テザー撮影・USB給電PDにも対応</text>

          <!-- Channel 2: Wi-Fi 6E 2x2 MIMO -->
          <rect x="272" y="136" width="264" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <rect x="282" y="146" width="76" height="42" rx="6" fill="#2563eb"/>
          <text x="320" y="165" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">Wi-Fi 6E</text>
          <text x="320" y="179" text-anchor="middle" font-size="8.6" fill="#dbeafe">2×2 MIMO</text>
          <text x="366" y="161" font-size="9.8" font-weight="800" fill="#1e40af">③ スマホ＆クラウド爆速転送</text>
          <text x="366" y="176" font-size="8.5" fill="#334155">撮影しながら自動でRAWをFTP送信</text>
          <text x="366" y="189" font-size="8.5" fill="#1d4ed8">5Gスマホ連動で報道現場から即納品!</text>

          <!-- Channel 3: E-Mount & MI-Shoe Fast Bus -->
          <rect x="272" y="206" width="264" height="62" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
          <rect x="282" y="216" width="76" height="42" rx="6" fill="#d97706"/>
          <text x="320" y="235" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">周辺I/O</text>
          <text x="320" y="249" text-anchor="middle" font-size="8.6" fill="#fef3c7">LAN / SPI</text>
          <text x="366" y="231" font-size="9.8" font-weight="800" fill="#92400e">④ 2.5GbE有線LAN＆レンズ通信</text>
          <text x="366" y="246" font-size="8.5" fill="#334155">EマウントレンズやMIシュー機器を</text>
          <text x="366" y="259" font-size="8.5" fill="#b45309">低遅延シリアルバスで一括統合制御</text>
        `});case"xr_pll_clock_dvfs_ring":return l({code:"xr25",badge:"XR25",accent:"#db2777",accentSoft:"#fdf2f8",accentDark:"#9d174d",title:"多系統PLLクロック網 ＆ DVFS省電力制御",metric:"電池持ち約25%UPの秘密",analogyLine1:"全力疾走と省エネ休憩を0.001秒単位で切り替える「チップの心臓ペースメーカー」です。",analogyLine2:"使っていない回路は電気をパチッと止め、シャッターの瞬間だけ一気に全開にします。",chipHow:"H-Tree同期網＋動的DVFS制御",chipBenefit:"撮影枚数大幅UP＆発熱低減",chipSpec:"0.55V休止 ⇔ 0.82V全開",art:t=>`
          <!-- Left: LC-Tank VCO Spiral & Fractal H-Tree Zero-Skew Clock Distribution -->
          <rect x="22" y="66" width="212" height="202" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.4"/>
          <text x="128" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">① H-Tree 等長クロック配線</text>
          <!-- True Symmetric Fractal H-Tree Visual -->
          <rect x="40" y="96" width="176" height="114" rx="7" fill="#0f172a"/>
          <!-- Main H -->
          <line x1="76" y1="153" x2="180" y2="153" stroke="#facc15" stroke-width="3"/>
          <line x1="76" y1="120" x2="76" y2="186" stroke="#facc15" stroke-width="2.6"/>
          <line x1="180" y1="120" x2="180" y2="186" stroke="#facc15" stroke-width="2.6"/>
          <!-- Sub-H Leaves -->
          ${[[56,120],[96,120],[56,186],[96,186],[160,120],[200,120],[160,186],[200,186]].map(([e,i])=>`<line x1="${e<128?76:180}" y1="${i}" x2="${e}" y2="${i}" stroke="#38bdf8" stroke-width="1.8"/><circle cx="${e}" cy="${i}" r="4.5" fill="#ec4899" stroke="#fff" stroke-width="1"/>`).join("")}
          <!-- Central VCO PLL Hub -->
          <circle cx="128" cy="153" r="14" fill="#db2777" stroke="#fde047" stroke-width="2"/>
          <text x="128" y="156.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">PLL</text>
          <text x="128" y="228" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">H字を枝分かれさせて距離を完全一致!</text>
          <text x="128" y="244" text-anchor="middle" font-size="9" fill="#475569">全16区画へ1兆分の1秒のズレなく</text>
          <text x="128" y="258" text-anchor="middle" font-size="9" fill="#475569">数GHzのリズムが同時到着します</text>
          ${f(30,74,"1","#db2777")}

          <!-- Right: DVFS Real-Time Voltage & Clock Waveform Timeline -->
          <rect x="246" y="66" width="292" height="202" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="392" y="86" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">② DVFS：瞬間切替の省エネ波形</text>
          <!-- Graph Axes -->
          <rect x="262" y="96" width="262" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
          <line x1="276" y1="186" x2="514" y2="186" stroke="#64748b" stroke-width="1.4"/>
          <line x1="276" y1="106" x2="276" y2="186" stroke="#64748b" stroke-width="1.4"/>
          <!-- Idle -> Burst Spike -> Idle Step Curve -->
          <path d="M 278 174 L 344 174 L 352 114 L 444 114 L 452 174 L 512 174" fill="none" stroke="#db2777" stroke-width="3"/>
          <path d="M 278 174 L 344 174 L 352 114 L 444 114 L 452 174 L 512 174 L 512 186 L 278 186 Z" fill="#ec4899" opacity="0.14"/>
          <!-- Annotations on Graph -->
          <text x="311" y="166" text-anchor="middle" font-size="8.8" font-weight="800" fill="#15803d">構図決め</text>
          <text x="311" y="154" text-anchor="middle" font-size="8.4" fill="#16a34a">0.55V 省エネ</text>
          <rect x="356" y="122" width="84" height="32" rx="5" fill="#be123c"/>
          <text x="398" y="136" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">連写・AI全開!</text>
          <text x="398" y="148" text-anchor="middle" font-size="8.4" fill="#fef08a">0.82V / 最高速</text>
          <text x="484" y="166" text-anchor="middle" font-size="8.8" font-weight="800" fill="#15803d">即スリープ</text>
          <text x="484" y="154" text-anchor="middle" font-size="8.4" fill="#16a34a">不用回路OFF</text>
          <!-- Bottom Power-Gating Benefit -->
          <rect x="262" y="210" width="262" height="48" rx="6" fill="#f0fdf4" stroke="#22c55e"/>
          <text x="393" y="228" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">パワーゲーティング（部分電源遮断）</text>
          <text x="393" y="245" text-anchor="middle" font-size="9.2" fill="#14532d">静止画撮影中は動画コーデックを完全OFF→電池長持ち!</text>
          ${f(254,74,"2","#be123c")}
        `});case"xr_feol_finfet_gaa":return l({code:"xr26",badge:"XR26",accent:"#0284c7",accentSoft:"#f0f9ff",accentDark:"#0c4a6e",title:"FEOL 最先端4nm 立体トランジスタ層",metric:"数十億スイッチ / 髪の1/20,000",analogyLine1:"1秒間に何十億回もON/OFFする「超ミクロの電気の水道蛇口」が数十億個並んでいます。",analogyLine2:"水流(電子)を3面・全周からギュッと包み込む立体構造で、水漏れ(ムダ発熱)を防ぎます。",chipHow:"FinFET/GAA＋High-kメタルゲート",chipBenefit:"驚異の演算力と低発熱を両立",chipSpec:"4nm EUV / HfO₂+TiN HKMG",art:t=>`
          <!-- Left: BAD (Old Planar 2D Transistor Leaks Current!) -->
          <rect x="22" y="64" width="214" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(32,72,194,!1,"昔の平面トランジスタ")}
          <rect x="44" y="158" width="170" height="40" rx="3" fill="#475569"/>
          <rect x="92" y="138" width="74" height="20" rx="3" fill="#eab308" stroke="#854d0e"/>
          <text x="129" y="152" text-anchor="middle" font-size="9" font-weight="800" fill="#422006">上から1面だけ押す</text>
          <!-- Leaking Electrons Below Gate -->
          <path d="M 52 178 Q 129 194 206 178" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="4 3" marker-end="url(#${t}_arr_red)"/>
          <text x="129" y="174" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fca5a5">OFFでも下から電流が漏れる!</text>
          <text x="129" y="224" text-anchor="middle" font-size="9.8" font-weight="800" fill="#991b1b">微細化すると蛇口が閉まらず</text>
          <text x="129" y="240" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">待機中も電池消費＆猛発熱!</text>

          <!-- Right: GOOD (4nm 3D FinFET / GAA Nanosheet Wrapping All Around!) -->
          <rect x="248" y="64" width="290" height="206" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.6"/>
          ${n(258,72,270,!0,"4nm FinFET / GAA 立体ゲート構造")}

          <!-- 3D Perspective Diagram of Silicon Fin/Nanosheets Wrapped by HKMG Gate -->
          <!-- Silicon Base -->
          <polygon points="268,204 518,204 504,220 254,220" fill="#334155"/>
          <!-- Source (Left) & Drain (Right) Diamond Epitaxial SiGe -->
          <polygon points="274,174 304,154 334,174 304,194" fill="#94a3b8" stroke="#334155" stroke-width="1.4"/>
          <text x="304" y="178" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">ソース</text>
          <polygon points="450,174 480,154 510,174 480,194" fill="#94a3b8" stroke="#334155" stroke-width="1.4"/>
          <text x="480" y="178" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">ドレイン</text>

          <!-- 3 Stacked Horizontal Silicon Nanosheet Channels (Turquoise) -->
          ${[142,162,182].map(e=>`<rect x="322" y="${e}" width="140" height="11" rx="3" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.2"/>`).join("")}

          <!-- High-k HfO2 + TiN Metal Gate Wrapping 360° Around Channels -->
          <rect x="364" y="122" width="56" height="84" rx="6" fill="url(#${t}_gold)" opacity="0.86" stroke="#854d0e" stroke-width="1.8"/>
          <text x="392" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#422006">HKMG</text>
          <text x="392" y="156" text-anchor="middle" font-size="8.4" font-weight="800" fill="#422006">立体ゲート</text>
          <text x="392" y="176" text-anchor="middle" font-size="8.2" font-weight="800" fill="#713f12">全周を包み</text>
          <text x="392" y="188" text-anchor="middle" font-size="8.2" font-weight="800" fill="#713f12">漏れゼロ!</text>

          <!-- Electron Flow Arrow Through Channel -->
          <line x1="316" y1="168" x2="462" y2="168" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#${t}_arr_blue)"/>
          ${f(392,114,"1","#ca8a04")}
          ${f(334,146,"2","#0284c7")}

          <text x="393" y="242" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0c4a6e">① 金属ゲート(HfO₂+TiN)が立体的に電子通路を完全制御</text>
          <text x="393" y="258" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0369a1">② 4nm極微構造（髪の毛の2万分の1）で爆速＆超省エネ!</text>
        `});case"xr_beol_cu_metals":return l({code:"xr27",badge:"XR27",accent:"#c2410c",accentSoft:"#fff7ed",accentDark:"#7c2d12",title:"BEOL 14層 銅ダマシン微細配線スタック",metric:"14階建て 立体銅高速道路",analogyLine1:"数十億のトランジスタ同士を立体的に結ぶ「14階建ての超緻密・銅高速道路網」です。",analogyLine2:"下階は20nmの極細路地、上階は極太の電源ハイウェイという完璧な階層設計です。",chipHow:"M1–M14 銅ダマシン＋ULK膜",chipBenefit:"高速信号遅延ゼロ＆電源安定",chipSpec:"14層Cu / TaNバリア / SiOC",art:t=>`
          <!-- Left: 14-Floor Cross-Section Pyramid of Copper Wires (Bottom Fine -> Top Thick) -->
          <rect x="22" y="64" width="318" height="206" rx="8" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
          <text x="181" y="83" text-anchor="middle" font-size="10.8" font-weight="800" fill="#f8fafc">BEOL 断面図：下は極細路地 → 上は極太幹線</text>

          <!-- Top Thick Power Mesh (M13-M14 AP) -->
          <rect x="38" y="94" width="128" height="22" rx="3" fill="url(#${t}_gold)" stroke="#854d0e"/>
          <rect x="196" y="94" width="128" height="22" rx="3" fill="url(#${t}_gold)" stroke="#854d0e"/>
          <text x="102" y="109" text-anchor="middle" font-size="9" font-weight="800" fill="#422006">M14 極太電源メッシュ</text>
          <text x="260" y="109" text-anchor="middle" font-size="9" font-weight="800" fill="#422006">大電流＆クロック幹線</text>

          <!-- Upper Global Interconnect (M10-M12) -->
          ${[48,128,208,276].map(e=>`<rect x="${e}" y="130" width="46" height="14" rx="2" fill="url(#${t}_cu)"/>`).join("")}
          <!-- Mid Semi-Global Interconnect (M5-M9) -->
          ${[42,86,130,174,218,262,300].map(e=>`<rect x="${e}" y="158" width="26" height="10" rx="2" fill="#f59e0b"/>`).join("")}
          <!-- Lower Local Interconnect (M1-M4 Fine 20nm) -->
          ${Array.from({length:14}).map((e,i)=>`<rect x="${42+i*20.5}" y="182" width="11" height="7" rx="1" fill="#fde047"/>`).join("")}
          ${Array.from({length:14}).map((e,i)=>`<rect x="${46+i*20.5}" y="198" width="9" height="5" rx="1" fill="#38bdf8"/>`).join("")}

          <!-- Vertical Copper Vias Linking Floors -->
          ${[72,150,230,298].map(e=>`<line x1="${e}" y1="116" x2="${e}" y2="198" stroke="#fb923c" stroke-width="2.6" stroke-dasharray="9 3"/>`).join("")}

          <!-- Bottom FEOL Silicon Transistors -->
          <rect x="34" y="214" width="294" height="22" rx="3" fill="#0284c7"/>
          <text x="181" y="229" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">底面：FEOL 4nm トランジスタ層（XR26）</text>
          <text x="181" y="256" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">隙間は多孔質 SiOC 絶縁膜（ULK）で満たし信号ノイズ防止</text>

          <!-- Right: 3-Tier Explanatory Legend Cards -->
          <rect x="352" y="66" width="186" height="62" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
          <text x="364" y="84" font-size="10" font-weight="800" fill="#854d0e">① 上層（M10〜M14）</text>
          <text x="364" y="100" font-size="9" fill="#475569">太い銅幹線でチップ隅々まで</text>
          <text x="364" y="114" font-size="9" font-weight="700" fill="#92400e">電圧降下ゼロで大電流を配送</text>

          <rect x="352" y="136" width="186" height="62" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
          <text x="364" y="154" font-size="10" font-weight="800" fill="#9a3412">② 中層（M5〜M9）</text>
          <text x="364" y="170" font-size="9" fill="#475569">ISP・AI・動画など16区画を</text>
          <text x="364" y="184" font-size="9" font-weight="700" fill="#c2410c">立体交差ビアで最短連結</text>

          <rect x="352" y="206" width="186" height="62" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.3"/>
          <text x="364" y="224" font-size="10" font-weight="800" fill="#0369a1">③ 下層（M1〜M4）</text>
          <text x="364" y="240" font-size="9" fill="#475569">幅わずか20nmの超極細銅線</text>
          <text x="364" y="254" font-size="9" font-weight="700" fill="#0c4a6e">TaN膜が銅のしみ出しを防止</text>
        `});case"xr_secondary_cetus_chiplet":return l({code:"xr28",badge:"XR28",accent:"#7c3aed",accentSoft:"#f5f3ff",accentDark:"#5b21b6",title:"副プロセッサ・チップレット CXD90058",metric:'通称 "Cetus" 4コア副頭脳',analogyLine1:"主頭脳“Mira”のすぐ隣で雑務と高速制御を引き受ける「頼れる相棒チップ」です。",analogyLine2:"2つの頭脳で役割分担することで、撮影レスポンスと多機能処理を両立します。",chipHow:"Mira＋Cetus 2チップレット協調",chipBenefit:"操作サクサク＆高速連写応答",chipSpec:"CXD90058 / 4×Cortex-A35",art:t=>`
          <!-- Left: Main SoC CXD90057 "Mira" -->
          <rect x="24" y="72" width="194" height="190" rx="10" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="1.8"/>
          <text x="121" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">主頭脳 CXD90057</text>
          <text x="121" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#fef08a">"Mira" メインダイ</text>
          <rect x="38" y="124" width="166" height="122" rx="6" fill="#0f172a" opacity="0.34"/>
          <text x="121" y="146" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">超ヘビー計算に専念!</text>
          <text x="121" y="168" text-anchor="middle" font-size="9.4" fill="#ccfbf1">・33〜66MP RAW現像</text>
          <text x="121" y="186" text-anchor="middle" font-size="9.4" fill="#ccfbf1">・AI NPU 骨格/瞳認識</text>
          <text x="121" y="204" text-anchor="middle" font-size="9.4" fill="#ccfbf1">・8K/4K 動画HEVC圧縮</text>
          <text x="121" y="228" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fef08a">重い処理を邪魔されない!</text>

          <!-- Center: Ultra-Short High-Speed D2D Interconnect Bridge -->
          <rect x="224" y="130" width="90" height="72" rx="6" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
          ${[146,158,170,182].map(e=>`<line x1="218" y1="${e}" x2="320" y2="${e}" stroke="#06b6d4" stroke-width="2.2" marker-start="url(#${t}_arr_blue)" marker-end="url(#${t}_arr_blue)"/>`).join("")}
          <text x="269" y="124" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0e7490">D2D 直結橋</text>
          <text x="269" y="218" text-anchor="middle" font-size="8.8" font-weight="700" fill="#155e75">22本超並列バス</text>

          <!-- Right: Companion Chiplet CXD90058 "Cetus" -->
          <rect x="320" y="72" width="216" height="190" rx="10" fill="url(#${t}_violet)" stroke="#4c1d95" stroke-width="1.8" filter="url(#${t}_shadow)"/>
          <text x="428" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">副頭脳 CXD90058</text>
          <text x="428" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#fde047">"Cetus" チップレット</text>
          <!-- 4 Sculpted Cortex-A35 Cores Inside Cetus -->
          ${[0,1,2,3].map(e=>`
                <rect x="${334+e%2*96}" y="${124+Math.floor(e/2)*44}" width="88" height="36" rx="5" fill="#ffffff" opacity="0.92"/>
                <text x="${378+e%2*96}" y="${140+Math.floor(e/2)*44}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#4c1d95">A35 Core ${e}</text>
                <text x="${378+e%2*96}" y="${153+Math.floor(e/2)*44}" text-anchor="middle" font-size="8" fill="#6d28d9">L1キャッシュ付</text>
              `).join("")}
          <rect x="334" y="216" width="188" height="36" rx="5" fill="#4c1d95"/>
          <text x="428" y="232" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fef08a">補助ISP・高速I/O・リアルタイム監視</text>
          <text x="428" y="245" text-anchor="middle" font-size="8.6" fill="#ede9fe">主頭脳の負担を肩代わりし応答性UP!</text>
          ${f(328,80,"★","#eab308")}
        `});case"xr_silicon_bridge_lsi":return l({code:"xr29",badge:"XR29",accent:"#0891b2",accentSoft:"#ecfeff",accentDark:"#155e75",title:"2.5D 高密度シリコンブリッジ（LSI/RDL）",metric:"極細 2μm配線 / 6倍高密度",analogyLine1:"隣り合う2つのチップの足元に埋めた「超極細・シリコン製の専用高速橋」です。",analogyLine2:"普通の基板より6倍も細かい配線を数千本通せ、2つが1つの頭脳のように動きます。",chipHow:"CoWoS-L / 埋込Si橋＋eDTC",chipBenefit:"チップ間通信の超省電力＆爆速",chipSpec:"線幅/間隔 2/2μm Cu-RDL",art:t=>`
          <!-- Cross-Section of 2.5D LSI Silicon Bridge Connecting Main Die & Cetus Chiplet -->
          <text x="280" y="72" text-anchor="middle" font-size="11.2" font-weight="800" fill="#155e75">横断面：基板の中に埋め込んだ「極細シリコン橋」</text>
          <!-- Left Die: Main BIONZ -->
          <rect x="40" y="86" width="188" height="44" rx="6" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="1.5"/>
          <text x="134" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#fff">メインダイ（Mira）</text>
          <text x="134" y="121" text-anchor="middle" font-size="8.8" fill="#ccfbf1">主画像処理エンジン</text>
          <!-- Right Die: Cetus Chiplet -->
          <rect x="332" y="86" width="188" height="44" rx="6" fill="url(#${t}_violet)" stroke="#4c1d95" stroke-width="1.5"/>
          <text x="426" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#fff">副チップレット（Cetus）</text>
          <text x="426" y="121" text-anchor="middle" font-size="8.8" fill="#ede9fe">コプロセッサ</text>

          <!-- Fine 35um Micro-Bumps Over Bridge + Coarser C4 Bumps Outside -->
          ${[68,102,136,424,458,492].map(e=>`<circle cx="${e}" cy="138" r="6" fill="url(#${t}_cu)"/>`).join("")}
          ${[184,196,208,220,340,352,364,376].map(e=>`<circle cx="${e}" cy="136" r="3.4" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="0.7"/>`).join("")}

          <!-- Organic ABF Substrate Hosting Embedded LSI Silicon Bridge -->
          <rect x="28" y="144" width="504" height="62" rx="6" fill="url(#${t}_pcb)" stroke="#14532d" stroke-width="1.4"/>
          <text x="96" y="180" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dcfce7">有機ABF基板</text>
          <text x="464" y="180" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dcfce7">（粗い配線 12μm）</text>

          <!-- Embedded LSI Silicon Bridge Die in Center -->
          <rect x="172" y="142" width="216" height="50" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>
          ${[152,160,168,176].map(e=>`<line x1="184" y1="${e}" x2="376" y2="${e}" stroke="${e%16===0?"#facc15":"#38bdf8"}" stroke-width="2"/>`).join("")}
          <text x="280" y="188" text-anchor="middle" font-size="9" font-weight="800" fill="#67e8f9">2.5D LSI シリコン橋（極細 2μm Cu-RDL）</text>
          ${f(178,146,"1","#0891b2")}
          ${f(280,146,"2","#ca8a04")}

          <!-- Bottom Line-Width Comparison & Benefits -->
          <rect x="28" y="214" width="248" height="58" rx="7" fill="#ecfeff" stroke="#06b6d4"/>
          <text x="152" y="232" text-anchor="middle" font-size="9.8" font-weight="800" fill="#155e75">① 配線密度が基板の約6倍!</text>
          <text x="152" y="248" text-anchor="middle" font-size="9" fill="#164e63">数千本の極細銅線を短い橋に束ね</text>
          <text x="152" y="262" text-anchor="middle" font-size="9" font-weight="700" fill="#0e7490">1ビット送信の消費電力を極小化</text>

          <rect x="284" y="214" width="248" height="58" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
          <text x="408" y="232" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">② 大きな1枚ダイより低コスト＆高歩留</text>
          <text x="408" y="248" text-anchor="middle" font-size="9" fill="#78350f">高価な全面インターポーザを使わず</text>
          <text x="408" y="262" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">必要な連結部だけにSi橋＋eDTC埋込!</text>
        `});case"xr_c4_copper_bumps":return l({code:"xr30",badge:"XR30",accent:"#d97706",accentSoft:"#fff7ed",accentDark:"#9a3412",title:"フリップチップ C4 銅ピラー・マイクロバンプ",metric:"約10,000+本 / 50μm間隔",analogyLine1:"チップを裏返して底面全面に立てた「1万本以上の極小・銅の足」です。",analogyLine2:"古い外周ワイヤー方式より桁違いに多くの信号と大電流を最短距離で流せます。",chipHow:"Cu柱＋IMC合金＋SnAg球",chipBenefit:"大電流供給＆高速信号の劣化防止",chipSpec:"ピッチ50–110μm / 3ゾーン",art:t=>`
          <!-- Left: Flip-Chip 3-Zone Overview -->
          <text x="172" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">回路面を下にして直接つなぐフリップチップ</text>
          <!-- Silicon Die (Face Down!) -->
          <rect x="30" y="88" width="284" height="36" rx="5" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="1.4"/>
          <text x="172" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">BIONZ XR ダイ（回路面を下向き実装）</text>
          <text x="172" y="119" text-anchor="middle" font-size="8.6" fill="#ccfbf1">全面から電気・信号・熱を一気に下へ流す</text>

          <!-- Array of Copper Pillars + SnAg Caps -->
          ${Array.from({length:11}).map((e,i)=>{const o=48+i*24.8;return`
                <rect x="${o-5}" y="124" width="10" height="4" fill="url(#${t}_gold)"/>
                <rect x="${o-4.5}" y="128" width="9" height="22" fill="url(#${t}_cu)"/>
                <circle cx="${o}" cy="156" r="6" fill="url(#${t}_solder)" stroke="#475569" stroke-width="0.9"/>
                <rect x="${o-6}" y="162" width="12" height="4" fill="url(#${t}_gold)"/>
              `}).join("")}

          <!-- ABF Substrate Below -->
          <rect x="30" y="166" width="284" height="26" rx="4" fill="url(#${t}_pcb)"/>
          <text x="172" y="183" text-anchor="middle" font-size="10" font-weight="700" fill="#dcfce7">ABF ビルドアップ基板トップ電極</text>

          <!-- Highlight Circle to Loupe -->
          <circle cx="296" cy="144" r="14" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2"/>
          <line x1="310" y1="144" x2="362" y2="144" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>

          <!-- 3 Roles Box -->
          <rect x="28" y="202" width="288" height="68" rx="7" fill="#fff7ed" stroke="#fdba74"/>
          <text x="172" y="219" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">1万本の銅の足が担う3つの仕事</text>
          <text x="40" y="236" font-size="9.2" font-weight="700" fill="#7c2d12">① 信号：SLVS/DDRの超高速データを最短伝送</text>
          <text x="40" y="250" font-size="9.2" font-weight="700" fill="#7c2d12">② 電源：AI全開時の大電流を低抵抗で供給</text>
          <text x="40" y="264" font-size="9.2" font-weight="700" fill="#7c2d12">③ 放熱：ダイ下面からも基板側へ熱を逃がす</text>

          <!-- Right: Microscope Loupe of Single C4 Pillar 5-Layer Metallurgy -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#f8fafc"/>
          <g clip-path="url(#${t}_loupe)">
            <rect x="366" y="96" width="140" height="16" fill="url(#${t}_si)"/>
            <!-- UBM -->
            <rect x="402" y="112" width="68" height="9" fill="url(#${t}_gold)"/>
            <text x="436" y="119.5" text-anchor="middle" font-size="7.6" font-weight="800" fill="#422006">Ti/Cu UBM下地</text>
            <!-- Cu Pillar -->
            <rect x="408" y="121" width="56" height="44" fill="url(#${t}_cu)"/>
            <text x="436" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">純銅ピラー</text>
            <text x="436" y="155" text-anchor="middle" font-size="8.4" fill="#ffedd5">潰れず高密度!</text>
            <!-- Cu6Sn5 IMC -->
            <rect x="408" y="165" width="56" height="9" fill="#94a3b8"/>
            <text x="436" y="172.5" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0f172a">Cu₆Sn₅合金層</text>
            <!-- SnAg Dome -->
            <ellipse cx="436" cy="192" rx="30" ry="18" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1.2"/>
            <text x="436" y="195" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">SnAgはんだ</text>
            <!-- Substrate Pad -->
            <rect x="366" y="208" width="140" height="28" fill="url(#${t}_pcb)"/>
            <rect x="404" y="206" width="64" height="6" fill="url(#${t}_gold)"/>
          </g>
          ${y(436,166,68,"拡大：1本のC4銅柱","#d97706")}
          <text x="436" y="254" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9a3412">丸はんだ球だけより横に広がらず</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.4" fill="#7c2d12">50μmの超極小ピッチを実現!</text>
        `});case"xr_capillary_underfill":return l({code:"xr31",badge:"XR31",accent:"#e11d48",accentSoft:"#fff1f2",accentDark:"#9f1239",title:"毛細管アンダーフィル（CUF保護樹脂）",metric:"熱疲労寿命 約10倍UP!",analogyLine1:"1万本の極小ハンダの足のすき間へ染み込んで固める「超強力・耐震クッション糊」です。",analogyLine2:"撮影の熱と冷えを繰り返しても、足元がねじ切れないよう丸ごと一体化します。",chipHow:"毛細管浸透＋65%シリカ樹脂",chipBenefit:"長年の寒暖差でも断線ゼロ",chipSpec:"隙間30μm浸透 / 側面フィレット",art:t=>`
          <!-- Left: BAD (No Underfill -> Thermal Mismatch Snaps Corner Bumps!) -->
          <rect x="22" y="64" width="228" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(32,72,208,!1,"アンダーフィルなしの場合")}
          <rect x="48" y="110" width="176" height="26" rx="4" fill="url(#${t}_teal)"/>
          <text x="136" y="127" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fff">Siダイ（あまり伸びない 3ppm）</text>
          <!-- Sheared / Cracked C4 Bumps -->
          ${[66,94,122,150,178,206].map((e,i)=>{const o=i===0||i===5;return`<circle cx="${e}" cy="150" r="6" fill="${o?"#ef4444":"#d97706"}"/>${o?`<path d="M ${e-7} 145 L ${e+7} 155" stroke="#ffffff" stroke-width="2.2"/>`:""}`}).join("")}
          <rect x="34" y="160" width="204" height="24" rx="4" fill="url(#${t}_pcb)"/>
          <text x="136" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dcfce7">基板（熱で大きく伸びる 17ppm）</text>
          <!-- Expansion Mismatch Arrows -->
          <line x1="72" y1="194" x2="38" y2="194" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${t}_arr_red)"/>
          <line x1="200" y1="194" x2="234" y2="194" stroke="#dc2626" stroke-width="2.2" marker-end="url(#${t}_arr_red)"/>
          <text x="136" y="198" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">伸び差でねじ切れ!</text>
          <text x="136" y="224" text-anchor="middle" font-size="9.8" font-weight="800" fill="#991b1b">撮影ON/OFFの熱伸縮が</text>
          <text x="136" y="240" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">細いハンダに集中し破断!</text>

          <!-- Right: GOOD (Capillary Underfill Injection + Hardened Meniscus Fillet) -->
          <rect x="262" y="64" width="276" height="206" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
          ${n(272,72,256,!0,"毛細管アンダーフィル(CUF)充填")}
          <!-- Dispense Needle on Left Edge -->
          <polygon points="274,100 286,100 296,134 288,136" fill="#64748b" stroke="#0f172a"/>
          <text x="284" y="96" text-anchor="middle" font-size="8.6" font-weight="800" fill="#9f1239">ノズル注入</text>
          <!-- Sloped Concave Meniscus Fillet + Under-Die Epoxy Cushion -->
          <path d="M 284 166 Q 302 154 310 116 L 494 116 Q 502 154 520 166 Z" fill="#f43f5e" opacity="0.34" stroke="#e11d48" stroke-width="1.6"/>
          <!-- Silicon Die -->
          <rect x="310" y="110" width="184" height="26" rx="4" fill="url(#${t}_teal)"/>
          <text x="402" y="127" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">BIONZ XR ダイ</text>
          <!-- Protected C4 Bumps + Capillary Flow Arrow -->
          ${[328,356,384,412,440,468].map(e=>`<circle cx="${e}" cy="150" r="6" fill="url(#${t}_cu)" stroke="#ffffff" stroke-width="1"/>`).join("")}
          <line x1="298" y1="150" x2="500" y2="150" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#${t}_arr_red)"/>
          <!-- ABF Substrate -->
          <rect x="276" y="166" width="252" height="24" rx="4" fill="url(#${t}_pcb)"/>
          <text x="402" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dcfce7">ABF 基板（全面で応力を均一分散!）</text>
          ${f(294,146,"1","#e11d48")}
          ${f(508,150,"2","#be123c")}
          <text x="400" y="212" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">① ストローの毛細管現象で隙間へ自然浸透</text>
          <text x="400" y="229" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">② 側面の緩やかなフィレットが端の欠け防止</text>
          <text x="400" y="248" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">65wt%シリカ硬化で接続信頼性 10倍以上!</text>
        `});default:return null}}function L(r){switch(r){case"xr_esicap_mlcc_decaps":return l({code:"xr32",badge:"XR32",accent:"#ca8a04",accentSoft:"#fefce8",accentDark:"#854d0e",title:"内蔵トレンチeSiCap ＆ 裏面01005 MLCC",metric:"ナノ秒応答 超低ESL電源タンク",analogyLine1:"チップの真下にびっしり並べた「超即応・電気のミニ給水タンク」です。",analogyLine2:"AIや連写が10億分の1秒で急発進しても、電圧が1ミリも落ちないよう即給電します。",chipHow:"基板内蔵eSiCap＋裏面MLCC 24個",chipBenefit:"高負荷時も誤動作・ノイズゼロ",chipSpec:"3D深溝Si容量＋01005/0204",art:t=>`
          <!-- Left: Vertical Cross-Section Showing Instant Spike Current Delivery -->
          <text x="172" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">断面図：チップ直下0.5mmから即座に電気補給!</text>
          <!-- Silicon Die Demanding Sudden Spike Current -->
          <rect x="44" y="84" width="256" height="32" rx="5" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="1.4"/>
          <text x="172" y="104" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">BIONZ XR ダイ（AI/連写で瞬間大電流要求!）</text>

          <!-- ABF Package Substrate with Embedded eSiCap Inside -->
          <rect x="28" y="122" width="288" height="50" rx="5" fill="url(#${t}_pcb)"/>
          <!-- Embedded Murata 3D eSiCap inside Substrate -->
          <rect x="64" y="130" width="84" height="32" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="106" y="144" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8">内蔵 eSiCap</text>
          <text x="106" y="156" text-anchor="middle" font-size="7.8" fill="#e2e8f0">3D深溝Siコンデンサ</text>
          <rect x="196" y="130" width="84" height="32" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="238" y="144" text-anchor="middle" font-size="8.6" font-weight="800" fill="#38bdf8">内蔵 eSiCap</text>
          <text x="238" y="156" text-anchor="middle" font-size="7.8" fill="#e2e8f0">超低ESL並列配置</text>

          <!-- Upward Lightning Current Supply Arrows -->
          ${[106,172,238].map(e=>`<line x1="${e}" y1="184" x2="${e}" y2="118" stroke="#facc15" stroke-width="2.8" marker-end="url(#${t}_arr_gold)"/>`).join("")}

          <!-- Land-Side 01005 / 0204 Low-ESL MLCC Courtyard Under Center + BGA Balls Outside -->
          ${[42,62,282,302].map(e=>`<circle cx="${e}" cy="186" r="7" fill="url(#${t}_solder)" stroke="#475569"/>`).join("")}
          ${[112,146,180,214].map(e=>`<rect x="${e}" y="176" width="24" height="16" rx="2" fill="#d97706" stroke="#78350f"/><rect x="${e-3}" y="176" width="5" height="16" fill="#cbd5e1"/><rect x="${e+22}" y="176" width="5" height="16" fill="#cbd5e1"/>`).join("")}
          <text x="172" y="208" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">中央空きエリアに 01005/0204 MLCC 24個を直付!</text>

          <!-- Voltage Droop Mini-Chart -->
          <rect x="28" y="218" width="288" height="54" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="40" y="234" font-size="9" font-weight="800" fill="#dc2626">× タンク遠いと電圧ガク落ち:</text>
          <path d="M 186 231 H 214 L 222 241 L 234 231 H 304" fill="none" stroke="#dc2626" stroke-width="2"/>
          <text x="40" y="256" font-size="9" font-weight="800" fill="#16a34a">○ 真下にタンクで0.75V安定:</text>
          <path d="M 186 253 H 304" fill="none" stroke="#16a34a" stroke-width="2.4"/>

          <!-- Right: Microscope Loupe of Murata 3D Deep-Trench eSiCap -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#0f172a"/>
          <g clip-path="url(#${t}_loupe)">
            <!-- Deep Vertical Silicon Pores / Trenches -->
            ${Array.from({length:7}).map((e,i)=>`<rect x="${382+i*16}" y="128" width="9" height="82" rx="4" fill="#38bdf8" stroke="#facc15" stroke-width="1.4"/>`).join("")}
            <rect x="372" y="114" width="128" height="14" fill="url(#${t}_gold)"/>
            <text x="436" y="124" text-anchor="middle" font-size="8.2" font-weight="800" fill="#422006">上部 VDD 電極</text>
            <rect x="372" y="208" width="128" height="18" fill="url(#${t}_cu)"/>
            <text x="436" y="220" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">下部 GND シリコン基板</text>
          </g>
          ${y(436,166,68,"拡大：3D深溝eSiCap","#0284c7")}
          <text x="436" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">シリコンに無数の深い縦穴を掘り</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.2" fill="#334155">表面積100倍→超薄型＆大容量!</text>
        `});case"xr_abf_top_buildup":return l({code:"xr33",badge:"XR33",accent:"#15803d",accentSoft:"#f0fdf4",accentDark:"#166534",title:"上側 味の素ビルドアップフィルム(ABF)層",metric:"9μm微細配線 / 8倍ピッチ変換",analogyLine1:"50μmの超極細チップの足を、基板で扱える400μm幅へ美しく広げる「立体インターチェンジ」です。",analogyLine2:"実は食品メーカー「味の素」の技術を応用した日本発の絶縁膜が世界シェアほぼ独占!",chipHow:"SAP銅配線＋レーザー銅充填ビア",chipBenefit:"1万接点を極薄16mm角へ収容",chipSpec:"AT&S ABF / L/S 9/12μm",art:t=>`
          <!-- Cross-Section of 4-Layer ABF Fan-Out Pitch Translator -->
          <text x="206" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">断面図：50μmの極密端子 → 400μm間隔へ多層ファンアウト</text>
          <!-- Top Narrow C4 Bumps from Die -->
          <rect x="116" y="84" width="180" height="22" rx="4" fill="url(#${t}_teal)"/>
          <text x="206" y="99" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">BIONZ XR ダイ（端子間隔 50μm）</text>
          ${[146,170,194,218,242,266].map(e=>`<circle cx="${e}" cy="112" r="4.5" fill="url(#${t}_cu)"/>`).join("")}

          <!-- 4 Laminated ABF Dielectric Strata with Fanning Copper Traces & Stacked Laser Micro-Vias -->
          <rect x="28" y="118" width="356" height="106" rx="6" fill="#14532d" stroke="#16a34a" stroke-width="1.6"/>
          ${[144,170,196].map(e=>`<line x1="30" y1="${e}" x2="382" y2="${e}" stroke="#22c55e" stroke-width="0.9" stroke-dasharray="6 3" opacity="0.65"/>`).join("")}
          <!-- Fanning Copper Traces Step-by-Step Wider! -->
          <path d="M 146 118 V 134 H 66 V 224" fill="none" stroke="#facc15" stroke-width="2.4"/>
          <path d="M 170 118 V 156 H 122 V 224" fill="none" stroke="#fb923c" stroke-width="2.4"/>
          <path d="M 194 118 V 182 H 178 V 224" fill="none" stroke="#facc15" stroke-width="2.4"/>
          <path d="M 218 118 V 182 H 234 V 224" fill="none" stroke="#fb923c" stroke-width="2.4"/>
          <path d="M 242 118 V 156 H 290 V 224" fill="none" stroke="#facc15" stroke-width="2.4"/>
          <path d="M 266 118 V 134 H 346 V 224" fill="none" stroke="#fb923c" stroke-width="2.4"/>
          <!-- Laser Micro-Via Cones -->
          ${[[66,144],[122,170],[178,196],[234,196],[290,170],[346,144]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="4.5" fill="#fde047" stroke="#92400e" stroke-width="1"/>`).join("")}
          <!-- Side Perimeter MLCCs Seated on Top ABF Shoulder -->
          ${[48,76,336,364].map(e=>`<rect x="${e-8}" y="106" width="16" height="12" rx="2" fill="#d97706" stroke="#fef3c7"/>`).join("")}
          <text x="62" y="101" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">周囲MLCC×44</text>

          <!-- Bottom Core Layer -->
          <rect x="28" y="224" width="356" height="22" rx="4" fill="#92400e"/>
          <text x="206" y="239" text-anchor="middle" font-size="9.6" font-weight="700" fill="#fef3c7">下側 BTガラスコア層へ（端子間隔 400μm ＝ 8倍に拡大!）</text>
          ${f(40,134,"1","#16a34a")}
          ${f(122,170,"2","#ca8a04")}

          <!-- Right: Key Points Panel -->
          <rect x="396" y="72" width="142" height="196" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
          <text x="467" y="94" text-anchor="middle" font-size="10.4" font-weight="800" fill="#166534">ABFが凄い3つの理由</text>
          <rect x="406" y="104" width="122" height="46" rx="6" fill="#ffffff" stroke="#86efac"/>
          <text x="467" y="120" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">① 表面が超なめらか</text>
          <text x="467" y="136" text-anchor="middle" font-size="8.5" fill="#334155">9μmの極細銅線を</text>
          <text x="467" y="146" text-anchor="middle" font-size="8.5" fill="#334155">断線ゼロで描ける!</text>

          <rect x="406" y="158" width="122" height="46" rx="6" fill="#ffffff" stroke="#86efac"/>
          <text x="467" y="174" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">② レーザー極小穴</text>
          <text x="467" y="190" text-anchor="middle" font-size="8.5" fill="#334155">UVレーザーで穴を開け</text>
          <text x="467" y="200" text-anchor="middle" font-size="8.5" fill="#334155">純銅でぎっしり充填!</text>

          <rect x="406" y="212" width="122" height="46" rx="6" fill="#ffffff" stroke="#86efac"/>
          <text x="467" y="228" text-anchor="middle" font-size="9.4" font-weight="800" fill="#15803d">③ 日本発の必須素材</text>
          <text x="467" y="244" text-anchor="middle" font-size="8.5" fill="#334155">世界中の最新AIチップに</text>
          <text x="467" y="254" text-anchor="middle" font-size="8.5" fill="#334155">不可欠なビルドアップ膜</text>
          <text x="206" y="264" text-anchor="middle" font-size="9.6" font-weight="700" fill="#166534">SAP微細配線 × 4〜6層積層で高速信号のノイズも最小化</text>
        `});case"xr_bt_glass_core_pth":return l({code:"xr34",badge:"XR34",accent:"#92400e",accentSoft:"#fffbeb",accentDark:"#78350f",title:"BTガラス繊維コア ＆ 樹脂充填PTH貫通柱",metric:"100本PTH貫通柱＋厚銅面",analogyLine1:"基板全体が反らないように支える「ガラス繊維の背骨」と、上下を結ぶ「銅の地下トンネル」です。",analogyLine2:"トンネルの空洞を樹脂で平らに埋めることで、真上にそのまま極細配線を積めます。",chipHow:"織目ガラス繊維＋樹脂充填PTH",chipBenefit:"基板反り防止＆超安定電源GND",chipSpec:"BT高Tgコア / 35μm厚銅面",art:t=>`
          <!-- Left: Rigid Core Cross-Section with Thick Copper Planes & Resin-Plugged PTH -->
          <text x="172" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#78350f">断面図：背骨コアを貫通する銅めっきトンネル(PTH)</text>
          <!-- Upper ABF Hint -->
          <rect x="28" y="84" width="288" height="22" rx="3" fill="#16a34a" opacity="0.28" stroke="#16a34a" stroke-dasharray="4 2"/>
          <text x="172" y="99" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">上側 ABF ビルドアップ層（XR33）</text>
          <!-- Top 35um Heavy Copper Plane -->
          <rect x="28" y="106" width="288" height="11" fill="url(#${t}_cu)"/>
          <!-- Woven Glass-Cloth BT Core Body -->
          <rect x="28" y="117" width="288" height="72" fill="#d97706" opacity="0.26" stroke="#92400e" stroke-width="1.5"/>
          <rect x="28" y="117" width="288" height="72" fill="url(#${t}_hatch)"/>
          <!-- Bottom 35um Heavy Copper Plane -->
          <rect x="28" y="189" width="288" height="11" fill="url(#${t}_cu)"/>
          <!-- Lower ABF Hint -->
          <rect x="28" y="200" width="288" height="22" rx="3" fill="#16a34a" opacity="0.28" stroke="#16a34a" stroke-dasharray="4 2"/>
          <text x="172" y="215" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">下側 ABF ファンアウト層（XR35）</text>

          <!-- 4 Resin-Plugged PTH Copper Barrels Piercing Core -->
          ${[68,138,206,276].map(e=>`
                <rect x="${e-14}" y="102" width="28" height="7" rx="1" fill="url(#${t}_gold)"/>
                <rect x="${e-14}" y="197" width="28" height="7" rx="1" fill="url(#${t}_gold)"/>
                <rect x="${e-11}" y="106" width="22" height="94" fill="url(#${t}_cu)" stroke="#7c2d12" stroke-width="1"/>
                <rect x="${e-6}" y="108" width="12" height="90" fill="#334155"/>
              `).join("")}
          ${f(68,152,"1","#b45309")}
          ${f(138,152,"2","#334155")}
          <text x="172" y="242" text-anchor="middle" font-size="9.8" font-weight="800" fill="#78350f">① 厚銅35μm電源/GND面＋10×10＝100本の銅めっき貫通筒</text>
          <text x="172" y="259" text-anchor="middle" font-size="9.6" font-weight="700" fill="#334155">② 筒の中を黒エポキシで平坦充填し上にそのまま配線積層!</text>

          <!-- Right: Microscope Loupe of Woven E/T-Glass Cloth + PTH Top View -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#fef3c7"/>
          <g clip-path="url(#${t}_loupe)">
            <!-- Woven Glass Fiber Bundles (Warp & Weft) -->
            ${[-48,-24,0,24,48].map(e=>`
                  <rect x="366" y="${160+e}" width="140" height="12" fill="#d97706" opacity="0.28"/>
                  <rect x="${430+e}" y="96" width="12" height="140" fill="#b45309" opacity="0.28"/>
                `).join("")}
            <!-- Concentric Top View of 1 Resin-Plugged PTH Via + Anti-Pad -->
            <circle cx="436" cy="166" r="34" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="436" cy="166" r="24" fill="url(#${t}_gold)" stroke="#92400e" stroke-width="1.5"/>
            <circle cx="436" cy="166" r="18" fill="url(#${t}_cu)"/>
            <circle cx="436" cy="166" r="11" fill="#1e293b"/>
            <text x="436" y="170" text-anchor="middle" font-size="8.2" font-weight="800" fill="#f8fafc">樹脂</text>
            <text x="436" y="124" text-anchor="middle" font-size="8.8" font-weight="800" fill="#78350f">織目ガラスクロス骨格</text>
            <text x="436" y="214" text-anchor="middle" font-size="8.6" font-weight="800" fill="#9a3412">銅めっき筒＋金パッド環</text>
          </g>
          ${y(436,166,68,"拡大：ガラス織目＆PTH","#92400e")}
          <text x="436" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="#78350f">ガラス繊維が熱による伸びを抑え</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.2" fill="#92400e">245℃リフロー加熱でも反りゼロ!</text>
        `});case"xr_abf_bottom_solder_mask":return l({code:"xr35",badge:"XR35",accent:"#166534",accentSoft:"#f0fdf4",accentDark:"#14532d",title:"下側ABF・緑レジスト膜 ＆ ENEPIG金電極",metric:"Ni/Pd/Au 3層めっき電極",analogyLine1:"1,400個ものハンダ球が隣とくっつかないよう仕切る「緑の防波堤」と「金色の受け皿」です。",analogyLine2:"銅の上へニッケル・パラジウム・金の3重めっきを施し、何年経ってもサビず強固に付きます。",chipHow:"PSR-4000緑ダム＋ENEPIG 3層",chipBenefit:"ショート皆無＆高強度ハンダ接合",chipSpec:"Taiyo PSR-4000 / Ni-Pd-Au",art:t=>`
          <!-- Left: Bottom ABF Cross-Section Showing Green Solder-Mask Dams Preventing Bridges -->
          <text x="172" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">底面断面：緑の堤防(SR)がハンダ同士の合体を阻止!</text>
          <!-- Bottom ABF Substrate -->
          <rect x="28" y="88" width="288" height="44" rx="4" fill="#14532d"/>
          <text x="172" y="114" text-anchor="middle" font-size="10.2" font-weight="800" fill="#dcfce7">下側 ABF 多層ファンアウト層（上下対称で反り相殺）</text>
          <!-- Copper Pads + ENEPIG + Green Solder Mask Dam Bridges Between Them -->
          ${[64,136,208,280].map(e=>`
                <rect x="${e-22}" y="132" width="44" height="12" rx="2" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="1"/>
                <circle cx="${e}" cy="166" r="20" fill="url(#${t}_solder)" stroke="#475569" stroke-width="1.3"/>
                <text x="${e}" y="170" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">BGA球</text>
              `).join("")}
          <!-- Raised Green PSR-4000 Solder Mask Dams Separating Every Ball! -->
          ${[28,86,158,230,302].map((e,i)=>`<rect x="${e}" y="132" width="${i===0||i===4?14:28}" height="18" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>`).join("")}
          <!-- Dam Barrier Label -->
          <line x1="172" y1="150" x2="172" y2="202" stroke="#16a34a" stroke-width="1.8"/>
          <rect x="64" y="202" width="216" height="26" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="172" y="219" text-anchor="middle" font-size="9.6" font-weight="800" fill="#166534">① 緑レジスト堤防(SMD)＝ショート完全防止!</text>
          ${f(172,141,"1","#16a34a")}
          <text x="172" y="246" text-anchor="middle" font-size="9.4" font-weight="700" fill="#14532d">溶けたハンダを弾く性質なので、0.4mmの極狭間隔でも</text>
          <text x="172" y="261" text-anchor="middle" font-size="9.4" font-weight="700" fill="#14532d">隣のボール同士が絶対に繋がらない(ブリッジゼロ!)</text>

          <!-- Right: Microscope Loupe of 3-Layer ENEPIG (Ni/Pd/Au) Pad Metallurgy -->
          <clipPath id="${t}_loupe"><circle cx="436" cy="166" r="68"/></clipPath>
          <circle cx="436" cy="166" r="68" fill="#f8fafc"/>
          <g clip-path="url(#${t}_loupe)">
            <rect x="366" y="102" width="140" height="32" fill="url(#${t}_cu)"/>
            <text x="436" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">純銅パッド (Cu)</text>
            <rect x="366" y="134" width="140" height="24" fill="#94a3b8"/>
            <text x="436" y="150" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">ニッケル Ni（銅の拡散止め）</text>
            <rect x="366" y="158" width="140" height="22" fill="#cbd5e1" stroke="#64748b"/>
            <text x="436" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">パラジウム Pd（腐食バリア）</text>
            <rect x="366" y="180" width="140" height="20" fill="url(#${t}_gold)"/>
            <text x="436" y="194" text-anchor="middle" font-size="9.5" font-weight="800" fill="#422006">純金 Au（ハンダ濡れ抜群!）</text>
            <rect x="366" y="200" width="140" height="36" fill="url(#${t}_solder)"/>
            <text x="436" y="220" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">SAC305 ハンダ球接合</text>
          </g>
          ${y(436,166,68,"拡大：ENEPIG 3層膜","#ca8a04")}
          <text x="436" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="#854d0e">② Ni/Pd/Au の3重めっきで</text>
          <text x="436" y="269" text-anchor="middle" font-size="9.2" fill="#713f12">酸化ゼロ＆落下衝撃でも剥がれない!</text>
        `});case"xr_sac305_bga_balls":return l({code:"xr36",badge:"XR36",accent:"#475569",accentSoft:"#f1f5f9",accentDark:"#0f172a",title:"SAC305 鉛フリー BGAはんだボール配列",metric:"約1,400球 / 0.4mm間隔",analogyLine1:"底面びっしりに並んだ約1,400個の極小銀色ボールが、BIONZとカメラ全身の神経を結びます。",analogyLine2:"245℃の炉で溶けると水滴のような表面張力が働き、自動でピタッと中央へ整列します!",chipHow:"Sn-3Ag-0.5Cu＋自己整列リフロー",chipBenefit:"1,400接点を一括ミクロン精度実装",chipSpec:"ピッチ0.4mm / 245℃リフロー",art:t=>`
          <!-- Left: 3-Step Self-Alignment Reflow Visual Story (Super Easy for Beginners!) -->
          <text x="172" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">245℃リフロー炉の魔法：自動でピタッと整列!</text>
          <!-- Step 1: Slightly Misaligned Before Heating -->
          <rect x="24" y="82" width="90" height="122" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="69" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">① 搭載直後</text>
          <rect x="44" y="108" width="54" height="14" rx="2" fill="url(#${t}_pcb)"/>
          <circle cx="75" cy="136" r="13" fill="url(#${t}_solder)" stroke="#475569"/>
          <rect x="34" y="152" width="58" height="14" rx="2" fill="#0f766e"/>
          <text x="69" y="182" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">少しズレて</text>
          <text x="69" y="194" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">乗せても…</text>

          <line x1="116" y1="142" x2="128" y2="142" stroke="#d97706" stroke-width="2.2" marker-end="url(#${t}_arr_gold)"/>

          <!-- Step 2: 245°C Molten Surface Tension Pulling -->
          <rect x="130" y="82" width="92" height="122" rx="7" fill="#fff7ed" stroke="#f97316"/>
          <text x="176" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c">② 245℃加熱</text>
          <rect x="148" y="108" width="56" height="14" rx="2" fill="url(#${t}_pcb)"/>
          <ellipse cx="176" cy="137" rx="15" ry="14" fill="#fb923c" opacity="0.7" stroke="#ea580c" stroke-width="1.5"/>
          <path d="M 196 116 H 178" stroke="#dc2626" stroke-width="2" marker-end="url(#${t}_arr_red)"/>
          <rect x="148" y="152" width="56" height="14" rx="2" fill="#0f766e"/>
          <text x="176" y="182" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">表面張力が</text>
          <text x="176" y="194" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">中央へ引張!</text>

          <line x1="224" y1="142" x2="236" y2="142" stroke="#16a34a" stroke-width="2.2" marker-end="url(#${t}_arr_green)"/>

          <!-- Step 3: Perfect Self-Aligned Joint -->
          <rect x="238" y="82" width="90" height="122" rx="7" fill="#f0fdf4" stroke="#22c55e"/>
          <text x="283" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">③ 完璧接合!</text>
          <rect x="255" y="108" width="56" height="14" rx="2" fill="url(#${t}_pcb)"/>
          <rect x="268" y="122" width="30" height="4" fill="url(#${t}_gold)"/>
          <ellipse cx="283" cy="137" rx="14" ry="13" fill="url(#${t}_solder)" stroke="#16a34a" stroke-width="1.6"/>
          <rect x="268" y="149" width="30" height="4" fill="url(#${t}_gold)"/>
          <rect x="255" y="153" width="56" height="14" rx="2" fill="#0f766e"/>
          <text x="283" y="182" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">ピタリと整列</text>
          <text x="283" y="194" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15803d">IMC合金密着!</text>

          <!-- SAC305 Alloy Recipe Bar -->
          <rect x="24" y="212" width="304" height="58" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
          <text x="176" y="229" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">鉛フリー SAC305 合金の黄金レシピ</text>
          <rect x="36" y="238" width="186" height="22" rx="4" fill="#94a3b8"/>
          <text x="129" y="253" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">錫 Sn 96.5%（ベース）</text>
          <rect x="224" y="238" width="56" height="22" rx="4" fill="#e2e8f0" stroke="#64748b"/>
          <text x="252" y="253" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e293b">銀 3.0%</text>
          <rect x="282" y="238" width="36" height="22" rx="4" fill="url(#${t}_cu)"/>
          <text x="300" y="253" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">銅0.5</text>

          <!-- Right: Bottom BGA Array Footprint Map -->
          <rect x="342" y="66" width="194" height="204" rx="8" fill="#14532d" stroke="#16a34a" stroke-width="1.5"/>
          <text x="439" y="86" text-anchor="middle" font-size="10.2" font-weight="800" fill="#dcfce7">底面 BGA ボール配置マップ</text>
          ${Array.from({length:9}).flatMap((e,i)=>Array.from({length:9}).map((o,x)=>{if(i>=3&&i<=5&&x>=3&&x<=5)return"";const d=(i===0||i===8)&&(x===0||x===8);return`<circle cx="${375+i*16}" cy="${104+x*15}" r="${d?5.6:4.4}" fill="${d?"#facc15":"#e2e8f0"}" stroke="#334155" stroke-width="0.8"/>`})).join("")}
          <!-- Central MLCC Courtyard -->
          <rect x="415" y="142" width="48" height="44" rx="4" fill="#0f172a" stroke="#f59e0b" stroke-width="1.2"/>
          <text x="439" y="162" text-anchor="middle" font-size="8" font-weight="800" fill="#facc15">中央</text>
          <text x="439" y="174" text-anchor="middle" font-size="7.8" fill="#fde047">MLCC群</text>
          <text x="439" y="246" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">黄球：4隅大型アンカーGND球</text>
          <text x="439" y="261" text-anchor="middle" font-size="8.8" fill="#dcfce7">0.4mm間隔でメイン基板へ直結</text>
        `});case"xr_pmic_vrm_rails":return l({code:"xr37",badge:"XR37",accent:"#d97706",accentSoft:"#fffbeb",accentDark:"#92400e",title:"専用4相コアPMIC ＆ R47シールド降圧コイル",metric:"7.2V → 0.75V 超安定変換",analogyLine1:"電池の7.2Vをチップ用の0.75Vへ瞬時に変換する「BIONZ専属の超高速変電所」です。",analogyLine2:"4つのコイルが90°ずつ順番に働くため、波打ちゼロの超なめらかな大電流が届きます。",chipHow:"4相インターリーブ降圧＋POSCAP",chipBenefit:"連写・AI急起動でも電圧揺れ無",chipSpec:"CXD5702GG / 0.47μH R47×4",art:t=>`
          <!-- Step 1: 7.2V Battery Input -->
          <rect x="20" y="92" width="84" height="122" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
          <rect x="46" y="84" width="32" height="10" rx="2" fill="#475569"/>
          <text x="62" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">NP-FZ100</text>
          <text x="62" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">7.2 V</text>
          <text x="62" y="166" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">このまま入れると</text>
          <text x="62" y="179" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">4nmチップが</text>
          <text x="62" y="192" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">一瞬で焼損!</text>
          ${f(28,100,"1","#475569")}

          <line x1="106" y1="152" x2="124" y2="152" stroke="#d97706" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <!-- Step 2: Multi-Phase PMIC + 4x R47 Shielded Inductors -->
          <rect x="128" y="64" width="240" height="206" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
          <text x="248" y="83" text-anchor="middle" font-size="10.6" font-weight="800" fill="#92400e">② 4相交互スイッチング変電所</text>
          <!-- PMIC QFN-48 Chip -->
          <rect x="140" y="94" width="76" height="92" rx="6" fill="url(#${t}_emc)" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="178" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">PMIC</text>
          <text x="178" y="143" text-anchor="middle" font-size="8.2" fill="#fde047">CXD5702GG</text>
          <text x="178" y="159" text-anchor="middle" font-size="8" fill="#cbd5e1">DVFS連動</text>
          <text x="178" y="172" text-anchor="middle" font-size="8" fill="#67e8f9">90°位相ずらし</text>

          <!-- 4 Shielded R47 Metal-Alloy Inductors -->
          ${[0,1,2,3].map(e=>{const i=94+e*24;return`
                <line x1="216" y1="${i+10}" x2="238" y2="${i+10}" stroke="#d97706" stroke-width="2"/>
                <rect x="238" y="${i}" width="52" height="20" rx="3" fill="#334155" stroke="#94a3b8"/>
                <text x="264" y="${i+13.5}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#f8fafc">R47 #${e+1}</text>
                <path d="M 294 ${i+10} l 8 0 l 0 -6 l 10 0 l 0 6 l 36 0" fill="none" stroke="${["#ef4444","#f59e0b","#10b981","#3b82f6"][e]}" stroke-width="1.8" transform="translate(${e*4},0)"/>
              `}).join("")}
          <text x="248" y="206" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">鉄粉モールド密閉コイル(R47)で漏れ磁束ゼロ!</text>
          <!-- Yellow POSCAP Tantalum Caps -->
          <rect x="140" y="216" width="216" height="44" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
          <rect x="140" y="216" width="16" height="44" rx="3" fill="#dc2626"/>
          <text x="256" y="234" text-anchor="middle" font-size="9.6" font-weight="800" fill="#713f12">黄色 POSCAP 大容量タンタルコンデンサ</text>
          <text x="256" y="250" text-anchor="middle" font-size="8.8" fill="#854d0e">4つの波を完全に平らにならす貯水ダム!</text>
          ${f(136,72,"2","#d97706")}

          <line x1="370" y1="152" x2="390" y2="152" stroke="#16a34a" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>

          <!-- Step 3: Razor-Flat Multi-Rail Output to BIONZ XR -->
          <rect x="394" y="68" width="144" height="198" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <text x="466" y="88" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">③ 超静音3系統出力</text>
          <!-- Flat Output Wave Graph -->
          <rect x="406" y="98" width="120" height="46" rx="5" fill="#0f172a"/>
          <line x1="414" y1="120" x2="518" y2="120" stroke="#4ade80" stroke-width="2.8"/>
          <text x="466" y="114" text-anchor="middle" font-size="8.4" font-weight="800" fill="#4ade80">リップル1/4以下!</text>
          <text x="466" y="136" text-anchor="middle" font-size="8.4" fill="#fef08a">超フラット 0.75 V</text>
          <!-- 3 Rails -->
          <rect x="406" y="152" width="120" height="30" rx="5" fill="#16a34a"/>
          <text x="466" y="166" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fff">VDD_CORE 0.75V</text>
          <text x="466" y="177" text-anchor="middle" font-size="8" fill="#dcfce7">待機0.55V⇔全力0.82V</text>

          <rect x="406" y="188" width="120" height="28" rx="5" fill="#0284c7"/>
          <text x="466" y="206" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">LPDDR5X 1.1V</text>

          <rect x="406" y="222" width="120" height="28" rx="5" fill="#6366f1"/>
          <text x="466" y="240" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">周辺I/O 1.8V</text>
          ${f(402,76,"3","#16a34a")}
        `});case"xr_tcxo_24mhz_clock":return l({code:"xr38",badge:"XR38",accent:"#eab308",accentSoft:"#fefce8",accentDark:"#854d0e",title:"24.000 MHz 金封止水晶発振器（TCXO）",metric:"精度 ±1.5ppm / <150fs",analogyLine1:"雪山でも真夏の炎天下でも1秒間に2,400万回狂わず刻む「絶対メトロノーム」です。",analogyLine2:"動画フレームレートや48kHz音声の基準となり、何時間撮っても音ズレしません。",chipHow:"ATカット水晶＋温度補償＋金蓋",chipBenefit:"長回し動画の音ズレ・通信エラー0",chipSpec:"Kyocera KT2520 / 24.000MHz",art:t=>`
          <!-- Left: Cutaway Cross-Section of Hermetic Gold-Lid TCXO -->
          <text x="160" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">気密パッケージ断面（Kyocera KT2520型）</text>
          <!-- Gold Seam-Welded Kovar Lid -->
          <rect x="42" y="88" width="236" height="20" rx="4" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="1.6"/>
          <text x="160" y="102" text-anchor="middle" font-size="9.8" font-weight="800" fill="#422006">① 金めっきコバール気密蓋（真空シーム溶接）</text>
          <!-- Sealed Cavity Wall (White Alumina Ceramic) -->
          <rect x="48" y="108" width="224" height="86" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
          <!-- Vibrating AT-Cut Quartz Crystal Blank Suspended Inside -->
          <rect x="82" y="122" width="156" height="20" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="160" y="136" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">② ATカット人工水晶振動子（2400万回/秒）</text>
          <!-- Vibration Micro Waves -->
          <path d="M 62 126 Q 68 132 62 138 M 258 126 Q 252 132 258 138" fill="none" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Temperature Compensation CMOS IC Inside Cavity -->
          <rect x="96" y="156" width="128" height="28" rx="4" fill="url(#${t}_si)"/>
          <text x="160" y="174" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fef08a">③ 温度センサー＆自動微調整IC</text>
          <!-- Ceramic Base & Gold Corner Castellations + 360° Guard Via Fence -->
          <rect x="34" y="194" width="252" height="18" rx="3" fill="#e2e8f0" stroke="#64748b"/>
          <text x="160" y="207" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">アルミナ白セラミック土台＋4隅キャスタレーション電極</text>
          <rect x="24" y="212" width="272" height="16" rx="3" fill="url(#${t}_pcb)"/>
          <text x="160" y="224" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dcfce7">360°ガードビア堀で周囲ノイズを完全隔離!</text>
          <text x="160" y="250" text-anchor="middle" font-size="9.6" font-weight="800" fill="#854d0e">ジッタ（時間揺らぎ）150フェムト秒未満!</text>
          <text x="160" y="265" text-anchor="middle" font-size="9" fill="#475569">＝ 1秒の7兆分の1しかズレない究極リズム</text>

          <!-- Right: Temperature Stability Graph (-20°C to +85°C) -->
          <rect x="308" y="66" width="230" height="204" rx="8" fill="#ffffff" stroke="#eab308" stroke-width="1.4"/>
          <text x="423" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">温度が変わっても狂わない!</text>
          <rect x="320" y="96" width="206" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
          <!-- Axes -->
          <line x1="334" y1="148" x2="516" y2="148" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="346" y="194" font-size="8.5" font-weight="700" fill="#0284c7">-20℃雪山</text>
          <text x="424" y="194" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">25℃</text>
          <text x="514" y="194" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">+85℃炎天下</text>
          <!-- Ordinary Crystal Curve (Wild S-Curve Drift) -->
          <path d="M 336 112 C 374 102, 412 148, 424 148 C 446 148, 480 184, 514 176" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="478" y="118" text-anchor="middle" font-size="8.4" font-weight="800" fill="#dc2626">普通の水晶 ±30ppm</text>
          <!-- TCXO Compensated Razor-Flat Line -->
          <path d="M 336 149 Q 380 146 424 148 Q 470 150 514 147" fill="none" stroke="#16a34a" stroke-width="3"/>
          <rect x="364" y="156" width="122" height="20" rx="4" fill="#dcfce7" stroke="#16a34a"/>
          <text x="425" y="170" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">TCXO：±1.5ppm以内!</text>

          <!-- Output To Whole Camera -->
          <text x="423" y="222" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f172a">この24MHzから全クロックを生成</text>
          <text x="423" y="238" text-anchor="middle" font-size="8.8" fill="#334155">23.976/59.94fps 動画・48kHz音声・</text>
          <text x="423" y="253" text-anchor="middle" font-size="8.8" fill="#334155">HDMI 2.1・USB 10G すべての基準源!</text>
        `});case"xr_qspi_boot_nor_rom":return l({code:"xr39",badge:"XR39",accent:"#7c3aed",accentSoft:"#f5f3ff",accentDark:"#5b21b6",title:"256Mb Octal-SPI ブート＆個体補正ROM",metric:"電源ON→0.4秒で爆速起動",analogyLine1:"電源ONの瞬間にカメラを目覚めさせる「起動レシピ＆1台ごとの個体カルテ帳」です。",analogyLine2:"工場で1台ずつ測ったセンサーのクセ補正表を20年間消さずに記憶し続けます。",chipHow:"8本並列DDR読出＋A/B二重保護",chipBenefit:"0.4秒起動＆個体バラつき補正",chipSpec:"MX25UM25645G / 400MB/s",art:t=>`
          <!-- Left: Macronix MX25UM25645G NOR Flash Internal 4-Section Map -->
          <rect x="22" y="64" width="234" height="206" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="147" y="84" text-anchor="middle" font-size="10.2" font-weight="800" fill="#5b21b6">NORフラッシュ内部（32MB金庫）</text>
          ${[["セキュアブートローダ ＆ OS本体","#7c3aed","電源ON直後に最初に動く起動プログラム"],["工場1台別 キャリブレーションLUT","#0284c7","センサー欠陥画素・周辺光量・色個体差補正"],["Eマウント全レンズ光学補正テーブル","#0d9488","歪曲・色収差・ブリージング補正データ"],["A/B 二重バックアップ＆C2PAルート鍵","#d97706","更新中の電源断でも絶対故障しない設計!"]].map(([e,i,o],x)=>`
                <rect x="34" y="${94+x*41}" width="210" height="35" rx="6" fill="#ffffff" stroke="${i}" stroke-width="1.3"/>
                <rect x="34" y="${94+x*41}" width="6" height="35" rx="2" fill="${i}"/>
                <text x="46" y="${108+x*41}" font-size="9.4" font-weight="800" fill="#0f172a">${e}</text>
                <text x="46" y="${122+x*41}" font-size="8.2" fill="#475569">${o}</text>
              `).join("")}
          ${f(30,72,"1","#7c3aed")}

          <!-- Center: 8-Line Parallel Octal-SPI DDR Highway -->
          <text x="310" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">8本並列</text>
          <text x="310" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#7c3aed">Octal-SPI</text>
          ${[0,1,2,3,4,5,6,7].map(e=>`<line x1="258" y1="${126+e*12}" x2="360" y2="${126+e*12}" stroke="${e%2===0?"#7c3aed":"#d97706"}" stroke-width="2" marker-end="url(#${t}_arr_purple)"/>`).join("")}
          <rect x="266" y="224" width="88" height="32" rx="5" fill="#ede9fe" stroke="#7c3aed"/>
          <text x="310" y="238" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">400 MB/s</text>
          <text x="310" y="250" text-anchor="middle" font-size="8" fill="#4c1d95">200MHz DDR読出</text>

          <!-- Right: 0.4-Second Cold-Boot Sequence Timeline -->
          <rect x="366" y="64" width="172" height="206" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="452" y="84" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0f172a">② 電源ON → 0.4秒起動!</text>
          ${[["0.00秒","電源スイッチ ON","#475569"],["0.05秒","正規ファーム署名検証","#d97706"],["0.18秒","OS＆個体補正を転送","#7c3aed"],["0.40秒","シャッター即撮影OK!","#16a34a"]].map(([e,i,o],x)=>`
                <rect x="378" y="${96+x*40}" width="44" height="26" rx="5" fill="${o}"/>
                <text x="400" y="${113+x*40}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fff">${e}</text>
                <text x="428" y="${113+x*40}" font-size="9.4" font-weight="800" fill="#0f172a">${i}</text>
                ${x<3?`<line x1="400" y1="${122+x*40}" x2="400" y2="${134+x*40}" stroke="#94a3b8" stroke-width="1.8"/>`:""}
              `).join("")}
          <text x="452" y="258" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">電池を外しても20年以上記憶保持</text>
          ${f(374,72,"2","#16a34a")}
        `});case"xr_sigma_graphite_clamp":return l({code:"xr40",badge:"XR40",accent:"#334155",accentSoft:"#f1f5f9",accentDark:"#0f172a",title:"ソニー独自 Σ字グラファイト放熱シート",metric:"銅の約4倍速! k=1,500",analogyLine1:"熱を銅の4倍スピードで運ぶ「Σ（シグマ）字に畳んだ黒鉛の放熱ハイウェイ」です。",analogyLine2:"蛇腹のバネ構造でIBISの動きや衝撃を吸収しながら、ファン無しで4K60pを冷やします。",chipHow:"高配向PGS＋Σ蛇腹＋SUSクリップ",chipBenefit:"防塵防滴のまま4K60p長時間収録",chipSpec:"P/N 500490202 / 1500 W/m·K",art:t=>`
          <!-- Left: Side-Profile Cross-Section of Sony's Patented Sigma-Fold Thermal Bridge -->
          <text x="166" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">横断面：ソニー特許 Σ（シグマ）字 放熱構造</text>
          <!-- Upper Magnesium Camera Body Chassis (Heat Sink Destination) -->
          <rect x="28" y="84" width="276" height="26" rx="5" fill="url(#${t}_sus)" stroke="#334155" stroke-width="1.4"/>
          <text x="166" y="101" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">マグネシウム合金カメラ筐体（ボディ全体から放熱!）</text>

          <!-- Dramatic Σ-Shaped Accordion Folded Pyrolytic Graphite Sheet! -->
          <path d="M 102 204 L 246 204 C 276 204, 276 178, 224 172 L 136 162 C 88 156, 88 130, 144 124 L 254 114" fill="none" stroke="#1e293b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 102 204 L 246 204 C 276 204, 276 178, 224 172 L 136 162 C 88 156, 88 130, 144 124 L 254 114" fill="none" stroke="#f97316" stroke-width="3.2" stroke-dasharray="10 6" marker-end="url(#${t}_arr_gold)"/>
          <text x="64" y="160" text-anchor="middle" font-size="18" font-weight="900" fill="#dc2626">Σ</text>
          <text x="64" y="176" text-anchor="middle" font-size="8.6" font-weight="800" fill="#334155">蛇腹バネが</text>
          <text x="64" y="188" text-anchor="middle" font-size="8.6" font-weight="800" fill="#334155">動きを吸収!</text>

          <!-- SUS301 Spring Press Clip + Titanium Screw Pressing Sheet Onto BIONZ Lid -->
          <rect x="116" y="192" width="44" height="10" rx="2" fill="#94a3b8" stroke="#334155"/>
          <rect x="134" y="186" width="8" height="16" rx="1" fill="#475569"/>
          <!-- Pink TIM2 Thermal Pad + BIONZ XR Package Lid -->
          <rect x="100" y="210" width="154" height="7" fill="#f472b6"/>
          <rect x="86" y="217" width="182" height="24" rx="4" fill="url(#${t}_teal)" stroke="#0f766e"/>
          <text x="177" y="233" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">BIONZ XR 放熱リッド（発熱源）</text>
          ${f(138,196,"1","#475569")}
          ${f(258,174,"2","#ea580c")}
          <text x="166" y="259" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">① SUS301ばねクリップ＋PET縁封止で粉落ち＆浮き防止</text>

          <!-- Right: Thermal Conductivity Bar Race (PGS vs Copper vs Aluminum!) -->
          <rect x="318" y="66" width="220" height="204" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.4"/>
          <text x="428" y="88" text-anchor="middle" font-size="10.8" font-weight="800" fill="#9a3412">熱の伝わるスピード比較</text>
          <text x="428" y="102" text-anchor="middle" font-size="8.8" fill="#7c2d12">（数字が大きいほど超速で冷える!）</text>

          <!-- Bar 1: Aluminum -->
          <text x="330" y="124" font-size="9.2" font-weight="700" fill="#475569">アルミ合金</text>
          <rect x="330" y="129" width="34" height="16" rx="4" fill="#94a3b8"/>
          <text x="370" y="141" font-size="9.2" font-weight="700" fill="#475569">237 W/m·K</text>

          <!-- Bar 2: Oxygen-Free Copper -->
          <text x="330" y="164" font-size="9.2" font-weight="700" fill="#b45309">無酸素銅（IHS）</text>
          <rect x="330" y="169" width="58" height="16" rx="4" fill="url(#${t}_cu)"/>
          <text x="394" y="181" font-size="9.2" font-weight="800" fill="#9a3412">398 W/m·K</text>

          <!-- Bar 3: Pyrolytic Graphite Sheet (3.8x Copper!!) -->
          <text x="330" y="204" font-size="9.6" font-weight="800" fill="#dc2626">★ パイロリティック・グラファイト</text>
          <rect x="330" y="209" width="194" height="22" rx="5" fill="url(#${t}_heat)"/>
          <text x="427" y="224" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">約 1,500 W/m·K（銅の約4倍!!）</text>

          <text x="428" y="250" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f766e">冷却ファンの穴を開けずに防塵防滴＆</text>
          <text x="428" y="263" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f766e">長時間4K60p収録を実現する切り札!</text>
        `});case"xr_slvs_ec_microcoax_bus":return l({code:"xr41",badge:"XR41",accent:"#0891b2",accentSoft:"#ecfeff",accentDark:"#155e75",title:"8レーン SLVS-EC 2.0 差動高速バス＆AC容量",metric:"38.1Gbps / 100Ω等長配線",analogyLine1:"センサーの3300万画素RAWを一滴もこぼさず運ぶ「0.1mm単位で長さを揃えた8対の高速道路」です。",analogyLine2:"＋線と−線のペア送信でノイズを自動相殺し、途中の極小コンデンサが直流雑音を遮断します。",chipHow:"100Ω差動ペア＋蛇行等長＋AC容量",chipBenefit:"ノイズ皆無の高速RAWデータ伝送",chipSpec:"8レーン×4.76Gbps / 48pin B2B",art:t=>`
          <!-- Top: Beginner-Friendly Differential Signaling Noise Cancellation Visual! -->
          <rect x="22" y="64" width="516" height="90" rx="8" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.4"/>
          <text x="280" y="82" text-anchor="middle" font-size="10.6" font-weight="800" fill="#155e75">① なぜ2本ペア（差動信号）だとノイズに強いの？</text>
          <!-- + Line and - Line -->
          <text x="38" y="106" font-size="9.2" font-weight="800" fill="#0284c7">＋線:</text>
          <path d="M 74 102 L 106 102 L 114 92 L 146 92 L 154 102 L 186 102" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <text x="38" y="132" font-size="9.2" font-weight="800" fill="#ea580c">−線:</text>
          <path d="M 74 128 L 106 128 L 114 138 L 146 138 L 154 128 L 186 128" fill="none" stroke="#ea580c" stroke-width="2.2"/>
          <!-- Noise Spike Hitting Both Lines Equally -->
          <rect x="200" y="92" width="112" height="50" rx="6" fill="#fef2f2" stroke="#f87171"/>
          <text x="256" y="108" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">⚡ 外来ノイズ侵入!</text>
          <text x="256" y="122" text-anchor="middle" font-size="8.4" fill="#991b1b">＋線にも−線にも</text>
          <text x="256" y="135" text-anchor="middle" font-size="8.4" fill="#991b1b">同じ量だけ乗る</text>
          <line x1="314" y1="117" x2="340" y2="117" stroke="#0891b2" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>
          <!-- Subtract (+)-(-) Cancels Noise! -->
          <rect x="346" y="90" width="180" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
          <text x="436" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#166534">受信側で（＋）−（−）を引算!</text>
          <text x="436" y="124" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f766e">→ 同じノイズが100%打ち消され</text>
          <text x="436" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">きれいな信号だけがくっきり復活!</text>

          <!-- Bottom: Top-Down PCB Bus Anatomy (48-Pin B2B -> 16x 0201 AC Caps -> Serpentine Meanders -> BIONZ) -->
          <rect x="22" y="162" width="516" height="110" rx="8" fill="#fff7ed" stroke="#d97706" stroke-width="1.4"/>
          <text x="280" y="180" text-anchor="middle" font-size="10.4" font-weight="800" fill="#9a3412">② 基板上の精密レイアウト（等長蛇行 ＋ 16個の極小ACコンデンサ）</text>
          <!-- Left: 48-Pin Shielded B2B Connector -->
          <rect x="34" y="190" width="76" height="68" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
          <text x="72" y="218" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fde047">48pin B2B</text>
          <text x="72" y="233" text-anchor="middle" font-size="8.2" fill="#e2e8f0">センサー直結</text>
          <text x="72" y="246" text-anchor="middle" font-size="7.8" fill="#67e8f9">シールド枠付</text>

          <!-- Middle: Differential Pairs + 0201 AC Coupling Caps + Serpentine Length-Matching Trombone! -->
          ${[0,1,2].map(e=>{const i=198+e*22;return`
                <line x1="110" y1="${i}" x2="188" y2="${i}" stroke="#d97706" stroke-width="2"/>
                <line x1="110" y1="${i+6}" x2="188" y2="${i+6}" stroke="#eab308" stroke-width="2"/>
                <!-- 0201 AC-Coupling Cap -->
                <rect x="188" y="${i-3}" width="22" height="12" rx="2" fill="#b45309" stroke="#fef3c7"/>
                <rect x="186" y="${i-3}" width="4" height="12" fill="#cbd5e1"/>
                <rect x="208" y="${i-3}" width="4" height="12" fill="#cbd5e1"/>
                <!-- Serpentine Length-Match Meander Jog -->
                <path d="M 212 ${i+2} H 264 L 270 ${i-5} L 278 ${i+9} L 286 ${i-5} L 294 ${i+9} L 300 ${i+2} H 416" fill="none" stroke="${e%2===0?"#0284c7":"#d97706"}" stroke-width="2.2" marker-end="url(#${t}_arr_blue)"/>
              `}).join("")}
          <!-- Callout Labels -->
          <rect x="150" y="256" width="110" height="14" rx="3" fill="#fef3c7"/>
          <text x="205" y="266" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">0201 AC結合MLCC×16</text>
          <rect x="272" y="256" width="128" height="14" rx="3" fill="#e0f2fe"/>
          <text x="336" y="266" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">蛇行ミアンダで0.1mm等長!</text>

          <!-- Right: BIONZ XR Receiver -->
          <rect x="422" y="190" width="104" height="68" rx="6" fill="url(#${t}_teal)"/>
          <text x="474" y="218" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">BIONZ XR</text>
          <text x="474" y="233" text-anchor="middle" font-size="8.4" fill="#ccfbf1">SLVS-EC PHY</text>
          <text x="474" y="247" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fef08a">38.1 Gbps 直受</text>
        `});case"xr_hdmi21_retimer_esd":return l({code:"xr42",badge:"XR42",accent:"#0284c7",accentSoft:"#f0f9ff",accentDark:"#0369a1",title:"HDMI 2.1 リタイマIC ＆ ±15kV 静電気ガード",metric:"48Gbps波形復元＋雷ガード",analogyLine1:"弱った映像波をクッキリ整形する「中継ブースター」と、静電気を逃がす「超高速避雷針」です。",analogyLine2:"10mの長いHDMIケーブルでも映像が途切れず、抜き差し時の静電気からBIONZを守ります。",chipHow:"TI TDP2004リタイマ＋0.25pF ESD",chipBenefit:"長尺4K/RAW出力安定＆故障防止",chipSpec:"48Gbps FRL / ±15kV TVS保護",art:t=>`
          <!-- Top Row: Eye-Diagram Signal Restoration by TI TDP2004 Retimer -->
          <rect x="22" y="64" width="516" height="114" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
          <text x="280" y="82" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0369a1">① リタイマIC（TI TDP2004）：なまった48Gbps波形を新品同様に復元!</text>

          <!-- Weak / Blurred Input Waveform -->
          <rect x="34" y="92" width="126" height="74" rx="6" fill="#0f172a" stroke="#f87171"/>
          <path d="M 44 138 Q 68 118 96 138 Q 124 156 150 132" fill="none" stroke="#f87171" stroke-width="2" opacity="0.8"/>
          <path d="M 44 128 Q 68 148 96 128 Q 124 114 150 138" fill="none" stroke="#fb923c" stroke-width="2" opacity="0.8"/>
          <text x="97" y="108" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fca5a5">基板通過で波形なまり</text>
          <text x="97" y="159" text-anchor="middle" font-size="8.2" fill="#cbd5e1">（目が潰れて読めない!）</text>

          <line x1="162" y1="129" x2="188" y2="129" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>

          <!-- Center: TI TDP2004 QFN-40 Retimer -->
          <rect x="192" y="92" width="166" height="74" rx="7" fill="url(#${t}_emc)" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="275" y="114" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">TI TDP2004 リタイマ</text>
          <text x="275" y="131" text-anchor="middle" font-size="8.8" fill="#67e8f9">内蔵CDR＋適応イコライザ</text>
          <text x="275" y="148" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fef08a">ジッタをゼロへリセット再生成!</text>

          <line x1="360" y1="129" x2="386" y2="129" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Restored Wide-Open Eye Pattern -->
          <rect x="390" y="92" width="136" height="74" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.5"/>
          <path d="M 402 150 L 424 112 L 492 112 L 514 150" fill="none" stroke="#4ade80" stroke-width="2.4"/>
          <path d="M 402 112 L 424 150 L 492 150 L 514 112" fill="none" stroke="#4ade80" stroke-width="2.4"/>
          <text x="458" y="134" text-anchor="middle" font-size="9" font-weight="800" fill="#fef08a">くっきり開口!</text>
          <text x="458" y="106" text-anchor="middle" font-size="8.2" font-weight="800" fill="#4ade80">10mケーブルでも途切れ0</text>

          <!-- Bottom Row: ±15kV Static Electricity TVS ESD Shield -->
          <rect x="22" y="186" width="516" height="86" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
          <text x="280" y="204" text-anchor="middle" font-size="10.4" font-weight="800" fill="#92400e">② 超低容量ESD保護アレイ（Semtech RClamp0524P）：静電気の雷を1ナノ秒で逃がす!</text>
          <!-- Static Bolt at HDMI Port -> Shunted to GND by TVS Diode -> Safe BIONZ -->
          <rect x="34" y="216" width="114" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
          <text x="91" y="234" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">⚡ HDMI端子</text>
          <text x="91" y="249" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">±15,000V 静電気!</text>

          <line x1="150" y1="238" x2="210" y2="238" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>
          <!-- TVS Diode Diverting Surge Down to GND -->
          <rect x="214" y="214" width="154" height="48" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
          <text x="291" y="232" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400e">超高速TVS避雷針 (0.25pF)</text>
          <text x="291" y="247" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">1nsでアース(GND)へ瞬時放電!</text>
          <text x="291" y="258" text-anchor="middle" font-size="7.8" fill="#475569">通常信号は邪魔しない超低容量</text>

          <line x1="370" y1="238" x2="404" y2="238" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>
          <rect x="408" y="216" width="118" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="467" y="234" text-anchor="middle" font-size="9.6" font-weight="800" fill="#166534">BIONZ XR 無傷!</text>
          <text x="467" y="249" text-anchor="middle" font-size="8.4" fill="#14532d">現場での抜き差し安心</text>
        `});case"xr_ddr5_vddq_pmic_sub":return l({code:"xr43",badge:"XR43",accent:"#4f46e5",accentSoft:"#eef2ff",accentDark:"#3730a3",title:"LPDDR5X専用 0.5V超静音サブPMIC電源",metric:"VDDQ 0.5V / 精度 ±1%",analogyLine1:"頭上の超高速メモリだけを担当する「ノイズ隔離されたメモリ専属の給電係」です。",analogyLine2:"わずか0.5Vという超繊細な電気を揺らさず供給し、連写バッファの省電力と安定を両立します。",chipHow:"独立サブPMIC＋厳密立上げ順序",chipBenefit:"無限連写の安定＆転送電力30%減",chipSpec:"VDD2H 1.05V / VDDQ 0.5V",art:t=>`
          <!-- Left: Power Isolation Comparison (Core PMIC Separated from Quiet Memory Sub-PMIC) -->
          <rect x="22" y="64" width="268" height="206" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
          <text x="156" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3730a3">① コア電源から完全独立した「静音電源」</text>
          <!-- Noisy Core PMIC Block (Walled Off!) -->
          <rect x="34" y="94" width="108" height="72" rx="6" fill="#fef2f2" stroke="#f87171"/>
          <text x="88" y="112" text-anchor="middle" font-size="9.4" font-weight="800" fill="#991b1b">コア用PMIC(XR37)</text>
          <path d="M 44 134 L 54 122 L 64 146 L 76 120 L 88 148 L 100 124 L 114 142 L 130 132" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <text x="88" y="158" text-anchor="middle" font-size="8.2" fill="#991b1b">AI/CPUで電流が激変!</text>
          <!-- Isolation Wall -->
          <line x1="154" y1="94" x2="154" y2="174" stroke="#475569" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="154" y="186" text-anchor="middle" font-size="8.2" font-weight="800" fill="#334155">電源アイランド隔離</text>
          <!-- Dedicated Quiet Sub-PMIC -->
          <rect x="166" y="94" width="112" height="72" rx="6" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6"/>
          <text x="222" y="112" text-anchor="middle" font-size="9.4" font-weight="800" fill="#3730a3">専用サブPMIC(XR43)</text>
          <line x1="178" y1="134" x2="266" y2="134" stroke="#16a34a" stroke-width="2.8"/>
          <text x="222" y="152" text-anchor="middle" font-size="8.4" font-weight="800" fill="#16a34a">リプル &lt; 20mV!</text>
          <text x="222" y="162" text-anchor="middle" font-size="7.8" fill="#475569">0.24μHコイル×2内蔵</text>
          <!-- Arrow to PoP LPDDR5X -->
          <line x1="222" y1="168" x2="222" y2="196" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#${t}_arr_purple)"/>
          <rect x="36" y="200" width="240" height="58" rx="6" fill="url(#${t}_dram)"/>
          <text x="156" y="220" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fff">2階 PoP LPDDR5X-8533 メモリ</text>
          <text x="156" y="236" text-anchor="middle" font-size="8.8" fill="#fef08a">毎秒85億回の超繊細0.5V信号をエラー0で動作!</text>
          <text x="156" y="250" text-anchor="middle" font-size="8.4" fill="#dbeafe">低電圧0.5V化で連写時の消費電力を約30%削減</text>

          <!-- Right: JEDEC Power-Up Sequence Staircase -->
          <rect x="302" y="64" width="236" height="206" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="420" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">② 破損を防ぐ厳密な起動順序</text>
          <rect x="314" y="94" width="212" height="114" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
          <!-- 3 Staggered Power Ramp Curves -->
          <path d="M 324 196 H 344 L 358 112 H 516" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
          <text x="514" y="108" text-anchor="end" font-size="8.6" font-weight="800" fill="#6d28d9">① VDD1 = 1.80V（最初に起動）</text>
          <path d="M 324 196 H 380 L 394 142 H 516" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <text x="514" y="138" text-anchor="end" font-size="8.6" font-weight="800" fill="#0369a1">② VDD2H = 1.05V</text>
          <path d="M 324 196 H 416 L 430 172 H 516" fill="none" stroke="#16a34a" stroke-width="2.6"/>
          <text x="514" y="168" text-anchor="end" font-size="8.6" font-weight="800" fill="#15803d">③ VDDQ = 0.50V</text>
          <text x="420" y="226" text-anchor="middle" font-size="9.4" font-weight="800" fill="#3730a3">マイクロ秒単位で順番通りに立上げ!</text>
          <text x="420" y="242" text-anchor="middle" font-size="8.8" fill="#475569">順番を間違えると故障(ラッチアップ)するため</text>
          <text x="420" y="256" text-anchor="middle" font-size="8.8" fill="#475569">専用シーケンサが毎回完璧に自動制御</text>
          ${f(310,72,"2","#4f46e5")}
        `});case"xr_die_thermal_diode_ring":return l({code:"xr44",badge:"XR44",accent:"#e11d48",accentSoft:"#fff1f2",accentDark:"#9f1239",title:"オンダイ6点温度ダイオード＆監視リング",metric:"±0.5℃精度 / 1ms監視",analogyLine1:"チップの中のAI・動画・CPUそれぞれに埋め込んだ「6個の超精密・内蔵体温計」です。",analogyLine2:"今どこが一番熱いか1/1000秒ごとに見張り、録画を止めずに賢く冷却制御します。",chipHow:"6点ΔV_BEダイオード＋ケルビン環",chipBenefit:"熱暴走防止＆限界連続録画時間",chipSpec:"精度±0.5℃ / 0–125℃全域",art:t=>`
          <!-- Left: Live 6-Zone Thermal Heatmap Floorplan on BIONZ XR Silicon Die -->
          <rect x="22" y="64" width="268" height="206" rx="8" fill="#0f172a" stroke="#e11d48" stroke-width="1.5"/>
          <text x="156" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fda4af">① シリコン内部 6地点リアルタイム体温マップ</text>
          <!-- Die Outline + Shielded Gold Kelvin Telemetry Ring -->
          <rect x="42" y="92" width="228" height="150" rx="8" fill="#1e293b" stroke="#475569"/>
          <ellipse cx="156" cy="167" rx="84" ry="54" fill="none" stroke="#facc15" stroke-width="2.4" stroke-dasharray="6 3"/>
          <!-- 6 Thermal Diode Hotspot Zones -->
          ${[[86,126,"AI NPU","78℃","#f97316"],[156,118,"ARM CPU","64℃","#38bdf8"],[226,126,"8K HEVC","86℃!","#ef4444"],[86,206,"RAW ISP","71℃","#f59e0b"],[156,214,"DDR PHY","69℃","#38bdf8"],[226,206,"Cetus側","62℃","#22c55e"]].map(([e,i,o,x,d])=>`
                <circle cx="${e}" cy="${i}" r="22" fill="${d}" opacity="0.28"/>
                <circle cx="${e}" cy="${i}" r="13" fill="${d}" stroke="#ffffff" stroke-width="1.5"/>
                <text x="${e}" y="${Number(i)+3.5}" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">${x}</text>
                <text x="${e}" y="${Number(i)+22}" text-anchor="middle" font-size="7.8" font-weight="700" fill="#e2e8f0">${o}</text>
              `).join("")}
          <!-- Central ΔΣ Thermal ADC Hub -->
          <rect x="128" y="153" width="56" height="28" rx="5" fill="#eab308" stroke="#fff"/>
          <text x="156" y="166" text-anchor="middle" font-size="8.2" font-weight="800" fill="#422006">ΔΣ ADC</text>
          <text x="156" y="177" text-anchor="middle" font-size="7.4" font-weight="700" fill="#422006">1ms集計</text>
          <text x="156" y="259" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fde047">黄色リング：ノイズ遮断ケルビン計測線</text>

          <!-- Right: How ΔV_BE Diode Measures Temperature + Smart DVFS Cooling -->
          <rect x="302" y="64" width="236" height="206" rx="8" fill="#fff1f2" stroke="#fb7185" stroke-width="1.4"/>
          <text x="420" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">② どうやって0.5℃精度で測るの？</text>
          <!-- Linear V_f vs Temp Mini Graph -->
          <rect x="314" y="94" width="212" height="72" rx="6" fill="#ffffff" stroke="#fecdd3"/>
          <line x1="330" y1="152" x2="512" y2="152" stroke="#64748b" stroke-width="1.2"/>
          <line x1="330" y1="104" x2="330" y2="152" stroke="#64748b" stroke-width="1.2"/>
          <line x1="336" y1="112" x2="504" y2="146" stroke="#e11d48" stroke-width="2.6"/>
          <text x="422" y="114" text-anchor="middle" font-size="8.6" font-weight="800" fill="#9f1239">温度が1℃上がると電圧が−2mV低下</text>
          <text x="422" y="148" text-anchor="middle" font-size="8.2" fill="#475569">物理法則(ΔV_BE)だから個体ズレなし!</text>

          <!-- Smart Action Steps -->
          <rect x="314" y="174" width="212" height="86" rx="6" fill="#ffffff" stroke="#e11d48"/>
          <text x="420" y="192" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">③ 熱い場所だけピンポイント制御</text>
          <text x="326" y="210" font-size="9" font-weight="700" fill="#334155">・基板温度計より100倍速く急昇温を検知</text>
          <text x="326" y="226" font-size="9" font-weight="700" fill="#334155">・熱い回路だけDVFS微調整→録画継続!</text>
          <text x="326" y="242" font-size="9" font-weight="700" fill="#dc2626">・限界温度なら安全自動シャットダウン</text>
          <text x="326" y="255" font-size="8.4" fill="#64748b">（チップの熱破壊を100%未然防止）</text>
        `});case"xr_bga_corner_underfill":return l({code:"xr45",badge:"XR45",accent:"#334155",accentSoft:"#f1f5f9",accentDark:"#0f172a",title:"4隅エポキシ・エッジボンド耐落下アンカー",metric:"四隅応力 70%低減 / 1500G耐性",analogyLine1:"カメラを落としても四隅のはんだボールが割れないようガッチリ固める「耐震アンカー」です。",analogyLine2:"真ん中は塗らず“四隅だけ”固定するため、頑丈さと修理交換のしやすさを両立しています!",chipHow:"L字コーナー・フィレット補強",chipBenefit:"落下衝撃・寒暖差の故障を激減",chipSpec:"Loctite 3515 / JEDEC 1500G",art:t=>`
          <!-- Left: BAD (No Corner Stakes -> Drop Flex Snaps Outermost Corner BGA Balls!) -->
          <rect x="22" y="64" width="218" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
          ${n(32,72,198,!1,"4隅補強なしで落下すると…")}
          <!-- Flexed Bowed Mainboard -->
          <path d="M 36 184 Q 131 158 226 184" fill="none" stroke="#15803d" stroke-width="12" stroke-linecap="round"/>
          <!-- Rigid BGA Package Above -->
          <rect x="64" y="132" width="134" height="22" rx="4" fill="url(#${t}_emc)"/>
          <text x="131" y="147" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fff">BIONZ パッケージ</text>
          <!-- Center Balls Intact, Corner Balls Snapped! -->
          ${[76,98,120,142,164,186].map((e,i)=>{const o=i===0||i===5;return`<circle cx="${e}" cy="${o?166:162}" r="5.5" fill="${o?"#dc2626":"#cbd5e1"}" stroke="#334155"/>${o?`<path d="M ${e-7} 161 L ${e+7} 171" stroke="#fff" stroke-width="2.2"/>`:""}`}).join("")}
          <text x="131" y="118" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">基板がたわむと一番外側の</text>
          <text x="131" y="214" text-anchor="middle" font-size="9.8" font-weight="800" fill="#991b1b">四隅ボールに力が集中(最大DNP)!</text>
          <text x="131" y="232" text-anchor="middle" font-size="9.4" fill="#7f1d1d">最初に四隅が割れて電源が入らなくなる</text>

          <!-- Right: GOOD (4-Corner L-Shaped Epoxy Stakes Top View + Concave Fillet) -->
          <rect x="252" y="64" width="286" height="206" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
          ${n(262,72,266,!0,"α7 IV 実機の「4隅L字エッジボンド補強」")}
          <!-- Top-Down View of 32x32 BGA Package with 4 L-Shaped Corner Epoxy Stakes! -->
          <rect x="334" y="110" width="118" height="100" rx="8" fill="url(#${t}_pcb)" stroke="#14532d" stroke-width="1.5"/>
          <text x="393" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="#dcfce7">BIONZ XR</text>
          <text x="393" y="170" text-anchor="middle" font-size="8.6" fill="#fef08a">中央は空き(修理OK)</text>
          <!-- 4 Bold L-Shaped Black Epoxy Corner Stakes Hugging All 4 Corners! -->
          <path d="M 326 138 L 326 102 L 362 102" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 424 102 L 460 102 L 460 138" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 326 182 L 326 218 L 362 218" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 424 218 L 460 218 L 460 182" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Yellow Highlight Accent on Corners -->
          <circle cx="326" cy="102" r="4" fill="#facc15"/>
          <circle cx="460" cy="102" r="4" fill="#facc15"/>
          <circle cx="326" cy="218" r="4" fill="#facc15"/>
          <circle cx="460" cy="218" r="4" fill="#facc15"/>
          ${f(292,114,"1","#334155")}
          ${f(492,160,"2","#16a34a")}
          <text x="292" y="142" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">L字樹脂</text>
          <text x="292" y="154" text-anchor="middle" font-size="8.2" fill="#475569">四隅固定</text>
          <text x="498" y="184" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">局所加熱で</text>
          <text x="498" y="196" text-anchor="middle" font-size="8.2" fill="#15803d">修理交換可</text>

          <text x="395" y="242" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">① 4隅のせん断応力を約70%カット（1,500G耐衝撃）</text>
          <text x="395" y="258" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">② 全面接着と違いサービスセンターで交換修理も可能!</text>
        `});case"xr_jtag_swd_debug_header":return l({code:"xr46",badge:"XR46",accent:"#d97706",accentSoft:"#fffbeb",accentDark:"#92400e",title:"工場ATE検査パッド ＆ OTP永久封印eFuse",metric:"全数検査 → 出荷時物理封印",analogyLine1:"工場で全機能の合格診断を終えた瞬間、二度と悪用されないよう鍵穴を焼き切る「秘密の検査口」です。",analogyLine2:"出荷前の100%品質チェックと、出荷後の鉄壁ハッキング防止を両立しています。",chipHow:"2×8金パッド検査＋eFuse永久溶断",chipBenefit:"不良ゼロ品質＆C2PA鍵の絶対防御",chipSpec:"IEEE 1149.1 JTAG / OTP eFuse",art:t=>`
          <!-- Left: Stage 1 Factory ATE Robotic Pogo-Pin Probe Testing -->
          <rect x="22" y="64" width="236" height="206" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
          <text x="140" y="83" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0369a1">① 工場出荷前：ロボット全数診断</text>
          <!-- Spring-Loaded Crown-Tip Pogo Pins Coming Down onto Gold Pads -->
          ${[64,102,140,178,216].map(e=>`
                <rect x="${e-3}" y="94" width="6" height="32" fill="#94a3b8" stroke="#475569"/>
                <polygon points="${e-4},126 ${e+4},126 ${e},138" fill="url(#${t}_gold)"/>
                <ellipse cx="${e}" cy="144" rx="11" ry="5" fill="url(#${t}_gold)" stroke="#854d0e" stroke-width="1.2"/>
              `).join("")}
          <rect x="34" y="148" width="212" height="24" rx="4" fill="url(#${t}_pcb)"/>
          <text x="140" y="164" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dcfce7">2×8 厚膜ENIG金プローブ検査パッド</text>
          <rect x="36" y="182" width="208" height="78" rx="6" fill="#ffffff" stroke="#7dd3fc"/>
          <text x="140" y="199" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">バウンダリスキャン（JTAG/SWD）</text>
          <text x="48" y="216" font-size="8.8" fill="#334155">・1,400個のBGAハンダ導通を数秒診断</text>
          <text x="48" y="231" font-size="8.8" fill="#334155">・カメラ個体補正データ＆鍵を書き込み</text>
          <text x="48" y="246" font-size="8.8" font-weight="800" fill="#16a34a">→ 全項目 100% 合格を確認!</text>
          ${f(30,72,"1","#0284c7")}

          <line x1="260" y1="158" x2="282" y2="158" stroke="#d97706" stroke-width="2.8" marker-end="url(#${t}_arr_gold)"/>

          <!-- Right: Stage 2 Permanent OTP eFuse Blow-Link Security Lock! -->
          <rect x="286" y="64" width="252" height="206" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <text x="412" y="83" text-anchor="middle" font-size="10.4" font-weight="800" fill="#92400e">② 合格直後：OTP eFuse を永久焼き切り!</text>
          <!-- Exposed Quartz Window Showing 4 Intact + 4 Laser-Blown Fuse Craters -->
          <rect x="302" y="94" width="220" height="86" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="358" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#4ade80">通電中（通常設定）</text>
          <text x="466" y="110" text-anchor="middle" font-size="8.6" font-weight="800" fill="#f87171">永久溶断（デバッグ封鎖!）</text>
          <line x1="412" y1="100" x2="412" y2="174" stroke="#475569" stroke-width="1.2" stroke-dasharray="3 2"/>
          <!-- Left 4 Intact Gold Links -->
          ${[322,344,366,388].map(e=>`<rect x="${e-3}" y="118" width="6" height="48" rx="1" fill="url(#${t}_gold)"/>`).join("")}
          <!-- Right 4 Physically Blown Open Links with Red Crater! -->
          ${[434,456,478,500].map(e=>`
                <rect x="${e-3}" y="118" width="6" height="16" rx="1" fill="url(#${t}_gold)"/>
                <circle cx="${e}" cy="142" r="5" fill="#dc2626" stroke="#fca5a5" stroke-width="1"/>
                <rect x="${e-3}" y="150" width="6" height="16" rx="1" fill="url(#${t}_gold)"/>
              `).join("")}
          <!-- Bottom Security Result -->
          <rect x="302" y="188" width="220" height="72" rx="6" fill="#ffffff" stroke="#f59e0b"/>
          <text x="412" y="206" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">一度焼き切ると物理的に二度と戻せない!</text>
          <text x="412" y="223" text-anchor="middle" font-size="9" fill="#334155">出荷後は外部からデバッグ侵入不能になり、</text>
          <text x="412" y="238" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">C2PA真正性・秘密鍵(XR21)を鉄壁保護!</text>
          <text x="412" y="253" text-anchor="middle" font-size="8.2" fill="#64748b">（パッドに残る小さな丸痕が工場合格の証）</text>
          ${f(294,72,"2","#dc2626")}
        `});default:return null}}function M(r){switch(r){case"xr_die_io_esd_ring":return l({code:"xr47",badge:"XR47",accent:"#d97706",accentSoft:"#fef3c7",accentDark:"#92400e",title:"ダイ外周 ESD静電気クランプ保護リング",metric:"HBM ±2kV / <1ns",analogyLine1:"冬のドアノブ静電気（数千V）がチップ内部へ飛び込む直前に、",analogyLine2:"外周ぐるり一周の「避雷針ダイオード」が10億分の1秒でアースへ逃がす！",chipHow:"二重ダイオード＋Big-FET",chipBenefit:"静電気破壊ゼロで長期信頼",chipSpec:"±2kV / C≤0.15pF",art:t=>`
          <!-- Left: Die perimeter ring schematic -->
          <rect x="34" y="72" width="184" height="184" rx="14" fill="url(#${t}_gold)" stroke="#92400e" stroke-width="2" filter="url(#${t}_shadow)"/>
          <rect x="64" y="102" width="124" height="124" rx="8" fill="url(#${t}_si)" stroke="#38bdf8" stroke-width="2"/>
          <text x="126" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#f8fafc">BIONZ XR</text>
          <text x="126" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7dd3fc">コア論理回路（安全）</text>
          <text x="126" y="92" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f">360° ESD クランプ保護リング</text>
          <text x="126" y="246" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f">四隅 Big-FET レールクランプ</text>
          ${f(46,84,"1","#dc2626")}

          <!-- Right: ESD surge bypass circuit -->
          <rect x="242" y="68" width="286" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="385" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">静電気サージ（±2,000 V）の瞬間バイパス経路</text>
          <rect x="256" y="138" width="66" height="44" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="289" y="157" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">外部I/O</text>
          <text x="289" y="172" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">⚡ +2kV</text>

          <line x1="322" y1="160" x2="368" y2="160" stroke="#dc2626" stroke-width="2.5" marker-end="url(#${t}_arr_red)"/>
          <line x1="368" y1="160" x2="368" y2="112" stroke="#dc2626" stroke-width="2.5" marker-end="url(#${t}_arr_red)"/>
          <line x1="368" y1="112" x2="430" y2="112" stroke="#dc2626" stroke-width="2.5" marker-end="url(#${t}_arr_red)"/>
          <line x1="430" y1="112" x2="430" y2="212" stroke="#dc2626" stroke-width="2.5" marker-end="url(#${t}_arr_red)"/>

          <rect x="348" y="122" width="40" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="368" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">D1</text>
          <rect x="348" y="176" width="40" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
          <text x="368" y="192" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">D2</text>

          <rect x="404" y="144" width="54" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
          <text x="431" y="160" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f">Big-FET</text>
          <text x="431" y="172" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">&lt;1ns ON</text>

          <line x1="388" y1="160" x2="474" y2="160" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
          <rect x="474" y="140" width="46" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="497" y="158" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">コア</text>
          <text x="497" y="171" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">0.75V安全</text>

          <rect x="396" y="216" width="68" height="24" rx="5" fill="#0f172a"/>
          <text x="430" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">GND へ放電</text>
          ${f(430,112,"2","#d97706")}
          ${f(497,134,"3","#16a34a")}
        `});case"xr_mtcmos_power_gate_ring":return l({code:"xr48",badge:"XR48",accent:"#2563eb",accentSoft:"#dbeafe",accentDark:"#1e40af",title:"MTCMOS 多電源パワーゲーティング網",metric:"待機リーク -96%",analogyLine1:"誰もいない部屋のブレーカーを400億分の1秒でパチッと切る節電スイッチ。",analogyLine2:"静止画撮影中は動画コーデックの電気を根元から断ち、電池持ちと発熱を改善！",chipHow:"High-Vt pMOS 遮断スイッチ",chipBenefit:"待機発熱・電池消費を激減",chipSpec:"12+ドメイン / <40ns",art:t=>`
          <!-- Top Power Rail -->
          <rect x="36" y="68" width="488" height="22" rx="6" fill="url(#${t}_cu)"/>
          <text x="280" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">常時メイン電源レール VDD_CORE（0.75 V）</text>

          <!-- 3 Power Islands -->
          ${[{x:46,name:"RAW ISP",on:!0,status:"ON（稼働中）",col:"#16a34a",bg:"#dcfce7"},{x:204,name:"AI NPU",on:!0,status:"ON（瞳認識）",col:"#7c3aed",bg:"#ede9fe"},{x:362,name:"HEVC動画",on:!1,status:"OFF（完全遮断！）",col:"#64748b",bg:"#f1f5f9"}].map((e,i)=>`
            <line x1="${e.x+76}" y1="90" x2="${e.x+76}" y2="112" stroke="${e.on?"#d97706":"#94a3b8"}" stroke-width="3"/>
            <rect x="${e.x+28}" y="112" width="96" height="30" rx="6" fill="${e.on?"#fef3c7":"#fee2e2"}" stroke="${e.on?"#d97706":"#dc2626"}" stroke-width="1.5"/>
            <text x="${e.x+76}" y="126" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">High-Vt スイッチ</text>
            <text x="${e.x+76}" y="137" text-anchor="middle" font-size="8.5" font-weight="800" fill="${e.on?"#15803d":"#dc2626"}">${e.on?"● 閉（通電）":"✕ 開（遮断）"}</text>
            <line x1="${e.x+76}" y1="142" x2="${e.x+76}" y2="164" stroke="${e.on?e.col:"#cbd5e1"}" stroke-width="2.6" ${e.on?"":'stroke-dasharray="4 3"'}/>
            <rect x="${e.x}" y="164" width="152" height="74" rx="9" fill="${e.bg}" stroke="${e.col}" stroke-width="1.8"/>
            <text x="${e.x+76}" y="190" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${e.name}</text>
            <text x="${e.x+76}" y="209" text-anchor="middle" font-size="10" font-weight="800" fill="${e.col}">${e.status}</text>
            <text x="${e.x+76}" y="226" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">${e.on?"高速 Low-Vt 動作":"リーク電流 -96%！"}</text>
            ${f(e.x+16,174,String(i+1),e.col)}
          `).join("")}

          ${n(36,248,236,!1,"常時通電：使わぬ回路も発熱＆電池消費")}
          ${n(288,248,236,!0,"MTCMOS遮断：40ns復帰で極限省電力")}
        `});case"xr_mbist_dummy_si_spacer":return l({code:"xr49",badge:"XR49",accent:"#475569",accentSoft:"#e2e8f0",accentDark:"#1e293b",title:"左翼シリコンダミー放熱 ＆ MBIST検査",metric:"反り応力 -45%",analogyLine1:"右側のサブチップ（Cetus）と左右対称にシリコンの重りを置く「やじろべえ均衡」構造。",analogyLine2:"高温時のパッケージ反りを防ぎ、さらに工場出荷前にSRAM欠陥を全数自動検査！",chipHow:"左右対称Si充填＋IJTAG",chipBenefit:"ハンダ割れ防止・長期耐久",chipSpec:"CTE 2.6ppm / March-C+",art:t=>`
          <!-- Symmetric Package Cross-Section -->
          <rect x="44" y="76" width="472" height="24" rx="5" fill="url(#${t}_cu)"/>
          <text x="280" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">銅ヒートスプレッダ IHS（XR02）— 水平フラットを維持！</text>

          <!-- Left: XR49 Dummy Silicon + MBIST -->
          <rect x="56" y="108" width="96" height="74" rx="6" fill="url(#${t}_si)" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="104" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#7dd3fc">XR49 左翼</text>
          <text x="104" y="152" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">ダミーSi + MBIST</text>
          <text x="104" y="168" text-anchor="middle" font-size="8.4" fill="#cbd5e1">CTE 2.6 ppm/K</text>
          ${f(64,118,"1","#0284c7")}

          <!-- Center: Main BIONZ XR Die -->
          <rect x="172" y="108" width="216" height="74" rx="6" fill="url(#${t}_si_blue)" stroke="#0369a1" stroke-width="1.8"/>
          <text x="280" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">BIONZ XR メインダイ（XR09）</text>
          <text x="280" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e0f2fe">March-C+ で全SRAM自動診断＆冗長救済</text>

          <!-- Right: XR28 Cetus Chiplet -->
          <rect x="408" y="108" width="96" height="74" rx="6" fill="url(#${t}_violet)" stroke="#6d28d9" stroke-width="1.8"/>
          <text x="456" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#ede9fe">XR28 右翼</text>
          <text x="456" y="152" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">Cetus チップレット</text>
          <text x="456" y="168" text-anchor="middle" font-size="8.4" fill="#ddd6fe">CTE 2.6 ppm/K</text>
          ${f(496,118,"2","#7c3aed")}

          <!-- Thermal TSV pillars under XR49 -->
          ${[68,86,104,122,140].map(e=>`<rect x="${e-3}" y="182" width="6" height="16" fill="url(#${t}_cu)"/>`).join("")}

          <!-- ABF Substrate -->
          <rect x="44" y="198" width="472" height="24" rx="5" fill="url(#${t}_pcb)"/>
          <text x="280" y="214" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">ABF ビルドアップ基板（左右の熱膨張バランスが完全対称 → 反りゼロ！）</text>

          ${n(44,240,228,!1,"片側配置：高温で「への字」反り発生")}
          ${n(288,240,228,!0,"左右対称ダミーSi：反り45%低減＋放熱")}
        `});case"xr_mg_chassis_tim3_sink":return l({code:"xr50",badge:"XR50",accent:"#64748b",accentSoft:"#f1f5f9",accentDark:"#334155",title:"マグネシウム骨格 放熱ペデスタル＆TIM3",metric:"AZ91D 72W/m·K",analogyLine1:"チップから逃がした熱を最終的にカメラの「頑丈な金属骨格」全体へ流し込む放熱ダム。",analogyLine2:"柔らかい放熱パテ（TIM3）で隙間を埋め、ファン無しボディで長回し4K録画を支える！",chipHow:"AZ91D骨格＋圧縮TIM3パテ",chipBenefit:"ファンレス防塵防滴で長回し",chipSpec:"72W/mK + 4.5W/mK",art:t=>`
          <!-- Thermal Stack Bottom to Top -->
          <rect x="74" y="68" width="412" height="44" rx="9" fill="url(#${t}_sus)" stroke="#334155" stroke-width="2" filter="url(#${t}_shadow)"/>
          <text x="280" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">XR50: AZ91D マグネシウム合金ダイカスト骨格（熱容量 147 J/K）</text>
          <text x="280" y="103" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e293b">M1.7真鍮ボス ×4（トルク 0.14 N·m）で均等圧着 → ボディ全体へ自然放熱</text>
          ${f(92,84,"4","#334155")}

          <rect x="132" y="116" width="296" height="24" rx="5" fill="#fbcfe8" stroke="#db2777" stroke-width="1.5"/>
          <text x="280" y="132" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9d174d">圧縮性 TIM3 シリコーン放熱パテ（4.5 W/m·K・±0.25mm公差吸収）</text>
          ${f(148,128,"3","#db2777")}

          <rect x="116" y="144" width="328" height="24" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.4"/>
          <text x="280" y="160" text-anchor="middle" font-size="9.8" font-weight="800" fill="#f8fafc">XR40: Sony Σ字熱分解グラファイトシート（面内 1,500 W/m·K）</text>
          ${f(132,156,"2","#0f172a")}

          <rect x="150" y="172" width="260" height="28" rx="5" fill="url(#${t}_cu)"/>
          <text x="280" y="190" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">XR02: 無酸素銅 IHS（398 W/m·K）</text>

          <rect x="184" y="206" width="192" height="32" rx="6" fill="url(#${t}_heat)"/>
          <text x="280" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">BIONZ XR 発熱源（4〜8 W）</text>
          ${f(200,222,"1","#dc2626")}

          <!-- Upward thermal flux arrows -->
          <line x1="56" y1="232" x2="56" y2="78" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="5 3" marker-end="url(#${t}_arr_red)"/>
          <text x="38" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626" transform="rotate(-90 38 162)">垂直放熱パス</text>
          <line x1="504" y1="232" x2="504" y2="78" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="5 3" marker-end="url(#${t}_arr_red)"/>

          <text x="280" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">4段の熱リレーでホットスポットをボディ全体へ拡散 → 4K60p連続撮影を安定継続！</text>
        `});case"xr_sy1122_hdi_mainboard":return l({code:"xr51",badge:"XR51",accent:"#15803d",accentSoft:"#dcfce7",accentDark:"#166534",title:"Sony α7 IV 純正 SY-1122 12層HDI母艦基板",metric:"12層 Any-Layer",analogyLine1:"厚さわずか1.3mmの緑の板の中に、レーザーで縦穴を掘った「12階建て高速道路網」。",analogyLine2:"中央のBIONZ XRからカメラ中の全ICへ、超高速データ信号がぶつからず届く母艦！",chipHow:"全層レーザーμビア12層HDI",chipBenefit:"小型ボディに超高速バス集約",chipSpec:"SY-1122 / 85-100Ω",art:t=>`
          <!-- Left: 12-Layer Any-Layer HDI Stackup Cross-Section -->
          <rect x="28" y="68" width="234" height="196" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
          <text x="145" y="88" text-anchor="middle" font-size="10.8" font-weight="800" fill="#14532d">12層 Any-Layer HDI 断面構造</text>
          ${Array.from({length:12},(e,i)=>{const o=98+i*12.2,x=i===1||i===4||i===7||i===10;return`<rect x="44" y="${o}" width="202" height="7.2" rx="2" fill="${x?"#d97706":"#16a34a"}" opacity="${x?"0.9":"0.78"}"/>
              <text x="36" y="${o+6.5}" text-anchor="end" font-size="7.2" font-weight="700" fill="#475569">L${i+1}</text>`}).join("")}
          <!-- Stacked laser microvias -->
          <rect x="92" y="98" width="6" height="68" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
          <rect x="148" y="98" width="6" height="142" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
          <rect x="202" y="158" width="6" height="82" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
          <text x="145" y="256" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">φ50μm レーザー充填μビア（任意層直結）</text>

          <!-- Right: SY-1122 Star Topology Hub -->
          <rect x="280" y="68" width="252" height="196" rx="10" fill="url(#${t}_pcb)" stroke="#14532d" stroke-width="1.6"/>
          <text x="406" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dcfce7">SONY SY-1122（1-009-592-41）</text>
          <rect x="360" y="132" width="92" height="64" rx="8" fill="#0f172a" stroke="#fde047" stroke-width="2"/>
          <text x="406" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="406" y="176" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde047">ENIG BGAランド</text>

          <!-- Peripheral Zone Callouts -->
          <rect x="292" y="102" width="64" height="24" rx="5" fill="#ede9fe"/><text x="324" y="118" text-anchor="middle" font-size="8.5" font-weight="800" fill="#5b21b6">AI / 電源</text>
          <rect x="456" y="102" width="64" height="24" rx="5" fill="#dcfce7"/><text x="488" y="118" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">Wi-Fi 6E</text>
          <rect x="292" y="206" width="64" height="24" rx="5" fill="#fef3c7"/><text x="324" y="222" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">IBIS/音声</text>
          <rect x="456" y="206" width="64" height="24" rx="5" fill="#e0f2fe"/><text x="488" y="222" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">USB/CFx</text>
          <text x="406" y="252" text-anchor="middle" font-size="9" font-weight="700" fill="#bbf7d0">85Ω/90Ω/100Ω 差動インピーダンス厳密整合</text>
        `});case"xr_backside_mlcc_emi_cage":return l({code:"xr52",badge:"XR52",accent:"#475569",accentSoft:"#f1f5f9",accentDark:"#1e293b",title:"裏面BGA直下01005 MLCC ＆ EMIシールド缶",metric:"80個 / -58 dB",analogyLine1:"チップの真裏に極小コンデンサを80個敷き詰めて瞬間的に電気を補給し、",analogyLine2:"さらにステンレスの金属フタで裏側からの電波ノイズ漏れを鉄壁封印！",chipHow:"BGA直下ビア＋SUS304蓋",chipBenefit:"超高ISOでも基板ノイズゼロ",chipSpec:"01005×80 / L≤0.15nH",art:t=>`
          <!-- Cross Section: BIONZ -> SY-1122 -> Backside 01005 MLCC -> SUS304 Shield Can -->
          <rect x="112" y="66" width="336" height="30" rx="6" fill="url(#${t}_si)"/>
          <text x="280" y="85" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">BIONZ XR パッケージ（表側）</text>

          <!-- BGA Balls -->
          ${Array.from({length:11},(e,i)=>`<circle cx="${136+i*28.8}" cy="103" r="5" fill="url(#${t}_solder)"/>`).join("")}

          <!-- SY-1122 Board -->
          <rect x="64" y="110" width="432" height="24" rx="5" fill="url(#${t}_pcb)"/>
          <text x="280" y="126" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">SY-1122 12層HDI基板（垂直μビア直結で最短 1.3 mm！）</text>

          <!-- 01005 MLCC array directly underneath -->
          ${Array.from({length:8},(e,i)=>{const o=136+i*38;return`<line x1="${o+12}" y1="134" x2="${o+12}" y2="146" stroke="#eab308" stroke-width="2.2"/>
              <rect x="${o}" y="146" width="24" height="16" rx="3" fill="#b45309" stroke="#cbd5e1" stroke-width="2"/>`}).join("")}
          <text x="280" y="180" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">01005 超小型MLCC ×80個（ループL ≤ 0.15 nH で電源リップル即吸収）</text>
          ${f(120,154,"1","#d97706")}

          <!-- SUS304 Stamped EMI Shield Can enclosing bottom -->
          <path d="M 96 134 L 96 226 L 464 226 L 464 134" fill="none" stroke="#475569" stroke-width="8" stroke-linejoin="round"/>
          <path d="M 96 134 L 96 226 L 464 226 L 464 134" fill="none" stroke="#cbd5e1" stroke-width="3.2" stroke-linejoin="round"/>
          ${[160,208,256,304,352,400].map(e=>`<circle cx="${e}" cy="226" r="3.4" fill="#0f172a"/>`).join("")}
          <text x="280" y="212" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">SUS304 背面ファラデーシールド缶（遮蔽 -58 dB・カットオフ換気孔）</text>
          ${f(478,218,"2","#475569")}

          <text x="280" y="258" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">表（XR01コンフォーマル膜）＋裏（XR52金属缶）の両面サンドイッチ完全遮蔽！</text>
        `});case"xr_dedicated_ai_coproc":return l({code:"xr53",badge:"XR53",accent:"#7c3aed",accentSoft:"#ede9fe",accentDark:"#5b21b6",title:"専用AIユニット外付けBGA vs XR2統合比較",metric:"骨格AF 7種認識",analogyLine1:"α7R Vやα9 IIIではBIONZ XRの横に「AI専門の相棒チップ＋2GBメモリ」を並べていた！",analogyLine2:"次世代BIONZ XR2ではこの丸ごと1セットがメインチップ内へ合体し超高速・省電力化！",chipHow:"外付けAI＋2GB LPDDR4対比",chipBenefit:"後ろ姿でも骨格で瞳を追尾",chipSpec:"α7R V → XR2ワンチップ",art:t=>`
          <!-- Left Box: α7R V / α9 III Discrete AI Coprocessor -->
          <rect x="26" y="68" width="244" height="196" rx="10" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="148" y="88" text-anchor="middle" font-size="10.8" font-weight="800" fill="#5b21b6">α7R V / α9 III（外付けAI構成）</text>
          <rect x="42" y="106" width="96" height="58" rx="7" fill="url(#${t}_si)"/>
          <text x="90" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="90" y="148" text-anchor="middle" font-size="8.2" fill="#94a3b8">画像処理本体</text>

          <line x1="138" y1="135" x2="164" y2="135" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#${t}_arr_purple)"/>
          <rect x="166" y="106" width="90" height="58" rx="7" fill="url(#${t}_violet)"/>
          <text x="211" y="131" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">XR53 AI-PU</text>
          <text x="211" y="147" text-anchor="middle" font-size="8.2" fill="#ede9fe">専用推論BGA</text>

          <rect x="166" y="176" width="90" height="32" rx="6" fill="url(#${t}_dram)"/>
          <text x="211" y="196" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">専用 2GB LPDDR4</text>
          <text x="148" y="232" text-anchor="middle" font-size="9" font-weight="700" fill="#6b21a8">人物骨格・動物・鳥・昆虫・車・飛行機</text>
          <text x="148" y="250" text-anchor="middle" font-size="8.6" font-weight="600" fill="#64748b">基板外バス通信あり（2チップ構成）</text>

          <!-- Arrow Evolution -->
          <line x1="274" y1="162" x2="296" y2="162" stroke="#16a34a" stroke-width="3.2" marker-end="url(#${t}_arr_green)"/>

          <!-- Right Box: BIONZ XR2 Monolithic Integration -->
          <rect x="302" y="68" width="232" height="196" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
          <text x="418" y="88" text-anchor="middle" font-size="10.8" font-weight="800" fill="#166534">α7 V BIONZ XR2（完全統合！）</text>
          <rect x="328" y="106" width="180" height="102" rx="10" fill="url(#${t}_si)" stroke="#22c55e" stroke-width="2"/>
          <text x="418" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">BIONZ XR2 単一パッケージ</text>
          <rect x="342" y="140" width="72" height="52" rx="6" fill="url(#${t}_si_blue)"/>
          <text x="378" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">RAW ISP</text>
          <text x="378" y="179" text-anchor="middle" font-size="8" fill="#e0f2fe">直結NoC</text>
          <rect x="424" y="140" width="72" height="52" rx="6" fill="url(#${t}_violet)"/>
          <text x="460" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">XR14 AI</text>
          <text x="460" y="179" text-anchor="middle" font-size="8" fill="#ede9fe">内蔵NPU</text>
          <text x="418" y="232" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">遅延 1/4以下・8GB LPDDR5X共有</text>
          <text x="418" y="250" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">60回/秒 AF/AE ＆ 省電力化を実現！</text>
        `});case"xr_wifi6e_bt_sip_module":return l({code:"xr54",badge:"XR54",accent:"#059669",accentSoft:"#d1fae5",accentDark:"#065f46",title:"村田 Wi-Fi 6E 2×2 MIMO ＆ BT 5.3 SiP",metric:"1.2 Gbps / 2×2",analogyLine1:"カメラの撮れたてRAW/動画をスマホやFTPへ飛ばす「銀色シールド入りの超小型無線基地」。",analogyLine2:"2本の金メッキ同軸（MHF4）から同時送受信し、さらにBTで位置情報も常時リンク！",chipHow:"シールドLGA＋2×2 MIMO",chipBenefit:"スマホ転送・FTPが最大2倍速",chipSpec:"Wi-Fi 6E + BT 5.3",art:t=>`
          <!-- Shielded Murata SiP Block -->
          <rect x="34" y="84" width="218" height="156" rx="10" fill="url(#${t}_sus)" stroke="#334155" stroke-width="2" filter="url(#${t}_shadow)"/>
          <text x="143" y="112" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">muRata Type 2BC SiP</text>
          <rect x="52" y="124" width="182" height="44" rx="6" fill="#0f172a"/>
          <text x="143" y="144" text-anchor="middle" font-size="10" font-weight="800" fill="#34d399">Wi-Fi 6E (2.4/5/6 GHz)</text>
          <text x="143" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#93c5fd">＋ Bluetooth 5.3 BLE コンボ</text>
          <text x="143" y="196" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e293b">ニッケル銀コンフォーマル遮蔽</text>
          <text x="143" y="216" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">送信ノイズのセンサー混入を遮断</text>
          ${f(50,98,"1","#059669")}

          <!-- Dual MHF4 Coax Links -->
          ${[122,198].map((e,i)=>`
            <circle cx="294" cy="${e}" r="16" fill="url(#${t}_gold)" stroke="#92400e" stroke-width="1.6"/>
            <circle cx="294" cy="${e}" r="6" fill="#0f172a"/>
            <line x1="252" y1="${e}" x2="276" y2="${e}" stroke="#059669" stroke-width="2.6"/>
            <line x1="312" y1="${e}" x2="386" y2="${e}" stroke="#059669" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>
            <text x="294" y="${e+30}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">MHF4 ANT${i}</text>
          `).join("")}

          <!-- AN-1043 Dual Antenna Board -->
          <rect x="392" y="84" width="136" height="156" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
          <text x="460" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">AN-1043 アンテナ</text>
          <path d="M 424 144 Q 460 120 496 144" fill="none" stroke="#059669" stroke-width="2.4"/>
          <path d="M 434 156 Q 460 138 486 156" fill="none" stroke="#10b981" stroke-width="2"/>
          <text x="460" y="178" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">2×2 空間多重</text>
          <text x="460" y="198" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Creators’ App</text>
          <text x="460" y="216" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">報道FTP / BLE GPS</text>
          ${f(408,98,"2","#0284c7")}
        `});case"xr_usbc_pd_10g_redriver":return l({code:"xr55",badge:"XR55",accent:"#0891b2",accentSoft:"#cffafe",accentDark:"#155e75",title:"USB-C PD 3.1 ＆ 10Gbps リドライバ",metric:"10 Gbps / +14dB",analogyLine1:"ケーブルの表裏と充電パワーを自動交渉（TPS65987D）しつつ、",analogyLine2:"弱った10Gbps超高速信号に元気を注入（TUSB1044）して4K配信を安定化！",chipHow:"PD交渉IC＋CTLE線形増幅",chipBenefit:"表裏フリー10G転送＆4K配信",chipSpec:"TPS65987D+TUSB1044",art:t=>`
          <!-- Flow: BIONZ -> TUSB1044 + TPS65987D -> USB-C -->
          <rect x="28" y="96" width="96" height="96" rx="8" fill="url(#${t}_si)"/>
          <text x="76" y="140" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="76" y="158" text-anchor="middle" font-size="8.6" fill="#67e8f9">USB 3.2 Gen2</text>

          <line x1="124" y1="124" x2="178" y2="124" stroke="#0891b2" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>
          <rect x="182" y="84" width="154" height="72" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.8"/>
          <text x="259" y="106" text-anchor="middle" font-size="10.2" font-weight="800" fill="#155e75">TI TUSB1044 リドライバ</text>
          <text x="259" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#0e7490">10Gbps CTLE イコライザ (+14dB)</text>
          <text x="259" y="142" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">表裏反転クロスポイント切替内蔵</text>
          ${f(194,96,"1","#0891b2")}

          <rect x="182" y="170" width="154" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="259" y="192" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">TI TPS65987D PD制御</text>
          <text x="259" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">CC1/CC2 向き検出＆PD 3.1交渉</text>
          <text x="259" y="224" text-anchor="middle" font-size="8.5" font-weight="600" fill="#78350f">5V / 9V / 15V 急速給電切替</text>
          ${f(194,182,"2","#d97706")}

          <line x1="336" y1="124" x2="394" y2="124" stroke="#0891b2" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>
          <line x1="336" y1="198" x2="394" y2="174" stroke="#d97706" stroke-width="2.4" marker-end="url(#${t}_arr_gold)"/>

          <!-- USB Type-C 24-pin Receptacle -->
          <rect x="398" y="96" width="132" height="114" rx="18" fill="url(#${t}_sus)" stroke="#334155" stroke-width="2"/>
          <rect x="416" y="124" width="96" height="34" rx="14" fill="#0f172a"/>
          <rect x="426" y="138" width="76" height="6" rx="2" fill="url(#${t}_gold)"/>
          <text x="464" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">USB Type-C</text>
          <text x="464" y="180" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">24ピン リバーシブル</text>
          <text x="464" y="196" text-anchor="middle" font-size="8.4" font-weight="700" fill="#155e75">UVC 4K配信 / テザー</text>

          <text x="280" y="262" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">ナイキスト周波数 5 GHz の減衰を高域補償 → 長尺ケーブルでもアイ開口くっきり！</text>
        `});case"xr_usbc_charger_efuse":return l({code:"xr56",badge:"XR56",accent:"#ea580c",accentSoft:"#ffedd5",accentDark:"#9a3412",title:"USB-PD 昇降圧充電 ＆ 15A電子ヒューズ",metric:"2.7mΩ / 15A",analogyLine1:"5Vでも15Vでも7.2V電池に自動で電圧変換して充電する賢い変圧器（BQ25713）。",analogyLine2:"異常サージが来た瞬間にマイクロ秒で電気を止める「何度でも使える電子ヒューズ」付き！",chipHow:"NVDC昇降圧＋スマートeFuse",chipBenefit:"電池空でもUSB給電で即撮影",chipSpec:"BQ25713 + TPS25982",art:t=>`
          <rect x="26" y="96" width="94" height="90" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
          <text x="73" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">USB-PD入力</text>
          <text x="73" y="148" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">5V / 9V / 15V</text>
          <text x="73" y="168" text-anchor="middle" font-size="8.4" fill="#7c2d12">どんな充電器もOK</text>

          <line x1="120" y1="141" x2="152" y2="141" stroke="#ea580c" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <rect x="156" y="88" width="124" height="106" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="218" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">TI TPS25982</text>
          <text x="218" y="130" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">15A スマートeFuse</text>
          <text x="218" y="150" text-anchor="middle" font-size="8.8" font-weight="700" fill="#7f1d1d">超低抵抗 2.7 mΩ</text>
          <text x="218" y="168" text-anchor="middle" font-size="8.4" font-weight="600" fill="#991b1b">短絡・30Vサージ即遮断</text>
          ${f(168,100,"1","#dc2626")}

          <line x1="280" y1="141" x2="312" y2="141" stroke="#ea580c" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <rect x="316" y="84" width="124" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="378" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">TI BQ25713</text>
          <text x="378" y="124" text-anchor="middle" font-size="9.2" font-weight="800" fill="#b45309">Hブリッジ昇降圧</text>
          <text x="378" y="144" text-anchor="middle" font-size="8.6" font-weight="700" fill="#78350f">5V → 昇圧 8.4V</text>
          <text x="378" y="162" text-anchor="middle" font-size="8.6" font-weight="700" fill="#78350f">15V → 降圧 8.4V</text>
          <text x="378" y="182" text-anchor="middle" font-size="8.4" font-weight="700" fill="#15803d">NVDC 同時給電</text>
          ${f(328,96,"2","#d97706")}

          <line x1="440" y1="116" x2="466" y2="116" stroke="#16a34a" stroke-width="2.4" marker-end="url(#${t}_arr_green)"/>
          <line x1="440" y1="168" x2="466" y2="168" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>

          <rect x="468" y="88" width="66" height="50" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="501" y="110" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">NP-FZ100</text>
          <text x="501" y="126" text-anchor="middle" font-size="8.4" font-weight="700" fill="#15803d">7.2V充電</text>

          <rect x="468" y="148" width="66" height="50" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="501" y="170" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">BIONZ XR</text>
          <text x="501" y="186" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0284c7">撮影給電</text>

          ${n(36,232,488,!0,"eFuse損失わずか 0.068 W（5A時）＋ 昇降圧効率 >95% で長回しUSB給電を完全守護")}
        `});case"xr_pcie_cfx_clock_mux":return l({code:"xr57",badge:"XR57",accent:"#db2777",accentSoft:"#fce7f3",accentDark:"#9d174d",title:"PCIe Gen4 100MHzクロック ＆ コンボMUX",metric:"Jitter <0.5ps",analogyLine1:"1つのスロットに「CFexpress Type A」と「SDカード」両方挿せる秘密の高速切替器！",analogyLine2:"Renesas製100MHz超高精度クロックが、800MB/s超の連写書込リズムを正確に刻む。",chipHow:"100MHz HCSL＋2:1高速MUX",chipBenefit:"CFx/SD共用＆無限連写書込",chipSpec:"9FGV0241 + PI3PCIE3412",art:t=>`
          <!-- Top Clock Gen -->
          <rect x="34" y="72" width="166" height="68" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.8"/>
          <text x="117" y="96" text-anchor="middle" font-size="10.2" font-weight="800" fill="#9d174d">Renesas 9FGV0241</text>
          <text x="117" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#be185d">100.000 MHz HCSL (Zo=100Ω)</text>
          <text x="117" y="130" text-anchor="middle" font-size="8.4" fill="#64748b">ジッタ &lt; 0.5 ps（PCIe Gen4）</text>
          ${f(46,84,"1","#db2777")}

          <!-- Bottom BIONZ PCIe/SDIO Host -->
          <rect x="34" y="162" width="166" height="72" rx="8" fill="url(#${t}_si)"/>
          <text x="117" y="194" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">BIONZ XR ストレージDMA</text>
          <text x="117" y="214" text-anchor="middle" font-size="8.8" fill="#f9a8d4">PCIe Gen3/4 ＋ SD UHS-II</text>

          <line x1="200" y1="106" x2="246" y2="138" stroke="#db2777" stroke-width="2.2" marker-end="url(#${t}_arr_red)"/>
          <line x1="200" y1="198" x2="246" y2="174" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>

          <!-- Center Diodes PI3PCIE3412 2:1 High-Speed MUX -->
          <rect x="250" y="96" width="132" height="122" rx="9" fill="url(#${t}_violet)" stroke="#5b21b6" stroke-width="1.8"/>
          <text x="316" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">PI3PCIE3412</text>
          <text x="316" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ede9fe">42ピン TQFN</text>
          <text x="316" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">2 : 1 超広帯域 MUX</text>
          <text x="316" y="186" text-anchor="middle" font-size="8.5" fill="#e0e7ff">挿入カード自動判別</text>
          <text x="316" y="204" text-anchor="middle" font-size="8.4" fill="#c4b5fd">挿入損失 &lt; 1.0 dB</text>
          ${f(264,110,"2","#7c3aed")}

          <!-- Dual Output Cards -->
          <line x1="382" y1="126" x2="418" y2="112" stroke="#db2777" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>
          <line x1="382" y1="186" x2="418" y2="200" stroke="#0284c7" stroke-width="2.6" marker-end="url(#${t}_arr_blue)"/>

          <rect x="422" y="78" width="108" height="62" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
          <text x="476" y="103" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9d174d">CFexpress Type A</text>
          <text x="476" y="122" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be185d">PCIe 800〜1800MB/s</text>

          <rect x="422" y="172" width="108" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="476" y="197" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0369a1">SDXC UHS-II</text>
          <text x="476" y="216" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0284c7">LVDS 300 MB/s</text>

          <text x="280" y="260" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">85 Ω 蛇行等長配線（スキュー ±0.1 mm 以内）でカードスロット1の共用を完全成立！</text>
        `});case"xr_mipi_evf_lcd_bridge":return l({code:"xr58",badge:"XR58",accent:"#0284c7",accentSoft:"#e0f2fe",accentDark:"#075985",title:"MIPI-DSI EVF/液晶ブリッジ ＆ CMチョーク",metric:"90Ω CM遮断",analogyLine1:"ファインダーと液晶へ超滑らかな映像を送りつつ、ケーブルからの電波漏れを止める関所。",analogyLine2:"5個の村田コイルが「正しい映像信号だけ素通し・邪魔なノイズ電波だけ遮断」する！",chipHow:"村田 DLM0NSN ×5 コイル",chipBenefit:"240Hz表示とWi-Fi感度を両立",chipSpec:"MIPI 4L / 90Ω@100MHz",art:t=>`
          <rect x="28" y="84" width="118" height="140" rx="9" fill="url(#${t}_si)"/>
          <text x="87" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">MIPI-DSI</text>
          <text x="87" y="156" text-anchor="middle" font-size="9.2" font-weight="700" fill="#7dd3fc">ブリッジ BGA</text>
          <text x="87" y="176" text-anchor="middle" font-size="8.4" fill="#cbd5e1">4 Data + 1 Clk</text>

          <!-- Common Mode Choke Bank -->
          <rect x="176" y="72" width="186" height="164" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>
          <text x="269" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#075985">村田 DLM0NSN900HY2 ×5</text>
          ${[112,134,156,178,200].map((e,i)=>`
            <line x1="146" y1="${e}" x2="210" y2="${e}" stroke="#0284c7" stroke-width="2"/>
            <rect x="210" y="${e-7}" width="118" height="14" rx="4" fill="#0369a1"/>
            <text x="269" y="${e+3.5}" text-anchor="middle" font-size="8" font-weight="700" fill="#e0f2fe">${i<4?`Data Lane ${i} (D+/D−)`:"Clock Lane (CLK±)"}</text>
            <line x1="328" y1="${e}" x2="394" y2="${e}" stroke="#0284c7" stroke-width="2"/>
          `).join("")}
          <text x="269" y="226" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">同相ノイズ 90Ω 遮断 ／ 逆相映像 無減衰！</text>
          ${f(190,84,"1","#0284c7")}

          <!-- Right: EVF + LCD 40-pin FPC Connectors -->
          <rect x="396" y="78" width="134" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <text x="463" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">OLED EVF (40pin)</text>
          <text x="463" y="126" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">120 / 240 Hz 滑らか表示</text>

          <rect x="396" y="162" width="134" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
          <text x="463" y="190" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">バリアングルLCD</text>
          <text x="463" y="210" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">同軸ヒンジ経由出力</text>

          ${n(34,246,492,!0,"液晶ヒンジ配線からのGHz帯輻射ノイズを食い止め、Wi-Fi感度低下をゼロ化")}
        `});case"xr_akm_audio_codec_afe":return l({code:"xr59",badge:"XR59",accent:"#9333ea",accentSoft:"#f3e8ff",accentDark:"#6b21a8",title:"AKM AK4619VN 4ch オーディオCODEC",metric:"SNR 106 dB",analogyLine1:"基板に金色の「お堀（AGND/DGND分離スリット）」を掘ってデジタル雑音を完全遮断。",analogyLine2:"旭化成AKM製の32-QFNチップが、ささやき声まで「サーッ」というノイズ無しで録音！",chipHow:"AGND/DGNDお堀＋AKM 4ch",chipBenefit:"極低ノイズなプロ級動画音声",chipSpec:"AK4619VN / 24-32b",art:t=>`
          <!-- Split Ground Island Diagram -->
          <rect x="30" y="72" width="218" height="162" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
          <text x="139" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">静寂アナログ島（AGND）</text>
          <rect x="46" y="108" width="100" height="44" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="96" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#78350f">内蔵/3.5mmマイク</text>
          <text x="96" y="143" text-anchor="middle" font-size="8.2" fill="#92400e">数mV 微弱信号</text>
          <rect x="46" y="164" width="100" height="48" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>
          <text x="96" y="185" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">差動プリアンプ</text>
          <text x="96" y="201" text-anchor="middle" font-size="8.2" fill="#92400e">C0G 音響コンデンサ</text>

          <!-- Gold Isolation Moat -->
          <rect x="256" y="72" width="28" height="162" rx="5" fill="#0f172a"/>
          <text x="270" y="156" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fde047" transform="rotate(-90 270 156)">GND 分離お堀（雑音遮断）</text>

          <!-- Digital Island -->
          <rect x="292" y="72" width="238" height="162" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="411" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">高速デジタル島（DGND）</text>

          <!-- AKM AK4619VN Straddling the moat! -->
          <rect x="200" y="114" width="144" height="82" rx="9" fill="url(#${t}_violet)" stroke="#fde047" stroke-width="2.2" filter="url(#${t}_shadow)"/>
          <text x="272" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">AKM AK4619VN</text>
          <text x="272" y="156" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fef08a">32-QFN (5×5 mm)</text>
          <text x="272" y="174" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ede9fe">4ch 24b ADC / 32b DAC</text>
          <text x="272" y="188" text-anchor="middle" font-size="8.2" fill="#ddd6fe">192 kHz / SNR 106 dB</text>
          ${f(214,126,"1","#eab308")}

          <line x1="344" y1="155" x2="394" y2="155" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#${t}_arr_purple)"/>
          <rect x="398" y="122" width="118" height="66" rx="8" fill="url(#${t}_si)"/>
          <text x="457" y="150" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">XR18 音声DSP</text>
          <text x="457" y="168" text-anchor="middle" font-size="8.5" fill="#c4b5fd">I²S / TDM 直結</text>

          <text x="280" y="258" text-anchor="middle" font-size="9.6" font-weight="700" fill="#6b21a8">アナログ接地とデジタル接地を1点分離 → 20万対1のクリアなダイナミックレンジ！</text>
        `});case"xr_mishoe_digital_if":return l({code:"xr60",badge:"XR60",accent:"#ca8a04",accentSoft:"#fef9c3",accentDark:"#854d0e",title:"MIシュー(MIS-2006) デジタル音声＆250V保護",metric:"21ピン / 250V耐圧",analogyLine1:"ホットシュー奥の21ピンからケーブル無しで純デジタル音声を取り込みつつ、",analogyLine2:"古いストロボの高電圧逆流や雨滴ショートを250V耐圧スイッチで完全ガード！",chipHow:"I²Sアイソレータ＋250V IGBT",chipBenefit:"配線ゼロ4ch高音質＋安全保護",chipSpec:"MIS-2006 / 21-Pin",art:t=>`
          <rect x="28" y="80" width="142" height="150" rx="9" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="99" y="102" text-anchor="middle" font-size="10.2" font-weight="800" fill="#854d0e">MIS-2006 (21ピン)</text>
          ${Array.from({length:9},(e,i)=>`<rect x="${42+i*13}" y="114" width="8" height="18" rx="2" fill="url(#${t}_gold)"/>`).join("")}
          <text x="99" y="154" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">ECM-B1M / XLR-K3M</text>
          <text x="99" y="172" text-anchor="middle" font-size="8.5" fill="#475569">4ch 24-bit デジタル音声</text>
          <text x="99" y="200" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">⚡ ストロボ X接点</text>
          <text x="99" y="216" text-anchor="middle" font-size="8.4" fill="#991b1b">最大 250V 高圧サージ</text>

          <!-- Upper Path: Digital Audio Isolator -->
          <line x1="170" y1="138" x2="216" y2="122" stroke="#0284c7" stroke-width="2.5" marker-end="url(#${t}_arr_blue)"/>
          <rect x="220" y="84" width="160" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="300" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="#075985">I²S デジタル音声アイソレータ</text>
          <text x="300" y="126" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">アナログ変換ゼロでノイズ根絶</text>
          <text x="300" y="142" text-anchor="middle" font-size="8.2" fill="#475569">雨滴ショート時・自動電流制限</text>
          ${f(232,96,"1","#0284c7")}

          <!-- Lower Path: 250V IGBT Sync Guard -->
          <line x1="170" y1="196" x2="216" y2="196" stroke="#dc2626" stroke-width="2.5" marker-end="url(#${t}_arr_red)"/>
          <rect x="220" y="164" width="160" height="66" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="300" y="188" text-anchor="middle" font-size="9.8" font-weight="800" fill="#991b1b">250V IGBT 同期スイッチ</text>
          <text x="300" y="206" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b91c1c">＋ TVS サージ保護ダイオード</text>
          <text x="300" y="222" text-anchor="middle" font-size="8.2" fill="#7f1d1d">330倍の高電圧差を完全隔離</text>
          ${f(232,176,"2","#dc2626")}

          <line x1="380" y1="118" x2="420" y2="144" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>
          <line x1="380" y1="196" x2="420" y2="170" stroke="#16a34a" stroke-width="2.4" marker-end="url(#${t}_arr_green)"/>

          <rect x="424" y="108" width="106" height="96" rx="9" fill="url(#${t}_si)"/>
          <text x="477" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="477" y="168" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fde047">1.8V ロジック安全</text>

          <text x="280" y="258" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">1つのホットシューで「4ch高音質デジタルマイク」と「高耐圧ストロボ安全同期」を両立！</text>
        `});case"xr_emount_lens_comm_if":return l({code:"xr61",badge:"XR61",accent:"#e11d48",accentSoft:"#ffe4e6",accentDark:"#9f1239",title:"Eマウント 10ピン高速通信 ＆ 8.4V給電",metric:"120Hz AF / 8.4V",analogyLine1:"カメラとレンズが1秒間に最大120回ピント作戦会議をする「10本の神経＆電源動脈」。",analogyLine2:"1.8V⇔3.3Vの通訳チップと、XDリニアモーター用の大電流8.4V電源スイッチを搭載！",chipHow:"高速レベルシフタ＋8.4V電源",chipBenefit:"爆速瞳AF＆ブリージング補正",chipSpec:"EBL 10-Pin / POSCAP",art:t=>`
          <rect x="28" y="86" width="112" height="136" rx="9" fill="url(#${t}_si)"/>
          <text x="84" y="138" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="84" y="156" text-anchor="middle" font-size="8.6" fill="#fda4af">1.8 V 像面位相差</text>
          <text x="84" y="174" text-anchor="middle" font-size="8.4" fill="#cbd5e1">60〜120 回/秒</text>

          <!-- Level Shifter -->
          <line x1="140" y1="120" x2="184" y2="120" stroke="#e11d48" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>
          <rect x="188" y="84" width="166" height="68" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
          <text x="271" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">高速双方向レベルシフタ</text>
          <text x="271" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#be123c">1.8 V ⇔ 3.3 V SPI / UART</text>
          <text x="271" y="142" text-anchor="middle" font-size="8.3" fill="#475569">AF位置・絞り・収差・OSS協調</text>
          ${f(200,96,"1","#e11d48")}

          <!-- 8.4V Lens Motor Power Switch + POSCAP -->
          <rect x="188" y="166" width="166" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="271" y="188" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">8.4 V 大電流ロードスイッチ</text>
          <text x="271" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">＋ 低ESR POSCAP 電力タンク</text>
          <text x="271" y="224" text-anchor="middle" font-size="8.3" fill="#78350f">活線着脱保護・XDモーター瞬発対応</text>
          ${f(200,178,"2","#d97706")}

          <line x1="354" y1="118" x2="396" y2="132" stroke="#e11d48" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>
          <line x1="354" y1="200" x2="396" y2="184" stroke="#d97706" stroke-width="2.6" marker-end="url(#${t}_arr_gold)"/>

          <!-- EBL 10-Pin Lens Mount -->
          <rect x="400" y="84" width="132" height="148" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <text x="466" y="108" text-anchor="middle" font-size="10" font-weight="800" fill="#fde047">EBL 10ピン接点</text>
          ${Array.from({length:10},(e,i)=>`<circle cx="${418+i%5*24}" cy="${128+Math.floor(i/5)*20}" r="6" fill="url(#${t}_gold)"/>`).join("")}
          <text x="466" y="180" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">G Master レンズ</text>
          <text x="466" y="198" text-anchor="middle" font-size="8.6" fill="#fda4af">XDリニアモーター駆動</text>
          <text x="466" y="216" text-anchor="middle" font-size="8.4" fill="#cbd5e1">ブリージング補正連動</text>

          <text x="280" y="260" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">ボディとレンズを1ミリ秒級の神経網で直結 → 動体への瞳追従と協調手ブレ補正を実現！</text>
        `});case"xr_genlock_timecode_mcu":return l({code:"xr62",badge:"XR62",accent:"#4f46e5",accentSoft:"#e0e7ff",accentDark:"#3730a3",title:"Genlock / タイムコード同期 STM32 MCU",metric:"±1ppm / 27MHz",analogyLine1:"複数台のカメラを並べて映画やライブを撮るとき、1フレームの音ズレも許さない専属時計番。",analogyLine2:"STマイクロ製Cortex-M0と27MHz可変水晶で、外部タイムコードへマイクロ秒同期！",chipHow:"STM32F031 + 27MHz VCXO",chipBenefit:"マルチカム編集の音ズレゼロ",chipSpec:"STM32F031E6 / LTC",art:t=>`
          <!-- Top: STM32F031E6 Genlock Hub -->
          <rect x="34" y="74" width="184" height="104" rx="9" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
          <text x="126" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3730a3">ST STM32F031E6</text>
          <text x="126" y="116" text-anchor="middle" font-size="9.2" font-weight="700" fill="#4f46e5">ARM Cortex-M0 "Genlock"</text>
          <text x="126" y="138" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e293b">SMPTE 23.976 / 29.97 / 59.94</text>
          <text x="126" y="158" text-anchor="middle" font-size="8.4" fill="#64748b">OS負荷から独立した専用タイマー</text>
          ${f(46,86,"1","#4f46e5")}

          <!-- 27MHz VCXO Crystal -->
          <rect x="34" y="190" width="184" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="126" y="210" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">27.000 MHz 可変水晶 (VCXO)</text>
          <text x="126" y="227" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">微小電圧で位相をピタッとロック</text>

          <line x1="218" y1="126" x2="266" y2="126" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#${t}_arr_purple)"/>

          <!-- Right: Multi-Cam Synced Frame Waveform -->
          <rect x="270" y="74" width="260" height="164" rx="10" fill="#0f172a" stroke="#6366f1" stroke-width="1.6"/>
          <text x="400" y="96" text-anchor="middle" font-size="10.2" font-weight="800" fill="#c7d2fe">マルチカメラ フレーム完全同期（00:42:18:09）</text>
          ${[{y:124,label:"CAM A (α7 IV)",col:"#38bdf8"},{y:162,label:"CAM B (FX3)",col:"#4ade80"},{y:200,label:"音声レコーダ",col:"#facc15"}].map(e=>`
            <text x="282" y="${e.y+4}" font-size="8.5" font-weight="700" fill="${e.col}">${e.label}</text>
            <polyline points="354,${e.y+8} 370,${e.y+8} 370,${e.y-10} 388,${e.y-10} 388,${e.y+8} 422,${e.y+8} 422,${e.y-10} 440,${e.y-10} 440,${e.y+8} 474,${e.y+8} 474,${e.y-10} 492,${e.y-10} 492,${e.y+8} 518,${e.y+8}" fill="none" stroke="${e.col}" stroke-width="2.2"/>
          `).join("")}
          <!-- Vertical alignment reference lines -->
          <line x1="370" y1="106" x2="370" y2="218" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="3 2"/>
          <line x1="422" y1="106" x2="422" y2="218" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="3 2"/>
          <line x1="474" y1="106" x2="474" y2="218" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="400" y="230" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fda4af">1時間撮影してもズレ &lt; 0.1フレーム（3.6 ms）！</text>
        `});case"xr_ibis_servo_mcu":return l({code:"xr63",badge:"XR63",accent:"#ca8a04",accentSoft:"#fef9c3",accentDark:"#854d0e",title:"5軸IBIS専用サーボMCU（Bonobo）",metric:"1 kHz 閉ループ",analogyLine1:"1秒間に1,000回センサーの揺れを監視し、磁石で逆向きに動かして静止させる専属操縦士！",analogyLine2:"ルネサス製R2J30503LGがBIONZ XRの代わりに手ブレ補正とピクセルシフトを単独完遂。",chipHow:"1kHz PIDサーボ＋ホールADC",chipBenefit:"5.5〜8段手持ち静止＆超解像",chipSpec:"Renesas R2J30503LG",art:t=>`
          <!-- Closed-Loop Servo Control Diagram -->
          <rect x="28" y="78" width="124" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="90" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">XR64 水晶ジャイロ</text>
          <text x="90" y="122" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">角速度 ω・加速度</text>

          <line x1="152" y1="109" x2="188" y2="124" stroke="#d97706" stroke-width="2.5" marker-end="url(#${t}_arr_gold)"/>

          <rect x="192" y="88" width="176" height="96" rx="10" fill="url(#${t}_si)" stroke="#eab308" stroke-width="2.2" filter="url(#${t}_shadow)"/>
          <text x="280" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde047">Renesas R2J30503LG</text>
          <text x="280" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">"Bonobo" IBIS サーボMCU</text>
          <text x="280" y="152" text-anchor="middle" font-size="8.6" font-weight="700" fill="#93c5fd">1 kHz 5軸 PID リアルタイム演算</text>
          <text x="280" y="170" text-anchor="middle" font-size="8.4" fill="#cbd5e1">＋ 3軸16-bit ホール位置ADC</text>
          ${f(204,100,"1","#eab308")}

          <line x1="368" y1="124" x2="404" y2="124" stroke="#16a34a" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>
          <rect x="408" y="84" width="122" height="86" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="469" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="#14532d">IBIS TEX-5810</text>
          <text x="469" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">X / Y / θ 3系統 VCM</text>
          <text x="469" y="148" text-anchor="middle" font-size="8.4" fill="#166534">サブミクロン位置制御</text>
          ${f(420,96,"2","#16a34a")}

          <!-- Hall Effect Feedback Path Bottom -->
          <path d="M 469 170 L 469 224 L 280 224 L 280 186" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#${t}_arr_blue)"/>
          <rect x="306" y="210" width="144" height="26" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
          <text x="378" y="227" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">ホール素子 現在位置帰還</text>

          <rect x="28" y="168" width="124" height="62" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="90" y="194" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">BIONZ XR / レンズ</text>
          <text x="90" y="212" text-anchor="middle" font-size="8.4" fill="#6b21a8">焦点距離・倍率を通知</text>
          <line x1="152" y1="196" x2="188" y2="162" stroke="#7c3aed" stroke-width="2" marker-end="url(#${t}_arr_purple)"/>

          <text x="280" y="262" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">ジャイロ予測 × ホール実測の1ms超高速フィードバック → センサーを空中にピタリ静止！</text>
        `});case"xr_epson_quartz_gyro_imu":return l({code:"xr64",badge:"XR64",accent:"#d97706",accentSoft:"#fef3c7",accentDark:"#92400e",title:"直交デュアル水晶ジャイロ（Epson XV7011BB）",metric:"±1°/s 水晶音叉",analogyLine1:"カメラの「三半規管」。時計と同じ超精密な単結晶水晶の音叉を90°直角に2個配置！",analogyLine2:"温度が変わってもゼロ点が狂いにくく、夜景の手持ち撮影でも星が点に写る精度を実現。",chipHow:"0°/90° 直交ダブルT水晶",chipBenefit:"低ドリフトで夜景もピタ止まり",chipSpec:"XV7011BB 5.0×3.2mm",art:t=>`
          <!-- Left: Orthogonal Dual Quartz Gyro Layout -->
          <rect x="28" y="68" width="252" height="196" rx="10" fill="#0f2f25" stroke="#eab308" stroke-width="1.8"/>
          <text x="154" y="88" text-anchor="middle" font-size="10.2" font-weight="800" fill="#fef08a">防振アイランド上の直交90°実装</text>

          <!-- Pitch Gyro 0 deg -->
          <rect x="48" y="106" width="94" height="58" rx="6" fill="url(#${t}_gold)" stroke="#78350f" stroke-width="1.6"/>
          <text x="95" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">XV7011BB</text>
          <text x="95" y="148" text-anchor="middle" font-size="8.6" font-weight="800" fill="#78350f">PITCH (0° 縦揺れ)</text>

          <!-- Yaw Gyro 90 deg -->
          <rect x="184" y="102" width="60" height="94" rx="6" fill="url(#${t}_gold)" stroke="#78350f" stroke-width="1.6"/>
          <text x="214" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">XV7011</text>
          <text x="214" y="160" text-anchor="middle" font-size="8.4" font-weight="800" fill="#78350f">YAW 90°</text>

          <!-- 3-Axis Accel IMU -->
          <rect x="58" y="182" width="76" height="42" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="96" y="201" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7dd3fc">3軸加速度</text>
          <text x="96" y="215" text-anchor="middle" font-size="8" fill="#cbd5e1">X/Yシフト</text>

          <text x="154" y="248" text-anchor="middle" font-size="8.8" font-weight="700" fill="#bbf7d0">5.0×3.2×1.3mm 気密セラミック金リッド</text>

          <!-- Right: Double-T Quartz Coriolis Principle -->
          <rect x="298" y="68" width="234" height="196" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
          <text x="415" y="88" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400e">ダブルT型水晶とコリオリ力</text>
          <!-- Stylized Double-T tuning fork -->
          <rect x="405" y="108" width="20" height="72" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <rect x="358" y="108" width="114" height="14" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <rect x="358" y="166" width="114" height="14" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <text x="415" y="148" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">水晶駆動振動 v</text>
          <text x="415" y="202" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">回転 ω → コリオリ力 F = −2m(ω×v)</text>
          ${n(314,214,202,!1,"安価MEMS：温度変化でゼロ点漂流")}
          ${n(314,239,202,!0,"水晶XV7011BB：±1°/s 超安定＋Catalyst対応")}
        `});case"xr_shutter_hbridge_driver":return l({code:"xr65",badge:"XR65",accent:"#dc2626",accentSoft:"#fee2e2",accentDark:"#991b1b",title:"メカシャッター 1.8A デュアルHブリッジ",metric:"1.8A / 280mΩ",analogyLine1:"わずか2mm角チップ内の4つのスイッチ（H型）を切替えて、1.8Aの大電流を正逆自在に流す。",analogyLine2:"1/8000秒の先幕・後幕走行と10コマ/秒の高速チャージをマイクロ秒精度で制御！",chipHow:"TI DRV8837 ×2 + 100μF",chipBenefit:"1/8000秒精度＆10fps連写",chipSpec:"WSON-8 2×2mm / 1.8A",art:t=>`
          <!-- Left: H-Bridge 4-MOSFET Topology -->
          <rect x="30" y="68" width="238" height="196" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="149" y="88" text-anchor="middle" font-size="10.4" font-weight="800" fill="#991b1b">TI DRV8837 内部 Hブリッジ構造</text>
          <!-- 4 switches -->
          <rect x="54" y="104" width="54" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="81" y="122" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">Q1 ON</text>
          <rect x="190" y="104" width="54" height="28" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.3"/>
          <text x="217" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">Q2 OFF</text>

          <rect x="112" y="148" width="74" height="34" rx="7" fill="url(#${t}_cu)"/>
          <text x="149" y="169" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">幕モーター</text>
          <line x1="81" y1="132" x2="81" y2="165" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="81" y1="165" x2="112" y2="165" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>
          <line x1="186" y1="165" x2="217" y2="165" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="217" y1="165" x2="217" y2="198" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>

          <rect x="54" y="198" width="54" height="28" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.3"/>
          <text x="81" y="216" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">Q3 OFF</text>
          <rect x="190" y="198" width="54" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="217" y="216" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">Q4 ON</text>
          <text x="149" y="250" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">正転・逆転・急ブレーキを280mΩで切替</text>

          <!-- Right: Dual Curtain + POSCAP Pulse Reservoir -->
          <rect x="288" y="68" width="244" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="410" y="88" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0f172a">デュアル駆動＋100μF電力タンク</text>
          <rect x="306" y="104" width="208" height="38" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
          <text x="410" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">DRV8837 #1：先幕＆後幕ソレノイド</text>
          <text x="410" y="135" text-anchor="middle" font-size="8.4" fill="#7f1d1d">1/8000秒 露光スリット幅を精密制御</text>

          <rect x="306" y="152" width="208" height="38" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
          <text x="410" y="169" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">DRV8837 #2：チャージ巻上げモーター</text>
          <text x="410" y="183" text-anchor="middle" font-size="8.4" fill="#7c2d12">10fps連写＋電源OFFダスト防塵閉鎖</text>

          <rect x="306" y="202" width="208" height="46" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="410" y="221" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">100 μF POSCAP パルス電力タンク</text>
          <text x="410" y="238" text-anchor="middle" font-size="8.4" fill="#78350f">瞬間大電流でもメイン電源を揺らさない！</text>
        `});case"xr_rtc_power_seq_backup":return l({code:"xr66",badge:"XR66",accent:"#475569",accentSoft:"#e2e8f0",accentDark:"#1e293b",title:"常時RTC Power IC・FC-135水晶・MS621FE電池",metric:"32.768kHz / 3V",analogyLine1:"バッテリーを抜いても日付が消えない秘密は、基板の隅の極小充電コイン電池と腕時計水晶！",analogyLine2:"電源ONの瞬間にPower ICが真っ先に目覚め、BIONZ XRを正しい順番で安全起動する。",chipHow:"3V二次電池＋2¹⁵Hz水晶",chipBenefit:"電池交換でも日時保持・即起動",chipSpec:"MS621FE + FC-135",art:t=>`
          <!-- Seiko MS621FE Coin Cell -->
          <circle cx="110" cy="156" r="58" fill="url(#${t}_sus)" stroke="#334155" stroke-width="2.2" filter="url(#${t}_shadow)"/>
          <circle cx="110" cy="156" r="46" fill="none" stroke="#f8fafc" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="110" y="144" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">SEIKO</text>
          <text x="110" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">MS621FE</text>
          <text x="110" y="176" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">3.0V / 5.5mAh</text>
          <text x="110" y="232" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">充電式Li-MnO₂二次電池</text>
          ${f(68,108,"1","#475569")}

          <!-- Epson FC-135 Crystal -->
          <rect x="206" y="80" width="142" height="54" rx="8" fill="url(#${t}_gold)" stroke="#92400e" stroke-width="1.6"/>
          <text x="277" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Epson FC-135</text>
          <text x="277" y="120" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">32.768 kHz (±20ppm)</text>
          ${f(218,92,"2","#d97706")}

          <!-- Always-On Power IC -->
          <rect x="206" y="160" width="142" height="74" rx="9" fill="url(#${t}_si)" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="277" y="186" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">常時RTC Power IC</text>
          <text x="277" y="204" text-anchor="middle" font-size="8.8" font-weight="700" fill="#7dd3fc">待機消費 1〜2 μA</text>
          <text x="277" y="220" text-anchor="middle" font-size="8.4" fill="#cbd5e1">32,768 ÷ 2¹⁵ = 1.000秒</text>
          <line x1="168" y1="184" x2="204" y2="194" stroke="#475569" stroke-width="2.4" marker-end="url(#${t}_arr_dark)"/>
          <line x1="277" y1="134" x2="277" y2="158" stroke="#d97706" stroke-width="2.4" marker-end="url(#${t}_arr_gold)"/>

          <!-- Power-On Sequence Ladder -->
          <line x1="348" y1="196" x2="384" y2="160" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>
          <rect x="388" y="80" width="142" height="156" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
          <text x="459" y="102" text-anchor="middle" font-size="9.8" font-weight="800" fill="#14532d">電源ON 起動シーケンス</text>
          <rect x="402" y="114" width="114" height="24" rx="5" fill="#dcfce7"/><text x="459" y="130" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">① Core 0.75V 起動</text>
          <rect x="402" y="146" width="114" height="24" rx="5" fill="#dbeafe"/><text x="459" y="162" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e40af">② LPDDR5X 1.05V</text>
          <rect x="402" y="178" width="114" height="24" rx="5" fill="#fef3c7"/><text x="459" y="194" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">③ I/O 1.8V → 起動！</text>
          <text x="459" y="222" text-anchor="middle" font-size="8.4" font-weight="700" fill="#15803d">ラッチアップ完全防止</text>
        `});case"xr_battery_fuel_auth_if":return l({code:"xr67",badge:"XR67",accent:"#16a34a",accentSoft:"#dcfce7",accentDark:"#166534",title:"1%高精度残量ゲージ（TI BQ27441-G1）",metric:"1%刻み / 10mΩ",analogyLine1:"電池から流れ出た電気の粒を10mΩ精密抵抗で数え上げ、劣化や寒さまで補正する残量鑑定士！",analogyLine2:"だからソニーαは「残り37%」と1%単位で正確に分かり、撮影中の突然ダウンを防げる。",chipHow:"Impedance Track™＋認証",chipBenefit:"極寒でも正確な1%残量表示",chipSpec:"BQ27441-G1 / 400kHz",art:t=>`
          <!-- NP-FZ100 4-blade terminal -->
          <rect x="28" y="80" width="132" height="154" rx="9" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
          <text x="94" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#86efac">NP-FZ100 4極端子</text>
          ${[{y:122,t:"B+  電池プラス (+7.2V)",c:"#f87171"},{y:148,t:"TH  内蔵温度サーミスタ",c:"#fbbf24"},{y:174,t:"C   InfoLITHIUM認証",c:"#38bdf8"},{y:200,t:"B−  電池マイナス (GND)",c:"#94a3b8"}].map(e=>`
            <rect x="40" y="${e.y-10}" width="108" height="20" rx="4" fill="#0f172a" stroke="${e.c}" stroke-width="1.2"/>
            <text x="94" y="${e.y+3}" text-anchor="middle" font-size="8.2" font-weight="700" fill="${e.c}">${e.t}</text>
          `).join("")}

          <line x1="160" y1="156" x2="204" y2="156" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Shunt + TI BQ27441-G1 -->
          <rect x="208" y="80" width="174" height="154" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
          <text x="295" y="102" text-anchor="middle" font-size="10.2" font-weight="800" fill="#14532d">TI BQ27441-G1 燃料計</text>
          <rect x="224" y="114" width="142" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="295" y="134" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">10 mΩ ケルビン電流積算</text>
          <rect x="224" y="156" width="142" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
          <text x="295" y="176" text-anchor="middle" font-size="9" font-weight="800" fill="#1e40af">内部抵抗 R_int 経年学習</text>
          <text x="295" y="210" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15803d">Impedance Track™ アルゴリズム</text>
          <text x="295" y="224" text-anchor="middle" font-size="8.2" fill="#475569">400 kHz I²C / SMBus 報告</text>
          ${f(220,92,"1","#16a34a")}

          <line x1="382" y1="156" x2="414" y2="156" stroke="#16a34a" stroke-width="2.6" marker-end="url(#${t}_arr_green)"/>

          <!-- Display Battery Gauge -->
          <rect x="418" y="96" width="112" height="122" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
          <text x="474" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">EVF 残量表示</text>
          <text x="474" y="160" text-anchor="middle" font-size="26" font-weight="800" fill="#4ade80">78%</text>
          <rect x="434" y="174" width="80" height="14" rx="4" fill="#1e293b" stroke="#4ade80" stroke-width="1.2"/>
          <rect x="436" y="176" width="60" height="10" rx="2" fill="#22c55e"/>
          <text x="474" y="206" text-anchor="middle" font-size="8.4" font-weight="700" fill="#86efac">動画残り 94分</text>
        `});case"xr_thermal_ntc_telemetry_hub":return l({code:"xr68",badge:"XR68",accent:"#e11d48",accentSoft:"#ffe4e6",accentDark:"#9f1239",title:"多点 ±0.1°C 温度テレメトリ（TI TMP117）",metric:"精度 ±0.1 °C",analogyLine1:"医療用体温計なみの±0.1℃精度で、基板・グリップ・カード室・IBISの4箇所を同時監視！",analogyLine2:"手が熱くなる低温やけどを防ぎつつ、録画ファイルを壊さずに安全保護する熱の見張り番。",chipHow:"TMP117 ±0.1°C ＋ 4ch NTC",chipBenefit:"安全な長回し＆データ保全",chipSpec:"16-bit 0.0078°C/LSB",art:t=>`
          <!-- 4 Remote NTC Sensors Left -->
          ${[{y:74,name:"① メイン基板 (MB)",temp:"54.2 °C",col:"#f97316"},{y:122,name:"② 右手グリップ (GRIP)",temp:"38.4 °C",col:"#22c55e"},{y:170,name:"③ CFxカード室 (CARD)",temp:"61.8 °C",col:"#ef4444"},{y:218,name:"④ IBISコイル周辺",temp:"49.1 °C",col:"#eab308"}].map(e=>`
            <rect x="30" y="${e.y}" width="176" height="38" rx="7" fill="#ffffff" stroke="${e.col}" stroke-width="1.6"/>
            <text x="42" y="${e.y+16}" font-size="9" font-weight="800" fill="#0f172a">${e.name}</text>
            <text x="42" y="${e.y+31}" font-size="8.4" font-weight="700" fill="#64748b">10 kΩ NTC 銅フィンガー</text>
            <text x="196" y="${e.y+24}" text-anchor="end" font-size="10.2" font-weight="800" fill="${e.col}">${e.temp}</text>
            <line x1="206" y1="${e.y+19}" x2="252" y2="156" stroke="${e.col}" stroke-width="2"/>
          `).join("")}

          <!-- Center TMP117 Hub -->
          <rect x="254" y="104" width="136" height="106" rx="10" fill="url(#${t}_si)" stroke="#f43f5e" stroke-width="2"/>
          <text x="322" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fda4af">TI TMP117</text>
          <text x="322" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">±0.1 °C 基準温度計</text>
          <text x="322" y="166" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fde047">16-bit (0.0078°C)</text>
          <text x="322" y="186" text-anchor="middle" font-size="8.4" fill="#cbd5e1">I²C / SMBus 4chハブ</text>
          ${f(266,116,"1","#e11d48")}

          <line x1="390" y1="156" x2="418" y2="156" stroke="#e11d48" stroke-width="2.6" marker-end="url(#${t}_arr_red)"/>

          <!-- Right: Safety Policy Action -->
          <rect x="422" y="88" width="108" height="140" rx="9" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
          <text x="476" y="112" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">3D熱予測制御</text>
          <text x="476" y="138" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">・低温やけど防止</text>
          <text x="476" y="158" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">・段階的警告表示</text>
          <text x="476" y="178" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">・動画安全クローズ</text>
          <text x="476" y="206" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">IEC 62368-1 準拠</text>
        `});case"xr_watchdog_pg_supervisor":return l({code:"xr69",badge:"XR69",accent:"#0d9488",accentSoft:"#ccfbf1",accentDark:"#115e59",title:"電圧監視・ウォッチドッグ ＆ PGラダー",metric:"±0.5% / 2.4μA",analogyLine1:"SDカード書込中の電圧低下や頭脳のフリーズを見張り、データ破損を絶対に防ぐ「番犬IC」。",analogyLine2:"4本の重要電源が100%安定した瞬間を確認してからリセット解除し、確実起動を保証！",chipHow:"4系統PG確認＋WDT番犬",chipBenefit:"写真・動画ファイル破損を防止",chipSpec:"TI TPS3808 / ±0.5%",art:t=>`
          <!-- 4 Power-Good Rails Ladder -->
          ${[{y:74,lbl:"PG_CORE (0.75 V)",ok:"OK ✓"},{y:112,lbl:"PG_DDR  (1.05 V)",ok:"OK ✓"},{y:150,lbl:"PG_IO   (1.80 V)",ok:"OK ✓"},{y:188,lbl:"PG_CARD (3.30 V)",ok:"OK ✓"}].map(e=>`
            <rect x="30" y="${e.y}" width="166" height="30" rx="6" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
            <text x="42" y="${e.y+19}" font-size="9.2" font-weight="800" fill="#134e4a">${e.lbl}</text>
            <text x="184" y="${e.y+19}" text-anchor="end" font-size="9.2" font-weight="800" fill="#16a34a">${e.ok}</text>
            <line x1="196" y1="${e.y+15}" x2="238" y2="146" stroke="#0d9488" stroke-width="2"/>
          `).join("")}

          <!-- TI TPS3808 Supervisor + Watchdog -->
          <rect x="242" y="88" width="154" height="118" rx="10" fill="url(#${t}_teal)" stroke="#0f766e" stroke-width="2"/>
          <text x="319" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">TI TPS3808 番犬IC</text>
          <text x="319" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#ccfbf1">全レール ±0.5% 厳密監視</text>
          <text x="319" y="154" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fef08a">遅延タイマ後 nRST 解除</text>
          <text x="319" y="174" text-anchor="middle" font-size="8.4" fill="#e2e8f0">生存パルス監視 (Watchdog)</text>
          <text x="319" y="192" text-anchor="middle" font-size="8.2" fill="#99f6e4">常時消費わずか 2.4 μA</text>
          ${f(254,100,"1","#0f766e")}

          <line x1="396" y1="146" x2="424" y2="146" stroke="#0d9488" stroke-width="2.8" marker-end="url(#${t}_arr_green)"/>

          <rect x="428" y="96" width="102" height="100" rx="9" fill="url(#${t}_si)"/>
          <text x="479" y="134" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">BIONZ XR</text>
          <text x="479" y="154" text-anchor="middle" font-size="9" font-weight="800" fill="#5eead4">nRST 安全起動</text>
          <text x="479" y="174" text-anchor="middle" font-size="8.2" fill="#cbd5e1">異常時は即保護</text>

          ${n(30,234,240,!1,"監視無し：電池切れ直前にカード破損")}
          ${n(290,234,240,!0,"TPS3808監視：誤書込ゼロ＆自動復帰")}
        `});case"xr_active_vapor_ground_if":return l({code:"xr70",badge:"XR70",accent:"#b45309",accentSoft:"#fef3c7",accentDark:"#78350f",title:"ベイパーチャンバー着座ドック ＆ BeCu接地ばね",metric:"2,000 W/mK級",analogyLine1:"Cinema Line（FX3等）の冷却ファンや次世代蒸気放熱板へ熱を渡せる「銅の放熱ドック」。",analogyLine2:"横に並ぶ6本の金メッキばねが背面カバーと確実に触れ、電波ノイズを10mΩ以下で接地！",chipHow:"相変化PCM＋焼結銅＋BeCuばね",chipBenefit:"8K長回し冷却＆EMI低減",chipSpec:"PCM 45°C / R<10mΩ",art:t=>`
          <!-- Cross section of Vapor Chamber Dock + PCM + BeCu Spring Gasket -->
          <rect x="34" y="72" width="320" height="44" rx="8" fill="url(#${t}_cu)" stroke="#7c2d12" stroke-width="1.8" filter="url(#${t}_shadow)"/>
          <text x="194" y="92" text-anchor="middle" font-size="10.4" font-weight="800" fill="#ffffff">焼結銅マイクロ・ベイパーチャンバー着座ドック</text>
          <text x="194" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fef3c7">実効熱伝導率 ~2,000 W/m·K（純銅の約5倍！）</text>
          ${f(48,86,"1","#b45309")}

          <!-- PCM Phase Change Pad -->
          <rect x="64" y="122" width="260" height="28" rx="6" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="194" y="140" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">相変化グラファイト・マトリックス PCM（45°Cで軟化密着）</text>

          <!-- SY-1122 Mainboard Base -->
          <rect x="34" y="156" width="492" height="32" rx="6" fill="url(#${t}_pcb)"/>
          <text x="280" y="176" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">SY-1122 メイン基板 放熱＆マルチポイント接地ゾーン（M1.4 真鍮ボス締結）</text>

          <!-- Right: 6 Beryllium-Copper EMI Spring Fingers -->
          <rect x="374" y="72" width="152" height="78" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/>
          <text x="450" y="92" text-anchor="middle" font-size="9.6" font-weight="800" fill="#854d0e">6連 BeCu EMI接地ばね</text>
          ${Array.from({length:6},(e,i)=>`<path d="M ${390+i*22} 144 Q ${396+i*22} 108 ${404+i*22} 118" fill="none" stroke="#eab308" stroke-width="3.2" stroke-linecap="round"/>`).join("")}
          <text x="450" y="142" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">接触抵抗 &lt; 10 mΩ 確実アース</text>
          ${f(388,86,"2","#ca8a04")}

          ${n(34,210,236,!0,"α7 IV：ファンレスΣグラファイト直結")}
          ${n(290,210,236,!0,"FX3 / 次世代：ベイパー＆ファン拡張対応")}
          <text x="280" y="258" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">スチル機とCinema Lineが共通のBIONZ XRプラットフォームで冷却拡張できる設計の象徴！</text>
        `});default:return null}}function B(r){return _(r)??C(r)??L(r)??M(r)}export{B as renderPhase25BionzSchematicSvg};
