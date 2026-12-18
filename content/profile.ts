/* PROFILE (module 01) copy — verbatim from the brief (§9). Bio is modelled as
   styled runs so the bold emphasis lives in content, not in the component. */

export interface BioRun {
  t: string;
  /** render emphasised (brighter) */
  b?: boolean;
}

export interface Chip {
  k: string;
  v: string;
}

export interface Cta {
  label: string;
  /** module index this CTA jumps to */
  to: number;
  /** primary (filled-on-hover yellow) vs ghost */
  primary?: boolean;
}

export interface Profile {
  eyebrow: string;
  /** the wordmark that decode-scrambles on reveal */
  name: string;
  fullName: string;
  role: { a: string; b: string };
  bio: BioRun[];
  chips: Chip[];
  ctas: Cta[];
  /** one-line pointer to the other layout */
  viewTip: { text: string; action: string };
}

export const PROFILE: Profile = {
  eyebrow: 'HELLO, I’M',
  name: 'GURI',
  fullName: 'GURMEHERDEEP SINGH CHATHA',
  role: { a: 'DATA ANALYST', b: 'PRODUCT BUILDER' },
  bio: [
    {
      t: 'I find the answers hiding in data, and I build products people actually use.',
      b: true,
    },
    {
      t: ' By day I’m a Data Analyst at Criteo, turning advertising data into clear decisions with SQL, Python and BigQuery. Outside work I design, build and ship my own apps end to end. Two are live, and I take on freelance builds.',
    },
  ],
  chips: [
    { k: 'NOW', v: 'DATA ANALYST @ CRITEO' },
    { k: 'BASED IN', v: 'GURUGRAM, INDIA' },
    { k: 'IN DATA SINCE', v: '2023' },
    { k: 'OPEN TO', v: 'FREELANCE BUILDS' },
  ],
  ctas: [
    { label: '▸ SEE MY PROJECTS', to: 1, primary: true },
    { label: '▸ MY EXPERIENCE', to: 2 },
    { label: '▸ GET IN TOUCH', to: 4 },
  ],
  viewTip: {
    text: 'PREFER ONE LONG PAGE?',
    action: 'TRY SCROLL VIEW ▸',
  },
};
