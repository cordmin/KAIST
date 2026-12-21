/**
 * KAIST CPRL × 2022 개정 중학 과학 첨단 탐구 플랫폼
 * SPA Router & State Controller (app-router.js)
 */

// Lesson Plan Chrome Tab Switcher (지도안 개요, 1차시, 2차시, 3차시, 4차시)
function switchLessonPlanTab(e, index, targetWindowId) {
  let container = null;
  if (targetWindowId) {
    container = document.getElementById(targetWindowId);
  } else if (e && e.currentTarget) {
    container = e.currentTarget.closest('.chrome-window');
  }
  if (!container) return;
  const tabs = container.querySelectorAll(':scope > .chrome-tab-bar > .chrome-tab-btn');
  const panels = container.querySelectorAll(':scope > .chrome-tab-panel');
  tabs.forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
    tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
  panels.forEach((panel, i) => {
    panel.classList.toggle('active', i === index);
  });
  const rect = container.getBoundingClientRect();
  if (rect.top < 0) {
    window.scrollTo({ top: window.pageYOffset + rect.top - 80, behavior: 'smooth' });
  }
  if (typeof index === 'number') {
    currentLessonTabIndex[currentPkg] = index;
  }
  syncRebuildSidebar();
  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
}

// App State
let currentPkg = 'oled'; // 'oled' | 'quantum'
// OLED·양자 어느 쪽에도 속하지 않는 화면 (주소가 #home, #cprl-intro 처럼 짧음)
const isGlobalView = v => v === 'home' || v.startsWith('cprl');
let currentView = 'lesson-plan'; // 'lesson-plan' | 'worksheet' | 'teacher-guide' | 'lab' | 'slides' | 'curriculum' | 'cprl-research'
let currentLessonTabIndex = { oled: 0, quantum: 0 };

const viewTitles = {
  'oled-guide': '[0차시] 수업 전 읽기 자료',
  'lesson-plan': '수업 지도안',
  'worksheet': '학생 활동지',
  'teacher-guide': '교사 도움자료',
  'lab': '가상 실험실',
  'slides': '발표 슬라이드',
  'curriculum': '2022 성취기준 연계표',
  'cprl-intro': 'KAIST 화학과 CPRL 소개',
  'cprl-research': 'CPRL 주요 연구 내용',
  'cprl-interview': '화학과 연구원 인터뷰',
  'cprl-lecture': '안영균 연구원 강의노트',
  'quantum-guide': '[0차시] 수업 전 읽기 자료'
};

function switchPackageLessonPlanTab(pkg, tabIndex) {
  currentPkg = pkg;
  if (typeof tabIndex === 'number') {
    currentLessonTabIndex[pkg] = tabIndex;
  }
  setAppState(pkg, 'lesson-plan');
  const winId = (pkg === 'oled') ? 'oled-lesson-plan-chrome-window' : 'quantum-lesson-plan-chrome-window';
  switchLessonPlanTab(null, tabIndex, winId);
  syncRebuildSidebar();
}

function syncRebuildSidebar() {
  const oledBox = document.getElementById('rb-pkg-box-oled');
  const quantBox = document.getElementById('rb-pkg-box-quantum');
  if (oledBox && quantBox) {
    if (currentPkg === 'oled') {
      oledBox.classList.add('active-pkg');
      quantBox.classList.remove('active-pkg');
    } else {
      quantBox.classList.add('active-pkg');
      oledBox.classList.remove('active-pkg');
    }
  }

  document.querySelectorAll('.rebuild-nav-item, .rebuild-tree-item').forEach(el => {
    el.classList.remove('active', 'quantum');
  });

  if (currentView === 'home') {
    // 홈에서는 사이드바 선택 표시 없음
  } else if (currentView === 'cprl-intro') {
    const el = document.getElementById('rb-nav-cprl-intro');
    if (el) el.classList.add('active');
  } else if (currentView === 'cprl-research') {
    const el = document.getElementById('rb-nav-cprl-research');
    if (el) el.classList.add('active');
  } else if (currentView === 'cprl-interview' || currentView === 'cprl-lecture') {
    const el = document.getElementById(`rb-nav-${currentView}`);
    if (el) el.classList.add('active');
  } else if (currentView === 'oled-guide') {
    const el = document.getElementById('rb-tree-oled-guide');
    if (el) el.classList.add('active');
  } else if (currentView === 'quantum-guide') {
    const el = document.getElementById('rb-tree-quantum-guide');
    if (el) el.classList.add('active', 'quantum');
  } else if (currentView === 'lesson-plan') {
    const tabIdx = currentLessonTabIndex[currentPkg] || 0;
    const treeId = `rb-tree-${currentPkg}-tab-${tabIdx}`;
    const el = document.getElementById(treeId);
    if (el) {
      el.classList.add('active');
      if (currentPkg === 'quantum') el.classList.add('quantum');
    }
  } else if (currentView === 'lab') {
    const el = document.getElementById('rb-nav-lab');
    if (el) el.classList.add('active');
  } else if (currentView === 'slides') {
    const el = document.getElementById('rb-nav-slides');
    if (el) el.classList.add('active');
  }

  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
}

function setAppState(pkg, view) {
  currentPkg = pkg;
  let isCurriculum = (view === 'curriculum');
  let normalizedView = (view === 'overview' || isCurriculum) ? 'lesson-plan' : view;
  if (normalizedView === 'cprl-academic' || normalizedView === 'academic') normalizedView = 'lesson-plan';
  currentView = normalizedView;
  if (normalizedView === 'cprl-interview') window.showInterviewList?.();
  window.location.hash = isGlobalView(normalizedView) 
    ? normalizedView 
    : (normalizedView === 'lesson-plan' 
       ? `${pkg}/${normalizedView}/${currentLessonTabIndex[pkg] || 0}` 
       : `${pkg}/${normalizedView}`);
  if (window.innerWidth <= 768) {
    document.body.classList.remove('sidebar-open');
  }
  renderView();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (isCurriculum) {
    const winId = (pkg === 'oled') ? 'oled-lesson-plan-chrome-window' : 'quantum-lesson-plan-chrome-window';
    switchLessonPlanTab(null, 0, winId);
  }
}

function switchPackage(pkg) {
  let targetView = currentView;
  if (pkg === 'oled' && currentView === 'quantum-guide') {
    targetView = 'oled-guide';
  } else if (pkg === 'quantum' && currentView === 'oled-guide') {
    targetView = 'quantum-guide';
  }
  setAppState(pkg, isGlobalView(targetView) || targetView === 'overview' ? 'lesson-plan' : targetView);
}

function switchView(view) {
  setAppState(currentPkg, view);
}

function switchPackageView(pkg, view) {
  setAppState(pkg, view);
}

function toggleSidebar() {
  if (window.innerWidth <= 768) {
    document.body.classList.toggle('sidebar-open');
  } else {
    document.body.classList.toggle('sidebar-collapsed');
  }
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    document.body.classList.remove('sidebar-open');
  }
});

function renderView() {
  initLessonPlanContainers();
  // 1. Update Package Switcher Cards & Headers
  const cardOled = document.getElementById('pkg-card-oled');
  const cardQuantum = document.getElementById('pkg-card-quantum');
  const btnOled = document.getElementById('pkg-btn-oled');
  const btnQuantum = document.getElementById('pkg-btn-quantum');
  const btnQuick = document.getElementById('btn-quick-switch');

  if (currentPkg === 'oled') {
    if (cardOled) cardOled.classList.add('active-pkg');
    if (cardQuantum) cardQuantum.classList.remove('active-pkg');
    if (btnOled) {
      btnOled.classList.add('active');
      btnOled.setAttribute('aria-selected', 'true');
    }
    if (btnQuantum) {
      btnQuantum.classList.remove('active');
      btnQuantum.setAttribute('aria-selected', 'false');
    }
    if (btnQuick) btnQuick.innerText = '02. 양자컴퓨터의 활용으로 전환';
  } else {
    if (cardQuantum) cardQuantum.classList.add('active-pkg');
    if (cardOled) cardOled.classList.remove('active-pkg');
    if (btnQuantum) {
      btnQuantum.classList.add('active');
      btnQuantum.setAttribute('aria-selected', 'true');
    }
    if (btnOled) {
      btnOled.classList.remove('active');
      btnOled.setAttribute('aria-selected', 'false');
    }
    if (btnQuick) btnQuick.innerText = '01. 빛의 합성과 OLED로 전환';
  }

  // Show/Hide Quantum Guide Nav Button if present
  const qGuideBtn = document.getElementById('nav-item-quantum-guide');
  if (qGuideBtn) {
    qGuideBtn.style.display = (currentPkg === 'quantum') ? 'flex' : 'none';
  }

  // 2. Update Sidebar Active Links
  document.querySelectorAll('.sidebar .nav-item').forEach(el => el.classList.remove('active', 'quantum-active'));
  const activeNavId = currentView.startsWith('cprl')
    ? `nav-item-${currentView}`
    : `nav-item-${currentPkg}-${currentView}`;
  const activeNavEl = document.getElementById(activeNavId) || document.getElementById(`nav-item-${currentView}`);
  if (activeNavEl) {
    activeNavEl.classList.add('active');
    if (currentPkg === 'quantum' && !currentView.startsWith('cprl')) {
      activeNavEl.classList.add('quantum-active');
    }
  }

  // 3. Update Topbar Title (if present)
  const topbarTitle = document.getElementById('topbar-title');
  if (topbarTitle) {
    if (currentView.startsWith('cprl')) {
      topbarTitle.innerText = viewTitles[currentView] || 'KAIST 화학과 CPRL 소개';
    } else if (currentView === 'quantum-guide') {
      topbarTitle.innerText = '02. 양자컴퓨터의 활용: ' + (viewTitles[currentView] || '[0차시] 수업 전 읽기 자료');
    } else if (currentView === 'oled-guide') {
      topbarTitle.innerText = '01. 빛의 합성과 OLED: ' + (viewTitles[currentView] || '[0차시] 수업 전 읽기 자료');
    } else {
      const pkgPrefix = currentPkg === 'oled' ? '01. 빛의 합성과 OLED: ' : '02. 양자컴퓨터의 활용: ';
      topbarTitle.innerText = `${pkgPrefix}${viewTitles[currentView]}`;
    }
  }

  // 4. Toggle Content View Display
  document.querySelectorAll('.content-view').forEach(el => el.classList.remove('active'));

  let targetViewId = '';
  if (isGlobalView(currentView)) {
    targetViewId = `view-${currentView}`;
  } else if (currentView === 'quantum-guide') {
    targetViewId = 'view-quantum-guide';
  } else if (currentView === 'oled-guide') {
    targetViewId = 'view-oled-guide';
  } else {
    targetViewId = `view-${currentPkg}-${currentView}`;
  }

  const targetEl = document.getElementById(targetViewId);
  if (targetEl) {
    targetEl.classList.add('active');
    if (currentView === 'cprl-lecture') targetEl.querySelector('iframe').focus({preventScroll: true});
  }

  // Trigger redraw of canvas labs if active
  if (currentView === 'lab') {
    window.dispatchEvent(new Event('resize'));
  }

  syncRebuildSidebar();

  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }

  if (window.renderMathInElement && targetEl) {
    try {
      renderMathInElement(targetEl, {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '$', right: '$', display: false}
        ],
        throwOnError: false
      });
    } catch(err) {}
  }
}

// CPRL Professor CV Centered Modal Controls
function openCvModal() {
  const modal = document.getElementById('cprl-cv-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCvModal(e) {
  if (!e || e.target === e.currentTarget || (e.target && e.target.closest && e.target.closest('.cprl-modal-close'))) {
    const modal = document.getElementById('cprl-cv-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === '[' || e.key === ']') {
    toggleSidebar();
  } else if (e.key === 'Escape') {
    closeCvModal();
  }
});

// Hash Parser on Load / Popstate
function parseHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const parts = hash.split('/');
    if (parts.length >= 2) {
      const pkg = parts[0];
      const view = (parts[1] === 'overview' ? 'lesson-plan' : parts[1]);
      if (view === 'lesson-plan' && parts.length === 3) {
        const tabIdx = parseInt(parts[2], 10);
        if (!isNaN(tabIdx)) {
          switchPackageLessonPlanTab(pkg, tabIdx);
          return;
        }
      }
      setAppState(pkg, view);
      return;
    } else if (isGlobalView(parts[0]) && document.getElementById(`view-${parts[0]}`)) { // 없어진 화면 주소는 첫 화면으로
      setAppState(currentPkg, parts[0]); // 처음 열 때는 oled, 뒤로 가기로 돌아올 때는 보던 패키지 그대로
      return;
    }
  }
  setAppState('oled', 'home');
}
window.addEventListener('popstate', parseHash);

// Initialize view on load
window.addEventListener('DOMContentLoaded', () => {
  // Quantum Guide FAQ Accordion Delegation
  document.addEventListener('click', (e) => {
    const qHeader = e.target.closest('.qa-question');
    if (qHeader) {
      const item = qHeader.parentElement;
      const ans = item.querySelector('.qa-answer');
      const arrow = qHeader.querySelector('span');
      if (ans.style.display === 'none' || !ans.style.display) {
        ans.style.display = 'block';
        if (arrow) arrow.textContent = '▲';
      } else {
        ans.style.display = 'none';
        if (arrow) arrow.textContent = '▼';
      }
    }
  });

  // 강의노트 직접 링크 외에는 기존 홈 화면으로 시작한다.
  if (location.hash === '#cprl-lecture') {
    parseHash();
  } else {
    history.replaceState(null, '', location.pathname + location.search);
    setAppState('oled', 'home');
  }
  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
});

// OLED·양자 화면이 똑같이 쓰는 가상실험실·슬라이드 모음은 한 벌만 두고 복사해 씀
document.querySelectorAll('[data-same-as]').forEach(view => {
  const src = document.getElementById(view.dataset.sameAs);
  if (src) view.innerHTML = src.innerHTML;
});

// Initialize Dynamic Lesson Plan Window Containers
function initLessonPlanContainers() {
  const oledCont = document.getElementById('oled-lesson-plan-container');
  if (oledCont && window.oledLessonPlanHtml && !oledCont.hasChildNodes()) {
    oledCont.innerHTML = window.oledLessonPlanHtml;
  }
  const quantumCont = document.getElementById('quantum-lesson-plan-container');
  if (quantumCont && window.quantumLessonPlanHtml && !quantumCont.hasChildNodes()) {
    quantumCont.innerHTML = window.quantumLessonPlanHtml;
  }
  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
}
document.addEventListener('DOMContentLoaded', initLessonPlanContainers);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initLessonPlanContainers();
}

// Global Image Lightbox Modal Handlers
function openImageLightbox(src, alt, caption) {
  const modal = document.getElementById('image-lightbox-modal');
  const img = document.getElementById('image-lightbox-img');
  const cap = document.getElementById('image-lightbox-caption');
  if (!modal || !img) return;

  img.src = src;
  img.alt = alt || '';
  if (cap) cap.innerText = caption || alt || '';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeImageLightbox(e) {
  if (e && e.target && e.target.closest && e.target.closest('.img-lightbox-card') && !e.target.classList.contains('img-lightbox-close')) {
    return;
  }
  const modal = document.getElementById('image-lightbox-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  const img = document.getElementById('image-lightbox-img');
  if (img) img.src = '';
}

window.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeImageLightbox();
  }
});

// 휴대폰: 화면을 아래로 내리면 메뉴(≡) 단추를 숨기고, 위로 올리면 다시 보여 줌
(function () {
  const lastY = new WeakMap();
  document.addEventListener('scroll', e => {
    const btn = document.querySelector('.rebuild-mobile-toggle');
    if (!btn) return;
    const el = e.target === document ? document.scrollingElement : e.target;
    const y = el.scrollTop, prev = lastY.get(el) || 0;
    lastY.set(el, y);
    if (Math.abs(y - prev) < 6) return;
    btn.classList.toggle('is-hidden', y > prev && y > 60);
  }, true);
})();

// 크게 보기 단추 그림 (지도안·인터뷰 공통)
const ZOOM_ICON = {
  open: '<svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

// 수업 지도안: 1400px(폭 줄이기 전 크기)로 그린 뒤 칸에 맞게 통째로 축소 (휴대폰 포함), '크게 보기'는 같은 지도안을 큰 창으로 옮김
window.addEventListener('load', () => {
  const DOC_W = 1400, SITE_W = 1280;
  document.querySelectorAll('.chrome-window[id$="-lesson-plan-chrome-window"]').forEach(doc => {
    const box = doc.parentElement;
    box.classList.add('lp-fit');
    const bar = document.createElement('div');
    bar.className = 'lp-bar';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zoom-btn';
    bar.append(btn);
    box.prepend(bar);
    const modal = document.createElement('div');
    modal.className = 'lp-modal';
    const sheet = document.createElement('div');
    sheet.className = 'lp-sheet';
    modal.append(sheet);
    const isOpen = () => modal.isConnected;

    const fit = () => {
      const room = isOpen() ? Math.min(SITE_W, window.innerWidth - 48) : box.clientWidth;
      if (!room) return; // 숨어 있는 지도안
      const r = Math.min(1, room / DOC_W);
      doc.style.width = DOC_W + 'px';
      doc.style.zoom = r;
      sheet.style.width = DOC_W * r + 'px';
    };
    const open = () => {
      sheet.append(bar, doc); // 옮기기만 하므로 활동지·슬라이드 단추가 그대로 작동
      document.body.append(modal);
      document.body.classList.add('lp-modal-open');
      modal.scrollTop = 0;
      btn.innerHTML = ZOOM_ICON.close + '닫기';
      fit();
    };
    const close = () => {
      box.append(bar, doc);
      modal.remove();
      document.body.classList.remove('lp-modal-open');
      btn.innerHTML = ZOOM_ICON.open + '크게 보기';
      fit();
    };
    btn.innerHTML = ZOOM_ICON.open + '크게 보기';
    btn.onclick = () => (isOpen() ? close() : open());
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) close(); });
    new ResizeObserver(fit).observe(box);
    window.addEventListener('resize', fit);
  });
});

// 화학과 연구원 인터뷰: 카드로 연구원을 고르면 그 연구원 지면을 '‹ 1 / N ›'으로 넘겨 봄
(function () {
  const view = document.getElementById('view-cprl-interview');
  if (!view) return;
  const pick = view.querySelector('.iv-pick'), back = view.querySelector('.iv-back'), pager = view.querySelector('.iv-pager');
  const persons = view.querySelectorAll('.iv-person');
  let pages = [], cur = 0;

  function go(i) {
    cur = Math.min(pages.length - 1, Math.max(0, i));
    pages.forEach((p, n) => { p.hidden = n !== cur; });
    pager.querySelector('b').textContent = cur + 1;
    pager.querySelector('i').textContent = pages.length;
    pager.querySelector('[data-step="-1"]').disabled = cur === 0;
    pager.querySelector('[data-step="1"]').disabled = cur === pages.length - 1;
  }
  function open(person) {
    const box = view.querySelector(`.iv-person[data-person="${person}"]`);
    persons.forEach(b => { b.hidden = b !== box; });
    pages = [...box.children];
    pick.hidden = true; back.hidden = false; pager.hidden = false;
    go(0);
    history.pushState(null, '', location.hash); // 브라우저 '뒤로'를 누르면 연구원 목록으로
    window.scrollTo({ top: 0 });
  }
  // 메뉴에서 이 화면에 들어올 때마다 연구원 목록부터 (setAppState에서 부름)
  window.showInterviewList = () => {
    persons.forEach(b => { b.hidden = true; });
    pages = []; pick.hidden = false; back.hidden = true; pager.hidden = true;
  };

  view.querySelectorAll('.iv-card').forEach(card => card.addEventListener('click', () => open(card.dataset.person)));
  back.addEventListener('click', () => history.back());
  pager.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    go(cur + Number(b.dataset.step));
    window.scrollTo({ top: 0 }); // 새 지면은 제목부터 보이게
  });
  document.addEventListener('keydown', e => {
    if (!view.classList.contains('active') || !pages.length) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });
})();
