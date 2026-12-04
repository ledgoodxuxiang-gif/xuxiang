/* ==================== EMBEDDED SERIES IMAGES ==================== */
const SERIES_IMG = {
  S1: "assets/indoor-rental-panel.webp",
  S2: "assets/outdoor-rental-panel.webp",
  S3: "assets/indoor-fixed-panel.webp",
  S4: "assets/outdoor-fixed-panel.webp"
};

/* ==================== ALL 25 OFFICIAL MODELS (2026 MANUAL) ==================== */
const MODELS = [
  // Series 01: Indoor Stage Rental (9 models)
  { id:"S1-P1.25", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P1.25", pitch:1.25, density:"640,000", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"400×400", res1000:"400×800", bright:"500–800", dist:1.5, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"GOB Optional · ±10° Curve", pos:"Ultra-fine indoor broadcast studio, XR virtual stage & close-range VIP launch", posZh:"广电演播厅、XR虚拟拍摄与近距精品发布会" },
  { id:"S1-P1.56", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P1.56", pitch:1.56, density:"409,600", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"320×320", res1000:"320×640", bright:"500–800", dist:2.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"GOB Optional · ±10° Curve", pos:"High-definition indoor keynote backdrop & luxury brand showcase", posZh:"高清室内主题发布会主屏与奢侈品巡展" },
  { id:"S1-P1.83", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P1.83", pitch:1.83, density:"295,936", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"272×272", res1000:"272×544", bright:"500–800", dist:2.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"GOB Optional · ±10° Curve", pos:"Fine-pitch conference stage & international trade show booth", posZh:"微间距会议主舞台与国际展会特装大屏" },
  { id:"S1-P1.953", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P1.953", pitch:1.953, density:"262,144", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"256×256", res1000:"256×512", bright:"500–800", dist:2.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"±10° Curve Lock · 3840 Hz", pos:"Premium hotel ballroom summit & corporate annual gala", posZh:"高端酒店宴会厅峰会与企业年会主屏" },
  { id:"S1-P2.5", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P2.5", pitch:2.5, density:"160,000", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"200×200", res1000:"200×400", bright:"500–800", dist:2.5, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"GOB Optional · ±10° Curve", pos:"Balanced clarity & ROI for indoor exhibitions and auto shows", posZh:"室内车展与商业巡演高性价比高清主力" },
  { id:"S1-P2.604", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P2.604", pitch:2.604, density:"147,456", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"192×192", res1000:"192×384", bright:"500–800", dist:3.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"±10° Curve Lock · 3840 Hz", pos:"Global rental favorite for corporate keynotes & live concert visuals", posZh:"全球高端租赁热门型号，适合发布会与演艺主舞台" },
  { id:"S1-P2.976", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P2.976", pitch:2.976, density:"112,896", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"168×168", res1000:"168×336", bright:"500–800", dist:3.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"±10° Curve Lock · 3840 Hz", pos:"Versatile indoor stage touring & large-scale convention center", posZh:"大型会议中心与商业演出通用主屏" },
  { id:"S1-P3.91", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P3.91", pitch:3.91, density:"65,410", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"128×128", res1000:"128×256", bright:"500–800", dist:4.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"±10° Curve Lock · 3840 Hz", pos:"Highest-liquidity global indoor rental workhorse with fast ROI", posZh:"全球演出租赁流通王牌，投资回报周期最短" },
  { id:"S1-P4.81", series:"S1", seriesName:"Indoor Stage Rental", seriesNameZh:"室内舞台租赁屏", model:"P4.81", pitch:4.81, density:"43,264", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"104×104", res1000:"104×208", bright:"500–800", dist:5.0, pmax:800, pavg:320, ip:"IP30", weight:"7.5 / 13.5 kg", opt:"±10° Curve Lock · 3840 Hz", pos:"Economical large-format indoor arena & concert side-wing screens", posZh:"大型室内体育馆与演唱会经济型副屏/大背景" },

  // Series 02: Outdoor Stage Rental (4 models)
  { id:"S2-P2.604", series:"S2", seriesName:"Outdoor Stage Rental", seriesNameZh:"户外舞台租赁屏", model:"P2.604", pitch:2.604, density:"147,456", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"192×192", res1000:"192×384", bright:"≥4000", dist:3.0, pmax:800, pavg:320, ip:"IP65", weight:"Die-Cast IP65", opt:"5000:1 Contrast · Flight Case", pos:"Close-range outdoor luxury launch & daylight auto show", posZh:"户外近景精品发布会与露天车展旗舰" },
  { id:"S2-P2.976", series:"S2", seriesName:"Outdoor Stage Rental", seriesNameZh:"户外舞台租赁屏", model:"P2.976", pitch:2.976, density:"112,896", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"168×168", res1000:"168×336", bright:"≥4000", dist:3.0, pmax:800, pavg:320, ip:"IP65", weight:"Die-Cast IP65", opt:"5000:1 Contrast · Flight Case", pos:"Premium open-air touring concerts & outdoor roadshows", posZh:"高端露天演艺与精品户外路演" },
  { id:"S2-P3.91", series:"S2", seriesName:"Outdoor Stage Rental", seriesNameZh:"户外舞台租赁屏", model:"P3.91", pitch:3.91, density:"65,410", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"128×128", res1000:"128×256", bright:"≥4000", dist:4.0, pmax:800, pavg:320, ip:"IP65", weight:"Die-Cast IP65", opt:"Global Bestseller · IP65", pos:"Global outdoor rental bestseller balancing 4m clarity and touring durability", posZh:"全球户外演艺租赁标配销量王，抗造易转场" },
  { id:"S2-P4.81", series:"S2", seriesName:"Outdoor Stage Rental", seriesNameZh:"户外舞台租赁屏", model:"P4.81", pitch:4.81, density:"43,264", module:"250×250mm", cab:"500×500 / 500×1000mm", res500:"104×104", res1000:"104×208", bright:"≥4000", dist:5.0, pmax:800, pavg:320, ip:"IP65", weight:"Die-Cast IP65", opt:"-20°C~60°C · IP65", pos:"Large-scale music festival main stage & outdoor sports events", posZh:"万人露天音乐节主屏与大型体育赛事经济大屏" },

  // Series 03: Indoor Commercial Fixed (5 models)
  { id:"S3-P1.25", series:"S3", seriesName:"Indoor Commercial Fixed", seriesNameZh:"室内商显固装屏", model:"P1.25", pitch:1.25, density:"640,000", module:"320×160mm", cab:"640×480mm (4:3)", res500:"512×384", res1000:"—", bright:"500–800", dist:1.25, pmax:650, pavg:260, ip:"IP30", weight:"60mm Ultra-Slim", opt:"Magnetic Front · Fanless · GOB Opt.", pos:"Flagship fine-pitch for emergency command centers & broadcast studios", posZh:"指挥调度中心与广电演播室微间距旗舰" },
  { id:"S3-P1.538", series:"S3", seriesName:"Indoor Commercial Fixed", seriesNameZh:"室内商显固装屏", model:"P1.53", pitch:1.538, density:"426,808", module:"320×160mm", cab:"640×480mm (4:3)", res500:"416×312", res1000:"—", bright:"500–800", dist:1.53, pmax:650, pavg:260, ip:"IP30", weight:"60mm Ultra-Slim", opt:"Magnetic Front · Fanless · 160°", pos:"Boardrooms and monitoring centers · 416 × 312 px per cabinet", posZh:"会议室与监控中心 · 每箱 416 × 312 像素" },
  { id:"S3-P1.86", series:"S3", seriesName:"Indoor Commercial Fixed", seriesNameZh:"室内商显固装屏", model:"P1.86", pitch:1.86, density:"288,906", module:"320×160mm", cab:"640×480mm (4:3)", res500:"344×258", res1000:"—", bright:"500–800", dist:1.86, pmax:650, pavg:260, ip:"IP30", weight:"60mm Ultra-Slim", opt:"Magnetic Front · Fanless · 160°", pos:"Commercial showrooms, corporate auditoriums & flagship retail", posZh:"商业展厅与大型报告厅高性价比主力" },
  { id:"S3-P2.0", series:"S3", seriesName:"Indoor Commercial Fixed", seriesNameZh:"室内商显固装屏", model:"P2.0", pitch:2.0, density:"250,000", module:"320×160mm", cab:"640×480mm (4:3)", res500:"320×240", res1000:"—", bright:"500–800", dist:2.0, pmax:650, pavg:260, ip:"IP30", weight:"60mm Ultra-Slim", opt:"Magnetic Front · Fanless · 160°", pos:"Museums, planning halls & multi-function lecture halls", posZh:"展馆大屏、规划馆与多功能大厅" },
  { id:"S3-P2.5", series:"S3", seriesName:"Indoor Commercial Fixed", seriesNameZh:"室内商显固装屏", model:"P2.5", pitch:2.5, density:"160,000", module:"320×160mm", cab:"640×480mm (4:3)", res500:"256×192", res1000:"—", bright:"500–800", dist:2.5, pmax:650, pavg:260, ip:"IP30", weight:"60mm Ultra-Slim", opt:"Magnetic Front · Fanless · 160°", pos:"Wall-mounted commercial signage & economical conference rooms", posZh:"商显壁挂大屏与经济型会议室标配" },

  // Series 04: Outdoor Advertising Fixed (7 models)
  { id:"S4-P2.5", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P2.5", pitch:2.5, density:"160,000", module:"320×160mm (3×6)", cab:"960×960mm Steel", res500:"384×384", res1000:"—", bright:"≥4500", dist:2.5, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"18 Modules/Cab · Salt-Mist Proof", pos:"Close-range outdoor flagship street signage & luxury storefront", posZh:"户外近景商业街旗舰广告屏" },
  { id:"S4-P3", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P3", pitch:3.0, density:"111,111", module:"192×192mm (5×5)", cab:"960×960mm Steel", res500:"320×320", res1000:"—", bright:"≥5000", dist:3.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"25 Modules/Cab (192 Arch)", pos:"High-brightness pedestrian street & premium commercial fascia", posZh:"高端商业街牌与高穿透力门头屏（192模组架构）" },
  { id:"S4-P4", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P4", pitch:4.0, density:"62,500", module:"320×160mm (3×6)", cab:"960×960mm Steel", res500:"240×240", res1000:"—", bright:"4500–5000", dist:4.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"18 Modules/Cab · 90° 3D Ready", pos:"Core outdoor billboard champion for malls and naked-eye 3D facades", posZh:"户外广告大牌与商圈裸眼3D建筑外墙王牌" },
  { id:"S4-P5", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P5", pitch:5.0, density:"40,000", module:"320×160mm (3×6)", cab:"960×960mm Steel", res500:"192×192", res1000:"—", bright:"4500–5000", dist:5.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"18 Modules/Cab · Louvered Cooling", pos:"Standard building exterior wall & plaza digital billboard", posZh:"楼宇外墙标配与城市广场数字广告牌" },
  { id:"S4-P6", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P6", pitch:6.0, density:"27,777", module:"192×192mm (5×5)", cab:"960×960mm Steel", res500:"160×160", res1000:"—", bright:"4000–4500", dist:6.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"25 Modules/Cab (192 Arch)", pos:"Cost-effective mid-to-long range plaza advertising billboard", posZh:"高性价比中远距户外广告大牌（192模组架构）" },
  { id:"S4-P8", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P8", pitch:8.0, density:"15,625", module:"320×160mm (3×6)", cab:"960×960mm Steel", res500:"120×120", res1000:"—", bright:"4000–4500", dist:8.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"18 Modules/Cab · Typhoon Rated", pos:"Highway unipole billboards & long-distance urban landmarks", posZh:"高速公路单立柱高炮与远距离地标大屏" },
  { id:"S4-P10", series:"S4", seriesName:"Outdoor Advertising Fixed", seriesNameZh:"户外广告固装屏", model:"P10", pitch:10.0, density:"10,000", module:"320×160mm (3×6)", cab:"960×960mm Steel", res500:"96×96", res1000:"—", bright:"3600–4000", dist:10.0, pmax:980, pavg:392, ip:"IP65", weight:"960 Rear-Door", opt:"18 Modules/Cab · Ultra-Long View", pos:"Massive rooftop billboards & expressway signage (10m–50m+)", posZh:"超大面积楼顶广告与高速超远距标志屏" }
];

/* ==================== STATE ==================== */
let currentSeries = 'ALL';
let viewMode = 'table';
let lang = 'en';
let activeDrawerModel = null;

/* ==================== HEADER SCROLL & SECTION RAIL ==================== */
window.addEventListener('scroll', () => {
  const hdr = document.getElementById('siteHeader');
  if (window.scrollY > 40) hdr.classList.add('scrolled');
  else hdr.classList.remove('scrolled');

  const ids = ['page1','page2','page3','page4','page5','page6'];
  let current = 'page1';
  const offset = window.scrollY + window.innerHeight * 0.36;
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= offset) current = id;
  }
  document.querySelectorAll('.rail-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.sec === current);
  });
});

/* ==================== SERIES SELECTION & RENDERING ==================== */
function selectSeries(code) {
  currentSeries = code;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === code));
  document.querySelectorAll('.series-card').forEach(c => c.classList.toggle('active', c.id === 'card-' + code));
  renderModels();
}

function jumpSeries(code) {
  selectSeries(code);
  document.getElementById('page3').scrollIntoView({ behavior: 'smooth' });
}

function setViewMode(mode) {
  viewMode = mode;
  document.getElementById('btnViewTable').classList.toggle('active', mode === 'table');
  document.getElementById('btnViewCards').classList.toggle('active', mode === 'cards');
  document.getElementById('specTableContainer').style.display = mode === 'table' ? 'block' : 'none';
  document.getElementById('specCardsContainer').style.display = mode === 'cards' ? 'grid' : 'none';
  renderModels();
}

const seriesSlugs = {S1:'indoor-rental', S2:'outdoor-rental', S3:'indoor-fixed', S4:'outdoor-fixed'};
const guidePaths = {
  "S3-P1.25": "products/p1-25-indoor-led-display.html",
  "S3-P1.538": "products/p1-53-indoor-led-display.html",
  "S1-P2.976": "products/p2-976-indoor-rental-led-panel.html",
  "S2-P3.91": "products/p3-91-outdoor-rental-led-screen.html",
  "S4-P4": "products/p4-outdoor-fixed-led-display.html"
};
function modelLink(m) {
  const href = guidePaths[m.id] || '/#spec-' + seriesSlugs[m.series] + '/' + m.model;
  return `<a class="model-link" href="${href}" onclick="event.stopPropagation(); if(!guidePaths['${m.id}']){event.preventDefault();openDrawer('${m.id}')}">${m.model}</a>`;
}
function renderModels() {
  const list = currentSeries === 'ALL' ? MODELS : MODELS.filter(m => m.series === currentSeries);
  document.getElementById('modelCountLabel').textContent = lang === 'en' ? `${list.length} models` : `共 ${list.length} 款`;

  const dotClass = s => s === 'S1' ? 'dot-s1' : s === 'S2' ? 'dot-s2' : s === 'S3' ? 'dot-s3' : 'dot-s4';

  // Render Table
  const th = lang === 'en'
    ? ['Model & Series','Pitch','Pixel Density','Cabinet & Module','Cabinet Res.','Brightness (nits)','View Dist.','Max / Avg Power','']
    : ['型号与系列','点间距','像素密度','箱体与模组','单箱分辨率','亮度 (nits)','最佳视距','最大/平均功耗',''];

  let rows = list.map(m => `
    <tr onclick="openDrawer('${m.id}')">
      <td>
        <div class="model-cell">
          <span class="series-dot ${dotClass(m.series)}"></span>
          ${modelLink(m)}
          <span style="font-weight:400;font-size:12px;color:var(--muted);">${lang==='en' ? m.seriesName : m.seriesNameZh}</span>
        </div>
      </td>
      <td class="mono">${m.pitch} mm</td>
      <td class="mono">${m.density} /m²</td>
      <td style="font-size:12.5px;">${m.cab}<div style="color:var(--muted);font-size:11.5px;">${m.module}</div></td>
      <td class="mono">${m.res500}${m.res1000 !== '—' ? ' / ' + m.res1000 : ''}</td>
      <td class="mono">${m.bright}</td>
      <td class="mono">≥ ${m.dist} m</td>
      <td class="mono">${m.pmax} / ${m.pavg} W/m²</td>
      <td><span class="table-action">${lang==='en' ? 'Specs →' : '详情 →'}</span></td>
    </tr>
  `).join('');

  document.getElementById('specTableContainer').innerHTML = `
    <table class="spec-table">
      <thead><tr>${th.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  // Render Cards
  document.getElementById('specCardsContainer').innerHTML = list.map(m => `
    <div class="model-card" onclick="openDrawer('${m.id}')">
      <div class="model-card-top">
        <div>
          <div class="model-card-title">${modelLink(m)} · ${lang==='en' ? m.seriesName : m.seriesNameZh}</div>
          <div class="model-card-pos" style="margin-top:4px;">${lang==='en' ? m.pos : m.posZh}</div>
        </div>
        <span class="model-card-badge">${m.ip}</span>
      </div>
      <div class="model-card-specs">
        <div><div class="mcs-label">${lang==='en'?'Cabinet':'箱体规格'}</div><div class="mcs-val">${m.cab}</div></div>
        <div><div class="mcs-label">${lang==='en'?'Brightness':'屏体亮度'}</div><div class="mcs-val">${m.bright} nits</div></div>
        <div><div class="mcs-label">${lang==='en'?'Pixel Density':'像素密度'}</div><div class="mcs-val">${m.density}/m²</div></div>
        <div><div class="mcs-label">${lang==='en'?'Power (Max/Avg)':'功耗'}</div><div class="mcs-val">${m.pmax}/${m.pavg} W/m²</div></div>
      </div>
    </div>
  `).join('');
}

/* ==================== SLIDE-OVER SPEC DRAWER ==================== */
function openDrawer(id) {
  const m = MODELS.find(x => x.id === id);
  if (!m) return;
  activeDrawerModel = m;
  document.getElementById('drawerPDF').href = 'assets/specs/xuxiang-' + seriesSlugs[m.series] + '.pdf';
  document.getElementById('specDrawer').setAttribute('aria-hidden','false');
  document.querySelector('.drawer-body').scrollTop = 0;
  document.getElementById('drawerSeriesTag').textContent = `${m.series} · ${lang==='en' ? m.seriesName.toUpperCase() : m.seriesNameZh}`;
  document.getElementById('drawerTitle').textContent = `${m.model} LED Display`;
  const imgUrl = SERIES_IMG[m.series];
  document.getElementById('drawerImg').src = imgUrl;
  document.getElementById('drawerImgWrap').onclick = () => openLightbox(imgUrl);
  document.getElementById('drawerPos').textContent = lang === 'en' ? m.pos : m.posZh;

  const specs = [
    [lang==='en'?'Pixel Pitch':'像素点间距', `${m.pitch} mm`],
    [lang==='en'?'Pixel Density':'像素密度', `${m.density} dots/m²`],
    [lang==='en'?'Module Architecture':'模组尺寸', m.module],
    [lang==='en'?'Cabinet Dimensions':'箱体规格', m.cab],
    [lang==='en'?'Cabinet Resolution':'单箱分辨率', m.res500 + (m.res1000 !== '—' ? ` (500×500) / ${m.res1000} (500×1000)` : '')],
    [lang==='en'?'Brightness':'屏体亮度', `${m.bright} cd/m² (nits)`],
    [lang==='en'?'Optimal Viewing Distance':'最佳视距', `≥ ${m.dist} m`],
    [lang==='en'?'Power (Max / Avg)':'最大 / 平均功耗', `${m.pmax} / ${m.pavg} W/m²`],
    [lang==='en'?'Protection Rating':'防护等级', m.ip],
    [lang==='en'?'Refresh rate':'刷新率', {S1:'3840 Hz', S2:'≥7680 Hz', S3:lang==='en'?'≥3840 Hz · 7680 Hz optional':'≥3840 Hz · 可选 7680 Hz', S4:'3840 Hz'}[m.series]],
    [lang==='en'?'Mechanical Highlight':'结构特性', `${m.weight} · ${m.opt}`],
    [lang==='en'?'Factory QC Baseline':'出厂质检标准', '72h Dynamic Aging · Dead Pixel <0.0001']
  ];
  document.getElementById('drawerSpecRows').innerHTML = specs.map(([k,v]) => `
    <div class="ds-row"><span class="ds-k">${k}</span><span class="ds-v">${v}</span></div>
  `).join('');

  document.getElementById('drawerRfqBtn').onclick = () => {
    document.getElementById('rfqModel').value = `${m.model} ${m.seriesName} (${m.cab})`;
    closeDrawer();
    document.getElementById('rfqSuccess').hidden = true;
  document.getElementById('project-inquiry').scrollIntoView({ behavior: 'smooth' });
  };

  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('specDrawer').classList.add('open');
}

function closeDrawer() {
  document.getElementById('specDrawer').setAttribute('aria-hidden','true');
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('specDrawer').classList.remove('open');
}

/* ==================== APPLICATIONS ACCORDION ==================== */
const appPanels = [...document.querySelectorAll('.app-panel')];
let hoverIntent;
let activeApp = -1;
function setActiveApp(idx) {
  clearTimeout(hoverIntent);
  if (idx === activeApp) return;
  activeApp = idx;
  appPanels.forEach((panel, index) => {
    const expanded = index === idx;
    panel.classList.toggle('active', expanded);
    panel.querySelector('.app-trigger').setAttribute('aria-expanded', String(expanded));
    panel.querySelector('.app-details').inert = !expanded;
  });
}
const accordion = document.getElementById('appsAccordion');
appPanels.forEach((panel, index) => {
  panel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      clearTimeout(hoverIntent);
      hoverIntent = setTimeout(() => setActiveApp(index), 65);
    }
  });
  panel.addEventListener('pointerleave', () => clearTimeout(hoverIntent));
  panel.addEventListener('focusin', () => setActiveApp(index));
  panel.addEventListener('click', event => {
    if (!event.target.closest('.app-link-btn')) setActiveApp(index);
  });
});
accordion.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'mouse') return;
  const keyboardPanel = accordion.querySelector(':focus-visible')?.closest('.app-panel');
  clearTimeout(hoverIntent);
  hoverIntent = setTimeout(() => setActiveApp(appPanels.indexOf(keyboardPanel)), 90);
});
accordion.addEventListener('focusout', event => {
  if (!accordion.contains(event.relatedTarget) && !accordion.matches(':hover')) setActiveApp(-1);
});

// Arm off-screen content only. Wait for a visible strip before playing;
// reset only after the whole frame has left the viewport.
if ('IntersectionObserver' in window) {
  const entrance = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRect, boundingClientRect } of entries) {
      if (!isIntersecting) target.classList.remove('in-view');
      else if (intersectionRect.height >= Math.min(48, boundingClientRect.height * .08)) {
        target.classList.add('in-view');
      }
    }
  }, { threshold: [0, .025, .05, .08, .15] });
  for (const frame of document.querySelectorAll('.about-grid, #page3 .entry-frame')) {
    frame.classList.add('motion-frame');
    entrance.observe(frame);
  }
}

// Start when the figures themselves are visible, including on stacked mobile layouts.
if ('IntersectionObserver' in window) {
  const grid = document.querySelector('.kpi-grid');
  const figures = Array.from(grid.querySelectorAll('[data-target]'), node => ({
    node, target: Number(node.dataset.target)
  }));
  const formatter = new Intl.NumberFormat('en-US');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let frameId = 0;
  let played = false;
  function paintFigures(progress) {
    for (const {node, target} of figures) {
      const text = formatter.format(Math.floor(target * progress));
      if (node.textContent !== text) node.textContent = text;
    }
  }
  function finishFigures() {
    cancelAnimationFrame(frameId);
    paintFigures(1);
  }
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) finishFigures();
  });
  const counterObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      finishFigures();
      played = false;
      return;
    }
    if (played || entry.intersectionRatio < .15) return;
    played = true;
    if (motionPreference.matches) return;
    const start = performance.now() + 140;
    paintFigures(0);
    function tick(now) {
      const t = Math.max(0, Math.min(1, (now - start) / 2200));
      paintFigures(t * t * (3 - 2 * t));
      if (t < 1) frameId = requestAnimationFrame(tick);
    }
    frameId = requestAnimationFrame(tick);
  }, {threshold: [0, .15]});
  counterObserver.observe(grid);
}

/* ==================== ENGINEERING CALCULATOR ==================== */
function populateCalcModels() {
  const s = document.getElementById('calcSeries').value;
  const ms = MODELS.filter(m => m.series === s);
  const sel = document.getElementById('calcModel');
  sel.innerHTML = ms.map(m => `<option value="${m.id}">${m.model} (${m.pitch}mm · ${m.bright} nits)</option>`).join('');

  const cabSel = document.getElementById('calcCabOpt');
  if (s === 'S1' || s === 'S2') {
    cabSel.innerHTML = `
      <option value="0.5x1.0">500 × 1000 mm (0.5 m²)</option>
      <option value="0.5x0.5">500 × 500 mm (0.25 m²)</option>
    `;
  } else if (s === 'S3') {
    cabSel.innerHTML = `<option value="0.64x0.48">640 × 480 mm · 4:3 (0.3072 m²)</option>`;
  } else {
    cabSel.innerHTML = `<option value="0.96x0.96">960 × 960 mm Steel (0.9216 m²)</option>`;
  }
  runCalculator();
}

function runCalculator() {
  const m = MODELS.find(x => x.id === document.getElementById('calcModel').value) || MODELS[0];
  const field = id => document.getElementById(id);
  const w = field('calcWidth'), h = field('calcHeight');
  const volt = Number(field('calcVolt').value);
  const [cw, ch] = field('calcCabOpt').value.split('x').map(Number);
  const width = Math.round(w.valueAsNumber * 1000), height = Math.round(h.valueAsNumber * 1000);
  const cwMM = Math.round(cw * 1000), chMM = Math.round(ch * 1000);
  const cols = Math.floor(width / cwMM), rows = Math.floor(height / chMM);
  const valid = w.validity.valid && h.validity.valid && Number.isFinite(width) && Number.isFinite(height);
  const zh = lang === 'zh';
  const note = field('fitNote');
  field('calcTransfer').disabled = !valid || !cols || !rows;
  if (field('calcTransfer').disabled) {
    for (const el of document.querySelectorAll('.calc-results-grid [id^="out"]')) el.textContent = '—';
    note.textContent = !valid
      ? (zh ? '请输入有效净尺寸，宽度不超过 60 米，高度不超过 30 米，最多三位小数。' : 'Enter positive dimensions up to 60 m wide and 30 m high, with up to three decimal places.')
      : (zh ? `净尺寸不足，单箱至少需要 ${cwMM} × ${chMM} mm。` : `One cabinet needs at least ${cwMM} × ${chMM} mm of clear space.`);
    return false;
  }
  const dx = width % cwMM, dy = height % chMM;
  note.textContent = dx || dy
    ? (zh ? `剩余净宽 ${dx} mm，净高 ${dy} mm。再加一列或一行将超出对应尺寸。` : `Space remaining: ${dx} mm across and ${dy} mm vertically. Another column or row would exceed the available space.`)
    : (zh ? '整箱刚好铺满净尺寸。' : 'The cabinet grid fits the clear space exactly.');
  const totalCabs = cols * rows;
  const actualW = cols * cw;
  const actualH = rows * ch;
  const area = actualW * actualH;

  // Resolution from cabinet format
  const resStr = (cw === 0.5 && ch === 1.0 && m.res1000 !== '—') ? m.res1000 : m.res500;
  const [pxW, pxH] = resStr.split('×').map(Number);
  const totalPxW = cols * pxW;
  const totalPxH = rows * pxH;
  const totalMP = ((totalPxW * totalPxH) / 1e6).toFixed(2);

  const pMaxKw = (area * m.pmax) / 1000;
  const pAvgKw = (area * m.pavg) / 1000;
  const safetyAmps = ((area * m.pmax) / volt) * 1.25;


  document.getElementById('outDim').textContent = `${actualW.toFixed(2)}m × ${actualH.toFixed(2)}m`;
  document.getElementById('outCabs').textContent = `${cols} × ${rows} = ${totalCabs} cabinets (${area.toFixed(2)} m²)`;
  document.getElementById('outRes').textContent = `${totalPxW.toLocaleString()} × ${totalPxH.toLocaleString()}`;
  document.getElementById('outPixels').textContent = `${totalMP} Megapixels total`;
  document.getElementById('outPower').textContent = `${pMaxKw.toFixed(2)} / ${pAvgKw.toFixed(2)} kW`;
  document.getElementById('outPowerSub').textContent = `${m.pmax} W/m² max · ${m.pavg} W/m² avg`;
  document.getElementById('outAmps').textContent = `${Math.ceil(safetyAmps)} A @ ${volt}V`;
  document.getElementById('outViewDist').textContent = zh ? `建议视距 ≥ ${m.dist} m` : `Viewing distance ≥ ${m.dist} m`;
  return true;
}

function sendCalcToRfq() {
  if (!runCalculator()) return;
  const m = MODELS.find(x => x.id === document.getElementById('calcModel').value);
  const dim = document.getElementById('outDim').textContent;
  const cabs = document.getElementById('outCabs').textContent;
  const res = document.getElementById('outRes').textContent;
  const pwr = document.getElementById('outPower').textContent;
  const amps = document.getElementById('outAmps').textContent;

  document.getElementById('rfqModel').value = `${m.model} ${m.seriesName}`;
  document.getElementById('rfqSize').value = `${dim} (${cabs})`;
  document.getElementById('rfqNotes').value = `Clear space: ${document.getElementById('calcWidth').value} × ${document.getElementById('calcHeight').value} m | Resolution: ${res} px | Peak / average: ${pwr} | Estimated current: ${amps}. Please confirm layout, lead time, warranty and EXW/FOB pricing.`;
  document.getElementById('rfqSuccess').hidden = true;
  document.getElementById('project-inquiry').scrollIntoView({ behavior: 'smooth' });
}

/* ==================== CONTROL SYSTEM TOPOLOGY ==================== */
const TOPO_DATA = {
  sync: {
    svg: `<svg viewBox="0 0 920 130" width="100%" style="min-width:680px;display:block;" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L8 5 L0 9 z" fill="#184A8C"/></marker></defs>
      <rect x="10" y="25" width="175" height="78" rx="8" fill="#FFFFFF" stroke="#CBD3DE" stroke-width="1.5"/>
      <text x="26" y="54" fill="#184A8C" font-family="JetBrains Mono" font-size="10.5" font-weight="600">01 SOURCE</text>
      <text x="26" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">Video Source</text>
      <text x="26" y="91" fill="#64748B" font-family="Inter" font-size="11">PC / Switcher / Camera</text>

      <line x1="185" y1="64" x2="245" y2="64" stroke="#184A8C" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="193" y="54" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">DVI/HDMI/DP</text>

      <rect x="250" y="25" width="185" height="78" rx="8" fill="#FFFFFF" stroke="#184A8C" stroke-width="1.5"/>
      <text x="266" y="54" fill="#184A8C" font-family="JetBrains Mono" font-size="10.5" font-weight="600">02 PROCESSOR</text>
      <text x="266" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">Sending Card / Ctrl</text>
      <text x="266" y="91" fill="#64748B" font-family="Inter" font-size="11">Genlock · 60Hz · 16bit</text>

      <line x1="435" y1="64" x2="525" y2="64" stroke="#184A8C" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="441" y="53" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">CAT6 ≤100m</text>
      <text x="441" y="80" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">Fiber ≤20km</text>

      <rect x="530" y="25" width="165" height="78" rx="8" fill="#FFFFFF" stroke="#CBD3DE" stroke-width="1.5"/>
      <text x="546" y="54" fill="#184A8C" font-family="JetBrains Mono" font-size="10.5" font-weight="600">03 CABINET</text>
      <text x="546" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">Receiving Card</text>
      <text x="546" y="91" fill="#64748B" font-family="Inter" font-size="11">Redundant Loop Ready</text>

      <line x1="695" y1="64" x2="740" y2="64" stroke="#184A8C" stroke-width="1.8" marker-end="url(#arr)"/>

      <rect x="745" y="25" width="165" height="78" rx="8" fill="#0F141B"/>
      <text x="761" y="54" fill="#93C5FD" font-family="JetBrains Mono" font-size="10.5" font-weight="600">04 OUTPUT</text>
      <text x="761" y="74" fill="#FFFFFF" font-family="Inter" font-size="13.5" font-weight="600">LED Video Wall</text>
      <text x="761" y="91" fill="#CBD5E1" font-family="Inter" font-size="11">3840–7680Hz · 1 Frame</text>
    </svg>`,
    facts: [
      ['Best For', 'Live stage touring, broadcast studios, command centers & real-time PPT/video'],
      ['Frame Latency', 'Real-time 1-frame sync (60Hz / ~16.7ms) with Genlock & 16-bit grayscale'],
      ['Port Budget Rule', '~650,000 pixels per Gigabit Ethernet port (reserve 20% headroom)']
    ]
  },
  async: {
    svg: `<svg viewBox="0 0 920 130" width="100%" style="min-width:680px;display:block;" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L8 5 L0 9 z" fill="#0E7490"/></marker></defs>
      <rect x="10" y="25" width="195" height="78" rx="8" fill="#FFFFFF" stroke="#CBD3DE" stroke-width="1.5"/>
      <text x="26" y="54" fill="#0E7490" font-family="JetBrains Mono" font-size="10.5" font-weight="600">01 AUTHORING</text>
      <text x="26" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">PC / Mobile / Cloud</text>
      <text x="26" y="91" fill="#64748B" font-family="Inter" font-size="11">Playlist &amp; Schedule CMS</text>

      <line x1="205" y1="64" x2="285" y2="64" stroke="#0E7490" stroke-width="1.8" marker-end="url(#arr2)"/>
      <text x="212" y="53" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">4G/5G / LAN</text>
      <text x="220" y="80" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">USB / Wi-Fi</text>

      <rect x="290" y="25" width="210" height="78" rx="8" fill="#FFFFFF" stroke="#0E7490" stroke-width="1.5"/>
      <text x="306" y="54" fill="#0E7490" font-family="JetBrains Mono" font-size="10.5" font-weight="600">02 EDGE PLAYER</text>
      <text x="306" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">Async Multimedia Box</text>
      <text x="306" y="91" fill="#64748B" font-family="Inter" font-size="11">Local Storage · Offline Auto-Play</text>

      <line x1="500" y1="64" x2="560" y2="64" stroke="#0E7490" stroke-width="1.8" marker-end="url(#arr2)"/>
      <text x="510" y="54" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">CAT6</text>

      <rect x="565" y="25" width="150" height="78" rx="8" fill="#FFFFFF" stroke="#CBD3DE" stroke-width="1.5"/>
      <text x="581" y="54" fill="#0E7490" font-family="JetBrains Mono" font-size="10.5" font-weight="600">03 CABINET</text>
      <text x="581" y="74" fill="#0F141B" font-family="Inter" font-size="13.5" font-weight="600">Receiving Card</text>
      <text x="581" y="91" fill="#64748B" font-family="Inter" font-size="11">Auto Brightness</text>

      <line x1="715" y1="64" x2="755" y2="64" stroke="#0E7490" stroke-width="1.8" marker-end="url(#arr2)"/>

      <rect x="760" y="25" width="150" height="78" rx="8" fill="#0F141B"/>
      <text x="776" y="54" fill="#67E8F9" font-family="JetBrains Mono" font-size="10.5" font-weight="600">04 SIGNAGE</text>
      <text x="776" y="74" fill="#FFFFFF" font-family="Inter" font-size="13.5" font-weight="600">Outdoor Billboard</text>
      <text x="776" y="91" fill="#CBD5E1" font-family="Inter" font-size="11">Unattended 24/7</text>
    </svg>`,
    facts: [
      ['Best For', 'Outdoor advertising billboards, retail chains, storefront signage & unipoles'],
      ['Autonomous Playback', 'Runs standalone without a dedicated PC; continues playing even if internet drops'],
      ['Remote Management', 'Multi-screen cloud scheduling, ambient light dimming & 4G/5G content updates']
    ]
  },
  hybrid: {
    svg: `<svg viewBox="0 0 920 155" width="100%" style="min-width:680px;display:block;" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L8 5 L0 9 z" fill="#047857"/></marker></defs>
      <rect x="10" y="14" width="235" height="54" rx="8" fill="#FFFFFF" stroke="#184A8C" stroke-width="1.5"/>
      <text x="26" y="37" fill="#184A8C" font-family="JetBrains Mono" font-size="10" font-weight="600">PRIMARY · SYNC PATH</text>
      <text x="26" y="55" fill="#0F141B" font-family="Inter" font-size="12.5" font-weight="600">Live HDMI / DVI / SDI Input</text>

      <rect x="10" y="86" width="235" height="54" rx="8" fill="#FFFFFF" stroke="#047857" stroke-width="1.5"/>
      <text x="26" y="109" fill="#047857" font-family="JetBrains Mono" font-size="10" font-weight="600">BACKUP · ASYNC PATH</text>
      <text x="26" y="127" fill="#0F141B" font-family="Inter" font-size="12.5" font-weight="600">Cached Playlist / Emergency Slate</text>

      <path d="M245 41 L300 41 L300 77 L345 77" fill="none" stroke="#184A8C" stroke-width="1.8" marker-end="url(#arr3)"/>
      <path d="M245 113 L300 113 L300 77 L345 77" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="4 3"/>

      <rect x="350" y="34" width="275" height="86" rx="8" fill="#FFFFFF" stroke="#047857" stroke-width="1.8"/>
      <text x="368" y="61" fill="#047857" font-family="JetBrains Mono" font-size="10.5" font-weight="600">DUAL-MODE HYBRID CONTROLLER</text>
      <text x="368" y="83" fill="#0F141B" font-family="Inter" font-size="14" font-weight="600">Auto-Switch Failover + UPS</text>
      <text x="368" y="102" fill="#64748B" font-family="Inter" font-size="11.5">1–3s Automatic Fallback on Signal Loss</text>

      <line x1="625" y1="77" x2="700" y2="77" stroke="#047857" stroke-width="1.8" marker-end="url(#arr3)"/>
      <text x="633" y="66" fill="#64748B" font-family="JetBrains Mono" font-size="9.5">Redundant</text>

      <rect x="705" y="34" width="205" height="86" rx="8" fill="#0F141B"/>
      <text x="723" y="61" fill="#6EE7B7" font-family="JetBrains Mono" font-size="10.5" font-weight="600">ZERO BLACK-SCREEN</text>
      <text x="723" y="83" fill="#FFFFFF" font-family="Inter" font-size="14" font-weight="600">Mission-Critical LED</text>
      <text x="723" y="102" fill="#CBD5E1" font-family="Inter" font-size="11.5">Landmarks &amp; Broadcast Events</text>
    </svg>`,
    facts: [
      ['Best For', 'Flagship commercial landmarks, airports, sports venues & live broadcast shows'],
      ['Automatic Failover', 'Switches cleanly to internal async backup within 1–3s if the live PC signal drops'],
      ['Budget Headroom', 'Recommended +20%–30% hardware redundancy with dual power/data loop & UPS']
    ]
  }
};

function setTopology(key) {
  ['sync','async','hybrid'].forEach(k => document.getElementById('topo-' + k).classList.toggle('active', k === key));
  const d = TOPO_DATA[key];
  document.getElementById('topoSvgHost').innerHTML = d.svg;
  document.getElementById('topoFacts').innerHTML = d.facts.map(([k,v]) => `
    <div class="topo-fact"><div class="topo-fact-k">${k}</div><div class="topo-fact-v">${v}</div></div>
  `).join('');
}

/* ==================== SEARCH MODAL (CMD+K) ==================== */
function openSearch() {
  document.getElementById('searchModal').classList.add('open');
  const inp = document.getElementById('searchInput');
  inp.value = '';
  renderSearchResults();
  setTimeout(() => inp.focus(), 50);
}
function closeSearch() { document.getElementById('searchModal').classList.remove('open'); }
function renderSearchResults() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const hits = MODELS.filter(m =>
    `${m.model} P${m.pitch} ${m.seriesName} ${m.seriesNameZh} ${m.cab} ${m.ip} ${m.pos} ${m.posZh}`.toLowerCase().includes(q)
  ).slice(0, 12);
  document.getElementById('searchResults').innerHTML = hits.length
    ? hits.map(m => `
        <div class="search-item" onclick="closeSearch(); openDrawer('${m.id}')">
          <div>
            <div style="font-weight:600;font-size:14px;">${m.model} · ${lang==='en'?m.seriesName:m.seriesNameZh}</div>
            <div style="font-size:12px;color:var(--muted);">${m.cab} · ${m.bright} nits · ${m.ip}</div>
          </div>
          <span class="mono" style="font-size:11.5px;color:var(--accent);">View →</span>
        </div>
      `).join('')
    : `<div style="padding:24px;text-align:center;color:var(--muted);font-size:13.5px;">No matching LED models found.</div>`;
}

window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') { closeSearch(); closeDrawer(); closeLightbox(); }
});

/* ==================== LIGHTBOX ==================== */
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }

/* ==================== RFQ SUBMISSION ==================== */
const inquiryFields = [
  ['rfqName','Name'], ['rfqCompany','Company'], ['rfqEmail','Contact'],
  ['rfqCountry','Destination'], ['rfqModel','Model'], ['rfqSize','Screen dimensions'], ['rfqNotes','Project details']
];
function submitRfq(event) {
  event.preventDefault();
  const lines = ['XUXIANG LED | Project inquiry'];
  for (const [id, label] of inquiryFields) {
    const field = document.getElementById(id);
    const value = field.value.trim();
    if (field.required && !value) { field.value = ''; field.reportValidity(); return; }
    if (value) lines.push(label + ': ' + value);
  }
  const message = encodeURIComponent(lines.join('\r\n'));
  const email = document.getElementById('draft-mail');
  email.href = document.getElementById('salesMail').href + '?subject=LED%20display%20project%20inquiry&body=' + message;
  document.getElementById('draft-wa').href = document.getElementById('salesWa').href + '?text=' + message;
  document.getElementById('rfqSuccess').hidden = false;
  email.focus();
}
document.getElementById('rfqForm').addEventListener('input', () => {
  document.getElementById('rfqSuccess').hidden = true;
});
document.getElementById('copy-wechat').addEventListener('click', async () => {
  const feedback = document.getElementById('copy-feedback');
  try {
    await navigator.clipboard.writeText('+8613265856879');
    feedback.textContent = lang === 'en' ? ' · Copied' : ' · 已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('wechat-number'));
    const selection = window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
    feedback.textContent = lang === 'en' ? ' · Number selected for copying' : ' · 已选中号码，可复制';
  }
});

/* ==================== BILINGUAL EN / 中文 TOGGLE ==================== */
const I18N_ZH = {
  guide_s3_p1_25:"P1.25 · 会议室选型 →",
  guide_s3_p1_538:"P1.53 · 会议室选型 →",
  guide_s1_p2_976:"P2.976 · 演播室选型 →",
  guide_s2_p3_91:"P3.91 · 户外舞台选型 →",
  guide_s4_p4:"P4 · 广告牌选型 →",
  series_more: "系列详情与规格书 →", model_guide:"P1.53 会议室选型指南 →",
  formula_note:"功耗按屏体面积估算，电流按最大功耗 ÷ 电压 × 1.25 估算。请由电气专业人员核定配电与保护方案。",
  drawer_pdf:"下载系列规格书（PDF）",
  brand_sub: "深圳市旭翔光显科技有限公司",
  nav_home: "首页", nav_products: "产品中心 ▾", nav_solutions: "行业方案 ▾", nav_engineering: "控制系统与品控", nav_about: "关于旭翔",
  nav_calc: "面积与配电计算器", btn_search: "搜索", btn_rfq: "联系我们",
  hero_eyebrow: "2026 官方全系列 LED 技术架构 · 深圳源头工厂",
  hero_title: "面向全球工程项目的精密 LED 显示系统",
  hero_desc: "旭翔光显在深圳生产室内外 LED 显示屏，提供固装与舞台租赁两类产品。对比 25 款型号，按现场尺寸计算箱体数量和整屏分辨率，直接向工厂询价。",
  hero_cta_1: "浏览 25 款官方规格 →", hero_cta_2: "工程选型与配电计算",
  hero_caption: "深圳市旭翔光显科技有限公司 · 2026 官方技术体系",
  p2_title: "关于旭翔光显",
  p2_subtitle: "ABOUT XUXIANG LED",
  p2_body: "深圳市旭翔光显科技有限公司成立于 2014 年，是一家集研发、制造、销售及服务于一体的 LED 显示屏源头工厂。我们为海内外客户提供稳定、高性价比的 LED 显示产品，从选型、定制到项目落地提供配套服务。",
  p2_team: "公司主营室内高清全彩屏、户外广告大屏、租赁舞台屏、异形创意 LED 屏、小间距高清屏、透明屏和柔性屏。针对广告传媒、展馆展厅、舞台演出、商业综合体及政企项目，我们可按现场需求定制屏体尺寸、造型和功能，并逐道把控生产工序，保障交付。",
  kpi_unit_1: "年",
  kpi_1: "创新发展与技术积累",
  kpi_unit_2: "家",
  kpi_2: "累计服务企业",
  kpi_unit_3: "台",
  kpi_3: "年产量",
  kpi_unit_4: "人",
  kpi_4: "商务销售团队",
  kpi_unit_5: "人",
  kpi_5: "工厂生产员工",
  kpi_unit_6: "类",
  kpi_6: "主营 LED 显示产品",
  qc_badge_title: "查看车间质检照片",
  p3_eyebrow: "03 / 产品矩阵与官方规格书",
  p3_title: "4 大标准箱体架构 · 25 款主力型号",
  p3_lead: "点击任意硬件系列卡片筛选 2026 官方参数对照表，或点击表格任意型号打开侧滑技术规格书并一键带入询盘。",
  s1_title: "室内舞台租赁屏", s1_desc: "500×500 (7.5kg) / 500×1000mm (13.5kg) 超轻薄 CNC 压铸铝快装箱体，支持 ±10° 内外弧锁扣与可选 GOB 防护。",
  s2_title: "户外舞台租赁屏", s2_desc: "前后整屏 IP65 军工硅胶防水密封、4000 nits 强光清晰显示、5000:1 高对比度与 -20°C~60°C 宽温巡演耐候。",
  s3_title: "室内商显固装屏", s3_desc: "640 × 480 mm 箱体，磁吸前维护，无风扇散热。4 列 × 3 行可拼成 16:9 屏幕，实际分辨率由点间距决定。",
  s4_title: "户外广告固装屏", s4_desc: "960×960mm 工业级防腐冷轧钣金箱体，后开门双百叶窗风道散热，兼容 320×160 与 192×192 双模组架构。",
  tab_all: "全部 25 款型号", tab_s1: "系列 01 · 室内租赁 (9)", tab_s2: "系列 02 · 户外租赁 (4)", tab_s3: "系列 03 · 室内固装 (5)", tab_s4: "系列 04 · 户外固装 (7)",
  view_table: "参数矩阵表", view_cards: "工程卡片",
  p4_eyebrow: "04 / 行业场景与工程计算",
  p4_title: "围绕真实视距与安装环境定制方案",
  p4_lead: "浏览四种应用场景，按现场可用尺寸计算箱体排布、整屏分辨率和预计功耗。",
  app0_title: "政企高端会议室与指挥调度中心", app0_desc: "按最近座位距离和演示文稿的精细程度选择点间距。采用磁吸前维护，可在屏幕正面更换模组。",
  app1_title: "全球品牌发布会与室内巡演舞台", app1_desc: "室内租赁箱体支持 ±10° 弧形拼接，刷新率为 3840 Hz。演出前请按现场机位和快门设置试拍。",
  app2_title: "户外万人音乐节与强光露天路演", app2_desc: "4000 nits 烈日直视清晰可见，前后全 IP65 防暴雨密封，标配高弹 EVA 减震航空箱适应高频转场。",
  app3_title: "城市商圈地标与裸眼 3D 转角巨幕", app3_desc: "抗台风 960×960mm 防腐钢箱，支持 90° 无缝转角拼接，3600–5000 nits 强光穿透与沿海防盐雾防护。",
  app_btn: "查看对应主力系列 →",
  calc_eyebrow: "工程速算工具", calc_title: "屏幕尺寸、分辨率与配电负荷计算器",
  calc_sub: "请先扣除边框和安装间隙，再输入可用净尺寸。结果按不超出宽高的最大完整箱体阵列计算。",
  lbl_series: "产品系列", lbl_model: "官方型号与点间距", lbl_width: "可用净宽（米）", lbl_height: "可用净高（米）",
  lbl_cab: "箱体规格", lbl_volt: "供电电网标准",
  res_matrix: "实际拼装尺寸与箱体数", res_res: "整屏物理分辨率", res_power: "最大 / 平均总功耗", res_breaker: "预估电流（1.25×）",
  btn_send_calc: "将当前计算方案带入工程报价单 →",
  p5_eyebrow: "05 / 控制系统与品质基线",
  p5_title: "播控信号拓扑与全系强制工程规范",
  p5_lead: "全系 25 款型号全面支持同步实时播控、异步脱机云发布及同异步双链路热备切换。",
  topo_title: "LED 播控系统信号链路拓扑", topo_sub: "切换控制架构以查看信号链路、传输距离与工程带载建议。",
  topo_sync: "01 · 同步实时控制", topo_async: "02 · 异步脱机控制", topo_hybrid: "03 · 同异步热备容灾",
  b1_title: "全球宽压供电与电气安全",
  b1_1: "支持 AC 220V±10% (50Hz) 与 AC 110V±10% (60Hz) 全球宽压电网及发电机供电。",
  b1_2: "内置超薄纯铜 DC 5V / 40A 工业开关电源，输出纹波 <50mV，转换效率 ≥88%。",
  b1_3: "耐压 1500V 1 分钟无击穿，对地泄漏电流 ≤3.5mA，防雷接地电阻 ≤0.1Ω。",
  b2_title: "广电级 PWM 驱动与灰度表现",
  b2_1: "全系标配高阶 PWM 恒流驱动 IC，内置消隐电路，彻底消除鬼影、十字架与毛刺。",
  b2_2: "室内租赁与户外固装为 3840 Hz，户外租赁为 ≥7680 Hz，室内固装为 ≥3840 Hz，可选 7680 Hz。",
  b2_3: "14–16 bit (65,536 阶) 细腻灰度，低亮高灰技术确保暗场画面层次分明。",
  b3_title: "72 小时动态老化与极端耐候",
  b3_1: "100% 整屏 72 小时带电动态老化，覆盖白场、纯色扫描与高动态视频三重检验。",
  b3_2: "出厂整屏盲点率严格控制在 <0.0001，拼缝平整度 ≤0.1mm，MTBF ≥5,000h。",
  b3_3: "室内适应 -10°C~40°C，户外 IP65 系列适应 -20°C~60°C 极温与 10%~95%RH 高湿盐雾环境。",
  contact_title: "联系我们", contact_form_link: "获取报价", contact_sales: "海外销售",
  contact_phone: "电话", contact_email: "业务邮箱", contact_chat: "即时联系", contact_wechat: "微信", wechat_copy: "复制号码",
  contact_social: "官方社交媒体", contact_form_title: "项目询盘",
  contact_intro: "如需产品选型或报价，请告知安装场景、屏幕尺寸和交货目的地。",
  contact_draft: "请选择发送渠道，在邮件或 WhatsApp 中核对并发送询盘。",
  draft_mail: "打开邮件", draft_wa: "打开 WhatsApp",
  f_name: "您的姓名 *", f_company: "公司 / 工程商名称 *", f_email: "工作邮箱 / WhatsApp *", f_country: "项目所在国家 / 地区",
  f_model: "意向系列 / 型号", f_size: "目标屏幕尺寸（宽 × 高）", f_notes: "项目补充说明（安装方式、视距、播控品牌或交期）",
  f_submit: "生成询盘草稿", drawer_cta: "将该型号加入项目报价单 →",
  footer_desc: "深圳源头 B2B LED 显示屏制造工厂，专注室内外租赁及商显广告固装定制，全系通过 72 小时动态老化并提供全球工程技术支持。",
  footer_p: "产品系列", footer_e: "工程工具", footer_c: "全球业务联系", eng_dock: "联系销售"
};

const I18N_EN = {};
document.querySelectorAll('[data-i18n]').forEach(el => {
  I18N_EN[el.dataset.i18n] = el.textContent;
});

function toggleLang() {
  document.getElementById('copy-feedback').textContent = '';
  lang = lang === 'en' ? 'zh' : 'en';
  document.getElementById('langBtn').textContent = lang === 'en' ? '中文' : 'EN';
  const dict = lang === 'en' ? I18N_EN : I18N_ZH;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  renderModels();
  runCalculator();
}

/* ==================== INIT ==================== */
renderModels();
populateCalcModels();
setTopology('sync');

function followProductLink() {
  const [route, pitch, cabinet, size] = location.hash.slice(1).split('/');
  const series = Object.keys(seriesSlugs).find(s => [`spec-${seriesSlugs[s]}`, `layout-${seriesSlugs[s]}`].includes(route));
  const model = MODELS.find(m => m.series === series && (m.model === pitch || m.id === series + '-' + pitch));
  if (!model) return;
  selectSeries(series);
  if (route.startsWith('spec-')) {
    document.getElementById('page3').scrollIntoView({behavior:'instant'});
    openDrawer(model.id);
    return;
  }
  if (!/^\d+x\d+$/.test(size)) return;
  closeDrawer();
  document.getElementById('calcSeries').value = series;
  populateCalcModels();
  document.getElementById('calcModel').value = model.id;
  const options = document.getElementById('calcCabOpt');
  const choice = [...options.options].find(o => o.value.split('x').map(v => Math.round(v*1000)).join('x') === cabinet);
  if (!choice) return;
  options.value = choice.value;
  const [width,height] = size.split('x').map(Number);
  document.getElementById('calcWidth').value = width / 1000;
  document.getElementById('calcHeight').value = height / 1000;
  runCalculator();
  document.getElementById('calculator').scrollIntoView({behavior:'instant'});
}
window.addEventListener('hashchange',followProductLink);
followProductLink();
