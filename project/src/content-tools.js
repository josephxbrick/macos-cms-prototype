import { $, $$, el } from './utils.js';
import { iconFor } from './icons.js';
import { state, CONTENT_TOOLS, FOLDER_TOOLS, TOOL_TABS, TOOL_BLURB, chevSVG } from './state.js';
import { closeMenu, bindMenuButton, isRailLayout } from './megamenu.js';

/* ---- workspace content switcher ---- */
function previewHTML() {
  return '<img src="demo/site-preview.png" alt="Live preview" style="display:block">';
}

function phCardHTML(label) {
  const meta = (state.toolList || CONTENT_TOOLS).find((t) => t.label === label) || { icon: 'gear' };
  return `<div class="ph-card">${iconFor(meta.icon)}<h3>${label}</h3><p>${TOOL_BLURB[label] || label + ' workspace'}</p></div>`;
}

export function showContent(label) {
  const ed = $('#editSheet'), fd = $('#folderSheet'), ts = $('#toolSheet');
  if (ed) ed.style.display = 'none';
  if (fd) fd.style.display = 'none';
  if (ts) ts.style.display = 'none';

  if (state.folderMode && label === 'Folder Content') {
    if (fd) fd.style.display = '';
  } else if (!state.folderMode && label === 'Edit') {
    if (ed) ed.style.display = '';
  } else {
    if (ts) {
      ts.style.display = '';
      if (label === 'Preview') {
        ts.style.width  = 'max-content';
        ts.style.margin = '0';
      } else {
        ts.style.width  = '';
        ts.style.margin = '';
      }
      ts.innerHTML = label === 'Preview' ? previewHTML() : phCardHTML(label);
    }
  }
}

/* ---- secondary tab strip (content toolbar) ---- */
export function renderToolTabs(label) {
  const tb = $('#toolTabs'), tr = $('#toolTabsRail');
  if (tb) tb.innerHTML = '';
  if (tr) tr.innerHTML = '';
  const strip = isRailLayout() ? tr : tb;
  if (!strip) return;

  (TOOL_TABS[label] || []).forEach((t) => {
    const b = el('button', 'tool');
    b.setAttribute('data-menu', t.k);
    b.innerHTML = '<span>' + t.label + '</span>' + chevSVG;
    strip.appendChild(b);
    bindMenuButton(b);
  });

  const pb = el('button', 'tool');
  pb.setAttribute('data-menu', 'publish');
  pb.innerHTML = iconFor('upload') + '<span>Publish Now</span>' + chevSVG;
  strip.appendChild(pb);
  bindMenuButton(pb);
}

/* ---- vertical tool rail ---- */
export function renderToolBar() {
  const bar = $('#ctItems');
  if (!bar) return;
  bar.innerHTML = '';
  (state.toolList || CONTENT_TOOLS).forEach((t) => bar.appendChild(mkToolBtn(t)));
  renderTopTabs();
}

function mkToolBtn(t) {
  const b = el('button', 'ct-item');
  b.dataset.tool = t.label;
  b.title = t.label;
  if (t.label === state.tool) b.setAttribute('aria-selected', 'true');
  b.innerHTML = iconFor(t.icon) + '<span>' + t.label + '</span>';
  b.addEventListener('click', () => setTool(t.label));
  return b;
}

/* ---- top-bar auxiliary overflow ---- */
const CHEV_W = 38;
let auxEl = null;

function closeAux() {
  if (auxEl) { auxEl.remove(); auxEl = null; }
  const a = $('#ctItemsTop .ct-aux');
  if (a) a.classList.remove('open');
}

function openAux(btn, tools) {
  closeAux();
  const m = el('div', 'aux-menu');
  tools.forEach((t) => {
    const row = el('button', 'aux-item' + (t.label === state.tool ? ' sel' : ''));
    row.title = t.label;
    row.innerHTML = '<span>' + t.label + '</span>';
    row.addEventListener('click', (e) => { e.stopPropagation(); closeAux(); setTool(t.label); });
    m.appendChild(row);
  });
  document.body.appendChild(m);
  auxEl = m;
  btn.classList.add('open');
  const r = btn.getBoundingClientRect();
  const w = m.offsetWidth;
  let left = Math.min(r.right - w, window.innerWidth - w - 12);
  left = Math.max(12, left);
  m.style.left = left + 'px';
  m.style.top  = (r.bottom + 6) + 'px';
}

function fitCount(labels, widthOf, gap, budget) {
  let used = 0, n = 0;
  for (let i = 0; i < labels.length; i++) {
    const w = widthOf[labels[i]] + (n > 0 ? gap : 0);
    if (used + w <= budget) { used += w; n++; } else break;
  }
  return n;
}

export function renderTopTabs() {
  const host = $('#ctItemsTop');
  if (!host) return;
  closeAux();
  const list    = state.toolList || CONTENT_TOOLS;
  const byLabel = {};
  list.forEach((t) => { byLabel[t.label] = t; });
  const sel = state.tool;

  host.innerHTML = '';
  const all = list.map(mkToolBtn);
  all.forEach((b) => host.appendChild(b));

  const topMode = document.documentElement.getAttribute('data-tools') === 'top';
  if (!topMode) return;

  const row = host.parentElement;
  if (!row) return;
  const cs  = getComputedStyle(row);
  const rowGap = parseFloat(cs.columnGap || cs.gap) || 0;
  const kids   = Array.prototype.slice.call(row.children);
  let other = 0;
  kids.forEach((c) => { if (c !== host) other += c.offsetWidth; });
  const ml    = parseFloat(getComputedStyle(host).marginLeft) || 0;
  const avail = row.clientWidth - other - rowGap * Math.max(0, kids.length - 1) - ml;
  if (avail <= 0) return;

  const gap = 2;
  const widthOf = {};
  all.forEach((b, i) => { widthOf[list[i].label] = b.offsetWidth; });
  const totalAll = list.reduce((a, t, i) => a + widthOf[t.label] + (i > 0 ? gap : 0), 0);
  if (totalAll <= avail) return;

  const reserve = CHEV_W + gap;
  const natural = list.map((t) => t.label);
  const visN    = Math.max(1, fitCount(natural, widthOf, gap, avail - reserve));
  const selNat  = natural.indexOf(sel);

  let visible, overflow;
  if (selNat > -1 && selNat < visN) {
    visible  = natural.slice(0, visN);
    overflow = natural.slice(visN);
  } else {
    const others = natural.filter((l) => l !== sel);
    const budget = avail - reserve - widthOf[sel] - gap;
    const m      = fitCount(others, widthOf, gap, budget);
    visible  = others.slice(0, m).concat([sel]);
    overflow = others.slice(m);
  }

  host.innerHTML = '';
  visible.forEach((l) => host.appendChild(mkToolBtn(byLabel[l])));
  if (overflow.length) {
    const aux = el('button', 'ct-aux');
    aux.title   = overflow.length + ' more';
    aux.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
    const tools = overflow.map((l) => byLabel[l]);
    aux.addEventListener('click', (e) => {
      e.stopPropagation();
      if (auxEl) closeAux(); else openAux(aux, tools);
    });
    host.appendChild(aux);
  }
}

export function setTool(label) {
  state.tool = label;
  $$('#ctItems .ct-item').forEach((s) => {
    if (s.dataset.tool === label) s.setAttribute('aria-selected', 'true');
    else s.removeAttribute('aria-selected');
  });
  state.tab = null;
  renderTopTabs();
  renderToolTabs(label);
  showContent(label);
  closeMenu();
}

export function applyLayout() {
  const rail     = isRailLayout();
  const idTools  = document.querySelector('.ws-identity-tools');
  const tbRight  = document.querySelector('.ws-toolbar-right');
  const dl       = $('#tbDelim'), rg = $('#reviewGroup'), lh = $('#ctLaunchHeader');
  if (rail) {
    const anchor = $('[data-icon="refresh"]');
    if (rg && idTools && anchor) idTools.insertBefore(rg, anchor);
    if (lh && idTools && anchor) idTools.insertBefore(lh, anchor);
    if (dl && idTools && anchor) idTools.insertBefore(dl, anchor);
  } else {
    if (dl && tbRight) tbRight.appendChild(dl);
    if (rg && tbRight) tbRight.appendChild(rg);
    if (lh && tbRight) tbRight.appendChild(lh);
  }
  renderToolTabs(state.tool || 'Edit');
}

/* ---- aux dismiss + resize ---- */
document.addEventListener('pointerdown', (e) => {
  if (auxEl && e.target instanceof Element &&
      !e.target.closest('.aux-menu') && !e.target.closest('.ct-aux')) closeAux();
});

let _ttRaf = null;
function scheduleTopTabs() {
  if (_ttRaf) cancelAnimationFrame(_ttRaf);
  _ttRaf = requestAnimationFrame(renderTopTabs);
}

window.addEventListener('resize', scheduleTopTabs);
if (window.ResizeObserver) {
  const ws = document.querySelector('.workspace');
  if (ws) new ResizeObserver(scheduleTopTabs).observe(ws);
}

new MutationObserver(renderTopTabs).observe(document.documentElement, {
  attributes: true, attributeFilter: ['data-tools']
});

window.__renderTopTabs = renderTopTabs;
