export const state = {
  viewMode: 'Form Mode',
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

export const TARGETS = [
  { value: 'qa',         label: 'QA' },
  { value: 'staging',    label: 'Staging' },
  { value: 'production', label: 'Production' }
];

export const targetLabel = (v) => (TARGETS.find((t) => t.value === v) || TARGETS[2]).label;

/* Publish wizard lifecycle state — shared with megamenu.js so the engine can
   guard against opening other menus while a publish run is in progress. */
export const PW = {
  running: false, done: false, gen: 0,
  scope: 'page', target: 'production', completed: []
};

export const CONTENT_TOOLS = [
  { label: 'Edit',          icon: 'file'    },
  { label: 'Preview',       icon: 'eye'     },
  { label: 'Categorize',    icon: 'tag'     },
  { label: 'History',       icon: 'history' },
  { label: 'XML',           icon: 'code'    },
  { label: 'Properties',    icon: 'gear'    },
  { label: 'Analytics',     icon: 'bars'    },
  { label: 'Accessibility', icon: 'access'  }
];

export const FOLDER_TOOLS = [
  { label: 'Folder Content', icon: 'folder' },
  { label: 'Properties',     icon: 'gear'   }
];

export const chevSVG = '<svg class="ic chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';

const PHTABS  = (arr) => arr.map((l) => ({ k: 'ph:' + l, label: l }));
const EDIT_TABS = [
  { k: 'view',    label: 'View',    icon: 'eye'  },
  { k: 'new',     label: 'New',     icon: 'plus' },
  { k: 'actions', label: 'Actions', icon: 'dots' }
];

export const TOOL_TABS = {
  'Edit':         EDIT_TABS,
  'Folder Content': EDIT_TABS,
  'Preview': [
    { k: 'previewView',     label: 'View',             icon: 'eye'  },
    { k: 'previewSettings', label: 'Preview Settings', icon: 'gear' },
    { k: 'actions',         label: 'Actions',          icon: 'dots' }
  ],
  'Categorize':    PHTABS(['Categories', 'Tags', 'Audience']),
  'History':       PHTABS(['Versions', 'Compare', 'Restore']),
  'XML':           PHTABS(['Source', 'Validate', 'Export']),
  'Properties':    PHTABS(['General', 'SEO', 'Advanced']),
  'Analytics':     PHTABS(['Traffic', 'Engagement', 'Reports']),
  'Accessibility': PHTABS(['Checks', 'Issues', 'Guidance'])
};

export const TOOL_BLURB = {
  Preview:       'Live rendering of this page for the selected device and target.',
  Categorize:    'Tag and classify this page against your taxonomy.',
  History:       'Browse versions, compare revisions, and restore.',
  XML:           'Inspect and validate the underlying content XML.',
  Properties:    'Page metadata, SEO, and advanced settings.',
  Analytics:     'Traffic, engagement, and content performance.',
  Accessibility: 'Automated accessibility checks and guidance.'
};
