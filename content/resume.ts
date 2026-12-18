/* Résumé content (§7) — the professional, bullet-point version of the
   operator's career. Kept separate from the JOURNEY narrative (which is
   first-person story) so /resume can read like a real CV, but the facts
   (dates, roles, orgs) must stay in step with content/journey.ts. */

export const RESUME_SUMMARY =
  'Data Analyst with nearly four years across adtech (Criteo) and consumer tech (Mylo), plus a habit of shipping my own products end to end. I turn messy business questions into SQL, Python and dashboards that someone actually acts on: 250+ analytics requests resolved at Criteo, ₹20 to ₹25 lakh in credit notes recovered through a logistics cost audit at Mylo, and two live products (one paid) built solo on Next.js and Supabase. Strongest at root-cause analysis, reporting automation and explaining numbers to people who don’t want numbers.';

export interface ResumeRole {
  org: string;
  title: string;
  location: string;
  dates: string;
  /** optional one-line context shown under the dates */
  note?: string;
  bullets: string[];
}

export const RESUME_ROLES: ResumeRole[] = [
  {
    org: 'Criteo',
    title: 'Data Analyst, Global Client Operations Center (AMS, previously APAC)',
    location: 'Gurgaon, India',
    dates: 'Oct 2024 to Present',
    bullets: [
      'Resolved 250+ analytics requests (data pulls, ad-hoc reporting, campaign performance, delivery troubleshooting, margin analysis and audience creation), consistently within SLA.',
      'Run root-cause analysis on KPI drops, pacing issues, under/over-delivery and reporting discrepancies using event-level and historical data in Hive and SQL.',
      'Moved from the APAC desk to the Americas (AMS) desk, adapting analysis to different campaign structures, client expectations and regional requirements.',
      'Own recurring reports and analytical tools in Python, Tableau and internal platforms; automated repeat workflows to cut turnaround time and manual effort.',
      'Review queries and QA work for junior analysts, and built the team’s one-stop onboarding resource for new joiners.',
      'Write concise executive summaries that turn complex analyses into clear decisions and follow-ups for commercial teams.',
      'Recognised by colleagues through Criteo’s Spotlight peer-recognition programme (2026).',
    ],
  },
  {
    org: 'Independent',
    title: 'Product Builder (Freelance)',
    location: 'Remote',
    dates: '2026 to Present',
    bullets: [
      'Design, build and ship web products solo, end to end: product scoping, UX, database design, auth, payments and deployment.',
      'Launched two live products, AUXD and LORES (paid, via Razorpay); see Projects below.',
      'Take on freelance builds of custom web apps, dashboards and reporting tools for small businesses.',
    ],
  },
  {
    org: 'Mylo',
    title: 'Data Analyst',
    location: 'Gurgaon, India',
    dates: 'Sep 2023 to Oct 2024',
    note: 'Converted to full-time after the internship below.',
    bullets: [
      'Owned analytics for supply chain, operations and finance using SQL, Python, Power BI and BigQuery.',
      'Audited logistics invoices against modelled costs and recovered ₹20 to ₹25 lakh in credit notes within four months.',
      "Rebuilt Delhivery's B2C logistics cost logic to within 5% of actual delivery costs, making shipping costs predictable before invoicing.",
      'Built and maintained the P&L dashboard tracking key financial and operational metrics for leadership.',
      'Built decision dashboards combining Dynamic Reorder Rate (DRR) with real-time shipment tracking to reduce stockouts.',
      'Designed and monitored A/B tests, forecast demand with linear regression, and automated marketing analytics through the Google Ads API.',
    ],
  },
  {
    org: 'Mylo',
    title: 'Product Analyst Intern',
    location: 'Gurgaon, India',
    dates: 'Jan 2023 to Aug 2023',
    bullets: [
      'Analysed product and user-behaviour data for a parenting platform with 10M+ users, building cohort analyses and product-metric dashboards in SQL.',
    ],
  },
];

/** Résumé-specific project bullets, keyed by tape id in content/projects.ts.
    The console copy is written to sell the product; these say what was built. */
export const RESUME_PROJECT_BULLETS: Record<string, string[]> = {
  auxd: [
    'Album-first social platform for music: ratings out of 5 (plus a 6th star for favourites), short reviews called Takes, and taste-based profiles.',
    'Built solo on Next.js, TypeScript and Supabase (PostgreSQL + auth), with the album catalogue sourced from MusicBrainz.',
    'Discovery runs through people and their taste, not an algorithm. Works alongside Spotify and Apple Music instead of replacing them.',
  ],
  lores: [
    'Turns a WhatsApp chat export into a designed PDF report, with six modes such as Group Wrapped, Ride or Die and Roast.',
    'Chat parsing runs on the user’s own device for privacy; Gemini writes the narrative and Razorpay handles payments.',
    'Live and paid. Built solo, from parsing and prompt design to checkout and deployment.',
  ],
};

export interface SkillGroup {
  label: string;
  items: string[];
}

export const RESUME_SKILLS: SkillGroup[] = [
  { label: 'Languages', items: ['SQL', 'Python (Pandas, NumPy)', 'PL/SQL', 'TypeScript'] },
  { label: 'Data & Cloud', items: ['BigQuery', 'Hive', 'Google Cloud', 'MySQL', 'PostgreSQL', 'MongoDB'] },
  { label: 'BI & Reporting', items: ['Tableau', 'Power BI', 'Excel', 'Executive summaries'] },
  {
    label: 'Analytics methods',
    items: ['Root-cause analysis', 'A/B testing', 'Demand forecasting', 'Cohort analysis', 'P&L and cost modelling'],
  },
  {
    label: 'Product & Engineering',
    items: ['Next.js', 'React', 'Supabase', 'Vercel', 'Razorpay', 'Gemini API', 'Google Ads API', 'Git / Gerrit'],
  },
];

export const RESUME_EDU = {
  degree: 'B.Tech, Electronic & Computer Engineering',
  school: 'Thapar Institute of Engineering & Technology, Patiala',
  dates: 'Aug 2019 to Jul 2023',
  extra:
    'Built a 3D-printed photogrammetry scanner (SolidWorks rig plus a Flutter Android app that turned photos into 3D models). Hospitality Head, Thapar Adventure Club core team, for three years. Electives included Deep Learning for Computer Vision, Blockchain and AR/VR.',
};

export const RESUME_CERT = 'Google: Foundations: Data, Data, Everywhere';
