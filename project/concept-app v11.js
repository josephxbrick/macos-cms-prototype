/* ===========================================================================
 * Ingeniux CMS — Apple Concept
 * Interaction layer: theme, tree, megamenus, guided Publish wizard, toggles.
 * A faithful reinterpretation of the prototype's behavior in an Apple skin.
 * ========================================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---------- icons ---------- */
  const P = {
    save: 'M6 4h10l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M8 4v5h6V4 M8 14h8v6H8z',
    rename: 'M4 17.5V20h2.5L17 9.5 14.5 7z M14.5 7L17 4.5 19.5 7 17 9.5z',
    trash: 'M4 7h16 M9 7V5h6v2 M6 7l1 13h10l1-13',
    'user-circle': 'M12 11.5a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z M6.5 18.5a5.6 5.6 0 0 1 11 0 M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',
    user: 'M12 12a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6',
    users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3 2.7-5 6-5s6 2 6 5 M16 6.5a3 3 0 0 1 0 6 M21 20c0-2.4-1.5-4.2-4-4.7',
    route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 17h6a3 3 0 0 0 3-3V9',
    calendar: 'M5 5h14v15H5z M5 9h14 M9 3v4 M15 3v4',
    login: 'M9 11l3 3 8-8 M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9',
    'doc-in': 'M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8l-5-5z M14 3v5h5 M3 12h8 M7 8.5l4 3.5-4 3.5',
    rotate: 'M4 13a8 8 0 1 0 2.3-5.6 M4 4v4h4',
    history: 'M4 13a8 8 0 1 0 3-6.5 M4 4v4h4 M12 8v4l3 2',
    file: 'M7 3h7l5 5v13H7z M14 3v5h5',
    atom: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M20 12c0 2.2-3.6 4-8 4s-8-1.8-8-4 3.6-4 8-4 8 1.8 8 4z',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z M9 4v14 M15 6v14',
    adjust: 'M4 8h9 M17 8h3 M4 16h3 M11 16h9 M13 6v4 M7 14v4',
    check: 'M5 12l5 5 9-11',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z M12 9.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z',
    tag: 'M4 4h7l9 9-7 7-9-9z M8.3 8.3h.01',
    code: 'M9 8l-4 4 4 4 M15 8l4 4-4 4',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M12 3v3M12 18v3M21 12h-3M6 12H3M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7L5.6 5.6',
    bars: 'M4 20h16 M7 20v-6 M12 20V8 M17 20v-10',
    logout: 'M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4 M16 16l4-4-4-4 M20 12H9',
    extlink: 'M14 5h5v5 M19 5l-8 8 M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    access: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M12 9.6a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z M8 10.6h8 M10 16.5l2-3.4 2 3.4',
    plus: 'M12 5v14M5 12h14',
    upload: 'M12 15V4 M8 8l4-4 4 4 M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3'
  };
  function icon(name, size) {
    const d = P[name] || '';
    const s = size || 18;
    return `<svg class="ic" viewBox="0 0 24 24" style="width:${s}px;height:${s}px"><path d="${d}"/></svg>`;
  }
  function iconFor(name) {
    if (name === 'dots') return '<svg class="ic" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
    if (name === 'robot') return '<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V5"/><circle cx="12" cy="3.6" r="1.3"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M3 12v3M21 12v3M9.5 16.5h5"/></svg>';
    return icon(name, 18);
  }

  /* ---------- shared state ---------- */
  const state = {
    viewMode: 'Form Mode',          // Index Mode | Form Mode | In Context Mode
    showFormIndex: false,
    showInContextIndex: false,
    showPath: false,
    actionsTarget: 'production',
    psEnvSite: 'default',
    psEnvDevice: 'desktop',
    psOptions: 'default',
    psShowAllPages: true,
    psIncludeCookies: true,
    folderMode: false,
    showSiteScope: false,
    previewDevice: 'desktop',
    optTarget: 'production',
    optPT: true,
    optRR: false,
    optDITA: false,
    tool: 'Edit',
    toolList: null
  };
  const TARGETS = [
    { value: 'qa', label: 'QA' },
    { value: 'staging', label: 'Staging' },
    { value: 'production', label: 'Production' }
  ];
  const targetLabel = (v) => (TARGETS.find((t) => t.value === v) || TARGETS[2]).label;

  /* ---------- content tools + secondary-tab config ---------- */
  const CONTENT_TOOLS = [
    { label: 'Edit', icon: 'file' }, { label: 'Preview', icon: 'eye' }, { label: 'Categorize', icon: 'tag' },
    { label: 'History', icon: 'history' }, { label: 'XML', icon: 'code' }, { label: 'Properties', icon: 'gear' },
    { label: 'Analytics', icon: 'bars' }, { label: 'Accessibility', icon: 'access' }
  ];
  const FOLDER_TOOLS = [{ label: 'Folder Content', icon: 'folder' }, { label: 'Properties', icon: 'gear' }];
  const chevSVG = '<svg class="ic chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
  const PHTABS = (arr) => arr.map((l) => ({ k: 'ph:' + l, label: l }));
  const EDIT_TABS = [
    { k: 'view', label: 'View', icon: 'eye' },
    { k: 'new', label: 'New', icon: 'plus' },
    { k: 'actions', label: 'Actions', icon: 'dots' }
  ];
  const TOOL_TABS = {
    'Edit': EDIT_TABS,
    'Folder Content': EDIT_TABS,
    'Preview': [
      { k: 'previewView', label: 'View', icon: 'eye' },
      { k: 'previewSettings', label: 'Preview Settings', icon: 'gear' },
      { k: 'actions', label: 'Actions', icon: 'dots' }
    ],
    'Categorize': PHTABS(['Categories', 'Tags', 'Audience']),
    'History': PHTABS(['Versions', 'Compare', 'Restore']),
    'XML': PHTABS(['Source', 'Validate', 'Export']),
    'Properties': PHTABS(['General', 'SEO', 'Advanced']),
    'Analytics': PHTABS(['Traffic', 'Engagement', 'Reports']),
    'Accessibility': PHTABS(['Checks', 'Issues', 'Guidance'])
  };
  const TOOL_BLURB = {
    Preview: 'Live rendering of this page for the selected device and target.',
    Categorize: 'Tag and classify this page against your taxonomy.',
    History: 'Browse versions, compare revisions, and restore.',
    XML: 'Inspect and validate the underlying content XML.',
    Properties: 'Page metadata, SEO, and advanced settings.',
    Analytics: 'Traffic, engagement, and content performance.',
    Accessibility: 'Automated accessibility checks and guidance.'
  };

  /* =========================================================================
   * Basic shell wiring (theme, rail, segmented, toggles)
   * ========================================================================= */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('apple-cms-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  $('#themeBtn').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('apple-cms-theme', next);
  });

  /* publishing target pill (toolbar) */
  (function () {
    const btn = $('#pubTargetBtn');
    if (!btn) return;
    const lblEl = $('#pubTargetLabel');
    lblEl.textContent = targetLabel(state.optTarget);
    let panel = null;
    function close() { if (panel) { panel.remove(); panel = null; btn.classList.remove('tool-open'); } }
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
      panel.style.left = r.left + 'px';
      panel.style.top = (r.bottom + 6) + 'px';
      btn.classList.add('tool-open');
    });
    document.addEventListener('pointerdown', (e) => {
      if (panel && !e.target.closest('#pubTargetBtn') && !e.target.closest('.dd-panel')) close();
    });
  })();

  $('#domains').addEventListener('click', (e) => {
    const b = e.target.closest('.seg'); if (!b) return;
    $$('.seg', $('#domains')).forEach((s) => s.setAttribute('aria-selected', s === b));
  });
  // ---- Site Tree collapse / expand (233ms ease-out) ----
  // Drives width as explicit px so the transition never touches a CSS var —
  // that avoids Chrome's failure to interpolate 0 → var() on the reverse.
  const sidebar = $('.sidebar');

  function animSidebar(toW) {
    const navRegion = document.querySelector('.nav-region');
    const RAIL = ($('#rail') || { offsetWidth: 56 }).offsetWidth;
    // Lock both to explicit px from-values and force reflow so the browser
    // commits those values before seeing the transition + target in the same task.
    sidebar.style.width = sidebar.offsetWidth + 'px';
    navRegion.style.width = navRegion.offsetWidth + 'px';
    navRegion.getBoundingClientRect(); // commit
    sidebar.style.transition = 'width 200ms ease-out';
    sidebar.style.width = toW + 'px';
    navRegion.style.transition = 'width 200ms ease-out';
    navRegion.style.width = (RAIL + toW) + 'px';
    setTimeout(() => {
      sidebar.style.transition = '';
      navRegion.style.transition = '';
      if (toW > 0) { sidebar.style.width = ''; navRegion.style.width = ''; }
    }, 220);
  }

  function collapseTree() {
    animSidebar(0);
    root.setAttribute('data-tree', 'collapsed');
    $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
  }

  function expandTree() {
    $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
    const railST = $('#railSiteTree');
    if (railST) railST.setAttribute('aria-selected', 'true');
    const w = parseInt(getComputedStyle(root).getPropertyValue('--sidebar-w'), 10) || 280;
    animSidebar(w);
    root.removeAttribute('data-tree');
  }

  $('#rail').addEventListener('click', (e) => {
    const b = e.target.closest('.rail-btn'); if (!b) return;
    // If clicking the already-selected Site Tree icon, collapse the panel.
    if (b.id === 'railSiteTree' && b.getAttribute('aria-selected') === 'true') {
      collapseTree();
      return;
    }
    $$('.rail-btn', $('#rail')).forEach((s) => s.removeAttribute('aria-selected'));
    b.setAttribute('aria-selected', 'true');
    if (b.id === 'railSiteTree') expandTree();
  });

  const siteCollapseBtn = $('#siteCollapse');
  if (siteCollapseBtn) siteCollapseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    collapseTree();
  });

  const siteExpandBtn = $('#siteExpand');
  if (siteExpandBtn) siteExpandBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    expandTree();
  });

  // In collapsed state, clicking anywhere in the site-cell (icon + chevron + padding)
  // expands the tree — larger, more forgiving hit target.
  $('.site-cell').addEventListener('click', (e) => {
    if (root.getAttribute('data-tree') === 'collapsed') expandTree();
  });
  function initFormControls(scope) {
    $$('.seg-mini', scope).forEach((g) => {
      g.onclick = (e) => {
        const b = e.target.closest('button'); if (!b) return;
        $$('button', g).forEach((s) => s.setAttribute('aria-selected', s === b));
      };
    });
    $$('.toggle', scope).forEach((t) => {
      t.onclick = () => t.setAttribute('aria-checked', t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
    });
  }
  initFormControls(document);

  /* =========================================================================
   * Site tree
   * ========================================================================= */
  const TREE = [
    { name: 'Ingeniux CMS', icon: 'folder', xid: 'x1', open: true, children: [
      { name: 'Central University', icon: 'folder', xid: 'x2', open: true, children: [
        { name: 'About', icon: 'folder', xid: 'x20', children: [
          { name: 'Mission & Values', icon: 'doc', xid: 'x31' },
          { name: 'Leadership', icon: 'doc', xid: 'x34' }
        ]},
        { name: 'Admissions', icon: 'folder', xid: 'x100', open: true, children: [
          { name: 'Undergraduate', icon: 'doc', xid: 'x107', sel: true },
          { name: 'Graduate', icon: 'doc', xid: 'x108' },
          { name: 'Tuition, Financial Aid and Scholarships', icon: 'doc', xid: 'x109' },
          { name: 'Visit Campus', icon: 'doc', xid: 'x112' }
        ]},
        { name: 'Academics', icon: 'folder', xid: 'x130', children: [
          { name: 'Colleges', icon: 'doc', xid: 'x140' },
          { name: 'Programs', icon: 'doc', xid: 'x141' }
        ]},
        { name: 'Student Life', icon: 'folder', xid: 'x150', children: [
          { name: 'Housing', icon: 'doc', xid: 'x160' },
          { name: 'Athletics', icon: 'doc', xid: 'x161' }
        ]},
        { name: 'News & Events', icon: 'folder', xid: 'x170', children: [
          { name: 'Press Releases', icon: 'doc', xid: 'x180' }
        ]}
      ]}
    ]}
  ];
  const caretSVG = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  const folderSVG = '<svg class="ic" viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  const docSVG = '<svg class="ic" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M7 3h7l5 5v13H7z M14 3v5h5"/></svg>';

  const treeEl = $('#tree');
  function buildTree(nodes, depth) {
    const frag = document.createDocumentFragment();
    nodes.forEach((n) => {
      const wrap = el('div', 'tnode');
      const row = el('div', 'trow');
      row.style.paddingLeft = (8 + depth * 18) + 'px';
      if (n.sel) row.setAttribute('aria-selected', 'true');
      const hasKids = n.children && n.children.length;

      const caret = el('span', 'tcaret' + (hasKids ? (n.open ? ' open' : '') : ' leaf'), caretSVG);
      row.appendChild(caret);
      const ic = el('span', 'ticon ' + (n.icon === 'doc' ? 'doc' : ''), n.icon === 'doc' ? docSVG : folderSVG);
      row.appendChild(ic);
      const lbl = el('span', 'tlabel'); lbl.textContent = n.name; row.appendChild(lbl);
      if (n.xid) { const x = el('span', 'tx'); x.textContent = n.xid; row.appendChild(x); }
      wrap.appendChild(row);

      let kids = null;
      if (hasKids) {
        kids = el('div', 'tchildren');
        kids.appendChild(buildTree(n.children, depth + 1));
        if (!n.open) kids.style.display = 'none';
        wrap.appendChild(kids);
      }
      row.addEventListener('click', () => {
        $$('.trow', treeEl).forEach((r) => r.removeAttribute('aria-selected'));
        row.setAttribute('aria-selected', 'true');
        revealRow(row);
        selectNode(n);
      });
      if (hasKids) {
        caret.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = kids.style.display !== 'none';
          kids.style.display = open ? 'none' : '';
          caret.classList.toggle('open', !open);
        });
      }
      frag.appendChild(wrap);
    });
    return frag;
  }
  treeEl.appendChild(buildTree(TREE, 0));

  /* Expand any collapsed ancestor groups so a freshly-selected row is visible
     (covers Go-To navigation and folder-content drill-in, not just direct clicks). */
  function revealRow(row) {
    const node = row.closest('.tnode');
    let kids = node && node.parentElement;
    while (kids) {
      if (kids.classList && kids.classList.contains('tchildren')) {
        kids.style.display = '';
        const parentRow = kids.parentElement.querySelector(':scope > .trow');
        const caret = parentRow && parentRow.querySelector('.tcaret');
        if (caret) caret.classList.add('open');
      }
      kids = kids.parentElement;
    }
  }

  function selectNode(n) {
    closeMenu();
    $('#wsTitle').textContent = n.name;
    const xb = $('#wsXid');
    if (n.xid) { xb.textContent = n.xid; xb.style.display = ''; } else { xb.style.display = 'none'; }

    state.folderMode = n.icon === 'folder';
    if (state.folderMode) {
      $('#folderTitle').textContent = n.name + ' — Folder Content';
      const list = $('#folderList');
      list.innerHTML = '';
      (n.children || []).forEach((c) => {
        const row = el('div', 'fl-row');
        const num = parseInt(String(c.xid || '').replace(/\D/g, ''), 10) || 0;
        const checkedIn = num % 4 !== 0;   // most items checked in; some checked out
        const marked = num % 3 === 0;      // a subset marked for publish
        const lead = (c.icon === 'doc' ? docSVG : folderSVG).replace('class="ic"', 'class="ic ' + (c.icon === 'doc' ? '' : 'folder') + '"');
        const xidBadge = c.xid ? '<span class="fl-xid">' + c.xid + '</span>' : '';
        const stat = (on, label) =>
          '<span class="fl-stat' + (on ? ' on' : '') + '">' +
            '<span class="fl-tick"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-11"/></svg></span>' +
            '<span class="lbl">' + label + '</span>' +
          '</span>';
        row.innerHTML =
          lead +
          '<span class="fl-main"><span class="fl-name">' + c.name + '</span></span>' +
          '<span class="fl-spacer"></span>' +
          '<span class="fl-status">' + xidBadge + stat(checkedIn, 'Checked in') + stat(marked, 'Marked for publish') + '</span>';
        row.addEventListener('click', () => {
          const target = findRowByName(c.name);
          if (target) target.click();
        });
        list.appendChild(row);
      });
      $('#wsStatus') && ($('#wsStatus').innerHTML = '<span class="dot" style="background:oklch(0.7 0.02 260);box-shadow:none"></span>' + ((n.children || []).length) + ' items');
    } else {
      $('#wsStatus') && ($('#wsStatus').innerHTML = '<span class="dot"></span>Checked out to you');
    }
    state.toolList = state.folderMode ? FOLDER_TOOLS : CONTENT_TOOLS;
    const defaultTool = state.folderMode ? 'Folder Content' : 'Edit';
    // persist current tool selection if it still exists in the new tool list
    const currentToolValid = state.toolList.some((t) => t.label === state.tool);
    state.tool = currentToolValid ? state.tool : defaultTool;
    renderToolBar();
    setTool(state.tool);
  }
  function findRowByName(name) {
    return $$('.trow', treeEl).find((r) => {
      const l = r.querySelector('.tlabel');
      return l && l.textContent === name;
    });
  }

  /* =========================================================================
   * Options panel (publishing target + indicator checkboxes)
   * ========================================================================= */
  function optionsMenu() {
    const col = {
      items: [
        { type: 'checkbox', stateKey: 'optPT',   label: 'Indicate publishing target roots' },
        { type: 'checkbox', stateKey: 'optRR',   label: 'Indicate region roots' },
        { type: 'checkbox', stateKey: 'optDITA', label: 'Indicate DITA content' }
      ]
    };
    return [col];
  }

  /* =========================================================================
   * Reusable inline dropdown (pill)
   * ========================================================================= */
  let openDD = null;
  function closeDD() {
    if (!openDD) return;
    openDD.panel.remove();
    openDD.dd.classList.remove('open');
    openDD = null;
  }
  function makeDropdown({ label, value, options, onChange, fill }) {
    const dd = el('div', 'dd');
    if (label) dd.appendChild(el('div', 'dd-label', label));
    const trig = el('div', 'dd-trigger');
    if (fill) trig.style.background = 'var(--card-solid)';
    const lbl = el('span'); lbl.textContent = (options.find((o) => o.value === value) || options[0]).label;
    trig.appendChild(lbl);
    trig.appendChild(el('span', 'chev', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'));
    dd.appendChild(trig);
    const panel = el('div', 'dd-panel');
    options.forEach((o) => {
      const opt = el('div', 'dd-opt' + (o.value === value ? ' sel' : ''));
      opt.textContent = o.label;
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        lbl.textContent = o.label;
        $$('.dd-opt', panel).forEach((x) => x.classList.toggle('sel', x === opt));
        closeDD();
        if (onChange) onChange(o.value);
      });
      panel.appendChild(opt);
    });
    function placePanel() {
      const r = trig.getBoundingClientRect();
      panel.style.minWidth = r.width + 'px';
      panel.style.left = '0px'; panel.style.top = '0px';
      layer.appendChild(panel);
      const ph = panel.offsetHeight;
      const pw = panel.offsetWidth;
      let top = r.bottom + 6;
      if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - 6 - ph);
      let left = r.left;
      if (left + pw > window.innerWidth - 8) left = window.innerWidth - 8 - pw;
      panel.style.left = Math.max(8, left) + 'px';
      panel.style.top = top + 'px';
    }
    trig.addEventListener('click', (e) => {
      e.stopPropagation();
      if (openDD && openDD.dd === dd) { closeDD(); return; }
      closeDD();
      dd.classList.add('open');
      openDD = { dd: dd, panel: panel };
      placePanel();
    });
    return dd;
  }

  /* =========================================================================
   * Megamenu engine
   * ========================================================================= */
  const layer = $('#popover-layer');
  let openKey = null;
  let mmEl = null;
  let openBtn = null;
  let hoverTimer = null, closeTimer = null;
  const HOVER_OPEN = 120, CLOSE_GRACE = 250, FLASH = 167;
  function triggerFor(key) { return $('[data-menu="' + key + '"]'); }
  /* Big mega menus run in two modes (toggled from Tweaks):
   *   'fullwidth' (default) — span the containing toolbar's full width, open on hover w/ handoff,
   *                           close on mouse-leave (the classic mega-menu behavior)
   *   'popover'             — pop up under the trigger like a mini megamenu: click to open,
   *                           click-away (or re-click) to close, never on leave; left-justified
   *                           below the access point, flipping right-justified if it would overflow.
   * Legacy values 'hover'/'click' map to 'fullwidth'/'popover'. */
  function bigMenuMode() { const v = document.documentElement.getAttribute('data-bigmenu'); return (v === 'popover' || v === 'click') ? 'popover' : 'fullwidth'; }
  function bigMenuClickMode() { return bigMenuMode() === 'popover'; }
  function isRailLayout() { return document.documentElement.getAttribute('data-layout') === 'rail'; }
  /* In rail layout the tool menus live in the rail box and behave like click popovers. */
  function popoverBehavior() { return bigMenuClickMode() || isRailLayout(); }
  /* Fly a menu out to the RIGHT of a rail trigger: top-aligned with the trigger, flipping to
     bottom-aligned when there's no room below, and to the left when there's no room to the right. */
  function positionRailFlyout(m, btn) {
    m.style.width = '';
    const bt = btn.getBoundingClientRect();
    const gap = 6, margin = 12;
    const w = m.offsetWidth, h = m.offsetHeight;
    let left = bt.right + gap;
    if (left + w > window.innerWidth - margin) left = bt.left - gap - w;
    left = Math.max(margin, left);
    let top = bt.top;
    if (top + h > window.innerHeight - margin) top = bt.bottom - h;
    top = Math.max(margin, top);
    m.style.left = left + 'px';
    m.style.top = top + 'px';
  }
  /* central positioning entry — rail flyout for rail-box triggers, else the menu's own rule */
  function positionMenu(menu, m, btn) {
    if (isRailLayout() && btn && btn.closest('#toolTabsRail')) positionRailFlyout(m, btn);
    else menu.position(m, btn);
  }

  /* ---------------------------------------------------------------------------
   * Menu type hierarchy
   *   MegaMenu (base) ......... shared build / position / lifecycle hooks
   *     ├─ ClickMenu ........... single column, click-to-open, right-aligned, compact
   *     └─ HoverMenu ........... multi-column panel, hover-to-open w/ handoff, refreshable
   *          └─ WizardMenu .... wide, workspace-anchored, custom body (Publish / Preview)
   * One instance per menu key lives in MENUS; the engine below stays generic so the
   * two kinds can keep diverging without growing more `if (key === ...)` ladders.
   * ------------------------------------------------------------------------- */
  class MegaMenu {
    constructor(key, opts = {}) { this.key = key; this.opts = opts; }
    get sizeClass() { return this.opts.sizeClass || ''; }
    get refreshable() { return false; }
    get dismissOnLeave() { return true; }
    /* content node placed inside the .mm shell */
    buildInner() {
      return this.opts.content
        ? this.opts.content()
        : buildColumns(this.opts.build(), this.opts.maxPerRow || 99);
    }
    buildBody() { return this.buildInner(); }      // no wrapper by default
    refresh() {}
    /* left-aligned, dropped below the trigger */
    /* prefer centered under the trigger; fall back to right-aligned if centered would clip */
    position(m, btn) {
      const bt = btn.getBoundingClientRect();
      const w = m.offsetWidth;
      const margin = 12;
      const center = bt.left + bt.width / 2 - w / 2;
      let left;
      if (center >= margin && center + w <= window.innerWidth - margin) {
        left = center;                                   // centered fits
      } else {
        left = Math.max(margin, Math.min(bt.right - w, window.innerWidth - w - margin)); // right-align
      }
      m.style.left = left + 'px';
      m.style.top = (bt.bottom + 6) + 'px';
    }
    /* trigger wiring — click toggles */
    bind(btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (openKey === this.key) { closeMenu(); return; }
        if (PW.running && openKey === 'publish' && this.key !== 'publish') return;
        openMenu(this.key, btn);
      });
    }
  }

  class ClickMenu extends MegaMenu {
    get sizeClass() { return 'mm-sm'; }
    get dismissOnLeave() { return false; }          // mini megamenus stay open until a click
    /* align to the trigger — right edge by default, left edge when opts.align === 'left' */
    position(m, btn) {
      const bt = btn.getBoundingClientRect();
      const w = m.offsetWidth;
      let left = this.opts.align === 'left' ? bt.left : bt.right - w;
      left = Math.max(10, Math.min(left, window.innerWidth - w - 12));
      m.style.left = left + 'px';
      m.style.top = (bt.bottom + 6) + 'px';
    }
  }

  class HoverMenu extends MegaMenu {
    get refreshable() { return this.opts.refreshable === true; }
    /* in popover/rail mode, behave like a mini megamenu: stay open until a click dismisses it */
    get dismissOnLeave() { return popoverBehavior() ? false : true; }
    /* positioning depends on the mode */
    position(m, btn) {
      if (bigMenuMode() === 'fullwidth') {
        /* span the full width of the toolbar that contains the trigger */
        const bar = btn.closest('.ws-toolbar') || btn.closest('.mm-toolbar');
        if (bar) {
          /* apply synchronously, then re-apply on the next frame so a measurement
             taken mid-reflow (stale/narrow width) is corrected once layout settles */
          const apply = () => {
            const r = bar.getBoundingClientRect();
            const inset = 0;   // flush full-width across the toolbar — no side gaps
            m.style.left = (r.left + inset) + 'px';
            m.style.width = (r.width - inset * 2) + 'px';
            m.style.top = r.bottom + 'px';   // flush to the toolbar — no gap (unlike the popover)
          };
          apply();
          requestAnimationFrame(apply);
          return;
        }
        m.style.width = '';
        super.position(m, btn);
        return;
      }
      /* popover: left-justified under the trigger; right-justified if it would overflow */
      m.style.width = '';
      const bt = btn.getBoundingClientRect();
      const w = m.offsetWidth;
      const margin = 12;
      let left = bt.left;                                   // left-justified below the access point
      if (left + w > window.innerWidth - margin) left = bt.right - w;  // no room → right-justify
      left = Math.max(margin, Math.min(left, window.innerWidth - w - margin));
      m.style.left = left + 'px';
      m.style.top = (bt.bottom + 6) + 'px';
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
          /* click mode — trigger toggles, exactly like a mini megamenu */
          if (openKey === key) { closeMenu(); return; }
          openMenu(key, btn);
          return;
        }
        /* hover mode — click opens (or no-ops if already open); a panel access point never dismisses its panel */
        if (openKey === key) return;
        openMenu(key, btn);
      });
      btn.addEventListener('mouseenter', () => {
        if (popoverBehavior()) return;          // click/rail: hover never opens or hands off
        if (PW.running && openKey === 'publish' && key !== 'publish') return;
        clearTimeout(closeTimer);
        if (openKey && openKey !== key && openKey !== 'tools') { openMenu(key, btn); return; }
        if (!openKey) { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => openMenu(key, btn), HOVER_OPEN); }
      });
      btn.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
    }
  }

  class WizardMenu extends HoverMenu {
    buildBody() { return this.buildInner(); }      // custom panel — no mm-body, no refresh
    get refreshable() { return false; }
    /* positioning follows HoverMenu: spans the toolbar in fullwidth mode, left-justified
       popover otherwise — so the wizard obeys the same bigMenu tweak as the other megamenus. */
  }

  /* registry — one instance per key (ph:* placeholders are created on demand) */
  const MENUS = {};
  function defineMenu(menu) { MENUS[menu.key] = menu; return menu; }
  function menuFor(key) {
    if (MENUS[key]) return MENUS[key];
    if (key && key.indexOf('ph:') === 0) {
      const label = key.slice(3);
      return defineMenu(new HoverMenu(key, { content: () => buildPlaceholder(label) }));
    }
    return null;
  }

  // single-column click menus
  defineMenu(new ClickMenu('checkin', { build: checkinMenu }));
  defineMenu(new ClickMenu('assign',  { build: assignMenu }));
  defineMenu(new ClickMenu('user',    { build: userMenu }));
  defineMenu(new ClickMenu('launch',  { build: launchMenu }));
  defineMenu(new ClickMenu('options', { build: optionsMenu, align: 'left' }));
  // hover panels
  defineMenu(new HoverMenu('view',    { build: viewMenu,    refreshable: true }));
  defineMenu(new HoverMenu('previewView', { build: previewViewMenu, refreshable: true }));
  defineMenu(new HoverMenu('new',     { build: newMenu,     refreshable: true }));
  defineMenu(new HoverMenu('actions', { build: actionsMenu, maxPerRow: 3, refreshable: true }));
  defineMenu(new HoverMenu('tools',   { build: toolsMenu }));
  // wide wizard panels
  defineMenu(new WizardMenu('publish',         { content: buildPublish,         sizeClass: 'mm-wide' }));
  defineMenu(new WizardMenu('previewSettings', { content: buildPreviewSettings, sizeClass: 'mm-ps-wide' }));

  function clearTimers() {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
  }
  function scheduleClose() {
    if (PW.running) return;            // publish wizard holds itself open
    if (openDD) return;               // an inline dropdown is open — user is mid-interaction
    const menu = openKey && MENUS[openKey];
    if (menu && !menu.dismissOnLeave) return;   // mini megamenus only close on click
    clearTimeout(closeTimer);
    closeTimer = setTimeout(closeMenu, CLOSE_GRACE);
  }
  function closeMenu() {
    clearTimers();
    closeDD();
    if (mmEl) { mmEl.remove(); mmEl = null; }
    openKey = null;
    $$('[data-menu]').forEach((b) => b.classList.remove('tool-open'));
  }

  /* Equal-width columns for the large multi-column megamenus: measure the widest
     column by its natural content, then lock every column to that width. This keeps
     the two rows of a double-decker (maxPerRow) menu aligned with each other. Scoped
     to the big hover panels — mini click menus (single column) and the fixed-width
     wizards (Publish / Preview Settings) opt out. */
  function equalizeMenuColumns(m) {
    if (!m || m.classList.contains('mm-sm') || m.classList.contains('mm-wide') || m.classList.contains('mm-ps-wide')) return;
    const cols = m.querySelectorAll('.mm-col');
    if (cols.length < 2) return;
    cols.forEach((c) => { c.style.width = ''; });                       // restore natural width to measure
    let max = 0;
    cols.forEach((c) => { max = Math.max(max, c.getBoundingClientRect().width); });
    if (max > 0) cols.forEach((c) => { c.style.width = max + 'px'; });  // lock every column to the widest
  }

  function openMenu(key, btn) {
    if (openKey === key) return;
    const menu = menuFor(key);
    if (!menu) return;
    if (mmEl) { mmEl.remove(); mmEl = null; }
    clearTimers();
    openKey = key;
    openBtn = btn;
    $$('[data-menu]').forEach((b) => b.classList.remove('tool-open'));  // clear any prior trigger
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
  function refreshOpenMenu() {
    if (!openKey) return;
    const menu = MENUS[openKey];
    if (!menu || !menu.refreshable) return;
    // the View menu's middle column (Form / In Context Options) shows & hides as the
    // edit mode changes — animate that column open/closed instead of an instant swap
    if (openKey === 'view' && state.viewMode !== lastViewMode) {
      animateViewModeChange(menu);
      lastViewMode = state.viewMode;
      return;
    }
    plainRefresh(menu);
  }

  /* Animate the View menu's middle column (167ms ease-out width + fade). Columns are
     laid out [Edit Modes, (middle?), Other Options]; the middle one is present only in
     Form / In Context modes. */
  const MID_MS = 167;
  function viewColEls() {
    const b = mmEl && (mmEl.querySelector('.mm-body') || mmEl);
    return b ? Array.from(b.querySelectorAll('.mm-col')) : [];
  }
  function middleCol(cols) { return cols.length >= 3 ? cols[1] : null; }   // middle slot
  /* Wrap a column in an overflow-hidden clip so we can animate the CLIP's width
     while the inner column keeps its fixed (equalized) width — text never reflows. */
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
    clip.style.width = fromW + 'px'; clip.style.opacity = fromOp;
    clip.getBoundingClientRect();                                          // commit start frame
    clip.style.transition = 'width ' + MID_MS + 'ms ease-out, opacity ' + MID_MS + 'ms ease-out';
    requestAnimationFrame(() => { clip.style.width = toW + 'px'; clip.style.opacity = toOp; });
    setTimeout(() => { if (done) done(); }, MID_MS + 30);
  }
  function animateViewModeChange(menu) {
    const oldMid = middleCol(viewColEls());
    const oldW = oldMid ? oldMid.getBoundingClientRect().width : 0;
    const newHasMid = state.viewMode === 'Form Mode' || state.viewMode === 'In Context Mode';

    if (oldMid && !newHasMid) {
      // reflect the new radio selection immediately, before the collapse animation plays
      mmEl.querySelectorAll('.radio-row').forEach((r) => r.classList.toggle('sel', r.textContent.trim() === state.viewMode));
      // hide: clip the existing middle column, collapse the clip, then rebuild without it
      const clip = clipWrap(oldMid);
      animateClip(clip, oldW, 0, '1', '0', () => { if (openKey === 'view' && mmEl) plainRefresh(menu); });
      return;
    }
    // show (or content swap): rebuild, clip the new middle column, reveal the clip open
    plainRefresh(menu);
    const newMid = middleCol(viewColEls());
    if (!newMid) return;
    const toW = newMid.getBoundingClientRect().width;   // equalized width — inner col stays this wide
    const clip = clipWrap(newMid);
    animateClip(clip, oldW, toW, oldW > 0 ? '0.4' : '0', '1', () => { if (clip.isConnected) clipUnwrap(clip); });
  }

  /* ----- menu builders ----- */
  function buildColumns(cols, maxPerRow) {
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
  function buildColumn(col) {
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
  function buildItem(item) {
    if (item.type === 'delimiter') return el('div', 'mm-rule mm-rule-inline');
    const row = el('div', 'mm-row');

    if (item.type === 'radio') {                     // HIG radio group — indicator on the left
      row.classList.add('radio-row');
      if (state[item.stateKey] === item.value) row.classList.add('sel');
      row.appendChild(el('span', 'mm-radio'));
      const rlbl = el('span'); rlbl.textContent = item.label; row.appendChild(rlbl);
      row.addEventListener('click', () => { state[item.stateKey] = item.value; refreshOpenMenu(); });
      return row;
    }

    if (item.type === 'choice') {                    // selectable pill row (e.g. form factors)
      row.classList.add('choice-row');
      if (state[item.stateKey] === item.value) row.classList.add('sel');
      const clbl = el('span'); clbl.textContent = item.label; row.appendChild(clbl);
      row.addEventListener('click', () => { state[item.stateKey] = item.value; refreshOpenMenu(); });
      return row;
    }

    if (item.icon) row.insertAdjacentHTML('beforeend', icon(item.icon, 22));
    const lbl = el('span'); lbl.textContent = item.label; row.appendChild(lbl);

    if (item.type === 'checkbox') {                  // Apple switch on the right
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
      row.addEventListener('click', () => setTool(item.label));
    } else { // command
      row.addEventListener('click', () => {
        row.classList.add('flash');
        if (item.onClick) item.onClick();
        setTimeout(closeMenu, FLASH);
      });
    }
    return row;
  }

  /* ----- menu configs ----- */
  function previewViewMenu() {
    return [
      { header: 'Form Factors', items: [
        { type: 'radio', stateKey: 'previewDevice', value: 'desktop', label: 'Desktop' },
        { type: 'radio', stateKey: 'previewDevice', value: 'tablet',  label: 'Tablet' },
        { type: 'radio', stateKey: 'previewDevice', value: 'mobile',  label: 'Mobile' }
      ]},
      { header: 'Preview', items: [
        { type: 'command', icon: 'extlink', label: 'View in New Browser Window' }
      ]}
    ];
  }
  function viewMenu() {
    const cols = [{
      header: 'Edit Modes',
      items: [
        { type: 'radio', stateKey: 'viewMode', value: 'Index Mode', label: 'Index Mode' },
        { type: 'radio', stateKey: 'viewMode', value: 'Form Mode', label: 'Form Mode' },
        { type: 'radio', stateKey: 'viewMode', value: 'In Context Mode', label: 'In Context Mode' }
      ]
    }];
    if (state.viewMode === 'Form Mode') {
      cols.push({ header: 'Form Options', items: [{ type: 'checkbox', stateKey: 'showFormIndex', label: 'Show Index' }] });
    } else if (state.viewMode === 'In Context Mode') {
      cols.push({ header: 'In Context Options', items: [
        { type: 'checkbox', stateKey: 'showInContextIndex', label: 'Show Index' },
        { type: 'command', icon: 'adjust', label: 'Preview Options' }
      ]});
    }
    cols.push({ header: 'Other Options', items: [{ type: 'checkbox', stateKey: 'showPath', label: 'Show Path' }] });
    return cols;
  }
  function newMenu() {
    return [
      { header: 'Content', items: [
        { type: 'command', icon: 'file', label: 'Page' },
        { type: 'command', icon: 'atom', label: 'Component' }
      ]},
      { header: 'Other', items: [
        { type: 'command', icon: 'folder', label: 'Folder' },
        { type: 'command', icon: 'map', label: 'DITA Alias' }
      ]}
    ];
  }
  function checkinMenu() {
    return [{ header: 'Check In', items: [
      { type: 'command', icon: 'doc-in', label: 'Check In' },
      { type: 'command', icon: 'rotate', label: 'Undo Checkout' },
      { type: 'command', icon: 'history', label: 'Rollback' }
    ]}];
  }
  function assignMenu() {
    return [{ header: 'Assign To', items: [
      { type: 'command', icon: 'user-circle', label: 'Me' },
      { type: 'command', icon: 'user', label: 'User...' },
      { type: 'command', icon: 'users', label: 'Group...' }
    ]}];
  }
  function userMenu() {
    return [{ items: [
      { type: 'command', icon: 'user-circle', label: 'My Profile' },
      { type: 'command', icon: 'gear', label: 'Preferences' },
      { type: 'delimiter' },
      { type: 'command', icon: 'logout', label: 'Sign Out' }
    ]}];
  }
  function launchMenu() {
    return [{ header: 'Launch in Browser', items: [
      { type: 'command', icon: 'extlink', label: 'Site in Staging' },
      { type: 'command', icon: 'extlink', label: 'Site in Production' }
    ]}];
  }

  function buildPreviewSettings() {
    const wrap = el('div');
    const cols = el('div', 'mm-cols');

    // Col 1: Environment
    const c1 = el('div', 'mm-col ps-col');
    c1.appendChild(el('div', 'mm-header', 'Environment'));
    c1.appendChild(makeDropdown({
      label: 'Site', value: state.psEnvSite,
      options: [{ value: 'default', label: 'Default' }, { value: 'staging', label: 'Staging' }, { value: 'production', label: 'Production' }],
      onChange: (v) => { state.psEnvSite = v; }
    }));
    c1.appendChild(makeDropdown({
      label: 'Device', value: state.psEnvDevice,
      options: [{ value: 'desktop', label: 'Desktop' }, { value: 'tablet', label: 'Tablet' }, { value: 'mobile', label: 'Mobile' }],
      onChange: (v) => { state.psEnvDevice = v; }
    }));
    cols.appendChild(c1);

    // Col 2: Request URL With…
    const c2 = el('div', 'mm-col ps-col');
    c2.appendChild(el('div', 'mm-header', 'Request URL With…'));
    ['Query strings', 'POST data', 'Server variables', 'Cookies'].forEach((lbl) => {
      const f = el('div', 'ps-field');
      f.appendChild(el('div', 'ps-field-label', lbl));
      const inp = document.createElement('input');
      inp.type = 'text'; inp.className = 'ps-inp';
      f.appendChild(inp);
      c2.appendChild(f);
    });
    const cbCookies = el('div', 'mm-row' + (state.psIncludeCookies ? ' on' : ''));
    cbCookies.innerHTML = '<span style="flex:1">Include browser cookies</span><span class="aswitch"></span>';
    cbCookies.addEventListener('click', () => { state.psIncludeCookies = !state.psIncludeCookies; cbCookies.classList.toggle('on', state.psIncludeCookies); });
    c2.appendChild(cbCookies);
    cols.appendChild(c2);

    // Col 3: Preview Settings
    const c3 = el('div', 'mm-col ps-col');
    c3.appendChild(el('div', 'mm-header', 'Preview Settings'));
    c3.appendChild(makeDropdown({
      label: 'Options', value: state.psOptions,
      options: [{ value: 'default', label: 'Default' }, { value: 'custom', label: 'Custom' }],
      onChange: (v) => { state.psOptions = v; }
    }));
    const cbPages = el('div', 'mm-row' + (state.psShowAllPages ? ' on' : ''));
    cbPages.innerHTML = '<span style="flex:1">Show all pages</span><span class="aswitch"></span>';
    cbPages.addEventListener('click', () => { state.psShowAllPages = !state.psShowAllPages; cbPages.classList.toggle('on', state.psShowAllPages); });
    c3.appendChild(cbPages);
    cols.appendChild(c3);

    wrap.appendChild(cols);
    return wrap;
  }

  function actionsMenu() {
    const cols = [];
    // "Page" actions belong to the Edit tool only — the Preview tool's Actions menu omits them
    if (state.tool !== 'Preview') {
      cols.push({ header: 'Page', items: [
        { type: 'command', icon: 'save', label: 'Save' },
        { type: 'command', icon: 'rename', label: 'Rename...' },
        { type: 'command', icon: 'trash', label: 'Delete' }
      ]});
    }
    cols.push(
      { header: 'Assign To', items: [
        { type: 'command', icon: 'user-circle', label: 'Me' },
        { type: 'command', icon: 'user', label: 'User...' },
        { type: 'command', icon: 'users', label: 'Group...' }
      ]},
      { header: 'Workflow', items: [
        { type: 'command', icon: 'route', label: 'Advance' },
        { type: 'command', icon: 'trash', label: 'Remove from Workflow' },
        { type: 'command', icon: 'calendar', label: 'Show Workflow History' }
      ]},
      { header: 'Check-in State', items: [
        { type: 'command', icon: 'doc-in', label: 'Check In' },
        { type: 'command', icon: 'rotate', label: 'Undo Checkout' },
        { type: 'command', icon: 'history', label: 'Rollback' }
      ]},
      { header: 'Mark for Publish', items: [
        { type: 'command', label: 'This page' },
        { type: 'command', label: 'This page & its children' },
        { type: 'delimiter' },
        { type: 'command', label: 'Unmark this page' },
        { type: 'command', label: 'Unmark this page & its children' }
      ]},
      { header: 'Publish',
        items: [
          { type: 'command', label: 'Publish this page' },
          { type: 'command', label: 'Publish this page & its children' },
          { type: 'command', label: 'Publish site' }
        ]
      }
    );
    return cols;
  }

  /* ----- trigger wiring (the menu instance decides hover vs click) ----- */
  function bindMenuButton(btn) {
    if (!btn) return;
    const menu = menuFor(btn.getAttribute('data-menu'));
    if (menu) menu.bind(btn);
  }
  bindMenuButton($('[data-menu="assign"]'));
  bindMenuButton($('[data-menu="user"]'));
  bindMenuButton($('[data-menu="launch"]'));
  bindMenuButton($('#optionsRow'));
  const mmToolbar = document.querySelector('.mm-toolbar');
  if (mmToolbar) {
    mmToolbar.addEventListener('mouseleave', scheduleClose);
    mmToolbar.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  }
  document.addEventListener('pointerdown', (e) => {
    if (!openKey) return;
    if (!(e.target instanceof Element)) { closeMenu(); return; }
    if (e.target.closest('#tools') || e.target.closest('.mm') || e.target.closest('.ct-wrap') || e.target.closest('.dd-panel') || e.target.closest('[data-menu]')) return;
    closeMenu();
    /* A click-away only dismisses the menu \u2014 swallow the click it generates so it
       does not also activate whatever was under the cursor. */
    const swallow = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      document.removeEventListener('click', swallow, true);
    };
    document.addEventListener('click', swallow, true);
    setTimeout(() => document.removeEventListener('click', swallow, true), 400);
  });
  document.addEventListener('pointerdown', (e) => {
    if (!openDD) return;
    if (!(e.target instanceof Element)) { closeDD(); return; }
    if (e.target.closest('.dd-panel') || e.target.closest('.dd-trigger')) return;
    closeDD();
  });
  window.addEventListener('resize', () => { closeDD(); if (openKey && mmEl && openBtn) { const mn = menuFor(openKey); if (mn) positionMenu(mn, mmEl, openBtn); } });
  window.addEventListener('scroll', () => closeDD(), true);

  /* =========================================================================
   * Icon actions: Refresh / Save / Search
   * ========================================================================= */
  $('[data-icon="refresh"]').addEventListener('click', function () {
    this.classList.toggle('active');
  });
  // Check in — a plain command action (no dropdown); flashes the press color on click
  (function () {
    const ci = $('#ctCheckin');
    if (!ci) return;
    ci.addEventListener('click', () => {
      ci.classList.add('flash');
      setTimeout(() => ci.classList.remove('flash'), 167);
    });
  })();
  $('[data-icon="save"]').addEventListener('click', function () {
    this.classList.toggle('active');
    $('#reviewGroup').classList.toggle('hidden', !this.classList.contains('active'));
  });
  $('[data-icon="search"]').addEventListener('click', function () {
    this.classList.toggle('active');
    state.showSiteScope = this.classList.contains('active');
    // reflect immediately if the wizard is open
    const siteBtn = $('#pwScopeSite');
    if (siteBtn) siteBtn.hidden = !state.showSiteScope;
  });

  /* =========================================================================
   * Guided Publish Now wizard
   * ========================================================================= */
  const PW = { running: false, done: false, gen: 0, scope: 'page', target: 'production', completed: [] };
  const STEPS = [
    { id: 'check-in', title: 'Check In' },
    { id: 'mark', title: 'Mark for Publish' },
    { id: 'publish', title: 'Publish Marked Pages' }
  ];
  const PENDING_MS = 2380, REVEAL_MS = 210;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function waitText(id, scope, t) {
    if (id === 'check-in') return scope === 'site' ? 'Every page in the site will be checked in.' : scope === 'descendants' ? 'This page and its children will be checked in.' : 'This page will be checked in.';
    if (id === 'mark') return scope === 'site' ? 'Every page in the site will be marked for publish.' : scope === 'descendants' ? 'This page and its children will be marked for publish.' : 'This page will be marked for publish.';
    return scope === 'site' ? 'Every page in the site will publish to ' + targetLabel(t) + '.' : 'All marked pages will publish to ' + targetLabel(t) + '.';
  }
  function pendText(id, scope, t) {
    if (id === 'check-in') return scope === 'site' ? 'Checking in every page in the site.' : scope === 'descendants' ? 'Checking in this page and its children.' : 'Checking in this page.';
    if (id === 'mark') return scope === 'site' ? 'Marking every page in the site for publish.' : scope === 'descendants' ? 'Marking this page and its children for publish.' : 'Marking this page for publish.';
    return scope === 'site' ? 'Publishing every page in the site to ' + targetLabel(t) + '.' : 'Publishing all marked pages to ' + targetLabel(t) + '.';
  }
  function doneText(id, scope, t) {
    if (id === 'check-in') return scope === 'site' ? 'Every page in the site is checked in.' : scope === 'descendants' ? 'This page and its children are checked in.' : 'This page is checked in.';
    if (id === 'mark') return scope === 'site' ? 'Every page in the site is marked.' : scope === 'descendants' ? 'This page and its children are marked.' : 'This page is marked.';
    return scope === 'site' ? 'Every page in the site was published to ' + targetLabel(t) + '.' : 'All marked pages were published to ' + targetLabel(t) + '.';
  }

  function buildPublish() {
    const pw = el('div', 'pw');
    pw.appendChild(el('div', 'pw-title', 'Publish Now'));

    const controls = el('div', 'pw-controls');

    // scope picker
    const scopeCtl = el('div', 'pw-ctl');
    scopeCtl.appendChild(el('div', 'cap', 'Choose Check-in Scope'));
    const scope = el('div', 'pw-scope');
    const scopes = [['page', 'This Page'], ['descendants', 'Page & Children'], ['site', 'Site']];
    scopes.forEach(([val, label]) => {
      const b = el('button'); b.textContent = label;
      if (val === PW.scope) b.setAttribute('aria-selected', 'true');
      if (val === 'site') { b.id = 'pwScopeSite'; b.hidden = !state.showSiteScope; }
      b.addEventListener('click', () => {
        if (PW.running || PW.done) return;
        PW.scope = val;
        $$('button', scope).forEach((x) => x.setAttribute('aria-selected', x === b));
        refreshPwIdleText();
      });
      scope.appendChild(b);
    });
    scopeCtl.appendChild(scope);
    controls.appendChild(scopeCtl);

    // target picker
    const targetCtl = el('div', 'pw-ctl');
    targetCtl.appendChild(el('div', 'cap', 'Choose Publishing Target'));
    PW.target = state.optTarget;
    const dd = makeDropdown({ value: PW.target, options: TARGETS, fill: true, onChange: (v) => { PW.target = v; refreshPwIdleText(); } });
    dd.style.minWidth = '230px';
    targetCtl.appendChild(dd);
    controls.appendChild(targetCtl);

    // start button
    const startBtn = el('button', 'pw-start'); startBtn.textContent = 'Start';
    startBtn.addEventListener('click', () => {
      if (startBtn.textContent === 'Clear Results') { resetPublish(); return; }
      runPublish();
    });
    controls.appendChild(startBtn);
    pw.appendChild(controls);

    // steps
    const wrap = el('div', 'pw-steps-wrap');
    const inner = el('div', 'pw-steps-inner');
    const hr = el('div', 'pw-hr');
    const steps = el('div', 'pw-steps');
    STEPS.forEach((s, i) => steps.appendChild(buildStepCard(s, i)));
    const trackFill = el('div', 'pw-track-fill');
    inner.appendChild(hr);
    inner.appendChild(trackFill);
    inner.appendChild(steps);
    wrap.appendChild(inner);
    pw.appendChild(wrap);

    pw._startBtn = startBtn;
    pw._wrap = wrap;
    pw._trackFill = trackFill;
    pw._scopeEl = scope;
    pw._dd = dd;
    mmPub = pw;

    // if reopened in a completed state, restore it
    if (PW.done) restoreCompleted(pw);
    return pw;
  }
  let mmPub = null;

  function buildStepCard(s, i) {
    const card = el('div', 'pw-step idle');
    card.dataset.step = s.id;
    const badge = el('div', 'pw-badge'); badge.textContent = String(i + 1);
    card.appendChild(badge);
    card.appendChild(el('div', 'pw-step-title', s.title));
    const status = el('div', 'pw-status');
    status.innerHTML = '<span class="stxt">' + waitText(s.id, PW.scope, PW.target) + '</span>';
    card.appendChild(status);
    card._badge = badge; card._status = status;
    return card;
  }

  // keep the not-yet-started step cards' idle text in sync when scope/target change
  function refreshPwIdleText() {
    if (!mmPub || PW.running || PW.done) return;
    $$('.pw-step', mmPub).forEach((card) => {
      const stxt = card._status && card._status.querySelector('.stxt');
      if (stxt) stxt.textContent = waitText(card.dataset.step, PW.scope, PW.target);
    });
  }

  function setStep(card, mode) {
    const id = card.dataset.step;
    const badge = card._badge, status = card._status;
    card.classList.toggle('active', mode === 'pending');
    if (mode === 'pending') {
      card.classList.add('active'); card.classList.remove('complete');
      badge.className = 'pw-badge pending'; badge.innerHTML = '<span class="pw-spin"></span>';
      status.className = 'pw-status';
      status.innerHTML = '<span class="stxt">' + pendText(id, PW.scope, PW.target) + '</span>';
    } else if (mode === 'done') {
      card.classList.remove('active'); card.classList.add('complete');
      badge.className = 'pw-badge done'; badge.innerHTML = '<svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:#fff;stroke-width:3;fill:none"><path d="M5 12l5 5 9-11"/></svg>';
      status.className = 'pw-status done';
      status.innerHTML = '<span class="stxt">' + doneText(id, PW.scope, PW.target) + '</span>';
      if (id === 'publish') {
        const link = el('span', 'pw-details', 'View publish details');
        status.querySelector('.stxt').appendChild(link);
      }
    }
  }

  async function runPublish() {
    if (PW.running || PW.done || !mmPub) return;
    PW.running = true;
    const g = PW.gen;
    const startBtn = mmPub._startBtn;
    startBtn.disabled = true;
    mmPub._scopeEl.style.pointerEvents = 'none';
    mmPub._dd.style.pointerEvents = 'none';
    $$('[data-menu]').forEach((b) => { if (b.getAttribute('data-menu') !== 'publish') b.style.opacity = '.45'; });

    mmPub._wrap.classList.add('show');
    await sleep(REVEAL_MS);
    if (PW.gen !== g) return;

    const cards = $$('.pw-step', mmPub);
    for (let i = 0; i < cards.length; i++) {
      setStep(cards[i], 'pending');
      await sleep(PENDING_MS);
      if (PW.gen !== g) return;
      setStep(cards[i], 'done');
      PW.completed.push(STEPS[i].id);
      if (mmPub && mmPub._trackFill) {
        const pcts = ['0%', 'calc(100% / 3)', 'calc(100% * 2 / 3)'];
        mmPub._trackFill.style.width = pcts[Math.min(i + 1, 2)];
      }
      await sleep(220);
      if (PW.gen !== g) return;
    }
    PW.running = false;
    PW.done = true;
    $$('[data-menu]').forEach((b) => { b.style.opacity = ''; });
    startBtn.disabled = false;
    startBtn.textContent = 'Clear Results';
  }

  function restoreCompleted(pw) {
    pw._wrap.classList.add('show');
    $$('.pw-step', pw).forEach((card) => setStep(card, 'done'));
    if (pw._trackFill) pw._trackFill.style.width = 'calc(100% * 2 / 3)';
    pw._startBtn.textContent = 'Clear Results';
    pw._scopeEl.style.pointerEvents = 'none';
    pw._dd.style.pointerEvents = 'none';
  }

  function resetPublish() {
    PW.gen++;
    PW.running = false; PW.done = false; PW.completed = [];
    $$('[data-menu]').forEach((b) => { b.style.opacity = ''; });
    if (openKey === 'publish' && mmEl) {
      const fresh = buildPublish();
      mmEl.innerHTML = '';
      mmEl.appendChild(fresh);
      menuFor('publish').position(mmEl, triggerFor('publish'));
    }
  }

  /* =========================================================================
   * Content Tools switcher + dynamic secondary tabs + tool workspaces
   * ========================================================================= */
  function toolsMenu() {
    return [{ items: (state.toolList || CONTENT_TOOLS).map((t) => ({ type: 'tool', icon: t.icon, label: t.label })) }];
  }
  function buildPlaceholder(label) {
    const wrap = el('div', 'mm-cols');
    const col = el('div', 'mm-col');
    col.appendChild(el('div', 'mm-header', label));
    const r = el('div', 'mm-row'); r.style.color = 'var(--text-3)'; r.style.cursor = 'default';
    const s = el('span'); s.textContent = label + ' options'; r.appendChild(s);
    col.appendChild(r);
    wrap.appendChild(col);
    return wrap;
  }
  function renderToolTabs(label) {
    const tb = $('#toolTabs'), tr = $('#toolTabsRail');
    if (tb) tb.innerHTML = '';
    if (tr) tr.innerHTML = '';
    const strip = isRailLayout() ? tr : tb;
    if (!strip) return;
    (TOOL_TABS[label] || []).forEach((t) => {
      const b = el('button', 'tool' + (t.primary ? ' primary' : ''));
      b.setAttribute('data-menu', t.k);
      b.innerHTML = '<span>' + t.label + '</span>' + chevSVG;   // icons dropped on tool megamenus (Publish Now keeps its icon)
      strip.appendChild(b);
      bindMenuButton(b);
    });
    /* Publish Now — page-level action rendered as a normal tool megamenu, always present */
    const pb = el('button', 'tool');
    pb.setAttribute('data-menu', 'publish');
    pb.innerHTML = iconFor('upload') + '<span>Publish Now</span>' + chevSVG;
    strip.appendChild(pb);
    bindMenuButton(pb);
  }
  function previewHTML() {
    return '<img src="demo/site-preview.png" alt="Live preview" style="display:block">';
  }
  function phCardHTML(label) {
    const meta = (state.toolList || CONTENT_TOOLS).find((t) => t.label === label) || { icon: 'gear' };
    return '<div class="ph-card">' + iconFor(meta.icon) + '<h3>' + label + '</h3><p>' + (TOOL_BLURB[label] || (label + ' workspace')) + '</p></div>';
  }
  function showContent(label) {
    const ed = $('#editSheet'), fd = $('#folderSheet'), ts = $('#toolSheet');
    if (ed) ed.style.display = 'none';
    if (fd) fd.style.display = 'none';
    if (ts) ts.style.display = 'none';
    if (state.folderMode && label === 'Folder Content') { if (fd) fd.style.display = ''; }
    else if (!state.folderMode && label === 'Edit') { if (ed) ed.style.display = ''; }
    else { if (ts) {
      ts.style.display = '';
      // #toolSheet has class "sheet" (width:758px; margin:0 auto). For Preview,
      // the image sets its own width, so override to avoid the centering offset.
      if (label === 'Preview') { ts.style.width = 'max-content'; ts.style.margin = '0'; }
      else { ts.style.width = ''; ts.style.margin = ''; }
      ts.innerHTML = label === 'Preview' ? previewHTML() : phCardHTML(label);
    } }
  }
  /* layout: relocate content actions + render tool tabs into the active container */
  function applyLayout() {
    const rail = isRailLayout();
    const idTools = document.querySelector('.ws-identity-tools');
    const tbRight = document.querySelector('.ws-toolbar-right');
    const pub = $('#wsPublish');
    const dl = $('#tbDelim'), rg = $('#reviewGroup'), lh = $('#ctLaunchHeader');
    if (rail) {
      /* content actions first, then the delimiter, then the global icon-actions */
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

  /* ----- vertical rail: simple full list (labels self-truncate via CSS) ----- */
  function renderToolBar() {
    const bar = $('#ctItems');
    if (!bar) return;
    bar.innerHTML = '';
    (state.toolList || CONTENT_TOOLS).forEach((t) => {
      const b = mkToolBtn(t);
      bar.appendChild(b);
    });
    renderTopTabs();
  }
  function mkToolBtn(t) {
    const b = el('button', 'ct-item');
    b.dataset.tool = t.label;
    b.title = t.label;                       // tooltip reveals full caption when truncated
    if (t.label === state.tool) b.setAttribute('aria-selected', 'true');
    b.innerHTML = iconFor(t.icon) + '<span>' + t.label + '</span>';
    b.addEventListener('click', () => setTool(t.label));
    return b;
  }

  /* ----- horizontal top bar: auxiliary-tabs overflow + self-truncation -----
   * Strategy (behavior only — visuals follow the Apple concept):
   *   • Tabs lay out left→right in natural order. Long names truncate (ellipsis +
   *     tooltip) at a max tab width; the same applies to overflow-menu items.
   *   • Tabs that don't fit collapse into an auxiliary "more" menu (chevron).
   *   • Picking a tab from the auxiliary menu promotes it to the RIGHTMOST visible
   *     slot and selects it; the tab(s) it displaces move into the menu. A selected
   *     tab that already fits in place keeps its natural position.
   */
  const CHEV_W = 38;
  let auxEl = null;
  function closeAux() { if (auxEl) { auxEl.remove(); auxEl = null; } const a = $('#ctItemsTop .ct-aux'); if (a) a.classList.remove('open'); }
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
    m.style.top = (r.bottom + 6) + 'px';
  }
  function fitCount(labels, widthOf, gap, budget) {
    let used = 0, n = 0;
    for (let i = 0; i < labels.length; i++) {
      const w = widthOf[labels[i]] + (n > 0 ? gap : 0);
      if (used + w <= budget) { used += w; n++; } else break;
    }
    return n;
  }
  function renderTopTabs() {
    const host = $('#ctItemsTop');
    if (!host) return;
    closeAux();
    const list = (state.toolList || CONTENT_TOOLS);
    const byLabel = {}; list.forEach((t) => { byLabel[t.label] = t; });
    const sel = state.tool;

    // 1) lay out ALL tabs in natural order (also the fallback when hidden/0-width)
    host.innerHTML = '';
    const all = list.map(mkToolBtn);
    all.forEach((b) => host.appendChild(b));

    const topMode = document.documentElement.getAttribute('data-tools') === 'top';
    if (!topMode) return;                     // hidden → keep the natural full render
    // available width = row width minus the other identity-bar children (deterministic,
    // so it isn't thrown off by the strip's own content overflowing)
    const row = host.parentElement;
    if (!row) return;
    const cs = getComputedStyle(row);
    const rowGap = parseFloat(cs.columnGap || cs.gap) || 0;
    const kids = Array.prototype.slice.call(row.children);
    let other = 0;
    kids.forEach((c) => { if (c !== host) other += c.offsetWidth; });
    const ml = parseFloat(getComputedStyle(host).marginLeft) || 0;
    const avail = row.clientWidth - other - rowGap * Math.max(0, kids.length - 1) - ml;
    if (avail <= 0) return;

    const gap = 2;
    const widthOf = {};
    all.forEach((b, i) => { widthOf[list[i].label] = b.offsetWidth; });
    const totalAll = list.reduce((a, t, i) => a + widthOf[t.label] + (i > 0 ? gap : 0), 0);
    if (totalAll <= avail) return;            // everything fits → no auxiliary menu

    // 2) overflow exists — reserve room for the chevron and decide visible/overflow sets
    const reserve = CHEV_W + gap;
    const natural = list.map((t) => t.label);
    const visN = Math.max(1, fitCount(natural, widthOf, gap, avail - reserve));
    const selNat = natural.indexOf(sel);

    let visible, overflow;
    if (selNat > -1 && selNat < visN) {
      // selected already fits in its natural slot
      visible = natural.slice(0, visN);
      overflow = natural.slice(visN);
    } else {
      // promote the selected tab to the rightmost visible slot
      const others = natural.filter((l) => l !== sel);
      const budget = avail - reserve - widthOf[sel] - gap;
      const m = fitCount(others, widthOf, gap, budget);
      visible = others.slice(0, m).concat([sel]);
      overflow = others.slice(m);             // remaining tabs keep their natural order
    }

    // 3) re-render: visible tabs + auxiliary chevron
    host.innerHTML = '';
    visible.forEach((l) => host.appendChild(mkToolBtn(byLabel[l])));
    if (overflow.length) {
      const aux = el('button', 'ct-aux');
      aux.title = overflow.length + ' more';
      aux.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
      const tools = overflow.map((l) => byLabel[l]);
      aux.addEventListener('click', (e) => { e.stopPropagation(); if (auxEl) closeAux(); else openAux(aux, tools); });
      host.appendChild(aux);
    }
  }
  function setTool(label) {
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
  /* =========================================================================
   * Go To combobox
   * ========================================================================= */
  function flattenTree(nodes, path) {
    let out = [];
    nodes.forEach((n) => {
      const fullPath = path ? path + ' › ' + n.name : n.name;
      out.push({ name: n.name, path: path || '', icon: n.icon, node: n, fullPath: fullPath });
      if (n.children) out = out.concat(flattenTree(n.children, fullPath));
    });
    return out;
  }
  const FLAT_TREE = flattenTree(TREE, '');

  const gotoInput = $('#gotoInput');
  const gotoClear = $('#gotoClear');
  let gotoFly = null, focusedIdx = -1;

  function showClear(v) { gotoClear.style.display = v ? 'flex' : 'none'; }

  function closeGoto() {
    if (gotoFly) { gotoFly.remove(); gotoFly = null; }
    focusedIdx = -1;
  }
  function openGoto(results) {
    closeGoto();
    const fly = el('div', 'goto-fly');
    const inp = gotoInput.getBoundingClientRect();
    const wrap = gotoInput.closest('.search').getBoundingClientRect();
    fly.style.left = wrap.left + 'px';
    fly.style.top = (inp.bottom + 8) + 'px';
    if (results.length === 0) {
      fly.appendChild(el('div', 'goto-empty', 'No matches'));
    } else {
      results.forEach((r, i) => {
        const row = el('div', 'goto-row');
        const docPath = 'M7 3h7l5 5v13H7z M14 3v5h5';
        const folderPath = 'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';
        row.innerHTML =
          '<svg class="goto-ic ic" viewBox="0 0 24 24"><path d="' + (r.icon === 'doc' ? docPath : folderPath) + '"/></svg>' +
          '<span class="goto-name">' + r.name + '</span>' +
          (r.node.xid ? '<span class="ws-badge goto-xid">' + r.node.xid + '</span>' : '');
        row.addEventListener('mousedown', (e) => {
          e.preventDefault();
          navigateTo(r);
        });
        fly.appendChild(row);
      });
    }
    document.body.appendChild(fly);
    gotoFly = fly;
    focusedIdx = -1;
  }
  function updateFocus(rows, idx) {
    rows.forEach((r, i) => r.classList.toggle('focused', i === idx));
    if (rows[idx]) rows[idx].scrollIntoView({ block: 'nearest' });
  }
  function navigateTo(r) {
    closeGoto();
    gotoInput.value = '';
    showClear(false);
    gotoInput.blur();
    const trow = findRowByName(r.name);
    if (trow) trow.click();
  }
  gotoInput.addEventListener('input', () => {
    const q = gotoInput.value.trim().toLowerCase();
    showClear(!!gotoInput.value);
    if (!q) { closeGoto(); return; }
    const results = FLAT_TREE.filter((r) => r.name.toLowerCase().includes(q)).slice(0, 12);
    openGoto(results);
  });
  gotoInput.addEventListener('keydown', (e) => {
    if (!gotoFly) return;
    const rows = [...gotoFly.querySelectorAll('.goto-row')];
    if (e.key === 'ArrowDown') { e.preventDefault(); focusedIdx = Math.min(focusedIdx + 1, rows.length - 1); updateFocus(rows, focusedIdx); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); focusedIdx = Math.max(focusedIdx - 1, 0); updateFocus(rows, focusedIdx); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIdx >= 0 && focusedIdx < rows.length) rows[focusedIdx].dispatchEvent(new MouseEvent('mousedown'));
    } else if (e.key === 'Escape') { closeGoto(); gotoInput.value = ''; showClear(false); }
  });
  gotoClear.addEventListener('mousedown', (e) => {
    e.preventDefault();
    gotoInput.value = ''; showClear(false); closeGoto(); gotoInput.focus();
  });
  gotoInput.addEventListener('blur', () => setTimeout(closeGoto, 150));
  document.addEventListener('pointerdown', (e) => { if (gotoFly && !gotoFly.contains(e.target) && e.target !== gotoInput) closeGoto(); });
  window.addEventListener('resize', closeGoto);

  /* =========================================================================
   * Sidebar splitter — invisible 9px hit-zone centered on the pane seam.
   * The splitter is absolutely positioned and its left is driven PURELY by CSS:
   *   left: calc(var(--rail-w) + var(--sidebar-w) - 4.5px)
   * --rail-w is measured from #rail on init and resize so there is no hardcoded
   * number anywhere. JS here also updates --sidebar-w on drag.
   * ========================================================================= */
  (function () {
    function syncRailW() {
      const rail = $('#rail');
      if (rail) root.style.setProperty('--rail-w', rail.offsetWidth + 'px');
    }
    syncRailW();
    window.addEventListener('resize', syncRailW);
    const sidebar = $('.sidebar');
    const splitter = $('#sidebarSplitter');
    if (!sidebar || !splitter) return;
    const rootEl = document.documentElement;
    const MIN = 220, MAX = 460;

    const saved = parseInt(localStorage.getItem('apple-cms-sidebar-w') || '', 10);
    let width = (saved && saved >= MIN && saved <= MAX) ? saved : 280;
    rootEl.style.setProperty('--sidebar-w', width + 'px');

    let startX = 0, startW = 0;
    function onMove(e) {
      let w = startW + (e.clientX - startX);
      w = Math.max(MIN, Math.min(w, MAX));
      width = w;
      rootEl.style.setProperty('--sidebar-w', w + 'px');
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
  })();

  /* init */
  state.toolList = CONTENT_TOOLS;
  renderToolBar();
  setTool('Edit');
  applyLayout();
  new MutationObserver(applyLayout).observe(document.documentElement, { attributes: true, attributeFilter: ['data-layout'] });

  /* top-bar auxiliary tabs: recompute on width changes, expose a hook for the tweak */
  window.__renderTopTabs = renderTopTabs;
  new MutationObserver(renderTopTabs).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tools'] });
  let _ttRaf = null;
  function scheduleTopTabs() { if (_ttRaf) cancelAnimationFrame(_ttRaf); _ttRaf = requestAnimationFrame(renderTopTabs); }
  window.addEventListener('resize', scheduleTopTabs);
  if (window.ResizeObserver) {
    const ws = document.querySelector('.workspace');
    if (ws) new ResizeObserver(scheduleTopTabs).observe(ws);
  }
  document.addEventListener('pointerdown', (e) => {
    if (auxEl && e.target instanceof Element && !e.target.closest('.aux-menu') && !e.target.closest('.ct-aux')) closeAux();
  });
})();
