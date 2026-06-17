import { $, $$, el } from './utils.js';
import { state, TARGETS, targetLabel, PW } from './state.js';
import { makeDropdown } from './dropdown.js';
import { closeMenu, openKey, mmEl, menuFor, triggerFor } from './megamenu.js';

const STEPS = [
  { id: 'check-in', title: 'Check In' },
  { id: 'mark',     title: 'Mark for Publish' },
  { id: 'publish',  title: 'Publish Marked Pages' }
];

const PENDING_MS = 2380, REVEAL_MS = 210;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function waitText(id, scope, t) {
  if (id === 'check-in') return scope === 'site' ? 'Every page in the site will be checked in.'
    : scope === 'descendants' ? 'This page and its children will be checked in.'
    : 'This page will be checked in.';
  if (id === 'mark') return scope === 'site' ? 'Every page in the site will be marked for publish.'
    : scope === 'descendants' ? 'This page and its children will be marked for publish.'
    : 'This page will be marked for publish.';
  return scope === 'site' ? `Every page in the site will publish to ${targetLabel(t)}.`
    : `All marked pages will publish to ${targetLabel(t)}.`;
}
function pendText(id, scope, t) {
  if (id === 'check-in') return scope === 'site' ? 'Checking in every page in the site.'
    : scope === 'descendants' ? 'Checking in this page and its children.'
    : 'Checking in this page.';
  if (id === 'mark') return scope === 'site' ? 'Marking every page in the site for publish.'
    : scope === 'descendants' ? 'Marking this page and its children for publish.'
    : 'Marking this page for publish.';
  return scope === 'site' ? `Publishing every page in the site to ${targetLabel(t)}.`
    : `Publishing all marked pages to ${targetLabel(t)}.`;
}
function doneText(id, scope, t) {
  if (id === 'check-in') return scope === 'site' ? 'Every page in the site is checked in.'
    : scope === 'descendants' ? 'This page and its children are checked in.'
    : 'This page is checked in.';
  if (id === 'mark') return scope === 'site' ? 'Every page in the site is marked.'
    : scope === 'descendants' ? 'This page and its children are marked.'
    : 'This page is marked.';
  return scope === 'site' ? `Every page in the site was published to ${targetLabel(t)}.`
    : `All marked pages were published to ${targetLabel(t)}.`;
}

let mmPub = null;

function buildStepCard(s, i) {
  const card   = el('div', 'pw-step idle');
  card.dataset.step = s.id;
  const badge  = el('div', 'pw-badge'); badge.textContent = String(i + 1);
  card.appendChild(badge);
  card.appendChild(el('div', 'pw-step-title', s.title));
  const status = el('div', 'pw-status');
  status.innerHTML = '<span class="stxt">' + waitText(s.id, PW.scope, PW.target) + '</span>';
  card._badge  = badge;
  card._status = status;
  card.appendChild(status);
  return card;
}

function refreshPwIdleText() {
  if (!mmPub || PW.running || PW.done) return;
  $$('.pw-step', mmPub).forEach((card) => {
    const stxt = card._status && card._status.querySelector('.stxt');
    if (stxt) stxt.textContent = waitText(card.dataset.step, PW.scope, PW.target);
  });
}

function setStep(card, mode) {
  const id     = card.dataset.step;
  const badge  = card._badge, status = card._status;
  card.classList.toggle('active', mode === 'pending');
  if (mode === 'pending') {
    card.classList.add('active'); card.classList.remove('complete');
    badge.className = 'pw-badge pending';
    badge.innerHTML = '<span class="pw-spin"></span>';
    status.className = 'pw-status';
    status.innerHTML = '<span class="stxt">' + pendText(id, PW.scope, PW.target) + '</span>';
  } else if (mode === 'done') {
    card.classList.remove('active'); card.classList.add('complete');
    badge.className = 'pw-badge done';
    badge.innerHTML = '<svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:#fff;stroke-width:3;fill:none"><path d="M5 12l5 5 9-11"/></svg>';
    status.className = 'pw-status done';
    status.innerHTML = '<span class="stxt">' + doneText(id, PW.scope, PW.target) + '</span>';
    if (id === 'publish') {
      status.querySelector('.stxt').appendChild(el('span', 'pw-details', 'View publish details'));
    }
  }
}

export function buildPublish() {
  const pw = el('div', 'pw');
  pw.appendChild(el('div', 'pw-title', 'Publish Now'));

  const controls = el('div', 'pw-controls');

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

  const targetCtl = el('div', 'pw-ctl');
  targetCtl.appendChild(el('div', 'cap', 'Choose Publishing Target'));
  PW.target = state.optTarget;
  const dd = makeDropdown({
    value: PW.target, options: TARGETS, fill: true,
    onChange: (v) => { PW.target = v; refreshPwIdleText(); }
  });
  dd.style.minWidth = '230px';
  targetCtl.appendChild(dd);
  controls.appendChild(targetCtl);

  const startBtn = el('button', 'pw-start'); startBtn.textContent = 'Start';
  startBtn.addEventListener('click', () => {
    if (startBtn.textContent === 'Clear Results') { resetPublish(); return; }
    runPublish();
  });
  controls.appendChild(startBtn);
  pw.appendChild(controls);

  const wrap  = el('div', 'pw-steps-wrap');
  const inner = el('div', 'pw-steps-inner');
  const hr    = el('div', 'pw-hr');
  const steps = el('div', 'pw-steps');
  STEPS.forEach((s, i) => steps.appendChild(buildStepCard(s, i)));
  const trackFill = el('div', 'pw-track-fill');
  inner.appendChild(hr);
  inner.appendChild(trackFill);
  inner.appendChild(steps);
  wrap.appendChild(inner);
  pw.appendChild(wrap);

  pw._startBtn  = startBtn;
  pw._wrap      = wrap;
  pw._trackFill = trackFill;
  pw._scopeEl   = scope;
  pw._dd        = dd;
  mmPub = pw;

  if (PW.done) restoreCompleted(pw);
  return pw;
}

async function runPublish() {
  if (PW.running || PW.done || !mmPub) return;
  PW.running = true;
  const g        = PW.gen;
  const startBtn = mmPub._startBtn;
  startBtn.disabled = true;
  mmPub._scopeEl.style.pointerEvents = 'none';
  mmPub._dd.style.pointerEvents      = 'none';
  $$('[data-menu]').forEach((b) => {
    if (b.getAttribute('data-menu') !== 'publish') b.style.opacity = '.45';
  });

  mmPub._wrap.classList.add('show');
  await sleep(REVEAL_MS);
  if (PW.gen !== g) return;

  const cards = $$('.pw-step', mmPub);
  const pcts  = ['0%', 'calc(100% / 3)', 'calc(100% * 2 / 3)'];
  for (let i = 0; i < cards.length; i++) {
    setStep(cards[i], 'pending');
    await sleep(PENDING_MS);
    if (PW.gen !== g) return;
    setStep(cards[i], 'done');
    PW.completed.push(STEPS[i].id);
    if (mmPub && mmPub._trackFill) {
      mmPub._trackFill.style.width = pcts[Math.min(i + 1, 2)];
    }
    await sleep(220);
    if (PW.gen !== g) return;
  }

  PW.running = false;
  PW.done    = true;
  $$('[data-menu]').forEach((b) => { b.style.opacity = ''; });
  startBtn.disabled    = false;
  startBtn.textContent = 'Clear Results';
}

function restoreCompleted(pw) {
  pw._wrap.classList.add('show');
  $$('.pw-step', pw).forEach((card) => setStep(card, 'done'));
  if (pw._trackFill) pw._trackFill.style.width = 'calc(100% * 2 / 3)';
  pw._startBtn.textContent = 'Clear Results';
  pw._scopeEl.style.pointerEvents = 'none';
  pw._dd.style.pointerEvents      = 'none';
}

export function resetPublish() {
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
