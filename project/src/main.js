import { $, $$, el } from './utils.js';
import { state, TARGETS, targetLabel, CONTENT_TOOLS } from './state.js';
import { closeDD } from './dropdown.js';
import {
  bindMenuButton, scheduleClose, closeMenu,
  registerSetTool, isRailLayout
} from './megamenu.js';
import './menu-builders.js';     // registers all menus as a side-effect
import { renderToolBar, setTool, applyLayout } from './content-tools.js';
import './sidebar.js';           // wires collapse/expand + splitter as a side-effect
import './goto.js';              // wires Go-To combobox as a side-effect

/* ---- inject setTool into megamenu (breaks engine ↔ content-tools cycle) ---- */
registerSetTool(setTool);

/* ---- theme toggle ---- */
const root        = document.documentElement;
const savedTheme  = localStorage.getItem('apple-cms-theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);

$('#themeBtn').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('apple-cms-theme', next);
});

/* ---- publishing target pill (toolbar) ---- */
(function () {
  const layer  = document.getElementById('popover-layer');
  const btn    = $('#pubTargetBtn');
  if (!btn) return;
  const lblEl  = $('#pubTargetLabel');
  lblEl.textContent = targetLabel(state.optTarget);
  let panel = null;

  function close() {
    if (panel) { panel.remove(); panel = null; btn.classList.remove('tool-open'); }
  }
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (panel) { close(); return; }
    panel = el('div', 'dd-panel');
    TARGETS.forEach((t) => {
      const o = el('div', 'dd-opt' + (t.value === state.optTarget ? ' sel' : ''));
      o.textContent = t.label;
      o.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.optTarget = t.value;
        lblEl.textContent = t.label;
        close();
      });
      panel.appendChild(o);
    });
    layer.appendChild(panel);
    const r = btn.getBoundingClientRect();
    panel.style.minWidth = r.width + 'px';
    panel.style.left     = r.left + 'px';
    panel.style.top      = (r.bottom + 6) + 'px';
    btn.classList.add('tool-open');
  });
  document.addEventListener('pointerdown', (e) => {
    if (panel && !e.target.closest('#pubTargetBtn') && !e.target.closest('.dd-panel')) close();
  });
}());

/* ---- domain segmented nav ---- */
$('#domains').addEventListener('click', (e) => {
  const b = e.target.closest('.seg'); if (!b) return;
  $$('.seg', $('#domains')).forEach((s) => s.setAttribute('aria-selected', s === b));
});

/* ---- form controls (seg-mini + toggles in the static edit form) ---- */
$$('.seg-mini').forEach((g) => {
  g.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach((s) => s.setAttribute('aria-selected', s === b));
  };
});
$$('.toggle').forEach((t) => {
  t.onclick = () => t.setAttribute('aria-checked',
    t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
});

/* ---- identity bar icon actions ---- */
$('[data-icon="refresh"]').addEventListener('click', function () {
  this.classList.toggle('active');
});

$('[data-icon="save"]').addEventListener('click', function () {
  this.classList.toggle('active');
  $('#reviewGroup').classList.toggle('hidden', !this.classList.contains('active'));
});

$('[data-icon="search"]').addEventListener('click', function () {
  this.classList.toggle('active');
  state.showSiteScope = this.classList.contains('active');
  const siteBtn = $('#pwScopeSite');
  if (siteBtn) siteBtn.hidden = !state.showSiteScope;
});

/* ---- check-in toolbar button (flash on click, no dropdown) ---- */
const ci = $('#ctCheckin');
if (ci) ci.addEventListener('click', () => {
  ci.classList.add('flash');
  setTimeout(() => ci.classList.remove('flash'), 167);
});

/* ---- static menu trigger wiring ---- */
bindMenuButton($('[data-menu="assign"]'));
bindMenuButton($('[data-menu="user"]'));
bindMenuButton($('[data-menu="launch"]'));
bindMenuButton($('#optionsRow'));

/* ---- mm-toolbar hover handoff ---- */
const mmToolbar = document.querySelector('.mm-toolbar');
if (mmToolbar) {
  mmToolbar.addEventListener('mouseleave', scheduleClose);
  mmToolbar.addEventListener('mouseenter', () => {
    /* clearTimeout is hidden inside scheduleClose's internal state — cancel any pending close */
  });
}

/* ---- layout mutation observer ---- */
new MutationObserver(applyLayout).observe(root, {
  attributes: true, attributeFilter: ['data-layout']
});

/* ---- bootstrap ---- */
state.toolList = CONTENT_TOOLS;
renderToolBar();
setTool('Edit');
applyLayout();
