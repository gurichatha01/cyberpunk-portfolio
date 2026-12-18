/* Boot-intro copy. Kept in content/* like everything else (§2). `delay` is the
   per-line fade-in offset in seconds; the intro hands over to the site on its
   own once BOOT_DURATION has passed, or straight away on a click or key. */

export interface BootLine {
  text: string;
  /** fade-in delay in seconds */
  delay: number;
}

export const BOOT_TITLE = 'GURI//OS';

export const BOOT_LINES: BootLine[] = [
  { text: 'GURMEHERDEEP SINGH CHATHA // PORTFOLIO', delay: 0.35 },
  { text: 'DATA ANALYST × PRODUCT BUILDER', delay: 0.7 },
  { text: 'LOADING PROJECTS · EXPERIENCE · STACK . . . OK', delay: 1.05 },
  { text: '> OPENING_', delay: 1.4 },
];

/** How long the intro stays up before opening the site on its own (ms). */
export const BOOT_DURATION = 2000;

export const BOOT_SKIP = 'click or press any key to skip ▸';

/** The top-bar toggle between the two layouts. */
export const VIEW_SWITCH = {
  label: 'VIEW',
  tabs: 'TABS',
  scroll: 'SCROLL',
  tabsHint: 'One section at a time, switched with tabs',
  scrollHint: 'Everything on one scrolling page',
};
