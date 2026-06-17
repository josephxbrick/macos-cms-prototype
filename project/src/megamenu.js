import { $, $$, el } from './utils.js';
import { icon } from './icons.js';
import { state, PW } from './state.js';
import { openDD, closeDD, makeDropdown } from './dropdown.js';

const layer = document.getElementById('popover-layer');

export let openKey = null;
export let mmEl    = null;
export let openBtn = null;

let hoverTimer = null, closeTimer = null;
const HOVER_OPEN = 120, CLOSE_GRACE = 250;
export const FLASH = 167;

export function triggerFor(key) { return $('[data-menu="' + key + '"]'); }

/* setTool is injected by main.js to break the megamenu ↔ content-tools cycle */
let _setTool = () => {};
export function registerSetTool(fn) { _setTool = fn; }

/* ---- layout helpers ---- */
function bigMenuMode() {
  const v = document.documentElement.getAttribute('data-bigmenu');
  return (v === 'popover' || v === 'click') ? 'popover' : 'fullwidth';
}
function bigMenuClickMode() { return bigMenuMode() === 'popover'; }
export function isRailLayout() { return document.documentElement.getAttribute('data-layout') === 'rail'; }
function popoverBehavior()    { return bigMenuClickMode() || isRailLayout(); }

function positionRailFlyout(m, btn) {
  m.style.width = '';
  const bt = btn.getBoundingClientRect();
  const gap = 6, margin = 12;
  const w = m.offsetWidth, h = m.offsetHeight;
  let left = bt.right + gap;
  if (left + w > window.innerWidth  - margin) left = bt.left - gap - w;
  left = Math.max(margin, left);
  let top = bt.top;
  if (top  + h > window.innerHeight - margin) top  = bt.bottom - h;
  top = Math.max(margin, top);
  m.style.left = left + 'px';
  m.style.top  = top  + 'px';
}

export function positionMenu(menu, m, btn) {
  if (isRailLayout() && btn && btn.closest('#toolTabsRail')) positionRailFlyout(m, btn);
  else menu.position(m, btn);
}

/* =========================================================================
 * Menu class hierarchy
 * ========================================================================= */
export class MegaMenu {
  constructor(key, opts = {}) { this.key = key; this.opts = opts; }
  get sizeClass()      { return this.opts.sizeClass || ''; }
  get refreshable()    { return false; }
  get dismissOnLeave() { return true; }

  buildInner() {
    return this.opts.content
      ? this.opts.content()
      : buildColumns(this.opts.build(), this.opts.maxPerRow || 99);
  }
  buildBody() { return this.buildInner(); }
  refresh() {}

  position(m, btn) {
    const bt = btn.getBoundingClientRect();
    const w  = m.offsetWidth, margin = 12;
    const center = bt.left + bt.width / 2 - w / 2;
    let left;
    if (center >= margin && center + w <= window.innerWidth - margin) {
      left = center;
    } else {
      left = Math.max(margin, Math.min(bt.right - w, window.innerWidth - w - margin));
    }
    m.style.left = left + 'px';
    m.style.top  = (bt.bottom + 6) + 'px';
  }

  bind(btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (openKey === this.key) { closeMenu(); return; }
      if (PW.running && openKey === 'publish' && this.key !== 'publish') return;
      openMenu(this.key, btn);
    });
  }
}

export class ClickMenu extends MegaMenu {
  get sizeClass()      { return 'mm-sm'; }
  get dismissOnLeave() { return false; }

  position(m, btn) {
    const bt = btn.getBoundingClientRect();
    const w  = m.offsetWidth;
    let left = this.opts.align === 'left' ? bt.left : bt.right - w;
    left = Math.max(10, Math.min(left, window.innerWidth - w - 12));
    m.style.left = left + 'px';
    m.style.top  = (bt.bottom + 6) + 'px';
  }
}

export class HoverMenu extends MegaMenu {
  get refreshable()    { return this.opts.refreshable === true; }
  get dismissOnLeave() { return popoverBehavior() ? false : true; }

  position(m, btn) {
    if (bigMenuMode() === 'fullwidth') {
      const bar = btn.closest('.ws-toolbar') || btn.closest('.mm-toolbar');
      if (bar) {
        const apply = () => {
          const r = bar.getBoundingClientRect();
          const inset = 0;
          m.style.left  = (r.left + inset) + 'px';
          m.style.width = (r.width - inset * 2) + 'px';
          m.style.top   = r.bottom + 'px';
        };
        apply();
        requestAnimationFrame(apply);
        return;
      }
      m.style.width = '';
      super.position(m, btn);
      return;
    }
    m.style.width = '';
    const bt = btn.getBoundingClientRect();
    const w  = m.offsetWidth, margin = 12;
    let left = bt.left;
    if (left + w > window.innerWidth - margin) left = bt.right - w;
    left = Math.max(margin, Math.min(left, window.innerWidth - w - margin));
    m.style.left = left + 'px';
    m.style.top  = (bt.bottom + 6) + 'px';
  }

  buildBody() {
    const body = el('div', 'mm-body');
    body.appendChild(this.buildInner());
    return body;
  }

  refresh() {
    if (!mmEl) return;
    const body = $('.mm-body', mmEl);
    if (body) body.replaceWith(this.buildBody());
  }

  bind(btn) {
    const key = this.key;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (PW.running && openKey === 'publish' && key !== 'publish') return;
      if (popoverBehavior()) {
        if (openKey === key) { closeMenu(); return; }
        openMenu(key, btn);
        return;
      }
      if (openKey === key) return;
      openMenu(key, btn);
    });
    btn.addEventListener('mouseenter', () => {
      if (popoverBehavior()) return;
      if (PW.running && openKey === 'publish' && key !== 'publish') return;
      clearTimeout(closeTimer);
      if (openKey && openKey !== key && openKey !== 'tools') { openMenu(key, btn); return; }
      if (!openKey) { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => openMenu(key, btn), HOVER_OPEN); }
    });
    btn.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
  }
}

export class WizardMenu extends HoverMenu {
  buildBody()       { return this.buildInner(); }
  get refreshable() { return false; }
}

/* ---- registry ---- */
export const MENUS = {};
export function defineMenu(menu) { MENUS[menu.key] = menu; return menu; }
export function menuFor(key) {
  if (MENUS[key]) return MENUS[key];
  if (key && key.indexOf('ph:') === 0) {
    const label = key.slice(3);
    return defineMenu(new HoverMenu(key, { content: () => buildPlaceholder(label) }));
  }
  return null;
}

/* ---- lifecycle ---- */
function clearTimers() {
  if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
}

export function scheduleClose() {
  if (PW.running) return;
  if (openDD) return;
  const menu = openKey && MENUS[openKey];
  if (menu && !menu.dismissOnLeave) return;
  clearTimeout(closeTimer);
  closeTimer = setTimeout(closeMenu, CLOSE_GRACE);
}

export function closeMenu() {
  clearTimers();
  closeDD();
  if (mmEl) { mmEl.remove(); mmEl = null; }
  openKey = null;
  $$('[data-menu]').forEach((b) => b.classList.remove('tool-open'));
}

export function equalizeMenuColumns(m) {
  if (!m || m.classList.contains('mm-sm') || m.classList.contains('mm-wide') || m.classList.contains('mm-ps-wide')) return;
  const cols = m.querySelectorAll('.mm-col');
  if (cols.length < 2) return;
  cols.forEach((c) => { c.style.width = ''; });
  let max = 0;
  cols.forEach((c) => { max = Math.max(max, c.getBoundingClientRect().width); });
  if (max > 0) cols.forEach((c) => { c.style.width = max + 'px'; });
}

export function openMenu(key, btn) {
  if (openKey === key) return;
  const menu = menuFor(key);
  if (!menu) return;
  if (mmEl) { mmEl.remove(); mmEl = null; }
  clearTimers();
  openKey = key;
  openBtn = btn;
  $$('[data-menu]').forEach((b) => b.classList.remove('tool-open'));
  if (btn) btn.classList.add('tool-open');

  const m = el('div', 'mm');
  if (menu.sizeClass) m.classList.add(menu.sizeClass);
  m.appendChild(menu.buildBody());
  layer.appendChild(m);
  mmEl = m;

  m.addEventListener('mouseenter', clearTimers);
  m.addEventListener('mouseleave', scheduleClose);

  equalizeMenuColumns(m);
  positionMenu(menu, m, btn);
  requestAnimationFrame(() => m.classList.add('show'));
}

let lastViewMode = state.viewMode;

function plainRefresh(menu) {
  menu.refresh();
  equalizeMenuColumns(mmEl);
  if (mmEl && openBtn) positionMenu(menu, mmEl, openBtn);
}

export function refreshOpenMenu() {
  if (!openKey) return;
  const menu = MENUS[openKey];
  if (!menu || !menu.refreshable) return;
  if (openKey === 'view' && state.viewMode !== lastViewMode) {
    animateViewModeChange(menu);
    lastViewMode = state.viewMode;
    return;
  }
  plainRefresh(menu);
}

/* ---- View menu column animation ---- */
const MID_MS = 167;

function viewColEls() {
  const b = mmEl && (mmEl.querySelector('.mm-body') || mmEl);
  return b ? Array.from(b.querySelectorAll('.mm-col')) : [];
}
function middleCol(cols) { return cols.length >= 3 ? cols[1] : null; }

function clipWrap(col) {
  const clip = document.createElement('div');
  clip.className = 'mm-col-clip';
  clip.style.cssText = 'overflow:hidden; flex:0 0 auto; align-self:flex-start;';
  col.parentNode.replaceChild(clip, col);
  clip.appendChild(col);
  return clip;
}
function clipUnwrap(clip) {
  const col = clip.firstElementChild;
  if (col && clip.parentNode) clip.parentNode.replaceChild(col, clip);
}
function animateClip(clip, fromW, toW, fromOp, toOp, done) {
  clip.style.transition = 'none';
  clip.style.width   = fromW + 'px';
  clip.style.opacity = fromOp;
  clip.getBoundingClientRect();
  clip.style.transition = `width ${MID_MS}ms ease-out, opacity ${MID_MS}ms ease-out`;
  requestAnimationFrame(() => { clip.style.width = toW + 'px'; clip.style.opacity = toOp; });
  setTimeout(() => { if (done) done(); }, MID_MS + 30);
}

function animateViewModeChange(menu) {
  const oldMid = middleCol(viewColEls());
  const oldW   = oldMid ? oldMid.getBoundingClientRect().width : 0;
  const newHasMid = state.viewMode === 'Form Mode' || state.viewMode === 'In Context Mode';

  if (oldMid && !newHasMid) {
    mmEl.querySelectorAll('.radio-row').forEach((r) =>
      r.classList.toggle('sel', r.textContent.trim() === state.viewMode)
    );
    const clip = clipWrap(oldMid);
    animateClip(clip, oldW, 0, '1', '0', () => {
      if (openKey === 'view' && mmEl) plainRefresh(menu);
    });
    return;
  }
  plainRefresh(menu);
  const newMid = middleCol(viewColEls());
  if (!newMid) return;
  const toW  = newMid.getBoundingClientRect().width;
  const clip = clipWrap(newMid);
  animateClip(clip, oldW, toW, oldW > 0 ? '0.4' : '0', '1', () => {
    if (clip.isConnected) clipUnwrap(clip);
  });
}

/* =========================================================================
 * Column / item renderers (general megamenu infrastructure)
 * ========================================================================= */
export function buildColumns(cols, maxPerRow) {
  const container = el('div');
  const groups = [];
  for (let i = 0; i < cols.length; i += maxPerRow) groups.push(cols.slice(i, i + maxPerRow));
  groups.forEach((group, gi) => {
    if (gi > 0) container.appendChild(el('div', 'mm-rule mm-rule-row'));
    const rowWrap = el('div', 'mm-cols');
    group.forEach((col) => rowWrap.appendChild(buildColumn(col)));
    container.appendChild(rowWrap);
  });
  return container;
}

export function buildColumn(col) {
  const c = el('div', 'mm-col');
  if (col.header) c.appendChild(el('div', 'mm-header', col.header));
  if (col.dropdown && !col.dropdownAtBottom) c.appendChild(makeDropdown(col.dropdown));
  (col.items || []).forEach((item) => c.appendChild(buildItem(item)));
  if (col.dropdown && col.dropdownAtBottom) {
    c.appendChild(el('div', 'mm-rule mm-rule-inline'));
    c.appendChild(makeDropdown(col.dropdown));
  }
  return c;
}

export function buildItem(item) {
  if (item.type === 'delimiter') return el('div', 'mm-rule mm-rule-inline');
  const row = el('div', 'mm-row');

  if (item.type === 'radio') {
    row.classList.add('radio-row');
    if (state[item.stateKey] === item.value) row.classList.add('sel');
    row.appendChild(el('span', 'mm-radio'));
    const rlbl = el('span'); rlbl.textContent = item.label; row.appendChild(rlbl);
    row.addEventListener('click', () => { state[item.stateKey] = item.value; refreshOpenMenu(); });
    return row;
  }

  if (item.type === 'choice') {
    row.classList.add('choice-row');
    if (state[item.stateKey] === item.value) row.classList.add('sel');
    const clbl = el('span'); clbl.textContent = item.label; row.appendChild(clbl);
    row.addEventListener('click', () => { state[item.stateKey] = item.value; refreshOpenMenu(); });
    return row;
  }

  if (item.icon) row.insertAdjacentHTML('beforeend', icon(item.icon, 22));
  const lbl = el('span'); lbl.textContent = item.label; row.appendChild(lbl);

  if (item.type === 'checkbox') {
    if (state[item.stateKey]) row.classList.add('on');
    row.appendChild(el('span', 'grow'));
    row.appendChild(el('span', 'aswitch'));
    row.addEventListener('click', () => {
      state[item.stateKey] = !state[item.stateKey];
      row.classList.toggle('on', state[item.stateKey]);
      refreshOpenMenu();
    });
  } else if (item.type === 'tool') {
    if (state.tool === item.label) row.classList.add('sel');
    row.addEventListener('click', () => _setTool(item.label));
  } else {
    row.addEventListener('click', () => {
      row.classList.add('flash');
      if (item.onClick) item.onClick();
      setTimeout(closeMenu, FLASH);
    });
  }
  return row;
}

export function buildPlaceholder(label) {
  const wrap = el('div', 'mm-cols');
  const col  = el('div', 'mm-col');
  col.appendChild(el('div', 'mm-header', label));
  const r = el('div', 'mm-row');
  r.style.color  = 'var(--text-3)';
  r.style.cursor = 'default';
  const s = el('span'); s.textContent = label + ' options'; r.appendChild(s);
  col.appendChild(r);
  wrap.appendChild(col);
  return wrap;
}

export function bindMenuButton(btn) {
  if (!btn) return;
  const menu = menuFor(btn.getAttribute('data-menu'));
  if (menu) menu.bind(btn);
}

/* ---- global dismiss handlers ---- */
document.addEventListener('pointerdown', (e) => {
  if (!openKey) return;
  if (!(e.target instanceof Element)) { closeMenu(); return; }
  if (e.target.closest('#tools') || e.target.closest('.mm') ||
      e.target.closest('.ct-wrap') || e.target.closest('.dd-panel') ||
      e.target.closest('[data-menu]')) return;
  closeMenu();
  /* swallow the click that triggered the dismiss */
  const swallow = (ev) => {
    ev.stopPropagation();
    ev.preventDefault();
    document.removeEventListener('click', swallow, true);
  };
  document.addEventListener('click', swallow, true);
  setTimeout(() => document.removeEventListener('click', swallow, true), 400);
});

window.addEventListener('resize', () => {
  closeDD();
  if (openKey && mmEl && openBtn) {
    const mn = menuFor(openKey);
    if (mn) positionMenu(mn, mmEl, openBtn);
  }
});
