import { $, $$ } from './utils.js';

const root    = document.documentElement;
const sidebar = document.querySelector('.sidebar');

/* ---- collapse / expand animation ---- */
export function animSidebar(toW) {
  const navRegion = document.querySelector('.nav-region');
  const RAIL = ($('#rail') || { offsetWidth: 56 }).offsetWidth;
  sidebar.style.width    = sidebar.offsetWidth + 'px';
  navRegion.style.width  = navRegion.offsetWidth + 'px';
  navRegion.getBoundingClientRect();                // commit before-values
  sidebar.style.transition   = 'width 200ms ease-out';
  sidebar.style.width        = toW + 'px';
  navRegion.style.transition = 'width 200ms ease-out';
  navRegion.style.width      = (RAIL + toW) + 'px';
  setTimeout(() => {
    sidebar.style.transition   = '';
    navRegion.style.transition = '';
    if (toW > 0) { sidebar.style.width = ''; navRegion.style.width = ''; }
  }, 220);
}

export function collapseTree() {
  animSidebar(0);
  root.setAttribute('data-tree', 'collapsed');
  $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
}

export function expandTree() {
  $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
  const railST = $('#railSiteTree');
  if (railST) railST.setAttribute('aria-selected', 'true');
  const w = parseInt(getComputedStyle(root).getPropertyValue('--sidebar-w'), 10) || 280;
  animSidebar(w);
  root.removeAttribute('data-tree');
}

/* ---- rail click handler ---- */
$('#rail').addEventListener('click', (e) => {
  const b = e.target.closest('.rail-btn'); if (!b) return;
  if (b.id === 'railSiteTree' && b.getAttribute('aria-selected') === 'true') {
    collapseTree(); return;
  }
  $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
  b.setAttribute('aria-selected', 'true');
  if (b.id === 'railSiteTree') expandTree();
});

const siteCollapseBtn = $('#siteCollapse');
if (siteCollapseBtn) siteCollapseBtn.addEventListener('click', (e) => {
  e.stopPropagation(); collapseTree();
});

const siteExpandBtn = $('#siteExpand');
if (siteExpandBtn) siteExpandBtn.addEventListener('click', (e) => {
  e.stopPropagation(); expandTree();
});

document.querySelector('.site-cell').addEventListener('click', () => {
  if (root.getAttribute('data-tree') === 'collapsed') expandTree();
});

/* ---- sidebar splitter ---- */
(function () {
  function syncRailW() {
    const rail = $('#rail');
    if (rail) root.style.setProperty('--rail-w', rail.offsetWidth + 'px');
  }
  syncRailW();
  window.addEventListener('resize', syncRailW);

  const splitter = $('#sidebarSplitter');
  if (!sidebar || !splitter) return;

  const MIN = 220, MAX = 460;
  const saved = parseInt(localStorage.getItem('apple-cms-sidebar-w') || '', 10);
  let width = (saved && saved >= MIN && saved <= MAX) ? saved : 280;
  root.style.setProperty('--sidebar-w', width + 'px');

  let startX = 0, startW = 0;

  function onMove(e) {
    let w = startW + (e.clientX - startX);
    w = Math.max(MIN, Math.min(w, MAX));
    width = w;
    root.style.setProperty('--sidebar-w', w + 'px');
  }
  function onUp(e) {
    document.body.classList.remove('is-resizing');
    try { splitter.releasePointerCapture(e.pointerId); } catch (_) {}
    splitter.removeEventListener('pointermove', onMove);
    splitter.removeEventListener('pointerup', onUp);
    localStorage.setItem('apple-cms-sidebar-w', String(Math.round(width)));
  }
  splitter.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    startX = e.clientX;
    startW = width;
    document.body.classList.add('is-resizing');
    try { splitter.setPointerCapture(e.pointerId); } catch (_) {}
    splitter.addEventListener('pointermove', onMove);
    splitter.addEventListener('pointerup', onUp);
  });
}());
