/* Module navigation. All copy lives in content/* (§2) — edit labels here,
   never in the components. `short` is what the mobile bottom bar shows so the
   five items never overflow at 320px (§5); `label` is the desktop nav. */

export interface NavItem {
  /** stable id, used as React key and for the tablist aria wiring */
  id: string;
  /** two-digit module number shown as the dim prefix */
  no: string;
  /** desktop nav label */
  label: string;
  /** mobile bottom-bar label — kept short so 5 fit at 320px */
  short: string;
}

export const NAV: NavItem[] = [
  { id: 'profile',  no: '01', label: 'ABOUT',      short: 'ABOUT' },
  { id: 'builds',   no: '02', label: 'PROJECTS',   short: 'PROJECTS' },
  { id: 'journey',  no: '03', label: 'EXPERIENCE', short: 'CAREER' },
  { id: 'stack',    no: '04', label: 'STACK',      short: 'STACK' },
  { id: 'transmit', no: '05', label: 'CONTACT',    short: 'CONTACT' },
];

/** Keyboard legend in the bottom hint bar (desktop only). */
export const HINT = 'PRESS 1–5 TO SWITCH SECTIONS · ← → TO MOVE THROUGH EXPERIENCE';
