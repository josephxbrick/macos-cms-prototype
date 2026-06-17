import { $, el } from './utils.js';
import { FLAT_TREE, findRowByName } from './site-tree.js';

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
  const inp  = gotoInput.getBoundingClientRect();
  const wrap = gotoInput.closest('.search').getBoundingClientRect();
  fly.style.left = wrap.left + 'px';
  fly.style.top  = (inp.bottom + 8) + 'px';

  if (results.length === 0) {
    fly.appendChild(el('div', 'goto-empty', 'No matches'));
  } else {
    const docPath    = 'M7 3h7l5 5v13H7z M14 3v5h5';
    const folderPath = 'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';
    results.forEach((r) => {
      const row = el('div', 'goto-row');
      row.innerHTML =
        `<svg class="goto-ic ic" viewBox="0 0 24 24"><path d="${r.icon === 'doc' ? docPath : folderPath}"/></svg>` +
        `<span class="goto-name">${r.name}</span>` +
        (r.node.xid ? `<span class="ws-badge goto-xid">${r.node.xid}</span>` : '');
      row.addEventListener('mousedown', (e) => { e.preventDefault(); navigateTo(r); });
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
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    focusedIdx = Math.min(focusedIdx + 1, rows.length - 1);
    updateFocus(rows, focusedIdx);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    focusedIdx = Math.max(focusedIdx - 1, 0);
    updateFocus(rows, focusedIdx);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (focusedIdx >= 0 && focusedIdx < rows.length)
      rows[focusedIdx].dispatchEvent(new MouseEvent('mousedown'));
  } else if (e.key === 'Escape') {
    closeGoto(); gotoInput.value = ''; showClear(false);
  }
});

gotoClear.addEventListener('mousedown', (e) => {
  e.preventDefault();
  gotoInput.value = ''; showClear(false); closeGoto(); gotoInput.focus();
});

gotoInput.addEventListener('blur', () => setTimeout(closeGoto, 150));
document.addEventListener('pointerdown', (e) => {
  if (gotoFly && !gotoFly.contains(e.target) && e.target !== gotoInput) closeGoto();
});
window.addEventListener('resize', closeGoto);
