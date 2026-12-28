// Inner SVG markup only; AppIcon.vue supplies the <svg> element.

/** Full-colour app and file icons, drawn on a 48x48 grid. */
export const appIcons = {
  files: '<path d="M5 13a4 4 0 0 1 4-4h11l4 4h15a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#3a7fd8"/><path d="M5 19a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v17a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#62a0ea"/>',
  terminal: '<rect x="4" y="7" width="40" height="34" rx="7" fill="#5e5c64"/><rect x="6" y="11" width="36" height="28" rx="5" fill="#1c1c1f"/><path d="M13 19l6 5-6 5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 31h10" stroke="#8ff0a4" stroke-width="3" stroke-linecap="round"/>',
  editor: '<rect x="9" y="5" width="30" height="38" rx="5" fill="#f6f5f4" stroke="#c0bfbc"/><path d="M15 15h18M15 21h18M15 27h12M15 33h14" stroke="#9a9996" stroke-width="2.5" stroke-linecap="round"/><path d="M30 41l12-12 3.5 3.5-12 12H30z" fill="#3584e4"/>',
  evince: '<rect x="7" y="4" width="34" height="40" rx="5" fill="#f6f5f4" stroke="#c0bfbc"/><path d="M7 9a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v9H7z" fill="#e01b24"/><text x="24" y="15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Inter,sans-serif">PDF</text><path d="M14 25h20M14 31h20M14 37h12" stroke="#9a9996" stroke-width="2.5" stroke-linecap="round"/>',
  web: '<path d="M42 18c-1-4-4-7-6-8 2 3 2 5 2 6-3-6-8-8-10-13-4 3-5 7-5 9-4 0-7 2-9 4-1-1-2-4-1-7-4 2-9 9-9 17a20 20 0 0 0 40 0c0-3-1-6-2-8z" fill="#ff7139"/><path d="M42 18c-1-4-4-7-6-8 2 3 2 5 2 6-3-6-8-8-10-13-4 3-5 7-5 9 8 0 14 6 14 14 0 7-5 12-12 13 10 2 19-5 19-13 0-3-1-6-2-8z" fill="#ffcb3d"/><circle cx="25" cy="27" r="10" fill="#7542e5"/><path d="M14 20c4-2 7 0 9 2 2 0 4 0 5 1-1 2-4 3-5 4 0 4 5 6 10 3-2 5-7 7-11 6-6-1-9-6-8-16z" fill="#ff5a36"/>',
  sysmon: '<rect x="4" y="8" width="40" height="32" rx="7" fill="#3d3846"/><path d="M9 30h7l4-12 5 16 4-11 3 7h7" stroke="#57e389" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  settings: '<g fill="#77767b"><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(0 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(45 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(90 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(135 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(180 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(225 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(270 24 24)"/><rect x="20" y="4" width="8" height="10" rx="2" transform="rotate(315 24 24)"/><circle cx="24" cy="24" r="14"/></g><circle cx="24" cy="24" r="6" fill="#deddda"/>',
  about: '<circle cx="24" cy="24" r="20" style="fill:var(--accent)"/><circle cx="24" cy="24" r="20" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="24" y="30.5" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Inter,sans-serif">AS</text>',
  apps: '<g fill="#fff"><circle cx="14" cy="14" r="3.5"/><circle cx="24" cy="14" r="3.5"/><circle cx="34" cy="14" r="3.5"/><circle cx="14" cy="24" r="3.5"/><circle cx="24" cy="24" r="3.5"/><circle cx="34" cy="24" r="3.5"/><circle cx="14" cy="34" r="3.5"/><circle cx="24" cy="34" r="3.5"/><circle cx="34" cy="34" r="3.5"/></g>',
  doc: '<path d="M11 5h18l9 9v29H11z" fill="#f6f5f4" stroke="#c0bfbc"/><path d="M29 5v9h9" fill="#deddda" stroke="#c0bfbc"/><path d="M16 22h16M16 28h16M16 34h10" stroke="#9a9996" stroke-width="2.2" stroke-linecap="round"/>',
  md: '<path d="M11 5h18l9 9v29H11z" fill="#f6f5f4" stroke="#c0bfbc"/><path d="M29 5v9h9" fill="#deddda" stroke="#c0bfbc"/><rect x="14" y="24" width="20" height="12" rx="2" style="fill:var(--accent)"/><text x="24" y="33" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="Inter,sans-serif">MD</text>',
  trash: '<path d="M12 14h24l-2 28H14z" fill="#9a9996"/><rect x="9" y="9" width="30" height="6" rx="2" fill="#77767b"/><path d="M19 20v17M24 20v17M29 20v17" stroke="#deddda" stroke-width="2"/>',
  github: '<circle cx="24" cy="24" r="20" fill="#24292f"/><path d="M24 11a13 13 0 0 0-4.1 25.3c.6.1.9-.3.9-.6v-2.3c-3.6.8-4.4-1.6-4.4-1.6-.6-1.5-1.4-1.9-1.4-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.6.1-3.4 0 0 1.1-.3 3.6 1.3a12.4 12.4 0 0 1 6.5 0c2.5-1.7 3.6-1.3 3.6-1.3.7 1.8.3 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .3.2.7.9.6A13 13 0 0 0 24 11z" fill="#fff"/>',
} as const

/** Monochrome line icons, drawn on a 16x16 grid. */
export const lineIcons = {
  min: '<path d="M4 11h8"/>',
  max: '<rect x="4" y="4" width="8" height="8" rx="1.5"/>',
  close: '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  reload: '<path d="M13 8a5 5 0 1 1-1.5-3.5M13 2v3h-3"/>',
  back: '<path d="M10 3L5 8l5 5"/>',
  fwd: '<path d="M6 3l5 5-5 5"/>',
  search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
  wifi: '<path d="M1.5 6a9.5 9.5 0 0 1 13 0M3.8 8.6a6.2 6.2 0 0 1 8.4 0M6 11.1a3 3 0 0 1 4 0"/><circle cx="8" cy="13.4" r=".6" fill="currentColor"/>',
  vol: '<path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.3 6.3 0 0 1 0 9"/>',
  bat: '<rect x="1.5" y="4.5" width="11.5" height="7" rx="1.5"/><path d="M14.5 7v2"/><rect x="3" y="6" width="8.5" height="4" rx=".5" fill="currentColor" stroke="none"/>',
  power: '<path d="M8 2v6M4.6 4.2a5 5 0 1 0 6.8 0"/>',
  lock: '<rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>',
  gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4"/>',
  moon: '<path d="M13 9.5A5.5 5.5 0 1 1 6.5 3a4.5 4.5 0 0 0 6.5 6.5z"/>',
  sun: '<circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/>',
  bell: '<path d="M4 11V7a4 4 0 0 1 8 0v4l1 1H3z"/><path d="M6.5 14h3"/>',
  plane: '<path d="M7 2.5c0-.8 2-.8 2 0V6l5 3v1.5L9 9v3l1.5 1.2v1L8 13.5l-2.5.7v-1L7 12V9l-5 1.5V9l5-3z"/>',
  home: '<path d="M2.5 7.5L8 3l5.5 4.5V13.5h-4v-4h-3v4h-4z"/>',
  folder: '<path d="M2 4.5h4.5l1.5 1.5h6v7H2z"/>',
  star: '<path d="M8 2l1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z"/>',
  bin: '<path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 9h5.6l.7-9"/>',
  palette: '<path d="M8 2a6 6 0 0 0 0 12c1 0 1.2-.8.8-1.5-.5-.9 0-1.7 1-1.7H12a2.5 2.5 0 0 0 2-2.5C14 4.8 11.3 2 8 2z"/><circle cx="5" cy="7" r=".8" fill="currentColor"/><circle cx="8" cy="5" r=".8" fill="currentColor"/><circle cx="11" cy="7" r=".8" fill="currentColor"/>',
  display: '<rect x="1.5" y="2.5" width="13" height="8.5" rx="1.5"/><path d="M5.5 14h5M8 11v3"/>',
  info: '<circle cx="8" cy="8" r="6"/><path d="M8 7.2V11"/><circle cx="8" cy="5" r=".5" fill="currentColor"/>',
  ext: '<path d="M9 2.5h4.5V7M13.5 2.5L7.5 8.5M12 9.5v4H2.5V4h4"/>',
  shield: '<path d="M8 1.5l5 2v4c0 3.3-2.2 5.6-5 7-2.8-1.4-5-3.7-5-7v-4z"/>',
} as const

export type AppIconName = keyof typeof appIcons
export type LineIconName = keyof typeof lineIcons
