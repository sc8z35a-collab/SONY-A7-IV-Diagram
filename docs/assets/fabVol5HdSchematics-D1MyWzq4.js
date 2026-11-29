import{w as f,d as e,b as i,a as n}from"./shared-DnEn62Oy.js";const a={fab5_hero_beol_5floor_highway:()=>f({badge:"F5-01",stepTag:"BEOL 210工程 / 13Mask",title:"5階建て銅の立体高速道路（Cu5＋Al1）＆5,040万Cu-Cu接合面",analogy:"画素マンションの屋上へ5階建て銅道路を築き、最大5,040万個の銅コンセントを並べる",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <!-- Left: Old FSI (Blocked by Wires) vs Modern BSI Stacked (100% Unobstructed Light!) -->
        ${i(24,82,198,250,"❌ 昔のFSI（表面照射）","#e11d48","#fff1f2")}
        <text x="123" y="124" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">上から光が通るのに…</text>
        ${[138,168,198].map(t=>`<rect x="40" y="${t}" width="54" height="16" rx="2" fill="#ea580c"/><rect x="152" y="${t}" width="54" height="16" rx="2" fill="#ea580c"/>`).join("")}
        <line x1="68" y1="126" x2="68" y2="146" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#f501-arrAmber)"/>
        <line x1="123" y1="126" x2="123" y2="236" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#f501-arrAmber)"/>
        <rect x="44" y="242" width="158" height="40" rx="5" fill="#bae6fd" stroke="#0284c7"/>
        <text x="123" y="266" text-anchor="middle" font-size="9.6" font-weight="800" fill="#075985">PD（配線が影になる）</text>
        ${e(38,294,170,"配線が光の邪魔＆制限大",!1)}

        <!-- Center: Modern BSI Stacked 5-Floor Copper Highway Cutaway! -->
        ${i(234,82,266,250,"✅ 現代BSI積層：Cu 5層＋Al 1層 [確認済み]","#ea580c","#fff7ed")}
        <!-- Top: Rooftop 50.4M Cu-Cu Hybrid Pads -->
        <rect x="252" y="118" width="230" height="24" rx="4" fill="#0f172a"/>
        ${[0,1,2,3,4,5,6].map(t=>`<rect x="${262+t*31}" y="122" width="20" height="14" rx="2" fill="#fb923c"/>`).join("")}
        <text x="367" y="114" text-anchor="middle" font-size="8.6" font-weight="900" fill="#9a3412">屋上：最大5,040万Cu-Cu接合パッド（2–5nm凹み）</text>
        <!-- 5 Copper Floors + Al-Cu Strip -->
        ${[{y:148,lbl:"M5 厚膜幹線 ＋ Al-Cu外部パッド",col:"#ea580c"},{y:174,lbl:"M4 VDD/VSS 強力パワーメッシュ",col:"#d97706"},{y:200,lbl:"M3 縦VSL映像信号 ＋ 防音シールド",col:"#0284c7"},{y:226,lbl:"M2 横36mm 行駆動ライン(TG/RST)",col:"#f59e0b"},{y:252,lbl:"M1 画素内ローカル銅 ＋ W釘(1階)",col:"#64748b"}].map(t=>`<rect x="252" y="${t.y}" width="230" height="22" rx="4" fill="${t.col}"/><text x="367" y="${t.y+14.5}" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">${t.lbl}</text>`).join("")}
        <!-- Silicon FEOL underneath -->
        <rect x="252" y="278" width="230" height="24" rx="4" fill="#38bdf8" stroke="#0284c7"/>
        <text x="367" y="294" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0c4a6e">裏返せば裏から100%光が入るPD!</text>
        <text x="367" y="320" text-anchor="middle" font-size="8.8" font-weight="800" fill="#059669">↑ 光の邪魔ゼロで自由に太い銅道路を建設！</text>

        <!-- Right: Key Vol.5 KPIs -->
        ${n(512,82,184,76,"BEOL全工程＆マスク","210工程 / 13Mask","13×12露光(156)＋非露光54","#ea580c")}
        ${n(512,168,184,76,"ソニーIEDM標準構成","Cu 5層 ＋ Al 1層","M1〜M5銅＋外部/IR用Al [確認済み]","#0284c7")}
        ${n(512,254,184,78,"屋上ハイブリッド接合","Ra＜0.3nm / 凹2–5nm","5,040万個を接着剤レス結合！","#059669")}
      `,cards:[{label:"BSI積層だけの特権",line1:"後で裏返して裏から光を入れるため",line2:"5階建て銅配線が光の邪魔をゼロに!",accent:"#ea580c"},{label:"逆転の象嵌ダマシン法",line1:"削れない銅は先にガラスへ溝を彫り",line2:"バリア→めっき→CMP削りで埋込む",accent:"#0284c7"},{label:"屋上2〜5nmの神業",line1:"銅パッドを2〜5nmわざと凹ませ",line2:"熱膨張で5,040万個を完全直結！",accent:"#059669"}]}),fab5_phase4_beol_terrace_deck:()=>f({badge:"F5-02",stepTag:"全210工程 5ブロック",title:"フェーズ4（画素BEOL）全210工程・全13マスク完全工程マップ",analogy:"W釘(4-A)→M1銅(4-B)→M2〜M4 3階層(4-C)→M5・Al・WAT(4-D)→Cu-Cu接合面(4-E)",accent:"#d97706",accentSoft:"#fffbeb",body:`
        ${[{x:24,y:84,w:214,t:"4-A Wコンタクト釘",st:"P04-001〜022 (22工程)",m:"Mask #26 (1枚)",d1:"CESL・PMD・80–120nm穴",d2:"TiN鎧＋WF6タングステン釘",c:"#0284c7",bg:"#f0f9ff"},{x:252,y:84,w:214,t:"4-B M1銅ダマシン",st:"P04-023〜044 (22工程)",m:"Mask #27 (1枚)",d1:"Low-k SiOC(k≈2.7–3.0)",d2:"★TaN/Taバリア＆底上げめっき",c:"#ea580c",bg:"#fff7ed"},{x:480,y:84,w:214,t:"4-C M2〜M4 ×3層",st:"P04-045〜134 (90工程!)",m:"Mask #28〜#33 (6枚)",d1:"30工程×3階デュアルダマシン",d2:"行駆動→VSL防音→電源メッシュ",c:"#d97706",bg:"#fffbeb"},{x:24,y:204,w:326,t:"4-D M5幹線・Al再配線＆接合前WAT関所",st:"P04-135〜178 (44工程)",m:"Mask #34〜#36 (3枚)",d1:"厚膜M5＋Al-Cu(Cu5+Al1)＋裏面IR目印",d2:"★Keysight WATで道連れ不良を事前排除！",c:"#7c3aed",bg:"#f5f3ff"},{x:368,y:204,w:326,t:"4-E Cu-Cuハイブリッド接合面＆ナノ平坦CMP",st:"P04-179〜210 (32工程)",m:"Mask #37〜#38 (2枚)",d1:"SiCN膜・HB-Via・5,040万Cuパッド",d2:"★Ra＜0.3nm＆2–5nmリセス＋AFM異物0検査",c:"#059669",bg:"#ecfdf5"}].map(t=>`
          <g transform="translate(${t.x}, ${t.y})">
            <rect x="0" y="0" width="${t.w}" height="104" rx="10" fill="${t.bg}" stroke="${t.c}" stroke-width="1.6"/>
            <rect x="0" y="0" width="${t.w}" height="26" rx="10" fill="${t.c}"/>
            <rect x="0" y="18" width="${t.w}" height="8" fill="${t.c}"/>
            <text x="${t.w/2}" y="17.5" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${t.t}</text>
            <text x="${t.w/2}" y="44" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">${t.st}</text>
            <rect x="${t.w/2-78}" y="51" width="156" height="18" rx="9" fill="#ffffff" stroke="${t.c}" stroke-opacity="0.5"/>
            <text x="${t.w/2}" y="63.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="${t.c}">${t.m}</text>
            <text x="${t.w/2}" y="82" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">${t.d1}</text>
            <text x="${t.w/2}" y="96" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f172a">${t.d2}</text>
          </g>`).join("")}
        <line x1="239" y1="136" x2="250" y2="136" stroke="#475569" stroke-width="2.2" marker-end="url(#f502-arrSlate)"/>
        <line x1="467" y1="136" x2="478" y2="136" stroke="#475569" stroke-width="2.2" marker-end="url(#f502-arrSlate)"/>
        <line x1="351" y1="256" x2="366" y2="256" stroke="#059669" stroke-width="2.4" marker-end="url(#f502-arrGreen)"/>
        <rect x="24" y="317" width="670" height="22" rx="11" fill="#0f172a"/>
        <text x="359" y="331.5" text-anchor="middle" font-size="10.2" font-weight="800" fill="#f8fafc">整合確認：13マスク(Mask #26〜#38)×12露光＝156工程 ＋ 非露光54工程 ＝ ぴったり210工程（累計700工程！）</text>
      `,cards:[{label:"1工程も欠落なし",line1:"4-A(22)+4-B(22)+4-C(90)",line2:"+4-D(44)+4-E(32)＝210工程完全整合",accent:"#d97706"},{label:"物理製造順を忠実再現",line1:"下層のW釘からM1→M5→Al→",line2:"最上階Cu-Cu接合面まで一気通貫",accent:"#ea580c"},{label:"画素ウェーハ完全完成",line1:"ここを終えると累計700工程達成",line2:"第6巻ロジック(720工程)へ合流！",accent:"#059669"}]}),fab5_p001_cesl_sin_stopper:()=>f({badge:"F5-03",stepTag:"P04-001 [業界標準]",title:"コンタクトエッチストップ膜（CESL：SiN 30〜50nm）成膜",analogy:"穴掘りのとき「ここで止まれ！」と教えるブレーキシート兼・水素閉じ込め蓋",accent:"#6366f1",accentSoft:"#eef2ff",body:`
        ${i(26,84,336,248,"✅ CESLあり：30〜50nm SiNが貫通を防止！","#059669","#f0fdf4")}
        <rect x="46" y="130" width="296" height="82" fill="#bae6fd" fill-opacity="0.7"/>
        <text x="194" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#075985">上層PMDガラス（後の穴掘り対象）</text>
        <!-- Drill stops right on CESL! -->
        <rect x="112" y="130" width="24" height="82" fill="#ffffff" stroke="#0284c7" stroke-dasharray="3 2"/>
        <rect x="252" y="130" width="24" height="62" fill="#ffffff" stroke="#0284c7" stroke-dasharray="3 2"/>
        <!-- Conformal Violet CESL Blanket -->
        <path d="M 46,220 L 218,220 L 218,194 L 304,194 L 304,220 L 342,220 L 342,232 L 292,232 L 292,206 L 230,206 L 230,232 L 46,232 Z" fill="#6366f1"/>
        <rect x="230" y="206" width="62" height="28" fill="#1e293b"/>
        <rect x="46" y="232" width="296" height="50" fill="#475569"/>
        <text x="194" y="262" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fde047">✨ 浅いゲート上も深いS/D上もSiNで一旦停止!</text>
        ${e(78,294,232,"低温≦400℃ PECVD＋水素封じ",!0)}

        ${i(378,84,316,248,"❌ ストッパーなし：浅いゲートを突き破る！","#e11d48","#fff1f2")}
        <rect x="398" y="130" width="276" height="96" fill="#bae6fd" fill-opacity="0.6"/>
        <rect x="556" y="200" width="66" height="32" fill="#1e293b"/>
        <rect x="398" y="226" width="276" height="56" fill="#475569"/>
        <!-- Over-etched hole punching right through the gate! -->
        <rect x="578" y="130" width="22" height="128" fill="#e11d48"/>
        <text x="536" y="272" text-anchor="middle" font-size="9.8" font-weight="900" fill="#fecdd3">💥 トランジスタ貫通→画素死亡!</text>
        ${e(424,294,224,"AMAT / TEL PECVD 30〜50nm",!1)}
      `,cards:[{label:"ブレーキ役の秘密",line1:"SiO₂とSiNの削れやすさの差を利用",line2:"深さ違いの穴を全員CESLで足止め",accent:"#6366f1"},{label:"低温≦400℃の鉄則",line1:"AMAT/TEL PECVDで30〜50nm成膜",line2:"下層のNiSiやP+蓋を熱破壊しない",accent:"#0284c7"},{label:"水素パッシベーション",line1:"SiN膜が水素のフタ兼供給源となり",line2:"暗電流ノイズを抑える隠れた功績",accent:"#059669"}]}),fab5_p002_pmd_bpsg_cmp:()=>f({badge:"F5-04",stepTag:"P04-002〜004 [標準]",title:"PMD層間絶縁膜（BPSG/USG 500〜800nm）成膜＆鏡面CMP",analogy:"凸凹の地面を厚い透明ガラス床で埋め尽くし、CMPで鏡のように平らに磨き上げる",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
        ${i(26,84,326,248,"① 成膜直後：ゲートの凸凹が表面にうねる","#d97706","#fffbeb")}
        <rect x="46" y="232" width="286" height="48" fill="#475569"/>
        <rect x="96" y="198" width="44" height="34" fill="#1e293b"/>
        <rect x="234" y="198" width="44" height="34" fill="#1e293b"/>
        <!-- Bumpy PMD Surface -->
        <path d="M 46,162 Q 118,128 164,162 Q 190,174 216,162 Q 256,128 332,162 L 332,232 L 46,232 Z" fill="#7dd3fc" fill-opacity="0.78" stroke="#0284c7" stroke-width="1.5"/>
        <text x="189" y="186" text-anchor="middle" font-size="9.6" font-weight="800" fill="#92400e">BPSG/USG 500〜800nm（HDP/FCVD）</text>
        ${e(78,294,222,"このまま露光するとピントボケ!",!1)}

        ${i(368,84,326,248,"② PMD-CMP後：平坦度数nmの完璧な鏡面床！","#059669","#ecfdf5")}
        <rect x="388" y="232" width="286" height="48" fill="#475569"/>
        <rect x="438" y="198" width="44" height="34" fill="#1e293b"/>
        <rect x="576" y="198" width="44" height="34" fill="#1e293b"/>
        <rect x="388" y="156" width="286" height="76" fill="#7dd3fc" fill-opacity="0.82" stroke="#0284c7" stroke-width="1.5"/>
        <line x1="382" y1="156" x2="680" y2="156" stroke="#059669" stroke-width="2.6"/>
        <text x="531" y="142" text-anchor="middle" font-size="10" font-weight="900" fill="#065f46">✨ 荏原 / AMAT CMPで鏡面平坦（数nm）!</text>
        ${e(416,294,230,"80–120nm極細穴の露光ピント完璧",!0)}
      `,cards:[{label:"1階のコンクリート床",line1:"HDP-CVD/FCVDでボイドゼロ埋込",line2:"BPSG/USG 500〜800nm＋緻密化",accent:"#0ea5e9"},{label:"鏡面CMP研磨",line1:"荏原製作所 / AMAT CMP装置",line2:"FEOLの段差を平坦度数nmへリセット",accent:"#059669"},{label:"写真への影響",line1:"凸凹が残ると次のコンタクト露光が",line2:"ピントボケし穴が開かず画素死亡",accent:"#e11d48"}]}),fab5_p005_pmd_clean_metro:()=>f({badge:"F5-05",stepTag:"P04-005〜006 [標準]",title:"PMDポストCMP超洗浄＆光学膜厚均一性計測（±2%以内）",analogy:"研磨カスを完全洗浄し、光の定規で300mm全面の床厚が±2%均一か全数検査",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
        <rect x="26" y="84" width="326" height="248" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="189" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#075985">🔬 KLA光学膜厚計：非接触レーザー干渉測定</text>
        <rect x="128" y="122" width="122" height="28" rx="6" fill="#0f172a"/>
        <text x="189" y="140" text-anchor="middle" font-size="9.4" font-weight="800" fill="#38bdf8">分光エリプソメータ</text>
        <line x1="158" y1="152" x2="189" y2="210" stroke="#e11d48" stroke-width="2.4" marker-end="url(#f505-arrRed)"/>
        <line x1="189" y1="210" x2="220" y2="152" stroke="#16a34a" stroke-width="2.4" marker-end="url(#f505-arrGreen)"/>
        <rect x="52" y="210" width="274" height="44" fill="#7dd3fc" stroke="#0284c7"/>
        <text x="189" y="236" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">PMD残膜厚（均一性 ±2%以内！）</text>
        <rect x="52" y="254" width="274" height="42" fill="#475569"/>
        <text x="189" y="316" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">SCREEN洗浄機でスラリー粒子を完全洗い流し</text>

        ${n(372,84,322,82,"全面残膜均一性＆APC連携","±2% 以内（KLA光学膜厚計）","測定結果を次工程エッチャー秒数へ自動補正","#0284c7")}
        ${i(372,180,322,152,"残膜厚が厚すぎる・スラリーが残ると？","#e11d48","#fff1f2")}
        <text x="533" y="228" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">次のコンタクト穴掘りが底まで届かず</text>
        <text x="533" y="246" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">オープン不良（真っ黒な死んだ画素）!</text>
        ${e(418,278,230,"±2%均一＋無粒子で100%開通",!0)}
      `,cards:[{label:"ポストCMP洗浄",line1:"SCREEN洗浄機で研磨スラリー除去",line2:"微小粒子による穴詰まりを防止",accent:"#0284c7"},{label:"光学膜厚マッピング",line1:"KLA光学膜厚計で全面±2%以内保証",line2:"次工程エッチ時間を1枚毎自動調整",accent:"#059669"},{label:"失敗すると写真に？",line1:"残膜が厚すぎるとコンタクト未貫通",line2:"信号が断線しデッドピクセル発生",accent:"#e11d48"}]}),fab5_m26_contact_hole_etch:()=>f({badge:"F5-06",stepTag:"Mask #26 / 80–120nm",title:"【Mask #26】コンタクトホール露光＆2段階ソフト開孔エッチング",analogy:"直径80〜120nmの極細穴を掘り、まずCESLで一旦止め優しく抜いてFD白キズを防ぐ！",accent:"#2563eb",accentSoft:"#eff6ff",body:`
        ${i(26,84,386,248,"✅ 2段階エッチング：FDシリコンへのプラズマ傷ゼロ！","#2563eb","#eff6ff")}
        <!-- Left Hole (Gate) & Right Hole (FD) -->
        <rect x="46" y="132" width="346" height="104" fill="#7dd3fc"/>
        <!-- Carved Vertical 80-120nm Holes -->
        <rect x="116" y="132" width="28" height="72" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
        <rect x="278" y="132" width="28" height="104" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
        <!-- Gate + CESL + FD -->
        <rect x="92" y="204" width="76" height="32" fill="#1e293b"/>
        <rect x="46" y="236" width="346" height="56" fill="#475569"/>
        <rect x="248" y="236" width="88" height="28" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
        <text x="130" y="224" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">ゲート</text>
        <text x="292" y="254" text-anchor="middle" font-size="9.4" font-weight="900" fill="#92400e">計量カップFD</text>
        <text x="219" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1e40af">穴径 80〜120nm × 深さ 400〜600nm</text>
        <text x="219" y="280" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fde047">①CESL上で一旦停止 → ②低ダメージ条件で優しく抜く！</text>
        ${e(88,298,262,"KrF/ArF＋TEL/ラム誘電体エッチャー",!0)}

        ${i(428,84,266,248,"⚠️ FD直上の傷＝致命的白キズ！","#e11d48","#fff1f2")}
        <rect x="454" y="138" width="214" height="68" rx="8" fill="#0f172a"/>
        <circle cx="512" cy="172" r="4.5" fill="#ffffff"/>
        <circle cx="586" cy="162" r="5" fill="#fb7185"/>
        <circle cx="634" cy="184" r="3.5" fill="#ffffff"/>
        <text x="561" y="228" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">FDの上の穴掘りでSiに傷が付くと</text>
        <text x="561" y="246" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">暗電流激増 → 永遠の白キズ!</text>
        ${e(456,282,210,"2段階ソフト開孔がCISの命",!1)}
      `,cards:[{label:"極細の釘穴加工",line1:"穴径80〜120nm × 深さ400〜600nm",line2:"高アスペクト比で垂直に掘り抜く",accent:"#2563eb"},{label:"2段階エッチの妙技",line1:"浅いゲートと深いFDをCESLで一旦止め",line2:"低ダメージガスで優しく最終開孔",accent:"#059669"},{label:"写真への影響",line1:"FDシリコンへのプラズマ傷を防ぎ",line2:"夜景の白キズ(ホットピクセル)根絶",accent:"#e11d48"}]}),fab5_p019_titin_w_cvd_nail:()=>f({badge:"F5-07",stepTag:"P04-019〜020 W釘",title:"Ti/TiN鎧＋タングステン（W）CVD釘埋め込み（銅の毒を遮断！）",analogy:"銅はシリコンの天敵！ 1階の釘には拡散しない安全なタングステン（W）を使う",accent:"#475569",accentSoft:"#f1f5f9",body:`
        <!-- Left: Why Tungsten (Not Copper) on Floor 1? -->
        ${i(26,84,344,248,"🛡 なぜ1階は銅(Cu)でなくタングステン(W)？","#475569","#f8fafc")}
        <rect x="46" y="130" width="304" height="104" fill="#bae6fd"/>
        <!-- Left Nail: W-Plug with Ti/TiN Armor -->
        <rect x="108" y="130" width="44" height="104" fill="#f59e0b"/>
        <rect x="116" y="130" width="28" height="96" fill="#64748b"/>
        <text x="130" y="182" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">W</text>
        <!-- Right Nail: W-Plug with Ti/TiN Armor -->
        <rect x="242" y="130" width="44" height="104" fill="#f59e0b"/>
        <rect x="250" y="130" width="28" height="96" fill="#64748b"/>
        <text x="264" y="182" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">W</text>
        <rect x="46" y="234" width="304" height="48" fill="#334155"/>
        <text x="198" y="262" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fde047">Ti/TiN鎧(5–15nm)：WF₆のフッ素からSiを守る!</text>
        ${e(78,294,240,"タングステン＝シリコンへの安全クッション",!0)}

        <!-- Right: WF6 CVD Reaction & Seam Risk -->
        ${n(388,84,306,78,"W-CVD 化学気相成長","WF₆ ＋ 3H₂ → W ＋ 6HF↑","AMAT/ULVAC Ti/TiN ＋ AMAT/ラム W-CVD (350–420℃)","#475569")}
        ${i(388,174,306,158,"❌ 鎧に隙間・釘に空洞(シーム)があると","#e11d48","#fff1f2")}
        <text x="541" y="220" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">1. TiNの隙間からWF₆のフッ素が</text>
        <text x="541" y="236" text-anchor="middle" font-size="9.4" font-weight="700" fill="#be123c">シリコンを食い荒らし致命的欠陥に！</text>
        <text x="541" y="258" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">2. 穴の中心に空洞(シーム)が残ると</text>
        <text x="541" y="274" text-anchor="middle" font-size="9.4" font-weight="700" fill="#be123c">配線抵抗が急増し読出不良が発生！</text>
        ${e(434,294,214,"隙間ゼロ充填で1階柱を確立",!0)}
      `,cards:[{label:"なぜ1階はタングステン？",line1:"銅が数原子でもPDへ落ちると白キズ!",line2:"拡散しにくいWを安全な緩衝柱に採用",accent:"#475569"},{label:"Ti/TiN鎧の役割",line1:"Tiで密着しTiN(5–15nm)でWF₆の",line2:"強烈なフッ素からシリコンを防護",accent:"#d97706"},{label:"主要装置・温度",line1:"AMAT/ULVAC PVD・ALD＋W-CVD",line2:"350〜420℃低温で極細穴へ完全充填",accent:"#0284c7"}]}),fab5_p021_w_cmp_inspect:()=>f({badge:"F5-08",stepTag:"P04-021〜022 4-A完了",title:"タングステンCMP研磨・洗浄＆検査（数億本の独立した釘完成）",analogy:"あふれた金属板をCMPやすりで削り落とし、穴の中だけに独立した数億本の釘を残す！",accent:"#059669",accentSoft:"#ecfdf5",body:`
        ${i(26,84,324,248,"① W-CVD直後：あふれたW膜で全部繋がった状態","#64748b","#f8fafc")}
        <rect x="46" y="138" width="284" height="30" fill="#64748b" stroke="#1e293b"/>
        <text x="188" y="157" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">全面にあふれた余剰タングステン</text>
        <rect x="46" y="168" width="284" height="106" fill="#bae6fd"/>
        ${[96,158,220,282].map(t=>`<rect x="${t-12}" y="168" width="24" height="106" fill="#64748b"/>`).join("")}
        ${e(78,294,220,"まだ全プラグがショート状態",!1)}

        ${i(368,84,326,248,"② W-CMP後：独立した数億本の釘だけ残存！","#059669","#ecfdf5")}
        <rect x="388" y="168" width="286" height="106" fill="#bae6fd"/>
        ${[438,500,562,624].map(t=>`<rect x="${t-12}" y="168" width="24" height="106" fill="#64748b" stroke="#0f172a"/>`).join("")}
        <line x1="380" y1="168" x2="682" y2="168" stroke="#059669" stroke-width="2.6"/>
        <text x="531" y="148" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">✨ 荏原/AMAT CMP＋FUJIMI/レゾナックスラリー</text>
        <text x="531" y="286" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">研磨残り1か所＝隣とショート！ KLAで全数検査</text>
        ${e(418,296,226,"ブロック4-A（22工程）完走！",!0)}
      `,cards:[{label:"数億本の釘を独立化",line1:"余剰W層を完全に削り落とし",line2:"穴内だけに独立プラグを残すCMP",accent:"#059669"},{label:"主要装置・スラリー",line1:"荏原/AMAT CMP＋KLA欠陥検査",line2:"FUJIMI / レゾナック製Wスラリー",accent:"#0284c7"},{label:"失敗すると写真に？",line1:"研磨残りが1か所でもあると隣と",line2:"ショートし画素や1列が線欠陥に",accent:"#e11d48"}]}),fab5_p023_m1_sicn_lowk:()=>f({badge:"F5-09",stepTag:"P04-023〜025 Low-k",title:"M1用SiCN拡散防止膜＋Low-k層間絶縁膜（SiOC k≈2.7〜3.0）成膜",analogy:"銅の毒を止める床シートの上に、信号が鈍らないスカスカ軽量ガラス（Low-k）を敷く",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
        ${i(26,84,336,248,"従来のSiO₂（k ≈ 4.0）vs Low-k SiOC（k ≈ 2.7–3.0）","#0284c7","#f0f9ff")}
        <!-- Left: Dense SiO2 high capacitance -->
        <rect x="44" y="132" width="142" height="142" rx="8" fill="#fff1f2" stroke="#e11d48"/>
        <text x="115" y="152" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">従来 SiO₂ (k≈4.0)</text>
        <rect x="60" y="176" width="28" height="60" fill="#ea580c"/>
        <rect x="142" y="176" width="28" height="60" fill="#ea580c"/>
        <text x="115" y="210" text-anchor="middle" font-size="9" font-weight="900" fill="#be123c">⚡容量大!</text>
        <text x="115" y="260" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9f1239">信号鈍り＆発熱増</text>

        <!-- Right: Low-k SiOC low capacitance -->
        <rect x="202" y="132" width="142" height="142" rx="8" fill="#ecfdf5" stroke="#059669"/>
        <text x="273" y="152" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">Low-k SiOC (2.7–3.0)</text>
        <rect x="218" y="176" width="28" height="60" fill="#ea580c"/>
        <rect x="300" y="176" width="28" height="60" fill="#ea580c"/>
        <text x="273" y="210" text-anchor="middle" font-size="9" font-weight="900" fill="#059669">💨軽量高速!</text>
        <text x="273" y="260" text-anchor="middle" font-size="8.6" font-weight="700" fill="#047857">容量約30%カット!</text>
        ${e(78,294,232,"高速連写の省電力＆低遅延に直結",!0)}

        <!-- Right: 2-Layer Stack -->
        <rect x="380" y="84" width="314" height="248" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
        <text x="537" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">📐 M1下地 2層成膜構造（PECVD）</text>
        <rect x="404" y="130" width="266" height="82" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
        <text x="537" y="166" text-anchor="middle" font-size="10.6" font-weight="900" fill="#075985">Low-k SiOC 層間絶縁膜</text>
        <text x="537" y="186" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">厚さ 150〜250 nm / k ≈ 2.7〜3.0</text>
        <rect x="404" y="216" width="266" height="32" rx="4" fill="#7c3aed"/>
        <text x="537" y="236" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">SiCN 拡散防止＆エッチストップ（約30nm）</text>
        <rect x="404" y="252" width="266" height="44" rx="4" fill="#475569"/>
        <text x="537" y="278" text-anchor="middle" font-size="9.4" font-weight="800" fill="#e2e8f0">1階 PMD ＋ タングステン釘の上面</text>
      `,cards:[{label:"Low-k膜のメリット",line1:"SiOC骨格の空隙で比誘電率k≈2.7–3.0",line2:"配線間容量を減らし信号の鈍りを防止",accent:"#0284c7"},{label:"SiCNエッチストップ",line1:"約30nmのSiCNが銅の拡散を遮断し",line2:"M1溝掘りの深さをピタリと制御",accent:"#7c3aed"},{label:"主要装置・膜厚",line1:"AMAT / TEL / ラム PECVD装置",line2:"膜厚150〜250nm・計測まで3工程",accent:"#059669"}]}),fab5_m27_m1_single_damascene:()=>f({badge:"F5-10",stepTag:"Mask #27 / 90–140nm",title:"【Mask #27】M1第1銅配線トレンチ加工（ダマシン法の溝彫り！）",analogy:"削れない銅は「先にガラスへ道路の溝を掘ってから流し込む」伝統工芸・象嵌の逆転発想",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <!-- 4-Step Damascene Visual Comic Strip! -->
        <rect x="26" y="84" width="668" height="122" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
        <text x="360" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#9a3412">🎨 初心者でも一発でわかる「銅ダマシン（象嵌）法」逆転の4ステップ！</text>
        ${[{x:42,n:"① 溝彫り (本工程!)",s:"ガラスに道路の溝を彫る",hi:!0},{x:204,n:"② バリア壁紙",s:"TaN/Taで銅毒を封鎖",hi:!1},{x:366,n:"③ 銅めっき満杯",s:"底から銅を流し込む",hi:!1},{x:528,n:"④ CMPやすり削り",s:"余剰銅を削り道路完成",hi:!1}].map((t,l)=>`
          <rect x="${t.x}" y="120" width="146" height="72" rx="8" fill="${t.hi?"#ea580c":"#ffffff"}" stroke="#ea580c" stroke-width="${t.hi?2:1.3}"/>
          <text x="${t.x+73}" y="148" text-anchor="middle" font-size="10" font-weight="900" fill="${t.hi?"#ffffff":"#9a3412"}">${t.n}</text>
          <text x="${t.x+73}" y="172" text-anchor="middle" font-size="9" font-weight="700" fill="${t.hi?"#ffedd5":"#475569"}">${t.s}</text>
          ${l<3?`<line x1="${t.x+148}" y1="156" x2="${t.x+160}" y2="156" stroke="#ea580c" stroke-width="2.4" marker-end="url(#f510-arrAmber)"/>`:""}`).join("")}

        <!-- Bottom: Cross-Section showing M1 Trenches Landing on W Nails -->
        <rect x="26" y="218" width="668" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
        <text x="42" y="238" font-size="10.4" font-weight="800" fill="#0f172a">📐 M1トレンチ断面：最小幅/間隔 90〜140nm（転送ゲート線・FD〜増幅Tr接続の1階道路）</text>
        <rect x="46" y="250" width="90" height="46" fill="#7dd3fc"/>
        <rect x="206" y="250" width="110" height="46" fill="#7dd3fc"/>
        <rect x="386" y="250" width="90" height="46" fill="#7dd3fc"/>
        <!-- Exposed W Nail Heads at Trench Bottoms -->
        <rect x="156" y="296" width="30" height="28" fill="#64748b"/>
        <rect x="336" y="296" width="30" height="28" fill="#64748b"/>
        <rect x="46" y="296" width="110" height="28" fill="#cbd5e1"/>
        <rect x="186" y="296" width="150" height="28" fill="#cbd5e1"/>
        <rect x="366" y="296" width="110" height="28" fill="#cbd5e1"/>
        <text x="171" y="280" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ea580c">W釘露出!</text>
        <text x="351" y="280" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ea580c">W釘露出!</text>
        <rect x="496" y="248" width="184" height="72" rx="8" fill="#fff1f2" stroke="#e11d48"/>
        <text x="588" y="272" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">❌ 底にポリマーかす残存</text>
        <text x="588" y="292" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">接触不良→画素が真っ黒</text>
        <text x="588" y="308" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">(デッドピクセル発生!)</text>
      `,cards:[{label:"なぜダマシン法？",line1:"銅はアルミと違いプラズマ蒸発不可",line2:"溝彫り→埋込→研磨の象嵌技を採用",accent:"#ea580c"},{label:"M1ローカル配線の役割",line1:"TG線・FD〜増幅Trなど最密集の1階",line2:"最小幅/間隔 90〜140nm [業界標準]",accent:"#0284c7"},{label:"底面クリーン洗浄",line1:"溝底のW釘頭にポリマー残渣ゼロで",line2:"接触不良(デッドピクセル)を防止",accent:"#e11d48"}]}),fab5_p038_tantal_barrier_seed:()=>f({badge:"F5-11",stepTag:"★P04-038–39 白キズ防衛",title:"TaN/Ta銅毒バリア（5〜10nm）＆Cuシード超高真空連続スパッタ",analogy:"銅原子が1個でもPDへ落ちると白キズ地獄！ 溝の壁すべてに5〜10nmの防毒壁紙を貼る",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        ${i(26,84,344,248,"✅ 絶対防衛線：TaN/Ta 5–10nm バリア＋Cuシード","#7c3aed","#f5f3ff")}
        <!-- Trench Walls Zoom -->
        <rect x="46" y="132" width="304" height="146" fill="#bae6fd"/>
        <!-- U-shaped TaN/Ta Violet Armor -->
        <path d="M 104,132 L 104,248 L 292,248 L 292,132 L 274,132 L 274,230 L 122,230 L 122,132 Z" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.4"/>
        <!-- Inner Cu Seed Layer (30-50nm) -->
        <path d="M 122,132 L 122,230 L 274,230 L 274,132 L 258,132 L 258,214 L 138,214 L 138,132 Z" fill="#ea580c"/>
        <text x="198" y="166" text-anchor="middle" font-size="10.2" font-weight="900" fill="#9a3412">めっきの種：Cuシード</text>
        <text x="198" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">(30〜50 nm 連続PVD)</text>
        <text x="198" y="266" text-anchor="middle" font-size="9.6" font-weight="900" fill="#5b21b6">🛡 TaN(防毒壁)＋Ta(密着) 5〜10nm!</text>
        ${e(78,294,240,"AMAT Endura / ULVAC ＋ JX金属製ターゲット",!0)}

        ${i(386,84,308,248,"❌ バリアにたった1か所でも穴があると…","#e11d48","#fff1f2")}
        <rect x="408" y="130" width="264" height="62" fill="#ea580c"/>
        <text x="540" y="166" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">銅（Cu）配線</text>
        <!-- Broken Barrier with Pinhole -->
        <rect x="408" y="192" width="116" height="14" fill="#7c3aed"/>
        <rect x="556" y="192" width="116" height="14" fill="#7c3aed"/>
        <line x1="540" y1="184" x2="540" y2="256" stroke="#e11d48" stroke-width="3.6" marker-end="url(#f511-arrRed)"/>
        <rect x="408" y="248" width="264" height="36" fill="#0f172a"/>
        <circle cx="540" cy="266" r="6" fill="#ffffff" stroke="#fb7185" stroke-width="2"/>
        <text x="540" y="236" text-anchor="middle" font-size="9.6" font-weight="900" fill="#be123c">💀 銅原子がPDへ落下→致命的白キズ!</text>
        ${e(430,294,220,"超高真空連続成膜で穴ゼロ保証",!1)}
      `,cards:[{label:"白キズ防止の防衛線",line1:"TaN/Ta(5–10nm)が銅原子の拡散を",line2:"1個残らずブロックしPDを完全防護",accent:"#7c3aed"},{label:"超高真空連続PVD",line1:"AMAT Endura / ULVACスパッタ",line2:"空気に触れずTaN/Ta→Cuシード連続",accent:"#0284c7"},{label:"日本発の超高純度材料",line1:"JX金属製 高純度Cu/Taターゲット",line2:"溝底まで均一被覆するイオン化PVD",accent:"#ea580c"}]}),fab5_p040_cu_ecd_superfill:()=>f({badge:"F5-12",stepTag:"★P04-040–41 スーパーフィル",title:"銅電解めっき（ECDスーパーフィリング）＆結晶粒成長アニール",analogy:"「入口にブレーキ・底にアクセル」の添加剤魔法で、溝の底から銅を湧き上げ気泡ゼロ充填！",accent:"#f97316",accentSoft:"#fff7ed",body:`
        ${i(26,84,336,248,"✅ 魔法のボトムアップ（底上げ）スーパーフィリング！","#059669","#ecfdf5")}
        <!-- Trench with Inhibitor at Top and Accelerator at Bottom -->
        <rect x="52" y="138" width="72" height="136" fill="#bae6fd"/>
        <rect x="264" y="138" width="72" height="136" fill="#bae6fd"/>
        <!-- Suppressor (Brake) at Top Corners -->
        <rect x="46" y="128" width="84" height="14" rx="6" fill="#0284c7"/>
        <rect x="258" y="128" width="84" height="14" rx="6" fill="#0284c7"/>
        <text x="194" y="124" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">🛑 入口ブレーキ（抑制剤）</text>
        <!-- Bottom-Up Rising Copper Dome -->
        <path d="M 124,274 L 124,200 Q 194,160 264,200 L 264,274 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
        <line x1="194" y1="258" x2="194" y2="178" stroke="#fde047" stroke-width="3.4" marker-end="url(#f512-arrAmber)"/>
        <text x="194" y="242" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">🚀 底アクセル（促進剤）</text>
        <text x="194" y="258" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffedd5">下から湧き上がり気泡ゼロ!</text>
        ${e(78,294,232,"荏原(FREX) / ラム(SABRE) ECD装置",!0)}

        <!-- Right: 150-250°C Grain Growth Anneal & Electromigration Prevention -->
        <rect x="378" y="84" width="316" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
        <text x="536" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#9a3412">🔥 150〜250℃ N₂/H₂ 結晶粒成長アニール</text>
        <!-- Fine grains -> Large Bamboo Grains -->
        <rect x="396" y="124" width="124" height="72" rx="6" fill="#fed7aa" stroke="#ea580c"/>
        <text x="458" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9a3412">めっき直後(小粒)</text>
        <text x="458" y="166" text-anchor="middle" font-size="8.6" font-weight="700" fill="#7c2d12">粒界が多く抵抗大</text>
        <text x="458" y="182" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">断線(EM)しやすい</text>
        <line x1="524" y1="160" x2="548" y2="160" stroke="#ea580c" stroke-width="2.6" marker-end="url(#f512-arrAmber)"/>
        <rect x="552" y="124" width="124" height="72" rx="6" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
        <text x="614" y="144" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">焼成後(大結晶!)</text>
        <text x="614" y="166" text-anchor="middle" font-size="8.6" font-weight="700" fill="#047857">結晶粒が大きく合体</text>
        <text x="614" y="182" text-anchor="middle" font-size="8.6" font-weight="800" fill="#059669">低抵抗＆超長寿命!</text>
        <rect x="396" y="210" width="280" height="68" rx="8" fill="#fff1f2" stroke="#e11d48"/>
        <text x="536" y="232" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">❌ 空洞(ボイド)・焼成不足の恐怖</text>
        <text x="536" y="252" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">大電流の電子風で銅原子が吹き飛び</text>
        <text x="536" y="268" text-anchor="middle" font-size="9" font-weight="800" fill="#881337">使用中に断線（エレクトロマイグレーション）</text>
        ${e(430,294,212,"10年酷使に耐える堅牢銅配線",!0)}
      `,cards:[{label:"スーパーフィリング",line1:"抑制剤・促進剤の絶妙な化学魔法で",line2:"狭い溝の底から優先成長→ボイド0",accent:"#f97316"},{label:"主要装置・温度",line1:"荏原(FREX) / ラム(SABRE)めっき",line2:"150〜250℃ N₂/H₂結晶粒アニール",accent:"#0284c7"},{label:"信頼性の確保",line1:"大結晶化で電気抵抗を下げつつ",line2:"エレクトロマイグレーション断線防止",accent:"#059669"}]}),fab5_p042_cu_2stage_cmp_bta:()=>f({badge:"F5-13",stepTag:"P04-042〜044 4-B完了",title:"2段階銅CMP研磨・BTA防錆洗浄＆シート抵抗検査（M1開通！）",analogy:"1段目で余剰銅を削り、2段目でバリア膜を仕上げ削り、即BTA防錆で銅のサビを封じる",accent:"#059669",accentSoft:"#ecfdf5",body:`
        <!-- Stage 1 -> Stage 2 -> BTA Clean & Dishing Warning -->
        <rect x="26" y="84" width="212" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
        <text x="132" y="106" text-anchor="middle" font-size="10.4" font-weight="800" fill="#9a3412">① 第1研磨：余剰銅除去</text>
        <rect x="44" y="154" width="176" height="22" fill="#ea580c" fill-opacity="0.35" stroke="#ea580c" stroke-dasharray="4 2"/>
        <rect x="44" y="176" width="176" height="10" fill="#7c3aed"/>
        <rect x="44" y="186" width="176" height="66" fill="#bae6fd"/>
        <rect x="70" y="186" width="44" height="44" fill="#ea580c"/>
        <rect x="150" y="186" width="44" height="44" fill="#ea580c"/>
        <text x="132" y="276" text-anchor="middle" font-size="9.2" font-weight="800" fill="#c2410c">柔らかいスラリーでバリア手前</text>
        <text x="132" y="294" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">光学・渦電流センサーで寸止め</text>

        <rect x="254" y="84" width="212" height="248" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
        <text x="360" y="106" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">② 第2研磨＋BTA防錆</text>
        <rect x="272" y="186" width="176" height="66" fill="#bae6fd"/>
        <rect x="298" y="186" width="44" height="44" fill="#ea580c" stroke="#7c3aed" stroke-width="1.6"/>
        <rect x="378" y="186" width="44" height="44" fill="#ea580c" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="266" y1="186" x2="454" y2="186" stroke="#059669" stroke-width="2.6"/>
        <text x="360" y="162" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">🛡 BTA防錆膜で銅サビ遮断!</text>
        <text x="360" y="276" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">TaN/Taを削り独立M1完成！</text>
        ${e(276,294,168,"ブロック4-B(22工程)完了",!0)}

        ${i(482,84,212,248,"⚠️ 3大CMP不良に厳戒態勢","#e11d48","#fff1f2")}
        <text x="588" y="140" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">1. 削りすぎ（ディッシング）</text>
        <text x="588" y="156" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">太い銅線が皿状に凹み抵抗増</text>
        <text x="588" y="190" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">2. 削り残し（銅残渣）</text>
        <text x="588" y="206" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">隣の配線と接触し即ショート</text>
        <text x="588" y="240" text-anchor="middle" font-size="9.6" font-weight="800" fill="#be123c">3. サビ・微細スクラッチ</text>
        <text x="588" y="256" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">将来の断線を引き起こす元凶</text>
        ${e(500,294,176,"FUJIMI/富士フイルム＋KLA",!0)}
      `,cards:[{label:"2段階スラリー戦略",line1:"①余剰Cu高速除去→②バリア平坦仕上",line2:"光学・渦電流センサーで自動終点検出",accent:"#059669"},{label:"BTA防錆＆検査",line1:"SCREENクリーナーで即BTA防錆処理",line2:"KLAでスクラッチ0＆シート抵抗検査",accent:"#0284c7"},{label:"M1開通→多層階へ",line1:"ブロック4-B（22工程）完了！",line2:"次はM2〜M4デュアルダマシン90工程",accent:"#ea580c"}]})},o={fab5_p045_m2_sicn_lowk:()=>f({badge:"F5-14",stepTag:"P04-045〜047 90工程開始",title:"【M2下地】SiCN銅封止＋V1/M2一体化Low-k成膜（デュアルダマシン開幕）",analogy:"1階M1の銅を透明ラップ(SiCN)で密封し、2階分の穴＋溝を一気に彫る厚めガラス床を積む",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
        <rect x="26" y="84" width="668" height="120" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
        <text x="360" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#9a3412">🏗 ブロック4-C（計90工程）：「1層30工程 × 3階層（M2・M3・M4）」の黄金サイクル！</text>
        ${[{x:42,t:"① 下地成膜 (3工程)",s:"SiCN封止＋Low-k",hi:!0},{x:204,t:"② Via穴 (12工程)",s:"エレベーター縦穴",hi:!1},{x:366,t:"③ Metal溝 (12工程)",s:"横道路トレンチ",hi:!1},{x:528,t:"④ 一括充填CMP (3工程)",s:"T字一体銅完成!",hi:!1}].map((t,l)=>`
          <rect x="${t.x}" y="120" width="146" height="70" rx="8" fill="${t.hi?"#0ea5e9":"#ffffff"}" stroke="${t.hi?"#0284c7":"#ea580c"}" stroke-width="1.6"/>
          <text x="${t.x+73}" y="148" text-anchor="middle" font-size="9.8" font-weight="900" fill="${t.hi?"#ffffff":"#9a3412"}">${t.t}</text>
          <text x="${t.x+73}" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="${t.hi?"#e0f2fe":"#475569"}">${t.s}</text>
          ${l<3?`<line x1="${t.x+148}" y1="155" x2="${t.x+160}" y2="155" stroke="#ea580c" stroke-width="2.4" marker-end="url(#f514-arrAmber)"/>`:""}`).join("")}

        <rect x="26" y="216" width="668" height="116" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
        <text x="360" y="236" text-anchor="middle" font-size="10.6" font-weight="800" fill="#075985">🛡 銅の6面完全バリア封止：下・両壁はTaN/Ta、天井はSiCNキャップで完全密封！</text>
        <rect x="64" y="248" width="592" height="32" rx="4" fill="#bae6fd" stroke="#0284c7"/>
        <text x="360" y="268" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0c4a6e">V1＋M2 一体化用 Low-k層間絶縁膜</text>
        <rect x="64" y="282" width="592" height="16" fill="#7c3aed"/>
        <text x="360" y="294" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">SiCN銅拡散防止キャップ（M1銅の天井フタ！）</text>
        <rect x="64" y="298" width="592" height="24" fill="#475569"/>
        <rect x="180" y="298" width="120" height="20" fill="#ea580c"/>
        <rect x="420" y="298" width="120" height="20" fill="#ea580c"/>
        <text x="240" y="312" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">M1銅配線</text>
        <text x="480" y="312" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">M1銅配線</text>
      `,cards:[{label:"デュアルダマシンとは",line1:"縦穴(Via)と横溝(Metal)を連続彫りし",line2:"1回の銅めっき・CMPで一体化する技",accent:"#ea580c"},{label:"M1銅の天井シール",line1:"SiCNキャップが上面への銅拡散と",line2:"酸化を封じエレクトロマイグレーション抑制",accent:"#7c3aed"},{label:"3階層90工程の幕開け",line1:"M2(30)＋M3(30)＋M4(30)＝90工程",line2:"BEOLの心臓となる立体交差網を構築",accent:"#0284c7"}]}),fab5_m28_via1_pattern:()=>f({badge:"F5-15",stepTag:"Mask #28 / Via 1",title:"【Mask #28】ビア1（V1）露光＆縦エレベーター穴エッチング",analogy:"1階M1と2階M2を垂直に繋ぐエレベーター縦穴を彫り、底のSiCN蓋は次工程まで温存",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">🛗 ビアファースト工法：まず深いV1縦穴だけを垂直掘削！</text>
        <rect x="48" y="136" width="380" height="120" fill="#bae6fd"/>
        <!-- Carved Via 1 Shafts stopping gently on SiCN Cap -->
        <rect x="132" y="136" width="32" height="120" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
        <rect x="308" y="136" width="32" height="120" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="148" y1="116" x2="148" y2="246" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#f515-arrPurple)"/>
        <line x1="324" y1="116" x2="324" y2="246" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#f515-arrPurple)"/>
        <rect x="48" y="256" width="380" height="16" fill="#7c3aed"/>
        <text x="238" y="268" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">🛡 底のSiCNはまだ開けない（M1銅をプラズマ酸化から守る！）</text>
        <rect x="48" y="272" width="380" height="44" fill="#475569"/>
        <rect x="108" y="272" width="82" height="28" fill="#ea580c"/>
        <rect x="284" y="272" width="82" height="28" fill="#ea580c"/>
        <text x="149" y="290" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">M1銅</text>
        <text x="325" y="290" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">M1銅</text>

        ${n(468,84,226,78,"マスク＆工程","Mask #28 (L-01〜L-12)","P04-048〜059（V1縦穴加工）","#7c3aed")}
        <rect x="468" y="176" width="226" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
        <text x="581" y="200" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0f172a">💡 なぜまだ銅を入れない？</text>
        <text x="581" y="226" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">直後のMask #29で上半分に</text>
        <text x="581" y="244" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">M2横溝を彫ってから一括充填！</text>
        ${e(486,272,190,"継ぎ目ゼロのT字銅へ！",!0)}
      `,cards:[{label:"ビアファーストの知恵",line1:"深いV1穴を先に彫り底のSiCNは温存",line2:"下層M1銅のプラズマ酸化・飛散を防ぐ",accent:"#7c3aed"},{label:"エレベーター縦穴",line1:"Mask #28 / P04-048〜059(12工程)",line2:"1階M1と2階M2を垂直連結する柱穴",accent:"#0284c7"},{label:"次工程への直結",line1:"銅はまだ入れず即座にMask #29へ",line2:"T字一体成形のデュアルダマシンへ",accent:"#ea580c"}]}),fab5_m29_m2_row_drive:()=>f({badge:"F5-16",stepTag:"Mask #29 / 横36mm駆動",title:"【Mask #29】第2銅配線（M2）：横36mm行方向・画素駆動ライン",analogy:"フルサイズ横36mm全域へ転送・リセット・選択合図を一斉配送する2階横向き高速道路",accent:"#d97706",accentSoft:"#fffbeb",body:`
        <!-- Full-Frame 36mm Horizontal Row Drive Visualization -->
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">↔ フルサイズ横36mmを貫く低抵抗M2行駆動ライン（TG/RST/SEL）</text>
        <!-- Left & Right Row Drivers -->
        <rect x="42" y="128" width="48" height="148" rx="6" fill="#0f172a"/>
        <text x="66" y="198" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fbbf24">左行</text>
        <text x="66" y="214" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fbbf24">ドライバ</text>
        <rect x="386" y="128" width="48" height="148" rx="6" fill="#0f172a"/>
        <text x="410" y="198" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fbbf24">右行</text>
        <text x="410" y="214" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fbbf24">ドライバ</text>
        <!-- Horizontal M2 Copper Buses -->
        ${[{y:142,lbl:"転送ゲート線 (TG) ── 全列一斉シャッター合図!",col:"#ea580c"},{y:186,lbl:"リセット線 (RST) ── 計量カップ一斉初期化!",col:"#d97706"},{y:230,lbl:"選択線 (SEL) ── 読み出す行を高速スキャン!",col:"#f59e0b"}].map(t=>`<rect x="92" y="${t.y}" width="292" height="28" rx="4" fill="${t.col}"/><text x="238" y="${t.y+18}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">${t.lbl}</text>`).join("")}
        <text x="238" y="302" text-anchor="middle" font-size="9.6" font-weight="800" fill="#b45309">仕上げにV1底のSiCNを優しく突き抜き、M1と完全開通！</text>

        ${i(468,84,226,248,"⚡ 銅配線の低抵抗パワー！","#059669","#ecfdf5")}
        <text x="581" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">アルミ比 約40% 低抵抗！</text>
        <rect x="486" y="154" width="190" height="58" rx="8" fill="#ffffff" stroke="#059669"/>
        <text x="581" y="176" text-anchor="middle" font-size="9.4" font-weight="800" fill="#047857">✅ 画面左端〜右端 36mm</text>
        <text x="581" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">露光タイミングズレゼロ!</text>
        <rect x="486" y="222" width="190" height="58" rx="8" fill="#fff1f2" stroke="#e11d48"/>
        <text x="581" y="244" text-anchor="middle" font-size="9.4" font-weight="800" fill="#be123c">❌ 抵抗が高いと…</text>
        <text x="581" y="264" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">波形鈍り→左右輝度ムラ!</text>
        ${e(492,294,178,"Mask #29 / P04-060〜071",!0)}
      `,cards:[{label:"横36mmの駆動高速道路",line1:"TG・RST・SELの行制御線を敷設",line2:"画面左右のシャッターズレを防止",accent:"#d97706"},{label:"底SiCN突き抜き開通",line1:"M2トレンチ掘削の最後にV1底の",line2:"SiCNを抜いて1階M1銅を清浄露出",accent:"#7c3aed"},{label:"銅のスピード恩恵",line1:"アルミより約40%低い抵抗により",line2:"毎秒120コマの鋭い駆動波形を維持",accent:"#059669"}]}),fab5_p072_m2_dual_fill_cmp:()=>f({badge:"F5-17",stepTag:"P04-072〜074 M2完了",title:"【M2一括充填・研磨】V1＋M2デュアルダマシン銅めっき＆2段階CMP",analogy:"縦穴V1と横溝M2を1回のめっきで「継ぎ目ゼロのT字一体銅」に仕上げる！",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <rect x="26" y="84" width="406" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
        <text x="229" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#9a3412">🏆 T字型シームレス銅：V1縦穴＋M2横溝を1回で同時充填！</text>
        <rect x="52" y="132" width="354" height="148" fill="#bae6fd"/>
        <!-- Violet Barrier around T-shape -->
        <polygon points="86,132 372,132 372,216 266,216 266,280 192,280 192,216 86,216" fill="#7c3aed"/>
        <!-- Seamless T-shaped Copper -->
        <polygon points="98,132 360,132 360,204 254,204 254,280 204,280 204,204 98,204" fill="#ea580c"/>
        <text x="229" y="174" text-anchor="middle" font-size="10.8" font-weight="900" fill="#ffffff">M2 横道路トレンチ（一体銅）</text>
        <text x="229" y="248" text-anchor="middle" font-size="10" font-weight="900" fill="#fde047">V1縦穴</text>
        <rect x="52" y="280" width="354" height="32" fill="#475569"/>
        <rect x="158" y="280" width="142" height="24" fill="#c2410c"/>
        <text x="229" y="296" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">1階 M1銅へ継ぎ目少なく低抵抗直結！</text>

        ${n(450,84,244,78,"3工程で一気仕上げ","バリア→めっき→焼→CMP","TaN/Ta＋Seed → ECD → 焼成 → 2段階CMP/BTA","#ea580c")}
        <rect x="450" y="176" width="244" height="156" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
        <text x="572" y="200" text-anchor="middle" font-size="10.6" font-weight="800" fill="#065f46">✅ デュアルダマシン3大メリット</text>
        <text x="468" y="226" font-size="9.4" font-weight="700" fill="#0f172a">1. V1とM2の間にバリア継ぎ目ゼロ</text>
        <text x="468" y="246" font-size="9.4" font-weight="700" fill="#0f172a">2. 電気抵抗＆EM断線リスク大幅減</text>
        <text x="468" y="266" font-size="9.4" font-weight="700" fill="#0f172a">3. めっき・CMP回数を半分に削減！</text>
        ${e(478,288,188,"M2フロア30工程完了→M3へ!",!0)}
      `,cards:[{label:"シームレスT字構造",line1:"V1とM2を1回のスーパーフィリングで",line2:"継ぎ目ゼロの一本銅に一体成形",accent:"#ea580c"},{label:"仕上げ品質保証",line1:"2段階CMP＋BTA防錆洗浄＋KLA検査",line2:"スクラッチ・ディッシングを厳格抑制",accent:"#059669"},{label:"M2完了マイルストーン",line1:"P04-045〜074（計30工程）完了！",line2:"次は3階M3映像信号ハイウェイへ",accent:"#0284c7"}]}),fab5_p075_m3_sicn_lowk:()=>f({badge:"F5-18",stepTag:"P04-075〜077 M3着工",title:"【M3下地】SiCN銅封止＋V2/M3一体化Low-k成膜（直交ノイズ隔離）",analogy:"2階の横道路（強い駆動パルス）と3階の縦道路（繊細な映像信号）を隔てる静かな防音床",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
        <rect x="26" y="84" width="668" height="248" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="360" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#075985">🔇 2階(横・駆動パルス)と3階(縦・微弱映像信号)の90°立体交差を絶縁隔離！</text>
        <!-- Top: M3 Analog VSL preview -->
        <rect x="64" y="128" width="592" height="44" rx="6" fill="#0284c7"/>
        <text x="360" y="154" text-anchor="middle" font-size="10.6" font-weight="900" fill="#ffffff">これから築く 3階 M3：超微弱なアナログ映像信号（数µV単位の繊細さ！）</text>
        <!-- Middle: Thick Low-k + SiCN Isolation Cushion -->
        <rect x="64" y="178" width="592" height="62" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        <text x="360" y="204" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0c4a6e">V2/M3用 Low-k絶縁膜（低誘電率でパルス飛び込み容量を最小化！）</text>
        <text x="360" y="224" text-anchor="middle" font-size="9.4" font-weight="700" fill="#075985">＋ SiCN銅拡散防止キャップ（M2銅の完全封止）</text>
        <!-- Bottom: Noisy M2 Row Drive Lines -->
        <rect x="64" y="246" width="592" height="44" rx="6" fill="#d97706"/>
        <text x="360" y="272" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">2階 M2：3.3Vの強い行駆動パルス（横向きTG/RST/SEL）</text>
        ${e(218,300,284,"交差部のカップリングノイズを徹底隔離！",!0)}
      `,cards:[{label:"直交交差の防音床",line1:"横M2の強い駆動パルスと縦M3の",line2:"数µVアナログ信号をLow-k膜で隔離",accent:"#0284c7"},{label:"M2銅の完全封止",line1:"SiCNキャップでM2上面を密封し",line2:"V2/M3一括加工のLow-k膜を成膜計測",accent:"#7c3aed"},{label:"高感度ISOへの貢献",line1:"層間容量を抑えることで14bit以上の",line2:"クリアな暗部階調と低ノイズを保持",accent:"#059669"}]}),fab5_m30_via2_pattern:()=>f({badge:"F5-19",stepTag:"Mask #30 / Via 2",title:"【Mask #30】ビア2（V2）露光＆縦穴エッチング（M2→M3連結）",analogy:"画素の微弱なアナログ出力を3階の専用映像道路（VSL）へ上げる精密エレベーター穴",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">📐 数千列のV2穴径をナノ精度で均一化（縦シマノイズ防止）</text>
        <rect x="48" y="140" width="380" height="122" fill="#bae6fd"/>
        ${[108,194,280,366].map(t=>`<rect x="${t-14}" y="140" width="28" height="122" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/><line x1="${t}" y1="120" x2="${t}" y2="254" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#f519-arrPurple)"/>`).join("")}
        <rect x="48" y="262" width="380" height="50" fill="#475569"/>
        <text x="238" y="292" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fde047">全数ADI / AEI CD-SEMで穴径均一性を徹底監視！</text>

        ${n(468,84,226,78,"マスク＆工程","Mask #30 (L-01〜L-12)","P04-078〜089（V2縦穴加工）","#7c3aed")}
        ${i(468,174,226,158,"穴径が列ごとにバラつくと？","#e11d48","#fff1f2")}
        <text x="581" y="222" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">ビア抵抗の列間差がそのまま</text>
        <text x="581" y="240" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">暗部の縦シマ（列FPN）に!</text>
        ${e(486,278,190,"均一V2 → 縦シマゼロ画質",!0)}
      `,cards:[{label:"アナログ信号の縦通路",line1:"Mask #30 / P04-078〜089(12工程)",line2:"M2からM3 VSL信号線へ繋ぐ縦穴",accent:"#7c3aed"},{label:"縦シマ(FPN)の防止",line1:"数千列のビア穴径を均一に制御し",line2:"列ごとの抵抗・電圧オフセットを排除",accent:"#0284c7"},{label:"次工程M3へ連続加工",line1:"底SiCNを残したまま即Mask #31へ",line2:"VSL＋グランドシールドと一体形成",accent:"#059669"}]}),fab5_m31_m3_vsl_shield:()=>f({badge:"F5-20",stepTag:"★Mask #31 VSL防音壁",title:"【Mask #31】第3銅配線（M3）：列方向VSL信号線＆防音グランドシールド",analogy:"隣り合う映像信号線がおしゃべり（混線）しないよう、両脇にグランド線の防音壁を並べる！",accent:"#0284c7",accentSoft:"#e0f2fe",body:`
        ${i(26,84,344,248,"✅ 正解：VSL信号線の両脇にグランド防音壁（シールド）！","#059669","#ecfdf5")}
        ${[{x:56,w:22,t:"GND",c:"#059669"},{x:88,w:38,t:"VSL1",c:"#0284c7"},{x:136,w:22,t:"GND",c:"#059669"},{x:168,w:38,t:"VSL2",c:"#0284c7"},{x:216,w:22,t:"GND",c:"#059669"},{x:248,w:38,t:"VSL3",c:"#0284c7"},{x:296,w:22,t:"GND",c:"#059669"}].map(t=>`<rect x="${t.x}" y="128" width="${t.w}" height="148" rx="4" fill="${t.c}"/><text x="${t.x+t.w/2}" y="206" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">${t.t}</text>`).join("")}
        ${e(78,292,240,"隣接列への電気クロストーク完全遮断!",!0)}

        ${i(386,84,308,248,"❌ シールドなし：強い光が隣列へ混線！","#e11d48","#fff1f2")}
        <rect x="424" y="132" width="52" height="134" rx="4" fill="#fbbf24" stroke="#b45309"/>
        <text x="450" y="198" text-anchor="middle" font-size="9.2" font-weight="900" fill="#78350f">明るい列</text>
        <rect x="536" y="132" width="52" height="134" rx="4" fill="#1e293b"/>
        <text x="562" y="198" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fda4af">暗い隣列</text>
        <path d="M 480,168 Q 508,152 532,168" fill="none" stroke="#e11d48" stroke-width="2.6" marker-end="url(#f520-arrRed)"/>
        <path d="M 480,224 Q 508,208 532,224" fill="none" stroke="#e11d48" stroke-width="2.6" marker-end="url(#f520-arrRed)"/>
        <text x="640" y="184" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">💥 電磁結合で</text>
        <text x="640" y="202" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">影・スジ発生!</text>
        ${e(430,292,220,"ストリーキング（混線スジ）発生",!1)}
      `,cards:[{label:"M3の重要ミッション",line1:"縦向きの画素出力信号線(VSL)と",line2:"両脇のグランド防音壁をセット敷設",accent:"#0284c7"},{label:"高速連写マルチVSL",line1:"1列に複数本のVSLを並列配置し",line2:"複数行同時読み出しで40–120fps実現",accent:"#059669"},{label:"写真への影響",line1:"明るい被写体の横にスジが出る",line2:"電気クロストーク(ストリーキング)根絶",accent:"#e11d48"}]}),fab5_p102_m3_dual_fill_cmp:()=>f({badge:"F5-21",stepTag:"P04-102〜104 M3完了",title:"【M3一括充填・研磨】V2＋M3デュアルダマシン銅めっき＆2段階CMP",analogy:"数千本の縦VSL信号線と防音シールドを1回の銅めっきと精密CMPで均一仕上げ！",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#075985">✨ 画面全面のVSL銅配線を均一厚みへ磨き上げる2段階CMP</text>
        <rect x="46" y="152" width="384" height="114" fill="#bae6fd"/>
        ${[76,134,192,250,308,366].map((t,l)=>`<rect x="${t}" y="152" width="${l%2===0?18:30}" height="52" fill="${l%2===0?"#059669":"#ea580c"}" stroke="#7c3aed" stroke-width="1.4"/>`).join("")}
        <line x1="40" y1="152" x2="436" y2="152" stroke="#059669" stroke-width="2.6"/>
        <text x="238" y="240" text-anchor="middle" font-size="10" font-weight="900" fill="#075985">バリア/シード → スーパーフィリング → アニール → 2段階CMP＆BTA</text>
        ${e(108,286,260,"M3フロア30工程完了 → 4階M4電源網へ!",!0)}

        ${n(468,84,226,78,"M3累計完了","30工程 (P04-075〜104)","ブロック4-C 60/90工程突破！","#0284c7")}
        <rect x="468" y="176" width="226" height="156" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
        <text x="581" y="202" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">🎯 なぜCMP均一性が命？</text>
        <text x="581" y="230" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">数千本のVSL銅線の断面積が</text>
        <text x="581" y="248" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">画面端から中央までピタリ一致!</text>
        ${e(488,280,186,"縦シマゼロの清澄な画面",!0)}
      `,cards:[{label:"V2＋M3一括仕上げ",line1:"1回のスーパーフィリング銅めっきで",line2:"縦穴V2とVSL/シールドを一気充填",accent:"#0284c7"},{label:"ディッシング制御",line1:"2段階CMPとBTA防錆で全列均一化",line2:"列間抵抗差による縦シマノイズを根絶",accent:"#059669"},{label:"ブロック4-C 2/3達成",line1:"M2(30)＋M3(30)＝60工程完了",line2:"次は4階M4強力パワーメッシュへ！",accent:"#ea580c"}]}),fab5_p105_m4_sicn_imd:()=>f({badge:"F5-22",stepTag:"P04-105〜107 M4着工",title:"【M4下地】SiCN銅封止キャップ＋V3/M4用絶縁膜成膜・計測",analogy:"繊細な3階映像道路を封じ、その上へ大電流パワーメッシュを載せる頑丈な4階床を敷く",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="668" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="360" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">🏢 上層階ほど「太く・厚く・大電流」！ ── 4階M4パワーメッシュ着工</text>
        <rect x="64" y="130" width="592" height="46" rx="6" fill="#ea580c"/>
        <text x="360" y="157" text-anchor="middle" font-size="10.6" font-weight="900" fill="#ffffff">これから築く 4階 M4：VDD / VSS 強力格子状パワーメッシュ（外部ノイズ屋根シールド兼用!）</text>
        <rect x="64" y="182" width="592" height="58" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
        <text x="360" y="215" text-anchor="middle" font-size="10.2" font-weight="900" fill="#075985">V3 / M4 一体化用 層間絶縁膜（PECVD成膜＆膜厚計測）</text>
        <rect x="64" y="244" width="592" height="20" fill="#7c3aed"/>
        <text x="360" y="258" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">M3銅完全封止 SiCNキャップ</text>
        <rect x="64" y="268" width="592" height="38" rx="4" fill="#334155"/>
        <text x="360" y="291" text-anchor="middle" font-size="9.6" font-weight="800" fill="#93c5fd">3階 M3：VSLアナログ映像出力線 ＋ グランドシールド</text>
      `,cards:[{label:"大電流階層の土台",line1:"M3銅をSiCNで完全封止した上に",line2:"太め配線M4用の頑丈な絶縁膜を成膜",accent:"#7c3aed"},{label:"屋根シールドの副効果",line1:"4階に広大な電源/GND網が乗ることで",line2:"3階VSL線を外来ノイズからも防護",accent:"#0284c7"},{label:"工程位置",line1:"P04-105〜P04-107（非露光3工程）",line2:"ブロック4-C最後の階層M4が開始",accent:"#ea580c"}]}),fab5_m32_via3_pattern:()=>f({badge:"F5-23",stepTag:"Mask #32 / Via 3",title:"【Mask #32】ビア3（V3）露光＆多重ビア縦穴エッチング",analogy:"大電流が渋滞なく降りられるよう、複数のエレベーター縦穴（多重ビア）を並べて彫る",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">⚡ 多重ビア（マルチビア）設計：大電流を分散して発熱＆断線ゼロ！</text>
        <rect x="52" y="138" width="372" height="122" fill="#bae6fd"/>
        <!-- Paired Multi-Via Arrays -->
        ${[108,144,220,256,332,368].map(t=>`<rect x="${t-11}" y="138" width="22" height="122" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`).join("")}
        <text x="126" y="200" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5b21b6">多重V3</text>
        <text x="238" y="200" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5b21b6">多重V3</text>
        <text x="350" y="200" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5b21b6">多重V3</text>
        <rect x="52" y="260" width="372" height="52" fill="#475569"/>
        <text x="238" y="290" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fde047">1本に集中させず並列配置 → IRドロップ＆発熱激減!</text>

        ${n(468,84,226,78,"マスク＆工程","Mask #32 (L-01〜L-12)","P04-108〜119（V3縦穴加工）","#7c3aed")}
        <rect x="468" y="176" width="226" height="156" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
        <text x="581" y="204" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">🛡 なぜ多重ビア？</text>
        <text x="581" y="232" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">全画素同時駆動時の瞬間電流</text>
        <text x="581" y="250" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">（数アンペア級）を並列分散！</text>
        ${e(488,282,186,"冗長性＋低抵抗を同時達成",!0)}
      `,cards:[{label:"大電流の縦エレベーター",line1:"Mask #32 / P04-108〜119(12工程)",line2:"M3とM4電源メッシュを低抵抗接続",accent:"#7c3aed"},{label:"多重ビアの信頼性",line1:"電流集中によるジュール発熱と",line2:"エレクトロマイグレーションを防止",accent:"#059669"},{label:"IRドロップ解析設計",line1:"画面全面で均等給電できるよう",line2:"最適な密度分布でV3を自動配置",accent:"#0284c7"}]}),fab5_m33_m4_power_mesh:()=>f({badge:"F5-24",stepTag:"★Mask #33 電源メッシュ",title:"【Mask #33】第4銅配線（M4）：VDD/VSS強化パワーメッシュ",analogy:"GSや120fps連写で全画素が一斉に動く瞬間も、画面中央が暗くならない強力格子送電網！",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <!-- Left: Power Mesh Grid Visualization -->
        <rect x="26" y="84" width="386" height="248" rx="10" fill="#0f172a" stroke="#ea580c" stroke-width="1.6"/>
        <text x="219" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#fdba74">⚡ M4 VDD（赤銅）＆ VSS（青緑）強化パワーメッシュ</text>
        ${[134,184,234,284].map((t,l)=>`<rect x="46" y="${t}" width="346" height="14" rx="3" fill="${l%2===0?"#ea580c":"#10b981"}"/>`).join("")}
        ${[76,148,220,292,364].map((t,l)=>`<rect x="${t}" y="122" width="14" height="192" rx="3" fill="${l%2===0?"#f59e0b":"#06b6d4"}" fill-opacity="0.88"/>`).join("")}
        <text x="219" y="324" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fde047">BSIだから画素の真上全面へ堂々と網目を張れる！</text>

        <!-- Right: Power Shading OK vs NG Photo Comparison -->
        ${i(428,84,266,248,"📸 40–120fps / GS連写時の写真比較","#ea580c","#fff7ed")}
        <rect x="448" y="124" width="226" height="72" rx="6" fill="#e0f2fe" stroke="#059669" stroke-width="1.5"/>
        <text x="561" y="154" text-anchor="middle" font-size="10" font-weight="900" fill="#065f46">✅ M4強化メッシュあり</text>
        <text x="561" y="174" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">画面四隅〜中央まで明るさ均一！</text>

        <rect x="448" y="208" width="226" height="72" rx="6" fill="#94a3b8" stroke="#e11d48" stroke-width="1.5"/>
        <ellipse cx="561" cy="244" rx="76" ry="26" fill="#334155" fill-opacity="0.72"/>
        <text x="561" y="240" text-anchor="middle" font-size="9.8" font-weight="900" fill="#fecdd3">❌ 電源網不足（IRドロップ）</text>
        <text x="561" y="258" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">画面中央だけ暗いシェーディング!</text>
        ${e(466,292,190,"ΔV ＝ I × R_mesh を極小化",!0)}
      `,cards:[{label:"強力送電メッシュ",line1:"VDD電源とVSSグランドを格子配置",line2:"グローバルシャッター一斉駆動を支持",accent:"#ea580c"},{label:"BSIだから可能な贅沢",line1:"FSIでは影になるため張れなかった",line2:"ぶ厚い送電網を画素全面へ展開可能",accent:"#0284c7"},{label:"写真への効果",line1:"電圧降下(IRドロップ)を防ぎ",line2:"画面中央シェーディング・色転びゼロ",accent:"#059669"}]}),fab5_p132_m4_dual_fill_cmp:()=>f({badge:"F5-25",stepTag:"P04-132〜134 4-C完走!",title:"【M4一括充填・研磨】V3＋M4銅めっき＆CMP（ブロック4-C 90工程完走！）",analogy:"M2・M3・M4の3階建て（30工程×3層＝全90工程）が一気開通し、残すは最上階M5のみ！",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <rect x="26" y="84" width="668" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
        <text x="360" y="108" text-anchor="middle" font-size="11.6" font-weight="900" fill="#9a3412">🎉 ブロック4-C（M2〜M4 デュアルダマシン ×3階層 ＝ 全90工程）完全制覇！</text>
        ${[{x:46,fl:"2階 M2 (30工程 ✅)",m:"Mask #28–29",role:"横36mm 行駆動ライン",col:"#f59e0b"},{x:258,fl:"3階 M3 (30工程 ✅)",m:"Mask #30–31",role:"縦VSL映像線＋防音壁",col:"#0284c7"},{x:470,fl:"4階 M4 (30工程 ✅)",m:"Mask #32–33",role:"VDD/VSS強力電源網",col:"#ea580c"}].map(t=>`
          <rect x="${t.x}" y="128" width="198" height="142" rx="10" fill="#ffffff" stroke="${t.col}" stroke-width="1.8"/>
          <rect x="${t.x}" y="128" width="198" height="30" rx="10" fill="${t.col}"/>
          <text x="${t.x+99}" y="147.5" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">${t.fl}</text>
          <text x="${t.x+99}" y="180" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${t.m}</text>
          <text x="${t.x+99}" y="206" text-anchor="middle" font-size="9.6" font-weight="700" fill="${t.col}">${t.role}</text>
          <text x="${t.x+99}" y="232" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">一括Cuめっき＋2段階CMP</text>
          <text x="${t.x+99}" y="252" text-anchor="middle" font-size="8.6" font-weight="700" fill="#059669">BTA防錆・KLA検査合格</text>`).join("")}
        ${e(188,290,344,"次：ブロック4-D（最上階M5幹線＋Al＋WAT関所）へ！",!0)}
      `,cards:[{label:"90工程の立体高速道路",line1:"フェーズ4(210工程)の43%を占める",line2:"M2〜M4 3階層がここで完全開通！",accent:"#ea580c"},{label:"スロット抜き工夫",line1:"太いM4銅線には極小ガラス島を抜き",line2:"CMP時のディッシング凹みを徹底抑制",accent:"#0284c7"},{label:"いよいよ最上階へ",line1:"次ブロック4-Dで5階M5厚膜幹線と",line2:"ソニーCu5+Al1構成のAl層を仕上げる",accent:"#059669"}]})},h={fab5_p135_m5_thick_imd:()=>f({badge:"F5-26",stepTag:"P04-135〜136 低反り",title:"M5用厚膜絶縁膜（500〜1,000nm・ウェーハ反りワープ厳格制御）",analogy:"ぶ厚い5階道路を支えつつ、300mmウェーハがポテチのように反るのを防ぐ応力バランス床",accent:"#0ea5e9",accentSoft:"#f0f9ff",body:`
        ${i(26,84,326,248,"✅ 応力バランス制御：真っ平らで直接接合OK！","#059669","#ecfdf5")}
        <rect x="48" y="176" width="282" height="44" rx="4" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.6"/>
        <text x="189" y="202" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0c4a6e">厚膜IMD 500〜1,000nm（低応力）</text>
        <rect x="48" y="220" width="282" height="24" fill="#475569"/>
        <line x1="42" y1="176" x2="336" y2="176" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="189" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">引張応力と圧縮応力をピタリ相殺！</text>
        ${e(78,290,222,"3D Cu-Cu接合で全面ピタリ密着",!0)}

        ${i(368,84,326,248,"❌ 膜応力が強すぎると：ウェーハが大きく反る！","#e11d48","#fff1f2")}
        <path d="M 396,196 Q 531,264 666,196 L 666,222 Q 531,290 396,222 Z" fill="#fca5a5" stroke="#e11d48" stroke-width="2"/>
        <text x="531" y="170" text-anchor="middle" font-size="10.4" font-weight="900" fill="#be123c">💥 ウェーハ反り（ワープ）発生！</text>
        <text x="531" y="266" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9f1239">端が浮いてロジックウェーハと貼り合わせ不能</text>
        ${e(418,290,226,"PECVD応力制御が積層成否の鍵",!1)}
      `,cards:[{label:"厚膜M5の収容床",line1:"SiCNキャップ＋厚さ500〜1,000nm",line2:"大電流幹線M5を収める最上階絶縁層",accent:"#0ea5e9"},{label:"反り(ワープ)対策",line1:"PECVDのRF応力バランスを精密調整",line2:"300mmウェーハの反りを極小化",accent:"#059669"},{label:"失敗するとどうなる？",line1:"ウェーハが反ると次ブロックCMPや",line2:"Cu-Cu直接接合で外周が浮いて全滅",accent:"#e11d48"}]}),fab5_m34_via4_heavy:()=>f({badge:"F5-27",stepTag:"Mask #34 / Via 4",title:"【Mask #34】ビア4（V4）大電流用・太めビア群エッチング",analogy:"4階メッシュと5階幹線の大動脈を直径数百nmの太い縦穴群で繋ぎ発熱を防ぐ",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="414" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="233" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">⚡ 大電流ビア4（直径数百nm）：ジュール発熱 P ＝ I²R を極小化！</text>
        <rect x="46" y="142" width="374" height="118" fill="#bae6fd"/>
        ${[92,162,232,302,372].map(t=>`<rect x="${t-20}" y="142" width="40" height="118" fill="#ea580c" stroke="#7c3aed" stroke-width="1.8"/><text x="${t}" y="205" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">V4</text>`).join("")}
        <rect x="46" y="260" width="374" height="52" fill="#475569"/>
        <text x="233" y="290" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fde047">太径V4を多数並列配置 → 大電流でもチップが熱くならない！</text>

        ${n(456,84,238,78,"マスク＆サイズ","Mask #34 / 径 数百 nm","KrFスキャナー・エッチャー (12工程)","#7c3aed")}
        ${i(456,174,238,158,"ビア抵抗が高いと写真に？","#e11d48","#fff1f2")}
        <text x="575" y="220" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9f1239">高速連写・8K動画時の発熱が増え</text>
        <text x="575" y="238" text-anchor="middle" font-size="10.2" font-weight="900" fill="#be123c">暗電流ノイズが急上昇！</text>
        ${e(476,278,198,"太ビア並列 → 低温＆低ノイズ",!0)}
      `,cards:[{label:"大動脈を繋ぐ太ビア",line1:"直径数百nmの太めV4を多数並列配置",line2:"M4メッシュとM5幹線を極低抵抗接続",accent:"#7c3aed"},{label:"発熱＝暗電流の敵",line1:"抵抗を下げてジュール熱(I²R)を抑制",line2:"長時間8K動画でも熱ノイズ悪化防止",accent:"#e11d48"},{label:"高効率KrF露光",line1:"Mask #34 / P04-137〜148(12工程)",line2:"高スループットKrFスキャナーで量産",accent:"#0284c7"}]}),fab5_m35_m5_top_trunk:()=>f({badge:"F5-28",stepTag:"Mask #35 / M5最上幹線",title:"【Mask #35】第5銅配線（M5）：厚膜トップ幹線電源＆高速クロック",analogy:"フルサイズ36×24mm全域へ大電流と同期クロックを一気に配る片側6車線の最上階幹線",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#9a3412">🛣 5階最上層 M5 厚膜銅ダマシン幹線（3大ハイウェイ機能）</text>
        ${[{y:128,t:"① 太い幹線電源バス (VDD / VSS)",s:"フルサイズ36×24mm中央まで電圧降下ゼロで給電!",c:"#ea580c"},{y:192,t:"② 高速クロック幹線 (H-Tree同期)",s:"全列14-bit ADCへジッター極小の高速クロック配信!",c:"#0284c7"},{y:256,t:"③ 周辺外部パッド引き回し配線",s:"上層のAl-Cuパッド・SLVS-EC端子へ最短ルート直結!",c:"#059669"}].map(t=>`
          <rect x="44" y="${t.y}" width="388" height="54" rx="8" fill="#ffffff" stroke="${t.c}" stroke-width="1.6"/>
          <rect x="44" y="${t.y}" width="12" height="54" rx="4" fill="${t.c}"/>
          <text x="68" y="${t.y+22}" font-size="10.2" font-weight="900" fill="${t.c}">${t.t}</text>
          <text x="68" y="${t.y+42}" font-size="9.2" font-weight="700" fill="#334155">${t.s}</text>`).join("")}

        ${n(468,84,226,78,"マスク＆構成位置","Mask #35 / Cu 5層目頂点","P04-149〜160 (KrF厚膜ダマシン)","#ea580c")}
        ${i(468,174,226,158,"幹線が細いと写真にどう出る？","#e11d48","#fff1f2")}
        <text x="581" y="220" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9f1239">大判36×24mmの中央部で電圧低下</text>
        <text x="581" y="238" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">画面中央が暗くなるシェーディング!</text>
        ${e(488,278,186,"極太M5幹線 → 全画面均一輝度",!0)}
      `,cards:[{label:"Cu 5層目の最上幹線",line1:"大電流電源・高速クロック・パッド線",line2:"ぶ厚い銅でフルサイズ全域へ供給",accent:"#ea580c"},{label:"画質シェーディング防止",line1:"36×24mmの中央まで電圧を保ち",line2:"周辺と中央の輝度・色ムラを根絶",accent:"#059669"},{label:"ソニーIEDM構成の要",line1:"画素側Cu 5層＋Al 1層構成の",line2:"銅配線最上階を担う幹線 [確認済み]",accent:"#0284c7"}]}),fab5_p161_m5_fill_cmp:()=>f({badge:"F5-29",stepTag:"P04-161〜162 Cu5完了",title:"M5厚膜Cuスーパーフィリング＆低ディッシングCMP・防錆洗浄",analogy:"極太5階幹線へ銅を厚く埋め、太線ほど凹みやすいディッシングを抑えて銅5層を完全開通！",accent:"#d97706",accentSoft:"#fffbeb",body:`
        ${i(26,84,336,248,"✅ 厚膜Cu低ディッシングCMP：極太線もピシッと平坦！","#059669","#ecfdf5")}
        <rect x="48" y="164" width="292" height="96" fill="#bae6fd"/>
        <rect x="86" y="164" width="216" height="72" fill="#ea580c" stroke="#7c3aed" stroke-width="1.8"/>
        <line x1="42" y1="164" x2="346" y2="164" stroke="#059669" stroke-width="2.6"/>
        <text x="194" y="204" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">極太 M5 厚膜銅幹線（断面積100%確保）</text>
        <text x="194" y="146" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">荏原めっき/CMP＋SCREEN BTA防錆洗浄</text>
        ${e(78,290,232,"🎉 5階建て銅高速道路(M1–M5)開通！",!0)}

        ${i(378,84,316,248,"❌ 過大ディッシング：太線中央が深く凹む！","#e11d48","#fff1f2")}
        <rect x="400" y="164" width="272" height="96" fill="#bae6fd"/>
        <path d="M 436,164 Q 536,216 636,164 L 636,236 L 436,236 Z" fill="#ea580c" stroke="#be123c" stroke-width="1.6"/>
        <text x="536" y="148" text-anchor="middle" font-size="9.8" font-weight="900" fill="#be123c">▼ 中央が大きく皿状にえぐれる!</text>
        <text x="536" y="220" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">断面積減→抵抗増＆発熱増!</text>
        ${e(424,290,224,"さらに上層Alや接合面がうねる",!1)}
      `,cards:[{label:"Cu 5層完全開通！",line1:"M1→M2→M3→M4→M5の全5階層",line2:"厚膜Cuめっき・アニール・CMP完了",accent:"#d97706"},{label:"太線ディッシング抑制",line1:"低圧・高選択スラリーで極太幹線の",line2:"中央えぐれ(ディッシング)を最小化",accent:"#059669"},{label:"主要装置",line1:"荏原製作所 めっき/CMP装置",line2:"SCREEN防錆洗浄機 [業界標準]",accent:"#0284c7"}]}),fab5_p163_alcu_pad_sputter:()=>f({badge:"F5-30",stepTag:"P04-163〜164 Cu5+Al1",title:"層間膜＋アルミ合金（Al-Cu 0.5〜1.0µm）スパッタ成膜",analogy:"銅5層の上に銀色のアルミ合金1層を載せ、外部金線パッドと裏面赤外線目印の土台に！",accent:"#64748b",accentSoft:"#f1f5f9",body:`
        <rect x="26" y="84" width="388" height="248" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
        <text x="220" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">🥈 なぜ銅5層の上に「アルミ合金(Al-Cu) 1層」を載せる？</text>
        <!-- Sputter Target + Al-Cu Sheet over M5 -->
        <rect x="128" y="122" width="184" height="24" rx="6" fill="#94a3b8" stroke="#334155"/>
        <text x="220" y="138" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Al-Cu ターゲット（AMAT/ULVAC PVD）</text>
        ${[156,220,284].map(t=>`<line x1="${t}" y1="148" x2="${t}" y2="188" stroke="#0284c7" stroke-width="2.4" marker-end="url(#f530-arrBlue)"/>`).join("")}
        <rect x="52" y="192" width="336" height="44" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
        <text x="220" y="218" text-anchor="middle" font-size="10.4" font-weight="900" fill="#0f172a">Al-Cu アルミ合金層（0.5〜1.0 µm）</text>
        <rect x="52" y="240" width="336" height="44" rx="4" fill="#ea580c"/>
        <text x="220" y="266" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">下層：M1〜M5 銅5層立体高速道路</text>
        <text x="220" y="312" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">ソニーIEDM 2017報告「画素側 Cu 5層＋Al 1層」に整合！</text>

        <rect x="430" y="84" width="264" height="248" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="562" y="108" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1e40af">✨ Al-Cu 層が担う3つの大役</text>
        ${[{y:128,t:"1. 外部金線ボンディングパッド",s:"金線(Au)と強固に密着し腐食しない!"},{y:188,t:"2. 裏面IRアライメント基準",s:"シリコン透過赤外線をクッキリ反射!"},{y:248,t:"3. 接合前WATテストパッド",s:"Keysightプローブ針を直接当てる端子"}].map(t=>`
          <rect x="446" y="${t.y}" width="232" height="50" rx="8" fill="#ffffff" stroke="#93c5fd"/>
          <text x="460" y="${t.y+20}" font-size="9.6" font-weight="800" fill="#1e3a8a">${t.t}</text>
          <text x="460" y="${t.y+39}" font-size="8.8" font-weight="600" fill="#475569">${t.s}</text>`).join("")}
      `,cards:[{label:"ソニーCu5＋Al1構成",line1:"銅5層の上にAl-Cu 0.5〜1.0µm成膜",line2:"IEDM 2017論文報告と整合 [確認済み]",accent:"#64748b"},{label:"金線＆IR反射の相性",line1:"酸化しやすい銅に代わりAl-Cuが",line2:"金線ボンディングと裏面IR反射に最適",accent:"#2563eb"},{label:"密着・組成不良リスク",line1:"Al-Cuの組成や密着が狂うと後工程の",line2:"ワイヤーボンディング不着不良に直結",accent:"#e11d48"}]}),fab5_m36_al_pad_ir_mark:()=>f({badge:"F5-31",stepTag:"Mask #36 / Al＆IR目印",title:"【Mask #36】Al再配線／外部パッド・裏面IR目印・WATパッド加工",analogy:"アルミは塩素ガスで削れる！ 外部電極と裏返したとき赤外線で覗く十字目印を削り出す",accent:"#475569",accentSoft:"#f1f5f9",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">🎯 塩素系メタルエッチングで3種の重要パターンを同時形成！</text>
        <!-- Left: Wirebond Pads -->
        <rect x="44" y="128" width="124" height="148" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
        <text x="106" y="148" text-anchor="middle" font-size="9.6" font-weight="800" fill="#075985">① 外部電極パッド</text>
        ${[166,200,234].map(t=>`<rect x="64" y="${t}" width="84" height="22" rx="4" fill="#94a3b8" stroke="#334155"/>`).join("")}
        <!-- Center: BSI IR Crosshair Mark -->
        <rect x="180" y="128" width="124" height="148" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="242" y="148" text-anchor="middle" font-size="9.6" font-weight="800" fill="#fbbf24">② 裏面IR目印</text>
        <rect x="235" y="168" width="14" height="72" rx="2" fill="#fde047"/>
        <rect x="206" y="197" width="72" height="14" rx="2" fill="#fde047"/>
        <text x="242" y="260" text-anchor="middle" font-size="8.2" font-weight="700" fill="#e2e8f0">赤外線透過アライメント</text>
        <!-- Right: WAT Test Pads -->
        <rect x="316" y="128" width="116" height="148" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>
        <text x="374" y="148" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065f46">③ WATパッド</text>
        <rect x="336" y="176" width="76" height="68" rx="6" fill="#dcfce7" stroke="#059669" stroke-dasharray="4 2"/>
        <text x="374" y="214" text-anchor="middle" font-size="9" font-weight="800" fill="#047857">切りしろ上TEG</text>
        <text x="238" y="308" text-anchor="middle" font-size="9.4" font-weight="800" fill="#334155">KrF/i線露光機 ＋ 塩素系ドライエッチャー（直後に脱塩素防食！）</text>

        ${i(468,84,226,248,"🔴 裏面IR目印がボヤけると？","#e11d48","#fff1f2")}
        <text x="581" y="140" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">裏返して薄化したあと</text>
        <text x="581" y="158" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">赤外線カメラで位置を覗く際</text>
        <text x="581" y="182" text-anchor="middle" font-size="9.4" font-weight="700" fill="#475569">カラーフィルターやマイクロレンズの</text>
        <text x="581" y="198" text-anchor="middle" font-size="9.4" font-weight="700" fill="#475569">重ね合わせがズレて色ズレ発生！</text>
        ${e(486,234,190,"高コントラストAl十字で高精度",!0)}
        ${e(486,274,190,"Mask #36 / P04-165〜176",!0)}
      `,cards:[{label:"アルミは直接エッチ可",line1:"銅と違い塩素プラズマで揮発除去",line2:"直後の脱塩素処理でアルミ腐食防止",accent:"#475569"},{label:"BSI裏面への伏線",line1:"裏面薄化後に赤外線で覗き込む",line2:"アライメント十字をここに仕込む！",accent:"#d97706"},{label:"外部端子＆WAT準備",line1:"パッケージ金線接続の電極下地と",line2:"直後WATテスト用の針当てパッド形成",accent:"#059669"}]}),fab5_p177_prebond_wat_gate:()=>f({badge:"F5-32",stepTag:"★P04-177–78 WAT関所",title:"接合前・中間電気テスト（WAT最終関所 ── 道連れ廃棄を阻止！）",analogy:"高価な良品ロジックウェーハと合体する直前、不良の画素ウェーハを確実に弾く運命の関所！",accent:"#059669",accentSoft:"#ecfdf5",body:`
        <!-- Left: Keysight Parametric Probe Test -->
        <rect x="26" y="84" width="336" height="248" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="194" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">🔬 Keysight パラメトリックテスター（針当て全項目チェック）</text>
        <!-- Probe Needles Touching Wafer -->
        <rect x="86" y="122" width="216" height="26" rx="6" fill="#0f172a"/>
        <text x="194" y="139" text-anchor="middle" font-size="9.4" font-weight="800" fill="#34d399">プローブカード針 → スクライブラインTEG</text>
        <line x1="126" y1="148" x2="164" y2="196" stroke="#d97706" stroke-width="2.4"/>
        <line x1="262" y1="148" x2="224" y2="196" stroke="#d97706" stroke-width="2.4"/>
        <ellipse cx="194" cy="208" rx="122" ry="22" fill="#475569" stroke="#059669" stroke-width="2"/>
        <text x="194" y="212" text-anchor="middle" font-size="9.6" font-weight="800" fill="#ffffff">画素ウェーハ（M1–M5＋Al 完了品）</text>
        <text x="194" y="254" text-anchor="middle" font-size="9.4" font-weight="800" fill="#065f46">① 4Tトランジスタ特性＆暗電流目安</text>
        <text x="194" y="274" text-anchor="middle" font-size="9.4" font-weight="800" fill="#065f46">② W釘〜M1–M5〜Al 全層配線＆ビア抵抗</text>
        ${e(78,294,232,"規格合格品だけが次ブロック4-Eへ！",!0)}

        <!-- Right: Why Pre-Bond WAT Saves Billions (No Collateral Scrap!) -->
        ${i(378,84,316,248,"💰 なぜ「貼り合わせる前」に絶対検査する？","#e11d48","#fff1f2")}
        <rect x="396" y="124" width="280" height="72" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.5"/>
        <text x="536" y="148" text-anchor="middle" font-size="9.8" font-weight="900" fill="#be123c">❌ 不良画素 ＋ 良品ロジック（超高額!）</text>
        <text x="536" y="168" text-anchor="middle" font-size="9.4" font-weight="800" fill="#9f1239">→ 良品ロジックまで丸ごと道連れ廃棄！</text>
        <text x="536" y="185" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">（720工程かけた最先端チップが全損）</text>

        <rect x="396" y="208" width="280" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="536" y="232" text-anchor="middle" font-size="9.8" font-weight="900" fill="#065f46">✅ WAT合格画素 × WAT合格ロジック</text>
        <text x="536" y="252" text-anchor="middle" font-size="9.4" font-weight="800" fill="#047857">→ 良品同士だけ賢くペアリング接合！</text>
        <text x="536" y="269" text-anchor="middle" font-size="8.6" font-weight="600" fill="#065f46">ブロック4-D（44工程）完全クリア！</text>
        ${e(424,294,224,"次：下階テラス4-E Cu-Cu接合面へ!",!0)}
      `,cards:[{label:"道連れ廃棄を防ぐ関所",line1:"不良の画素ウェーハをここで弾き",line2:"高価な良品ロジックの全損を阻止！",accent:"#e11d48"},{label:"主要装置・検査項目",line1:"キーサイト等パラメトリックテスター",line2:"Tr特性・暗電流・全層抵抗を規格判定",accent:"#059669"},{label:"ブロック4-D完走",line1:"P04-135〜178（44工程）完了！",line2:"いよいよ屋上Cu-Cu接合面仕上げへ",accent:"#7c3aed"}]})},c={fab5_p179_hb_sicn_dielectric:()=>f({badge:"F5-33",stepTag:"P04-179〜181 [論文]",title:"ハイブリッド接合専用絶縁膜（SiO₂ / SiCN）成膜・緻密化",analogy:"接着剤ゼロで常温のまま原子の力（水素結合）でピタッと吸い付く魔法の接合ガラス！",accent:"#0891b2",accentSoft:"#ecfeff",body:`
        <rect x="26" y="84" width="406" height="248" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
        <text x="229" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#155e75">🧲 常温で「接着剤なし」でくっつく SiCN / SiO₂ 接合母材</text>
        <!-- Upper Logic Wafer Dielectric descending toward Lower Pixel Wafer Dielectric -->
        <rect x="64" y="128" width="330" height="44" rx="6" fill="#0284c7"/>
        <text x="229" y="154" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">（フェーズ6で合体する）ロジック側 SiCN / SiO₂</text>
        <!-- Hydrogen Bonding -OH glow links -->
        ${[106,168,229,290,352].map(t=>`<text x="${t}" y="194" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0891b2">OH⋯HO</text>`).join("")}
        <rect x="64" y="206" width="330" height="58" rx="6" fill="#06b6d4" stroke="#155e75" stroke-width="1.8"/>
        <text x="229" y="232" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">本工程：画素側 SiCN / TEOS-SiO₂ 接合膜</text>
        <text x="229" y="250" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ecfeff">2µm以下狭ピッチでは銅拡散防止＆強力接合のSiCNが主力!</text>
        ${e(92,286,274,"AMAT / TEL PECVD ＋ 緻密化脱ガス処理",!0)}

        ${i(448,84,246,248,"❌ 膜密度・水素が不均一だと？","#e11d48","#fff1f2")}
        <rect x="470" y="144" width="202" height="72" rx="8" fill="#0f172a"/>
        <ellipse cx="571" cy="180" rx="54" ry="22" fill="#e11d48" fill-opacity="0.72" stroke="#fda4af" stroke-width="2"/>
        <text x="571" y="184" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">💥 脱ガス気泡(ボイド)!</text>
        <text x="571" y="238" text-anchor="middle" font-size="9.6" font-weight="800" fill="#9f1239">接合アニールでガスが吹き出し</text>
        <text x="571" y="256" text-anchor="middle" font-size="9.6" font-weight="900" fill="#be123c">画素ブロック丸ごと死亡！</text>
        ${e(468,286,206,"緻密化でアウトガス完全ゼロ",!0)}
      `,cards:[{label:"なぜSiCNが最強か",line1:"2µm以下狭ピッチで強力な接合力と",line2:"銅拡散防止を両立 [学会・論文]",accent:"#0891b2"},{label:"接着剤レスの魔法",line1:"表面の-OH基が常温で水素結合し",line2:"原子の力で2枚のウェーハが一体化",accent:"#0284c7"},{label:"緻密化アニールの意味",line1:"余分な水素・水分を事前に追い出し",line2:"接合加熱時のボイド破裂を根絶",accent:"#e11d48"}]}),fab5_m37_hb_via_pattern:()=>f({badge:"F5-34",stepTag:"Mask #37 / 1–6µm",title:"【Mask #37】ハイブリッド接合ビア（HB-Via）露光・エッチング",analogy:"5階建て銅道路から屋上のCu-Cu接合コンセントへ電気を引き上げる最終縦穴！",accent:"#7c3aed",accentSoft:"#f5f3ff",body:`
        <rect x="26" y="84" width="424" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="238" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#5b21b6">🔌 M5最上幹線 → 屋上Cu-Cuパッドへ直結する最終縦穴（HB-Via）</text>
        <rect x="48" y="138" width="380" height="118" fill="#67e8f9" fill-opacity="0.55" stroke="#0891b2"/>
        ${[98,168,238,308,378].map(t=>`<rect x="${t-14}" y="138" width="28" height="118" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><line x1="${t}" y1="118" x2="${t}" y2="248" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#f534-arrPurple)"/>`).join("")}
        <rect x="48" y="256" width="380" height="44" fill="#ea580c"/>
        <text x="238" y="282" text-anchor="middle" font-size="10.2" font-weight="900" fill="#ffffff">画素BEOL 5階最上層配線（M5）</text>
        <text x="238" y="318" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">対応ピッチ 1〜6 µm（KrF/ArFスキャナー＋エッチャー）</text>

        ${n(468,84,226,78,"マスク＆工程","Mask #37 / ピッチ 1–6µm","P04-182〜193（L-01〜L-12）","#7c3aed")}
        ${i(468,174,226,158,"ビア抜けが1本あると？","#e11d48","#fff1f2")}
        <text x="581" y="222" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">屋上Cu-Cuパッドがくっついても</text>
        <text x="581" y="240" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">上下チップ間の信号が途絶！</text>
        ${e(486,278,190,"次Mask #38と一体銅形成",!0)}
      `,cards:[{label:"屋上コンセントへの縦穴",line1:"最上層配線から屋上Cu-Cuパッドへ",line2:"電気を引き上げる最終ビア穴を掘削",accent:"#7c3aed"},{label:"1〜6µmピッチ対応",line1:"Mask #37 / P04-182〜193(12工程)",line2:"列単位から1画素直結まで対応 [論文]",accent:"#0284c7"},{label:"一体デュアルダマシン",line1:"続くMask #38(HB-Pad)と合わせ",line2:"継ぎ目ゼロの接合銅柱を一気充填",accent:"#ea580c"}]}),fab5_m38_hb_cu_pad_50m:()=>f({badge:"F5-35",stepTag:"★Mask #38 5,040万個!",title:"【Mask #38】ハイブリッド接合Cuパッド（最大5,040万個の銅コンセント！）",analogy:"0.5〜3.0µm角の極小銅コンセントを最大5,040万個、外周ダミー込みで均一密度に彫り抜く！",accent:"#ea580c",accentSoft:"#fff7ed",body:`
        <!-- Left: Historic Pitch Evolution Timeline (2017 -> 2019 -> 2022 -> 2025!) -->
        <rect x="26" y="84" width="406" height="248" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
        <text x="229" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#9a3412">🚀 ソニーCu-Cuハイブリッド接合パッド微細化の驚異的進化！</text>
        ${[{y:124,yr:"2017年 量産品",spec:"3.0µm角 / 6.0µmピッチ [確認済み]",w:92,col:"#64748b"},{y:170,yr:"2019年 世代",spec:"3.0µmピッチ（密度4倍!）[学会・論文]",w:158,col:"#0284c7"},{y:216,yr:"2022年 ECTC",spec:"1.0µmピッチ（密度36倍!!）[学会・論文]",w:236,col:"#7c3aed"},{y:262,yr:"2025年 ISSCC GS",spec:"★ 5,040万個のCu-Cu結合!! [確認済み]",w:344,col:"#e11d48"}].map(t=>`
          <rect x="44" y="${t.y}" width="${t.w}" height="34" rx="6" fill="${t.col}"/>
          <text x="54" y="${t.y+14.5}" font-size="8.6" font-weight="800" fill="#ffffff">${t.yr}</text>
          <text x="54" y="${t.y+28}" font-size="8.8" font-weight="900" fill="#fef08a">${t.spec}</text>`).join("")}
        <text x="229" y="318" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9a3412">パッド寸法 0.5〜3.0µm角（ArF/KrFスキャナー・最終13枚目マスク！）</text>

        <!-- Right: Uniform Pad Density + Dummy Pads for CMP -->
        ${i(448,84,246,248,"📐 なぜ「外周ダミーパッド」必須？","#059669","#ecfdf5")}
        <rect x="476" y="124" width="190" height="114" rx="8" fill="#0f172a"/>
        ${[0,1,2,3].map(t=>[0,1,2,3,4,5].map(l=>{const x=t===0||t===3||l===0||l===5;return`<rect x="${490+l*28}" y="${136+t*24}" width="18" height="14" rx="2" fill="${x?"#fbbf24":"#ea580c"}"/>`}).join("")).join("")}
        <text x="571" y="256" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">銅面積密度を全面均一にしないと</text>
        <text x="571" y="272" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">次工程CMPでリセスがバラつく！</text>
        ${e(468,290,206,"橙=信号パッド / 黄=ダミーパッド",!0)}
      `,cards:[{label:"5,040万個の銅接点",line1:"2017年6µm→2022年1µm→2025年",line2:"ISSCCフルサイズGSで5,040万結合!",accent:"#e11d48"},{label:"均一密度ダミー設計",line1:"外周空き地にもダミーCuパッド配置",line2:"全面のCMP凹み量(2–5nm)をピタリ統一",accent:"#059669"},{label:"BEOL最終Mask #38",line1:"P04-194〜205（L-01〜L-12完了）",line2:"ArF/KrF露光で0.5–3.0µm角を彫刻",accent:"#ea580c"}]}),fab5_p206_hb_recess_cmp:()=>f({badge:"F5-36",stepTag:"★神業CMP 凹2–5nm",title:"ハイブリッド接合専用・超精密CMP（Ra＜0.3nm＆わざと2〜5nm Cuリセス！）",analogy:"出っ張れば気泡ボイド、凹みすぎれば断線！ 銅だけ原子10〜20個分(2〜5nm)凹ませる神業！",accent:"#e11d48",accentSoft:"#fff1f2",body:`
        <!-- 3-Column Visual Comparison: NG Protrusion / OK 2-5nm Sweet Spot + Thermal Expansion / NG Too Deep! -->
        ${i(24,84,210,248,"❌ NG：1nmでも出っ張ると","#e11d48","#fff1f2")}
        <rect x="40" y="138" width="178" height="28" fill="#38bdf8"/>
        <rect x="96" y="160" width="66" height="18" fill="#ea580c"/>
        <!-- Lower wafer bumped apart -> Air Gap Void! -->
        <rect x="96" y="178" width="66" height="18" fill="#ea580c"/>
        <rect x="40" y="190" width="178" height="28" fill="#38bdf8"/>
        <text x="129" y="182" text-anchor="middle" font-size="8.4" font-weight="900" fill="#ffffff">つっかえ棒!</text>
        <text x="129" y="242" text-anchor="middle" font-size="9.4" font-weight="900" fill="#be123c">周りのガラスが浮いて</text>
        <text x="129" y="258" text-anchor="middle" font-size="9.4" font-weight="900" fill="#be123c">気泡（ボイド）だらけ！</text>
        ${e(40,290,178,"全面剥離・接合失敗",!1)}

        ${i(246,84,228,248,"✅ 神業の正解：2〜5nm 凹み！","#059669","#ecfdf5")}
        <!-- Step A: Room Temp Dielectric Contact -->
        <rect x="262" y="122" width="196" height="22" fill="#38bdf8"/>
        <rect x="326" y="122" width="68" height="16" fill="#ea580c"/>
        <rect x="262" y="146" width="196" height="22" fill="#38bdf8"/>
        <rect x="326" y="152" width="68" height="16" fill="#ea580c"/>
        <text x="360" y="184" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">① 常温：まずガラスがボイド0密着!</text>
        <text x="360" y="198" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ea580c">▼ 300〜400℃加熱（銅が熱膨張!）</text>
        <!-- Step B: Thermal Expansion Copper Fusion! -->
        <rect x="262" y="206" width="196" height="22" fill="#38bdf8"/>
        <rect x="262" y="228" width="196" height="22" fill="#38bdf8"/>
        <rect x="326" y="206" width="68" height="44" fill="#ea580c" stroke="#fde047" stroke-width="1.8"/>
        <text x="360" y="232" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">🔥 Cu-Cu完全合体!</text>
        <text x="360" y="272" text-anchor="middle" font-size="9" font-weight="900" fill="#047857">Ra＜0.3–0.5nm ＆ 凹2–5nm！</text>
        ${e(264,290,192,"荏原/AMAT専用CMPの奇跡",!0)}

        ${i(486,84,210,248,"❌ NG：10nm以上凹むと","#d97706","#fffbeb")}
        <rect x="502" y="138" width="178" height="28" fill="#38bdf8"/>
        <rect x="558" y="138" width="66" height="14" fill="#ea580c"/>
        <rect x="502" y="166" width="178" height="28" fill="#38bdf8"/>
        <rect x="558" y="180" width="66" height="14" fill="#ea580c"/>
        <rect x="562" y="154" width="58" height="24" fill="#ffffff" stroke="#d97706" stroke-dasharray="3 2"/>
        <text x="591" y="169" text-anchor="middle" font-size="8.4" font-weight="900" fill="#b45309">届かない!</text>
        <text x="591" y="242" text-anchor="middle" font-size="9.4" font-weight="900" fill="#b45309">300–400℃に温めても</text>
        <text x="591" y="258" text-anchor="middle" font-size="9.4" font-weight="900" fill="#be123c">銅が膨らみきらず断線！</text>
        ${e(502,290,178,"オープン不良で画素死亡",!1)}
      `,cards:[{label:"なぜ2〜5nm凹ませる？",line1:"常温でガラス同士をボイド0密着させ",line2:"加熱時の銅の熱膨張で上下を完全結合",accent:"#059669"},{label:"究極の表面粗さ",line1:"絶縁膜 Ra ＜ 0.3〜0.5nm(原子1–2個)",line2:"全2,110工程屈指の神業CMP [論文]",accent:"#e11d48"},{label:"主要装置・スラリー",line1:"荏原製作所 / AMAT 専用CMP装置",line2:"専用低ディッシングスラリーで制御",accent:"#0284c7"}]}),fab5_p209_afm_surfscan_zero:()=>f({badge:"F5-37",stepTag:"P04-209〜210 最終検査",title:"接合前AFM（原子間力顕微鏡）リセス実測＆ナノ異物ゼロ全数検査",analogy:"原子の針で2〜5nm凹みを実測！ 1µmのホコリ1粒＝数mmの巨大気泡でセンサー1個丸ごと廃棄",accent:"#059669",accentSoft:"#ecfdf5",body:`
        <!-- Left: AFM Atomic Needle Profiling 2-5nm Recess -->
        <rect x="26" y="84" width="326" height="248" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
        <text x="189" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065f46">🔬 AFM（原子間力顕微鏡）：原子の針でリセス実測</text>
        <!-- Cantilever + Tip + Laser Feedback -->
        <polygon points="74,142 204,158 198,168 74,154" fill="#f59e0b" stroke="#92400e"/>
        <polygon points="184,166 200,166 192,208" fill="#475569"/>
        <polyline points="168,122 192,156 244,126" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="278" y="132" text-anchor="middle" font-size="8.6" font-weight="800" fill="#be123c">反射レーザー検出</text>
        <!-- Profiled Surface -->
        <rect x="46" y="210" width="94" height="44" fill="#38bdf8"/>
        <rect x="238" y="210" width="94" height="44" fill="#38bdf8"/>
        <rect x="140" y="220" width="98" height="34" fill="#ea580c"/>
        <text x="189" y="274" text-anchor="middle" font-size="9.4" font-weight="900" fill="#065f46">実測合格：Ra=0.28nm / リセス=3.4nm！</text>
        ${e(78,292,222,"ブルカー / パークシステムズ AFM",!0)}

        <!-- Right: 1µm Dust -> Several mm Void Catastrophe! -->
        ${i(368,84,326,248,"💥 恐怖：1µmのゴミ1粒 → 数mmの巨大気泡！","#e11d48","#fff1f2")}
        <!-- Two Hard Silicon Wafers Tenting Huge Void over 1µm Particle -->
        <path d="M 392,166 Q 531,116 670,166 L 670,180 Q 531,132 392,180 Z" fill="#475569"/>
        <rect x="392" y="182" width="278" height="20" fill="#334155"/>
        <circle cx="531" cy="176" r="5" fill="#e11d48"/>
        <text x="531" y="160" text-anchor="middle" font-size="9.2" font-weight="900" fill="#be123c">← 直径数mmの巨大気泡（ボイド）→</text>
        <text x="531" y="226" text-anchor="middle" font-size="9.8" font-weight="800" fill="#9f1239">直径1µmのゴミたった1粒で</text>
        <text x="531" y="244" text-anchor="middle" font-size="10" font-weight="900" fill="#be123c">フルサイズセンサー1個丸ごと廃棄！</text>
        <text x="531" y="266" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">→ KLA Surfscanで数十nm粒子ゼロを全数保証</text>
        ${e(418,292,226,"P04-210 最終工程クリア！",!0)}
      `,cards:[{label:"AFM原子針の実測",line1:"ブルカー / パークシステムズ AFMで",line2:"2–5nmリセスとRa＜0.3nmを直接確認",accent:"#059669"},{label:"1µmゴミ＝数mmボイド",line1:"硬いウェーハ間に1粒でも挟まると",line2:"数千倍の気泡になりセンサー全損!",accent:"#e11d48"},{label:"画素ウェーハ完全完成",line1:"KLA Surfscanで粒子ゼロを確認し",line2:"フェーズ6合体ステージへ待機出荷！",accent:"#0284c7"}]}),fab5_beol_700_to_vol6_logic:()=>f({badge:"F5-38",stepTag:"累計700工程 → 第6巻へ",title:"累計700工程・画素ウェーハ完全完成！ → 第6巻ロジック（720工程）へ",analogy:"1階（画素ウェーハ）が100%完成！ 同時並行で作られる2階（ロジック頭脳720工程）へ！",accent:"#d97706",accentSoft:"#fffbeb",body:`
        <!-- Top: Cumulative 700-Step Progress Bar -->
        <rect x="26" y="84" width="668" height="104" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="360" y="106" text-anchor="middle" font-size="11.2" font-weight="900" fill="#92400e">🏆 累計 700 工程 完走！（P1:60 ＋ P2:50 ＋ P3 FEOL:380 ＋ P4 BEOL:210 ＝ 700工程！）</text>
        <rect x="42" y="120" width="76" height="44" rx="6" fill="#0ea5e9"/>
        <text x="80" y="139" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">P1 Wafer</text>
        <text x="80" y="155" text-anchor="middle" font-size="9" font-weight="900" fill="#e0f2fe">60 ✅</text>

        <rect x="122" y="120" width="74" height="44" rx="6" fill="#6366f1"/>
        <text x="159" y="139" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">P2 Mask</text>
        <text x="159" y="155" text-anchor="middle" font-size="9" font-weight="900" fill="#e0e7ff">50 ✅</text>

        <rect x="200" y="120" width="152" height="44" rx="6" fill="#e11d48"/>
        <text x="276" y="139" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">P3 画素FEOL</text>
        <text x="276" y="155" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffe4e6">380工程 ✅</text>

        <rect x="356" y="120" width="156" height="44" rx="6" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
        <text x="434" y="139" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">★ 第5巻 P4 BEOL</text>
        <text x="434" y="155" text-anchor="middle" font-size="9.4" font-weight="900" fill="#ffedd5">210工程 ✅(計700)</text>

        <rect x="518" y="120" width="160" height="44" rx="6" fill="#ffffff" stroke="#059669" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="598" y="139" text-anchor="middle" font-size="9.2" font-weight="900" fill="#065f46">▶ 第6巻 P5 ロジック</text>
        <text x="598" y="155" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">＋720工程(同時並行!)</text>

        <!-- Bottom: Parallel Manufacturing & Partial vs Full Stack Teaser -->
        ${i(26,200,324,134,"✅ 完成：画素ウェーハ（1階部分・全590工程）","#ea580c","#fff7ed")}
        <text x="188" y="248" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">FEOL 380＋BEOL 210 ＝ 光を受け止める1階完成!</text>
        <text x="188" y="268" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">5階建て銅高速道路＆5,040万Cu-Cu鏡面待機中</text>
        ${e(62,294,252,"あとは相方の「頭脳チップ」を待つだけ!",!0)}

        ${i(370,200,324,134,"🧠 次巻 第6巻（フェーズ5 ロジック720工程）","#059669","#ecfdf5")}
        <text x="532" y="248" text-anchor="middle" font-size="9.8" font-weight="800" fill="#065f46">TSMC等の最先端ラインで同時並行製造される頭脳！</text>
        <text x="532" y="268" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">部分積層(α7 V/Z6III/S1II) vs フル積層の決定差!</text>
        ${e(406,294,252,"P05-001〜720 第6巻ロジックへ続く！",!0)}
      `,cards:[{label:"画素ウェーハ完全完成",line1:"FEOL(380)＋BEOL(210)＝590工程",line2:"累計700工程で1階部分が100%完成",accent:"#ea580c"},{label:"同時並行の頭脳製造",line1:"別ライン・TSMC等で同時進行する",line2:"最先端ロジックウェーハ(720工程)",accent:"#0284c7"},{label:"次巻 第6巻の見どころ",line1:"2024〜2026年大流行の「部分積層」と",line2:"「フル積層」の工程差を完全解剖！",accent:"#059669"}]})},d={...a,...o,...h,...c};function s(t){const l=d[t];return l?l():null}export{s as renderPhase35SensorFabVol5SchematicSvg};
