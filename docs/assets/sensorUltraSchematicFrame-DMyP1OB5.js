const y="-apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic UI', sans-serif",m="ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";function w(r){const{code:e,title:s,viewTag:o,accent:i,headerBg:n="#f8fafc",defs:a="",body:l,caption:f}=r,t=(h,$)=>`<marker id="a-${e}-${h}" viewBox="0 0 8 8" refX="6.8" refY="4" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse"><path d="M0.8,1.2 L7.2,4 L0.8,6.8 z" fill="${$}"/></marker>`,d=Array.from(o).reduce((h,$)=>h+($.charCodeAt(0)>127?7.4:4.6),0),x=Math.max(58,Math.ceil(d+14)),c=352-x,g=c+x/2;return`<svg viewBox="0 0 360 176" data-sensor-hd="1" xmlns="http://www.w3.org/2000/svg" style="font-family: ${y};">
  <defs>
    ${t("blue","#2563eb")}
    ${t("cyan","#0284c7")}
    ${t("red","#dc2626")}
    ${t("amber","#d97706")}
    ${t("green","#059669")}
    ${t("purple","#7c3aed")}
    ${t("slate","#475569")}
    ${a}
  </defs>
  <rect x="1.5" y="1.5" width="357" height="173" rx="8" fill="#ffffff" stroke="#d5dde8" stroke-width="1"/>
  <path d="M2,9.5 Q2,2 9.5,2 L350.5,2 Q358,2 358,9.5 L358,23 L2,23 Z" fill="${n}"/>
  <line x1="2" y1="23" x2="358" y2="23" stroke="#e2e8f0" stroke-width="0.9"/>
  <rect x="8" y="5.5" width="30" height="13.5" rx="3.5" fill="${i}"/>
  <text x="23" y="15" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff" style="font-family:${m};">${e}</text>
  <text x="44" y="15.2" font-size="8.2" font-weight="700" fill="#0f172a">${s}</text>
  <rect x="${c}" y="5.5" width="${x}" height="13.5" rx="3.5" fill="#ffffff" stroke="${i}" stroke-width="0.8" opacity="0.95"/>
  <text x="${g}" y="14.8" text-anchor="middle" font-size="7" font-weight="700" fill="${i}">${o}</text>
  ${l}
  <line x1="10" y1="152" x2="350" y2="152" stroke="#e2e8f0" stroke-width="0.85"/>
  <text x="180" y="166" text-anchor="middle" font-size="7.6" font-weight="600" fill="#1e293b">${f}</text>
</svg>`}function k(r,e,s,o,i,n,a,l,f=7.2){const t=r-s/2,d=e-o/2;return`<rect x="${t.toFixed(1)}" y="${d.toFixed(1)}" width="${s}" height="${o}" rx="3.5" fill="${n}" stroke="${a}" stroke-width="0.9"/>
  <text x="${r}" y="${(e+f*.36).toFixed(1)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="${l}">${i}</text>`}export{m as F,k as p,w as s};
