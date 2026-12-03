import {
  CadPart,
  CameraPreset,
  GraphicsQuality,
  LensSection,
  RenderMode,
  ScaleMode,
  SectionAxis,
  SensorFabStage,
  SensorFabVolume,
} from '../assemblies/types';
import { listRegisteredUnits } from '../units/registry';
import {
  ORIGINAL_EXHIBITS,
  getMaxOriginalSubView,
  getOriginalExhibitBySubView,
} from '../units/original_exhibits';
import { MIRAI_VOLUMES, getMaxMiraiSubView } from '../units/mirai_volumes';
import { SENSOR_FAB_VOLUMES } from '../units/sensor_fab_volumes';
import {
  V11SealVerification,
  verifyRegisteredUnitV11Seal,
} from '../core/v11_seal_verifier';

function escapeHtml(text: string): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const DECLARED_PART_COUNT_BY_MODE = new Map<string, number>(
  listRegisteredUnits().map((u) => [u.unitId, u.declaredPartCount])
);

export interface ZeroTextUIHandlers {
  onModeChange: (mode: ScaleMode) => void;
  onLensSectionChange: (section: LensSection) => void;
  onSensorFabVolumeChange: (vol: SensorFabVolume) => void;
  onSensorFabStageChange: (stage: SensorFabStage) => void;
  onExplodeChange: (value: number) => void;
  onSectionAxisChange: (axis: SectionAxis) => void;
  onSectionValueChange: (value: number) => void;
  onRenderModeChange: (mode: RenderMode) => void;
  onQualityChange: (quality: GraphicsQuality) => void;
  onKineToggle?: (enabled: boolean) => void;
  onPhysicsToggle: (active: boolean) => void;
  onOpticsStudioToggle: () => void;
  onOpenPlayground?: () => void;
  onMiraiSubViewChange?: (subView: number) => void;
  onOpenMiraiStudio?: (tab: 'reports' | 'matrix' | 'glossary') => void;
  onOriginalSubViewChange?: (subView: number) => void;
  onOpenOriginalStudio?: (tab: 'principles' | 'bom' | 'power_rl') => void;
  onExportCad?: (format: 'stl' | 'glb') => void;
  onResetVisibility: () => void;
  onFullscreenToggle: () => void;
  onCameraPreset: (preset: CameraPreset) => void;
  onSelectPart: (partId: string) => void;
  onHoverPart: (partId: string | null) => void;
  onToggleHidePart: (partId: string) => void;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgIcon(inner: string, viewBox = '0 0 24 24'): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = inner;
  return svg;
}

const ICONS = {
  welcome: '<path d="M12 3l2.4 5.2L20 10.5l-5.6 2.3L12 18l-2.4-5.2L4 10.5l5.6-2.3z"/><circle cx="19" cy="18" r="1.6"/>',
  completeCamera:
    '<path d="M3 9.5a2 2 0 0 1 2-2h2.2l1.6-2.5h6.4l1.6 2.5H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z"/><circle cx="12" cy="13.5" r="3.6"/><circle cx="12" cy="13.5" r="1.2" fill="currentColor" stroke="none"/>',
  cameraBodyOnly:
    '<path d="M3 9.5a2 2 0 0 1 2-2h2.2l1.6-2.5h6.4l1.6 2.5H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z"/><rect x="9.4" y="11.6" width="5.2" height="3.6" rx="0.6"/>',
  lens: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7.5 6.5c1.6 3.2 1.6 7.8 0 11"/><path d="M16.5 6.5c-1.6 3.2-1.6 7.8 0 11"/>',
  mount: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="5.5" r="1" fill="currentColor" stroke="none"/>',
  shutter: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="3" y1="14.5" x2="21" y2="14.5"/>',
  sensor: '<rect x="4" y="6" width="16" height="12" rx="2"/><rect x="8" y="9" width="8" height="6" rx="0.8"/>',
  mainboard: '<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="8.5" y="8.5" width="7" height="7" rx="1"/><line x1="8.5" y1="12" x2="5" y2="12"/><line x1="15.5" y1="12" x2="19" y2="12"/>',
  evf: '<path d="M5 17V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8z"/><circle cx="12" cy="12" r="3.2"/>',
  lcd: '<rect x="4" y="5" width="16" height="11" rx="1.6"/><path d="M9 19h6"/><path d="M12 16v3"/>',
  body: '<path d="M3 8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M7 6.5V5h10v1.5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  pixel: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  fab: '<circle cx="12" cy="12" r="8"/><line x1="4.5" y1="12" x2="19.5" y2="12"/><line x1="12" y1="4.5" x2="12" y2="19.5"/><circle cx="12" cy="12" r="3"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><line x1="21" y1="10" x2="21" y2="14"/><path d="M12 9.2l-1.8 3h2.4l-1.4 2.8"/>',
  card: '<path d="M6 3h9l4 4v14H6z"/><line x1="9" y1="8" x2="9" y2="11"/><line x1="12" y1="8" x2="12" y2="11"/><line x1="15" y1="8" x2="15" y2="11"/>',
  mishoe: '<path d="M4 17h16v2.5H4z"/><path d="M6 17V9h12v8"/><line x1="9" y1="12.5" x2="15" y2="12.5"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M6 11a6 6 0 0 0 12 0"/><line x1="12" y1="17" x2="12" y2="20.5"/><line x1="8.5" y1="20.5" x2="15.5" y2="20.5"/>',
  drybox: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="16.5" cy="7.5" r="1.2"/>',
  mirai: '<path d="M12 2.8l7.6 4.4v9.6L12 21.2l-7.6-4.4V7.2z"/><path d="M12 7.2l3.8 2.2v4.4L12 16l-3.8-2.2V9.4z"/><circle cx="12" cy="11.6" r="1.3" fill="currentColor" stroke="none"/>',
  original: '<rect x="5" y="5" width="14" height="9" rx="2"/><circle cx="12" cy="9" r="2"/><path d="M7 14l-3 6M10 14l-1.5 6M14 14l1.5 6M17 14l3 6"/>',
  playground: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  assembled: '<rect x="7" y="7" width="10" height="10" rx="1.6"/>',
  exploded: '<rect x="3" y="4" width="5" height="5" rx="1"/><rect x="16" y="4" width="5" height="5" rx="1"/><rect x="3" y="15" width="5" height="5" rx="1"/><rect x="16" y="15" width="5" height="5" rx="1"/><circle cx="12" cy="12" r="2"/>',
  physics: '<polygon points="7 5 19 12 7 19 7 5"/>',
  optics: '<path d="M3 7h5l4 5 4-4h5"/><path d="M3 17h5l4-5 4 4h5"/>',
  resetVis: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  fullscreenEnter: '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>',
  fullscreenExit: '<path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/>',
};

interface AssemblyPaletteItem {
  readonly mode: ScaleMode;
  readonly label: string;
  readonly sub: string;
  readonly icon: string;
}

interface AssemblyPaletteGroup {
  readonly heading: string;
  readonly collapsible?: boolean;
  readonly items: readonly AssemblyPaletteItem[];
}

const ASSEMBLY_GROUPS: readonly AssemblyPaletteGroup[] = [
  {
    heading: 'イントロダクション',
    items: [
      { mode: 'welcome', label: 'ようこそ 3D立体', sub: '435パーツ実動作CNC光学装置', icon: ICONS.welcome },
    ],
  },
  {
    heading: 'Original（オリジナル実機展示）',
    items: [
      {
        mode: 'original',
        label: 'Original — RIIMOS E1',
        sub: '実動作・9,700円極限最安・妥協不可能',
        icon: ICONS.original,
      },
    ],
  },
  {
    heading: 'Future History MIRAI 2028',
    items: [
      { mode: 'mirai_2028', label: 'FH MIRAI 2028', sub: '未来技術48選・精密3D 8体', icon: ICONS.mirai },
    ],
  },
  {
    heading: 'カメラ全体ビュー',
    items: [
      { mode: 'integrated', label: 'α7 IV 完成カメラ', sub: 'レンズ装着・全統合', icon: ICONS.completeCamera },
      { mode: 'camera_body', label: 'カメラボディ全体', sub: 'マウント開放・内部透視', icon: ICONS.cameraBodyOnly },
    ],
  },
  {
    heading: '主要光学・メカユニット',
    items: [
      { mode: 'lens', label: '50mm F1.2 GM', sub: '大口径単焦点レンズ', icon: ICONS.lens },
      { mode: 'mount', label: 'Eマウント機構', sub: '18mmフランジ・接点', icon: ICONS.mount },
      { mode: 'shutter', label: 'シャッター機構', sub: 'フォーカルプレーン', icon: ICONS.shutter },
      { mode: 'sensor', label: 'CMOS & IBIS', sub: '33MP裏面照射・5軸', icon: ICONS.sensor },
      { mode: 'mainboard', label: 'メイン基板', sub: 'HDI多層・高速I/O', icon: ICONS.mainboard },
      { mode: 'evf', label: 'EVFファインダー', sub: '368万ドットOLED', icon: ICONS.evf },
      { mode: 'lcd', label: '背面液晶LCD', sub: 'バリアングル機構', icon: ICONS.lcd },
      { mode: 'body', label: 'マグネシウム筐体', sub: '防塵防滴フレーム', icon: ICONS.body },
    ],
  },
  {
    heading: '半導体・極超解剖',
    items: [
      { mode: 'bionz', label: 'BIONZ XR (V1)', sub: '画像処理SoC解剖', icon: ICONS.chip },
      { mode: 'bionz_v2', label: 'BIONZ XR (V2)', sub: '2nm GAA・裏面電源', icon: ICONS.chip },
      { mode: 'micro', label: 'ピクセル構造 (V1)', sub: 'マイクロレンズ・PD', icon: ICONS.pixel },
      { mode: 'micro_v2', label: 'ピクセル構造 (V2)', sub: '原子・ナノ構造拡大', icon: ICONS.pixel },
      { mode: 'sensor_fab', label: 'センサー製造工程', sub: '全6巻・2,110工程', icon: ICONS.fab },
    ],
  },
  {
    heading: '電源・周辺・保管',
    items: [
      { mode: 'battery', label: 'NP-FZ100電源', sub: 'リチウムイオン電池', icon: ICONS.battery },
      { mode: 'cfexpress', label: 'CFexpress 4.0', sub: 'PCIe高速メモリー', icon: ICONS.card },
      { mode: 'mishoe', label: 'MIシュー', sub: '21ピン電子インターフェース', icon: ICONS.mishoe },
      { mode: 'mic', label: 'ECMマイク', sub: 'デジタル音響収録', icon: ICONS.mic },
      { mode: 'drybox', label: '防湿庫', sub: '光学機材保存環境', icon: ICONS.drybox },
    ],
  },
  {
    heading: 'Projects / Standalone 3D',
    collapsible: true,
    items: [
      // @FLOW_FORGE:STANDALONE_GROUP_ITEMS
    ],
  },
];

const ITEM_BY_MODE = new Map<ScaleMode, AssemblyPaletteItem>();
for (const g of ASSEMBLY_GROUPS) {
  for (const it of g.items) {
    ITEM_BY_MODE.set(it.mode, it);
  }
}

const FAB_STAGE_PRESETS: Record<number, ReadonlyArray<{ id: SensorFabStage; label: string }>> = Object.fromEntries(
  SENSOR_FAB_VOLUMES.map((v) => [v.vol, v.stages])
);

/**
 * Overhauled Industrial Precision Studio CAD HUD.
 * - Left visibility rail (`.layer-rail`) completely removed for an unobstructed 3D studio stage!
 * - Clean 3-zone floating Top Bar:
 *     Left   : Assembly Selector Pill + Categorized Assembly Palette Popover + Play Ground CTA
 *     Center : Contextual sub-view switcher (Lens 3-Section / V1-V2 / Sensor Fab Vol.0-N / MIRAI / Original)
 *     Right  : 4-Tier Quality Switcher (`LITE | STD | HIGH | ULTRA`) + Camera Angle Pill
 * - Streamlined Bottom Workbench Dock with Explode slider + live `%` badge, Render mode,
 *   auto-expanding Section Cut slider, Physics, Optics Studio, Reset Visibility, and Fullscreen.
 */
export class ZeroTextControls {
  private readonly handlers: ZeroTextUIHandlers;
  private currentMode: ScaleMode = 'welcome';
  private currentFabVol: SensorFabVolume = 0;
  private currentMiraiSubView = 1;
  private currentOriginalSubView = 1;
  private currentQuality: GraphicsQuality = 'ultra';
  private paletteOpen = false;
  private scrollRafId = 0;
  private selectorWrapEl!: HTMLElement;
  private boundDocClick: ((e: MouseEvent) => void) | null = null;
  private boundKeyDown: ((e: KeyboardEvent) => void) | null = null;
  private boundWindowReposition: (() => void) | null = null;

  // Top Bar & Dock root refs (for clean dispose())
  private topBarEl: HTMLElement;
  private bottomDockEl: HTMLElement;

  // Top Bar Elements
  private assemblyTriggerBtn: HTMLButtonElement;
  private paletteSearchInput: HTMLInputElement;
  private assemblyIconHost: HTMLElement;
  private assemblyLabelEl: HTMLElement;
  private assemblyCountEl: HTMLElement;
  private paletteEl: HTMLElement;
  private paletteBtns = new Map<ScaleMode, HTMLButtonElement>();
  private playgroundBtn: HTMLButtonElement;
  private miraiCtaBtn: HTMLButtonElement;
  private originalCtaBtn: HTMLButtonElement;
  private v11SealBtn: HTMLButtonElement;
  private v11CertModalEl: HTMLElement | null = null;
  private currentV11Seal: V11SealVerification | null = null;

  private subViewHost: HTMLElement;
  private lensSubBar: HTMLElement;
  private lensSecBtns: Record<LensSection, HTMLButtonElement>;
  private v2SubBar: HTMLElement;
  private v2ToggleBtn: HTMLButtonElement;
  private fabSubBar: HTMLElement;
  private fabVolBtns = new Map<number, HTMLButtonElement>();
  private fabStageRow: HTMLElement;
  private fabStageBtns = new Map<SensorFabStage, HTMLButtonElement>();
  private miraiSubBar: HTMLElement;
  private miraiSubBtns = new Map<number, HTMLButtonElement>();
  private originalSubBar: HTMLElement;
  private originalExhibitBtns = new Map<number, HTMLButtonElement>();
  private originalStudioBtns: Record<'principles' | 'bom' | 'power_rl', HTMLButtonElement>;
  private originalDemoBtn: HTMLButtonElement;
  private originalPhysicsActive = false;

  private qualityBtns: Partial<Record<GraphicsQuality, HTMLButtonElement>>;
  private kineToggleBtn: HTMLButtonElement;
  private kineEnabled = true;

  // Bottom Workbench Dock Elements
  private explodeSlider: HTMLInputElement;
  private explodePctEl: HTMLElement;
  private sectionAxisBtns: Record<SectionAxis, HTMLButtonElement>;
  private sectionSliderWrap: HTMLElement;
  private sectionSlider: HTMLInputElement;
  private resetVisBtn: HTMLButtonElement;

  constructor(root: HTMLElement, handlers: ZeroTextUIHandlers) {
    this.handlers = handlers;

    // =========================================================================
    // TOP FLOATING PRECISION BAR
    // =========================================================================
    const topBar = document.createElement('header');
    topBar.className = 'studio-topbar';
    this.topBarEl = topBar;

    // --- LEFT: Assembly Selector Pill + Popover + Play Ground CTA ---
    const topLeft = document.createElement('div');
    topLeft.className = 'studio-topbar-left';

    const selectorWrap = document.createElement('div');
    selectorWrap.className = 'assembly-selector-wrap';
    this.selectorWrapEl = selectorWrap;

    this.assemblyTriggerBtn = document.createElement('button');
    this.assemblyTriggerBtn.type = 'button';
    this.assemblyTriggerBtn.className = 'assembly-trigger-pill';
    this.assemblyTriggerBtn.setAttribute('aria-haspopup', 'true');
    this.assemblyTriggerBtn.setAttribute('aria-expanded', 'false');

    this.assemblyIconHost = document.createElement('span');
    this.assemblyIconHost.className = 'assembly-trigger-icon';
    this.assemblyLabelEl = document.createElement('span');
    this.assemblyLabelEl.className = 'assembly-trigger-label';
    this.assemblyCountEl = document.createElement('span');
    this.assemblyCountEl.className = 'assembly-trigger-badge';
    const chev = svgIcon(ICONS.chevronDown);
    chev.classList.add('assembly-trigger-chev');
    this.assemblyTriggerBtn.append(
      this.assemblyIconHost,
      this.assemblyLabelEl,
      this.assemblyCountEl,
      chev
    );
    this.assemblyTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setPaletteOpen(!this.paletteOpen, e.detail === 0);
    });

    // Categorized Assembly Palette Popover (mounted at root as fixed overlay so landscape overflow-x never clips it! BUG-01)
    this.paletteEl = document.createElement('div');
    this.paletteEl.className = 'assembly-palette-popover';
    this.paletteEl.setAttribute('aria-hidden', 'true');

    // Searchable filter bar so forged Standalone 3D projects & all 23+ assemblies never overflow the dock (D9)
    const searchWrap = document.createElement('div');
    searchWrap.className = 'assembly-palette-search-wrap';
    searchWrap.style.cssText = 'padding: 6px 8px 8px; border-bottom: 1px solid rgba(148,163,184,0.18); margin-bottom: 6px;';
    const searchInput = document.createElement('input');
    this.paletteSearchInput = searchInput;
    searchInput.type = 'search';
    searchInput.className = 'assembly-palette-search';
    searchInput.placeholder = '3Dモデル / プロジェクト検索...';
    searchInput.setAttribute('aria-label', '3Dアセンブリ・プロジェクト検索');
    searchInput.style.cssText = 'width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.28); background: rgba(15,23,42,0.06); color: inherit; font-size: 12px;';
    searchWrap.appendChild(searchInput);
    this.paletteEl.appendChild(searchWrap);

    const sectionRefs: Array<{
      sec: HTMLElement;
      grid: HTMLElement;
      collapsible: boolean;
      items: Array<{ btn: HTMLButtonElement; hay: string }>;
    }> = [];

    for (const group of ASSEMBLY_GROUPS) {
      if (group.collapsible && group.items.length === 0) continue;
      const sec = document.createElement('div');
      sec.className = 'assembly-palette-section';
      const head = document.createElement('div');
      head.className = 'assembly-palette-heading';
      const grid = document.createElement('div');
      grid.className = 'assembly-palette-grid';

      if (group.collapsible) {
        let collapsed = group.items.length > 6;
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.style.cssText = 'all: unset; cursor: pointer; display: flex; align-items: center; justify-content: space-between; width: 100%;';
        const renderHead = () => {
          toggleBtn.textContent = `${collapsed ? '▸' : '▾'} ${group.heading} (${group.items.length})`;
          grid.style.display = collapsed ? 'none' : '';
        };
        toggleBtn.addEventListener('click', () => {
          collapsed = !collapsed;
          renderHead();
        });
        renderHead();
        head.appendChild(toggleBtn);
      } else {
        head.textContent = group.heading;
      }

      const itemEntries: Array<{ btn: HTMLButtonElement; hay: string }> = [];
      for (const item of group.items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'assembly-palette-item';
        btn.dataset.mode = item.mode;
        const ic = document.createElement('span');
        ic.className = 'assembly-palette-ic';
        ic.appendChild(svgIcon(item.icon));
        const txt = document.createElement('span');
        txt.className = 'assembly-palette-txt';
        const strongEl = document.createElement('strong');
        strongEl.textContent = item.label;
        const emEl = document.createElement('em');
        emEl.textContent = item.sub;
        txt.append(strongEl, emEl);
        btn.append(ic, txt);
        btn.addEventListener('click', () => {
          this.setPaletteOpen(false);
          this.syncMode(item.mode);
          handlers.onModeChange(item.mode);
        });
        this.paletteBtns.set(item.mode, btn);
        itemEntries.push({ btn, hay: `${item.mode} ${item.label} ${item.sub} ${group.heading}`.toLowerCase() });
        grid.appendChild(btn);
      }

      sec.append(head, grid);
      this.paletteEl.appendChild(sec);
      sectionRefs.push({ sec, grid, collapsible: Boolean(group.collapsible), items: itemEntries });
    }

    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      for (const sr of sectionRefs) {
        let visibleCount = 0;
        for (const it of sr.items) {
          const match = !q || it.hay.includes(q);
          it.btn.style.display = match ? '' : 'none';
          if (match) visibleCount++;
        }
        sr.sec.style.display = visibleCount > 0 ? '' : 'none';
        if (q && visibleCount > 0) sr.grid.style.display = '';
      }
    });

    selectorWrap.append(this.assemblyTriggerBtn);

    // Play Ground CAD Studio Button
    this.playgroundBtn = document.createElement('button');
    this.playgroundBtn.type = 'button';
    this.playgroundBtn.className = 'playground-cta-pill';
    this.playgroundBtn.title = 'Play Ground — 全パーツ自由CAD組立＆技術者1000点採点';
    this.playgroundBtn.append(svgIcon(ICONS.playground));
    const pgTxt = document.createElement('span');
    pgTxt.textContent = 'Play Ground';
    this.playgroundBtn.appendChild(pgTxt);
    this.playgroundBtn.addEventListener('click', () => {
      this.setPaletteOpen(false);
      this.handlers.onOpenPlayground?.();
    });

    // Future History MIRAI 2028 Quick-Launch CTA Pill
    this.miraiCtaBtn = document.createElement('button');
    this.miraiCtaBtn.type = 'button';
    this.miraiCtaBtn.className = 'mirai-cta-pill';
    this.miraiCtaBtn.title = 'Future History MIRAI 2028 — 2028未来技術48選＆精密3D試作(FH01/FH02)';
    this.miraiCtaBtn.append(svgIcon(ICONS.mirai));
    const miraiTxt = document.createElement('span');
    miraiTxt.textContent = 'FH 2028';
    this.miraiCtaBtn.append(miraiTxt);
    this.miraiCtaBtn.addEventListener('click', () => {
      this.setPaletteOpen(false);
      if (this.currentMode !== 'mirai_2028') {
        this.syncMode('mirai_2028');
        handlers.onModeChange('mirai_2028');
      } else {
        this.handlers.onOpenMiraiStudio?.('reports');
      }
    });

    // Original Real-World Manufacturable Showcase Quick-Launch CTA Pill
    this.originalCtaBtn = document.createElement('button');
    this.originalCtaBtn.type = 'button';
    this.originalCtaBtn.className = 'orig-cta-pill';
    this.originalCtaBtn.title = 'Original — #01 RIIMOS E1（実動作保証・9,700円極限最安・妥協不可能）';
    this.originalCtaBtn.append(svgIcon(ICONS.original));
    const origTxt = document.createElement('span');
    origTxt.textContent = 'Original';
    this.originalCtaBtn.append(origTxt);
    this.originalCtaBtn.addEventListener('click', () => {
      this.setPaletteOpen(false);
      if (this.currentMode !== 'original') {
        this.syncMode('original');
        handlers.onModeChange('original');
      } else {
        this.handlers.onOpenOriginalStudio?.('principles');
      }
    });

    this.v11SealBtn = document.createElement('button');
    this.v11SealBtn.type = 'button';
    this.v11SealBtn.className = 'v11-seal-pill is-unverified';
    this.v11SealBtn.textContent = 'V1.1 未刻印';
    this.v11SealBtn.title = 'THE LAST EXAM V1.1 製造・実機起動保証証明（クリックで詳細）';
    this.v11SealBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openV11WarrantyModal();
    });

    topLeft.append(selectorWrap, this.v11SealBtn, this.playgroundBtn, this.miraiCtaBtn, this.originalCtaBtn);

    // --- CENTER: Contextual Sub-View Bar ---
    this.subViewHost = document.createElement('div');
    this.subViewHost.className = 'studio-topbar-center';

    // Lens 3-Section bar
    this.lensSubBar = document.createElement('div');
    this.lensSubBar.className = 'studio-subbar is-hidden';
    const makeLensSec = (sec: LensSection, label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-sub-btn${sec === 1 ? ' is-active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        this.syncLensSection(sec);
        handlers.onLensSectionChange(sec);
      });
      return b;
    };
    this.lensSecBtns = {
      1: makeLensSec(1, '1: 後群・マウント'),
      2: makeLensSec(2, '2: 中群・絞りXD'),
      3: makeLensSec(3, '3: 前群・XAフード'),
    };
    this.lensSubBar.append(this.lensSecBtns[1], this.lensSecBtns[2], this.lensSecBtns[3]);

    // V1 / V2 Deep-Zoom Switcher (micro <-> micro_v2, bionz <-> bionz_v2)
    this.v2SubBar = document.createElement('div');
    this.v2SubBar.className = 'studio-subbar is-hidden';
    this.v2ToggleBtn = document.createElement('button');
    this.v2ToggleBtn.type = 'button';
    this.v2ToggleBtn.className = 'studio-sub-btn is-accent';
    this.v2ToggleBtn.textContent = 'V2 極超解剖へ切替';
    this.v2ToggleBtn.addEventListener('click', () => {
      const next: ScaleMode | null =
        this.currentMode === 'micro'
          ? 'micro_v2'
          : this.currentMode === 'micro_v2'
            ? 'micro'
            : this.currentMode === 'bionz'
              ? 'bionz_v2'
              : this.currentMode === 'bionz_v2'
                ? 'bionz'
                : null;
      if (next) {
        this.syncMode(next);
        handlers.onModeChange(next);
      }
    });
    this.v2SubBar.appendChild(this.v2ToggleBtn);

    // Sensor Fab Vol.0..N + Stage bar (driven by SENSOR_FAB_VOLUMES manifest)
    this.fabSubBar = document.createElement('div');
    this.fabSubBar.className = 'studio-fab-subbar is-hidden';
    const fabVolRow = document.createElement('div');
    fabVolRow.className = 'studio-subbar';
    for (const spec of SENSOR_FAB_VOLUMES) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-sub-btn${spec.vol === 0 ? ' is-active' : ''}`;
      b.textContent = spec.label;
      b.title = spec.titleJa;
      b.addEventListener('click', () => {
        this.syncFabVolume(spec.vol);
        handlers.onSensorFabVolumeChange(spec.vol);
      });
      this.fabVolBtns.set(spec.vol, b);
      fabVolRow.appendChild(b);
    }
    this.fabStageRow = document.createElement('div');
    this.fabStageRow.className = 'studio-subbar studio-fab-stages';
    this.fabSubBar.append(fabVolRow, this.fabStageRow);
    this.rebuildFabStages(0);

    // Future History MIRAI 2028 contextual sub-bar (driven by MIRAI_VOLUMES manifest)
    this.miraiSubBar = document.createElement('div');
    this.miraiSubBar.className = 'studio-subbar mirai-subbar is-hidden';
    const miraiStructRail = document.createElement('div');
    miraiStructRail.className = 'mirai-struct-rail';
    for (const spec of MIRAI_VOLUMES) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-sub-btn mirai-sub-struct${spec.extraClass ? ` ${spec.extraClass}` : ''}${spec.subView === 1 ? ' is-active' : ''}`;
      b.textContent = spec.label;
      b.title = spec.tooltip;
      b.addEventListener('click', () => {
        this.syncMiraiSubView(spec.subView);
        handlers.onMiraiSubViewChange?.(spec.subView);
      });
      this.miraiSubBtns.set(spec.subView, b);
      miraiStructRail.appendChild(b);
    }
    const miraiSep = document.createElement('span');
    miraiSep.className = 'mirai-subbar-sep';
    const miraiLibGroup = document.createElement('div');
    miraiLibGroup.className = 'mirai-lib-group';
    const makeMiraiLib = (tab: 'reports' | 'matrix' | 'glossary', label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'studio-sub-btn mirai-sub-lib';
      b.textContent = label;
      b.addEventListener('click', () => handlers.onOpenMiraiStudio?.(tab));
      return b;
    };
    miraiLibGroup.append(
      makeMiraiLib('reports', 'レポート'),
      makeMiraiLib('matrix', '48技術'),
      makeMiraiLib('glossary', '用語113')
    );
    this.miraiSubBar.append(miraiStructRail, miraiSep, miraiLibGroup);

    // Original Real-World Showcase contextual sub-bar (driven by ORIGINAL_EXHIBITS manifest)
    this.originalSubBar = document.createElement('div');
    this.originalSubBar.className = 'studio-subbar orig-subbar is-hidden';
    for (const ex of ORIGINAL_EXHIBITS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-sub-btn orig-sub-exhibit${ex.subView === 1 ? ' is-active' : ''}`;
      b.textContent = ex.buttonLabel;
      b.title = ex.tooltip;
      b.addEventListener('click', () => {
        handlers.onOriginalSubViewChange?.(ex.subView);
      });
      this.originalExhibitBtns.set(ex.subView, b);
      this.originalSubBar.appendChild(b);
    }
    const origSep = document.createElement('span');
    origSep.className = 'mirai-subbar-sep';
    const makeOrigStudioBtn = (tab: 'principles' | 'bom' | 'power_rl', label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'studio-sub-btn orig-sub-studio';
      b.textContent = label;
      b.addEventListener('click', () => handlers.onOpenOriginalStudio?.(tab));
      return b;
    };
    this.originalDemoBtn = document.createElement('button');
    this.originalDemoBtn.type = 'button';
    this.originalDemoBtn.className = 'studio-sub-btn orig-sub-demo';
    this.originalDemoBtn.textContent = '▶ 稼働デモ';
    this.originalDemoBtn.title = 'XYZカニ歩行・カメラジンバル安定化・主砲追尾・緊急遮光フード稼働デモ切替';
    this.originalDemoBtn.addEventListener('click', () => {
      const next = !this.originalPhysicsActive;
      this.syncPhysics(next);
      handlers.onPhysicsToggle(next);
    });
    this.originalStudioBtns = {
      principles: makeOrigStudioBtn('principles', '三原則・設計書'),
      bom: makeOrigStudioBtn('bom', '9,700円BOM'),
      power_rl: makeOrigStudioBtn('power_rl', '3.86h・L4学習'),
    };
    this.originalSubBar.append(
      origSep,
      this.originalStudioBtns.principles,
      this.originalStudioBtns.bom,
      this.originalStudioBtns.power_rl,
      this.originalDemoBtn
    );

    this.subViewHost.append(
      this.lensSubBar,
      this.v2SubBar,
      this.fabSubBar,
      this.miraiSubBar,
      this.originalSubBar
    );

    // --- RIGHT: Minimalist 2-Tier Quality Switcher (LITE | ULTRA) ---
    // (STD & HIGH remain fully intact in the rendering engine & URL ?quality= API; buttons removed per UX design)
    const topRight = document.createElement('div');
    topRight.className = 'studio-topbar-right';

    // Standalone KINE Mode ON/OFF Toggle Pill (sibling of .quality-pill so quality buttons remain strictly LITE | ULTRA)
    this.kineToggleBtn = document.createElement('button');
    this.kineToggleBtn.type = 'button';
    this.kineToggleBtn.className = 'kine-toggle-pill is-active';
    this.kineToggleBtn.setAttribute('aria-pressed', 'true');
    this.kineToggleBtn.title =
      'KINEモード ON/OFF — カメラ視界外・完全遮蔽の不可視パーツを非表示にしてさらに軽量化（選択・ホバー・X-Ray・断面は常時保護）';
    const kineDot = document.createElement('span');
    kineDot.className = 'kine-toggle-dot';
    const kineLbl = document.createElement('span');
    kineLbl.textContent = 'KINE';
    this.kineToggleBtn.append(kineDot, kineLbl);
    this.kineToggleBtn.addEventListener('click', () => {
      this.kineEnabled = !this.kineEnabled;
      this.syncKineMode(this.kineEnabled);
      this.handlers.onKineToggle?.(this.kineEnabled);
    });

    const qualityGroup = document.createElement('div');
    qualityGroup.className = 'studio-seg-pill quality-pill';
    qualityGroup.setAttribute('role', 'group');
    qualityGroup.setAttribute('aria-label', '描画品質ティア');

    const makeQual = (q: GraphicsQuality, label: string, tip: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-seg-item quality-tier-${q}`;
      b.textContent = label;
      b.title = tip;
      b.addEventListener('click', () => {
        this.syncQuality(q);
        handlers.onQualityChange(q);
      });
      return b;
    };
    this.qualityBtns = {
      standard_lite: makeQual(
        'standard_lite',
        'LITE',
        'STD LITE v2 — 超軽量Dual-Atlas MatCap＋GPU分解（激しい移動時はFASTへ自動切替）'
      ),
      ultra: makeQual(
        'ultra',
        'ULTRA',
        'ULTRA V3 — 多段階自動切替（静止ULTRA無ジャギーAA＋F1.2ボケ / 移動LITE / 激動FAST）'
      ),
    };
    qualityGroup.append(this.qualityBtns.standard_lite!, this.qualityBtns.ultra!);

    topRight.append(this.kineToggleBtn, qualityGroup);
    topBar.append(topLeft, this.subViewHost, topRight);

    // =========================================================================
    // BOTTOM FLOATING WORKBENCH DOCK (Minimalist: Explode + Section Cut + Reset Vis)
    // =========================================================================
    const bottomDock = document.createElement('footer');
    bottomDock.className = 'studio-bottom-dock';
    this.bottomDockEl = bottomDock;

    // 1. Explode slider + live % badge (flanking shape buttons removed per minimalist UX)
    const explodeCluster = document.createElement('div');
    explodeCluster.className = 'dock-cluster dock-explode';

    this.explodeSlider = document.createElement('input');
    this.explodeSlider.type = 'range';
    this.explodeSlider.className = 'dock-slider';
    this.explodeSlider.min = '0';
    this.explodeSlider.max = '100';
    this.explodeSlider.step = '1';
    this.explodeSlider.value = '0';
    this.explodeSlider.setAttribute('aria-label', '分解度スライダー');
    this.explodeSlider.addEventListener('input', () => {
      const v = Number(this.explodeSlider.value) / 100;
      this.explodePctEl.textContent = `${Math.round(v * 100)}%`;
      handlers.onExplodeChange(v);
    });

    this.explodePctEl = document.createElement('span');
    this.explodePctEl.className = 'dock-pct-badge';
    this.explodePctEl.textContent = '0%';
    explodeCluster.append(this.explodeSlider, this.explodePctEl);

    // 2. Section Cut Cluster (OFF | X | Y + auto-expanding slider)
    const secCluster = document.createElement('div');
    secCluster.className = 'dock-cluster dock-section';
    const secSeg = document.createElement('div');
    secSeg.className = 'studio-seg-pill dock-seg';
    const makeSec = (ax: SectionAxis, label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-seg-item${ax === 'off' ? ' is-active' : ''}`;
      b.textContent = label;
      b.title = ax === 'off' ? '断面カット OFF' : `${label}軸 断面カット`;
      b.addEventListener('click', () => {
        this.syncSectionAxis(ax, Number(this.sectionSlider.value) / 100);
        handlers.onSectionAxisChange(ax);
      });
      return b;
    };
    this.sectionAxisBtns = {
      off: makeSec('off', '断面OFF'),
      x: makeSec('x', 'X断面'),
      y: makeSec('y', 'Y断面'),
    };
    secSeg.append(this.sectionAxisBtns.off, this.sectionAxisBtns.x, this.sectionAxisBtns.y);

    this.sectionSliderWrap = document.createElement('div');
    this.sectionSliderWrap.className = 'dock-section-slider-wrap is-collapsed';
    this.sectionSlider = document.createElement('input');
    this.sectionSlider.type = 'range';
    this.sectionSlider.className = 'dock-slider dock-slider-sm';
    this.sectionSlider.min = '0';
    this.sectionSlider.max = '100';
    this.sectionSlider.value = '50';
    this.sectionSlider.setAttribute('aria-label', '断面位置');
    this.sectionSlider.addEventListener('input', () => {
      handlers.onSectionValueChange(Number(this.sectionSlider.value) / 100);
    });
    this.sectionSliderWrap.appendChild(this.sectionSlider);
    secCluster.append(secSeg, this.sectionSliderWrap);

    // 3. Reset Visibility icon button (only visible when parts are hidden/isolated)
    this.resetVisBtn = document.createElement('button');
    this.resetVisBtn.type = 'button';
    this.resetVisBtn.className = 'dock-icon-btn is-hidden-btn';
    this.resetVisBtn.title = '非表示パーツをすべて再表示';
    this.resetVisBtn.setAttribute('aria-label', '非表示パーツをすべて再表示');
    this.resetVisBtn.appendChild(svgIcon(ICONS.resetVis));
    this.resetVisBtn.disabled = true;
    this.resetVisBtn.addEventListener('click', () => handlers.onResetVisibility());

    // 4. Compact lazy STL / GLB CAD download pill (D17 — zero bytes loaded until clicked)
    const exportCluster = document.createElement('div');
    exportCluster.className = 'dock-cluster dock-export';
    const exportSeg = document.createElement('div');
    exportSeg.className = 'studio-seg-pill dock-seg';
    exportSeg.setAttribute('role', 'group');
    exportSeg.setAttribute('aria-label', '3D CADデータ出力');
    const makeExpBtn = (fmt: 'stl' | 'glb', label: string, tip: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'studio-seg-item';
      b.textContent = label;
      b.title = tip;
      b.addEventListener('click', () => handlers.onExportCad?.(fmt));
      return b;
    };
    exportSeg.append(
      makeExpBtn('stl', 'STL', '表示中の3DモデルをバイナリSTL形式でダウンロード（3Dプリント・CAM用）'),
      makeExpBtn('glb', 'GLB', '表示中の3DモデルをglTF 2.0バイナリGLB形式でダウンロード')
    );
    exportCluster.appendChild(exportSeg);

    bottomDock.append(explodeCluster, secCluster, exportCluster, this.resetVisBtn);

    // Close V1.1 modal / assembly palette on outside click or Escape (bound for clean dispose())
    this.boundDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        this.paletteOpen &&
        target &&
        !this.selectorWrapEl.contains(target) &&
        !this.paletteEl.contains(target)
      ) {
        this.setPaletteOpen(false);
      }
    };
    this.boundKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.v11CertModalEl) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.v11CertModalEl.remove();
        this.v11CertModalEl = null;
        return;
      }
      if (e.key === 'Escape' && this.paletteOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.setPaletteOpen(false);
      }
    };
    this.boundWindowReposition = () => {
      if (this.paletteOpen) this.positionPalette();
    };
    document.addEventListener('click', this.boundDocClick);
    window.addEventListener('keydown', this.boundKeyDown, { capture: true });
    window.addEventListener('resize', this.boundWindowReposition, { passive: true });
    window.addEventListener('orientationchange', this.boundWindowReposition, { passive: true });

    root.append(topBar, this.paletteEl, bottomDock);
    this.syncMode('welcome');
  }

  public isPaletteOpen(): boolean {
    return this.paletteOpen;
  }

  public closePalette(): void {
    if (this.paletteOpen) {
      this.setPaletteOpen(false);
    }
  }

  private positionPalette(): void {
    const r = this.assemblyTriggerBtn.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const margin = 8;
    const top = Math.max(margin, Math.min(vh - 120 - margin, Math.round(r.bottom + margin)));
    const maxW = Math.min(520, vw - margin * 2);
    const left = Math.max(margin, Math.min(vw - maxW - margin, Math.round(r.left)));
    const maxH = Math.max(0, vh - top - margin);
    this.paletteEl.style.top = `${top}px`;
    this.paletteEl.style.left = `${left}px`;
    this.paletteEl.style.maxHeight = `${maxH}px`;
  }

  private setPaletteOpen(open: boolean, focusSearch = false): void {
    const restoreFocus = !open && this.paletteEl.contains(document.activeElement);
    this.paletteOpen = open;
    if (open) {
      this.positionPalette();
    }
    this.paletteEl.classList.toggle('is-open', open);
    this.paletteEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    this.assemblyTriggerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    this.assemblyTriggerBtn.classList.toggle('is-open', open);
    if (open && focusSearch) this.paletteSearchInput.focus({ preventScroll: true });
    if (restoreFocus) this.assemblyTriggerBtn.focus({ preventScroll: true });
  }

  private rebuildFabStages(vol: SensorFabVolume): void {
    this.fabStageRow.replaceChildren();
    this.fabStageBtns.clear();
    const stages = FAB_STAGE_PRESETS[vol] ?? FAB_STAGE_PRESETS[0];
    for (let i = 0; i < stages.length; i++) {
      const st = stages[i];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `studio-sub-btn${i === 0 ? ' is-active' : ''}`;
      b.textContent = st.label;
      b.addEventListener('click', () => {
        this.syncFabStage(st.id);
        this.handlers.onSensorFabStageChange(st.id);
      });
      this.fabStageBtns.set(st.id, b);
      this.fabStageRow.appendChild(b);
    }
  }

  public syncFabVolume(vol: SensorFabVolume): void {
    this.currentFabVol = vol;
    for (const [v, btn] of this.fabVolBtns.entries()) {
      btn.classList.toggle('is-active', v === vol);
    }
    this.rebuildFabStages(vol);
  }

  public syncFabStage(stage: SensorFabStage): void {
    for (const [id, btn] of this.fabStageBtns.entries()) {
      btn.classList.toggle('is-active', id === stage);
    }
  }

  public syncLensSection(section: LensSection): void {
    ([1, 2, 3] as const).forEach((s) => {
      this.lensSecBtns[s].classList.toggle('is-active', s === section);
    });
  }

  public syncMiraiSubView(subView: number): void {
    const active = Math.max(1, Math.min(getMaxMiraiSubView(), Math.round(subView || 1)));
    this.currentMiraiSubView = active;
    for (const [sv, btn] of this.miraiSubBtns.entries()) {
      btn.classList.toggle('is-active', active === sv);
    }
    this.scrollActiveMiraiBtnIntoView(active);
  }

  private scrollActiveMiraiBtnIntoView(active: number): void {
    const btn = this.miraiSubBtns.get(active);
    const rail = btn?.parentElement;
    if (!btn || !rail) return;
    if (this.scrollRafId !== 0) {
      cancelAnimationFrame(this.scrollRafId);
    }
    this.scrollRafId = requestAnimationFrame(() => {
      this.scrollRafId = 0;
      if (rail.scrollWidth > rail.clientWidth + 2) {
        const targetLeft = btn.offsetLeft - (rail.clientWidth - btn.offsetWidth) * 0.5;
        rail.scrollLeft = Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, targetLeft));
      }
    });
  }

  public syncOriginalSubView(subView: number): void {
    const active = Math.max(1, Math.min(getMaxOriginalSubView(), Math.round(subView || 1)));
    this.currentOriginalSubView = active;
    for (const [sv, btn] of this.originalExhibitBtns.entries()) {
      btn.classList.toggle('is-active', sv === active);
    }
    const ex = getOriginalExhibitBySubView(active);
    const hasDemo = Boolean(ex?.hasDynamicDemo);
    this.originalDemoBtn.classList.toggle('is-hidden', !hasDemo);
    this.originalDemoBtn.disabled = !hasDemo;
    if (!hasDemo && this.originalPhysicsActive) {
      this.syncPhysics(false);
      this.handlers.onPhysicsToggle(false);
    }
    if (ex?.slug === 'riimos_e1') {
      this.originalStudioBtns.principles.textContent = '三原則・設計書';
      this.originalStudioBtns.bom.textContent = '9,700円BOM';
      this.originalStudioBtns.power_rl.textContent = '3.86h・L4学習';
    } else {
      this.originalStudioBtns.principles.textContent = '設計書';
      this.originalStudioBtns.bom.textContent = 'BOM原価＆仕様';
      this.originalStudioBtns.power_rl.textContent = '検証・設計図';
    }
    if (ex?.tooltip) {
      this.originalCtaBtn.title = `Original — ${ex.tooltip}`;
    }
    if (this.currentMode === 'original') {
      this.syncV11Seal(verifyRegisteredUnitV11Seal('original', undefined, active, this.currentQuality));
    }
  }

  public syncQuality(quality: GraphicsQuality): void {
    this.currentQuality = quality;
    (['standard_lite', 'standard', 'high', 'ultra'] as const).forEach((q) => {
      this.qualityBtns[q]?.classList.toggle('is-active', q === quality);
    });
  }

  public syncKineMode(enabled: boolean): void {
    this.kineEnabled = enabled;
    this.kineToggleBtn.classList.toggle('is-active', enabled);
    this.kineToggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
  }

  public setExplodeValue(v: number): void {
    const pct = Math.round(Math.max(0, Math.min(1, v)) * 100);
    this.explodeSlider.value = String(pct);
    this.explodePctEl.textContent = `${pct}%`;
  }

  public syncMode(mode: ScaleMode): void {
    this.currentMode = mode;
    const item = ITEM_BY_MODE.get(mode) ?? ITEM_BY_MODE.get('welcome')!;
    this.assemblyIconHost.replaceChildren(svgIcon(item.icon));
    this.assemblyLabelEl.textContent = item.label;
    const declaredCount = DECLARED_PART_COUNT_BY_MODE.get(mode);
    if (declaredCount && declaredCount > 0) {
      this.assemblyCountEl.textContent = `${declaredCount}p`;
    }

    for (const [m, btn] of this.paletteBtns.entries()) {
      btn.classList.toggle('is-active', m === mode);
    }

    // Contextual center sub-bars
    this.lensSubBar.classList.toggle('is-hidden', mode !== 'lens');
    const isV2Pair =
      mode === 'micro' || mode === 'micro_v2' || mode === 'bionz' || mode === 'bionz_v2';
    this.v2SubBar.classList.toggle('is-hidden', !isV2Pair);
    if (isV2Pair) {
      const isV2 = mode === 'micro_v2' || mode === 'bionz_v2';
      this.v2ToggleBtn.textContent = isV2 ? 'V1 標準解剖へ戻る' : 'V2 極超解剖へ拡大';
      this.v2ToggleBtn.classList.toggle('is-active', isV2);
    }
    this.fabSubBar.classList.toggle('is-hidden', mode !== 'sensor_fab');
    if (mode === 'sensor_fab') {
      this.syncFabVolume(this.currentFabVol);
    }
    this.miraiSubBar.classList.toggle('is-hidden', mode !== 'mirai_2028');
    this.miraiCtaBtn.classList.toggle('is-active', mode === 'mirai_2028');
    if (mode === 'mirai_2028') {
      this.scrollActiveMiraiBtnIntoView(this.currentMiraiSubView);
    }
    this.originalSubBar.classList.toggle('is-hidden', mode !== 'original');
    this.originalCtaBtn.classList.toggle('is-active', mode === 'original');
    if (mode === 'original') {
      this.syncOriginalSubView(this.currentOriginalSubView);
    } else {
      this.syncV11Seal(verifyRegisteredUnitV11Seal(mode, undefined, undefined, this.currentQuality));
    }
  }

  public syncV11Seal(seal: V11SealVerification): void {
    this.currentV11Seal = seal;
    this.v11SealBtn.classList.remove('is-certified', 'is-revoked', 'is-unverified');
    if (seal.valid && seal.status === 'CERTIFIED') {
      this.v11SealBtn.classList.add('is-certified');
      this.v11SealBtn.textContent = '✦ V1.1証明';
    } else if (seal.status.startsWith('REVOKED')) {
      this.v11SealBtn.classList.add('is-revoked');
      this.v11SealBtn.textContent = '✕ V1.1失効';
    } else {
      this.v11SealBtn.classList.add('is-unverified');
      this.v11SealBtn.textContent = 'V1.1 未刻印';
    }
    this.v11SealBtn.title = `${seal.badgeLabel} — ${seal.reason}`;
  }

  private openV11WarrantyModal(): void {
    if (this.v11CertModalEl) {
      this.v11CertModalEl.remove();
      this.v11CertModalEl = null;
    }
    const activeSv = this.currentMode === 'original' ? this.currentOriginalSubView : undefined;
    const s = this.currentV11Seal ?? verifyRegisteredUnitV11Seal(this.currentMode, undefined, activeSv, this.currentQuality);
    const cert = s.cert;
    const backdrop = document.createElement('div');
    backdrop.className = 'v11-cert-backdrop';
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.remove();
        this.v11CertModalEl = null;
      }
    });

    const card = document.createElement('div');
    card.className = `v11-cert-modal is-${s.valid ? 'certified' : s.status.startsWith('REVOKED') ? 'revoked' : 'unverified'}`;
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');

    const statusIcon = s.valid ? '✦' : s.status.startsWith('REVOKED') ? '✕' : '◇';
    const sha32 = cert?.primarySha256?.slice(0, 32) ?? (s.livePrimarySha256.slice(0, 32) || '-');
    card.innerHTML = `
      <div class="v11-cert-header">
        <div>
          <div class="v11-cert-eyebrow">THE LAST EXAM V1.1 · 実世界製造・起動保証制度</div>
          <h3 class="v11-cert-title">${statusIcon} ${escapeHtml(s.badgeLabel)}</h3>
        </div>
        <button type="button" class="v11-cert-close" aria-label="閉じる">✕</button>
      </div>
      <div class="v11-cert-body">
        <p class="v11-cert-reason">${escapeHtml(s.reason)}</p>
        <div class="v11-cert-grid">
          <div class="v11-cert-kv"><span>対象ユニット</span><strong>${escapeHtml(s.unitId)}</strong></div>
          <div class="v11-cert-kv"><span>検証基準 (Verification)</span><strong>12柱 / 48エンジン / 1,080項目 / 48外部ソルバー / 28ロック</strong></div>
          <div class="v11-cert-kv"><span>証明書ID</span><code>${escapeHtml(cert?.certId ?? '未発行 (NONE)')}</code></div>
          <div class="v11-cert-kv"><span>3D形状SHA-256 (0.0001mm)</span><code>${escapeHtml(sha32)}</code></div>
          <div class="v11-cert-kv"><span>発行日時</span><strong>${escapeHtml(cert?.issuedAt ?? '-')}</strong></div>
          <div class="v11-cert-kv"><span>改ざん保護規則</span><strong>0.0001mm・1頂点・材質・JSON・カーネル変更で即時自動剥奪（再100%合格まで再刻印不可）</strong></div>
          <div class="v11-cert-kv"><span>保証境界 (Verification / Validation)</span><strong>本証明は48産業ソルバー事前検証(Verification)の100%合格保証であり、実機量産出荷には別途実機試験・法規認証(Validation)が必要です。</strong></div>
        </div>
      </div>
    `;
    card.querySelector('.v11-cert-close')?.addEventListener('click', () => {
      backdrop.remove();
      this.v11CertModalEl = null;
    });
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    this.v11CertModalEl = backdrop;
  }

  public syncSectionAxis(axis: SectionAxis, value = 0.5): void {
    (['off', 'x', 'y'] as const).forEach((ax) => {
      this.sectionAxisBtns[ax].classList.toggle('is-active', ax === axis);
    });
    this.sectionSliderWrap.classList.toggle('is-collapsed', axis === 'off');
    this.sectionSlider.value = String(Math.round(Math.max(0, Math.min(1, value)) * 100));
  }

  public syncPhysics(active: boolean): void {
    this.originalPhysicsActive = active;
    this.originalDemoBtn.classList.toggle('is-active', active);
    this.originalDemoBtn.textContent = active ? '■ 停止' : '▶ 稼働デモ';
  }

  public syncOpticsStudio(_active: boolean): void {
    // Optics studio button intentionally removed from HUD; API retained for compatibility.
  }

  public syncPlaygroundActive(active: boolean): void {
    this.playgroundBtn.classList.toggle('is-active', active);
  }

  public syncFullscreen(_active: boolean): void {
    // Fullscreen button intentionally removed from HUD; API retained.
  }

  /**
   * Left-side visibility rail was intentionally removed per UX redesign.
   * Updates only the part-count badge on the top Assembly Selector Pill and the
   * Reset Visibility dock button state so all callers remain 100% compatible.
   */
  public renderLayerRail(
    parts: CadPart[],
    _selectedId: string | null,
    _hoveredId: string | null,
    _isHidden: (id: string) => boolean,
    hasAnyHidden: boolean
  ): void {
    if (parts.length > 0) {
      this.assemblyCountEl.textContent = `${parts.length}p`;
    } else {
      const declared = DECLARED_PART_COUNT_BY_MODE.get(this.currentMode);
      this.assemblyCountEl.textContent = declared && declared > 0 ? `${declared}p` : '';
    }
    this.resetVisBtn.disabled = !hasAnyHidden;
    this.resetVisBtn.classList.toggle('is-hidden-btn', !hasAnyHidden);
  }

  public syncHighlight(_selectedId: string | null, _hoveredId: string | null): void {
    // No left-side layer rail to update
  }

  public dispose(): void {
    if (this.scrollRafId !== 0) {
      cancelAnimationFrame(this.scrollRafId);
      this.scrollRafId = 0;
    }
    if (this.boundDocClick) {
      document.removeEventListener('click', this.boundDocClick);
      this.boundDocClick = null;
    }
    if (this.boundKeyDown) {
      window.removeEventListener('keydown', this.boundKeyDown, { capture: true });
      this.boundKeyDown = null;
    }
    if (this.boundWindowReposition) {
      window.removeEventListener('resize', this.boundWindowReposition);
      window.removeEventListener('orientationchange', this.boundWindowReposition);
      this.boundWindowReposition = null;
    }
    this.v11CertModalEl?.remove();
    this.v11CertModalEl = null;
    this.topBarEl.remove();
    this.bottomDockEl.remove();
    this.paletteEl.remove();
  }
}
