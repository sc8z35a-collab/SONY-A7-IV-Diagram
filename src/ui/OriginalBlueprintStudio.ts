/**
 * Original Blueprint Studio Modal — Dynamically renders the active Original exhibit (`sv=1..N`)
 * via `src/ui/originalStudios/registry.ts` with declarative `ORIGINAL_EXHIBITS` fallback for `sv2+` (D3).
 */

import { loadOriginalStudioDef } from './originalStudios/registry';
import type { OriginalStudioDefinition, OriginalStudioTab } from './originalStudios/riimosE1Studio';

export type { OriginalStudioTab, OriginalStudioDefinition };

export interface OriginalBlueprintStudioCallbacks {
  onJumpToPart?: (partId: string, subView?: number) => void;
  onTogglePhysics?: (active: boolean) => void;
}

export class OriginalBlueprintStudio {
  private readonly callbacks: OriginalBlueprintStudioCallbacks;
  private backdrop: HTMLElement | null = null;
  private modalEl: HTMLElement | null = null;
  private badgeEl: HTMLElement | null = null;
  private titleEl: HTMLElement | null = null;
  private subEl: HTMLElement | null = null;
  private bodyEl: HTMLElement | null = null;
  private tabBtns = new Map<OriginalStudioTab, HTMLButtonElement>();
  private activeTab: OriginalStudioTab = 'principles';
  private activeSubView = 1;
  private activeDef: OriginalStudioDefinition | null = null;
  private openState = false;
  private loadSeq = 0;

  constructor(callbacks: OriginalBlueprintStudioCallbacks = {}) {
    this.callbacks = callbacks;
  }

  public isOpen(): boolean {
    return this.openState;
  }

  private boundKeyDown = (e: KeyboardEvent) => {
    if (this.openState && e.key === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      this.close();
    }
  };

  public open(tab: OriginalStudioTab = 'principles', subView = 1): void {
    this.ensureDom();
    const sv = Math.max(1, Math.trunc(subView || 1));
    const seq = ++this.loadSeq;
    this.activeTab = tab;
    this.activeSubView = sv;
    this.openState = true;
    this.backdrop!.classList.add('is-open');
    this.backdrop!.setAttribute('aria-hidden', 'false');

    if (this.activeDef && this.activeDef.subView === sv) {
      this.syncHeaderAndTabs(this.activeDef);
      this.renderTab();
      return;
    }

    this.activeDef = null;
    if (this.bodyEl) {
      this.bodyEl.innerHTML = '<div class="orig-card"><p class="orig-muted">設計書を読み込み中...</p></div>';
    }
    void loadOriginalStudioDef(sv)
      .then((def) => {
        if (seq !== this.loadSeq || !this.openState) return;
        this.activeDef = def;
        this.syncHeaderAndTabs(def);
        this.renderTab();
      })
      .catch(() => {
        if (seq !== this.loadSeq || !this.openState || !this.bodyEl) return;
        this.bodyEl.innerHTML =
          '<div class="orig-card"><p class="orig-muted">設計書の読み込みに失敗しました。再度お試しください。</p></div>';
      });
  }

  public close(): void {
    this.loadSeq++;
    this.openState = false;
    if (this.backdrop) {
      this.backdrop.classList.remove('is-open');
      this.backdrop.setAttribute('aria-hidden', 'true');
    }
  }

  public dispose(): void {
    this.close();
    window.removeEventListener('keydown', this.boundKeyDown);
    if (this.backdrop) {
      this.backdrop.remove();
      this.backdrop = null;
    }
    this.modalEl = null;
    this.badgeEl = null;
    this.titleEl = null;
    this.subEl = null;
    this.bodyEl = null;
    this.activeDef = null;
    this.tabBtns.clear();
  }

  private ensureDom(): void {
    if (this.backdrop) return;
    const backdrop = document.createElement('div');
    backdrop.className = 'orig-studio-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });

    const modal = document.createElement('div');
    modal.className = 'orig-studio-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Original 設計書');
    this.modalEl = modal;

    const header = document.createElement('div');
    header.className = 'orig-studio-header';
    const brand = document.createElement('div');
    brand.className = 'orig-studio-brand';
    const badge = document.createElement('span');
    badge.className = 'orig-studio-badge';
    badge.textContent = 'ORIGINAL #01';
    this.badgeEl = badge;
    const titleWrap = document.createElement('div');
    const h2 = document.createElement('h2');
    const p = document.createElement('p');
    this.titleEl = h2;
    this.subEl = p;
    titleWrap.append(h2, p);
    brand.append(badge, titleWrap);
    header.appendChild(brand);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'orig-studio-close';
    closeBtn.textContent = '×';
    closeBtn.title = '閉じる (Esc)';
    closeBtn.addEventListener('click', () => this.close());
    header.appendChild(closeBtn);

    const tabs = document.createElement('div');
    tabs.className = 'orig-studio-tabs';
    const makeTab = (id: OriginalStudioTab, label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'orig-studio-tab';
      b.textContent = label;
      b.addEventListener('click', () => {
        this.activeTab = id;
        this.renderTab();
      });
      this.tabBtns.set(id, b);
      return b;
    };
    tabs.append(
      makeTab('principles', '三原則・設計書'),
      makeTab('bom', 'BOM原価＆仕様'),
      makeTab('power_rl', '検証・ブループリント')
    );

    const body = document.createElement('div');
    body.className = 'orig-studio-body';
    this.bodyEl = body;

    modal.append(header, tabs, body);
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    this.backdrop = backdrop;

    window.addEventListener('keydown', this.boundKeyDown);
  }

  private syncHeaderAndTabs(def: OriginalStudioDefinition): void {
    if (this.modalEl) this.modalEl.setAttribute('aria-label', def.ariaLabel);
    if (this.badgeEl) this.badgeEl.textContent = def.badge;
    if (this.titleEl) this.titleEl.textContent = def.heading;
    if (this.subEl) this.subEl.textContent = def.subheading;
    for (const [id, btn] of this.tabBtns.entries()) {
      btn.textContent = def.tabLabels[id] ?? btn.textContent;
    }
  }

  private renderTab(): void {
    for (const [id, btn] of this.tabBtns.entries()) {
      btn.classList.toggle('is-active', id === this.activeTab);
    }
    if (!this.bodyEl || !this.activeDef) return;

    if (this.activeTab === 'principles') {
      this.bodyEl.innerHTML = this.activeDef.principlesHtml;
    } else if (this.activeTab === 'bom') {
      this.bodyEl.innerHTML = this.activeDef.bomHtml ?? '';
      this.bodyEl.querySelectorAll<HTMLButtonElement>('[data-jump-part]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.jumpPart;
          if (pid) {
            this.close();
            this.callbacks.onJumpToPart?.(pid, this.activeSubView);
          }
        });
      });
    } else {
      this.bodyEl.innerHTML = this.activeDef.powerRlHtml;
    }
  }
}
