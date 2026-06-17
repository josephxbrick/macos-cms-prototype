/* ===========================================================================
 * Ingeniux CMS — Apple Concept
 * Site tree: data, rendering, node selection, Go-To flat index.
 * Loaded after concept-app.js; reads shared state/functions from window.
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

  /* =========================================================================
   * Site tree data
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

  /* SVG icons used by the tree */
  const caretSVG  = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  const folderSVG = '<svg class="ic" viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  const docSVG    = '<svg class="ic" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M7 3h7l5 5v13H7z M14 3v5h5"/></svg>';

  const treeEl = $('#tree');

  /* =========================================================================
   * Tree rendering
   * ========================================================================= */
  function buildTree(nodes, depth) {
    const frag = document.createDocumentFragment();
    nodes.forEach((n) => {
      const wrap = el('div', 'tnode');
      const row  = el('div', 'trow');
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

  /* =========================================================================
   * Node selection — updates workspace, tool bar, folder list
   * ========================================================================= */
  function selectNode(n) {
    const state        = window.appState;
    const FOLDER_TOOLS = window.FOLDER_TOOLS;
    const CONTENT_TOOLS = window.CONTENT_TOOLS;
    window.closeMenu();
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
        const marked    = num % 3 === 0;   // a subset marked for publish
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
    window.renderToolBar();
    window.setTool(state.tool);
  }

  function findRowByName(name) {
    return $$('.trow', treeEl).find((r) => {
      const l = r.querySelector('.tlabel');
      return l && l.textContent === name;
    });
  }

  /* =========================================================================
   * Go-To support: flat index of all tree nodes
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

  /* init */
  treeEl.appendChild(buildTree(TREE, 0));

  /* expose to sibling scripts */
  Object.assign(window, { TREE, FLAT_TREE, findRowByName, selectNode, revealRow });
})();
