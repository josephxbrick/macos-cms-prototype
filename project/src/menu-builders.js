import { el } from './utils.js';
import { state, TARGETS, targetLabel, CONTENT_TOOLS } from './state.js';
import { makeDropdown } from './dropdown.js';
import {
  defineMenu, ClickMenu, HoverMenu, WizardMenu,
  refreshOpenMenu, closeMenu, FLASH, buildColumns
} from './megamenu.js';
import { buildPublish } from './publish-wizard.js';

/* ---- menu config functions ---- */

export function optionsMenu() {
  return [{
    items: [
      { type: 'checkbox', stateKey: 'optPT',   label: 'Indicate publishing target roots' },
      { type: 'checkbox', stateKey: 'optRR',   label: 'Indicate region roots' },
      { type: 'checkbox', stateKey: 'optDITA', label: 'Indicate DITA content' }
    ]
  }];
}

export function viewMenu() {
  const cols = [{
    header: 'Edit Modes',
    items: [
      { type: 'radio', stateKey: 'viewMode', value: 'Index Mode',      label: 'Index Mode' },
      { type: 'radio', stateKey: 'viewMode', value: 'Form Mode',       label: 'Form Mode' },
      { type: 'radio', stateKey: 'viewMode', value: 'In Context Mode', label: 'In Context Mode' }
    ]
  }];
  if (state.viewMode === 'Form Mode') {
    cols.push({ header: 'Form Options', items: [
      { type: 'checkbox', stateKey: 'showFormIndex', label: 'Show Index' }
    ]});
  } else if (state.viewMode === 'In Context Mode') {
    cols.push({ header: 'In Context Options', items: [
      { type: 'checkbox', stateKey: 'showInContextIndex', label: 'Show Index' },
      { type: 'command',  icon: 'adjust',                label: 'Preview Options' }
    ]});
  }
  cols.push({ header: 'Other Options', items: [
    { type: 'checkbox', stateKey: 'showPath', label: 'Show Path' }
  ]});
  return cols;
}

export function newMenu() {
  return [
    { header: 'Content', items: [
      { type: 'command', icon: 'file',   label: 'Page' },
      { type: 'command', icon: 'atom',   label: 'Component' }
    ]},
    { header: 'Other', items: [
      { type: 'command', icon: 'folder', label: 'Folder' },
      { type: 'command', icon: 'map',    label: 'DITA Alias' }
    ]}
  ];
}

export function actionsMenu() {
  const cols = [];
  if (state.tool !== 'Preview') {
    cols.push({ header: 'Page', items: [
      { type: 'command', icon: 'save',   label: 'Save' },
      { type: 'command', icon: 'rename', label: 'Rename...' },
      { type: 'command', icon: 'trash',  label: 'Delete' }
    ]});
  }
  cols.push(
    { header: 'Assign To', items: [
      { type: 'command', icon: 'user-circle', label: 'Me' },
      { type: 'command', icon: 'user',        label: 'User...' },
      { type: 'command', icon: 'users',       label: 'Group...' }
    ]},
    { header: 'Workflow', items: [
      { type: 'command', icon: 'route',    label: 'Advance' },
      { type: 'command', icon: 'trash',    label: 'Remove from Workflow' },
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
    { header: 'Publish', items: [
      { type: 'command', label: 'Publish this page' },
      { type: 'command', label: 'Publish this page & its children' },
      { type: 'command', label: 'Publish site' }
    ]}
  );
  return cols;
}

export function checkinMenu() {
  return [{ header: 'Check In', items: [
    { type: 'command', icon: 'doc-in',  label: 'Check In' },
    { type: 'command', icon: 'rotate',  label: 'Undo Checkout' },
    { type: 'command', icon: 'history', label: 'Rollback' }
  ]}];
}

export function assignMenu() {
  return [{ header: 'Assign To', items: [
    { type: 'command', icon: 'user-circle', label: 'Me' },
    { type: 'command', icon: 'user',        label: 'User...' },
    { type: 'command', icon: 'users',       label: 'Group...' }
  ]}];
}

export function userMenu() {
  return [{ items: [
    { type: 'command', icon: 'user-circle', label: 'My Profile' },
    { type: 'command', icon: 'gear',        label: 'Preferences' },
    { type: 'delimiter' },
    { type: 'command', icon: 'logout',      label: 'Sign Out' }
  ]}];
}

export function launchMenu() {
  return [{ header: 'Launch in Browser', items: [
    { type: 'command', icon: 'extlink', label: 'Site in Staging' },
    { type: 'command', icon: 'extlink', label: 'Site in Production' }
  ]}];
}

export function previewViewMenu() {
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

export function toolsMenu() {
  return [{ items: (state.toolList || CONTENT_TOOLS).map((t) => ({
    type: 'tool', icon: t.icon, label: t.label
  })) }];
}

export function buildPreviewSettings() {
  const wrap = el('div');
  const cols = el('div', 'mm-cols');

  const c1 = el('div', 'mm-col ps-col');
  c1.appendChild(el('div', 'mm-header', 'Environment'));
  c1.appendChild(makeDropdown({
    label: 'Site', value: state.psEnvSite,
    options: [
      { value: 'default',    label: 'Default' },
      { value: 'staging',    label: 'Staging' },
      { value: 'production', label: 'Production' }
    ],
    onChange: (v) => { state.psEnvSite = v; }
  }));
  c1.appendChild(makeDropdown({
    label: 'Device', value: state.psEnvDevice,
    options: [
      { value: 'desktop', label: 'Desktop' },
      { value: 'tablet',  label: 'Tablet' },
      { value: 'mobile',  label: 'Mobile' }
    ],
    onChange: (v) => { state.psEnvDevice = v; }
  }));
  cols.appendChild(c1);

  const c2 = el('div', 'mm-col ps-col');
  c2.appendChild(el('div', 'mm-header', 'Request URL With…'));
  ['Query strings', 'POST data', 'Server variables', 'Cookies'].forEach((lbl) => {
    const f   = el('div', 'ps-field');
    f.appendChild(el('div', 'ps-field-label', lbl));
    const inp = document.createElement('input');
    inp.type = 'text'; inp.className = 'ps-inp';
    f.appendChild(inp);
    c2.appendChild(f);
  });
  const cbCookies = el('div', 'mm-row' + (state.psIncludeCookies ? ' on' : ''));
  cbCookies.innerHTML = '<span style="flex:1">Include browser cookies</span><span class="aswitch"></span>';
  cbCookies.addEventListener('click', () => {
    state.psIncludeCookies = !state.psIncludeCookies;
    cbCookies.classList.toggle('on', state.psIncludeCookies);
  });
  c2.appendChild(cbCookies);
  cols.appendChild(c2);

  const c3 = el('div', 'mm-col ps-col');
  c3.appendChild(el('div', 'mm-header', 'Preview Settings'));
  c3.appendChild(makeDropdown({
    label: 'Options', value: state.psOptions,
    options: [
      { value: 'default', label: 'Default' },
      { value: 'custom',  label: 'Custom'  }
    ],
    onChange: (v) => { state.psOptions = v; }
  }));
  const cbPages = el('div', 'mm-row' + (state.psShowAllPages ? ' on' : ''));
  cbPages.innerHTML = '<span style="flex:1">Show all pages</span><span class="aswitch"></span>';
  cbPages.addEventListener('click', () => {
    state.psShowAllPages = !state.psShowAllPages;
    cbPages.classList.toggle('on', state.psShowAllPages);
  });
  c3.appendChild(cbPages);
  cols.appendChild(c3);

  wrap.appendChild(cols);
  return wrap;
}

/* ---- registry ---- */
defineMenu(new ClickMenu('checkin', { build: checkinMenu }));
defineMenu(new ClickMenu('assign',  { build: assignMenu }));
defineMenu(new ClickMenu('user',    { build: userMenu }));
defineMenu(new ClickMenu('launch',  { build: launchMenu }));
defineMenu(new ClickMenu('options', { build: optionsMenu, align: 'left' }));

defineMenu(new HoverMenu('view',        { build: viewMenu,        refreshable: true }));
defineMenu(new HoverMenu('previewView', { build: previewViewMenu, refreshable: true }));
defineMenu(new HoverMenu('new',         { build: newMenu,         refreshable: true }));
defineMenu(new HoverMenu('actions',     { build: actionsMenu,     maxPerRow: 3, refreshable: true }));
defineMenu(new HoverMenu('tools',       { build: toolsMenu }));

defineMenu(new WizardMenu('publish',         { content: buildPublish,         sizeClass: 'mm-wide'    }));
defineMenu(new WizardMenu('previewSettings', { content: buildPreviewSettings, sizeClass: 'mm-ps-wide' }));
