/* ===========================================================================
 * Ingeniux CMS — Apple Concept · Tweaks panel (vanilla)
 * Implements the host edit-mode protocol and persists to localStorage.
 * ========================================================================= */
(function () {
  "use strict";

  var STORE = 'apple-cms-tweaks';
  var THEME = 'apple-cms-theme';
  var r = document.documentElement;

  function load() { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; } }
  function save(t) { try { localStorage.setItem(STORE, JSON.stringify(t)); } catch (e) {} }

  // current state (with defaults matching the head boot script)
  var t = load();
  if (t.nav == null) t.nav = 'underline';
  if (t.ctInd == null) t.ctInd = 'right';
  if (t.bigMenu === 'hover') t.bigMenu = 'fullwidth';
  else if (t.bigMenu === 'click') t.bigMenu = 'popover';
  if (t.bigMenu == null) t.bigMenu = 'fullwidth';
  if (t.radio == null) t.radio = 'standard';
  if (t.layout == null) t.layout = 'toolbar';
  if (t.tools == null) t.tools = 'rail';
  if (t.mmSize == null) t.mmSize = 100;
  if (t.accentH == null) t.accentH = 255;
  if (t.arrow == null) t.arrow = 17;

  var ACCENTS = [
    { key: 'blue',   h: 255 },
    { key: 'violet', h: 292 },
    { key: 'teal',   h: 195 },
    { key: 'green',  h: 150 },
    { key: 'orange', h: 55 }
  ];
  function swatchColor(h) { return 'oklch(0.62 0.17 ' + h + ')'; }

  /* ---------- apply helpers ---------- */
  function applyNav(v) { r.setAttribute('data-nav', v); t.nav = v; save(t); }
  function applyCtInd(v) { r.setAttribute('data-ct-indicator', v); t.ctInd = v; save(t); }
  function applyBigMenu(v) { r.setAttribute('data-bigmenu', v); t.bigMenu = v; save(t); }
  function applyRadio(v) { r.setAttribute('data-radio', v); t.radio = v; save(t); }
  function applyLayout(v) { r.setAttribute('data-layout', v); t.layout = v; save(t); }
  function applyTools(v) { r.setAttribute('data-tools', v); t.tools = v; save(t); }
  function applyMmSize(pct) {
    r.style.setProperty('--mm-chev-scale', pct / 100); t.mmSize = pct; save(t);
  }
  function applyAccent(h) { r.style.setProperty('--accent-h', h); t.accentH = h; save(t); }
  function applyArrow(px) { r.style.setProperty('--tree-arrow', px + 'px'); t.arrow = px; save(t); }
  function applyTheme(mode) { r.setAttribute('data-theme', mode); try { localStorage.setItem(THEME, mode); } catch (e) {} }
  function currentTheme() { return r.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  /* ---------- DOM build ---------- */
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }

  var panel = el('div', 'tw-panel');
  panel.innerHTML =
    '<div class="tw-head"><h3>Tweaks</h3>' +
    '<button class="tw-close" title="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="tw-body"></div>';
  var body = panel.querySelector('.tw-body');

  function section(label) { body.appendChild(el('div', 'tw-sec', label)); }

  function segmented(options, getVal, onPick) {
    var seg = el('div', 'tw-seg');
    options.forEach(function (o) {
      var b = el('button'); b.textContent = o.label; b.dataset.val = o.val;
      if (o.val === getVal()) b.setAttribute('aria-selected', 'true');
      b.addEventListener('click', function () {
        seg.querySelectorAll('button').forEach(function (x) { x.removeAttribute('aria-selected'); });
        b.setAttribute('aria-selected', 'true');
        onPick(o.val);
      });
      seg.appendChild(b);
    });
    body.appendChild(seg);
    return seg;
  }

  /* Appearance */
  section('Appearance');
  segmented(
    [{ val: 'light', label: 'Light' }, { val: 'dark', label: 'Dark' }],
    currentTheme,
    applyTheme
  );

  /* Accent */
  section('Accent');
  var sw = el('div', 'tw-swatches');
  ACCENTS.forEach(function (a) {
    var s = el('span', 'tw-sw'); s.style.background = swatchColor(a.h); s.title = a.key;
    if (a.h === t.accentH) s.setAttribute('aria-selected', 'true');
    s.addEventListener('click', function () {
      sw.querySelectorAll('.tw-sw').forEach(function (x) { x.removeAttribute('aria-selected'); });
      s.setAttribute('aria-selected', 'true');
      applyAccent(a.h);
    });
    sw.appendChild(s);
  });
  body.appendChild(sw);

  /* Content Tools indicator side */
  section('Content Tools Indicator');
  segmented(
    [{ val: 'right', label: 'Right' }, { val: 'left', label: 'Left' }],
    function () { return t.ctInd; },
    applyCtInd
  );

  /* Workspace layout — toolbars vs rail-housed menus */
  section('Workspace Layout');
  segmented(
    [{ val: 'toolbar', label: 'Toolbars' }, { val: 'rail', label: 'Rail' }],
    function () { return t.layout; },
    applyLayout
  );

  /* Content Tools placement — vertical rail vs horizontal tabs in the identity bar */
  section('Content Tools Placement');
  segmented(
    [{ val: 'rail', label: 'Vertical Rail' }, { val: 'top', label: 'Top Bar' }],
    function () { return t.tools; },
    applyTools
  );

  /* Big mega menu behavior */
  section('Big Mega Menus');
  segmented(
    [{ val: 'fullwidth', label: 'Full Width' }, { val: 'popover', label: 'Popover' }],
    function () { return t.bigMenu; },
    applyBigMenu
  );

  /* Radio button style (View › Edit Modes) */
  section('Radio Buttons');
  segmented(
    [{ val: 'standard', label: 'Standard' }, { val: 'pill', label: 'Pill' }],
    function () { return t.radio; },
    applyRadio
  );

  /* Megamenu trigger chevron size (the ⌄ on View / New / Actions / menus) */
  section('Megamenu Chevron');
  var mmRow = el('div', 'tw-rangerow');
  var mmRange = el('input', 'tw-range'); mmRange.type = 'range'; mmRange.min = '60'; mmRange.max = '180'; mmRange.step = '10'; mmRange.value = String(t.mmSize);
  var mmVal = el('span', 'tw-rangeval', t.mmSize + '%');
  mmRange.addEventListener('input', function () { mmVal.textContent = mmRange.value + '%'; applyMmSize(parseInt(mmRange.value, 10)); });
  mmRow.appendChild(mmRange); mmRow.appendChild(mmVal);
  body.appendChild(mmRow);

  /* Tree disclosure size */
  section('Tree Arrow Size');
  var rangeRow = el('div', 'tw-rangerow');
  var range = el('input', 'tw-range'); range.type = 'range'; range.min = '13'; range.max = '24'; range.step = '1'; range.value = String(t.arrow);
  var val = el('span', 'tw-rangeval', t.arrow + 'px');
  range.addEventListener('input', function () { val.textContent = range.value + 'px'; applyArrow(parseInt(range.value, 10)); });
  rangeRow.appendChild(range); rangeRow.appendChild(val);
  body.appendChild(rangeRow);

  document.body.appendChild(panel);

  /* ---------- drag ---------- */
  var head = panel.querySelector('.tw-head');
  head.addEventListener('mousedown', function (e) {
    if (e.target.closest('.tw-close')) return;
    var rect = panel.getBoundingClientRect();
    var ox = e.clientX - rect.left, oy = e.clientY - rect.top;
    head.classList.add('dragging');
    function move(ev) {
      var x = Math.max(8, Math.min(ev.clientX - ox, window.innerWidth - rect.width - 8));
      var y = Math.max(8, Math.min(ev.clientY - oy, window.innerHeight - 40));
      panel.style.left = x + 'px'; panel.style.top = y + 'px'; panel.style.right = 'auto';
    }
    function up() { head.classList.remove('dragging'); window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); }
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
  });

  /* ---------- host protocol ---------- */
  panel.querySelector('.tw-close').addEventListener('click', function () {
    panel.classList.remove('open');
    window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');
  });
  window.addEventListener('message', function (e) {
    var type = e && e.data && e.data.type;
    if (type === '__activate_edit_mode') panel.classList.add('open');
    else if (type === '__deactivate_edit_mode') panel.classList.remove('open');
  });
  window.parent.postMessage({ type: '__edit_mode_available' }, '*');
})();
