const x="'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', system-ui, -apple-system, sans-serif";function $(t){const e=t.badge.toLowerCase().replace(/[^a-z0-9]/g,""),[r,i,a]=t.cards,f=(o,n,s,d)=>{const h=o.accent||d;return`
      <g transform="translate(${n}, 356)">
        <rect x="0" y="0" width="222" height="102" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
        <rect x="0" y="0" width="222" height="27" rx="10" fill="${h}" fill-opacity="0.10"/>
        <rect x="0" y="18" width="222" height="9" fill="${h}" fill-opacity="0.10"/>
        <line x1="0" y1="27" x2="222" y2="27" stroke="${h}" stroke-opacity="0.22" stroke-width="1"/>
        <text x="10" y="18.5" font-size="11" font-weight="800" fill="${h}">${s} ${o.label}</text>
        <text x="10" y="54" font-size="10.2" font-weight="600" fill="#1e293b">${o.line1}</text>
        <text x="10" y="76" font-size="10.2" font-weight="600" fill="#334155">${o.line2}</text>
      </g>`},l=t.title.length>42?10:t.title.length>38?10.6:t.title.length>34?11.3:t.title.length>30?12.1:13.4;return`<svg class="evf-hd-svg" data-fab-hd="1" viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" style="font-family:${x};">
  <defs>
    <pattern id="${e}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="0.65" opacity="0.65"/>
      <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="#f1f5f9" stroke-width="0.45"/>
    </pattern>
    <pattern id="${e}-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.4" opacity="0.35"/>
    </pattern>
    <linearGradient id="${e}-quartz" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
      <stop offset="50%" stop-color="#bae6fd" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="${e}-si" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b"/>
      <stop offset="50%" stop-color="#475569"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="${e}-cu" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdba74"/>
      <stop offset="50%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <linearGradient id="${e}-uv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="${e}-eb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="${e}-mosi" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4338ca"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <linearGradient id="${e}-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="45%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#64748b"/>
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
    ${t.defsExtra||""}
  </defs>

  <!-- Poster outer sheet -->
  <rect x="0" y="0" width="720" height="470" rx="14" fill="#f8fafc"/>

  <!-- Zone 1: Editorial Header Banner -->
  <rect x="12" y="10" width="696" height="50" rx="11" fill="${t.accentSoft}" stroke="${t.accent}" stroke-opacity="0.34" stroke-width="1.2"/>
  <rect x="20" y="18" width="54" height="34" rx="8" fill="${t.accent}"/>
  <text x="47" y="40" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff">${t.badge}</text>
  <text x="84" y="32" font-size="${l}" font-weight="800" fill="#0f172a">${t.title}</text>
  <text x="84" y="51" font-size="10.4" font-weight="700" fill="${t.accent}">💡 たとえると：${t.analogy}</text>
  <rect x="558" y="16" width="142" height="22" rx="11" fill="#ffffff" stroke="${t.accent}" stroke-opacity="0.45" stroke-width="1"/>
  <text x="629" y="30.5" text-anchor="middle" font-size="9.4" font-weight="800" fill="${t.accent}">${t.stepTag}</text>

  <!-- Zone 2: Ultra-HD Technical Artboard (696 x 278) -->
  <rect x="12" y="68" width="696" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <rect x="13" y="69" width="694" height="276" rx="11" fill="url(#${e}-grid)"/>
  ${t.body}

  <!-- Zone 3: 3-Column Beginner-to-Engineer Summary Cards -->
  ${f(r,12,"🔍",t.accent)}
  ${f(i,249,"⚙️","#0284c7")}
  ${f(a,486,"📸","#e11d48")}
</svg>`}function c(t,e,r,i,a,f,l="",o="#0f172a",n="start"){const s=n==="end"?r+12:n==="middle"?r:r-12,d=n==="end"?r-2:n==="middle"?r:r+2;return`
    <g>
      <polyline points="${t},${e} ${s},${i}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="${t},${e} ${s},${i}" fill="none" stroke="${o}" stroke-width="1.5" stroke-dasharray="3 2" stroke-linecap="round"/>
      <circle cx="${t}" cy="${e}" r="3.4" fill="${o}" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="${s}" cy="${i}" r="9.2" fill="${o}" stroke="#ffffff" stroke-width="1.7"/>
      <text x="${s}" y="${i+3.6}" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">${a}</text>
      <text x="${d}" y="${i+(l?-1:4)}" text-anchor="${n}" font-size="11.2" font-weight="800" fill="#0f172a">${f}</text>
      ${l?`<text x="${d}" y="${i+12.5}" text-anchor="${n}" font-size="9.8" font-weight="600" fill="#475569">${l}</text>`:""}
    </g>`}function p(t,e,r,i,a){const f=a?"#dcfce7":"#ffe4e6",l=a?"#16a34a":"#e11d48",o=a?"#14532d":"#881337",n=a?"✅":"❌";return`
    <g transform="translate(${t}, ${e})">
      <rect x="0" y="0" width="${r}" height="24" rx="12" fill="${f}" stroke="${l}" stroke-width="1.3"/>
      <text x="${r/2}" y="15.8" text-anchor="middle" font-size="10.5" font-weight="800" fill="${o}">${n} ${i}</text>
    </g>`}function g(t,e,r,i,a,f,l,o){return`
    <g transform="translate(${t}, ${e})">
      <rect x="0" y="0" width="${r}" height="${i}" rx="9" fill="#ffffff" stroke="${o}" stroke-width="1.4"/>
      <rect x="0" y="0" width="${r}" height="21" rx="9" fill="${o}" fill-opacity="0.12"/>
      <rect x="0" y="13" width="${r}" height="8" fill="${o}" fill-opacity="0.12"/>
      <text x="${r/2}" y="14.5" text-anchor="middle" font-size="9.8" font-weight="800" fill="${o}">${a}</text>
      <text x="${r/2}" y="${i*.62}" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${f}</text>
      <text x="${r/2}" y="${i-8}" text-anchor="middle" font-size="9.4" font-weight="600" fill="#475569">${l}</text>
    </g>`}function y(t,e,r,i,a,f,l){return`
    <g transform="translate(${t}, ${e})">
      <rect x="0" y="0" width="${r}" height="${i}" rx="10" fill="${l}" stroke="${f}" stroke-width="1.5"/>
      <rect x="0" y="0" width="${r}" height="26" rx="10" fill="${f}"/>
      <rect x="0" y="18" width="${r}" height="8" fill="${f}"/>
      <text x="${r/2}" y="17.5" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">${a}</text>
    </g>`}export{g as a,y as b,c,p as d,$ as w};
