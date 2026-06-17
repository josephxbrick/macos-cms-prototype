export const P = {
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

export function icon(name, size) {
  const d = P[name] || '';
  const s = size || 18;
  return `<svg class="ic" viewBox="0 0 24 24" style="width:${s}px;height:${s}px"><path d="${d}"/></svg>`;
}

export function iconFor(name) {
  if (name === 'dots') return '<svg class="ic" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
  if (name === 'robot') return '<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V5"/><circle cx="12" cy="3.6" r="1.3"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M3 12v3M21 12v3M9.5 16.5h5"/></svg>';
  return icon(name, 18);
}
