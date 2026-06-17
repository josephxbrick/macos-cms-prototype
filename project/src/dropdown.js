import { $$, el } from './utils.js';

const layer = document.getElementById('popover-layer');

export let openDD = null;

export function closeDD() {
  if (!openDD) return;
  openDD.panel.remove();
  openDD.dd.classList.remove('open');
  openDD = null;
}

export function makeDropdown({ label, value, options, onChange, fill }) {
  const dd = el('div', 'dd');
  if (label) dd.appendChild(el('div', 'dd-label', label));
  const trig = el('div', 'dd-trigger');
  if (fill) trig.style.background = 'var(--card-solid)';
  const lbl = el('span');
  lbl.textContent = (options.find((o) => o.value === value) || options[0]).label;
  trig.appendChild(lbl);
  trig.insertAdjacentHTML('beforeend',
    '<span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>'
  );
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
    panel.style.left = '0px';
    panel.style.top  = '0px';
    layer.appendChild(panel);
    const ph = panel.offsetHeight, pw = panel.offsetWidth;
    let top  = r.bottom + 6;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - 6 - ph);
    let left = r.left;
    if (left + pw > window.innerWidth - 8) left = window.innerWidth - 8 - pw;
    panel.style.left = Math.max(8, left) + 'px';
    panel.style.top  = top + 'px';
  }

  trig.addEventListener('click', (e) => {
    e.stopPropagation();
    if (openDD && openDD.dd === dd) { closeDD(); return; }
    closeDD();
    dd.classList.add('open');
    openDD = { dd, panel };
    placePanel();
  });

  return dd;
}

/* Close openDD on click-away or scroll — wired once at module level */
document.addEventListener('pointerdown', (e) => {
  if (!openDD) return;
  if (!(e.target instanceof Element)) { closeDD(); return; }
  if (e.target.closest('.dd-panel') || e.target.closest('.dd-trigger')) return;
  closeDD();
});
window.addEventListener('scroll', () => closeDD(), true);
