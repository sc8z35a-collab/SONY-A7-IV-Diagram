const p="-apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic UI', sans-serif",i="ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";function e(l){const{code:f,title:r,viewTag:o,accent:d,headerBg:c="#f8fafc",defs:a="",body:s,caption:n}=l,x=(g,w)=>`<marker id="a-${f}-${g}" viewBox="0 0 8 8" refX="6.8" refY="4" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse"><path d="M0.8,1.2 L7.2,4 L0.8,6.8 z" fill="${w}"/></marker>`,h=f.length>=5?36:32,k=8+h/2,b=8+h+6,z=Array.from(o).reduce((g,w)=>g+(w.charCodeAt(0)>127?7.4:4.6),0),y=Math.max(54,Math.ceil(z+14)),m=352-y,u=m+y/2;return`<svg viewBox="0 0 360 176" data-shutter-hd="1" xmlns="http://www.w3.org/2000/svg" style="font-family: ${p};">
  <defs>
    ${x("blue","#2563eb")}
    ${x("cyan","#0284c7")}
    ${x("red","#dc2626")}
    ${x("amber","#d97706")}
    ${x("green","#059669")}
    ${x("purple","#7c3aed")}
    ${x("slate","#475569")}
    ${a}
  </defs>
  <rect x="1.5" y="1.5" width="357" height="173" rx="8" fill="#ffffff" stroke="#d5dde8" stroke-width="1"/>
  <path d="M2,9.5 Q2,2 9.5,2 L350.5,2 Q358,2 358,9.5 L358,23 L2,23 Z" fill="${c}"/>
  <line x1="2" y1="23" x2="358" y2="23" stroke="#e2e8f0" stroke-width="0.9"/>
  <rect x="8" y="5.5" width="${h}" height="13.5" rx="3.5" fill="${d}"/>
  <text x="${k}" y="15" text-anchor="middle" font-size="7.6" font-weight="800" fill="#ffffff" style="font-family:${i};">${f}</text>
  <text x="${b}" y="15.2" font-size="8.0" font-weight="700" fill="#0f172a">${r}</text>
  <rect x="${m}" y="5.5" width="${y}" height="13.5" rx="3.5" fill="#ffffff" stroke="${d}" stroke-width="0.8" opacity="0.95"/>
  <text x="${u}" y="14.8" text-anchor="middle" font-size="7" font-weight="700" fill="${d}">${o}</text>
  ${s}
  <line x1="10" y1="152" x2="350" y2="152" stroke="#e2e8f0" stroke-width="0.85"/>
  <text x="180" y="166" text-anchor="middle" font-size="7.5" font-weight="600" fill="#1e293b">${n}</text>
</svg>`}function t(l,f,r,o,d,c,a,s,n=7){const x=l-r/2,h=f-o/2;return`<rect x="${x.toFixed(1)}" y="${h.toFixed(1)}" width="${r}" height="${o}" rx="3.5" fill="${c}" stroke="${a}" stroke-width="0.9"/>
  <text x="${l}" y="${(f+n*.36).toFixed(1)}" text-anchor="middle" font-size="${n}" font-weight="700" fill="${s}">${d}</text>`}function S(l){switch(l){case"shutter_rivet_recesses":return e({code:"SH78",title:"カシメ沈みポケット（エンボス凹部）断面比較",viewTag:"断面構造",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Left: NG protruding rivet -->
          <rect x="14" y="30" width="154" height="114" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="91" y="43" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b91c1c">× 従来平面穴（頭が突出）</text>
          <rect x="24" y="64" width="134" height="8" fill="#1e293b"/>
          <rect x="24" y="96" width="134" height="8" fill="#334155"/>
          <path d="M78,96 L104,96 L101,84 L81,84 Z" fill="#f59e0b" stroke="#92400e"/>
          <rect x="86" y="96" width="10" height="24" fill="#d97706"/>
          <line x1="91" y1="73" x2="91" y2="83" stroke="#dc2626" stroke-width="1.6"/>
          <text x="91" y="134" text-anchor="middle" font-size="7" fill="#dc2626">隣羽根と時速40kmで激突!</text>
          <!-- Right: OK embossed pocket -->
          <rect x="180" y="30" width="166" height="114" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="263" y="43" text-anchor="middle" font-size="7.5" font-weight="700" fill="#15803d">○ エンボス凹部ポケット (US4394082A)</text>
          <rect x="190" y="64" width="146" height="8" fill="#1e293b"/>
          <path d="M190,94 L236,94 L248,110 L278,110 L290,94 L336,94 L336,102 L294,102 L282,118 L244,118 L232,102 L190,102 Z" fill="#334155"/>
          <path d="M250,110 L276,110 L273,99 L253,99 Z" fill="#94a3b8" stroke="#334155"/>
          <rect x="258" y="110" width="10" height="18" fill="#64748b"/>
          <line x1="202" y1="83" x2="324" y2="83" stroke="#059669" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#a-SH78-green)"/>
          ${t(263,134,134,13,"隙間 15μm+ 完全フラット摺動","#dcfce7","#16a34a","#166534",6.8)}
        `,caption:"穴周囲をすり鉢状にプレス絞りしてリベット頭を完全格納し、隣羽根との接触をゼロ化"});case"shutter_cryst_pins":return e({code:"SH79",title:"99%結晶化・析出硬化めっき連結ピン",viewTag:"材料工学",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Stepped pin cross section -->
          <rect x="18" y="34" width="144" height="108" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="72" y="46" width="36" height="14" rx="3" fill="#64748b"/>
          <rect x="64" y="60" width="52" height="20" rx="2" fill="#94a3b8" stroke="#334155"/>
          <rect x="75" y="80" width="30" height="36" fill="#0ea5e9" opacity="0.28" stroke="#0284c7" stroke-width="2"/>
          <rect x="81" y="80" width="18" height="36" fill="#475569"/>
          <path d="M74,116 L106,116 L98,128 L82,128 Z" fill="#64748b"/>
          <text x="90" y="139" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0369a1">結晶化硬化層 (Hv 600–750)</text>
          <!-- Heat treatment & Archard wear chart -->
          <rect x="174" y="34" width="172" height="108" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="260" y="47" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">US10649311B2 熱処理効果</text>
          ${t(260,62,146,15,"570–630 °C × 30–90 min 熱処理","#fef3c7","#d97706","#92400e",6.8)}
          <line x1="260" y1="70" x2="260" y2="80" stroke="#475569" stroke-width="1.3" marker-end="url(#a-SH79-slate)"/>
          <rect x="188" y="84" width="144" height="22" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="260" y="94" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8">結晶化率 &gt; 99%（非脆性・高靱性）</text>
          <text x="260" y="103" text-anchor="middle" font-size="6.5" fill="#1e40af">Hv 600–750 で 50万回摩耗粉極小</text>
          <text x="260" y="122" text-anchor="middle" font-size="7" fill="#059669" font-weight="700">V_wear = K·F·L / H_v 激減</text>
          <text x="260" y="134" text-anchor="middle" font-size="6.6" fill="#475569">センサーへの金属ダスト落下を防止</text>
        `,caption:"570–630 °C精密熱処理で皮膜を99%以上結晶化し、50万回連写でも剥離＆摩耗粉を抑止"});case"shutter_5layer_blade":return e({code:"SH80",title:"5層完全対称ハイブリッド複合羽根",viewTag:"積層断面",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- 5 symmetric layers stack -->
          <rect x="24" y="34" width="180" height="16" rx="2" fill="#1e293b"/>
          <text x="114" y="45" text-anchor="middle" font-size="7.2" fill="#f8fafc" font-weight="700">① 表側：黒色遮光樹脂層 (56)</text>
          <rect x="24" y="53" width="180" height="18" rx="2" fill="#0284c7"/>
          <text x="114" y="65" text-anchor="middle" font-size="7.2" fill="#ffffff" font-weight="700">② 交差ガラス繊維強化層 (52)</text>
          <rect x="24" y="74" width="180" height="22" rx="2" fill="#eab308" stroke="#a16207"/>
          <text x="114" y="88" text-anchor="middle" font-size="7.4" fill="#422006" font-weight="800">③ 中央：アラミド繊維強化コア (54)</text>
          <rect x="24" y="99" width="180" height="18" rx="2" fill="#0284c7"/>
          <text x="114" y="111" text-anchor="middle" font-size="7.2" fill="#ffffff" font-weight="700">④ 交差ガラス繊維強化層 (52)</text>
          <rect x="24" y="120" width="180" height="16" rx="2" fill="#1e293b"/>
          <text x="114" y="131" text-anchor="middle" font-size="7.2" fill="#f8fafc" font-weight="700">⑤ 裏側：黒色遮光樹脂層 (56)</text>
          <!-- Symmetry bracket -->
          <line x1="212" y1="85" x2="226" y2="85" stroke="#d97706" stroke-width="1.5"/>
          <path d="M214,42 L222,42 L222,128 L214,128" fill="none" stroke="#0891b2" stroke-width="1.4"/>
          <!-- Physics callout -->
          <rect x="234" y="36" width="112" height="100" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="290" y="51" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">JP2008-299106A</text>
          <text x="290" y="67" text-anchor="middle" font-size="7" fill="#0891b2" font-weight="700">表裏 完全鏡面対称</text>
          <text x="290" y="83" text-anchor="middle" font-size="6.8" fill="#334155">温度・湿度変化でも</text>
          <text x="290" y="94" text-anchor="middle" font-size="6.8" fill="#334155">熱応力が表裏で相殺</text>
          ${t(290,114,96,15,"熱反り κ = 0 維持","#dcfce7","#16a34a","#166534",6.8)}
        `,caption:"中央アラミド芯を交差ガラス＋遮光樹脂で対称挟み込み、熱反りゼロと高引裂強度を両立"});case"shutter_overlap_steps":return e({code:"SH81",title:"遮光羽根 #2〜#4 瓦状オーバーラップ段差",viewTag:"遮光迷路",accent:"#334155",headerBg:"#f1f5f9",body:`
          <!-- Shingled 4-blade cross-section with stray light rays -->
          <rect x="16" y="32" width="210" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="36" y="44" font-size="7" fill="#dc2626" font-weight="700">レンズ側（太陽光）</text>
          <text x="150" y="44" font-size="7" fill="#0284c7" font-weight="700">センサー側（完全暗室）</text>
          <!-- 4 blades staggered in Z (X on diagram) -->
          <rect x="92" y="50" width="9" height="28" fill="#0f172a"/>
          <rect x="105" y="70" width="9" height="28" fill="#1e293b"/>
          <rect x="118" y="90" width="9" height="28" fill="#334155"/>
          <rect x="131" y="110" width="9" height="24" fill="#475569"/>
          <!-- Overlap bracket -->
          <line x1="84" y1="70" x2="84" y2="78" stroke="#d97706" stroke-width="2"/>
          <text x="58" y="77" font-size="6.8" fill="#b45309" font-weight="700">1.2mm</text>
          <!-- Incident rays blocked -->
          <line x1="28" y1="62" x2="90" y2="62" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH81-red)"/>
          <line x1="28" y1="84" x2="103" y2="84" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH81-red)"/>
          <line x1="28" y1="102" x2="116" y2="102" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH81-red)"/>
          <path d="M90,74 L104,76 L98,79" fill="none" stroke="#ef4444" stroke-width="1" stroke-dasharray="2 1"/>
          <text x="180" y="94" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">OD &gt; 7</text>
          <text x="180" y="106" text-anchor="middle" font-size="6.6" fill="#475569">光漏れゼロ!</text>
          <!-- Right summary card -->
          <rect x="236" y="32" width="110" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="291" y="48" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">瓦屋根ラビリンス</text>
          <text x="291" y="65" text-anchor="middle" font-size="6.8" fill="#334155">段差ピッチ 0.15 mm</text>
          <text x="291" y="78" text-anchor="middle" font-size="6.8" fill="#334155">重なり代 1.0–1.5 mm</text>
          <text x="291" y="94" text-anchor="middle" font-size="6.8" fill="#0284c7" font-weight="700">透過率 &lt; 10⁻⁷</text>
          ${t(291,120,94,15,"セルフキャッピング","#fef3c7","#d97706","#92400e",6.8)}
        `,caption:"4枚の羽根を階段状に1.2 mmずつ重ねて多段迷路遮光（OD > 7）し直射日光も完全遮断"});case"shutter_slide_dimples":return e({code:"SH82",title:"半球状アンチスティクション摺動突起",viewTag:"トライボロジー",accent:"#64748b",headerBg:"#f8fafc",body:`
          <!-- Top: Flat plate stiction (NG) -->
          <rect x="16" y="30" width="328" height="46" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="24" y="42" font-size="7.2" font-weight="700" fill="#b91c1c">× 平滑面同士：結露メニスカス＆負圧でベタッと張り付き（スティクション）</text>
          <rect x="30" y="50" width="210" height="7" fill="#1e293b"/>
          <rect x="30" y="57" width="210" height="4" fill="#38bdf8" opacity="0.65"/>
          <rect x="30" y="61" width="210" height="8" fill="#64748b"/>
          <text x="290" y="62" text-anchor="middle" font-size="7" font-weight="700" fill="#dc2626">接触面積 100%</text>
          <!-- Bottom: Hemispherical dimples (OK) -->
          <rect x="16" y="84" width="328" height="60" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="24" y="96" font-size="7.2" font-weight="700" fill="#15803d">○ 半球マイクロディンプル：点接触（接触面積 &gt;95% 削減）＆空気逃げ道確保</text>
          <rect x="30" y="106" width="210" height="7" fill="#1e293b"/>
          <line x1="40" y1="101" x2="225" y2="101" stroke="#059669" stroke-width="1.3" marker-end="url(#a-SH82-green)"/>
          ${[48,86,124,162,200].map(f=>`<path d="M${f-8},124 A8,8 0 0,1 ${f+8},124 Z" fill="#94a3b8" stroke="#334155"/>`).join("")}
          <rect x="30" y="124" width="210" height="9" fill="#64748b"/>
          ${t(292,120,86,16,"接触面積 < 5%","#dcfce7","#16a34a","#166534",7)}
        `,caption:"地板・中板の半球ディンプルが羽根を点接触で支え、高湿度・高速時の張り付きを根絶"});case"shutter_slip_sheet":return e({code:"SH83",title:"極薄低摩擦すべりシート＆テーパ開口ベベル",viewTag:"特許構造",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Cross section of tapered aperture edge + slip sheet -->
          <rect x="16" y="32" width="218" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <!-- Tapered chassis wall -->
          <path d="M26,48 L120,48 L144,64 L120,76 L26,76 Z" fill="#475569"/>
          <path d="M26,110 L120,110 L144,98 L120,132 L26,132 Z" fill="#475569"/>
          <!-- Ultra-thin slip sheet -->
          <rect x="148" y="42" width="5" height="92" fill="#06b6d4"/>
          <!-- Moving blade -->
          <rect x="160" y="54" width="6" height="68" fill="#1e293b"/>
          <line x1="163" y1="42" x2="163" y2="132" stroke="#2563eb" stroke-width="1.4" marker-end="url(#a-SH83-blue)"/>
          <!-- Labels -->
          <text x="72" y="65" text-anchor="middle" font-size="7" fill="#ffffff" font-weight="700">テーパ開口縁</text>
          <text x="86" y="92" text-anchor="middle" font-size="7.2" fill="#0369a1" font-weight="700">有効光束 36×24</text>
          <text x="196" y="68" text-anchor="middle" font-size="6.8" fill="#0891b2" font-weight="700">薄板すべり</text>
          <text x="196" y="78" text-anchor="middle" font-size="6.8" fill="#0891b2" font-weight="700">シート 0.08mm</text>
          <!-- Right panel -->
          <rect x="242" y="32" width="104" height="110" rx="5" fill="#f0f9ff" stroke="#7dd3fc"/>
          <text x="294" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0369a1">JP4317237B2</text>
          <text x="294" y="64" text-anchor="middle" font-size="6.8" fill="#334155">動摩擦係数 μ_k</text>
          <text x="294" y="79" text-anchor="middle" font-size="9" font-weight="800" fill="#0284c7">0.05 – 0.09</text>
          <text x="294" y="96" text-anchor="middle" font-size="6.6" fill="#475569">開口端での羽根</text>
          <text x="294" y="106" text-anchor="middle" font-size="6.6" fill="#475569">引っ掛かり＆反射防止</text>
          ${t(294,127,88,14,"セイコー特許技術","#e0f2fe","#0284c7","#0369a1",6.6)}
        `,caption:"極薄すべりシートとテーパ開口縁が羽根の引っ掛かり傷とエッジ迷光反射を同時抑止"});case"shutter_pfpe_lube":return e({code:"SH84",title:"非拡散フッ素系固体潤滑（PFPE／MoS₂）",viewTag:"表面科学",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Concentric pivot barrier schematic -->
          <rect x="16" y="32" width="166" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <circle cx="99" cy="86" r="42" fill="#e0f2fe" stroke="#06b6d4" stroke-width="5"/>
          <circle cx="99" cy="86" r="28" fill="#334155" stroke="#1e293b" stroke-width="2"/>
          <circle cx="99" cy="86" r="14" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <text x="99" y="89" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f172a">支軸</text>
          <text x="99" y="66" text-anchor="middle" font-size="6.5" fill="#fde047" font-weight="700">MoS₂固体膜</text>
          <text x="99" y="42" text-anchor="middle" font-size="6.8" fill="#0369a1" font-weight="700">PFPE 撥油バリアリング</text>
          <!-- Right comparison -->
          <rect x="190" y="32" width="156" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="268" y="46" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">オイル飛び阻止メカニズム</text>
          <!-- Contact angle droplet -->
          <line x1="206" y1="84" x2="330" y2="84" stroke="#06b6d4" stroke-width="3"/>
          <path d="M250,83 Q268,54 286,83 Z" fill="#f59e0b" opacity="0.85" stroke="#b45309"/>
          <text x="268" y="75" text-anchor="middle" font-size="6.6" font-weight="700" fill="#ffffff">油滴</text>
          <text x="312" y="74" font-size="6.6" fill="#0369a1" font-weight="700">θ &gt; 60°</text>
          <text x="268" y="99" text-anchor="middle" font-size="6.8" fill="#334155">表面張力 γ_barrier &lt; γ_oil</text>
          <text x="268" y="111" text-anchor="middle" font-size="6.8" fill="#059669" font-weight="700">流動点 −60 °C（極寒不凍）</text>
          ${t(268,129,134,14,"センサーへのオイルダストゼロ","#dcfce7","#16a34a","#166534",6.7)}
        `,caption:"MoS₂固体潤滑とPFPE撥油バリアで油の這い上がりを阻止し、−20 °Cでも軽快に摺動"});case"shutter_slit_bevel":return e({code:"SH85",title:"スリット形成刃先 30°ナイフエッジ面取り",viewTag:"光学幾何",accent:"#1e293b",headerBg:"#f1f5f9",body:`
          <!-- Left: Blunt edge reflection (NG) -->
          <rect x="14" y="30" width="156" height="114" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="92" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#b91c1c">× 直角切断面（かすめ反射）</text>
          <rect x="28" y="54" width="66" height="22" fill="#334155"/>
          <line x1="140" y1="48" x2="94" y2="66" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a-SH85-amber)"/>
          <line x1="94" y1="66" x2="144" y2="118" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#a-SH85-red)"/>
          <rect x="28" y="122" width="128" height="8" fill="#1d6d7c"/>
          <text x="116" y="96" font-size="6.8" fill="#dc2626" font-weight="700">迷光フレア!</text>
          <!-- Right: 30 deg Knife bevel (OK) -->
          <rect x="180" y="30" width="166" height="114" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="263" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#15803d">○ 30°ナイフエッジ＋艶消し</text>
          <polygon points="194,54 274,54 252,76 194,76" fill="#0f172a"/>
          <text x="228" y="68" text-anchor="middle" font-size="6.8" fill="#e2e8f0">真直度 ±3μm</text>
          <!-- Clean slit width 1.3mm -->
          <line x1="274" y1="54" x2="274" y2="118" stroke="#2563eb" stroke-width="1.8" marker-end="url(#a-SH85-blue)"/>
          <line x1="312" y1="54" x2="312" y2="118" stroke="#2563eb" stroke-width="1.8" marker-end="url(#a-SH85-blue)"/>
          <rect x="276" y="78" width="34" height="16" rx="3" fill="#fef3c7" stroke="#f59e0b"/>
          <text x="293" y="89" text-anchor="middle" font-size="7" font-weight="800" fill="#b45309">1.3mm</text>
          <rect x="194" y="122" width="138" height="8" fill="#1d6d7c"/>
          <text x="263" y="139" text-anchor="middle" font-size="6.8" fill="#15803d" font-weight="700">1/8000s F1.2 でも高コントラスト</text>
        `,caption:"スリット先端を30°ナイフエッジ化＆艶消し処理し、幅1.3 mm高速露光のかすめ反射を遮断"});case"shutter_arc_shield":return e({code:"SH86",title:"駆動長孔スライド式「遮蔽部材90」",viewTag:"特許機構",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Arc slot + moving fan shield -->
          <rect x="16" y="30" width="184" height="114" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Baseplate arc slot -->
          <path d="M98,42 A50,50 0 0,1 98,132" fill="none" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
          <!-- Fan shield 90 covering entire arc -->
          <path d="M62,87 L110,36 A66,66 0 0,1 110,138 Z" fill="#f59e0b" opacity="0.45" stroke="#b45309" stroke-width="1.5"/>
          <!-- Drive pin -->
          <circle cx="144" cy="87" r="7" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="144" cy="87" r="3" fill="#e2e8f0"/>
          <path d="M138,62 A46,46 0 0,1 138,112" fill="none" stroke="#2563eb" stroke-width="1.6" marker-start="url(#a-SH86-blue)" marker-end="url(#a-SH86-blue)"/>
          <text x="64" y="138" font-size="6.8" fill="#92400e" font-weight="700">扇形スライド遮蔽部材 90</text>
          <!-- Right explanation -->
          <rect x="208" y="30" width="138" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="277" y="45" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">JP6216630B2 (Nidec)</text>
          <text x="277" y="61" text-anchor="middle" font-size="6.8" fill="#dc2626" font-weight="700">駆動室（摩耗粉・油煙）</text>
          <line x1="277" y1="67" x2="277" y2="81" stroke="#dc2626" stroke-width="1.4" marker-end="url(#a-SH86-red)"/>
          ${t(277,90,118,16,"長孔を常時100%密閉遮断","#fef3c7","#d97706","#92400e",6.8)}
          <text x="277" y="114" text-anchor="middle" font-size="6.8" fill="#059669" font-weight="700">撮像面側：完全クリーン</text>
          <text x="277" y="128" text-anchor="middle" font-size="6.5" fill="#475569">慣性増加 &lt; 0.02 g の極薄膜</text>
        `,caption:"駆動ピンと一体移動する扇形遮蔽部材90が円弧長孔を常に塞ぎ、駆動室からのダストを遮断"});case"shutter_flag_tabs":return e({code:"SH87",title:"パンチ抜き光学速度検出フラグ＆自己診断",viewTag:"閉ループ計測",accent:"#e11d48",headerBg:"#fff1f2",body:`
          <!-- Left: 3 flags slicing IR beams -->
          <rect x="16" y="32" width="150" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="30" y="42" width="14" height="90" rx="2" fill="#475569"/>
          ${[54,84,114].map((f,r)=>`
            <rect x="44" y="${f}" width="36" height="11" fill="#0f172a"/>
            <line x1="88" y1="${f+5.5}" x2="122" y2="${f+5.5}" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="3 2"/>
            <rect x="124" y="${f-1}" width="32" height="13" rx="2" fill="#1e293b"/>
            <text x="140" y="${f+8}" text-anchor="middle" font-size="6.5" fill="#fda4af" style="font-family:${i};">PI-${r+1}</text>
          `).join("")}
          <text x="90" y="138" text-anchor="middle" font-size="6.7" fill="#334155">開始・中間・終端 3点フラグ</text>
          <!-- Right: Pulse waveform & feedback -->
          <rect x="174" y="32" width="172" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="260" y="46" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">940nm PI リアルタイム計測</text>
          <path d="M186,82 L208,82 L208,60 L228,60 L228,82 L256,82 L256,60 L276,60 L276,82 L308,82 L308,60 L330,60 L330,82" fill="none" stroke="#e11d48" stroke-width="1.8"/>
          <line x1="208" y1="88" x2="256" y2="88" stroke="#2563eb" stroke-width="1.3" marker-start="url(#a-SH87-blue)" marker-end="url(#a-SH87-blue)"/>
          <text x="232" y="99" text-anchor="middle" font-size="6.7" fill="#1d4ed8" font-weight="700">Δt₁ (±1μs)</text>
          <line x1="256" y1="88" x2="308" y2="88" stroke="#059669" stroke-width="1.3" marker-start="url(#a-SH87-green)" marker-end="url(#a-SH87-green)"/>
          <text x="282" y="99" text-anchor="middle" font-size="6.7" fill="#059669" font-weight="700">Δt₂ (±1μs)</text>
          ${t(260,122,150,16,"次ショットの電磁石OFF時刻を自動補正","#eff6ff","#2563eb","#1d4ed8",6.6)}
        `,caption:"アーム一体フラグが940 nm赤外ビームを切る時刻差から幕速を±1 µs実測し経年ズレを自動補正"});case"shutter_split_trans":return e({code:"SH88",title:"主羽根／補助羽根 独立2系統スプリング伝達",viewTag:"特許機構",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Coaxial shaft splitting two drive paths -->
          <rect x="16" y="34" width="328" height="108" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <circle cx="64" cy="88" r="22" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
          <circle cx="64" cy="88" r="9" fill="#64748b"/>
          <text x="64" y="124" text-anchor="middle" font-size="6.8" font-weight="700" fill="#334155">同軸デュアル駆動軸</text>
          <!-- Path 1: Master Slit Blade -->
          <line x1="86" y1="74" x2="128" y2="56" stroke="#2563eb" stroke-width="2" marker-end="url(#a-SH88-blue)"/>
          <rect x="132" y="42" width="90" height="28" rx="4" fill="#dbeafe" stroke="#2563eb"/>
          <text x="177" y="54" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1d4ed8">主バネ k₁ ＋ 主レバー</text>
          <text x="177" y="64" text-anchor="middle" font-size="6.4" fill="#1e40af">超低慣性・無振動加速</text>
          <line x1="222" y1="56" x2="246" y2="56" stroke="#2563eb" stroke-width="1.8" marker-end="url(#a-SH88-blue)"/>
          ${t(292,56,86,22,"先頭スリット羽根 #1","#1e293b","#0f172a","#f8fafc",6.8)}
          <!-- Path 2: Aux Cover Blades -->
          <line x1="86" y1="102" x2="128" y2="116" stroke="#d97706" stroke-width="2" marker-end="url(#a-SH88-amber)"/>
          <rect x="132" y="100" width="90" height="28" rx="4" fill="#fef3c7" stroke="#d97706"/>
          <text x="177" y="112" text-anchor="middle" font-size="7.2" font-weight="700" fill="#92400e">補助バネ k₂ ＋ 補助腕</text>
          <text x="177" y="122" text-anchor="middle" font-size="6.4" fill="#b45309">高トルクで3枚群を駆動</text>
          <line x1="222" y1="114" x2="246" y2="114" stroke="#d97706" stroke-width="1.8" marker-end="url(#a-SH88-amber)"/>
          ${t(292,114,86,22,"遮光羽根群 #2–#4","#475569","#334155","#ffffff",6.8)}
          <text x="180" y="88" text-anchor="middle" font-size="6.8" font-weight="700" fill="#059669">ω₁ = √(k₁/I₁) ≈ ω₂ = √(k₂/I₂)  (US4220409A)</text>
        `,caption:"先頭スリット羽根と後続3枚の動力系を独立バネへ分離し、フラッタ振動と衝撃干渉を遮断"});case"shutter_coax_drivers":return e({code:"SH89",title:"同軸2分割・先幕駆動部材（常時開放シーケンス）",viewTag:"ミラーレス中核",accent:"#ef4444",headerBg:"#fef2f2",body:`
          <!-- 3-step Mirrorless Normally-Open sequence -->
          <rect x="14" y="32" width="102" height="110" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="65" y="45" text-anchor="middle" font-size="7.2" font-weight="700" fill="#15803d">① ライブビュー待機</text>
          <circle cx="65" cy="82" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="1.6"/>
          <circle cx="65" cy="82" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
          <text x="65" y="114" text-anchor="middle" font-size="6.6" fill="#334155">部材1=全開ロック</text>
          <text x="65" y="124" text-anchor="middle" font-size="6.6" fill="#15803d" font-weight="700">通電 0 mW!</text>

          <line x1="118" y1="86" x2="128" y2="86" stroke="#475569" stroke-width="1.5" marker-end="url(#a-SH89-slate)"/>

          <rect x="130" y="32" width="102" height="110" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="181" y="45" text-anchor="middle" font-size="7.2" font-weight="700" fill="#b45309">② レリーズ直前閉鎖</text>
          <circle cx="181" cy="82" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="1.6"/>
          <rect x="176" y="61" width="10" height="8" rx="1" fill="#eab308"/>
          <text x="181" y="114" text-anchor="middle" font-size="6.6" fill="#334155">セットばねで閉鎖し</text>
          <text x="181" y="124" text-anchor="middle" font-size="6.6" fill="#b45309" font-weight="700">部材1＋部材2 係合</text>

          <line x1="234" y1="86" x2="244" y2="86" stroke="#475569" stroke-width="1.5" marker-end="url(#a-SH89-slate)"/>

          <rect x="246" y="32" width="100" height="110" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="296" y="45" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1d4ed8">③ 高速スリット露光</text>
          <circle cx="296" cy="82" r="18" fill="#2563eb" opacity="0.22" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M286,70 A16,16 0 0,1 308,92" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH89-red)"/>
          <text x="296" y="114" text-anchor="middle" font-size="6.6" fill="#334155">一体となり2.2msで</text>
          <text x="296" y="124" text-anchor="middle" font-size="6.6" fill="#1d4ed8" font-weight="700">超高速オープン走行</text>
        `,caption:"同一支軸上の第一・第二回動部材が待機時分離＆露光時合体し、無電力常時開放を実現"});case"shutter_no_lock_lever":return e({code:"SH90",title:"先幕係止ロックレバー＆単方向切替電磁石",viewTag:"特許機構",accent:"#f97316",headerBg:"#fff7ed",body:`
          <!-- Switching mechanism US20160109782A1 -->
          <rect x="16" y="32" width="186" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Electromagnet -->
          <rect x="134" y="46" width="54" height="44" rx="4" fill="#c2410c" stroke="#7c2d12"/>
          <text x="161" y="66" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">単方向</text>
          <text x="161" y="77" text-anchor="middle" font-size="7" font-weight="700" fill="#fed7aa">切替コイル</text>
          <!-- Pivoting locking lever -->
          <path d="M36,96 L96,96 L96,58 L112,58 L112,110 L36,110 Z" fill="#94a3b8" stroke="#334155"/>
          <circle cx="104" cy="103" r="4.5" fill="#eab308" stroke="#334155"/>
          <rect x="112" y="58" width="12" height="18" fill="#2563eb"/>
          <text x="118" y="54" text-anchor="middle" font-size="6.2" fill="#1d4ed8" font-weight="700">PM</text>
          <circle cx="44" cy="84" r="7" fill="#ef4444"/>
          <text x="44" y="86.5" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">爪</text>
          <text x="90" y="132" text-anchor="middle" font-size="6.7" fill="#334155">係止部材（ロック／解除）</text>
          <!-- Right table -->
          <rect x="210" y="32" width="136" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="278" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">US20160109782A1</text>
          ${t(278,66,120,18,"通電 OFF → 吸着ロック (NO)","#fef3c7","#d97706","#92400e",6.6)}
          ${t(278,92,120,18,"単極 ON → 反発解除 (NC)","#dbeafe","#2563eb","#1d4ed8",6.6)}
          <text x="278" y="119" text-anchor="middle" font-size="6.6" fill="#059669" font-weight="700">双方向Hブリッジ不要</text>
          <text x="278" y="131" text-anchor="middle" font-size="6.5" fill="#475569">小型・低コスト・待機0mW</text>
        `,caption:"単方向通電ON/OFFだけで常時開放(NO)と常時閉鎖(NC)を切り替える省電力ラッチ機構"});case"shutter_set_spring":return e({code:"SH91",title:"先幕リセット用セットばね＆偏心アンカーピン",viewTag:"張力調整",accent:"#ca8a04",headerBg:"#fefce8",body:`
          <!-- Torsion spring + eccentric anchor diagram -->
          <rect x="16" y="32" width="176" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <circle cx="72" cy="86" r="24" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="14 3"/>
          <circle cx="72" cy="86" r="11" fill="#e2e8f0" stroke="#475569"/>
          <!-- Spring legs -->
          <line x1="72" y1="62" x2="148" y2="62" stroke="#d97706" stroke-width="2.6"/>
          <line x1="72" y1="110" x2="128" y2="124" stroke="#d97706" stroke-width="2.6"/>
          <!-- Eccentric pin -->
          <circle cx="152" cy="66" r="14" fill="#fef08a" stroke="#a16207" stroke-width="1.5"/>
          <circle cx="157" cy="61" r="5" fill="#475569"/>
          <text x="152" y="92" text-anchor="middle" font-size="6.7" font-weight="700" fill="#92400e">偏心調整ピン</text>
          <text x="72" y="132" text-anchor="middle" font-size="6.7" fill="#334155">セットばね (閉鎖付勢)</text>
          <!-- Right timing benefit -->
          <rect x="200" y="32" width="146" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="273" y="47" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">レリーズラグ短縮調整</text>
          <text x="273" y="65" text-anchor="middle" font-size="6.8" fill="#334155">偏心角 Δθ_ecc で</text>
          <text x="273" y="77" text-anchor="middle" font-size="7.2" font-weight="700" fill="#b45309">τ = k · (θ₀ + Δθ_ecc)</text>
          <text x="273" y="94" text-anchor="middle" font-size="6.7" fill="#334155">ライブビュー全開 → 事前閉鎖</text>
          ${t(273,118,128,18,"個体差ゼロ・最短閉鎖リセット","#fef3c7","#d97706","#92400e",6.6)}
        `,caption:"ライブビュー全開の先幕を一瞬で閉鎖位置へ戻し、偏心アンカーピンで初期トルクを微調整"});case"shutter_detent_yoke":return e({code:"SH92",title:"無通電保持用「円筒補助ヨーク（ディテント）」",viewTag:"磁気回路",accent:"#4f46e5",headerBg:"#eef2ff",body:`
          <!-- Left: Detent yoke geometry -->
          <rect x="16" y="32" width="160" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <circle cx="96" cy="86" r="38" fill="none" stroke="#475569" stroke-width="8"/>
          <!-- Opposing detent projections 43b, 43c -->
          <rect x="64" y="62" width="10" height="10" transform="rotate(-35 69 67)" fill="#475569"/>
          <rect x="118" y="100" width="10" height="10" transform="rotate(-35 123 105)" fill="#475569"/>
          <!-- PM Rotor -->
          <path d="M96,64 A22,22 0 0,1 96,108 Z" fill="#2563eb"/>
          <path d="M96,64 A22,22 0 0,0 96,108 Z" fill="#ef4444"/>
          <text x="106" y="89" font-size="8" font-weight="800" fill="#fff">N</text>
          <text x="80" y="89" font-size="8" font-weight="800" fill="#fff">S</text>
          <text x="96" y="137" text-anchor="middle" font-size="6.7" fill="#334155">補助ヨーク43＆突起43b/c</text>
          <!-- Right: Bistable potential energy well -->
          <rect x="184" y="32" width="162" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="265" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">双安定磁気ポテンシャル (JP2006-101649A)</text>
          <line x1="196" y1="108" x2="334" y2="108" stroke="#94a3b8"/>
          <path d="M202,68 Q228,118 265,68 Q302,118 328,68" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
          <circle cx="228" cy="93" r="4" fill="#059669"/>
          <circle cx="302" cy="93" r="4" fill="#dc2626"/>
          <text x="228" y="120" text-anchor="middle" font-size="6.8" font-weight="700" fill="#059669">全開安定</text>
          <text x="302" y="120" text-anchor="middle" font-size="6.8" font-weight="700" fill="#dc2626">全閉安定</text>
          ${t(265,134,134,13,"電池抜去後も 0 mW で確実閉鎖","#eef2ff","#4f46e5","#3730a3",6.5)}
        `,caption:"円筒補助ヨークの突起が磁気エネルギーの谷を作り、無通電 0 mW でも全開・全閉を安定保持"});case"shutter_escape_lever":return e({code:"SH93",title:"アクチュエータ保持枠「逃げ孔貫通セクタ」",viewTag:"薄型設計",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Top: Stacked thick (NG) -->
          <rect x="16" y="30" width="328" height="48" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="24" y="42" font-size="7" font-weight="700" fill="#b91c1c">× 従来段積み：Z厚増大 ＋ 片持ち曲げモーメント M = F·Δz 大</text>
          <rect x="34" y="54" width="120" height="14" fill="#475569"/>
          <rect x="154" y="48" width="90" height="8" fill="#2563eb"/>
          <rect x="148" y="45" width="8" height="28" fill="#94a3b8"/>
          <text x="295" y="61" text-anchor="middle" font-size="7" fill="#dc2626" font-weight="700">厚い・軸が傾く</text>
          <!-- Bottom: Escape hole nested (OK) -->
          <rect x="16" y="84" width="328" height="60" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="24" y="96" font-size="7" font-weight="700" fill="#15803d">○ US20130322866A1 逃げ孔貫通ネスト構造（厚み 0.5mm 削減・曲げ半減）</text>
          <rect x="34" y="106" width="106" height="20" fill="#475569"/>
          <rect x="140" y="112" width="100" height="8" fill="#0284c7"/>
          <rect x="140" y="103" width="24" height="6" fill="#475569"/>
          <rect x="140" y="123" width="24" height="6" fill="#475569"/>
          <rect x="134" y="103" width="8" height="26" fill="#94a3b8"/>
          ${t(292,118,92,18,"Δz 半減・薄型高剛性","#dcfce7","#16a34a","#166534",6.8)}
        `,caption:"保持枠に扇形の逃げ孔を開けて駆動レバーを面一貫通させ、薄型化と支軸曲げ低減を同時達成"});case"shutter_asym_cam":return e({code:"SH94",title:"非対称傾斜角チャージカム（先幕＜後幕）",viewTag:"カム曲線",accent:"#e11d48",headerBg:"#fff1f2",body:`
          <!-- Cam lift profile graph vs rotation angle -->
          <rect x="16" y="30" width="218" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="34" y1="126" x2="222" y2="126" stroke="#94a3b8"/>
          <line x1="34" y1="42" x2="34" y2="126" stroke="#94a3b8"/>
          <!-- Leading cam: steep narrow drop -->
          <path d="M36,124 L132,52 L152,124 L218,124" fill="none" stroke="#e11d48" stroke-width="2.2"/>
          <!-- Trailing cam: gentler wider drop -->
          <path d="M36,124 L132,58 L194,124 L218,124" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
          <text x="84" y="72" font-size="6.8" fill="#475569">チャージ昇り</text>
          <text x="145" y="49" font-size="6.8" font-weight="700" fill="#e11d48">先幕 θ₁ (狭)</text>
          <text x="182" y="84" font-size="6.8" font-weight="700" fill="#2563eb">後幕 θ₂ (広)</text>
          <text x="130" y="138" text-anchor="middle" font-size="6.8" fill="#475569">カム回転角 θ (0° → 360°)</text>
          <!-- Right card -->
          <rect x="242" y="30" width="104" height="114" rx="5" fill="#fff1f2" stroke="#fda4af"/>
          <text x="294" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#9f1239">US20110103787A1</text>
          <text x="294" y="66" text-anchor="middle" font-size="7.2" font-weight="800" fill="#e11d48">θ₁ &lt; θ₂</text>
          <text x="294" y="84" text-anchor="middle" font-size="6.6" fill="#334155">先幕：急降下で</text>
          <text x="294" y="94" text-anchor="middle" font-size="6.6" fill="#334155">レリーズラグ最小化</text>
          <text x="294" y="112" text-anchor="middle" font-size="6.6" fill="#1d4ed8">後幕：緩降下で</text>
          <text x="294" y="122" text-anchor="middle" font-size="6.6" fill="#1d4ed8">鉄片着地衝撃低減</text>
        `,caption:"先幕カム傾斜角を後幕より狭く設計し、省電力・最短レリーズラグ・ソフト着地を三立"});case"shutter_slip_clutch":return e({code:"SH95",title:"チャージギア列 過負荷スリップクラッチ",viewTag:"安全機構",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Clutch stack cross section -->
          <rect x="16" y="32" width="184" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="30" y="82" width="154" height="10" fill="#64748b"/>
          <rect x="44" y="54" width="18" height="66" rx="2" fill="#e2e8f0" stroke="#475569"/>
          <rect x="66" y="60" width="8" height="54" fill="#334155"/>
          <rect x="78" y="58" width="14" height="58" rx="2" fill="#94a3b8" stroke="#334155"/>
          <!-- Wave spring -->
          <path d="M98,62 Q106,74 98,87 Q106,100 98,112" fill="none" stroke="#d97706" stroke-width="2.6"/>
          <rect x="118" y="68" width="24" height="38" rx="2" fill="#eab308" stroke="#a16207"/>
          <text x="53" y="48" text-anchor="middle" font-size="6.4" fill="#334155">入力ギア</text>
          <text x="72" y="128" text-anchor="middle" font-size="6.4" fill="#0f172a">摩擦板</text>
          <text x="102" y="48" text-anchor="middle" font-size="6.4" fill="#b45309">波ばね</text>
          <text x="130" y="122" text-anchor="middle" font-size="6.4" fill="#92400e">出力軸</text>
          <!-- Torque window bar -->
          <rect x="208" y="32" width="138" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="277" y="47" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">トルク制限ウィンドウ</text>
          <rect x="220" y="58" width="114" height="18" rx="3" fill="#dcfce7" stroke="#16a34a"/>
          <text x="277" y="70" text-anchor="middle" font-size="6.6" font-weight="700" fill="#166534">通常チャージ T_charge（直結）</text>
          <rect x="220" y="82" width="114" height="18" rx="3" fill="#fef3c7" stroke="#d97706"/>
          <text x="277" y="94" text-anchor="middle" font-size="6.6" font-weight="700" fill="#92400e">スリップ開始 T_slip = μFR</text>
          <rect x="220" y="106" width="114" height="18" rx="3" fill="#fee2e2" stroke="#dc2626"/>
          <text x="277" y="118" text-anchor="middle" font-size="6.6" font-weight="700" fill="#991b1b">歯車破損領域（到達前に逃がす）</text>
        `,caption:"波ワッシャ予圧のフリクション板が異常ロック時だけ空回りし、ギア歯欠けとモータ焼損を防止"});default:return null}}function L(l){switch(l){case"shutter_bronze_bearings":return e({code:"SH96",title:"含油焼結青銅ブッシュ＆PTFEスラスト座金",viewTag:"自己給油",accent:"#b45309",headerBg:"#fffbeb",body:`
          <!-- Porous sintered bronze oil circulation -->
          <rect x="16" y="32" width="166" height="110" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
          <rect x="26" y="54" width="146" height="18" fill="#d97706" opacity="0.75" stroke="#92400e"/>
          ${[38,56,74,92,110,128,146,160].map(f=>`<circle cx="${f}" cy="63" r="2.2" fill="#fef3c7"/>`).join("")}
          <!-- Oil film wedge -->
          <rect x="26" y="72" width="146" height="7" fill="#38bdf8" opacity="0.7"/>
          <rect x="26" y="79" width="146" height="22" fill="#94a3b8" stroke="#475569"/>
          <text x="99" y="48" text-anchor="middle" font-size="6.8" font-weight="700" fill="#92400e">焼結青銅（気孔率 20% 含油）</text>
          <text x="99" y="93" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">高速回転ギア軸 (SUS304)</text>
          <text x="99" y="118" text-anchor="middle" font-size="6.6" fill="#0284c7" font-weight="700">回転時: 毛管滲出 → 停止時: 再吸収</text>
          <text x="99" y="131" text-anchor="middle" font-size="6.5" fill="#475569">余分な油が外へ飛び散らない!</text>
          <!-- Right summary -->
          <rect x="190" y="32" width="156" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="268" y="48" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">オイライト軸受の利点</text>
          ${t(268,68,136,17,"50万回 メンテナンスフリー","#fef3c7","#d97706","#92400e",6.8)}
          ${t(268,92,136,17,"PTFEスラスト座金で軸ガタ静音","#e0f2fe","#0284c7","#0369a1",6.6)}
          ${t(268,116,136,17,"撮像面クリーン・油飛散ゼロ","#dcfce7","#16a34a","#166534",6.8)}
        `,caption:"多孔質焼結青銅のミクロ気孔が油を出し入れ循環させ、無飛散で50万回チャージを支える"});case"shutter_cam_roller":return e({code:"SH97",title:"偏心チャージカム低摩擦カムフォロアローラ",viewTag:"転がり接触",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Cam pushing rolling follower -->
          <rect x="16" y="32" width="180" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <ellipse cx="74" cy="96" rx="34" ry="24" transform="rotate(-22 74 96)" fill="#475569" stroke="#1e293b"/>
          <circle cx="64" cy="100" r="6" fill="#cbd5e1"/>
          <!-- Rolling needle follower -->
          <circle cx="116" cy="70" r="15" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
          <circle cx="116" cy="70" r="7" fill="#e2e8f0" stroke="#334155"/>
          <rect x="116" y="64" width="66" height="12" rx="4" fill="#64748b"/>
          <circle cx="174" cy="70" r="4" fill="#eab308"/>
          <path d="M52,70 A26,26 0 0,1 86,62" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#a-SH97-blue)"/>
          <text x="104" y="133" text-anchor="middle" font-size="6.7" fill="#334155">青銅外輪＋ニードル転がり接触</text>
          <!-- Friction bar comparison -->
          <rect x="204" y="32" width="142" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="275" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">摩擦損失比較 (μ)</text>
          <text x="214" y="68" font-size="6.6" fill="#b91c1c">すべり接触</text>
          <rect x="214" y="72" width="114" height="12" rx="2" fill="#fca5a5" stroke="#dc2626"/>
          <text x="271" y="81" text-anchor="middle" font-size="6.6" font-weight="700" fill="#7f1d1d">μ_s ≈ 0.20</text>
          <text x="214" y="100" font-size="6.6" fill="#15803d" font-weight="700">転がりローラ</text>
          <rect x="214" y="104" width="24" height="12" rx="2" fill="#86efac" stroke="#16a34a"/>
          <text x="276" y="113" font-size="6.8" font-weight="700" fill="#15803d">μ_r ≈ 0.015 (約1/10!)</text>
          <text x="275" y="134" text-anchor="middle" font-size="6.6" fill="#0284c7" font-weight="700">チャージ電流 約30%削減</text>
        `,caption:"高荷重カム接触を「すべり」から「転がり」へ変換し、チャージ電流約30%削減と静音化を実現"});case"shutter_datum_dowels":return e({code:"SH98",title:"H7公差 基準ノックピン（丸ピン＋ダイヤピン）",viewTag:"精密位置決め",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Two-datum kinematic locating schematic -->
          <rect x="16" y="32" width="328" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="34" y="50" width="292" height="58" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
          <!-- Left: Round primary pin (X, Y) -->
          <circle cx="88" cy="79" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <circle cx="88" cy="79" r="12" fill="#94a3b8" stroke="#1e293b"/>
          <text x="88" y="45" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8">① 主基準：丸ピン (X, Y 拘束)</text>
          <!-- Right: Diamond secondary pin (Theta only) -->
          <circle cx="272" cy="79" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <polygon points="272,65 280,79 272,93 264,79" fill="#94a3b8" stroke="#1e293b"/>
          <line x1="252" y1="79" x2="292" y2="79" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2 2"/>
          <text x="272" y="45" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">② 副基準：ダイヤピン (θ のみ拘束)</text>
          <!-- Baseline distance arrow -->
          <line x1="106" y1="79" x2="254" y2="79" stroke="#059669" stroke-width="1.4" marker-start="url(#a-SH98-green)" marker-end="url(#a-SH98-green)"/>
          ${t(180,79,98,16,"L ≈ 48mm → Δθ < 0.05°","#dcfce7","#16a34a","#166534",6.8)}
          <text x="180" y="128" text-anchor="middle" font-size="6.9" fill="#334155">熱膨張でも過拘束歪みゼロ・EFCS画素行と機械幕の完全平行を保証</text>
        `,caption:"丸ピン＋ダイヤピンの2点H7基準により、熱膨張歪みを逃がしつつ角度誤差±0.05°以内で固定"});case"shutter_interlock_sw":return e({code:"SH99",title:"露光完了インターロック安全接点スイッチ",viewTag:"フェイルセーフ",accent:"#ca8a04",headerBg:"#fefce8",body:`
          <!-- Dual verification AND logic + bifurcated leaf switch -->
          <rect x="16" y="34" width="152" height="106" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="24" y="64" width="38" height="44" rx="3" fill="#334155"/>
          <line x1="62" y1="76" x2="144" y2="78" stroke="#eab308" stroke-width="2.4"/>
          <line x1="62" y1="96" x2="144" y2="88" stroke="#d97706" stroke-width="2.4"/>
          <circle cx="136" cy="83" r="4.5" fill="#facc15" stroke="#854d0e"/>
          <line x1="116" y1="46" x2="116" y2="70" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH99-red)"/>
          <text x="116" y="42" text-anchor="middle" font-size="6.7" font-weight="700" fill="#dc2626">後幕完了カム</text>
          <text x="92" y="128" text-anchor="middle" font-size="6.7" fill="#334155">金めっき二股リーフ接点</text>
          <!-- Right: Dual safety AND gate -->
          <rect x="176" y="34" width="170" height="106" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="261" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">二重安全チャージ許可ロジック</text>
          ${t(226,68,86,16,"光学PI: 完了検知","#e0f2fe","#0284c7","#0369a1",6.5)}
          ${t(226,94,86,16,"機械SW: 閉路検知","#fef3c7","#d97706","#92400e",6.5)}
          <line x1="270" y1="68" x2="292" y2="80" stroke="#475569" stroke-width="1.3"/>
          <line x1="270" y1="94" x2="292" y2="82" stroke="#475569" stroke-width="1.3"/>
          <rect x="292" y="70" width="44" height="22" rx="4" fill="#16a34a"/>
          <text x="314" y="84" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fff">AND</text>
          <text x="261" y="120" text-anchor="middle" font-size="6.7" fill="#15803d" font-weight="700">両方一致でチャージ許可</text>
          <text x="261" y="132" text-anchor="middle" font-size="6.5" fill="#dc2626">異常時は即停止→羽根衝突を防止</text>
        `,caption:"光学PIと金接点リーフスイッチの二重AND監視により、電磁石異常時の誤チャージ破壊を防止"});case"shutter_coax_brake":return e({code:"SH100",title:"同軸8点積層「トルク調整フリクションブレーキ」",viewTag:"特許断面",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Coaxial 8-part stack along shaft 1f (JP2010-008647A) -->
          <rect x="14" y="30" width="332" height="114" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Central shaft 1f -->
          <rect x="26" y="79" width="304" height="10" fill="#64748b"/>
          <!-- 4: Brake lever -->
          <rect x="42" y="54" width="16" height="60" rx="2" fill="#1e293b"/>
          <!-- 5: Friction ring -->
          <rect x="64" y="60" width="12" height="48" rx="2" fill="#475569"/>
          <!-- 7: Washer -->
          <rect x="82" y="62" width="8" height="44" fill="#94a3b8"/>
          <!-- 6: Sleeve + 9: Inner spring + 10: Outer spring -->
          <rect x="98" y="68" width="96" height="32" fill="#d97706" opacity="0.35" stroke="#b45309"/>
          <path d="M104,76 L114,92 L124,76 L134,92 L144,76 L154,92 L164,76 L174,92 L184,76" fill="none" stroke="#334155" stroke-width="1.5"/>
          <path d="M102,56 Q116,48 130,56 T158,56 T186,56" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <path d="M102,112 Q116,120 130,112 T158,112 T186,112" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <!-- 8: Leaf spring -->
          <path d="M204,58 Q214,84 204,110" fill="none" stroke="#eab308" stroke-width="3.2"/>
          <!-- 11: Calibration Hex Nut -->
          <rect x="224" y="64" width="22" height="40" rx="3" fill="#eab308" stroke="#854d0e"/>
          <!-- Labels -->
          <text x="50" y="46" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0f172a">④レバー</text>
          <text x="72" y="122" text-anchor="middle" font-size="6.4" font-weight="700" fill="#334155">⑤摩擦環</text>
          <text x="142" y="44" text-anchor="middle" font-size="6.3" font-weight="700" fill="#b45309">⑩外戻しばね・⑥スリーブ・⑨内ばね</text>
          <text x="205" y="122" text-anchor="middle" font-size="6.4" font-weight="700" fill="#a16207">⑧板ばね</text>
          <text x="236" y="48" text-anchor="middle" font-size="6.4" font-weight="700" fill="#854d0e">⑪調整ナット</text>
          ${t(296,84,78,34,"JP2010-008647A","#fef3c7","#d97706","#92400e",6.4)}
          <text x="180" y="137" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0369a1">½mv² の運動エネルギーを摩擦熱へ穏やかに変換＆ナットで制動力を校正</text>
        `,caption:"同軸8部品の加圧ディスクブレーキが3,000 G幕の衝撃を吸収し羽根破断とバウンドを防止"});case"shutter_ortho_buffer":return e({code:"SH101",title:"面外直交たわみ式ギャップ支持緩衝部材",viewTag:"特許機構",accent:"#0d9488",headerBg:"#f0fdfa",body:`
          <!-- Left: Gap-mounted elastomer bending out of plane -->
          <rect x="16" y="32" width="184" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="34" y="96" width="146" height="14" fill="#475569"/>
          <!-- Pillar boss -->
          <rect x="52" y="54" width="16" height="42" fill="#94a3b8" stroke="#334155"/>
          <!-- Gap-mounted buffer flexing orthogonally upward (Z) -->
          <path d="M44,86 C44,64 76,64 76,86 L150,74 C162,72 162,90 150,92 L76,92 Z" fill="#14b8a6" opacity="0.72" stroke="#0f766e" stroke-width="1.5"/>
          <!-- Intentional radial gap arrow -->
          <text x="60" y="48" text-anchor="middle" font-size="6.6" font-weight="700" fill="#dc2626">意図的ギャップ!</text>
          <!-- Impact arrow (horizontal) -> Orthogonal Z flex arrow -->
          <line x1="184" y1="83" x2="162" y2="83" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH101-red)"/>
          <line x1="120" y1="78" x2="120" y2="54" stroke="#0d9488" stroke-width="2" marker-end="url(#a-SH101-cyan)"/>
          <text x="120" y="48" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f766e">Z方向へ直交たわみ</text>
          <text x="108" y="132" text-anchor="middle" font-size="6.6" fill="#334155">JP2016-218101A（緩衝部材73）</text>
          <!-- Right physics -->
          <rect x="208" y="32" width="138" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="277" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">反発激減のメカニズム</text>
          <text x="277" y="66" text-anchor="middle" font-size="6.7" fill="#dc2626">通常圧縮: 跳ね返り大</text>
          <text x="277" y="82" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0f766e">面外せん断: 高ヒステリシス</text>
          ${t(277,106,120,18,"反発係数 e < 0.15 達成","#ccfbf1","#0d9488","#115e59",6.8)}
          <text x="277" y="131" text-anchor="middle" font-size="6.5" fill="#475569">95%以上を1撃で熱散逸</text>
        `,caption:"支柱との意図的ギャップにより衝撃をZ方向たわみへ逃がし、跳ね返り係数0.15未満を達成"});case"shutter_dual_duro":return e({code:"SH102",title:"二層硬度（Shore 35A＋75A）衝撃ストッパー",viewTag:"非線形制動",accent:"#db2777",headerBg:"#fdf2f8",body:`
          <!-- Left: 2-layer cushion stack -->
          <rect x="16" y="32" width="152" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="92" y1="40" x2="92" y2="56" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH102-red)"/>
          <text x="92" y="38" text-anchor="middle" font-size="6.5" fill="#dc2626" font-weight="700">幕衝突</text>
          <!-- Micro ribs + Shore 35A soft layer -->
          ${[42,58,74,90,106,122,138].map(f=>`<circle cx="${f}" cy="64" r="4" fill="#f472b6"/>`).join("")}
          <rect x="34" y="64" width="116" height="18" rx="3" fill="#f9a8d4" stroke="#db2777"/>
          <text x="92" y="76" text-anchor="middle" font-size="6.8" font-weight="700" fill="#831843">表層 Shore 35A（軟質）</text>
          <!-- Shore 75A firm core -->
          <rect x="34" y="84" width="116" height="24" rx="2" fill="#475569" stroke="#1e293b"/>
          <text x="92" y="99" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">内層 Shore 75A（硬質芯）</text>
          <rect x="28" y="108" width="128" height="12" fill="#1e293b"/>
          <text x="92" y="134" text-anchor="middle" font-size="6.6" fill="#475569">二色一体成形ストッパー</text>
          <!-- Right: Progressive force-displacement curve -->
          <rect x="176" y="32" width="170" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="261" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">プログレッシブ剛性 F(x)=k₁x+k₃x³</text>
          <line x1="194" y1="120" x2="334" y2="120" stroke="#94a3b8"/>
          <line x1="194" y1="54" x2="194" y2="120" stroke="#94a3b8"/>
          <path d="M194,120 Q256,118 282,92 T324,56" fill="none" stroke="#db2777" stroke-width="2.4"/>
          <text x="234" y="108" font-size="6.5" fill="#db2777" font-weight="700">① 静音ソフト接触</text>
          <text x="268" y="68" font-size="6.5" fill="#1e293b" font-weight="700">② 0.3mmで確実停止</text>
          <text x="264" y="135" text-anchor="middle" font-size="6.6" fill="#059669" font-weight="700">高周波音ピーク 6–9 dB カット</text>
        `,caption:"軟質Shore 35A表層で高周波打音を消し、硬質Shore 75A芯で0.3 mm内にピタッと停止"});case"shutter_3em_softstop":return e({code:"SH103",title:"3電磁石アクティブ減速ソフトストップ",viewTag:"次世代制動",accent:"#c2410c",headerBg:"#fff7ed",body:`
          <!-- Velocity vs position curve showing active EM braking zone -->
          <rect x="16" y="30" width="212" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="32" y1="124" x2="216" y2="124" stroke="#94a3b8"/>
          <line x1="32" y1="42" x2="32" y2="124" stroke="#94a3b8"/>
          <!-- Active braking zone highlight -->
          <rect x="156" y="42" width="52" height="82" fill="#ffedd5"/>
          <!-- Without EM brake (hard hit) -->
          <path d="M34,122 Q86,52 156,50 L206,50 L208,124" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <!-- With 3-EM soft-stop -->
          <path d="M34,122 Q86,52 156,50 Q186,62 206,96 L208,124" fill="none" stroke="#c2410c" stroke-width="2.4"/>
          <text x="94" y="48" text-anchor="middle" font-size="6.7" fill="#334155">露光区間 (24 mm 等速)</text>
          <text x="182" y="54" text-anchor="middle" font-size="6.5" font-weight="700" fill="#c2410c">逆磁力</text>
          <text x="182" y="64" text-anchor="middle" font-size="6.5" font-weight="700" fill="#c2410c">ブレーキ</text>
          <text x="124" y="137" text-anchor="middle" font-size="6.6" fill="#475569">幕位置 y →（終端 2–3mm で速度半減!）</text>
          <!-- Right impact energy card -->
          <rect x="236" y="30" width="110" height="114" rx="5" fill="#fff7ed" stroke="#fdba74"/>
          <text x="291" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#9a3412">JP2022-039332A</text>
          <text x="291" y="66" text-anchor="middle" font-size="7" fill="#334155">着地速度 0.5× で</text>
          <text x="291" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c">衝撃 −75%!</text>
          <text x="291" y="98" text-anchor="middle" font-size="6.5" fill="#475569">E = ½mv² → ¼E₀</text>
          ${t(291,122,96,16,"高画素微ブレ抑止","#ffedd5","#ea580c","#9a3412",6.7)}
        `,caption:"開口通過直後の終端2–3 mmで第3電磁石が逆制動を掛け、衝突エネルギーを最大75%削減"});case"shutter_float_cradle":return e({code:"SH104",title:"スプリング付勢フローティング免震クレードル",viewTag:"免震構造",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Floating cradle suspended by 3 springs + 2 dampers -->
          <rect x="16" y="30" width="194" height="114" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Outer body frame -->
          <rect x="26" y="38" width="174" height="98" rx="6" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="4 2"/>
          <!-- Floating cradle 120 -->
          <rect x="52" y="54" width="122" height="66" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
          <rect x="74" y="68" width="78" height="38" rx="2" fill="#ffffff" stroke="#94a3b8"/>
          <text x="113" y="90" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">保持部材 120</text>
          <!-- 3 urging springs 402a-c -->
          <path d="M68,38 L68,54 M158,38 L158,54 M113,120 L113,136" stroke="#d97706" stroke-width="3" stroke-dasharray="2 2"/>
          <!-- 2 side dampers 404a-b -->
          <rect x="34" y="74" width="16" height="26" rx="3" fill="#0d9488"/>
          <rect x="176" y="74" width="16" height="26" rx="3" fill="#0d9488"/>
          <text x="113" y="49" text-anchor="middle" font-size="6.4" fill="#b45309" font-weight="700">3点付勢ばね 402a–c</text>
          <!-- Right transmissibility -->
          <rect x="218" y="30" width="128" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">振動伝達遮断特性</text>
          <text x="282" y="64" text-anchor="middle" font-size="6.7" fill="#0d9488" font-weight="700">側方せん断ダンパ 404</text>
          <text x="282" y="80" text-anchor="middle" font-size="6.7" fill="#334155">固有共振 f_n ≈ 100 Hz</text>
          <text x="282" y="94" text-anchor="middle" font-size="6.7" fill="#dc2626">衝撃帯域 1–4 kHz</text>
          ${t(282,118,112,18,"IBISジャイロ干渉ゼロ","#dcfce7","#16a34a","#166534",6.7)}
        `,caption:"3点スプリングと側方ダンパーでユニット全体を浮かせ、ボディ・IBISへの衝撃伝達を遮断"});case"shutter_rebound_latch":return e({code:"SH105",title:"幕端バウンド防止ワンウェイキャッチフック",viewTag:"逆止機構",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- One-way ratchet hook catching arm at end of stroke -->
          <rect x="16" y="32" width="194" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Moving arm arriving -->
          <rect x="28" y="54" width="60" height="16" rx="3" fill="#2563eb"/>
          <text x="58" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">駆動アーム</text>
          <line x1="90" y1="62" x2="122" y2="62" stroke="#2563eb" stroke-width="1.8" marker-end="url(#a-SH105-blue)"/>
          <!-- Ratchet catch hook -->
          <path d="M128,84 L128,50 L150,64 L138,68 L138,98 L178,98 L178,112 L128,112 Z" fill="#475569" stroke="#0f172a"/>
          <circle cx="168" cy="105" r="4.5" fill="#eab308"/>
          <path d="M128,118 Q152,126 176,118" fill="none" stroke="#d97706" stroke-width="2"/>
          <text x="152" y="134" text-anchor="middle" font-size="6.6" fill="#b45309" font-weight="700">BeCu 戻し板ばね</text>
          <!-- Rebound blocked X -->
          <text x="154" y="48" font-size="7" font-weight="800" fill="#dc2626">← 逆行不可!</text>
          <!-- Right effect card -->
          <rect x="218" y="32" width="128" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">バウンドカブリ根絶</text>
          <text x="282" y="68" text-anchor="middle" font-size="6.7" fill="#334155">終端通過で自動ロック</text>
          <text x="282" y="84" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">跳ね返り &lt; 0.05 mm</text>
          <text x="282" y="102" text-anchor="middle" font-size="6.6" fill="#475569">次チャージ初期に</text>
          <text x="282" y="112" text-anchor="middle" font-size="6.6" fill="#475569">カムで無抵抗解除</text>
          ${t(282,130,110,14,"1/8000s 画面端ムラ0","#fef3c7","#d97706","#92400e",6.5)}
        `,caption:"終端到達したアームを一方向フックで即座に捕捉し、跳ね返りによる画面端二重露光を根絶"});case"shutter_viscous_damper":return e({code:"SH106",title:"シリコーン油ロータリ流体ダンパーカプセル",viewTag:"流体減衰",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Cutaway 4-vane fluid rotor -->
          <rect x="16" y="32" width="154" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <circle cx="93" cy="86" r="40" fill="#1e293b"/>
          <circle cx="93" cy="86" r="34" fill="#a5f3fc" stroke="#0891b2" stroke-width="1.5"/>
          <circle cx="93" cy="86" r="10" fill="#64748b" stroke="#0f172a"/>
          ${[0,90,180,270].map(f=>`<rect x="90" y="54" width="6" height="24" rx="1" fill="#d97706" transform="rotate(${f} 93 86)"/>`).join("")}
          <text x="93" y="137" text-anchor="middle" font-size="6.7" font-weight="700" fill="#0e7490">高粘度シリコーン油＋4枚ベーン</text>
          <!-- Velocity-proportional damping graph -->
          <rect x="178" y="32" width="168" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="262" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">速度比例粘性トルク τ = c·ω</text>
          <line x1="196" y1="112" x2="332" y2="112" stroke="#94a3b8"/>
          <line x1="196" y1="54" x2="196" y2="112" stroke="#94a3b8"/>
          <line x1="196" y1="112" x2="322" y2="60" stroke="#0891b2" stroke-width="2.4"/>
          <text x="266" y="76" font-size="6.7" fill="#0e7490" font-weight="700">高速→強ブレーキ</text>
          <text x="206" y="105" font-size="6.5" fill="#059669" font-weight="700">停止直前→無衝撃着地</text>
          ${t(262,129,146,15,"Viton Oリング完全密封・静音モード","#cffafe","#0891b2","#155e75",6.5)}
        `,caption:"シリコーン油のせん断粘性抵抗（τ = c·ω）が金属打音を出さずに滑らかな静音制動を実現"});case"shutter_passive_barrier":return e({code:"SH107",title:"レンズ着脱連動・無電力メカニカル防塵リンク",viewTag:"無電力機構",accent:"#64748b",headerBg:"#f8fafc",body:`
          <!-- Flow: Lens twist 60 deg -> Bayonet cam ring -> Bell crank -> Dust barrier closes -->
          <rect x="14" y="34" width="332" height="106" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="24" y="54" width="76" height="54" rx="5" fill="#eff6ff" stroke="#2563eb"/>
          <text x="62" y="73" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1d4ed8">レンズ取外し</text>
          <text x="62" y="86" text-anchor="middle" font-size="7" fill="#1e40af">約 60° 回転</text>
          <text x="62" y="99" text-anchor="middle" font-size="6.4" fill="#475569">手の回転トルク</text>

          <line x1="100" y1="81" x2="122" y2="81" stroke="#2563eb" stroke-width="1.8" marker-end="url(#a-SH107-blue)"/>

          <rect x="124" y="54" width="90" height="54" rx="5" fill="#fef3c7" stroke="#d97706"/>
          <text x="169" y="73" text-anchor="middle" font-size="7.2" font-weight="700" fill="#92400e">円弧カムリング</text>
          <text x="169" y="86" text-anchor="middle" font-size="7" fill="#b45309">＋ベルクランク</text>
          <text x="169" y="99" text-anchor="middle" font-size="6.4" fill="#78350f">JP2019-234718A</text>

          <line x1="214" y1="81" x2="236" y2="81" stroke="#d97706" stroke-width="1.8" marker-end="url(#a-SH107-amber)"/>

          <rect x="238" y="54" width="98" height="54" rx="5" fill="#dcfce7" stroke="#16a34a"/>
          <text x="287" y="73" text-anchor="middle" font-size="7.2" font-weight="700" fill="#166534">防塵バリア自動閉鎖</text>
          <text x="287" y="87" text-anchor="middle" font-size="7.8" font-weight="800" fill="#15803d">消費電力 0 mW!</text>
          <text x="287" y="99" text-anchor="middle" font-size="6.3" fill="#166534">電池空でも100%防護</text>

          <text x="180" y="128" text-anchor="middle" font-size="6.8" fill="#334155">レンズ再装着で機械的に自動退避（撮影ラグ＆待機電力ゼロ）</text>
        `,caption:"レンズ着脱の回転トルクをそのまま保護幕開閉に伝え、バッテリー残量ゼロでもセンサーを防護"});case"shutter_acoustic_liner":return e({code:"SH108",title:"駆動室3層音響減衰フォーム＆拘束制振ライナー",viewTag:"音響設計",accent:"#334155",headerBg:"#f1f5f9",body:`
          <!-- 3-layer CLD + anechoic pyramid cutaway -->
          <rect x="16" y="32" width="176" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="28" y="114" width="152" height="10" fill="#94a3b8" stroke="#334155"/>
          <text x="104" y="122" text-anchor="middle" font-size="6.2" font-weight="700" fill="#0f172a">① アルミ箔拘束層 (CLD)</text>
          <rect x="28" y="98" width="152" height="16" fill="#334155"/>
          <text x="104" y="109" text-anchor="middle" font-size="6.5" fill="#f8fafc">② ブチル粘弾性制振層</text>
          <rect x="28" y="80" width="152" height="18" fill="#64748b"/>
          <polygon points="32,80 46,60 60,80 74,60 88,80 102,60 116,80 130,60 144,80 158,60 172,80" fill="#1e293b"/>
          <text x="104" y="52" text-anchor="middle" font-size="6.8" font-weight="700" fill="#dc2626">③ マイクロ多孔吸音フォーム（4–10kHz吸収）</text>
          <!-- Right acoustic spectrum -->
          <rect x="200" y="32" width="146" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="273" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">シャッター音スペクトル改善</text>
          <line x1="212" y1="114" x2="336" y2="114" stroke="#94a3b8"/>
          <!-- Raw harsh peak -->
          <path d="M214,108 Q242,74 274,60 T330,94" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <!-- Damped pleasant sound -->
          <path d="M214,108 Q242,84 274,94 T330,110" fill="none" stroke="#059669" stroke-width="2.2"/>
          <text x="292" y="64" font-size="6.4" fill="#64748b">無対策(金属音)</text>
          <text x="292" y="86" font-size="6.6" fill="#059669" font-weight="700">−5 dBA 調律</text>
          ${t(273,130,128,14,"低く締まった高級シャッター音","#dcfce7","#16a34a","#166534",6.5)}
        `,caption:"アルミ拘束制振＋ブチル層＋多孔フォームの3層構造が金属反響を吸い、音質を高級機らしく調律"});case"shutter_unconn_stator":return e({code:"SH109",title:"独立2巻線・非接続ステータ電磁アクチュエータ",viewTag:"特許磁気回路",accent:"#ea580c",headerBg:"#fff7ed",body:`
          <!-- Laminated H-stator with 2 electrically isolated coils -->
          <rect x="16" y="32" width="194" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- H-core laminated -->
          <path d="M48,46 L176,46 L176,66 L124,66 L124,104 L176,104 L176,124 L48,124 L48,104 L100,104 L100,66 L48,66 Z" fill="#64748b" stroke="#334155"/>
          <!-- Coil 1 (upper) -->
          <rect x="74" y="42" width="76" height="28" rx="4" fill="#ea580c" stroke="#9a3412"/>
          <text x="112" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">第1コイル (独立回路A)</text>
          <!-- Coil 2 (lower) -->
          <rect x="74" y="100" width="76" height="28" rx="4" fill="#2563eb" stroke="#1e40af"/>
          <text x="112" y="117" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">第2コイル (独立回路B)</text>
          <text x="112" y="88" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f172a">完全非接続・5層積層コア</text>
          <!-- Right panel -->
          <rect x="218" y="32" width="128" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="47" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f172a">JP2015-111219A</text>
          <text x="282" y="65" text-anchor="middle" font-size="6.7" fill="#ea580c" font-weight="700">逆起電力の回り込みゼロ</text>
          <text x="282" y="81" text-anchor="middle" font-size="6.6" fill="#334155">薄板5層積層で</text>
          <text x="282" y="93" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0284c7">渦電流損 P ∝ t² を激減</text>
          ${t(282,120,114,18,"露出バラツキ極小化","#ffedd5","#ea580c","#9a3412",6.8)}
        `,caption:"積層ステータに電気的絶縁された独立2コイルを巻き、逆起電力干渉と渦電流遅延を同時抑止"});case"shutter_demag_mosfet":return e({code:"SH110",title:"磁束キャンセル＆逆通電消磁(デマグ)MOSFET段",viewTag:"波形・磁気",accent:"#16a34a",headerBg:"#f0fdf4",body:`
          <!-- Current & Flux decay comparison waveform -->
          <rect x="16" y="30" width="206" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="32" y1="96" x2="212" y2="96" stroke="#94a3b8"/>
          <line x1="32" y1="42" x2="32" y2="132" stroke="#94a3b8"/>
          <!-- Normal decay with residual magnetism tail -->
          <path d="M36,56 L104,56 Q128,88 202,90" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="164" y="84" font-size="6.4" fill="#64748b">残留磁気 B_r (遅延)</text>
          <!-- Active reverse-demag pulse -> instant zero -->
          <path d="M36,56 L104,56 L104,124 L124,124 L124,96 L204,96" fill="none" stroke="#16a34a" stroke-width="2.4"/>
          <text x="70" y="51" text-anchor="middle" font-size="6.6" font-weight="700" fill="#15803d">保持通電</text>
          <text x="118" y="137" text-anchor="middle" font-size="6.6" font-weight="700" fill="#dc2626">逆消磁パルス (数μs)</text>
          <!-- Right summary -->
          <rect x="230" y="30" width="116" height="114" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="288" y="46" text-anchor="middle" font-size="7.1" font-weight="700" fill="#166534">TDK 磁束キャンセル</text>
          <text x="288" y="64" text-anchor="middle" font-size="6.6" fill="#334155">Φ_PM − Φ_coil → 0</text>
          <text x="288" y="79" text-anchor="middle" font-size="6.6" fill="#334155">B-Hヒステリシスを</text>
          <text x="288" y="90" text-anchor="middle" font-size="6.6" fill="#334155">強制的に原点へ戻す</text>
          ${t(288,118,102,18,"離脱ジッタ < ±3 μs","#dcfce7","#16a34a","#166534",6.8)}
        `,caption:"OFF直後に数µsの逆励磁パルスを打って残留磁気を瞬時消去し、離脱ジッタ±3 µs以内を達成"});case"shutter_armature_seat":return e({code:"SH111",title:"鉄片円錐セルフ調心座＆マイクロCリング",viewTag:"精密断面",accent:"#64748b",headerBg:"#f8fafc",body:`
          <!-- Gimbaled armature aligning flush against yoke poles -->
          <rect x="16" y="32" width="190" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Yoke face -->
          <rect x="26" y="48" width="24" height="76" rx="2" fill="#475569"/>
          <text x="38" y="88" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">ヨーク</text>
          <!-- Pure iron armature flat against yoke -->
          <rect x="53" y="54" width="14" height="64" rx="2" fill="#94a3b8" stroke="#1e293b"/>
          <!-- Conical seat + Si3N4 gimbal ball + stem + flange + C-ring -->
          <polygon points="67,72 90,64 90,108 67,100" fill="#eab308" stroke="#854d0e"/>
          <circle cx="96" cy="86" r="9" fill="#1e293b"/>
          <rect x="67" y="82" width="102" height="8" fill="#cbd5e1" stroke="#475569"/>
          <rect x="128" y="68" width="10" height="36" rx="2" fill="#64748b"/>
          <rect x="156" y="72" width="6" height="28" fill="#dc2626"/>
          <!-- Self-align tilt arrows -->
          <path d="M58,44 Q68,48 76,54" fill="none" stroke="#2563eb" stroke-width="1.5" marker-start="url(#a-SH111-blue)" marker-end="url(#a-SH111-blue)"/>
          <text x="116" y="47" font-size="6.6" fill="#1d4ed8" font-weight="700">±1.5° 自動首振り密着</text>
          <text x="158" y="114" text-anchor="middle" font-size="6.3" fill="#dc2626" font-weight="700">Cリング</text>
          <text x="132" y="118" text-anchor="middle" font-size="6.2" fill="#334155">規制鍔</text>
          <!-- Right formula -->
          <rect x="214" y="32" width="132" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="280" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">吸着力とギャップ法則</text>
          <text x="280" y="68" text-anchor="middle" font-size="7.8" font-weight="800" fill="#2563eb">F ∝ 1 / g²</text>
          <text x="280" y="86" text-anchor="middle" font-size="6.6" fill="#334155">わずか0.3°の片当たりで</text>
          <text x="280" y="97" text-anchor="middle" font-size="6.6" fill="#dc2626">吸着力半減→幕落ち事故</text>
          ${t(280,122,118,17,"全面密着 g < 0.5 μm 保証","#dcfce7","#16a34a","#166534",6.6)}
        `,caption:"円錐座＋セラミック球面ジンバルが毎回自動首振り密着し、0.5 µm以下の高信頼吸着を維持"});case"shutter_ntc_thermistor":return e({code:"SH112",title:"極寒 −10°C 補償用・駆動室NTCサーミスタ",viewTag:"温度補償",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- NTC curve + Cold-weather compensation flow -->
          <rect x="16" y="30" width="166" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="99" y="44" text-anchor="middle" font-size="7" font-weight="700" fill="#0369a1">NTC抵抗 R(T) vs 温度 T</text>
          <line x1="32" y1="122" x2="168" y2="122" stroke="#94a3b8"/>
          <line x1="32" y1="50" x2="32" y2="122" stroke="#94a3b8"/>
          <path d="M40,56 Q68,104 162,118" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <circle cx="48" cy="68" r="3.5" fill="#2563eb"/>
          <text x="72" y="68" font-size="6.6" font-weight="700" fill="#1d4ed8">−10 °C (高抵抗)</text>
          <circle cx="136" cy="113" r="3.5" fill="#dc2626"/>
          <text x="132" y="106" text-anchor="middle" font-size="6.4" fill="#dc2626">+45 °C</text>
          <text x="100" y="136" text-anchor="middle" font-size="6.5" fill="#475569">±0.3 °C リアルタイム温度検知</text>
          <!-- Right feed-forward compensation -->
          <rect x="190" y="30" width="156" height="114" rx="5" fill="#f0f9ff" stroke="#7dd3fc"/>
          <text x="268" y="46" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">1枚目からの先読み補正</text>
          ${t(268,66,136,16,"① 低温グリース粘性増を予測","#e0f2fe","#0284c7","#0369a1",6.5)}
          ${t(268,88,136,16,"② 銅コイル抵抗 ±20% 補正","#fef3c7","#d97706","#92400e",6.5)}
          ${t(268,110,136,16,"③ 連写ソレノイド過熱監視","#fee2e2","#dc2626","#991b1b",6.5)}
          <text x="268" y="135" text-anchor="middle" font-size="6.6" font-weight="700" fill="#059669">雪山1発目から適正露出!</text>
        `,caption:"駆動室直近のNTCサーミスタが低温粘性増と銅コイル抵抗変動を撮影前に先読み補正"});case"shutter_ir_comparator":return e({code:"SH113",title:"940 nm 赤外PI波形整形シュミットコンパレータ",viewTag:"信号処理",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Noisy slow analog phototransistor wave -->
          <rect x="14" y="32" width="144" height="110" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="86" y="45" text-anchor="middle" font-size="7" font-weight="700" fill="#b91c1c">入力：なまった光電流＋ノイズ</text>
          <line x1="24" y1="74" x2="148" y2="74" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="24" y1="96" x2="148" y2="96" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="134" y="71" font-size="6.2" fill="#1d4ed8">V_TH+</text>
          <text x="134" y="104" font-size="6.2" fill="#b45309">V_TH−</text>
          <path d="M24,116 L44,114 L52,102 L58,107 L66,86 L72,91 L82,66 L90,71 L104,58 L146,58" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <text x="86" y="134" text-anchor="middle" font-size="6.5" fill="#991b1b">単純比較では誤チャタリング!</text>
          <!-- Arrow -->
          <line x1="160" y1="86" x2="184" y2="86" stroke="#059669" stroke-width="2" marker-end="url(#a-SH113-green)"/>
          <!-- Right: Crisp Schmitt digital edge -->
          <rect x="188" y="32" width="158" height="110" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="267" y="45" text-anchor="middle" font-size="7" font-weight="700" fill="#15803d">出力：10 ns 超急峻デジタル矩形波</text>
          <path d="M200,114 L256,114 L256,58 L334,58" fill="none" stroke="#059669" stroke-width="2.5"/>
          <circle cx="256" cy="86" r="4" fill="#059669"/>
          ${t(267,130,140,15,"ヒステリシス窓 ΔV で誤検知ゼロ","#dcfce7","#16a34a","#166534",6.5)}
        `,caption:"ヒステリシス幅を持つシュミットコンパレータがノイズを弾き、10 ns精度のエッジを生成"});default:return null}}function _(l){switch(l){case"shutter_boost_caps":return e({code:"SH114",title:"1/400s デュアル駆動・超低ESRブースト容量バンク",viewTag:"パルス電源",accent:"#ca8a04",headerBg:"#fefce8",body:`
          <!-- Power delivery reservoir schematic -->
          <rect x="14" y="34" width="332" height="106" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="24" y="60" width="66" height="48" rx="4" fill="#f1f5f9" stroke="#64748b"/>
          <text x="57" y="81" text-anchor="middle" font-size="7" font-weight="700" fill="#334155">本体バッテリ</text>
          <text x="57" y="94" text-anchor="middle" font-size="6.4" fill="#64748b">定常充電</text>
          <line x1="90" y1="84" x2="116" y2="84" stroke="#64748b" stroke-width="1.6" marker-end="url(#a-SH114-slate)"/>
          <!-- Local Polymer Tantalum + MLCC Bank -->
          <rect x="118" y="46" width="110" height="76" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <text x="173" y="60" text-anchor="middle" font-size="7.1" font-weight="800" fill="#92400e">ローカル電力貯水池</text>
          <rect x="128" y="68" width="42" height="20" rx="2" fill="#eab308" stroke="#854d0e"/>
          <text x="149" y="81" text-anchor="middle" font-size="6.4" font-weight="700" fill="#422006">100μF×2</text>
          <rect x="176" y="68" width="42" height="20" rx="2" fill="#cbd5e1" stroke="#475569"/>
          <text x="197" y="81" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0f172a">MLCC×4</text>
          <text x="173" y="106" text-anchor="middle" font-size="6.8" font-weight="700" fill="#b45309">合成 ESR &lt; 25 mΩ</text>
          <!-- High current surge arrow -->
          <line x1="228" y1="84" x2="258" y2="84" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a-SH114-red)"/>
          <text x="243" y="74" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">3–5 A!</text>
          <rect x="260" y="56" width="76" height="56" rx="5" fill="#eff6ff" stroke="#2563eb"/>
          <text x="298" y="76" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1d4ed8">電磁ブースタ</text>
          <text x="298" y="89" text-anchor="middle" font-size="6.8" fill="#1e40af">2ms ターボ加速</text>
          <text x="298" y="102" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0284c7">1/400s 同調!</text>
        `,caption:"超低ESRタンタル＋MLCCがシャッター直近で3–5 Aの瞬間電流を供給し電圧降下を遮断"});case"shutter_emi_pifilter":return e({code:"SH115",title:"チャージモータEMI π型フィルタ＆PTCヒューズ",viewTag:"EMC保護回路",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Pi-filter + PTC circuit diagram -->
          <rect x="14" y="32" width="332" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <!-- Motor RF source -->
          <circle cx="48" cy="78" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="48" y="76" text-anchor="middle" font-size="7" font-weight="700" fill="#991b1b">モータ</text>
          <text x="48" y="87" text-anchor="middle" font-size="6" fill="#dc2626">ブラシRF</text>
          <!-- Series PTC + Ferrite beads -->
          <line x1="66" y1="78" x2="90" y2="78" stroke="#334155" stroke-width="1.8"/>
          <rect x="90" y="68" width="42" height="20" rx="3" fill="#dbeafe" stroke="#2563eb"/>
          <text x="111" y="81" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1d4ed8">PTC保護</text>
          <line x1="132" y1="78" x2="160" y2="78" stroke="#334155" stroke-width="1.8"/>
          <!-- Shunt C1 -->
          <line x1="146" y1="78" x2="146" y2="112" stroke="#0284c7" stroke-width="1.6"/>
          <text x="146" y="123" text-anchor="middle" font-size="6.5" fill="#0284c7" font-weight="700">C1→GND</text>
          <!-- Ferrite L -->
          <rect x="160" y="68" width="52" height="20" rx="3" fill="#334155"/>
          <text x="186" y="81" text-anchor="middle" font-size="6.7" font-weight="700" fill="#fff">フェライトL</text>
          <line x1="212" y1="78" x2="246" y2="78" stroke="#334155" stroke-width="1.8"/>
          <!-- Shunt C2 -->
          <line x1="228" y1="78" x2="228" y2="112" stroke="#0284c7" stroke-width="1.6"/>
          <text x="228" y="123" text-anchor="middle" font-size="6.5" fill="#0284c7" font-weight="700">C2→GND</text>
          <!-- Clean CMOS rail -->
          <rect x="248" y="56" width="88" height="44" rx="5" fill="#dcfce7" stroke="#16a34a"/>
          <text x="292" y="74" text-anchor="middle" font-size="7" font-weight="700" fill="#166534">クリーン電源網</text>
          <text x="292" y="88" text-anchor="middle" font-size="6.8" font-weight="800" fill="#15803d">RF −40 dB 遮断</text>
          ${t(180,46,180,14,"10–300 MHz 横縞ノイズ抑止 ＋ 自動復帰ヒューズ","#eff6ff","#2563eb","#1e40af",6.5)}
        `,caption:"フェライト＋MLCCのπ型フィルタがブラシ放電RFを−40 dB遮断し、PTCが拘束焼損を防止"});case"shutter_tape_631s":return e({code:"SH116",title:"Sony OEM 遮光テープ(631S #25)＆Ni-Cuシールド",viewTag:"純正実装",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Layered tape + EMI foil + FPC cross section -->
          <rect x="16" y="32" width="206" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="28" y="46" width="182" height="18" rx="2" fill="#0f172a"/>
          <text x="119" y="58" text-anchor="middle" font-size="7" font-weight="700" fill="#f8fafc">① Ref.468 遮光テープ 631S #25 (黒)</text>
          <rect x="28" y="68" width="182" height="18" rx="2" fill="#94a3b8" stroke="#475569"/>
          <text x="119" y="80" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">② Ni-Cu 導電EMIシールド箔 (&gt;50dB)</text>
          <rect x="28" y="90" width="182" height="18" rx="2" fill="#d97706"/>
          <text x="119" y="102" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">③ シャッター駆動 FPC ケーブル</text>
          <rect x="28" y="112" width="182" height="18" rx="2" fill="#475569"/>
          <text x="119" y="124" text-anchor="middle" font-size="7" fill="#e2e8f0">④ マグネシウム筐体 GND (BeCu接地)</text>
          <!-- Right OEM box -->
          <rect x="230" y="32" width="116" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="288" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f172a">ILCE-7M4 純正Ref</text>
          <text x="288" y="66" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0284c7">750000493</text>
          <text x="288" y="78" text-anchor="middle" font-size="6.5" fill="#475569">TAPE 631S #25 7mm</text>
          ${t(288,102,102,16,"光漏れ導光路を遮断","#1e293b","#0f172a","#ffffff",6.4)}
          ${t(288,124,102,16,"ソレノイドEMI封止","#e0f2fe","#0284c7","#0369a1",6.4)}
        `,caption:"Sony純正遮光テープ631S #25とNi-Cu導電箔でFPCからの漏光とソレノイドEMIを同時遮断"});case"shutter_amr_angle":return e({code:"SH117",title:"AMR磁気角度リニアエンコーダ（連続軌道追跡）",viewTag:"磁気センシング",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: Rotating 2-pole magnet over AMR Wheatstone bridge -->
          <rect x="16" y="32" width="154" height="110" rx="5" fill="#f5f3ff" stroke="#c4b5fd"/>
          <path d="M52,58 L93,58 L93,74 L52,74 Z" fill="#2563eb"/>
          <path d="M93,58 L134,58 L134,74 L93,74 Z" fill="#ef4444"/>
          <text x="72" y="69" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">N</text>
          <text x="114" y="69" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">S</text>
          <text x="93" y="49" text-anchor="middle" font-size="6.8" font-weight="700" fill="#5b21b6">駆動軸 N52 磁石</text>
          <text x="93" y="87" text-anchor="middle" font-size="6.5" fill="#64748b">非接触 0.8 mm ギャップ</text>
          <rect x="52" y="96" width="82" height="24" rx="4" fill="#1e293b" stroke="#7c3aed" stroke-width="1.4"/>
          <text x="93" y="111" text-anchor="middle" font-size="7" font-weight="700" fill="#ddd6fe">AMR 角度IC</text>
          <text x="93" y="134" text-anchor="middle" font-size="6.6" fill="#5b21b6">分解能 0.05° / 遅延 &lt; 2μs</text>
          <!-- Right: sin(2θ) / cos(2θ) continuous waveforms -->
          <rect x="178" y="32" width="168" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="262" y="46" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f172a">θ(t) = ½ atan2(V_sin, V_cos)</text>
          <line x1="190" y1="84" x2="336" y2="84" stroke="#cbd5e1"/>
          <path d="M192,84 Q214,52 236,84 T280,84 T324,84" fill="none" stroke="#7c3aed" stroke-width="2"/>
          <path d="M192,62 Q214,84 236,106 T280,62 T324,106" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="220" y="59" font-size="6.5" fill="#7c3aed" font-weight="700">sin(2θ)</text>
          <text x="296" y="61" font-size="6.5" fill="#0284c7" font-weight="700">cos(2θ)</text>
          ${t(262,126,148,16,"全コース連続計測→アクティブ制動制御","#ede9fe","#7c3aed","#5b21b6",6.4)}
        `,caption:"直交AMRブリッジが駆動軸の回転角θ(t)を0.05°精度で連続追跡し電磁サーボ制御を実現"});case"shutter_xsync_thyristor":return e({code:"SH118",title:"X接点保護・高耐圧フォトカプラ＆サイリスタ絶縁段",viewTag:"高耐圧絶縁",accent:"#e11d48",headerBg:"#fff1f2",body:`
          <!-- Galvanic isolation barrier between X-contact and 250V strobe -->
          <rect x="14" y="32" width="332" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <!-- Camera MCU / X-contact side -->
          <rect x="24" y="54" width="84" height="66" rx="5" fill="#f0fdf4" stroke="#16a34a"/>
          <text x="66" y="72" text-anchor="middle" font-size="7.1" font-weight="700" fill="#15803d">機械 X接点</text>
          <text x="66" y="86" text-anchor="middle" font-size="6.8" fill="#166534">I &lt; 1 mA 微小信号</text>
          <text x="66" y="100" text-anchor="middle" font-size="6.5" font-weight="700" fill="#059669">無火花・半永久寿命</text>
          <!-- Optical Isolation Barrier -->
          <rect x="128" y="48" width="82" height="78" rx="5" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
          <line x1="169" y1="48" x2="169" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="169" y="64" text-anchor="middle" font-size="6.9" font-weight="700" fill="#854d0e">フォトカプラ</text>
          <line x1="146" y1="86" x2="192" y2="86" stroke="#f59e0b" stroke-width="2" marker-end="url(#a-SH118-amber)"/>
          <text x="169" y="104" text-anchor="middle" font-size="6.5" fill="#b91c1c" font-weight="700">沿面絶縁スリット</text>
          <text x="169" y="116" text-anchor="middle" font-size="6.3" fill="#475569">光で電気完全分離</text>
          <!-- High-voltage SCR/IGBT Strobe side -->
          <rect x="230" y="54" width="106" height="66" rx="5" fill="#fff1f2" stroke="#e11d48"/>
          <text x="283" y="72" text-anchor="middle" font-size="7.1" font-weight="700" fill="#9f1239">250V サイリスタ/IGBT</text>
          <text x="283" y="87" text-anchor="middle" font-size="6.8" fill="#be123c">スタジオ大型ストロボ</text>
          <text x="283" y="102" text-anchor="middle" font-size="6.6" font-weight="700" fill="#e11d48">遅延 &lt; 5 μs 高速点火</text>
          <line x1="108" y1="86" x2="126" y2="86" stroke="#16a34a" stroke-width="1.6" marker-end="url(#a-SH118-green)"/>
          <line x1="210" y1="86" x2="228" y2="86" stroke="#e11d48" stroke-width="1.6" marker-end="url(#a-SH118-red)"/>
        `,caption:"X接点に微小電流のみ通し、250 V級ストロボ放電はフォトカプラ＋サイリスタ絶縁段が担当"});case"shutter_jis_metrology":return e({code:"SH119",title:"JIS B 7091 準拠 3点露出ムラ光学検査基準",viewTag:"規格計測",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: 36x24 frame with 3x 0.2mm metrology slits -->
          <rect x="16" y="32" width="144" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="34" y="46" width="108" height="72" rx="3" fill="#1e293b" stroke="#64748b"/>
          ${[62,82,102].map((f,r)=>`
            <rect x="76" y="${f-2}" width="24" height="4" fill="#38bdf8"/>
            <text x="118" y="${f+2.5}" font-size="6.4" fill="#e0f2fe">点${r+1}</text>
          `).join("")}
          <line x1="56" y1="54" x2="56" y2="110" stroke="#facc15" stroke-width="1.5" marker-end="url(#a-SH119-amber)"/>
          <text x="88" y="134" text-anchor="middle" font-size="6.6" font-weight="700" fill="#0369a1">検出器スリット幅 ≤ 0.2 mm</text>
          <!-- Right: JIS B 7091 formula & uniformity check -->
          <rect x="168" y="32" width="178" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="257" y="47" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">JIS B 7091 評価アルゴリズム</text>
          <!-- 3 trapezoidal exposure pulses -->
          ${[64,84,104].map((f,r)=>`
            <text x="180" y="${f+3}" font-size="6.5" fill="#475569">t${r+1}</text>
            <path d="M196,${f+5} L216,${f+5} L222,${f-5} L264,${f-5} L270,${f+5} L294,${f+5}" fill="none" stroke="#0284c7" stroke-width="1.6"/>
            <text x="320" y="${f+3}" text-anchor="middle" font-size="6.4" fill="#0369a1">1±0.5% E₀</text>
          `).join("")}
          ${t(257,128,162,16,"露出ムラ r = log₁₀(t_max / t_min) → QR校正","#e0f2fe","#0284c7","#0369a1",6.4)}
        `,caption:"幅0.2 mmの3点スリットで上・中・下の有効露出時間を実測し、ムラ指標rを工場保証"});case"shutter_oem_heat_top":return e({code:"SH120",title:"Sony OEM 上部放熱プレート (Ref.453: 474824101)",viewTag:"熱設計OEM",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Thermal stack vertical cutaway around mecha crown -->
          <rect x="16" y="32" width="206" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="34" y="42" width="170" height="14" rx="2" fill="#1e293b"/>
          <text x="119" y="52" text-anchor="middle" font-size="6.6" fill="#f8fafc">Ref.454 グラファイトシート TOP A</text>
          <rect x="34" y="60" width="170" height="18" rx="2" fill="#d97706" stroke="#92400e"/>
          <text x="119" y="72" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff">Ref.453 AS HEAT PLATE TOP</text>
          <rect x="52" y="82" width="134" height="14" rx="2" fill="#38bdf8" stroke="#0284c7"/>
          <text x="119" y="92" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0c4a6e">Ref.470 放熱スペーサー TOP</text>
          <rect x="34" y="102" width="170" height="28" rx="3" fill="#475569"/>
          <text x="119" y="119" text-anchor="middle" font-size="7" fill="#fff">Ref.451 メカデバイス（シャッター＆ソレノイド）</text>
          <!-- Heat upward arrows -->
          <line x1="48" y1="100" x2="48" y2="58" stroke="#ef4444" stroke-width="1.8" marker-end="url(#a-SH120-red)"/>
          <line x1="190" y1="100" x2="190" y2="58" stroke="#ef4444" stroke-width="1.8" marker-end="url(#a-SH120-red)"/>
          <!-- Right OEM spec card -->
          <rect x="230" y="32" width="116" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="288" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#92400e">ILCE-7M4 純正構成</text>
          <text x="288" y="66" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f172a">P/N: 474824101</text>
          <text x="288" y="82" text-anchor="middle" font-size="6.6" fill="#334155">連写ソレノイド発熱を</text>
          <text x="288" y="93" text-anchor="middle" font-size="6.6" fill="#334155">ボディ天板へ熱架橋</text>
          ${t(288,120,102,18,"暗電流＆熱膨張抑止","#fef3c7","#d97706","#92400e",6.5)}
        `,caption:"Sony純正Ref.453上部放熱プレートがシャッター駆動部の熱を天板グラファイト側へバイパス"});case"shutter_oem_heat_spacer":return e({code:"SH121",title:"Sony OEM 放熱スペーサー (Ref.470: 503058201)",viewTag:"応力＆熱管理",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Compression limiter + TIM pad cutaway -->
          <rect x="16" y="32" width="194" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="30" y="44" width="166" height="14" fill="#d97706"/>
          <text x="113" y="54" text-anchor="middle" font-size="6.6" font-weight="700" fill="#fff">Ref.453 上部放熱プレート</text>
          <!-- Elastic TIM spacer compressed 20% -->
          <rect x="66" y="58" width="94" height="32" rx="3" fill="#38bdf8" stroke="#0284c7"/>
          <text x="113" y="77" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0c4a6e">弾性TIM (圧縮20%)</text>
          <!-- Twin brass compression limiters -->
          <rect x="42" y="58" width="18" height="32" fill="#eab308" stroke="#854d0e"/>
          <rect x="166" y="58" width="18" height="32" fill="#eab308" stroke="#854d0e"/>
          <rect x="30" y="90" width="166" height="18" fill="#475569"/>
          <text x="113" y="102" text-anchor="middle" font-size="6.6" fill="#fff">シャッター筐体（歪みストレスゼロ!）</text>
          <text x="113" y="126" text-anchor="middle" font-size="6.6" fill="#854d0e" font-weight="700">両端真鍮カラーが潰れ過ぎを機械規制</text>
          <!-- Right summary -->
          <rect x="218" y="32" width="128" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0369a1">P/N: 503058201</text>
          ${t(282,70,114,17,"① 接触熱抵抗 R_th 極小","#e0f2fe","#0284c7","#0369a1",6.5)}
          ${t(282,94,114,17,"② 羽根室 0.15mm 歪み防止","#dcfce7","#16a34a","#166534",6.4)}
          ${t(282,118,114,17,"③ 放熱板の板鳴り遮断","#fef3c7","#d97706","#92400e",6.5)}
        `,caption:"圧縮リミッタ付弾性熱スペーサーが、繊細なシャッター枠を歪ませず放熱板へ熱結合"});case"shutter_oem_graphite_top":return e({code:"SH122",title:"Sony OEM グラファイトシート TOP A (Ref.454)",viewTag:"異方性放熱",accent:"#1e293b",headerBg:"#f1f5f9",body:`
          <!-- Anisotropic lateral heat spreading diagram -->
          <rect x="16" y="32" width="200" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Polyimide sealed PGS sheet -->
          <rect x="26" y="64" width="180" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <rect x="34" y="69" width="164" height="14" rx="2" fill="#1e293b"/>
          <text x="116" y="79" text-anchor="middle" font-size="6.8" font-weight="700" fill="#f8fafc">25μm PGS (k ≈ 1500 W/m·K)</text>
          <!-- Hot spot beneath right side -->
          <rect x="148" y="96" width="44" height="22" rx="3" fill="#ef4444"/>
          <text x="170" y="110" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">熱源</text>
          <!-- Rapid lateral arrows -->
          <line x1="170" y1="95" x2="170" y2="85" stroke="#ef4444" stroke-width="1.8" marker-end="url(#a-SH122-red)"/>
          <line x1="158" y1="54" x2="42" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a-SH122-red)"/>
          <text x="100" y="48" text-anchor="middle" font-size="6.8" font-weight="700" fill="#dc2626">純銅の約4倍で一気に水平拡散!</text>
          <text x="116" y="132" text-anchor="middle" font-size="6.5" fill="#b45309">周囲PET絶縁シールで炭素粉飛散ゼロ</text>
          <!-- Right OEM info -->
          <rect x="224" y="32" width="122" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="285" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f172a">P/N: 500490202</text>
          <text x="285" y="66" text-anchor="middle" font-size="6.7" fill="#334155">面内 k_xy ≈ 1500</text>
          <text x="285" y="80" text-anchor="middle" font-size="6.7" fill="#64748b">厚み k_z ≈ 15 W/m·K</text>
          ${t(285,104,108,16,"ホットスポット均熱化","#fee2e2","#dc2626","#991b1b",6.5)}
          ${t(285,126,108,15,"光軸熱ドリフト抑制","#e0f2fe","#0284c7","#0369a1",6.4)}
        `,caption:"銅の約4倍の水平熱伝導を持つ純正PGSシートが駆動部ホットスポットを瞬時に均熱拡散"});case"shutter_oem_mask_sheet":return e({code:"SH123",title:"Sony OEM 前面開口マスクシート (Ref.566/567)",viewTag:"迷光遮断",accent:"#0f172a",headerBg:"#f1f5f9",body:`
          <!-- Optical cone + matte black aperture mask blocking off-axis rays -->
          <rect x="14" y="30" width="218" height="114" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Matte mask top & bottom -->
          <rect x="110" y="38" width="12" height="32" fill="#0f172a"/>
          <rect x="110" y="104" width="12" height="32" fill="#0f172a"/>
          <rect x="124" y="38" width="5" height="32" fill="#d97706"/>
          <rect x="124" y="104" width="5" height="32" fill="#d97706"/>
          <!-- Valid imaging rays -->
          <line x1="24" y1="87" x2="210" y2="87" stroke="#2563eb" stroke-width="2" marker-end="url(#a-SH123-blue)"/>
          <line x1="24" y1="68" x2="210" y2="74" stroke="#3b82f6" stroke-width="1.4"/>
          <line x1="24" y1="106" x2="210" y2="100" stroke="#3b82f6" stroke-width="1.4"/>
          <!-- Stray oblique light absorbed -->
          <line x1="24" y1="42" x2="109" y2="54" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#a-SH123-red)"/>
          <line x1="24" y1="132" x2="109" y2="120" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#a-SH123-red)"/>
          <rect x="212" y="64" width="10" height="46" fill="#1d6d7c"/>
          <text x="68" y="45" font-size="6.5" fill="#dc2626" font-weight="700">画面外迷光→吸収</text>
          <text x="166" y="60" font-size="6.5" fill="#b45309" font-weight="700">Ref.567 PSA</text>
          <text x="168" y="122" font-size="6.5" fill="#1d6d7c" font-weight="700">36×24 像面</text>
          <!-- Right OEM card -->
          <rect x="240" y="30" width="106" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="293" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">Sony OEM 純正</text>
          <text x="293" y="62" text-anchor="middle" font-size="6.5" fill="#334155">Ref.566: 502816301</text>
          <text x="293" y="74" text-anchor="middle" font-size="6.5" fill="#b45309">Ref.567: 502816401</text>
          <text x="293" y="95" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">R &lt; 0.8%</text>
          ${t(293,122,92,16,"逆光フレア根絶","#1e293b","#0f172a","#ffffff",6.6)}
        `,caption:"Eマウント直後の超艶消しマスクシート＆専用PSAテープが画面外斜め光の反射フレアを吸収"});case"shutter_oem_adjust_washer":return e({code:"SH124",title:"Sony OEM 12段階選別厚み調整シム (Ref.456)",viewTag:"ミクロ校正",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- 12-grade stepped shim bar chart (25 um to 600 um) -->
          <rect x="16" y="30" width="194" height="114" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="113" y="44" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8">IM ADJUST WASHER D（25–600 μm）</text>
          ${[12,18,25,32,40,49,58,68].map((f,r)=>`
            <rect x="${28+r*21}" y="${118-f}" width="15" height="${f}" rx="2" fill="${r<3?"#93c5fd":r<6?"#3b82f6":"#1d4ed8"}"/>
          `).join("")}
          <text x="36" y="132" text-anchor="middle" font-size="6.2" fill="#475569">25μm</text>
          <text x="112" y="132" text-anchor="middle" font-size="6.2" fill="#475569">刻印 10〜60 (12段階)</text>
          <text x="184" y="132" text-anchor="middle" font-size="6.2" fill="#1d4ed8" font-weight="700">600μm</text>
          <!-- Right precision alignment -->
          <rect x="218" y="30" width="128" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">3点レーザー選別</text>
          <text x="282" y="64" text-anchor="middle" font-size="6.6" fill="#334155">455838701〜468772712</text>
          <text x="282" y="82" text-anchor="middle" font-size="7.5" font-weight="800" fill="#2563eb">平行度 ±5 μm</text>
          <text x="282" y="98" text-anchor="middle" font-size="6.5" fill="#475569">F1.2 開放片ボケ根絶</text>
          ${t(282,122,112,16,"フランジ＆d_s 精密規定","#dbeafe","#2563eb","#1e40af",6.5)}
        `,caption:"25–600 µmの12段階純正シムをレーザー実測選別し、平行度±5 µmでF1.2片ボケを根絶"});case"shutter_afe3379_rib":return e({code:"SH125",title:"50万回耐久 AFE-3379 トラス補強骨格＆サブマウント",viewTag:"構造力学",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Truss rib + dual damped sub-mount -->
          <rect x="16" y="32" width="194" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="34" y="54" width="158" height="54" rx="4" fill="none" stroke="#334155" stroke-width="4"/>
          <!-- Triangulated truss struts -->
          <path d="M36,106 L62,56 L88,106 L114,56 L140,106 L166,56 L190,106" fill="none" stroke="#475569" stroke-width="2.4"/>
          <!-- Side damped sub-mounts -->
          <circle cx="26" cy="81" r="8" fill="#0d9488" stroke="#115e59"/>
          <circle cx="200" cy="81" r="8" fill="#0d9488" stroke="#115e59"/>
          <text x="113" y="46" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0f172a">三角形トラス補強リブ（剛性 2×）</text>
          <text x="113" y="128" text-anchor="middle" font-size="6.6" fill="#0f766e" font-weight="700">両端ブチル防振サブマウント支持</text>
          <!-- Right upgrade comparison -->
          <rect x="218" y="32" width="128" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="282" y="48" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">Sony ユニット世代比較</text>
          ${t(282,68,114,17,"AFE-3360: 標準 20万回級","#f1f5f9","#64748b","#334155",6.4)}
          <line x1="282" y1="78" x2="282" y2="88" stroke="#2563eb" stroke-width="1.5" marker-end="url(#a-SH125-blue)"/>
          ${t(282,99,114,19,"AFE-3379: 上位 50万回級","#dbeafe","#2563eb","#1d4ed8",6.5)}
          <text x="282" y="128" text-anchor="middle" font-size="6.7" font-weight="700" fill="#059669">ねじれ共振 &gt; 2.0 kHz</text>
        `,caption:"三角形トラス補強でねじれ剛性を約2倍へ高め、共振周波数2 kHz超と50万回耐久を実現"});case"shutter_micro_fasteners":return e({code:"SH126",title:"極小ねじ(M1.0/1.2)・Eリング＆嫌気性ロック剤",viewTag:"締結工学",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Left: Screw with blue anaerobic thread-locker -->
          <rect x="16" y="32" width="154" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <path d="M58,48 Q93,38 128,48 L128,58 L58,58 Z" fill="#94a3b8" stroke="#334155"/>
          <rect x="82" y="58" width="22" height="54" fill="#cbd5e1" stroke="#475569"/>
          <!-- Blue anaerobic thread locker zone -->
          <rect x="79" y="76" width="28" height="28" rx="2" fill="#2563eb" opacity="0.55" stroke="#1d4ed8"/>
          <text x="93" y="128" text-anchor="middle" font-size="6.7" font-weight="700" fill="#1d4ed8">青色嫌気性ねじロック剤</text>
          <text x="93" y="138" text-anchor="middle" font-size="6.2" fill="#475569">M1.0/M1.2 振動緩みゼロ</text>
          <!-- Right: 3-prong SUS304 E-ring circlip -->
          <rect x="178" y="32" width="168" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="262" y="46" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f172a">SUS304 3爪E形止め輪 (Eリング)</text>
          <path d="M236,68 A26,26 0 1,1 236,104 L244,98 A17,17 0 1,0 244,74 Z" fill="#64748b" stroke="#1e293b"/>
          <circle cx="262" cy="86" r="10" fill="#e2e8f0" stroke="#475569"/>
          <!-- 3 prongs -->
          <rect x="259" y="69" width="6" height="7" fill="#334155"/>
          <rect x="272" y="83" width="7" height="6" fill="#334155"/>
          <rect x="259" y="96" width="6" height="7" fill="#334155"/>
          ${t(262,128,146,15,"50万回 3,000G衝撃でも軸抜けゼロ","#eff6ff","#2563eb","#1e40af",6.5)}
        `,caption:"低アウトガス嫌気性ロック剤と3爪Eリングが、50万回の衝撃振動下での脱落を完全阻止"});case"shutter_ds_bokeh_baffle":return e({code:"SH127",title:"光学距離 d_s 最小化＆F1.2丸ボケ欠け対策",viewTag:"光学効率式",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Ray cone showing F1.2 vignetting when d_s is too large vs minimized -->
          <rect x="14" y="30" width="210" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <!-- Lens exit pupil on left -> sensor on right -->
          <line x1="26" y1="42" x2="206" y2="87" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="26" y1="132" x2="206" y2="87" stroke="#0284c7" stroke-width="1.5"/>
          <polygon points="26,42 206,87 26,132" fill="#38bdf8" opacity="0.14"/>
          <!-- Shutter plane at distance d_s from sensor -->
          <rect x="148" y="38" width="6" height="36" fill="#0f172a"/>
          <rect x="148" y="100" width="6" height="36" fill="#0f172a"/>
          <rect x="206" y="48" width="8" height="78" fill="#1d6d7c"/>
          <!-- d_s bracket -->
          <line x1="155" y1="128" x2="204" y2="128" stroke="#dc2626" stroke-width="1.6" marker-start="url(#a-SH127-red)" marker-end="url(#a-SH127-red)"/>
          <text x="180" y="124" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">d_s (最小化)</text>
          <text x="136" y="89" text-anchor="end" font-size="6.8" font-weight="700" fill="#0f172a">スリット W</text>
          <text x="48" y="89" font-size="7" font-weight="700" fill="#0369a1">F1.2 大口径光錐</text>
          <!-- Right JOSA efficiency formula & bokeh shape -->
          <rect x="232" y="30" width="114" height="114" rx="5" fill="#ecfeff" stroke="#67e8f9"/>
          <text x="289" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#155e75">JOSA 光学効率式</text>
          <text x="289" y="64" text-anchor="middle" font-size="7.6" font-weight="800" fill="#0e7490">η = W / (W + d_s/A)</text>
          <!-- Bokeh comparison -->
          <path d="M250,94 A12,12 0 1,1 274,94 L274,98 L250,98 Z" fill="#fca5a5" stroke="#dc2626"/>
          <text x="262" y="110" text-anchor="middle" font-size="6.2" fill="#dc2626">d_s大:欠け</text>
          <circle cx="316" cy="92" r="12" fill="#86efac" stroke="#16a34a"/>
          <text x="316" y="110" text-anchor="middle" font-size="6.2" fill="#15803d" font-weight="700">d_s小:真円</text>
          ${t(289,130,100,14,"ナイフエッジ薄肉化","#cffafe","#0891b2","#155e75",6.4)}
        `,caption:"シャッター〜像面距離d_sを0.1 mm単位で詰め、F1.2高速露光時の光学効率と真円ボケを守る"});case"shutter_stub_shafts":return e({code:"SH128",title:"精密旋削SUS304／真鍮チャージ歯車支軸ピン",viewTag:"歯車軸設計",accent:"#64748b",headerBg:"#f8fafc",body:`
          <!-- Cross section of press-fit stub shaft with oil groove -->
          <rect x="16" y="32" width="180" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="28" y="96" width="156" height="18" fill="#475569"/>
          <!-- Brass press-fit collar -->
          <rect x="74" y="88" width="64" height="26" rx="2" fill="#eab308" stroke="#854d0e"/>
          <!-- Precision SUS304 h6 journal shaft -->
          <rect x="92" y="44" width="28" height="68" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <!-- Micro oil retention groove -->
          <rect x="90" y="64" width="32" height="5" fill="#0284c7"/>
          <text x="150" y="69" font-size="6.4" font-weight="700" fill="#0284c7">油溜まり溝</text>
          <text x="106" y="130" text-anchor="middle" font-size="6.7" fill="#334155">JIS h6 (±4μm) 鏡面ジャーナル軸</text>
          <!-- Right gear center distance card -->
          <rect x="204" y="32" width="142" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="275" y="48" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">中心距離精度 Δa ≤ ±5 μm</text>
          <circle cx="250" cy="82" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2"/>
          <circle cx="294" cy="82" r="24" fill="#e2e8f0" stroke="#475569" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="250" y1="82" x2="294" y2="82" stroke="#2563eb" stroke-width="1.5" marker-start="url(#a-SH128-blue)" marker-end="url(#a-SH128-blue)"/>
          ${t(275,124,126,16,"適正バックラッシュ・ギア鳴き0","#eff6ff","#2563eb","#1e40af",6.4)}
        `,caption:"スイス自動盤削り出しh6支軸と圧入カラーで中心距離±5 µmを保ち、静かで高寿命な減速を実現"});case"shutter_gs_sync_bus":return e({code:"SH129",title:"メカ／EFCS／グローバルシャッター統合同期バス",viewTag:"時間調停",accent:"#4f46e5",headerBg:"#eef2ff",body:`
          <!-- Nonlinear EFCS row-reset curve matching mechanical rear curtain -->
          <rect x="16" y="30" width="204" height="114" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="32" y1="124" x2="208" y2="124" stroke="#94a3b8"/>
          <line x1="32" y1="44" x2="32" y2="124" stroke="#94a3b8"/>
          <!-- Electronic front curtain nonlinear curve -->
          <path d="M44,50 C76,52 104,116 138,120" fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="4 2"/>
          <!-- Mechanical rear curtain curve -->
          <path d="M98,50 C130,52 158,116 192,120" fill="none" stroke="#1e293b" stroke-width="2.4"/>
          <line x1="84" y1="74" x2="138" y2="74" stroke="#f59e0b" stroke-width="1.8" marker-start="url(#a-SH129-amber)" marker-end="url(#a-SH129-amber)"/>
          <text x="111" y="69" text-anchor="middle" font-size="6.7" font-weight="800" fill="#b45309">t_exp 一定!</text>
          <text x="58" y="96" font-size="6.5" font-weight="700" fill="#4f46e5">電子先幕(非等速)</text>
          <text x="176" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0f172a">機械後幕</text>
          <text x="120" y="137" text-anchor="middle" font-size="6.5" fill="#475569">48 MHz 水晶 (21 ns 分解能) 行別同期</text>
          <!-- Right hybrid architecture -->
          <rect x="228" y="30" width="118" height="114" rx="5" fill="#eef2ff" stroke="#a5b4fc"/>
          <text x="287" y="46" text-anchor="middle" font-size="7" font-weight="700" fill="#3730a3">3方式 統合調停</text>
          ${t(287,67,104,16,"① メカ前後幕 (F1.2)","#ffffff","#475569","#0f172a",6.4)}
          ${t(287,90,104,16,"② EFCS 非線形行同期","#dbeafe","#2563eb","#1d4ed8",6.4)}
          ${t(287,113,104,16,"③ GS 1/80000s全速同調","#ede9fe","#7c3aed","#5b21b6",6.3)}
          <text x="287" y="136" text-anchor="middle" font-size="6.3" fill="#4338ca">差動LVDS 4レーン同期</text>
        `,caption:"48 MHz水晶基準バスが物理後幕の非線形軌道へCMOS電子先幕とGS露光をナノ秒級同期"});case"shutter_thick_shield_cmp":return e({code:"SH130",title:"メカシャッターレス専用・厚肉センサー保護シールド比較",viewTag:"次世代比較",accent:"#0f766e",headerBg:"#f0fdfa",body:`
          <!-- Left: Ultra-thin 0.05mm exposure curtain -->
          <rect x="14" y="32" width="156" height="110" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="92" y="46" text-anchor="middle" font-size="7.1" font-weight="700" fill="#334155">高速露光メカ幕 (α7 IV等)</text>
          <rect x="34" y="66" width="116" height="5" fill="#1e293b"/>
          <text x="92" y="84" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">板厚 t = 0.05 mm CFRP</text>
          <text x="92" y="98" text-anchor="middle" font-size="6.6" fill="#475569">時速 40 km・3,000 G 走行</text>
          <text x="92" y="112" text-anchor="middle" font-size="6.5" fill="#dc2626">軽量最優先・接触に繊細</text>
          ${t(92,130,126,14,"剛性基準 D = 1×","#e2e8f0","#64748b","#334155",6.5)}
          <!-- Right: Dedicated thick 0.25mm armored shield (Z9/Z8 era) -->
          <rect x="180" y="32" width="166" height="110" rx="5" fill="#f0fdfa" stroke="#5eead4"/>
          <text x="263" y="46" text-anchor="middle" font-size="7.1" font-weight="700" fill="#0f766e">専用厚肉保護シールド (Z9/Z8等)</text>
          <rect x="200" y="59" width="126" height="19" rx="2" fill="#0f766e" stroke="#134e4a"/>
          <rect x="208" y="65" width="110" height="6" rx="1" fill="#99f6e4"/>
          <text x="263" y="91" text-anchor="middle" font-size="7" font-weight="800" fill="#115e59">板厚 t = 0.25 mm (5倍!)</text>
          <text x="263" y="104" text-anchor="middle" font-size="6.6" fill="#0f766e">ステッピング＋送りねじ静粛開閉</text>
          ${t(263,128,142,16,"曲げ剛性 D ∝ t³ = 125倍の堅牢性!","#ccfbf1","#0d9488","#115e59",6.6)}
        `,caption:"板厚5倍（0.25 mm）の専用装甲シールドは曲げ剛性125倍、ステッピング送りねじで確実防塵"});default:return null}}function H(l){switch(l){case"shutter_crank_offset_arms":return e({code:"SH131",title:"主・補助アーム段曲げクランク＆逃げ切欠き",viewTag:"立体交差",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Left: Z-cross section crank offset -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">Z断面：0.45 mm 羽根室内の段曲げ立体交差</text>
          <!-- Main arm (flat lower plane) -->
          <rect x="22" y="96" width="146" height="9" rx="2" fill="#334155"/>
          <text x="58" y="114" font-size="6.7" font-weight="700" fill="#334155">主アーム (SUS301)</text>
          <!-- Sub arm (crank-stepped upper plane) -->
          <path d="M22,74 L74,74 L90,56 L168,56 L168,64 L94,64 L78,82 L22,82 Z" fill="#0284c7" stroke="#0369a1" stroke-width="0.7"/>
          <text x="130" y="51" text-anchor="middle" font-size="6.7" font-weight="700" fill="#0369a1">補助アーム（段曲げ）</text>
          <!-- Clearance bracket -->
          <line x1="126" y1="64" x2="126" y2="96" stroke="#059669" stroke-width="1.3" stroke-dasharray="2.5 1.5" marker-start="url(#a-SH131-green)" marker-end="url(#a-SH131-green)"/>
          <text x="150" y="83" text-anchor="middle" font-size="6.8" font-weight="700" fill="#047857" style="font-family:${i};">Δz≥0.42mm</text>
          <!-- Wave washer at pivot -->
          <path d="M32,82 Q38,87 44,82 Q50,87 56,82" fill="none" stroke="#d97706" stroke-width="1.8"/>
          <text x="44" y="93" text-anchor="middle" font-size="6.2" font-weight="700" fill="#b45309">BeCuウェーブ座金</text>
          ${t(95,134,148,13,"US4426146A / 75°揺動でも接触ゼロ","#ecfdf5","#10b981","#065f46",6.6)}
          <!-- Right: Top view crossing relief notch -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="267" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">正面図：相手支点ボスの半月逃げ切欠き</text>
          <!-- Pivot bosses -->
          <circle cx="220" cy="70" r="8" fill="#64748b" stroke="#1e293b"/>
          <circle cx="220" cy="70" r="3" fill="#e2e8f0"/>
          <circle cx="268" cy="100" r="9" fill="#f59e0b" stroke="#92400e"/>
          <circle cx="268" cy="100" r="3.5" fill="#fef3c7"/>
          <!-- Sub arm with crescent relief notch around boss -->
          <path d="M214,64 L326,86 L322,102 L281,94 A13,13 0 0,0 255,90 L210,80 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
          <text x="297" y="72" text-anchor="middle" font-size="6.6" font-weight="700" fill="#1d4ed8">半月逃げ切欠き</text>
          <line x1="286" y1="75" x2="271" y2="87" stroke="#2563eb" stroke-width="1" marker-end="url(#a-SH131-blue)"/>
          <text x="267" y="121" text-anchor="middle" font-size="6.6" fill="#475569">曲げR ≥ 1.5t で800G疲労亀裂を防止</text>
          ${t(267,135,138,13,"JPO 2H081 AA20 平行4節リンク","#eff6ff","#3b82f6","#1e40af",6.6)}
        `,caption:"0.42 mm以上の精密段曲げ＋半月逃げ切欠きで、極薄羽根室の2本アームを無干渉交差"});case"shutter_rivetless_boss":return e({code:"SH132",title:"リベットレス「ボス＆穴」圧入突起連結",viewTag:"特許機構",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: Conventional rivet -->
          <rect x="12" y="29" width="144" height="116" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="84" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#b91c1c">従来：別体カシメリベット</text>
          <rect x="26" y="68" width="116" height="10" fill="#1e293b"/>
          <rect x="26" y="88" width="116" height="10" fill="#64748b"/>
          <rect x="74" y="56" width="20" height="52" rx="3" fill="#f59e0b" stroke="#92400e"/>
          <text x="84" y="122" text-anchor="middle" font-size="6.7" fill="#b91c1c">部品増・先端質量増・ガタ発生</text>
          ${t(84,135,118,12,"カシメ変形バラつき大","#fee2e2","#ef4444","#991b1b",6.5)}
          <!-- Right: Rivetless boss & keyhole coupling -->
          <rect x="164" y="29" width="184" height="116" rx="5" fill="#f0fdf4" stroke="#86efac"/>
          <text x="256" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#15803d">○ 一体突起ボス連結 (US20110158635A1)</text>
          <!-- Arm with extruded cylindrical boss -->
          <path d="M178,94 L236,94 L236,64 L248,60 L264,60 L276,64 L276,94 L334,94 L334,104 L178,104 Z" fill="#0284c7" stroke="#0369a1" stroke-width="0.9"/>
          <!-- Blade with flanged keyhole engaging boss -->
          <rect x="178" y="72" width="56" height="9" fill="#0f172a"/>
          <rect x="278" y="72" width="56" height="9" fill="#0f172a"/>
          <rect x="234" y="69" width="44" height="4" rx="1.5" fill="#38bdf8"/>
          <text x="256" y="56" text-anchor="middle" font-size="6.6" font-weight="700" fill="#0369a1">一体バーリング突起ボス</text>
          <text x="256" y="117" text-anchor="middle" font-size="6.8" font-weight="700" fill="#047857" style="font-family:${i};">I_link = Σ m_i·r_i² (−8〜12%削減)</text>
          ${t(256,134,162,13,"リベットゼロ・先端慣性軽減＆超薄型化","#dcfce7","#16a34a","#166534",6.6)}
        `,caption:"アーム自体に一体成形した突起ボスを羽根穴へ直接係合させ、リベット質量とガタを根絶"});case"shutter_titanium_honeycomb":return e({code:"SH133",title:"エッチング・チタンハニカム軽量肉抜き羽根",viewTag:"伝説技術",accent:"#0d9488",headerBg:"#f0fdfa",body:`
          <!-- Left: Etched Ti honeycomb blade face -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#1e293b" stroke="#475569"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#5eead4">化学エッチング・チタンハニカム羽根 (FM2/FE2)</text>
          <!-- Blade outline -->
          <rect x="22" y="50" width="164" height="62" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1"/>
          <!-- Honeycomb hexagons -->
          <g fill="#0f172a" stroke="#2dd4bf" stroke-width="0.9">
            <polygon points="44,58 53,53 62,58 62,68 53,73 44,68"/>
            <polygon points="65,58 74,53 83,58 83,68 74,73 65,68"/>
            <polygon points="86,58 95,53 104,58 104,68 95,73 86,68"/>
            <polygon points="107,58 116,53 125,58 125,68 116,73 107,68"/>
            <polygon points="128,58 137,53 146,58 146,68 137,73 128,68"/>
            <polygon points="149,58 158,53 167,58 167,68 158,73 149,68"/>
            <polygon points="54,75 63,70 72,75 72,85 63,90 54,85"/>
            <polygon points="75,75 84,70 93,75 93,85 84,90 75,85"/>
            <polygon points="96,75 105,70 114,75 114,85 105,90 96,85"/>
            <polygon points="117,75 126,70 135,75 135,85 126,90 117,85"/>
            <polygon points="138,75 147,70 156,75 156,85 147,90 138,85"/>
          </g>
          <!-- Cross section bottom note -->
          <text x="104" y="106" text-anchor="middle" font-size="6.4" fill="#cbd5e1">非貫通ハーフエッチング（底面遮光膜 25 μm 残し）</text>
          ${t(104,130,158,13,"比剛性アップ × 質量−35% 達成","#134e4a","#2dd4bf","#ccfbf1",6.6)}
          <!-- Right: Speed & slit comparison -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">3.3 ms 幕速ブレイクスルー</text>
          <text x="276" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#0d9488" style="font-family:${i};">v = 24 mm / 3.3 ms</text>
          <text x="276" y="72" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0f766e" style="font-family:${i};">= 7.27 m/s</text>
          <line x1="216" y1="81" x2="336" y2="81" stroke="#e2e8f0"/>
          <text x="276" y="95" text-anchor="middle" font-size="6.8" fill="#334155">1/4000 s 時のスリット幅:</text>
          <text x="276" y="108" text-anchor="middle" font-size="7.6" font-weight="700" fill="#2563eb" style="font-family:${i};">w_slit = 1.82 mm</text>
          ${t(276,130,126,13,"Xシンクロ 1/250 s 実用化","#f0fdfa","#0d9488","#115e59",6.6)}
        `,caption:"チタン板をハニカム状にハーフエッチングし、遮光性と3.3 ms超高速走破を両立"});case"shutter_5blade_split":return e({code:"SH134",title:"1.8 ms (1/12000 s) 5分割高速羽根群",viewTag:"超高速機構",accent:"#dc2626",headerBg:"#fef2f2",body:`
          <!-- Left: 4-blade vs 5-blade stack height -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">5分割スリム羽根（1枚幅 20% 短縮）</text>
          <!-- 5 stacked narrow blades -->
          <rect x="26" y="51" width="138" height="10" rx="1.5" fill="#0f172a"/>
          <rect x="26" y="64" width="138" height="10" rx="1.5" fill="#1e293b"/>
          <rect x="26" y="77" width="138" height="10" rx="1.5" fill="#334155"/>
          <rect x="26" y="90" width="138" height="10" rx="1.5" fill="#475569"/>
          <rect x="26" y="103" width="138" height="10" rx="1.5" fill="#dc2626"/>
          <text x="95" y="58.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">#1 スリット先頭（高剛性CFRP）</text>
          <text x="95" y="84.5" text-anchor="middle" font-size="6.4" fill="#e2e8f0">#2〜#4 ジュラルミン／CFRP極薄羽根</text>
          <text x="95" y="110.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">#5 遮光補助羽根（極小収納スペース）</text>
          ${t(95,132,148,13,"1枚あたり慣性モーメント激減","#fee2e2","#dc2626","#991b1b",6.6)}
          <!-- Right: 1.8ms / 13.3 m/s physics -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="267" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">1/12000 s (Minolta α-9xi 系譜)</text>
          <!-- Speed bar comparison -->
          <text x="196" y="62" font-size="6.7" fill="#64748b">標準 4枚羽根 (3.6 ms)</text>
          <rect x="196" y="65" width="76" height="9" rx="2" fill="#94a3b8"/>
          <text x="276" y="72.5" font-size="6.6" fill="#475569" style="font-family:${i};">6.7 m/s</text>
          <text x="196" y="86" font-size="6.7" font-weight="700" fill="#dc2626">5分割超高速 (1.8 ms)</text>
          <rect x="196" y="89" width="138" height="10" rx="2" fill="#dc2626"/>
          <text x="265" y="96.5" text-anchor="middle" font-size="6.6" font-weight="700" fill="#ffffff" style="font-family:${i};">13.33 m/s (時速48km!)</text>
          <text x="267" y="115" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1e293b" style="font-family:${i};">w_slit(1/12000s) = 1.11 mm</text>
          ${t(267,133,142,13,"X同調 1/300〜1/400 s 領域へ","#fef2f2","#ef4444","#991b1b",6.6)}
        `,caption:"羽根を5枚へ細分化して慣性を縮小、1.8 ms（秒速13.3 m）の超高速走破を実現"});case"shutter_pi_superelastic":return e({code:"SH135",title:"2026次世代 CFRP＋ホモポリイミド超弾性羽根",viewTag:"次世代材料",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Left: Micro sandwich architecture -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#92400e">CN121348638A (2026) 複合積層</text>
          <rect x="24" y="52" width="150" height="16" rx="2" fill="#1e293b"/>
          <text x="99" y="63" text-anchor="middle" font-size="6.8" font-weight="700" fill="#f8fafc">高弾性カーボン繊維強化層 (CFRP)</text>
          <rect x="24" y="71" width="150" height="22" rx="2" fill="#f59e0b" stroke="#b45309"/>
          <text x="99" y="81" text-anchor="middle" font-size="6.8" font-weight="800" fill="#451a03">ホモポリイミド (PI) 超靱性コア</text>
          <text x="99" y="90" text-anchor="middle" font-size="6.1" fill="#78350f">σ ≥ 180 MPa / 破断伸び ε ≥ 120%</text>
          <rect x="24" y="96" width="150" height="16" rx="2" fill="#1e293b"/>
          <text x="99" y="107" text-anchor="middle" font-size="6.8" font-weight="700" fill="#f8fafc">高弾性カーボン繊維強化層 (CFRP)</text>
          ${t(99,131,152,13,"脆性クラック進展をPI層が完全停止","#fef3c7","#d97706","#78350f",6.5)}
          <!-- Right: Stress-strain comparison -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">応力-ひずみ曲線（靱性比較）</text>
          <!-- Axes -->
          <line x1="212" y1="118" x2="338" y2="118" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH135-slate)"/>
          <line x1="212" y1="118" x2="212" y2="50" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH135-slate)"/>
          <text x="336" y="128" text-anchor="end" font-size="6.2" fill="#64748b">ひずみ ε</text>
          <text x="216" y="55" font-size="6.2" fill="#64748b">応力 σ</text>
          <!-- Conventional brittle CFRP -->
          <path d="M212,118 L244,58 L246,118" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="245" y="54" font-size="6.2" fill="#64748b">通常CFRP(脆性)</text>
          <!-- 2026 PI Hybrid -->
          <path d="M212,118 L248,66 Q286,62 326,76" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <text x="300" y="69" text-anchor="middle" font-size="6.6" font-weight="700" fill="#b45309">2026 CFRP+PI</text>
          <text x="284" y="96" text-anchor="middle" font-size="6.4" fill="#92400e">大面積エネルギー吸収</text>
          ${t(271,134,134,12,"100万回耐久・折損レス次世代幕","#fffbeb","#f59e0b","#92400e",6.5)}
        `,caption:"高剛性CFRPに破断伸び120%超のホモポリイミド層を融合し、高衝撃下での亀裂折損を防止"});case"shutter_blade_crowning_beads":return e({code:"SH136",title:"羽根先端クラウニング加工＆補強ビードリブ",viewTag:"剛性強化",accent:"#6366f1",headerBg:"#eef2ff",body:`
          <!-- Left: Flat flutter vs Crowned stiff edge -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">先端断面：平板フラッター vs ビード強化</text>
          <!-- Flat blade bending -->
          <text x="22" y="58" font-size="6.6" font-weight="700" fill="#dc2626">× 平板羽根（空気抵抗でバタつく）</text>
          <path d="M24,68 Q62,60 96,71 Q130,80 166,67" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2"/>
          <!-- Crowned beaded blade -->
          <text x="22" y="92" font-size="6.6" font-weight="700" fill="#4f46e5">○ マイクロ補強ビード＋微小クラウン</text>
          <path d="M24,108 L46,108 Q54,99 62,108 L112,108 Q120,99 128,108 L166,108" fill="none" stroke="#4f46e5" stroke-width="2.6"/>
          <text x="95" y="121" text-anchor="middle" font-size="6.5" fill="#312e81">厚さ 0.08 mm に高さ 0.12 mm プレスビード</text>
          ${t(95,134,148,12,"羽根同士の引っ掛かり・波打ち防止","#e0e7ff","#6366f1","#312e81",6.5)}
          <!-- Right: Bending stiffness formula -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="267" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">断面二次モーメント 2〜3倍化</text>
          <rect x="198" y="52" width="138" height="28" rx="4" fill="#eef2ff" stroke="#818cf8"/>
          <text x="267" y="64" text-anchor="middle" font-size="7.4" font-weight="700" fill="#3730a3" style="font-family:${i};">I_bead = I_flat + A·d²</text>
          <text x="267" y="75" text-anchor="middle" font-size="6.4" fill="#4338ca">重量増 0% で曲げ剛性 E·I を 2–3× 向上</text>
          <!-- Bar comparison -->
          <text x="198" y="95" font-size="6.5" fill="#64748b">平板剛性 (1.0×)</text>
          <rect x="262" y="88" width="32" height="8" rx="2" fill="#94a3b8"/>
          <text x="198" y="111" font-size="6.5" font-weight="700" fill="#4f46e5">ビード付 (2.8×)</text>
          <rect x="262" y="104" width="76" height="8" rx="2" fill="#4f46e5"/>
          ${t(267,132,140,13,"紙を折るとピンと立つ力学原理","#eef2ff","#6366f1","#312e81",6.6)}
        `,caption:"羽根に微小プレスビードとクラウン曲率を付与し、重量増ゼロで面外曲げ剛性を2〜3倍化"});case"shutter_loose_slot_link":return e({code:"SH137",title:"補助羽根 遅延開放ルーズスロット長穴カム",viewTag:"連動機構",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Left: Loose slot mechanism -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">ルーズスロット（長穴遅延カム）</text>
          <!-- Blade with elongated slot -->
          <rect x="22" y="54" width="154" height="32" rx="3" fill="#1e293b"/>
          <rect x="52" y="65" width="74" height="10" rx="5" fill="#f8fafc" stroke="#0891b2" stroke-width="1.3"/>
          <!-- Drive pin moving inside slot -->
          <circle cx="66" cy="70" r="4.5" fill="#f59e0b" stroke="#92400e"/>
          <line x1="73" y1="70" x2="118" y2="70" stroke="#0891b2" stroke-width="1.5" stroke-dasharray="2.5 2" marker-end="url(#a-SH137-cyan)"/>
          <text x="99" y="98" text-anchor="middle" font-size="6.7" font-weight="700" fill="#0e7490">空走距離 Δ_slot で後続羽根を遅延起動</text>
          <text x="99" y="110" text-anchor="middle" font-size="6.5" fill="#475569">4枚が異なるストローク量で段違い収納</text>
          ${t(99,131,152,13,"閉鎖時は隙間ゼロ・開放時は一斉コンパクト収納","#cffafe","#0891b2","#155e75",6.4)}
          <!-- Right: 4-blade travel phase graph -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">各羽根の位相変位 y_k(θ)</text>
          <line x1="210" y1="114" x2="338" y2="114" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH137-slate)"/>
          <line x1="210" y1="114" x2="210" y2="50" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH137-slate)"/>
          <!-- 4 staged curves -->
          <path d="M210,114 L330,54" fill="none" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M210,114 L232,114 L330,68" fill="none" stroke="#0891b2" stroke-width="1.6"/>
          <path d="M210,114 L256,114 L330,82" fill="none" stroke="#0d9488" stroke-width="1.5"/>
          <path d="M210,114 L280,114 L330,96" fill="none" stroke="#64748b" stroke-width="1.4"/>
          <text x="334" y="56" font-size="6" font-weight="700" fill="#0284c7">#1</text>
          <text x="334" y="70" font-size="6" font-weight="700" fill="#0891b2">#2</text>
          <text x="334" y="84" font-size="6" font-weight="700" fill="#0d9488">#3</text>
          <text x="334" y="98" font-size="6" font-weight="700" fill="#64748b">#4</text>
          ${t(271,133,138,12,"ブラインドの羽根が順に畳まれる原理","#ecfeff","#06b6d4","#164e63",6.5)}
        `,caption:"長穴（ルーズスロット）の空走差で#1〜#4羽根の移動量を配分し、完全遮光と小型収納を両立"});case"shutter_electroless_ni_ptfe":return e({code:"SH138",title:"黒色無電解Ni-PTFE複合めっき (1–5 μm)",viewTag:"表面処理",accent:"#334155",headerBg:"#f1f5f9",body:`
          <!-- Left: Co-deposited PTFE particles in Ni-P matrix -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">羽根表層マイクロ断面（共析被膜）</text>
          <!-- Base substrate -->
          <rect x="22" y="102" width="164" height="22" fill="#94a3b8" stroke="#475569"/>
          <text x="104" y="116" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">金属・アルミ羽根基材</text>
          <!-- Black Ni-P matrix with PTFE spheres -->
          <rect x="22" y="68" width="164" height="34" fill="#1e293b"/>
          <g fill="#f8fafc" stroke="#38bdf8" stroke-width="0.6">
            <circle cx="38" cy="76" r="4"/><circle cx="62" cy="84" r="4.2"/><circle cx="88" cy="75" r="3.8"/>
            <circle cx="114" cy="86" r="4.2"/><circle cx="140" cy="76" r="4"/><circle cx="166" cy="85" r="4"/>
            <circle cx="48" cy="92" r="3.5"/><circle cx="100" cy="93" r="3.6"/><circle cx="152" cy="93" r="3.6"/>
          </g>
          <!-- Incident ray diffused -->
          <line x1="60" y1="48" x2="80" y2="67" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a-SH138-amber)"/>
          <text x="132" y="58" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0284c7">微細PTFE粒子が自己潤滑</text>
          ${t(104,134,160,12,"膜厚 1–5 μm・無給油で摩耗粉ゼロへ","#e2e8f0","#475569","#0f172a",6.5)}
          <!-- Right: 3-in-1 property matrix -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">三位一体の機能性被膜</text>
          <rect x="214" y="51" width="124" height="24" rx="4" fill="#f1f5f9" stroke="#64748b"/>
          <text x="276" y="61" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f172a">① 超低反射黒化</text>
          <text x="276" y="71" text-anchor="middle" font-size="6.4" fill="#475569" style="font-family:${i};">R_spec &lt; 1.2% (迷光遮断)</text>
          <rect x="214" y="80" width="124" height="24" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="276" y="90" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1d4ed8">② フッ素樹脂固体潤滑</text>
          <text x="276" y="100" text-anchor="middle" font-size="6.4" fill="#1e40af" style="font-family:${i};">μ_dry ≈ 0.08 (油漏れゼロ)</text>
          <rect x="214" y="109" width="124" height="26" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="276" y="119" text-anchor="middle" font-size="6.8" font-weight="700" fill="#047857">③ 金属導通による除電</text>
          <text x="276" y="129" text-anchor="middle" font-size="6.4" fill="#065f46">静電気ゴミ付着をシャットアウト</text>
        `,caption:"黒色Niめっき中にフッ素樹脂PTFEを均一共析させ、超低反射・無給油摺動・帯電防止を三立"});case"shutter_common_pivot_journal":return e({code:"SH139",title:"先幕・後幕 同軸共有ピボットジャーナル",viewTag:"省スペース",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Left: Coaxial dual-arm stack -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">1本の精密共通軸に先幕・後幕を集約</text>
          <!-- Common vertical hardened spindle -->
          <rect x="96" y="49" width="16" height="74" rx="2" fill="#64748b" stroke="#1e293b"/>
          <!-- Curtain 1 arm -->
          <rect x="28" y="60" width="90" height="12" rx="2" fill="#2563eb"/>
          <text x="60" y="68.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#ffffff">先幕アーム</text>
          <!-- PTFE spacer washer -->
          <rect x="90" y="74" width="28" height="5" rx="1" fill="#f59e0b"/>
          <text x="150" y="79" text-anchor="middle" font-size="6.2" font-weight="700" fill="#b45309">中間絶縁座金</text>
          <!-- Curtain 2 arm -->
          <rect x="90" y="82" width="90" height="12" rx="2" fill="#0d9488"/>
          <text x="148" y="90.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#ffffff">後幕アーム</text>
          <!-- Base flange -->
          <rect x="64" y="102" width="80" height="12" rx="2" fill="#cbd5e1" stroke="#475569"/>
          <text x="104" y="111" text-anchor="middle" font-size="6.4" font-weight="700" fill="#334155">地板インサート軸受</text>
          ${t(104,134,160,12,"1軸共有でユニット横幅 −3.2 mm 短縮","#dbeafe","#2563eb","#1e40af",6.5)}
          <!-- Right: Footprint comparison -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">小型ボディ化への貢献</text>
          <text x="276" y="60" text-anchor="middle" font-size="6.6" fill="#64748b">別軸配置：2軸分のボス幅が必要</text>
          <circle cx="250" cy="74" r="7" fill="#cbd5e1" stroke="#64748b"/>
          <circle cx="302" cy="74" r="7" fill="#cbd5e1" stroke="#64748b"/>
          <line x1="257" y1="74" x2="295" y2="74" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <text x="276" y="95" text-anchor="middle" font-size="6.7" font-weight="700" fill="#2563eb">同軸共有：回転対称に統合</text>
          <circle cx="276" cy="110" r="9" fill="#2563eb" opacity="0.22" stroke="#2563eb" stroke-width="1.5"/>
          <circle cx="276" cy="110" r="4.5" fill="#0d9488"/>
          ${t(276,134,126,12,"IBISアクチュエータ空間を確保","#eff6ff","#3b82f6","#1e40af",6.5)}
        `,caption:"先幕・後幕のアーム支点を共通軸へ同軸集約し、横幅を約3.2 mm省スペース化"});case"shutter_drive_pin_roller_cap":return e({code:"SH140",title:"駆動ピン先端 PEEKローラー＆ローレット軸",viewTag:"転がり摩擦",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Roller pin cross-section in blade slot -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">PEEK転がりスリーブ＋圧入ローレット軸</text>
          <!-- Drive lever base -->
          <rect x="26" y="104" width="146" height="14" rx="2" fill="#475569"/>
          <text x="99" y="114" text-anchor="middle" font-size="6.5" font-weight="700" fill="#f8fafc">駆動レバー（圧入孔）</text>
          <!-- Knurled press-fit shank -->
          <rect x="86" y="90" width="26" height="18" fill="#64748b" stroke="#1e293b"/>
          <path d="M88,92 L94,106 M94,92 L100,106 M100,92 L106,106 M106,92 L110,104" stroke="#cbd5e1" stroke-width="0.9"/>
          <!-- Hardened steel shaft -->
          <rect x="92" y="56" width="14" height="36" fill="#94a3b8" stroke="#334155"/>
          <!-- PEEK free-spinning roller sleeve -->
          <rect x="82" y="60" width="34" height="24" rx="4" fill="#d97706" opacity="0.88" stroke="#92400e" stroke-width="1.2"/>
          <text x="99" y="75" text-anchor="middle" font-size="6.8" font-weight="800" fill="#ffffff">PEEK</text>
          <!-- Rotation arrows -->
          <path d="M74,66 Q70,72 74,78" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#a-SH140-green)"/>
          <path d="M124,78 Q128,72 124,66" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#a-SH140-green)"/>
          <text x="148" y="68" text-anchor="middle" font-size="6.3" font-weight="700" fill="#047857">自由回転</text>
          <text x="48" y="98" text-anchor="middle" font-size="6.2" fill="#475569">ローレット回り止め</text>
          ${t(99,134,152,12,"金属滑り → 樹脂転がりへ摩擦変換","#dcfce7","#16a34a","#166534",6.5)}
          <!-- Right: Friction coefficient bar -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">摩擦係数 μ の劇的低減</text>
          <text x="204" y="64" font-size="6.7" fill="#dc2626">金属ピン直滑り (μ ≈ 0.18)</text>
          <rect x="204" y="68" width="128" height="11" rx="2" fill="#fca5a5" stroke="#dc2626"/>
          <text x="204" y="94" font-size="6.7" font-weight="700" fill="#059669">PEEKローラー (μ ≈ 0.02–0.04)</text>
          <rect x="204" y="98" width="26" height="11" rx="2" fill="#10b981"/>
          <text x="236" y="106.5" font-size="7" font-weight="800" fill="#047857">最大 1/6 の超低抵抗!</text>
          ${t(271,131,138,13,"駆動スロットの摩耗粉と遅れを根絶","#ecfdf5","#10b981","#065f46",6.5)}
        `,caption:"駆動ピン先端に自由回転PEEKローラーを被せ、摩擦係数を約1/6へ激減させ摩耗粉を抑止"});case"shutter_adhesive_dust_trap":return e({code:"SH141",title:"開口下端 摩耗粉永久捕獲・粘着ダストトラップ",viewTag:"防塵構造",accent:"#ea580c",headerBg:"#fff7ed",body:`
          <!-- Left: Aperture frame with bottom gel dust trap trench -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">US9241433B2 粘着帯(AD)＆捕集溝(5t)</text>
          <!-- Optical aperture frame -->
          <rect x="34" y="49" width="140" height="76" rx="3" fill="#334155"/>
          <rect x="52" y="57" width="104" height="52" rx="2" fill="#ffffff" stroke="#94a3b8"/>
          <text x="104" y="80" text-anchor="middle" font-size="7" font-weight="700" fill="#64748b">36 × 24 mm 光学開口</text>
          <!-- Falling wear dust particles -->
          <circle cx="82" cy="95" r="1.8" fill="#ea580c"/>
          <circle cx="106" cy="99" r="1.6" fill="#ea580c"/>
          <circle cx="128" cy="94" r="1.8" fill="#ea580c"/>
          <line x1="82" y1="87" x2="82" y2="108" stroke="#ea580c" stroke-width="1" stroke-dasharray="2 1.5" marker-end="url(#a-SH141-amber)"/>
          <line x1="128" y1="87" x2="128" y2="108" stroke="#ea580c" stroke-width="1" stroke-dasharray="2 1.5" marker-end="url(#a-SH141-amber)"/>
          <!-- Orange adhesive dust-trap gel strip at bottom trench -->
          <rect x="46" y="111" width="116" height="9" rx="2" fill="#fb923c" stroke="#c2410c" stroke-width="1.1"/>
          <text x="104" y="118" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">高粘着ゲル帯 AD（捕集溝 5t）</text>
          ${t(104,136,158,12,"センサーへ落ちる前に微粒子を永久固定","#ffedd5","#ea580c","#9a3412",6.5)}
          <!-- Right: Adhesion physics -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">再飛散ゼロの物理条件</text>
          <rect x="214" y="52" width="124" height="32" rx="4" fill="#fff7ed" stroke="#fb923c"/>
          <text x="276" y="65" text-anchor="middle" font-size="7.2" font-weight="700" fill="#c2410c" style="font-family:${i};">F_adhesion ≫ F_drag</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.4" fill="#9a3412">幕風 8 m/s でも一度付いたら離さない</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.6" fill="#334155">・重力＋気流渦で下溝 5t へ誘導</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.6" fill="#334155">・低アウトガス・長寿命シリコーンゲル</text>
          ${t(276,132,128,13,"F16絞り込み時の黒点ゴミを予防","#fff7ed","#f97316","#9a3412",6.5)}
        `,caption:"開口下端の凹部溝に高粘着ゲル帯を配置し、高速羽根が生む摩耗粉をセンサー到達前に永久捕獲"});case"shutter_inclined_aperture_wall":return e({code:"SH142",title:"補助地板 斜め傾斜遮光壁＆極薄ナイフエッジ",viewTag:"光学迷光",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: Vertical wall NG vs Inclined wall OK -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#b91c1c">× 通常の垂直開口端面</text>
          <rect x="28" y="54" width="44" height="44" fill="#334155"/>
          <rect x="28" y="112" width="136" height="10" fill="#0284c7"/>
          <text x="96" y="120" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">CMOSセンサー撮像面</text>
          <!-- Stray grazing ray reflecting onto sensor -->
          <line x1="126" y1="50" x2="73" y2="82" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a-SH142-amber)"/>
          <line x1="73" y1="82" x2="112" y2="111" stroke="#dc2626" stroke-width="1.7" marker-end="url(#a-SH142-red)"/>
          <text x="128" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#dc2626">斜光が反射し</text>
          <text x="128" y="105" text-anchor="middle" font-size="6.5" font-weight="700" fill="#dc2626">フレア発生!</text>
          ${t(95,134,142,12,"厚み端面が鏡のように迷光を反射","#fee2e2","#ef4444","#991b1b",6.4)}
          <!-- Right: Inclined wall 5i/5j + knife edge 5H -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#f5f3ff" stroke="#c4b5fd"/>
          <text x="267" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#6d28d9">○ 傾斜遮光壁(5j)＋ナイフエッジ(5H)</text>
          <!-- Tapered knife-edge aperture wall -->
          <polygon points="200,54 248,54 268,94 268,98 200,98" fill="#1e293b"/>
          <rect x="200" y="112" width="136" height="10" fill="#0284c7"/>
          <text x="268" y="120" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">CMOSセンサー（迷光ゼロ！）</text>
          <!-- Ray bounced safely back toward +Z (lens side) -->
          <line x1="314" y1="52" x2="258" y2="75" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a-SH142-amber)"/>
          <line x1="258" y1="75" x2="296" y2="50" stroke="#7c3aed" stroke-width="1.7" marker-end="url(#a-SH142-purple)"/>
          <text x="304" y="88" text-anchor="middle" font-size="6.5" font-weight="700" fill="#6d28d9">レンズ側(+Z)へ</text>
          <text x="304" y="97" text-anchor="middle" font-size="6.5" font-weight="700" fill="#6d28d9">安全に弾き返す</text>
          ${t(267,134,144,12,"US9241433B2 逆光コントラスト向上","#ede9fe","#7c3aed","#4c1d95",6.5)}
        `,caption:"開口縁をナイフエッジ(5H)と傾斜壁(5j)に成形し、逆光迷光をレンズ側へ偏向除去"});case"shutter_insert_molded_bushes":return e({code:"SH143",title:"樹脂地板 インサート成形ステンレス支軸ボス",viewTag:"精密成形",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Left: Insert molded steel bush in PPS chassis -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">アンカー溝付SUS支軸のインサート射出成形</text>
          <!-- PPS resin chassis body -->
          <rect x="24" y="76" width="160" height="40" rx="3" fill="#334155"/>
          <text x="52" y="100" text-anchor="middle" font-size="6.6" font-weight="700" fill="#e2e8f0">GF-PPS</text>
          <text x="156" y="100" text-anchor="middle" font-size="6.6" font-weight="700" fill="#e2e8f0">樹脂地板</text>
          <!-- Stepped stainless pin with anchor grooves -->
          <path d="M90,48 L118,48 L118,76 L124,76 L124,84 L118,84 L118,92 L124,92 L124,100 L118,100 L118,112 L90,112 L90,100 L84,100 L84,92 L90,92 L90,84 L84,84 L84,76 L90,76 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1"/>
          <text x="104" y="64" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0f172a">SUS</text>
          <line x1="146" y1="62" x2="120" y2="80" stroke="#0284c7" stroke-width="1.1" marker-end="url(#a-SH143-cyan)"/>
          <text x="156" y="60" text-anchor="middle" font-size="6.3" font-weight="700" fill="#0369a1">抜け止め溝</text>
          ${t(104,132,160,13,"樹脂の軽さ × 鋼鉄の軸精度を一体化","#e2e8f0","#475569","#0f172a",6.5)}
          <!-- Right: Tolerance specs -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">平行4節リンクの絶対精度</text>
          <rect x="214" y="52" width="124" height="28" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="276" y="64" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8" style="font-family:${i};">ΔL_pitch ≤ ±5 μm</text>
          <text x="276" y="75" text-anchor="middle" font-size="6.3" fill="#1e40af">支軸間ピッチの超精密位置決め</text>
          <rect x="214" y="86" width="124" height="28" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="276" y="98" text-anchor="middle" font-size="7" font-weight="700" fill="#047857" style="font-family:${i};">θ_perp ≤ 0.05°</text>
          <text x="276" y="109" text-anchor="middle" font-size="6.3" fill="#065f46">50万回打撃でも傾き・緩みゼロ</text>
          ${t(276,132,128,12,"金型内で鋼軸を直接インサート固定","#f1f5f9","#64748b","#1e293b",6.4)}
        `,caption:"アンカー溝付SUS支軸をPPS地板へインサート成形し、±5 μm精度を永久維持"});case"shutter_midplate_lancing_tabs":return e({code:"SH144",title:"中間仕切り板 切り起こしガタ吸収ばね舌片",viewTag:"振動抑止",accent:"#0d9488",headerBg:"#f0fdfa",body:`
          <!-- Left: Mid-plate lancing spring tab pressing against cover -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">0.15 mm 仕切り板のランシング弾性舌片</text>
          <!-- Upper cover plate -->
          <rect x="24" y="54" width="160" height="11" rx="2" fill="#334155"/>
          <text x="104" y="62" text-anchor="middle" font-size="6.4" font-weight="700" fill="#f8fafc">カバー地板（Z方向基準面）</text>
          <!-- Mid-plate with bent-up lancing spring tab -->
          <path d="M24,90 L76,90 L114,66 L124,66 L124,71 L115,71 L80,95 L24,95 Z" fill="#0d9488"/>
          <rect x="126" y="90" width="58" height="5" fill="#0d9488"/>
          <text x="50" y="106" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0f766e">中間仕切り板</text>
          <!-- Preload arrow -->
          <line x1="119" y1="86" x2="119" y2="71" stroke="#ea580c" stroke-width="1.6" marker-end="url(#a-SH144-amber)"/>
          <text x="155" y="81" text-anchor="middle" font-size="6.5" font-weight="700" fill="#c2410c">予圧 F_pre</text>
          <!-- Base chassis -->
          <rect x="24" y="112" width="160" height="10" rx="2" fill="#64748b"/>
          <text x="104" y="120" text-anchor="middle" font-size="6.3" fill="#ffffff">ベース地板（3点位置決めボス）</text>
          ${t(104,135,158,12,"別部品ゼロでZガタとビビり音を完全封止","#ccfbf1","#0d9488","#115e59",6.4)}
          <!-- Right: Spring equation -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">浮き上がり防止条件</text>
          <rect x="212" y="53" width="128" height="32" rx="4" fill="#f0fdfa" stroke="#14b8a6"/>
          <text x="276" y="66" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e" style="font-family:${i};">F = (3EI/L³)·δ</text>
          <text x="276" y="79" text-anchor="middle" font-size="6.5" font-weight="700" fill="#047857">&gt; m_mid · a_shock</text>
          <text x="276" y="100" text-anchor="middle" font-size="6.5" fill="#334155">・先幕／後幕の狭間 0.15 mm</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・衝撃共振による羽根擦れを防止</text>
          ${t(276,132,128,13,"切り起こし片持ち板ばね一体造形","#f0fdfa","#0d9488","#115e59",6.5)}
        `,caption:"0.15 mm中間板に切り起こし舌片を設け、Z方向ガタと高速衝撃ビビり音を防止"});case"shutter_heat_stake_bayonet_clips":return e({code:"SH145",title:"鍵穴横スライド係止＆熱カシメ固定ボス",viewTag:"薄型組立",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Left: Keyhole bayonet slide lock -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">① 鍵穴（キーホール）横スライド係止</text>
          <!-- Plate with keyhole slot -->
          <rect x="24" y="54" width="142" height="46" rx="4" fill="#e2e8f0" stroke="#64748b"/>
          <circle cx="66" cy="77" r="12" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
          <rect x="66" y="71" width="54" height="12" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
          <circle cx="114" cy="77" r="6" fill="#0284c7" stroke="#1e3a8a"/>
          <line x1="72" y1="77" x2="104" y2="77" stroke="#0284c7" stroke-width="1.8" marker-end="url(#a-SH145-blue)"/>
          <text x="95" y="114" text-anchor="middle" font-size="6.5" fill="#334155">大穴に通して横スライド → 環状溝にロック</text>
          ${t(95,132,146,13,"ねじ頭ゼロで分解メンテ性も確保","#eff6ff","#3b82f6","#1e40af",6.5)}
          <!-- Right: Heat-stake melted mushroom boss -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="267" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#92400e">② 熱カシメ（ヒートステーク）</text>
          <!-- Base plate + cover plate -->
          <rect x="200" y="96" width="134" height="14" fill="#334155"/>
          <rect x="200" y="78" width="134" height="14" fill="#94a3b8"/>
          <!-- Melted mushroom pin -->
          <path d="M259,96 L259,76 Q246,74 248,66 Q267,58 286,66 Q288,74 275,76 L275,96 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>
          <text x="267" y="55" text-anchor="middle" font-size="6.5" font-weight="700" fill="#b45309">熱圧着キノコ頭（突起 0.25 mm）</text>
          <text x="267" y="121" text-anchor="middle" font-size="6.6" font-weight="700" fill="#92400e">ねじ頭比 Z厚 −1.6 mm 節約!</text>
          ${t(267,135,144,12,"ミラーレス極短フランジバック 18 mm 対応","#fef3c7","#d97706","#78350f",6.4)}
        `,caption:"鍵穴スライド係止と熱カシメボスでねじ頭突出を廃し、極短フランジバック内の薄型化を実現"});case"shutter_arc_slot_relief_notches":return e({code:"SH146",title:"円弧長穴終端 応力逃がしRノッチ＆ガイドリブ",viewTag:"疲労強度",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: Arc slot with relief notch -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">アークスロット終端の拡大R逃がし形状</text>
          <!-- Chassis plate -->
          <rect x="22" y="50" width="164" height="72" rx="4" fill="#334155"/>
          <!-- Curved arc slot -->
          <path d="M52,106 A66,66 0 0,1 142,64" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
          <!-- Enlarged relief circular end-notches -->
          <circle cx="52" cy="106" r="9" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <circle cx="142" cy="64" r="9" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <!-- Drive pin traveling along slot -->
          <circle cx="98" cy="74" r="4.5" fill="#f59e0b" stroke="#92400e"/>
          <text x="150" y="92" text-anchor="middle" font-size="6.4" font-weight="700" fill="#38bdf8">終端大Rノッチ</text>
          <line x1="146" y1="84" x2="143" y2="74" stroke="#38bdf8" stroke-width="1.2" marker-end="url(#a-SH146-cyan)"/>
          <text x="64" y="64" text-anchor="middle" font-size="6.4" fill="#e2e8f0">摺動リブ</text>
          ${t(104,134,160,12,"応力集中係数 K_t を約 40% 低減","#e0f2fe","#0284c7","#075985",6.5)}
          <!-- Right: Stress concentration equation -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">亀裂防止の破壊力学</text>
          <rect x="214" y="52" width="124" height="28" rx="4" fill="#f0f9ff" stroke="#38bdf8"/>
          <text x="276" y="65" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0369a1" style="font-family:${i};">K_t = 1 + 2√(a/ρ)</text>
          <text x="276" y="76" text-anchor="middle" font-size="6.3" fill="#0284c7">曲率半径 ρ を拡大しピーク応力分散</text>
          <text x="276" y="96" text-anchor="middle" font-size="6.5" fill="#334155">・50万回の終端打撃衝撃に耐える</text>
          <text x="276" y="109" text-anchor="middle" font-size="6.5" fill="#334155">・ガイドリブがピン傾きを抑制</text>
          ${t(276,131,128,13,"PPS樹脂地板の疲労クラック防止","#f0f9ff","#0ea5e9","#0c4a6e",6.5)}
        `,caption:"円弧長穴の終端に大R逃がしノッチを設け、50万回打撃の応力集中を40%軽減"});case"shutter_perimeter_light_seal_foam":return e({code:"SH147",title:"全周 独立気泡モルト遮光ガスケット枠",viewTag:"完全暗箱",accent:"#1e293b",headerBg:"#f1f5f9",body:`
          <!-- Left: Compressed foam seal between chassis and body -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">30〜50% 適正圧縮による完全遮光シール</text>
          <!-- Camera body Mg wall -->
          <rect x="24" y="52" width="160" height="16" rx="2" fill="#475569"/>
          <text x="104" y="63" text-anchor="middle" font-size="6.6" font-weight="700" fill="#ffffff">カメラ本体 マグネシウム枠</text>
          <!-- Closed-cell urethane foam gasket compressed -->
          <rect x="28" y="68" width="152" height="22" rx="3" fill="#0f172a" stroke="#f59e0b" stroke-width="1.2"/>
          <!-- Micro closed cells -->
          <g fill="none" stroke="#64748b" stroke-width="0.7">
            <circle cx="44" cy="79" r="3"/><circle cx="60" cy="76" r="2.5"/><circle cx="76" cy="82" r="3"/>
            <circle cx="94" cy="77" r="2.8"/><circle cx="112" cy="81" r="3"/><circle cx="130" cy="76" r="2.6"/>
            <circle cx="148" cy="82" r="3"/><circle cx="164" cy="78" r="2.5"/>
          </g>
          <text x="104" y="81.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fde68a">独立気泡ブラックモルト</text>
          <!-- Shutter chassis -->
          <rect x="24" y="90" width="160" height="16" rx="2" fill="#334155"/>
          <text x="104" y="101" text-anchor="middle" font-size="6.6" font-weight="700" fill="#ffffff">シャッターユニット外周フランジ</text>
          <!-- Blocked stray light arrow -->
          <line x1="16" y1="79" x2="26" y2="79" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH147-red)"/>
          <text x="104" y="118" text-anchor="middle" font-size="6.5" font-weight="700" fill="#dc2626">外周からの漏れ光・ホコリを完全シャットアウト</text>
          ${t(104,134,158,12,"非加水分解・低圧縮永久歪みウレタン","#e2e8f0","#334155","#0f172a",6.4)}
          <!-- Right: OD > 7 metric -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">光学濃度 OD &gt; 7.0 保証</text>
          <rect x="214" y="52" width="124" height="30" rx="4" fill="#f1f5f9" stroke="#334155"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a" style="font-family:${i};">OD = −log₁₀(I/I₀) &gt; 7</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.3" fill="#475569">光漏れ 1,000万分の1 未満</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.5" fill="#334155">・ISO 51200 長時間露光のカブリ防止</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.5" fill="#334155">・シャッター振動の副次減衰も兼用</text>
          ${t(276,132,128,13,"全周切れ目ない一体型暗箱シール","#f8fafc","#475569","#0f172a",6.5)}
        `,caption:"全周を独立気泡モルトで30〜50%圧縮密封し、OD&gt;7の完全暗箱と防塵を確保"});default:return null}}function $(l){switch(l){case"shutter_conductive_pps_divider":return e({code:"SH148",title:"CNT/黒鉛配合 導電性PPS/LCP除電スペーサー",viewTag:"静電対策",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Left: Charge bleed path -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">高速摺動による摩擦静電気を瞬間グランド放出</text>
          <!-- Moving blade generating triboelectric charges -->
          <rect x="24" y="54" width="160" height="16" rx="2" fill="#1e293b"/>
          <text x="104" y="65" text-anchor="middle" font-size="6.7" font-weight="700" fill="#f8fafc">高速シャッター羽根（摩擦帯電 +q）</text>
          <!-- Conductive CNT-PPS spacer -->
          <rect x="24" y="76" width="160" height="24" rx="2" fill="#0e7490" stroke="#155e75"/>
          <text x="104" y="87" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">CNT/黒鉛配合 導電性PPSスペーサー</text>
          <text x="104" y="96" text-anchor="middle" font-size="6.1" fill="#cffafe">表面抵抗 R ≈ 10⁵–10⁷ Ω/□（静電散逸領域）</text>
          <!-- Ground symbol -->
          <line x1="104" y1="100" x2="104" y2="112" stroke="#0891b2" stroke-width="1.6"/>
          <line x1="92" y1="112" x2="116" y2="112" stroke="#0891b2" stroke-width="1.6"/>
          <line x1="96" y1="116" x2="112" y2="116" stroke="#0891b2" stroke-width="1.4"/>
          <line x1="100" y1="120" x2="108" y2="120" stroke="#0891b2" stroke-width="1.2"/>
          <text x="148" y="117" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0369a1">GND 除電</text>
          ${t(104,135,160,12,"ホコリ吸着＆静電貼り付き遅延を根絶","#cffafe","#0891b2","#155e75",6.5)}
          <!-- Right: Discharge time constant -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">10 μs の超高速除電時定数</text>
          <rect x="212" y="52" width="128" height="30" rx="4" fill="#ecfeff" stroke="#06b6d4"/>
          <text x="276" y="64" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0e7490" style="font-family:${i};">τ = R · C ≈ 10 μs</text>
          <text x="276" y="76" text-anchor="middle" font-size="6.3" fill="#155e75">10⁶ Ω × 10 pF（次ショット前に完了）</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.5" fill="#334155">・絶縁樹脂だと数kV帯電→羽根癒着</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.5" fill="#334155">・乾燥した厳冬地でも幕速安定</text>
          ${t(276,132,128,13,"センサー静電ゴミ吸引も同時低減","#ecfeff","#0891b2","#164e63",6.5)}
        `,caption:"導電性PPSスペーサーで摩擦帯電を10 μsで除電し、羽根癒着とゴミ吸引を防止"});case"shutter_aperture_serrated_grooves":return e({code:"SH149",title:"開口内周 60°ミクロ鋸歯状（セレーション）溝",viewTag:"迷光吸収",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: 60-degree micro-serrations ray trap -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#0f172a" stroke="#475569"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#e9d5ff">60° V溝の多重反射ブラックホールトラップ</text>
          <!-- Sawtooth profile -->
          <polygon points="22,120 22,82 40,104 58,82 76,104 94,82 112,104 130,82 148,104 166,82 184,104 184,120" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
          <!-- Incoming stray ray trapped in 3 bounces -->
          <line x1="68" y1="50" x2="88" y2="89" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#a-SH149-amber)"/>
          <line x1="88" y1="89" x2="96" y2="99" stroke="#f59e0b" stroke-width="1.4"/>
          <line x1="96" y1="99" x2="103" y2="91" stroke="#c084fc" stroke-width="1.1"/>
          <text x="58" y="64" font-size="6.4" font-weight="700" fill="#fde68a">強い斜光 100%</text>
          <text x="142" y="66" text-anchor="middle" font-size="6.6" font-weight="700" fill="#c084fc">3重反射で</text>
          <text x="142" y="76" text-anchor="middle" font-size="6.6" font-weight="700" fill="#c084fc">0.0027% へ減衰</text>
          ${t(104,133,158,12,"ピッチ 0.25 mm × 60° 鋭角マイクロ溝","#3b0764","#c084fc","#f3e8ff",6.5)}
          <!-- Right: Attenuation law -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">幾何光学 3乗減衰則</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#f5f3ff" stroke="#8b5cf6"/>
          <text x="276" y="65" text-anchor="middle" font-size="7.2" font-weight="700" fill="#6d28d9" style="font-family:${i};">R_tot = R_surf^N</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.4" fill="#5b21b6" style="font-family:${i};">0.03³ = 2.7×10⁻⁵</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・F1.2 大口径レンズの極端な斜光</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・内面反射フレア・ゴーストを根絶</text>
          ${t(276,132,128,13,"JPO 2H081 遮光迷路の高精度化","#f5f3ff","#7c3aed","#4c1d95",6.5)}
        `,caption:"開口内周の60°マイクロ鋸歯状溝で3重反射吸収し、斜光反射を2.7×10⁻⁵へ低減"});case"shutter_internal_nd_shield_bay":return e({code:"SH150",title:"シャッター直後 連動格納式・内蔵ND保護機構",viewTag:"シネマ連動",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: ND filter bay right behind shutter -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">シャッター幕〜センサー間の薄型NDガイド室</text>
          <!-- Shutter plane -->
          <rect x="34" y="54" width="10" height="62" rx="1.5" fill="#1e293b"/>
          <text x="39" y="125" text-anchor="middle" font-size="6.2" font-weight="700" fill="#1e293b">幕</text>
          <!-- Retractable ND filter + guide rail -->
          <rect x="70" y="52" width="16" height="66" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-dasharray="2.5 1.5"/>
          <rect x="73" y="58" width="10" height="44" rx="1.5" fill="#38bdf8" opacity="0.8" stroke="#0369a1"/>
          <line x1="78" y1="106" x2="78" y2="117" stroke="#0284c7" stroke-width="1.5" marker-end="url(#a-SH150-blue)"/>
          <text x="116" y="72" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0369a1">電動スライドND</text>
          <text x="116" y="83" text-anchor="middle" font-size="6.2" fill="#475569">保護幕インターロック</text>
          <!-- Sensor plane -->
          <rect x="156" y="54" width="12" height="62" rx="1.5" fill="#0f172a" stroke="#0ea5e9"/>
          <text x="162" y="125" text-anchor="middle" font-size="6.2" font-weight="700" fill="#0284c7">CMOS</text>
          <!-- Optical ray passing through -->
          <line x1="18" y1="84" x2="154" y2="84" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#a-SH150-amber)"/>
          ${t(104,136,158,12,"JP2023-128253A ND挿抜と幕干渉ゼロ","#e0f2fe","#0284c7","#075985",6.4)}
          <!-- Right: Optical path length shift -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">ND挿入時の光路長補償</text>
          <rect x="212" y="52" width="128" height="30" rx="4" fill="#f0f9ff" stroke="#38bdf8"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#0369a1" style="font-family:${i};">Δz = t·(1 − 1/n)</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.3" fill="#0284c7">ダミーガラスorAF連携でピント維持</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.5" fill="#334155">・電子可変NDと機械シャッター共存</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.5" fill="#334155">・レンズ交換時の防塵シャッター協調</text>
          ${t(276,132,128,13,"ハイブリッド機/シネマ機へ発展","#f0f9ff","#0ea5e9","#0c4a6e",6.5)}
        `,caption:"シャッター直後の防塵レールで内蔵NDを挿抜し、保護幕連動と光路補償を協調"});case"shutter_antistick_nonmag_shim":return e({code:"SH151",title:"残留磁気張り付き防止・非磁性極薄シム",viewTag:"電磁解除",accent:"#dc2626",headerBg:"#fef2f2",body:`
          <!-- Left: Yoke + Non-magnetic 50um shim + Armature -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">パーマロイ鉄心端面＋非磁性シム (30–80 μm)</text>
          <!-- U-core permalloy electromagnet -->
          <path d="M26,56 L78,56 L78,72 L44,72 L44,98 L78,98 L78,114 L26,114 Z" fill="#475569" stroke="#1e293b"/>
          <rect x="30" y="74" width="22" height="22" fill="#d97706" rx="2"/>
          <text x="41" y="87" text-anchor="middle" font-size="6.3" font-weight="700" fill="#ffffff">Coil</text>
          <!-- Ultra-thin non-magnetic BeCu / PI shim -->
          <rect x="79" y="54" width="7" height="62" fill="#eab308" stroke="#a16207"/>
          <text x="82.5" y="124" text-anchor="middle" font-size="6.3" font-weight="800" fill="#b45309">50μmシム</text>
          <!-- Armature iron block releasing cleanly -->
          <rect x="89" y="58" width="22" height="54" rx="2" fill="#94a3b8" stroke="#334155"/>
          <line x1="115" y1="85" x2="156" y2="85" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH151-red)"/>
          <text x="148" y="76" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">瞬間離脱!</text>
          <text x="148" y="100" text-anchor="middle" font-size="6.2" fill="#475569">磁気回路に極小</text>
          <text x="148" y="109" text-anchor="middle" font-size="6.2" fill="#475569">空隙を強制形成</text>
          ${t(104,136,160,12,"US3466993A 残留磁気張り付き完全防止","#fee2e2","#dc2626","#991b1b",6.4)}
          <!-- Right: Residual force drop curve -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">シム厚み vs 残留吸着力</text>
          <line x1="218" y1="108" x2="338" y2="108" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH151-slate)"/>
          <line x1="218" y1="108" x2="218" y2="52" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH151-slate)"/>
          <path d="M222,58 Q242,88 272,98 T332,104" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <circle cx="256" cy="92" r="3.5" fill="#059669"/>
          <text x="292" y="84" text-anchor="middle" font-size="6.4" font-weight="700" fill="#047857">50 μm最適点</text>
          <text x="292" y="93" text-anchor="middle" font-size="6.2" fill="#047857">分離遅延 &gt;60%削減</text>
          <text x="276" y="119" text-anchor="middle" font-size="6.2" fill="#475569" style="font-family:${i};">F_rem ∝ B_r²/(1+μ_r·δ/l)²</text>
          ${t(276,134,126,12,"1/8000 s 露出ジッタを極小化","#fef2f2","#ef4444","#991b1b",6.5)}
        `,caption:"吸着面に50 μm非磁性シムを挟み、通電OFF後の残留磁気張り付きを60%以上削減"});case"shutter_smco_bias_shunt_screw":return e({code:"SH152",title:"SmCo温度安定バイアス磁石＆磁束シャントねじ",viewTag:"磁束校正",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: Hybrid electromagnet + SmCo + adjustable iron shunt screw -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">無通電保持SmCo磁石＋工場ゼロ点校正ねじ</text>
          <!-- Iron yoke + SmCo magnet -->
          <rect x="28" y="64" width="32" height="44" rx="2" fill="#7c3aed"/>
          <text x="44" y="84" text-anchor="middle" font-size="6.6" font-weight="800" fill="#ffffff">SmCo</text>
          <text x="44" y="94" text-anchor="middle" font-size="5.9" fill="#ede9fe">−0.03%/°C</text>
          <rect x="60" y="64" width="76" height="14" fill="#475569"/>
          <rect x="60" y="94" width="76" height="14" fill="#475569"/>
          <!-- Release demag coil -->
          <rect x="92" y="59" width="26" height="24" rx="2" fill="#f59e0b" stroke="#92400e"/>
          <text x="105" y="73" text-anchor="middle" font-size="6" font-weight="700" fill="#ffffff">打消コイル</text>
          <!-- Adjustable shunt screw bypassing flux -->
          <rect x="70" y="75" width="12" height="22" fill="#0ea5e9" stroke="#0369a1"/>
          <line x1="76" y1="48" x2="76" y2="74" stroke="#0284c7" stroke-width="1.3" marker-end="url(#a-SH152-blue)"/>
          <text x="148" y="56" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0284c7">磁束バイパス</text>
          <text x="148" y="65" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0284c7">シャントねじ</text>
          <!-- Armature -->
          <rect x="142" y="64" width="18" height="44" rx="2" fill="#94a3b8" stroke="#334155"/>
          ${t(104,133,160,12,"−20〜+60 °Cでも保持力ほぼ不変","#ede9fe","#7c3aed","#4c1d95",6.5)}
          <!-- Right: Flux balance equation -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">3磁束バランス精密校正</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#f5f3ff" stroke="#8b5cf6"/>
          <text x="276" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#6d28d9" style="font-family:${i};">Φ_hold = Φ_SmCo</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.6" font-weight="700" fill="#5b21b6" style="font-family:${i};">− Φ_shunt(z) − Φ_coil</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・NdFeB比 温度ドリフト 1/4 のSmCo</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・シャントねじで個体差を0点調整</text>
          ${t(276,132,128,13,"微小逆電流パルスで即座に解除","#f5f3ff","#7c3aed","#4c1d95",6.5)}
        `,caption:"SmCo磁石と磁束シャント微調ねじで、極寒〜真夏まで個体差ゼロの解除精度を維持"});case"shutter_self_bonding_coil_bobbin":return e({code:"SH153",title:"自己融着エナメル線＆ボビン引出スリット",viewTag:"高占積巻線",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Left: Orthocyclic aligned self-bonding coil cross-section -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">熱風融着・整列巻きボビン断面</text>
          <!-- Bobbin flanges -->
          <rect x="26" y="54" width="10" height="58" rx="1.5" fill="#334155"/>
          <rect x="150" y="54" width="10" height="58" rx="1.5" fill="#334155"/>
          <rect x="36" y="98" width="114" height="8" fill="#475569"/>
          <!-- Wire leadout slit & wrapping pin -->
          <rect x="160" y="96" width="24" height="7" rx="1.5" fill="#94a3b8" stroke="#334155"/>
          <text x="172" y="92" text-anchor="middle" font-size="6" font-weight="700" fill="#0f172a">からげピン</text>
          <!-- Orthocyclic hexagonal packed copper wires -->
          <g fill="#f59e0b" stroke="#92400e" stroke-width="0.7">
            <circle cx="44" cy="91" r="5.5"/><circle cx="56" cy="91" r="5.5"/><circle cx="68" cy="91" r="5.5"/><circle cx="80" cy="91" r="5.5"/><circle cx="92" cy="91" r="5.5"/><circle cx="104" cy="91" r="5.5"/><circle cx="116" cy="91" r="5.5"/><circle cx="128" cy="91" r="5.5"/><circle cx="140" cy="91" r="5.5"/>
            <circle cx="50" cy="81" r="5.5"/><circle cx="62" cy="81" r="5.5"/><circle cx="74" cy="81" r="5.5"/><circle cx="86" cy="81" r="5.5"/><circle cx="98" cy="81" r="5.5"/><circle cx="110" cy="81" r="5.5"/><circle cx="122" cy="81" r="5.5"/><circle cx="134" cy="81" r="5.5"/>
            <circle cx="44" cy="71" r="5.5"/><circle cx="56" cy="71" r="5.5"/><circle cx="68" cy="71" r="5.5"/><circle cx="80" cy="71" r="5.5"/><circle cx="92" cy="71" r="5.5"/><circle cx="104" cy="71" r="5.5"/><circle cx="116" cy="71" r="5.5"/><circle cx="128" cy="71" r="5.5"/><circle cx="140" cy="71" r="5.5"/>
          </g>
          <text x="93" y="61" text-anchor="middle" font-size="6.4" font-weight="700" fill="#b45309">熱風ボンド層で一体固化（巻崩れゼロ）</text>
          ${t(104,132,160,12,"占積率 f_fill = 0.72〜0.78 の超高密度","#fef3c7","#d97706","#78350f",6.5)}
          <!-- Right: Benefits -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">極細巻線 (φ0.05 mm) 保護</text>
          <text x="276" y="62" text-anchor="middle" font-size="6.6" font-weight="700" fill="#b45309">① 500k回振動での断線ゼロ</text>
          <text x="276" y="74" text-anchor="middle" font-size="6.3" fill="#475569">コイル全体が固まり線同士が擦れない</text>
          <text x="276" y="92" text-anchor="middle" font-size="6.6" font-weight="700" fill="#0369a1">② 引出スリット＆からげピン</text>
          <text x="276" y="104" text-anchor="middle" font-size="6.3" fill="#475569">巻始め端線をフランジ溝で安全保護</text>
          ${t(276,130,128,13,"低抵抗・高速立ち上がり電磁石","#fffbeb","#f59e0b","#92400e",6.5)}
        `,caption:"熱風融着線の最密整列巻きと引出スリットで、高占積率と50万回耐振断線防止を両立"});case"shutter_rotary_pm_direct_actuator":return e({code:"SH154",title:"永久磁石ローター直動ロータリーアクチュエータ",viewTag:"直動駆動",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Left: Radial magnetized rotor inside open-ring stator -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">径方向2極PM回転子＋開放C型ステータ</text>
          <!-- Open C-ring stator -->
          <path d="M56,64 A34,34 0 1,0 132,64 L122,71 A22,22 0 1,1 66,71 Z" fill="#475569" stroke="#1e293b"/>
          <!-- Drive coil on stator leg -->
          <rect x="82" y="106" width="24" height="14" rx="2" fill="#f59e0b" stroke="#92400e"/>
          <text x="94" y="115.5" text-anchor="middle" font-size="6" font-weight="700" fill="#ffffff">Coil</text>
          <!-- Radial magnetized N/S rotor -->
          <path d="M94,68 A16,16 0 0,1 94,100 Z" fill="#dc2626"/>
          <path d="M94,68 A16,16 0 0,0 94,100 Z" fill="#2563eb"/>
          <text x="86" y="87" text-anchor="middle" font-size="6.8" font-weight="800" fill="#ffffff">S</text>
          <text x="102" y="87" text-anchor="middle" font-size="6.8" font-weight="800" fill="#ffffff">N</text>
          <!-- Direct drive lever arm -->
          <rect x="92" y="48" width="44" height="7" rx="2" fill="#0284c7"/>
          <circle cx="132" cy="51.5" r="3" fill="#f59e0b"/>
          <text x="150" y="55" font-size="6.3" font-weight="700" fill="#1d4ed8">直結ピン</text>
          ${t(99,134,152,12,"CN101432952A ギアレス静音直動","#dbeafe","#2563eb","#1e40af",6.5)}
          <!-- Right: Linear torque + detent formula -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">双安定ディテント＋線形駆動</text>
          <rect x="202" y="52" width="138" height="30" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="271" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8" style="font-family:${i};">T = K_t(θ)·I + T_det</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.2" fill="#1e40af">正逆電流で開閉、終端は無通電吸着</text>
          <text x="271" y="98" text-anchor="middle" font-size="6.5" fill="#334155">・バネ・チャージカム不要の保護幕駆動</text>
          <text x="271" y="111" text-anchor="middle" font-size="6.5" fill="#334155">・極めて静かで省電力なダイレクト駆動</text>
          ${t(271,132,136,13,"保護シールド幕・補助制御に最適","#eff6ff","#2563eb","#1e40af",6.5)}
        `,caption:"径方向着磁PMローターと開放ステータで、正逆駆動＋無通電保持をギアレス実現"});case"shutter_intermittent_clutch_gear":return e({code:"SH155",title:"チャージ完了自動切離し 欠歯セクタギア",viewTag:"慣性遮断",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Intermittent toothless sector gear -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">欠歯ゾーン到達で駆動系を自動デカップル</text>
          <!-- Sector gear (left side teeth, right side missing teeth) -->
          <circle cx="80" cy="86" r="28" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <path d="M52,72 L46,70 L47,78 L52,78 M50,86 L44,86 L45,93 L51,92 M56,100 L50,104 L55,109 L60,104" fill="#334155"/>
          <path d="M98,64 A28,28 0 0,1 98,108" fill="none" stroke="#059669" stroke-width="3" stroke-dasharray="3 2"/>
          <text x="80" y="89" text-anchor="middle" font-size="6.4" font-weight="800" fill="#0f172a">欠歯ギア</text>
          <!-- Mating curtain pinion sitting in toothless gap -->
          <circle cx="136" cy="86" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <text x="136" y="89" text-anchor="middle" font-size="6.3" font-weight="700" fill="#92400e">幕側ギア</text>
          <text x="113" y="61" text-anchor="middle" font-size="6.5" font-weight="700" fill="#059669">欠歯空隙</text>
          <line x1="113" y1="64" x2="113" y2="80" stroke="#059669" stroke-width="1.2" marker-end="url(#a-SH155-green)"/>
          ${t(104,132,160,12,"露光瞬間は減速機・モーター慣性ゼロ!","#dcfce7","#16a34a","#166534",6.5)}
          <!-- Right: Reflected inertia formula -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">反射慣性 N²·J_m を遮断</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="276" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#047857" style="font-family:${i};">J_rel = J_curt + J_link</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.3" fill="#065f46">（N² × J_motor を完全カット）</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・チャージ時だけ歯が噛み合う</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・走行時は羽根とリンクだけの超軽量</text>
          ${t(276,132,128,13,"JPO 2H081 BB28 遊星スイング連動","#ecfdf5","#10b981","#065f46",6.4)}
        `,caption:"チャージ完了位置に欠歯ゾーンを設け、シャッター走行瞬間のモーター反射慣性を完全遮断"});case"shutter_oneway_wrap_spring_clutch":return e({code:"SH156",title:"一方向コイル巻き締めスプリングクラッチ",viewTag:"無音逆止",accent:"#0d9488",headerBg:"#f0fdfa",body:`
          <!-- Left: Wrap spring clutching two abutted hubs -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">突き合わせハブ外周の 7.5 ターン角線コイル</text>
          <!-- Input & Output hubs -->
          <rect x="26" y="70" width="76" height="32" rx="2" fill="#475569"/>
          <text x="64" y="89" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">入力ハブ</text>
          <rect x="104" y="70" width="76" height="32" rx="2" fill="#0284c7"/>
          <text x="142" y="89" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">出力ハブ</text>
          <!-- Helical wrap coils straddling the gap -->
          <g fill="none" stroke="#f59e0b" stroke-width="3">
            <line x1="68" y1="64" x2="74" y2="108"/><line x1="78" y1="64" x2="84" y2="108"/>
            <line x1="88" y1="64" x2="94" y2="108"/><line x1="98" y1="64" x2="104" y2="108"/>
            <line x1="108" y1="64" x2="114" y2="108"/><line x1="118" y1="64" x2="124" y2="108"/>
            <line x1="128" y1="64" x2="134" y2="108"/>
          </g>
          <text x="62" y="57" text-anchor="middle" font-size="6.3" font-weight="700" fill="#059669">正転：自己締付けロック</text>
          <text x="146" y="118" text-anchor="middle" font-size="6.3" font-weight="700" fill="#dc2626">逆転：拡径し無音空転</text>
          ${t(104,135,160,12,"爪ラチェット音ゼロ・遊び &lt; 0.5°","#ccfbf1","#0d9488","#115e59",6.5)}
          <!-- Right: Capstan / Euler belt friction law -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">オイラー指数トルク増幅</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#f0fdfa" stroke="#14b8a6"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e" style="font-family:${i};">T = T₀·(e^(2πμN)−1)</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.3" fill="#047857">N = 7.5 巻で微小予圧を数百倍増幅</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・直径 φ5 mm で高バネ反力を保持</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・静音連写時のギア逆転戻り防止</text>
          ${t(276,132,128,13,"JPO 2H081 BB28 / CC14 逆止機構","#f0fdfa","#0d9488","#115e59",6.5)}
        `,caption:"角線コイルの指数摩擦締付けで正転ロック・逆転無音空転し、遊び0.5°未満で逆止"});case"shutter_cam_deadpoint_detent":return e({code:"SH157",title:"チャージカム トグル死点ディテント＆補助爪",viewTag:"無電力保持",accent:"#6366f1",headerBg:"#eef2ff",body:`
          <!-- Left: Potential energy valley at TDC -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">カム頂上（死点 TDC）の安定くぼみポケット</text>
          <!-- Energy profile curve U(theta) -->
          <path d="M24,110 C48,108 66,56 86,56 C94,56 96,72 104,72 C112,72 114,56 122,56 C142,56 154,108 176,110" fill="none" stroke="#6366f1" stroke-width="2.2"/>
          <!-- Follower roller sitting snugly in TDC detent valley -->
          <circle cx="104" cy="66" r="5.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>
          <line x1="104" y1="76" x2="104" y2="112" stroke="#6366f1" stroke-width="1" stroke-dasharray="2.5 2"/>
          <text x="104" y="121" text-anchor="middle" font-size="6.6" font-weight="700" fill="#4338ca">TDC 安定死点（極小ポケット）</text>
          <text x="48" y="66" text-anchor="middle" font-size="6.2" fill="#475569">チャージ</text>
          <text x="156" y="66" text-anchor="middle" font-size="6.2" fill="#059669">レリーズ補助</text>
          ${t(99,135,152,12,"電源OFFでもチャージ姿勢が絶対ズレない","#e0e7ff","#6366f1","#312e81",6.4)}
          <!-- Right: Physics & dual use -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">安定条件＆復帰ストローク活用</text>
          <rect x="202" y="52" width="138" height="30" rx="4" fill="#eef2ff" stroke="#818cf8"/>
          <text x="271" y="65" text-anchor="middle" font-size="6.9" font-weight="700" fill="#3730a3" style="font-family:${i};">dU/dθ=0, d²U/dθ²&gt;0</text>
          <text x="271" y="77" text-anchor="middle" font-size="6.2" fill="#4338ca">ポテンシャル極小による無電力ロック</text>
          <text x="271" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・バネ反力がカム中心を通り負荷ゼロ</text>
          <text x="271" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・復帰動作をレリーズ補助爪に再利用</text>
          ${t(271,132,136,13,"JPO 2H081 CC15–CC16 死点機構","#eef2ff","#6366f1","#312e81",6.5)}
        `,caption:"カム頂上の死点ディテントで無電力待機し、復帰ストロークをレリーズ補助に活用"});case"shutter_motor_pinion_sapphire_thrust":return e({code:"SH158",title:"ヘリカルピニオン＆軸端サファイアスラスト球",viewTag:"静音軸受",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: Helical pinion + shaft + sapphire thrust ball -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">斜歯スラスト力を軸端の点接触球で吸収</text>
          <!-- Coreless motor body -->
          <rect x="20" y="64" width="52" height="44" rx="4" fill="#475569" stroke="#1e293b"/>
          <text x="46" y="89" text-anchor="middle" font-size="6.6" font-weight="700" fill="#ffffff">DC Motor</text>
          <!-- SUS elastic clamp -->
          <path d="M36,59 L56,59 L56,64 L36,64 Z" fill="#94a3b8" stroke="#334155"/>
          <text x="46" y="55" text-anchor="middle" font-size="6" font-weight="700" fill="#334155">SUS弾性クランプ</text>
          <!-- Shaft + Helical pinion -->
          <rect x="72" y="82" width="84" height="8" fill="#cbd5e1" stroke="#334155"/>
          <rect x="92" y="72" width="34" height="28" rx="2" fill="#d97706" stroke="#92400e"/>
          <path d="M96,72 L104,100 M106,72 L114,100 M116,72 L124,100" stroke="#fef3c7" stroke-width="1.3"/>
          <text x="109" y="66" text-anchor="middle" font-size="6.3" font-weight="700" fill="#b45309">焼結ヘリカル斜歯</text>
          <!-- Sapphire/ceramic thrust ball + seat -->
          <circle cx="162" cy="86" r="6" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
          <rect x="169" y="70" width="14" height="32" rx="2" fill="#1e293b"/>
          <line x1="128" y1="86" x2="152" y2="86" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a-SH158-red)"/>
          <text x="154" y="114" text-anchor="middle" font-size="6.3" font-weight="700" fill="#0369a1">スラスト球(点接触)</text>
          ${t(104,134,160,12,"高周波ギヤ唸り音＆軸摩耗を劇的低減","#e0f2fe","#0284c7","#075985",6.5)}
          <!-- Right: Axial force & point-contact torque -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">点接触ロス極小化</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#f0f9ff" stroke="#38bdf8"/>
          <text x="276" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0369a1" style="font-family:${i};">F_ax = F_t · tan β</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.6" font-weight="700" fill="#0284c7" style="font-family:${i};">T = μ·F_ax·r_c → 0</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・接触半径 r_c ≈ 0 で摩擦トルク極小</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・SUS弾性クランプで熱膨張吸収</text>
          ${t(276,132,128,13,"12,000 rpm 高速チャージ耐久","#f0f9ff","#0ea5e9","#0c4a6e",6.5)}
        `,caption:"ヘリカルピニオンの軸推力をサファイア球点接触で受け、摩擦とギヤ唸り音を低減"});case"shutter_uv_sealed_tension_port":return e({code:"SH159",title:"先幕・後幕張力ウォーム調整窓＆UV樹脂封印",viewTag:"工場校正",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: Factory adjustment window + worm gear + UV resin seal -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">工場調整窓 → マイクロドライバ → UV硬化封印</text>
          <!-- Chassis wall with port window -->
          <rect x="24" y="66" width="54" height="12" fill="#334155"/>
          <rect x="122" y="66" width="62" height="12" fill="#334155"/>
          <!-- UV cured violet resin dome sealing port -->
          <path d="M78,68 Q100,52 122,68 L122,78 L78,78 Z" fill="#8b5cf6" opacity="0.72" stroke="#6d28d9" stroke-width="1.2"/>
          <text x="100" y="55" text-anchor="middle" font-size="6.4" font-weight="800" fill="#6d28d9">UV硬化ロック樹脂</text>
          <!-- Tension worm drum below -->
          <circle cx="100" cy="100" r="16" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>
          <line x1="90" y1="100" x2="110" y2="100" stroke="#451a03" stroke-width="2.2"/>
          <text x="150" y="96" text-anchor="middle" font-size="6.3" font-weight="700" fill="#92400e">張力微調</text>
          <text x="150" y="105" text-anchor="middle" font-size="6.3" font-weight="700" fill="#92400e">ウォーム</text>
          <text x="46" y="102" text-anchor="middle" font-size="6.2" fill="#475569">先幕/後幕</text>
          <text x="46" y="111" text-anchor="middle" font-size="6.2" fill="#475569">独立2窓</text>
          ${t(104,134,160,12,"調整後 365 nm UV照射で1秒完全固定","#ede9fe","#7c3aed","#4c1d95",6.5)}
          <!-- Right: Curtain speed matching -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">先幕・後幕の幕速一致精度</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#f5f3ff" stroke="#8b5cf6"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#6d28d9" style="font-family:${i};">|t₁ − t₂| ≤ 0.05 ms</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.3" fill="#5b21b6">1/8000 s 上下露出ムラ ≤ ±0.2 EV</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・バネ個体差を工場で全数微調</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・50万回振動でも絶対緩まない</text>
          ${t(276,132,128,13,"防塵封止と緩み止めを同時達成","#f5f3ff","#7c3aed","#4c1d95",6.5)}
        `,caption:"先幕・後幕張力を0.05 ms精度へ工場校正後、調整窓ごとUV硬化樹脂で永久封印"});case"shutter_blackout_2stage_prep_cam":return e({code:"SH160",title:"ブラックアウト短縮 2段階先幕準備カム",viewTag:"連写高速化",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Timeline comparison: Conventional vs 2-stage parallel prep -->
          <rect x="12" y="29" width="336" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="180" y="42" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">US20210096445A1：2段階準備カム (286A2/286B2) による暗転短縮</text>
          <!-- Row 1: Conventional sequential blackout -->
          <text x="20" y="61" font-size="6.8" font-weight="700" fill="#64748b">従来（逐次）</text>
          <rect x="76" y="52" width="54" height="16" rx="2" fill="#94a3b8"/>
          <text x="103" y="62.5" text-anchor="middle" font-size="6.3" fill="#ffffff">LV / AF</text>
          <rect x="132" y="52" width="62" height="16" rx="2" fill="#dc2626"/>
          <text x="163" y="62.5" text-anchor="middle" font-size="6.3" font-weight="700" fill="#ffffff">先幕閉鎖準備</text>
          <rect x="196" y="52" width="44" height="16" rx="2" fill="#1e293b"/>
          <text x="218" y="62.5" text-anchor="middle" font-size="6.3" fill="#ffffff">露光</text>
          <rect x="242" y="52" width="58" height="16" rx="2" fill="#dc2626"/>
          <text x="271" y="62.5" text-anchor="middle" font-size="6.3" font-weight="700" fill="#ffffff">チャージ復帰</text>
          <text x="322" y="62.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#dc2626">暗転長</text>
          <!-- Row 2: 2-stage overlapped prep -->
          <text x="20" y="96" font-size="6.8" font-weight="700" fill="#0284c7">2段階準備</text>
          <rect x="76" y="80" width="54" height="12" rx="2" fill="#38bdf8"/>
          <text x="103" y="88.5" text-anchor="middle" font-size="6.1" font-weight="700" fill="#0c4a6e">LV / AF 同時</text>
          <rect x="76" y="94" width="54" height="12" rx="2" fill="#059669"/>
          <text x="103" y="102.5" text-anchor="middle" font-size="6.1" font-weight="700" fill="#ffffff">第1段先行準備</text>
          <rect x="132" y="84" width="26" height="18" rx="2" fill="#0284c7"/>
          <text x="145" y="95.5" text-anchor="middle" font-size="6" font-weight="700" fill="#ffffff">2段</text>
          <rect x="160" y="84" width="44" height="18" rx="2" fill="#1e293b"/>
          <text x="182" y="95.5" text-anchor="middle" font-size="6.3" fill="#ffffff">露光</text>
          <rect x="206" y="84" width="44" height="18" rx="2" fill="#0284c7"/>
          <text x="228" y="95.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">高速復帰</text>
          <!-- Saved time highlight -->
          <rect x="252" y="84" width="48" height="18" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-dasharray="2.5 1.5"/>
          <text x="276" y="95.5" text-anchor="middle" font-size="6.6" font-weight="800" fill="#15803d">−30%短縮!</text>
          <!-- Formula bar -->
          <text x="180" y="119" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0f172a" style="font-family:${i};">t_blackout = t_total − t_overlap(Prep1 ∥ LV_AF)</text>
          ${t(180,134,290,13,"独立第2駆動レバーで待機中に準備を先取りしEVF暗転を大幅圧縮","#e0f2fe","#0284c7","#075985",6.5)}
        `,caption:"LV/AF中に第1段準備を先行完了する2段階カムで、連写ブラックアウトを約30%短縮"});case"shutter_eddy_current_self_brake":return e({code:"SH161",title:"非接触 渦電流磁気ダンピングブレーキ",viewTag:"非接触制動",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Copper conductor vane entering permanent magnet gap -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">JP6511143B2 / US10133153B2 渦電流ブレーキ</text>
          <!-- Upper N magnet & Lower S magnet -->
          <rect x="88" y="50" width="66" height="16" rx="2" fill="#dc2626"/>
          <text x="121" y="61" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff">N 極（固定磁石）</text>
          <rect x="88" y="102" width="66" height="16" rx="2" fill="#2563eb"/>
          <text x="121" y="113" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff">S 極（磁気ヨーク）</text>
          <!-- B field lines -->
          <line x1="104" y1="66" x2="104" y2="100" stroke="#7c3aed" stroke-width="1" stroke-dasharray="2 1.5" marker-end="url(#a-SH161-purple)"/>
          <line x1="138" y1="66" x2="138" y2="100" stroke="#7c3aed" stroke-width="1" stroke-dasharray="2 1.5" marker-end="url(#a-SH161-purple)"/>
          <!-- Moving Copper plate vane -->
          <rect x="24" y="76" width="114" height="16" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>
          <text x="64" y="86.5" text-anchor="middle" font-size="6.6" font-weight="800" fill="#ffffff">無酸素銅ムーバー</text>
          <!-- Eddy current swirl -->
          <ellipse cx="120" cy="84" rx="11" ry="5" fill="none" stroke="#ffffff" stroke-width="1.3" stroke-dasharray="3 1.5"/>
          <!-- Velocity vs Braking force arrows -->
          <line x1="26" y1="67" x2="64" y2="67" stroke="#0284c7" stroke-width="1.6" marker-end="url(#a-SH161-blue)"/>
          <text x="45" y="62" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0284c7">速度 v</text>
          <line x1="176" y1="84" x2="146" y2="84" stroke="#059669" stroke-width="2" marker-end="url(#a-SH161-green)"/>
          <text x="166" y="76" text-anchor="middle" font-size="6.4" font-weight="800" fill="#047857">F_eddy</text>
          ${t(104,134,160,12,"非接触・摩耗粉ゼロ・無音ソフト制動","#dcfce7","#16a34a","#166534",6.5)}
          <!-- Right: Lorentz braking law -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">速度比例の理想ダンパー</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#047857" style="font-family:${i};">F = −σ·B²·A·d·v</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.3" fill="#065f46">速いほど強く効き停止寸前にゼロ</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・バウンド反発ゼロ（熱へ静かに散逸）</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・ゴム劣化なし＝永久一定性能</text>
          ${t(276,132,128,13,"物理接触ゼロの究極ブレーキ機構","#ecfdf5","#10b981","#065f46",6.5)}
        `,caption:"磁界中へ銅ムーバーが突入して渦電流ブレーキを発生、非接触・摩耗粉ゼロ・無反発で静かに減速"});case"shutter_wedge_friction_brake":return e({code:"SH162",title:"12° くさび形セルフロック摩擦ブレーキ",viewTag:"無反発制動",accent:"#ea580c",headerBg:"#fff7ed",body:`
          <!-- Left: 12-degree wedge brake shoe geometry -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">US7708478B2 くさび角 θ = 12° セルフロック</text>
          <!-- Fixed angled brake rail -->
          <polygon points="24,116 178,116 178,86 24,108" fill="#475569"/>
          <text x="114" y="110" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">固定傾斜ガイドレール</text>
          <!-- Wedge shoe being driven right -->
          <polygon points="62,74 132,74 132,92 62,102" fill="#f97316" stroke="#9a3412" stroke-width="1.2"/>
          <text x="97" y="88" text-anchor="middle" font-size="6.7" font-weight="800" fill="#ffffff">12° くさびシュー</text>
          <!-- Top friction guide -->
          <rect x="24" y="62" width="154" height="11" fill="#334155"/>
          <!-- Impact arrow -->
          <line x1="28" y1="86" x2="58" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#a-SH162-red)"/>
          <text x="41" y="80" text-anchor="middle" font-size="6.3" font-weight="700" fill="#dc2626">突入</text>
          <!-- Angle callout -->
          <text x="155" y="82" text-anchor="middle" font-size="6.8" font-weight="800" fill="#c2410c" style="font-family:${i};">θ=12°</text>
          ${t(104,134,160,12,"ドアストッパー原理で跳ね返りを完全殺傷","#ffedd5","#ea580c","#9a3412",6.4)}
          <!-- Right: Self-locking friction inequality -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">セルフロック数理条件</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#fff7ed" stroke="#fb923c"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#c2410c" style="font-family:${i};">tan 12° (0.213)</text>
          <text x="276" y="78" text-anchor="middle" font-size="7" font-weight="800" fill="#059669" style="font-family:${i};">&lt; μ_static (0.35)</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・食い込むほど垂直抗力 N が増大</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・チャージ時に逆押しで軽く解除</text>
          ${t(276,132,128,13,"画面端バウンド露光ムラを根絶","#fff7ed","#f97316","#9a3412",6.5)}
        `,caption:"くさび角12°(tan θ&lt;μ)の自己食い込み摩擦で、終端リバウンドを完全封殺"});case"shutter_multileaf_coulomb_damper":return e({code:"SH163",title:"多層重ね板ばね クーロン層間摩擦ダンパー",viewTag:"層間減衰",accent:"#0891b2",headerBg:"#ecfeff",body:`
          <!-- Left: Multi-leaf laminated spring stack -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">JP2015219517A 4層板ばねの層間滑り摩擦</text>
          <!-- Clamped anchor block -->
          <rect x="20" y="62" width="22" height="52" rx="2" fill="#334155"/>
          <!-- 4 curved laminated phosphor-bronze leaves -->
          <path d="M42,72 Q104,70 166,86" fill="none" stroke="#d97706" stroke-width="3.6"/>
          <path d="M42,80 Q100,79 156,94" fill="none" stroke="#0284c7" stroke-width="3.6"/>
          <path d="M42,88 Q96,88 144,101" fill="none" stroke="#0891b2" stroke-width="3.6"/>
          <path d="M42,96 Q92,96 132,108" fill="none" stroke="#475569" stroke-width="3.6"/>
          <!-- Impact arrow on tip -->
          <line x1="166" y1="54" x2="166" y2="80" stroke="#dc2626" stroke-width="1.8" marker-end="url(#a-SH163-red)"/>
          <text x="140" y="61" text-anchor="middle" font-size="6.4" font-weight="700" fill="#dc2626">幕レバー衝突</text>
          <!-- Inter-leaf micro-slip arrows -->
          <text x="104" y="118" text-anchor="middle" font-size="6.4" font-weight="700" fill="#0e7490">曲げたわみ時に板同士が微小ズレ Δs して熱散逸</text>
          ${t(104,134,160,12,"単板ばねと違い跳ね返さず衝撃吸収","#cffafe","#0891b2","#155e75",6.5)}
          <!-- Right: Hysteresis energy loop -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">ヒステリシス吸収ループ</text>
          <line x1="218" y1="108" x2="338" y2="108" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH163-slate)"/>
          <line x1="218" y1="108" x2="218" y2="52" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH163-slate)"/>
          <!-- Filled hysteresis loop -->
          <path d="M220,106 Q264,58 326,58 Q284,102 220,106 Z" fill="#06b6d4" opacity="0.28" stroke="#0891b2" stroke-width="1.8"/>
          <text x="276" y="84" text-anchor="middle" font-size="6.6" font-weight="800" fill="#0e7490">ΔE ≈ 50%</text>
          <text x="276" y="94" text-anchor="middle" font-size="6.1" fill="#155e75">1半周期で半減</text>
          <text x="276" y="119" text-anchor="middle" font-size="6.2" fill="#475569" style="font-family:${i};">ΔE = Σ 2·μ·N_i·Δs_i</text>
          ${t(276,134,128,12,"極寒でも硬化しない金属ダンパー","#ecfeff","#06b6d4","#164e63",6.5)}
        `,caption:"4層重ね板ばねの層間クーロン摩擦で低温劣化なく衝撃エネルギーの約50%を吸収"});case"shutter_squeeze_film_air_pocket":return e({code:"SH164",title:"終端 スクイーズフィルム圧縮空気膜ブレーキ",viewTag:"流体減衰",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Left: Blade entering narrow air pocket with micro-orifice -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">極狭隙間 h への突入で空気膜が急硬化</text>
          <!-- Pocket wall with micro-orifice vent -->
          <path d="M26,56 L176,56 L176,112 L108,112 L108,104 L166,104 L166,64 L26,64 Z" fill="#334155"/>
          <rect x="26" y="104" width="72" height="8" fill="#334155"/>
          <!-- Micro-orifice exhaust arrow -->
          <line x1="103" y1="102" x2="103" y2="122" stroke="#0284c7" stroke-width="1.6" marker-end="url(#a-SH164-blue)"/>
          <text x="144" y="122" text-anchor="middle" font-size="6.3" font-weight="700" fill="#0369a1">φ0.3 mm オリフィス排気</text>
          <!-- Approaching blade compressing blue air cushion -->
          <rect x="34" y="76" width="118" height="12" rx="2" fill="#0f172a"/>
          <text x="93" y="84.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">高速羽根 (v_blade)</text>
          <rect x="34" y="89" width="128" height="14" rx="2" fill="#38bdf8" opacity="0.45"/>
          <text x="98" y="99" text-anchor="middle" font-size="6.6" font-weight="800" fill="#0369a1">圧縮空気クッション (隙間 h)</text>
          <line x1="93" y1="67" x2="93" y2="75" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a-SH164-red)"/>
          ${t(104,136,158,12,"空気の粘性だけでソフトランディング","#dbeafe","#2563eb","#1e40af",6.5)}
          <!-- Right: Inverse cube law 1/h^3 -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">隙間 h の3乗に反比例！</text>
          <rect x="212" y="52" width="128" height="32" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="276" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1d4ed8" style="font-family:${i};">F ∝ (μ·L·W³/h³)·v</text>
          <text x="276" y="78" text-anchor="middle" font-size="6.3" fill="#1e40af">隙間が半分でブレーキ力 8倍!</text>
          <text x="276" y="99" text-anchor="middle" font-size="6.5" fill="#334155">・途中は空気抵抗ゼロで超高速</text>
          <text x="276" y="112" text-anchor="middle" font-size="6.5" fill="#334155">・衝突直前 0.1 mm で急峻エア制動</text>
          ${t(276,132,128,13,"JPO 2H081 流体空圧ダンパー","#eff6ff","#2563eb","#1e40af",6.5)}
        `,caption:"終端の極狭ポケット＋排気オリフィスで1/h³に急増する圧縮空気膜ブレーキを形成"});default:return null}}function v(l){switch(l){case"shutter_slotted_elastomer_ring":return e({code:"SH165",title:"U字スリット多層たわみ 2段階剛性バンパー",viewTag:"2段緩衝",accent:"#ea580c",headerBg:"#fff7ed",body:`
          <!-- Left: Metal core + slotted elastomer ring -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">金属コア内蔵＋U字逃がしスリット構造</text>
          <!-- Outer elastomer ring with crescent air slits -->
          <circle cx="99" cy="86" r="32" fill="#f97316" stroke="#9a3412" stroke-width="1.4"/>
          <!-- Two U-shaped deflection slits -->
          <path d="M77,73 A24,24 0 0,1 121,73" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M77,99 A24,24 0 0,0 121,99" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Inner eccentric metal core -->
          <circle cx="99" cy="86" r="13" fill="#64748b" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="102" cy="86" r="5" fill="#e2e8f0" stroke="#334155"/>
          <text x="41" y="75" text-anchor="middle" font-size="6.3" font-weight="700" fill="#c2410c">U字スリット</text>
          <text x="155" y="100" text-anchor="middle" font-size="6.3" font-weight="700" fill="#334155">偏心金属芯</text>
          ${t(99,134,152,12,"1段目やわらか受取 → 2段目底付き防止","#ffedd5","#ea580c","#9a3412",6.4)}
          <!-- Right: Piecewise 2-stage F(x) curve -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">非線形 2段階ばね剛性 F(x)</text>
          <line x1="210" y1="110" x2="338" y2="110" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH165-slate)"/>
          <line x1="210" y1="110" x2="210" y2="52" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH165-slate)"/>
          <!-- Soft slope k1 then steep slope k2=4*k1 -->
          <polyline points="210,110 278,94 324,56" fill="none" stroke="#ea580c" stroke-width="2.3"/>
          <line x1="278" y1="94" x2="278" y2="110" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <text x="244" y="93" text-anchor="middle" font-size="6.5" font-weight="700" fill="#059669">k₁（軟）</text>
          <text x="308" y="84" text-anchor="middle" font-size="6.5" font-weight="700" fill="#dc2626">k₂≈4k₁（硬）</text>
          <text x="278" y="120" text-anchor="middle" font-size="6.2" fill="#475569">スリット閉鎖点 δ</text>
          ${t(271,134,136,12,"低騒音着地＋フル衝撃受止め両立","#fff7ed","#f97316","#9a3412",6.5)}
        `,caption:"U字スリットが軟着地し閉鎖後に4倍剛性化する2段階バンパーで衝撃音と底付き抑止"});case"shutter_zener_active_flyback":return e({code:"SH166",title:"ツェナー/TVS アクティブクランプ高速消磁回路",viewTag:"電子回路",accent:"#dc2626",headerBg:"#fef2f2",body:`
          <!-- Left: Solenoid + Zener 28V active clamp schematic -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">TI SLVAE59 高速電流遮断トポロジ</text>
          <!-- Vcc rail -->
          <line x1="26" y1="54" x2="162" y2="54" stroke="#dc2626" stroke-width="1.5"/>
          <text x="38" y="51" font-size="6.3" font-weight="700" fill="#dc2626">+V_bat</text>
          <!-- Solenoid inductor L -->
          <rect x="44" y="64" width="26" height="36" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
          <text x="57" y="84" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">L_em</text>
          <line x1="57" y1="54" x2="57" y2="64" stroke="#334155" stroke-width="1.3"/>
          <line x1="57" y1="100" x2="57" y2="112" stroke="#334155" stroke-width="1.3"/>
          <!-- Zener + Diode clamp branch -->
          <line x1="57" y1="60" x2="124" y2="60" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="57" y1="105" x2="124" y2="105" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="100" y="68" width="48" height="28" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="124" y="80" text-anchor="middle" font-size="6.5" font-weight="800" fill="#b91c1c">TVS / Zener</text>
          <text x="124" y="91" text-anchor="middle" font-size="6.7" font-weight="800" fill="#dc2626" style="font-family:${i};">V_Z = 28 V</text>
          <!-- Low-side MOSFET -->
          <rect x="42" y="112" width="30" height="14" rx="2" fill="#1e293b"/>
          <text x="57" y="121.5" text-anchor="middle" font-size="6.3" font-weight="700" fill="#ffffff">FET</text>
          ${t(95,136,148,12,"逆起電力を28Vで急速消費し即消磁","#fee2e2","#dc2626","#991b1b",6.4)}
          <!-- Right: Current decay comparison -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="267" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">電流減衰速度の劇的差（約40倍!）</text>
          <line x1="202" y1="106" x2="338" y2="106" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH166-slate)"/>
          <line x1="202" y1="106" x2="202" y2="52" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH166-slate)"/>
          <!-- Slow diode decay -->
          <path d="M202,60 L220,60 Q254,68 332,102" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="294" y="75" text-anchor="middle" font-size="6.3" fill="#64748b">通常ダイオード 0.7V (遅い)</text>
          <!-- Fast 28V Zener decay -->
          <path d="M202,60 L220,60 L232,106" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <text x="256" y="96" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">28Vクランプ (40×高速!)</text>
          <text x="267" y="119" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1e293b" style="font-family:${i};">t_decay ≈ L·I₀ / (V_Z + V_F)</text>
          ${t(267,134,144,12,"10 μs 級シャッター幕離脱精度を実現","#fef2f2","#ef4444","#991b1b",6.5)}
        `,caption:"逆起電力を28 Vツェナーでアクティブクランプし、コイル電流を約40倍速く遮断"});case"shutter_pwm_bulb_hold_chopper":return e({code:"SH167",title:"BULB発熱防止 ピーク＆ホールドPWMチョッパ",viewTag:"省電力制御",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Peak & Hold current waveform -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">吸着時のみ100% → 保持中は25% PWMチョッパ</text>
          <line x1="24" y1="112" x2="196" y2="112" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH167-slate)"/>
          <line x1="24" y1="112" x2="24" y2="52" stroke="#64748b" stroke-width="1" marker-end="url(#a-SH167-slate)"/>
          <!-- High peak pull-in pulse then low PWM ripple -->
          <path d="M24,112 L34,58 L62,58 L66,94 L74,90 L82,95 L90,90 L98,95 L106,90 L114,95 L122,90 L130,95 L138,90 L146,95 L154,90 L162,95 L170,90 L176,112" fill="none" stroke="#059669" stroke-width="2"/>
          <rect x="34" y="58" width="28" height="54" fill="#ef4444" opacity="0.16"/>
          <text x="48" y="54" text-anchor="middle" font-size="6.3" font-weight="700" fill="#dc2626">Peak (100%)</text>
          <text x="122" y="83" text-anchor="middle" font-size="6.6" font-weight="800" fill="#047857">Hold PWM (I = 0.25·I_pk)</text>
          ${t(109,132,174,12,"長時間星景露光でもセンサー近傍が熱くならない","#dcfce7","#16a34a","#166534",6.4)}
          <!-- Right: I^2 R thermal reduction -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">発熱量 I²R 劇的削減</text>
          <rect x="222" y="52" width="118" height="30" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="281" y="64" text-anchor="middle" font-size="7" font-weight="700" fill="#047857" style="font-family:${i};">P = (0.25)²·P_pk</text>
          <text x="281" y="76" text-anchor="middle" font-size="7.4" font-weight="800" fill="#059669">= 1/16 (−93.8%!)</text>
          <text x="281" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・30分BULBでの暗電流カブリ</text>
          <text x="281" y="110" text-anchor="middle" font-size="6.4" fill="#334155">（アンプグロー）を根本遮断</text>
          ${t(281,132,118,12,"バッテリー消費も1/4へ節電","#ecfdf5","#10b981","#065f46",6.5)}
        `,caption:"吸着後にPWMで電流を1/4へ絞るピーク＆ホールド制御で、BULB発熱を93.8%削減"});case"shutter_motor_dynamic_brake_fet":return e({code:"SH168",title:"チャージモーター ローサイド短絡ブレーキFET",viewTag:"急停止回路",accent:"#2563eb",headerBg:"#eff6ff",body:`
          <!-- Left: H-Bridge Low-Side Short Dynamic Brake -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Hブリッジ下段2FET同時ONで逆起電力ショート</text>
          <!-- High side FETs OFF -->
          <rect x="34" y="52" width="34" height="16" rx="2" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="51" y="62.5" text-anchor="middle" font-size="6.2" fill="#64748b">Q1 OFF</text>
          <rect x="140" y="52" width="34" height="16" rx="2" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="157" y="62.5" text-anchor="middle" font-size="6.2" fill="#64748b">Q2 OFF</text>
          <!-- Motor circle in center -->
          <circle cx="104" cy="78" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
          <text x="104" y="81" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1e40af">M</text>
          <line x1="51" y1="78" x2="90" y2="78" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="118" y1="78" x2="157" y2="78" stroke="#2563eb" stroke-width="1.6"/>
          <!-- Low side FETs ON forming braking loop -->
          <rect x="34" y="96" width="34" height="18" rx="2" fill="#2563eb"/>
          <text x="51" y="107.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">Q3 ON</text>
          <rect x="140" y="96" width="34" height="18" rx="2" fill="#2563eb"/>
          <text x="157" y="107.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">Q4 ON</text>
          <line x1="51" y1="78" x2="51" y2="96" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="157" y1="78" x2="157" y2="96" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="51" y1="114" x2="157" y2="114" stroke="#2563eb" stroke-width="1.8"/>
          <text x="104" y="110" text-anchor="middle" font-size="6.2" font-weight="700" fill="#1d4ed8">短絡ブレーキ電流ループ</text>
          ${t(104,134,160,12,"カム死点オーバーランをミリ秒未満で制動","#dbeafe","#2563eb","#1e40af",6.4)}
          <!-- Right: Brake torque & stall protection -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">ダイナミック制動＆保護</text>
          <rect x="212" y="52" width="128" height="30" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="276" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#1d4ed8" style="font-family:${i};">T = (K_t·K_e/R)·ω</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.3" fill="#1e40af">発電ブレーキで10ms以内ピタ止まり</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・シャント抵抗で過電流ロック監視</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・異物噛み込み時に即時保護停止</text>
          ${t(276,132,128,13,"10fps高速連写の正確なカム停止","#eff6ff","#2563eb","#1e40af",6.5)}
        `,caption:"Hブリッジ下段FET同時ONで逆起電力を短絡し、カム死点オーバーランを瞬時制動"});case"shutter_4ch_start_end_optical":return e({code:"SH169",title:"4ch独立 開始/終了端フォトリフレクタ＆サブ基板",viewTag:"4点光電計測",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: 4 hooded IR sensors at top/bottom of C1 & C2 -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">先幕・後幕の上端(S)＆下端(E)を4ch同時監視</text>
          <!-- Aperture frame -->
          <rect x="44" y="52" width="110" height="62" rx="3" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
          <text x="99" y="86" text-anchor="middle" font-size="6.8" font-weight="700" fill="#64748b">幕走行 24 mm</text>
          <!-- 4 hooded IR sensors -->
          <rect x="20" y="54" width="22" height="14" rx="2" fill="#7c3aed"/>
          <text x="31" y="63.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#ffffff">1S</text>
          <rect x="20" y="98" width="22" height="14" rx="2" fill="#7c3aed"/>
          <text x="31" y="107.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#ffffff">1E</text>
          <rect x="156" y="54" width="22" height="14" rx="2" fill="#0284c7"/>
          <text x="167" y="63.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#ffffff">2S</text>
          <rect x="156" y="98" width="22" height="14" rx="2" fill="#0284c7"/>
          <text x="167" y="107.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#ffffff">2E</text>
          <!-- Travel arrows -->
          <line x1="62" y1="58" x2="62" y2="108" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#a-SH169-purple)"/>
          <line x1="136" y1="58" x2="136" y2="108" stroke="#0284c7" stroke-width="1.5" marker-end="url(#a-SH169-blue)"/>
          ${t(99,134,152,12,"遮光フード付で迷光誤検知を完全ゼロ化","#ede9fe","#7c3aed","#4c1d95",6.4)}
          <!-- Right: Timing equations -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">毎ショット幕速＆実露光算出</text>
          <rect x="202" y="52" width="138" height="44" rx="4" fill="#f5f3ff" stroke="#8b5cf6"/>
          <text x="271" y="64" text-anchor="middle" font-size="6.7" font-weight="700" fill="#6d28d9" style="font-family:${i};">Δt₁=t₁E−t₁S, Δt₂=t₂E−t₂S</text>
          <text x="271" y="77" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0369a1" style="font-family:${i};">t_exp = (t₂S−t₁S+t₂E−t₁E)/2</text>
          <text x="271" y="90" text-anchor="middle" font-size="6.2" fill="#4c1d95">分解能 0.1 μs のリアルタイム計測</text>
          <text x="271" y="111" text-anchor="middle" font-size="6.4" fill="#334155">経年ドリフトを次ショットへ即補正</text>
          ${t(271,132,136,13,"自己診断エラー検知＆学習データ源","#f5f3ff","#7c3aed","#4c1d95",6.5)}
        `,caption:"先幕・後幕の開始/終了端を遮光フード付4ch光電センサーで毎ショット実測管理"});case"shutter_fpc_staggered_zif_tearstop":return e({code:"SH170",title:"0.3 mm千鳥2列ZIF金接点＆ティアストップ補強",viewTag:"高信頼FPC",accent:"#d97706",headerBg:"#fffbeb",body:`
          <!-- Left: Staggered 2-row ZIF tip with ear notches & tearstop -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">千鳥2列 ENIG 金接点＋両耳ロックノッチ</text>
          <!-- Polyimide FPC body with ear lock notches -->
          <path d="M26,56 L174,56 L174,64 L164,64 L164,70 L186,70 L186,104 L164,104 L164,110 L174,110 L174,118 L26,118 Z" fill="#d97706" stroke="#92400e" stroke-width="1"/>
          <!-- Tearstop circular copper relief -->
          <circle cx="54" cy="64" r="4" fill="#fbbf24" stroke="#78350f"/>
          <circle cx="54" cy="110" r="4" fill="#fbbf24" stroke="#78350f"/>
          <text x="64" y="88" text-anchor="middle" font-size="6.3" font-weight="800" fill="#ffffff">ティアストップ</text>
          <text x="64" y="97" text-anchor="middle" font-size="6" fill="#fef3c7">裂け止め補強銅</text>
          <!-- Staggered 2-row gold fingers -->
          <g fill="#fef08a" stroke="#a16207" stroke-width="0.6">
            <rect x="126" y="73" width="20" height="4.5"/><rect x="126" y="81" width="20" height="4.5"/>
            <rect x="126" y="89" width="20" height="4.5"/><rect x="126" y="97" width="20" height="4.5"/>
            <rect x="154" y="77" width="26" height="4.5"/><rect x="154" y="85" width="26" height="4.5"/>
            <rect x="154" y="93" width="26" height="4.5"/>
          </g>
          <text x="154" y="53" text-anchor="middle" font-size="6.3" font-weight="700" fill="#b45309">両耳抜け止めノッチ</text>
          ${t(109,134,174,12,"0.3 mm千鳥ピッチで大電流＋信号20極混載","#fef3c7","#d97706","#78350f",6.4)}
          <!-- Right: Contact & reliability specs -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">高振動下の接触信頼性</text>
          <rect x="222" y="52" width="118" height="28" rx="4" fill="#fffbeb" stroke="#f59e0b"/>
          <text x="281" y="64" text-anchor="middle" font-size="6.9" font-weight="700" fill="#b45309" style="font-family:${i};">R_cont &lt; 30 mΩ</text>
          <text x="281" y="75" text-anchor="middle" font-size="6.2" fill="#92400e">ENIG金めっき＋PI補強板</text>
          <text x="281" y="96" text-anchor="middle" font-size="6.4" fill="#334155">・両耳ノッチがZIF抜け防止</text>
          <text x="281" y="109" text-anchor="middle" font-size="6.4" fill="#334155">・曲げ隅の裂け伝播を停止</text>
          ${t(281,132,118,12,"50万回振動・低温結露でも導通維持","#fffbeb","#d97706","#78350f",6.2)}
        `,caption:"0.3 mm千鳥2列金接点・両耳ノッチ・補強銅箔で振動抜けとFPC裂けを防止"});case"shutter_hss_fp_50khz_sync":return e({code:"SH171",title:"HSS/FP発光 50 kHz連続パルス・スリット同期",viewTag:"高速閃光",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: Moving slit vs 50kHz flash pulse train -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">スリット通過 3.5 ms 間 50 kHz フラット連続発光</text>
          <!-- Slit moving across 3 frames -->
          <rect x="22" y="50" width="38" height="40" fill="#1e293b" stroke="#475569"/>
          <rect x="22" y="55" width="38" height="6" fill="#fde047"/>
          <rect x="68" y="50" width="38" height="40" fill="#1e293b" stroke="#475569"/>
          <rect x="68" y="67" width="38" height="6" fill="#fde047"/>
          <rect x="114" y="50" width="38" height="40" fill="#1e293b" stroke="#475569"/>
          <rect x="114" y="79" width="38" height="6" fill="#fde047"/>
          <text x="176" y="72" text-anchor="middle" font-size="6.4" font-weight="700" fill="#b45309">1/8000 s</text>
          <text x="176" y="82" text-anchor="middle" font-size="6.3" fill="#475569">狭スリット</text>
          <!-- 50 kHz rapid IGBT pulse train below -->
          <path d="M22,115 L26,115 L28,98 L31,115 L35,98 L38,115 L42,98 L45,115 L49,98 L52,115 L56,98 L59,115 L63,98 L66,115 L70,98 L73,115 L77,98 L80,115 L84,98 L87,115 L91,98 L94,115 L98,98 L101,115 L105,98 L108,115 L112,98 L115,115 L119,98 L122,115 L126,98 L129,115 L133,98 L136,115 L140,98 L143,115 L147,98 L150,115 L154,115" fill="none" stroke="#0284c7" stroke-width="1.3"/>
          <text x="178" y="109" text-anchor="middle" font-size="6.3" font-weight="800" fill="#0284c7">50 kHz</text>
          ${t(109,134,174,12,"175回連続パルスで画面上下を均一照射","#e0f2fe","#0284c7","#075985",6.5)}
          <!-- Right: Pulse count calculation -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">FP連続閃光の数式</text>
          <rect x="222" y="52" width="118" height="32" rx="4" fill="#f0f9ff" stroke="#38bdf8"/>
          <text x="281" y="65" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0369a1" style="font-family:${i};">N = f_HSS · t_tr</text>
          <text x="281" y="77" text-anchor="middle" font-size="6.8" font-weight="800" fill="#0284c7">50k×3.5ms = 175発</text>
          <text x="281" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・単発閃光だと幕影ケラレ発生</text>
          <text x="281" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・日中F1.2開放ストロボ撮影を実現</text>
          ${t(281,132,118,12,"MIシュー経由でμs精密同期","#f0f9ff","#0ea5e9","#0c4a6e",6.5)}
        `,caption:"50 kHz連続パルス閃光をスリット通過と同期し1/8000 sストロボ撮影を実現"});case"shutter_hf_antiflicker_gate":return e({code:"SH172",title:"高周波フリッカーレス 1/50.1 s 小数刻み同期",viewTag:"LED対策",accent:"#7c3aed",headerBg:"#f5f3ff",body:`
          <!-- Left: LED PWM wave & fractional shutter window -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">LED PWM点滅周期を整数倍カバーし横縞消去</text>
          <!-- LED PWM square wave -->
          <path d="M22,82 L22,62 L40,62 L40,82 L58,82 L58,62 L76,62 L76,82 L94,82 L94,62 L112,62 L112,82 L130,82 L130,62 L148,62 L148,82 L166,82 L166,62 L184,62 L184,82" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="104" y="56" text-anchor="middle" font-size="6.3" font-weight="700" fill="#b45309">LED看板・競技場照明 高速PWM点滅</text>
          <!-- Exact integer-cycle shutter window -->
          <rect x="40" y="60" width="108" height="30" fill="#7c3aed" opacity="0.18" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 1.5"/>
          <text x="94" y="102" text-anchor="middle" font-size="6.8" font-weight="800" fill="#6d28d9" style="font-family:${i};">t_shutter = 3 × T_LED (例: 1/50.1 s)</text>
          <text x="94" y="114" text-anchor="middle" font-size="6.3" fill="#475569">全走査ラインで常に同一サイクル数を積算</text>
          ${t(109,133,174,12,"100/120Hzピーク放出＋小数刻み露光の両輪","#ede9fe","#7c3aed","#4c1d95",6.4)}
          <!-- Right: Mathematical cancellation -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">横縞バンディング相殺</text>
          <rect x="222" y="52" width="118" height="30" rx="4" fill="#f5f3ff" stroke="#8b5cf6"/>
          <text x="281" y="65" text-anchor="middle" font-size="7" font-weight="700" fill="#6d28d9" style="font-family:${i};">t_sh = k / f_PWM</text>
          <text x="281" y="77" text-anchor="middle" font-size="6.3" fill="#5b21b6">k = 1, 2, 3… 整数倍一致</text>
          <text x="281" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・0.1段単位より細かい</text>
          <text x="281" y="110" text-anchor="middle" font-size="6.4" fill="#334155">  μs分解能の電磁放出ゲート</text>
          ${t(281,132,118,12,"α7 IV/α1 搭載高周波フリッカーレス","#f5f3ff","#7c3aed","#4c1d95",6.2)}
        `,caption:"LED周期を検出し1/50.1 s等へ小数刻み放出同期して横縞バンディングを相殺"});case"shutter_powerfail_safety_cap":return e({code:"SH173",title:"電源瞬断フェイルセーフ 緊急幕退避キャパシタ",viewTag:"安全保護",accent:"#059669",headerBg:"#ecfdf5",body:`
          <!-- Left: Battery drop -> EDLC backup -> safe curtain return -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">露光中の電池抜け／瞬断でも途中噛み込みゼロ</text>
          ${t(44,72,52,22,"電池瞬断!","#fee2e2","#dc2626","#991b1b",6.6)}
          <line x1="70" y1="72" x2="86" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#a-SH173-slate)"/>
          ${t(116,72,56,26,"EDLC蓄電","#dcfce7","#16a34a","#166534",6.8)}
          <line x1="144" y1="72" x2="160" y2="72" stroke="#059669" stroke-width="1.5" marker-end="url(#a-SH173-green)"/>
          <rect x="162" y="56" width="38" height="32" rx="4" fill="#0284c7"/>
          <text x="181" y="70" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">安全</text>
          <text x="181" y="80" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">幕退避</text>
          <!-- Voltage brownout hold-up line -->
          <text x="109" y="106" text-anchor="middle" font-size="6.6" font-weight="700" fill="#047857">電圧低下検知IC → 100 μs でバックアップ給電切替</text>
          <text x="109" y="117" text-anchor="middle" font-size="6.3" fill="#475569">保護幕・後幕を安全終端まで完了させロック故障回避</text>
          ${t(109,134,174,12,"中途半端な幕停止による羽根折損を防止","#dcfce7","#16a34a","#166534",6.5)}
          <!-- Right: Stored energy condition -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">緊急退避エネルギー式</text>
          <rect x="222" y="52" width="118" height="34" rx="4" fill="#ecfdf5" stroke="#10b981"/>
          <text x="281" y="64" text-anchor="middle" font-size="6.7" font-weight="700" fill="#047857" style="font-family:${i};">E=½C(V₀²−V_min²)</text>
          <text x="281" y="78" text-anchor="middle" font-size="6.6" font-weight="800" fill="#059669">&gt; E_safe_close</text>
          <text x="281" y="99" text-anchor="middle" font-size="6.4" fill="#334155">・極寒の急激な電圧降下に対応</text>
          <text x="281" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・センサーへの太陽光直撃も防護</text>
          ${t(281,132,118,12,"信頼性フェイルセーフ設計","#ecfdf5","#10b981","#065f46",6.5)}
        `,caption:"EDLC蓄電で露光中の電池瞬断時も羽根を安全終端へ退避しロック破損を防止"});case"shutter_oem_mag_cut_plate":return e({code:"SH174",title:"Sony OEM 磁気シールド板 (Ref.352)",viewTag:"Sony OEM",accent:"#475569",headerBg:"#f1f5f9",body:`
          <!-- Left: Magnetic field cut plate shielding IBIS VCM vs Shutter solenoids -->
          <rect x="12" y="29" width="194" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="109" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Ref.352 (502789501) 高透磁率 磁気遮断隔壁</text>
          <!-- Shutter solenoid left -->
          <rect x="22" y="58" width="52" height="50" rx="4" fill="#fee2e2" stroke="#dc2626"/>
          <text x="48" y="79" text-anchor="middle" font-size="6.6" font-weight="700" fill="#991b1b">シャッター</text>
          <text x="48" y="90" text-anchor="middle" font-size="6.5" font-weight="700" fill="#991b1b">電磁石</text>
          <!-- High-mu Magnetic Cut Plate center -->
          <rect x="98" y="48" width="16" height="72" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
          <text x="106" y="86" text-anchor="middle" font-size="6.2" font-weight="800" fill="#fde047" transform="rotate(-90 106 86)">MAG CUT PLATE</text>
          <!-- IBIS VCM magnets right -->
          <rect x="138" y="58" width="58" height="50" rx="4" fill="#dbeafe" stroke="#2563eb"/>
          <text x="167" y="79" text-anchor="middle" font-size="6.6" font-weight="700" fill="#1e40af">5軸 IBIS</text>
          <text x="167" y="90" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1e40af">強Nd磁石</text>
          <!-- Shunted flux loop staying inside plate -->
          <path d="M138,72 C122,72 114,68 114,62 M138,94 C122,94 114,98 114,104" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="2.5 1.5"/>
          <text x="86" y="64" font-size="6.2" font-weight="800" fill="#059669">遮断!</text>
          ${t(109,134,174,12,"IBISの強力磁界から電磁石の誤作動を隔離","#e2e8f0","#475569","#0f172a",6.4)}
          <!-- Right: Shielding factor -->
          <rect x="214" y="29" width="134" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="281" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">磁気遮蔽係数 S_mag</text>
          <rect x="222" y="52" width="118" height="32" rx="4" fill="#f1f5f9" stroke="#64748b"/>
          <text x="281" y="65" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0f172a" style="font-family:${i};">S ≈ 1 + μ_r·t/(2R)</text>
          <text x="281" y="77" text-anchor="middle" font-size="6.3" fill="#475569">高透磁率軟鋼が磁束をバイパス</text>
          <text x="281" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・ILCE-7M4 サービスマニュアル実在</text>
          <text x="281" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・手ブレ補正駆動と幕精度の共存</text>
          ${t(281,132,118,12,"Ref.352: 502789501 (891)","#f1f5f9","#475569","#0f172a",6.4)}
        `,caption:"Sony純正磁気遮断板(Ref.352)がIBIS強磁束を遮蔽し電磁石の干渉を防止"});case"shutter_oem_im_fix_shaft":return e({code:"SH175",title:"Sony OEM 光軸固定シャフト (Ref.501)",viewTag:"Sony OEM",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: 3-point datum shaft stack -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Ref.501 (459775001) 3点基準＋選別シム</text>
          <!-- Mount frame, Shutter frame, Sensor plane aligned on stepped shaft -->
          <rect x="26" y="54" width="156" height="10" rx="1.5" fill="#334155"/>
          <text x="64" y="61.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">マウント／シャッター基準</text>
          <!-- Precision stepped shaft -->
          <rect x="132" y="49" width="16" height="68" rx="1.5" fill="#94a3b8" stroke="#1e293b"/>
          <rect x="126" y="64" width="28" height="7" fill="#f59e0b" stroke="#92400e"/>
          <text x="90" y="76" text-anchor="middle" font-size="6.3" font-weight="700" fill="#b45309">25–600 μm 選別シム</text>
          <!-- Coil spring & sensor flange -->
          <rect x="26" y="96" width="156" height="12" rx="1.5" fill="#0284c7"/>
          <text x="72" y="104.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">イメージャー／IBISベース</text>
          <text x="140" y="124" text-anchor="middle" font-size="6.3" font-weight="700" fill="#dc2626">非再使用精密軸</text>
          ${t(104,136,158,12,"フルサイズ36mm全幅で平行度 ≤ 10 μm","#e0f2fe","#0284c7","#075985",6.4)}
          <!-- Right: Tilt tolerance -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">片ボケゼロの光軸規定</text>
          <rect x="212" y="52" width="128" height="30" rx="4" fill="#f0f9ff" stroke="#38bdf8"/>
          <text x="276" y="65" text-anchor="middle" font-size="6.9" font-weight="700" fill="#0369a1" style="font-family:${i};">Δz = L·tan θ ≤ 10 μm</text>
          <text x="276" y="77" text-anchor="middle" font-size="6.3" fill="#0284c7">F1.2 焦点深度 ±15 μm 以内へ収束</text>
          <text x="276" y="98" text-anchor="middle" font-size="6.4" fill="#334155">・サービス分解時は必ず新品交換</text>
          <text x="276" y="111" text-anchor="middle" font-size="6.4" fill="#334155">・シャッター幕〜センサー距離 d_s 保持</text>
          ${t(276,132,128,13,"Ref.501: 459775001 (ILCE-7M4)","#f0f9ff","#0ea5e9","#0c4a6e",6.4)}
        `,caption:"Sony純正固定軸(Ref.501)とシムでシャッター・センサー平行度10 μm規定"});case"shutter_oem_im_mask_retainer":return e({code:"SH176",title:"Sony OEM センサー遮光マスク (Ref.502)",viewTag:"Sony OEM",accent:"#1e293b",headerBg:"#f1f5f9",body:`
          <!-- Left: Mask sheet covering bright wirebond/pad perimeter of sensor -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Ref.502/503/505 開口マスク＋防塵シート</text>
          <!-- Sensor package with shiny gold wirebond perimeter -->
          <rect x="30" y="52" width="148" height="72" rx="4" fill="#1e293b"/>
          <rect x="40" y="60" width="128" height="56" rx="2" fill="#f59e0b" opacity="0.35" stroke="#f59e0b" stroke-dasharray="2 2"/>
          <!-- Matte-black OEM Mask Window strictly hiding outer gold pads -->
          <path d="M30,52 H178 V124 H30 Z M54,66 V110 H154 V66 Z" fill="#0f172a" fill-rule="evenodd"/>
          <rect x="54" y="66" width="100" height="44" fill="#0ea5e9" opacity="0.22" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="104" y="86" text-anchor="middle" font-size="7" font-weight="800" fill="#0369a1">36.4 × 24.4 mm</text>
          <text x="104" y="97" text-anchor="middle" font-size="6.3" fill="#1e293b">有効撮像エリアのみ開放</text>
          ${t(104,135,160,12,"周辺アルミ配線・金パッド反射を最終遮断","#e2e8f0","#334155","#0f172a",6.4)}
          <!-- Right: Stacked OEM assembly -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">3層構成（実機分解）</text>
          ${t(276,62,124,16,"Ref.505 防塵スペーサーシート","#f8fafc","#64748b","#1e293b",6.5)}
          ${t(276,84,124,16,"Ref.502 マット黒 遮光マスク板","#1e293b","#0f172a","#ffffff",6.5)}
          ${t(276,106,124,16,"Ref.503 リテーナー保持枠","#eff6ff","#3b82f6","#1e40af",6.5)}
          ${t(276,132,128,13,"夜間点光源の周辺ゴースト根絶","#f1f5f9","#475569","#0f172a",6.5)}
        `,caption:"Sony純正マスク板(Ref.502等)がセンサー周辺パッド反射を撮像直前で遮蔽"});case"shutter_oem_rl_2stage_switch":return e({code:"SH177",title:"Sony OEM 2段レリーズスイッチ＆起動フレキ",viewTag:"Sony OEM",accent:"#dc2626",headerBg:"#fef2f2",body:`
          <!-- Left: Dual-dome S1 / S2 tactile switch cutaway -->
          <rect x="12" y="29" width="174" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="99" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Ref.258 (RL88100) 2段金属ドーム構造</text>
          <!-- Release button plunger -->
          <rect x="78" y="49" width="42" height="13" rx="3" fill="#475569"/>
          <line x1="99" y1="62" x2="99" y2="71" stroke="#dc2626" stroke-width="1.8" marker-end="url(#a-SH177-red)"/>
          <!-- S1 Half-press dome -->
          <path d="M52,86 Q99,66 146,86" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <text x="42" y="78" text-anchor="middle" font-size="6.6" font-weight="800" fill="#0284c7">S1 半押し</text>
          <!-- S2 Full-press dome -->
          <path d="M64,104 Q99,88 134,104" fill="none" stroke="#dc2626" stroke-width="2.5"/>
          <text x="155" y="96" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">S2 全押し</text>
          <!-- RL-1071 Flex PCB -->
          <rect x="34" y="108" width="130" height="10" rx="2" fill="#d97706"/>
          <text x="99" y="115.5" text-anchor="middle" font-size="6.3" font-weight="700" fill="#ffffff">Ref.257 RL-1071 起動フレキ</text>
          ${t(99,134,152,12,"S1でAF/AE起動 → S2で即電磁石解放","#fee2e2","#dc2626","#991b1b",6.4)}
          <!-- Right: Release time lag breakdown -->
          <rect x="194" y="29" width="154" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="271" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">レリーズタイムラグ内訳</text>
          <rect x="204" y="54" width="32" height="18" rx="2" fill="#f59e0b"/>
          <text x="220" y="65.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">S2</text>
          <rect x="238" y="54" width="54" height="18" rx="2" fill="#0284c7"/>
          <text x="265" y="65.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">電子前処理</text>
          <rect x="294" y="54" width="44" height="18" rx="2" fill="#dc2626"/>
          <text x="316" y="65.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">電磁解放</text>
          <text x="271" y="89" text-anchor="middle" font-size="6.7" font-weight="700" fill="#1e293b" style="font-family:${i};">t_lag = t_deb + t_prep + t_em</text>
          <text x="271" y="104" text-anchor="middle" font-size="6.4" fill="#334155">・金めっき二重接点でチャタリング極小</text>
          <text x="271" y="115" text-anchor="middle" font-size="6.4" fill="#334155">・50万回押下耐久のステンレスドーム</text>
          ${t(271,134,136,12,"決定的瞬間を逃さない超低遅延起動","#fef2f2","#ef4444","#991b1b",6.5)}
        `,caption:"Sony純正2段スイッチ(RL88100)と起動フレキで低遅延・電磁解放トリガー"});case"shutter_oem_rear_muffle_cushions":return e({code:"SH178",title:"Sony OEM 背面吸音マッフルクッション A/B",viewTag:"音響チューン",accent:"#0d9488",headerBg:"#f0fdfa",body:`
          <!-- Left: Sound wave attenuation across cushion A/B -->
          <rect x="12" y="29" width="184" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="104" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">Ref.59/76 (502863201/301) 背面吸音層</text>
          <!-- Shutter vibration source -->
          <rect x="22" y="56" width="38" height="58" rx="3" fill="#334155"/>
          <text x="41" y="88" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff">Shutter</text>
          <!-- Harsh high-freq waves entering -->
          <path d="M64,74 Q70,66 76,74 Q82,82 88,74 M64,94 Q70,86 76,94 Q82,102 88,94" fill="none" stroke="#dc2626" stroke-width="1.6"/>
          <!-- Porous urethane muffle cushions A & B -->
          <rect x="92" y="54" width="22" height="62" rx="3" fill="#14b8a6" stroke="#0f766e"/>
          <text x="103" y="88" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff" transform="rotate(-90 103 88)">CUSHION A</text>
          <rect x="118" y="54" width="22" height="62" rx="3" fill="#0d9488" stroke="#115e59"/>
          <text x="129" y="88" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff" transform="rotate(-90 129 88)">CUSHION B</text>
          <!-- Softened pleasant wave exiting -->
          <path d="M146,84 Q162,78 178,84" fill="none" stroke="#059669" stroke-width="1.6"/>
          <text x="166" y="72" text-anchor="middle" font-size="6.3" font-weight="700" fill="#047857">耳に心地良い</text>
          <text x="166" y="98" text-anchor="middle" font-size="6.3" font-weight="700" fill="#047857">上質シャッター音</text>
          ${t(104,134,160,12,"1.5–6 kHz の金属耳障りピークを −4〜−7 dB","#ccfbf1","#0d9488","#115e59",6.3)}
          <!-- Right: Frequency response dB drop -->
          <rect x="204" y="29" width="144" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="276" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">吸音スペクトル低減効果</text>
          <line x1="216" y1="108" x2="338" y2="108" stroke="#64748b" stroke-width="1"/>
          <line x1="216" y1="108" x2="216" y2="52" stroke="#64748b" stroke-width="1"/>
          <!-- Unmuffled peak -->
          <path d="M220,96 Q256,88 282,56 Q308,82 334,94" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
          <!-- Muffled smooth curve -->
          <path d="M220,98 Q256,94 282,82 Q308,92 334,98" fill="none" stroke="#0d9488" stroke-width="2.2"/>
          <line x1="282" y1="58" x2="282" y2="79" stroke="#059669" stroke-width="1.4" marker-end="url(#a-SH178-green)"/>
          <text x="312" y="68" text-anchor="middle" font-size="6.5" font-weight="800" fill="#047857">−6 dB</text>
          <text x="276" y="119" text-anchor="middle" font-size="6.2" fill="#475569">周波数 1.5–6 kHz 帯域</text>
          ${t(276,134,128,12,"メイン基板側への共鳴伝達も遮断","#f0fdfa","#0d9488","#115e59",6.4)}
        `,caption:"Sony純正背面吸音クッション(Ref.59/76)で1.5–6 kHzピーク音を4〜7 dB減衰"});case"shutter_fram_adaptive_wear_log":return e({code:"SH179",title:"不揮発FRAM回数ログ＆経年幕速アダプティブ学習",viewTag:"自己学習",accent:"#6366f1",headerBg:"#eef2ff",body:`
          <!-- Closed-loop adaptive calibration diagram -->
          <rect x="12" y="29" width="336" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="180" y="42" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">50万回にわたるバネへたり・温度変化を毎ショット自動学習＆補正</text>
          <!-- 4 block feedback loop -->
          ${t(60,74,80,26,"4ch光電実測 Δt","#ede9fe","#7c3aed","#4c1d95",6.7)}
          <line x1="100" y1="74" x2="124" y2="74" stroke="#6366f1" stroke-width="1.6" marker-end="url(#a-SH179-purple)"/>
          ${t(176,74,96,28,"不揮発 FRAM 学習表","#4f46e5","#312e81","#ffffff",6.8)}
          <line x1="224" y1="74" x2="248" y2="74" stroke="#6366f1" stroke-width="1.6" marker-end="url(#a-SH179-purple)"/>
          ${t(296,74,86,26,"放出タイミング補正","#dcfce7","#16a34a","#166534",6.6)}
          <!-- NTC temperature input into FRAM -->
          ${t(176,112,108,16,"NTC温度 + 総作動回数","#fef3c7","#d97706","#92400e",6.5)}
          <line x1="176" y1="103" x2="176" y2="90" stroke="#d97706" stroke-width="1.4" marker-end="url(#a-SH179-amber)"/>
          <!-- Formula left & right -->
          <text x="64" y="109" text-anchor="middle" font-size="6.4" font-weight="700" fill="#4338ca">10¹²回書換耐性</text>
          <text x="64" y="119" text-anchor="middle" font-size="6.2" fill="#475569">EXIF回数も記録</text>
          <text x="294" y="109" text-anchor="middle" font-size="6.4" font-weight="700" fill="#047857">±0.05 EV 維持</text>
          <text x="294" y="119" text-anchor="middle" font-size="6.2" fill="#475569">1/8000 s 新品同等</text>
          ${t(180,134,306,13,"t_rear = t_exp + (Δt₁−Δt₂)_learned + Δt_rel(I, T_NTC)","#e0e7ff","#6366f1","#312e81",6.6)}
        `,caption:"FRAMが幕速ドリフトと温度特性を自動学習し、50万回後も新品同等の精度を維持"});case"shutter_acoustic_laser_qc_rig":return e({code:"SH180",title:"工場出荷 レーザー3点幕速＆音響FFT全数検査",viewTag:"出荷品質保証",accent:"#0284c7",headerBg:"#f0f9ff",body:`
          <!-- Left: JIS B 7091 3-point laser curtain speed optical rig -->
          <rect x="12" y="29" width="166" height="116" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">① JIS B 7091 3点レーザー幕速検査</text>
          <!-- Shutter frame with 3 horizontal laser beams -->
          <rect x="44" y="50" width="102" height="58" rx="3" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
          <line x1="22" y1="60" x2="164" y2="60" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH180-red)"/>
          <line x1="22" y1="79" x2="164" y2="79" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH180-red)"/>
          <line x1="22" y1="98" x2="164" y2="98" stroke="#dc2626" stroke-width="1.5" marker-end="url(#a-SH180-red)"/>
          <text x="95" y="57.5" text-anchor="middle" font-size="6.1" font-weight="700" fill="#dc2626">上端 (Top)</text>
          <text x="95" y="76.5" text-anchor="middle" font-size="6.1" font-weight="700" fill="#dc2626">中央 (Center)</text>
          <text x="95" y="95.5" text-anchor="middle" font-size="6.1" font-weight="700" fill="#dc2626">下端 (Bottom)</text>
          <text x="95" y="120" text-anchor="middle" font-size="6.5" font-weight="700" fill="#0369a1" style="font-family:${i};">U_exp ≤ 0.25 EV / 0.1 μs</text>
          ${t(95,134,148,12,"全数で先幕・後幕ムラ＆バウンド検査","#e0f2fe","#0284c7","#075985",6.4)}
          <!-- Right: Acoustic FFT anomaly detection -->
          <rect x="186" y="29" width="162" height="116" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="267" y="42" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0f172a">② 音響波形 FFT 異常診断ポート</text>
          <line x1="198" y1="106" x2="338" y2="106" stroke="#64748b" stroke-width="1"/>
          <line x1="198" y1="106" x2="198" y2="52" stroke="#64748b" stroke-width="1"/>
          <!-- Normal spectrum -->
          <path d="M200,104 L216,84 L232,96 L252,74 L274,94 L300,88 L334,102" fill="none" stroke="#059669" stroke-width="1.9"/>
          <!-- NG resonance spike -->
          <path d="M286,91 L294,56 L302,89" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="2.5 1.5"/>
          <text x="314" y="61" text-anchor="middle" font-size="6.2" font-weight="700" fill="#dc2626">NG異常共振</text>
          <text x="234" y="68" text-anchor="middle" font-size="6.3" font-weight="700" fill="#047857">正常波形マスク</text>
          <text x="267" y="119" text-anchor="middle" font-size="6.3" fill="#475569">羽根擦れ・ギア傷・バネ異音を音で即発見</text>
          ${t(267,134,142,12,"100%合格品のみカメラ本体へ搭載","#dcfce7","#16a34a","#166534",6.5)}
        `,caption:"出荷時にJIS B 7091 3点レーザー＆音響FFT全数診断で0.1 μs精度を保証"});default:return null}}function M(l){return S(l)??L(l)??_(l)??H(l)??$(l)??v(l)}export{M as renderPhase34ShutterHdSchematicSvg};
