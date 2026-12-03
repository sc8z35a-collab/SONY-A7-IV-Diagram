import{_ as u}from"./cad-engine-BFtXreNC.js";import"./three-vendor-VymcsRSl.js";const $="mirai_2028_edition",_=["物理・構造突破","量産民主化","既存比優位性","撮影体験革命","ASI/AI加速"],b={1:()=>u(()=>import("./vol01-CiySTs8W.js"),[],import.meta.url),2:()=>u(()=>import("./vol02-BbWVFMUI.js"),[],import.meta.url),3:()=>u(()=>import("./vol03-CCKa6PyI.js"),[],import.meta.url),4:()=>u(()=>import("./vol04-DuWnLzwX.js"),[],import.meta.url),5:()=>u(()=>import("./vol05-DPchx9Q2.js"),[],import.meta.url),6:()=>u(()=>import("./vol06-y56upAjC.js"),[],import.meta.url),7:()=>u(()=>import("./vol07-lDPCqA76.js"),[],import.meta.url),8:()=>u(()=>import("./vol08-DRgahm75.js"),[],import.meta.url)};function r(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function L(n){const t=String(n??"").trim();return/^https?:\/\//i.test(t)?t:"#"}function l(n){return r(n).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\n\n+/g,"</p><p>").replace(/\n/g,"<br>")}function y(n){return n==="FH01"?1:n==="FH02"?2:n==="FH08"?3:n==="FH32"?4:n==="FH25"?5:n==="FH20"?6:n==="FH17"?7:n==="FH48"?8:null}function S(){try{const n=window.localStorage.getItem($);if(n==="beginner"||n==="expert")return n}catch{}return"beginner"}function f(n){try{window.localStorage.setItem($,n)}catch{}}class F{callbacks;root=null;isOpenFlag=!1;activeTab="reports";edition=S();activeVol=1;focusFhId=null;focusGlossaryId=null;matrixQuery="";matrixBadge="all";matrixVol=0;matrixSort="id";glossaryQuery="";glossaryMode="chapters";matrixData=null;glossaryData=null;volumeCache=new Map;openSeq=0;pulseTimer=null;boundKeyDown=t=>{t.key==="Escape"&&this.isOpenFlag&&(t.preventDefault(),t.stopImmediatePropagation(),this.close())};constructor(t){this.callbacks=t}isOpen(){return this.isOpenFlag}getEdition(){return this.edition}setEdition(t,e=!0){this.edition=t,f(t),e&&this.callbacks.onEditionChange?.(t),this.isOpenFlag&&this.render()}async open(t){const e=++this.openSeq;if(t?.tab&&(this.activeTab=t.tab),t?.volume&&t.volume>=1&&t.volume<=8&&(this.activeVol=t.volume),t?.fhId){this.focusFhId=t.fhId;const i=parseInt(t.fhId.replace(/^FH0*/i,""),10);!Number.isNaN(i)&&i>=1&&i<=48&&(this.activeVol=Math.ceil(i/6))}else this.focusFhId=null;this.focusGlossaryId=t?.glossaryId??null,t?.edition&&(this.edition=t.edition,f(t.edition),this.callbacks.onEditionChange?.(t.edition)),this.ensureMounted(),this.isOpenFlag=!0,await this.ensureDataForCurrentTab(),!(e!==this.openSeq||!this.isOpenFlag||!this.root)&&(this.render(),this.scrollToFocusedTarget())}close(){this.openSeq++,this.isOpenFlag=!1,this.pulseTimer!==null&&(clearTimeout(this.pulseTimer),this.pulseTimer=null),window.removeEventListener("keydown",this.boundKeyDown),this.root&&(this.root.remove(),this.root=null)}ensureMounted(){if(this.root)return;const t=document.createElement("div");t.className="mirai-studio-backdrop",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Future History MIRAI 2028 ライブラリ"),t.addEventListener("click",e=>{e.target===t&&this.close()}),document.body.appendChild(t),this.root=t,window.addEventListener("keydown",this.boundKeyDown)}async ensureMatrix(){if(!this.matrixData){const t=await u(()=>import("./matrix-DkP7Xgvv.js"),[],import.meta.url);this.matrixData=t.default}return this.matrixData}async ensureGlossary(){if(!this.glossaryData){const t=await u(()=>import("./glossary-LeCdZycG.js"),[],import.meta.url);this.glossaryData=t.default}return this.glossaryData}async ensureVolume(t){const e=this.volumeCache.get(t);if(e)return e;const s=await(b[t]??b[1])();return this.volumeCache.set(t,s.default),s.default}async ensureDataForCurrentTab(){this.activeTab==="reports"?await Promise.all([this.ensureMatrix(),this.ensureVolume(this.activeVol),this.ensureGlossary()]):this.activeTab==="matrix"?await this.ensureMatrix():await this.ensureGlossary()}scrollToFocusedTarget(){if(!this.root)return;const t=this.focusFhId?`mirai-tech-card-${this.focusFhId}`:this.focusGlossaryId?`mirai-gloss-card-${this.focusGlossaryId}`:null;t&&requestAnimationFrame(()=>{if(!this.isOpenFlag||!this.root)return;const e=this.root.querySelector(`#${CSS.escape(t)}`);e&&(e.scrollIntoView({behavior:"smooth",block:"start"}),e.classList.add("mirai-focus-pulse"),this.pulseTimer!==null&&clearTimeout(this.pulseTimer),this.pulseTimer=window.setTimeout(()=>{this.pulseTimer=null,e.classList.remove("mirai-focus-pulse")},1800))})}render(){if(!this.root)return;const t=this.matrixData?.averageScore?.toFixed(2)??"81.63";this.root.innerHTML=`
      <div class="mirai-studio-modal">
        <header class="mirai-studio-header">
          <div class="mirai-studio-brand">
            <span class="mirai-studio-emblem">FH 2028</span>
            <div class="mirai-studio-titles">
              <h2>Future History MIRAI 2028</h2>
              <p>2026.12.01 — 2028.12.01 ｜ 全48技術・16レポート＋別冊用語辞典113語（平均 ${t}点）</p>
            </div>
          </div>

          <div class="mirai-studio-header-right">
            <div class="mirai-edition-toggle" role="group" aria-label="解説エディション切替">
              <button type="button" class="mirai-ed-btn ${this.edition==="beginner"?"active":""}" data-ed="beginner">やさしい</button>
              <button type="button" class="mirai-ed-btn ${this.edition==="expert"?"active":""}" data-ed="expert">専門</button>
            </div>
            <button type="button" class="mirai-studio-close" aria-label="閉じる">✕</button>
          </div>
        </header>

        <nav class="mirai-studio-tabs" role="tablist">
          <button type="button" class="mirai-tab-btn ${this.activeTab==="reports"?"active":""}" data-tab="reports">レポート全8巻（16冊）</button>
          <button type="button" class="mirai-tab-btn ${this.activeTab==="matrix"?"active":""}" data-tab="matrix">48技術比較マトリクス</button>
          <button type="button" class="mirai-tab-btn ${this.activeTab==="glossary"?"active":""}" data-tab="glossary">別冊・専門用語辞典（113語）</button>
        </nav>

        <div class="mirai-studio-body">
          ${this.activeTab==="reports"?this.renderReportsTab():this.activeTab==="matrix"?this.renderMatrixTab():this.renderGlossaryTab()}
        </div>
      </div>
    `,this.bindEvents()}renderReportsTab(){const t=this.volumeCache.get(this.activeVol),e=this.matrixData?.volumes??[],i=new Map((this.glossaryData?.terms??[]).map(o=>[o.id,o])),s=e.map(o=>`
        <button type="button" class="mirai-vol-pill ${o.volume===this.activeVol?"active":""}" data-vol="${o.volume}">
          <span class="mirai-vol-num">Vol.0${o.volume}</span>
          <span class="mirai-vol-theme">${r(o.theme.slice(0,14))}${o.theme.length>14?"…":""}</span>
        </button>`).join("");if(!t)return`<div class="mirai-vol-strip">${s}</div><div class="mirai-loading">Vol.0${this.activeVol} を読み込み中…</div>`;const a=this.edition==="beginner"?t.beginnerHeader:t.expertHeader,m=t.technologies.map(o=>{const d=this.edition==="beginner"?o.beginner:o.expert,p=y(o.id),x=o.badge==="量産民主化"?"badge-demo":o.badge==="超知能加速"?"badge-asi":"badge-wish",E=_.map((c,h)=>`
          <div class="mirai-axis-row">
            <span class="mirai-axis-lbl">${c}</span>
            <div class="mirai-axis-track"><div class="mirai-axis-fill" style="width:${o.axes[h]/20*100}%"></div></div>
            <span class="mirai-axis-val">${o.axes[h]}/20</span>
          </div>`).join(""),g=d.comparisonRows.map(c=>`
            <tr>
              <td><strong>${r(c.metric)}</strong></td>
              <td>${l(c.current2026)}</td>
              <td class="mirai-td-future">${l(c.future2028)}</td>
            </tr>`).join(""),T=d.sources.map(c=>`
            <li><a href="${r(L(c.url))}" target="_blank" rel="noopener noreferrer">${l(c.label)}</a></li>`).join(""),v=o.glossaryIds.map(c=>{const h=i.get(c);return h?`<button type="button" class="mirai-gloss-chip" data-gloss="${r(c)}">${r(h.term)}</button>`:""}).join("");return`
          <article class="mirai-tech-article" id="mirai-tech-card-${r(o.id)}">
            <div class="mirai-tech-head">
              <div class="mirai-tech-id-row">
                <span class="mirai-fh-code">${r(o.id)}</span>
                <span class="mirai-badge ${x}">${r(o.badge)}</span>
                <span class="mirai-eta-pill">到達目安: ${r(o.eta)}</span>
                ${p?`<button type="button" class="mirai-3d-jump-btn" data-jump-3d="${p}">3D構造モデルを見る (${r(o.id)})</button>`:'<span class="mirai-3d-soon-pill">3D構造：試作評価後に順次展開</span>'}
                <button type="button" class="mirai-base-jump-btn" data-jump-base="${r(o.baselineMode)}">現行2026実機と比較</button>
              </div>
              <h3 class="mirai-tech-title">${r(d.title)}</h3>
              ${d.oneLiner?`<p class="mirai-tech-oneliner">${l(d.oneLiner)}</p>`:""}
            </div>

            <div class="mirai-tech-grid">
              <div class="mirai-tech-main">
                <div class="mirai-subsec">
                  <h4>${this.edition==="beginner"?"わかりやすくポイント解説":"技術的特徴・物理メカニズム"}</h4>
                  <ul class="mirai-feature-list">
                    ${d.features.map(c=>`<li>${l(c)}</li>`).join("")}
                  </ul>
                </div>

                ${g?`<div class="mirai-subsec">
                        <h4>2026年現行技術 vs 2028年未来技術</h4>
                        <table class="mirai-compare-table">
                          <thead><tr><th>${r(d.comparisonHeaders[0]||"項目")}</th><th>${r(d.comparisonHeaders[1]||"2026現行")}</th><th>${r(d.comparisonHeaders[2]||"2028未来")}</th></tr></thead>
                          <tbody>${g}</tbody>
                        </table>
                      </div>`:""}

                <div class="mirai-procon-grid">
                  <div class="mirai-pc-box"><strong>変化</strong><p>${l(d.changes)}</p></div>
                  <div class="mirai-pc-box pc-pro"><strong>メリット・優位性</strong><p>${l(d.pros)} ${l(d.edge)}</p></div>
                  <div class="mirai-pc-box pc-con"><strong>デメリット・残る壁</strong><p>${l(d.cons)}</p></div>
                </div>

                ${v?`<div class="mirai-subsec"><h4>関連専門用語（別冊113語）</h4><div class="mirai-glossary-chips">${v}</div></div>`:""}

                <div class="mirai-subsec">
                  <h4>一次情報・検証根拠リンク</h4>
                  <ul class="mirai-source-list">${T}</ul>
                </div>
              </div>

              <aside class="mirai-score-card">
                <div class="mirai-score-head">
                  <span class="mirai-score-lbl">革新性スコア</span>
                  <div class="mirai-score-big">${o.score}<span> / 100</span></div>
                </div>
                <div class="mirai-axes-list">${E}</div>
                <p class="mirai-score-rationale">${l(d.scoreRationale)}</p>
              </aside>
            </div>
          </article>
        `}).join("");return`
      <div class="mirai-vol-strip">${s}</div>
      <section class="mirai-vol-intro-card">
        <div class="mirai-vol-intro-tag">Vol.0${t.volume} ｜ ${this.edition==="beginner"?"やさしい解説版":"技術者向け専門版"}</div>
        <h3>${r(a.title)}</h3>
        <details class="mirai-preamble-details" open>
          <summary>企画意図・まえがき・導入</summary>
          <div class="mirai-preamble-body">
            <p>${l(a.intent)}</p>
            <p>${l(a.preface)}</p>
            <p>${l(a.intro)}</p>
          </div>
        </details>
      </section>
      <div class="mirai-tech-list">${m}</div>
    `}computeMatrixResults(){const t=this.matrixData;if(!t)return null;const e=this.matrixQuery.trim().toLowerCase();let i=t.technologies.filter(a=>!(this.matrixBadge!=="all"&&a.badge!==this.matrixBadge||this.matrixVol>0&&a.volume!==this.matrixVol||e&&!`${a.id} ${a.expertTitle} ${a.beginnerTitle} ${a.volumeTheme} ${a.oneLiner}`.toLowerCase().includes(e)));this.matrixSort==="score"&&(i=[...i].sort((a,m)=>m.score-a.score||a.id.localeCompare(m.id)));const s=i.map(a=>{const m=y(a.id),o=this.edition==="beginner"?a.beginnerTitle:a.expertTitle;return`
          <tr class="mirai-matrix-row">
            <td><span class="mirai-fh-code">${r(a.id)}</span></td>
            <td>Vol.0${a.volume}</td>
            <td>
              <button type="button" class="mirai-matrix-title-btn" data-open-fh="${r(a.id)}">${r(o)}</button>
            </td>
            <td><span class="mirai-badge ${a.badge==="量産民主化"?"badge-demo":a.badge==="超知能加速"?"badge-asi":"badge-wish"}">${r(a.badge)}</span></td>
            <td class="mirai-matrix-score"><strong>${a.score}</strong>/100</td>
            <td>${r(a.eta)}</td>
            <td>
              ${m?`<button type="button" class="mirai-3d-mini-btn" data-jump-3d="${m}">3D表示</button>`:`<button type="button" class="mirai-read-mini-btn" data-open-fh="${r(a.id)}">解説</button>`}
            </td>
          </tr>`}).join("");return{listLength:i.length,totalTechnologies:t.totalTechnologies,averageScore:t.averageScore,rowsHtml:s}}renderMatrixTab(){const t=this.computeMatrixResults();return t?`
      <div class="mirai-filter-bar">
        <input type="search" class="mirai-search-input" data-search="matrix" placeholder="48技術をキーワード検索（例：SPAD, ペロブスカイト, メタレンズ, 全固体電池…）" value="${r(this.matrixQuery)}" />
        <select class="mirai-select" data-filter="badge">
          <option value="all" ${this.matrixBadge==="all"?"selected":""}>全分類 (48)</option>
          <option value="量産民主化" ${this.matrixBadge==="量産民主化"?"selected":""}>量産民主化</option>
          <option value="超知能加速" ${this.matrixBadge==="超知能加速"?"selected":""}>超知能加速</option>
          <option value="願望ブレイクスルー" ${this.matrixBadge==="願望ブレイクスルー"?"selected":""}>願望ブレイクスルー</option>
        </select>
        <select class="mirai-select" data-filter="vol">
          <option value="0" ${this.matrixVol===0?"selected":""}>全8巻</option>
          ${[1,2,3,4,5,6,7,8].map(e=>`<option value="${e}" ${this.matrixVol===e?"selected":""}>Vol.0${e}</option>`).join("")}
        </select>
        <select class="mirai-select" data-filter="sort">
          <option value="id" ${this.matrixSort==="id"?"selected":""}>FH01→FH48順</option>
          <option value="score" ${this.matrixSort==="score"?"selected":""}>革新性スコア高い順</option>
        </select>
      </div>
      <div class="mirai-matrix-meta">表示中：<strong>${t.listLength}</strong> / ${t.totalTechnologies} 技術 ｜ 全体平均スコア：<strong>${t.averageScore.toFixed(2)} / 100点</strong> ｜ 3D試作公開中：<strong>FH01・FH02</strong></div>
      <div class="mirai-matrix-wrap">
        <table class="mirai-matrix-table">
          <thead>
            <tr><th>ID</th><th>巻</th><th>技術名（${this.edition==="beginner"?"やさしい":"専門"}）</th><th>分類</th><th>スコア</th><th>到達目安</th><th>操作</th></tr>
          </thead>
          <tbody>${t.rowsHtml}</tbody>
        </table>
      </div>
    `:'<div class="mirai-loading">48技術マトリクスを読み込み中…</div>'}computeGlossaryCardsHtml(){const t=this.glossaryData;if(!t)return null;const e=this.glossaryQuery.trim().toLowerCase();let i=t.terms.filter(s=>!(this.glossaryMode==="alpha"&&s.script!=="alpha"||this.glossaryMode==="kana"&&s.script!=="kana"||e&&!`${s.id} ${s.term} ${s.reading} ${s.oneLine} ${s.analogy} ${s.fhIds.join(" ")}`.toLowerCase().includes(e)));return this.glossaryMode==="alpha"?i=[...i].sort((s,a)=>s.indexKey.localeCompare(a.indexKey)||s.term.localeCompare(a.term)):this.glossaryMode==="kana"&&(i=[...i].sort((s,a)=>s.reading.localeCompare(a.reading,"ja"))),i.map(s=>`
        <article class="mirai-gloss-card" id="mirai-gloss-card-${r(s.id)}">
          <div class="mirai-gloss-card-head">
            <span class="mirai-gloss-num">#${r(s.id)}</span>
            <h4>${r(s.term)}</h4>
            <span class="mirai-gloss-reading">${r(s.reading)}</span>
            <span class="mirai-gloss-ch">第${s.chapter}章</span>
          </div>
          <p class="mirai-gloss-oneline">${l(s.oneLine)}</p>
          ${s.analogy?`<p class="mirai-gloss-analogy"><strong>たとえると：</strong>${l(s.analogy)}</p>`:""}
          ${s.cameraImpact?`<p class="mirai-gloss-impact"><strong>カメラでどう効く？：</strong>${l(s.cameraImpact)}</p>`:""}
          <div class="mirai-gloss-links">
            ${s.fhIds.map(a=>`<button type="button" class="mirai-fh-mini-chip" data-open-fh="${r(a)}">${r(a)}</button>`).join("")}
          </div>
        </article>`).join("")}renderGlossaryTab(){const t=this.glossaryData,e=this.computeGlossaryCardsHtml();return!t||e===null?'<div class="mirai-loading">別冊・専門用語辞典（113語）を読み込み中…</div>':`
      <div class="mirai-filter-bar">
        <input type="search" class="mirai-search-input" data-search="glossary" placeholder="全113語を検索（例：SPAD, ペロブスカイト, エタンデュ, Cu-Cu, 超知能…）" value="${r(this.glossaryQuery)}" />
        <div class="mirai-gloss-mode-group">
          <button type="button" class="mirai-gm-btn ${this.glossaryMode==="chapters"?"active":""}" data-gmode="chapters">分野別 8章 (${t.totalTerms})</button>
          <button type="button" class="mirai-gm-btn ${this.glossaryMode==="alpha"?"active":""}" data-gmode="alpha">数字・A–Z (${t.alphaCount})</button>
          <button type="button" class="mirai-gm-btn ${this.glossaryMode==="kana"?"active":""}" data-gmode="kana">50音 (${t.kanaCount})</button>
        </div>
      </div>
      <div class="mirai-gloss-grid">${e}</div>
    `}bindActionButtons(t){t.querySelectorAll("[data-jump-3d]").forEach(e=>{e.addEventListener("click",()=>{const i=Number(e.dataset.jump3d||"1");this.close(),this.callbacks.onJumpTo3d(i)})}),t.querySelectorAll("[data-jump-base]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.jumpBase||"sensor";this.close(),this.callbacks.onJumpToBaseline(i)})}),t.querySelectorAll("[data-open-fh]").forEach(e=>{e.addEventListener("click",async()=>{const i=e.dataset.openFh;i&&await this.open({tab:"reports",fhId:i})})}),t.querySelectorAll("[data-gloss]").forEach(e=>{e.addEventListener("click",async()=>{const i=e.dataset.gloss;i&&await this.open({tab:"glossary",glossaryId:i})})})}updateMatrixResultsInPlace(){if(!this.root)return;const t=this.computeMatrixResults();if(!t)return;const e=this.root.querySelector(".mirai-matrix-meta");e&&(e.innerHTML=`表示中：<strong>${t.listLength}</strong> / ${t.totalTechnologies} 技術 ｜ 全体平均スコア：<strong>${t.averageScore.toFixed(2)} / 100点</strong> ｜ 3D試作公開中：<strong>FH01・FH02</strong>`);const i=this.root.querySelector(".mirai-matrix-wrap tbody");i&&(i.innerHTML=t.rowsHtml,this.bindActionButtons(i))}updateGlossaryResultsInPlace(){if(!this.root)return;const t=this.computeGlossaryCardsHtml();if(t===null)return;const e=this.root.querySelector(".mirai-gloss-grid");e&&(e.innerHTML=t,this.bindActionButtons(e))}bindEvents(){if(!this.root)return;this.root.querySelector(".mirai-studio-close")?.addEventListener("click",()=>this.close()),this.root.querySelectorAll(".mirai-ed-btn").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.ed==="expert"?"expert":"beginner";this.setEdition(s,!0)})}),this.root.querySelectorAll(".mirai-tab-btn").forEach(i=>{i.addEventListener("click",async()=>{const s=++this.openSeq,a=i.dataset.tab??"reports";this.activeTab=a,this.focusFhId=null,this.focusGlossaryId=null;try{await this.ensureDataForCurrentTab()}catch{return}s!==this.openSeq||!this.isOpenFlag||!this.root||this.render()})}),this.root.querySelectorAll(".mirai-vol-pill").forEach(i=>{i.addEventListener("click",async()=>{const s=++this.openSeq,a=Number(i.dataset.vol||"1");this.activeVol=a,this.focusFhId=null;try{await this.ensureVolume(a)}catch{return}s!==this.openSeq||!this.isOpenFlag||!this.root||this.render()})}),this.bindActionButtons(this.root);const t=this.root.querySelector('[data-search="matrix"]');if(t){let i=!1;t.addEventListener("compositionstart",()=>{i=!0}),t.addEventListener("compositionend",()=>{i=!1,this.matrixQuery=t.value,this.updateMatrixResultsInPlace()}),t.addEventListener("input",()=>{this.matrixQuery=t.value,i||this.updateMatrixResultsInPlace()})}const e=this.root.querySelector('[data-search="glossary"]');if(e){let i=!1;e.addEventListener("compositionstart",()=>{i=!0}),e.addEventListener("compositionend",()=>{i=!1,this.glossaryQuery=e.value,this.updateGlossaryResultsInPlace()}),e.addEventListener("input",()=>{this.glossaryQuery=e.value,i||this.updateGlossaryResultsInPlace()})}this.root.querySelector('[data-filter="badge"]')?.addEventListener("change",i=>{this.matrixBadge=i.target.value,this.updateMatrixResultsInPlace()}),this.root.querySelector('[data-filter="vol"]')?.addEventListener("change",i=>{this.matrixVol=Number(i.target.value||"0"),this.updateMatrixResultsInPlace()}),this.root.querySelector('[data-filter="sort"]')?.addEventListener("change",i=>{this.matrixSort=i.target.value==="score"?"score":"id",this.updateMatrixResultsInPlace()}),this.root.querySelectorAll(".mirai-gm-btn").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.gmode;this.glossaryMode=s||"chapters",this.render()})})}}export{F as MiraiLibraryStudio,S as loadSavedMiraiEdition,f as saveMiraiEdition};
