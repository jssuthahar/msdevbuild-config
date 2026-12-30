/**
 * MSDEVBUILD identity, shared by every site. Site-specific values (URL, title,
 * analytics, Firebase, nav) stay in each site's own config.
 */
export const BRAND = {
  org: 'MSDEVBUILD',
  orgFull: 'Multi-Stack Dev Build',
  /** Shown everywhere as: MSDEVBUILD · Multi-Stack Dev Build (owner's decision, 13 Nov 2026). */
  brandLine: 'MSDEVBUILD · Multi-Stack Dev Build',
  author: 'Suthahar Jegatheesan',
  authorTitle: 'Cloud, AI & Mobile Solutions Architect',
  authorLocation: 'Malaysia',
  profile: 'https://suthahar.msdevbuild.com',
  /** The learner's own profile, one page for every MSDEVBUILD site (lives on msdevbuild-home). */
  myProfile: 'https://www.msdevbuild.com/profile/',
  main: 'https://msdevbuild.com',
  blog: 'https://blog.msdevbuild.com',
  azure: 'https://azure.msdevbuild.com',
  support: { url: 'https://buymeacoffee.com/jssuthahar', label: 'Buy me a coffee' },
  /** Footer and About page on every site: keeps MSDEVBUILD apart from Microsoft's MSBuild / Microsoft Build. */
  independence:
    'MSDEVBUILD (Multi-Stack Dev Build) is an independent learning platform and is not affiliated with or endorsed by Microsoft or GitHub. Exam codes such as AZ-900 refer to Microsoft exams; all practice material here is original.',
} as const;

/**
 * The support & referral popup on lesson pages (components/SupportReferralPopup.astro).
 * Coffee uses BRAND.support.url; LinkedIn shares `shareUrl` with `shareMessage`.
 */
export const SUPPORT_PROMPT = {
  shareUrl: 'https://www.msdevbuild.com/',
  shareMessage: [
    "I've been preparing for my Azure and AI certifications on MSDEVBUILD, and it's the most hands-on free resource I've found.",
    '',
    '☁️ Every lesson has a 3D simulation and a walkthrough of the Azure portal',
    '🧪 Practice labs and full mock exams that feel like the real test',
    '🐍 Python and System Design courses too',
    '💸 All free, and you don\'t need an Azure account',
    '',
    "If you're studying for AZ-900, AI-901, AZ-104 or any of the new AI exams, try it with me 👇",
  ].join('\n'),
  /** After the page has loaded. The brief asks for about 3 to 5 seconds. */
  delayMs: 4000,
} as const;

export type NetworkId = 'home' | 'profile' | 'edit';
export interface NetworkLink { id: NetworkId; label: string; href: string; icon: string }

/**
 * The common MSDEVBUILD menu, the same on every site (owner's decision, 2 Dec 2026):
 * Home · Profile · Edit profile, in a slim strip above each site's header
 * (components/NetworkBar.astro). Each site's own menu is unchanged below it.
 * "Profile" starts at the Community list and becomes the signed-in person's
 * public page (/u/{username}/) once their published username is found.
 */
export const NETWORK: readonly NetworkLink[] = [
  { id: 'home', label: 'Home', href: 'https://www.msdevbuild.com/', icon: '🏠' },
  { id: 'profile', label: 'Profile', href: 'https://www.msdevbuild.com/u/', icon: '👤' },
  { id: 'edit', label: 'Edit profile', href: BRAND.myProfile, icon: '✏️' },
];

/**
 * Google AdSense: one publisher account for every MSDEVBUILD site (approval is
 * account-level and covers msdevbuild.com and its subdomains). `adsTxt` is the
 * exact line every site must serve at /ads.txt. Ad *units* and placements stay
 * in each site; only the account lives here.
 */
export const ADSENSE = {
  client: 'ca-pub-3425499927549926',
  adsTxt: 'google.com, pub-3425499927549926, DIRECT, f08c47fec0942fa0',
} as const;

/** Google Analytics 4 measurement id per site (each site is its own GA property / stream). */
export const ANALYTICS = {
  home: 'G-VDEZG46KTH',
  blog: 'G-X0V2Y2GH4D',
  azure: 'G-WE1YPG1387',
} as const;

export interface SocialLink {
  id: string;
  name: string;
  href: string;
  /** Short glyph shown inside the round badge. */
  icon: string;
  /** Brand colour of the network. */
  color: string;
  /** True for the MSDEVBUILD company page rather than Suthahar's own profile. */
  org?: boolean;
}

export const SOCIAL: readonly SocialLink[] = [
  { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/jssuthahar', icon: 'in', color: '#0a66c2' },
  { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/@MSDEVBUILD?sub_confirmation=1', icon: '▶', color: '#ff0000' },
  { id: 'x', name: 'X', href: 'https://x.com/jssuthahar', icon: '𝕏', color: '#000000' },
  { id: 'github', name: 'GitHub', href: 'https://github.com/jssuthahar', icon: 'GH', color: '#24292f' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/msdevbuild/', icon: '◎', color: '#d62976' },
  { id: 'whatsapp', name: 'WhatsApp channel', href: 'https://whatsapp.com/channel/0029Va5j2rHEFeXcTlUhQB0J', icon: '✆', color: '#25d366' },
  { id: 'linkedin-org', name: 'MSDEVBUILD on LinkedIn', href: 'https://www.linkedin.com/company/31318247/', icon: 'in', color: '#0a66c2', org: true },
];

/**
 * One MSDEVBUILD and one Suthahar across every subdomain (www, azure, blog, suthahar).
 * Every site's JSON-LD uses these @ids, so search engines and AI assistants merge
 * them into a single Organization and a single Person instead of four of each.
 * The Organization lives on the main domain; the Person on the author page.
 */
export const ENTITY = {
  orgId: 'https://www.msdevbuild.com/#organization',
  personId: 'https://suthahar.msdevbuild.com/#person',
} as const;

/** The brand's own channels (not Suthahar's personal accounts). */
export const ORG_SAME_AS = [
  'https://www.youtube.com/@MSDEVBUILD',
  'https://www.linkedin.com/company/31318247/',
  'https://www.instagram.com/msdevbuild/',
  'https://whatsapp.com/channel/0029Va5j2rHEFeXcTlUhQB0J',
] as const;

/** The shared Organization node: identical on every page of every site. */
export function orgNode(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': ENTITY.orgId,
    name: BRAND.org,
    alternateName: [BRAND.orgFull, `${BRAND.org} (${BRAND.orgFull})`],
    slogan: BRAND.orgFull,
    url: 'https://www.msdevbuild.com/',
    logo: 'https://www.msdevbuild.com/icon-512.png',
    description: `${BRAND.org} (${BRAND.orgFull}) is a free learning platform for Azure certification practice, AI, Python, system design and cyber security, created by ${BRAND.author}.`,
    disambiguatingDescription: BRAND.independence,
    founder: { '@id': ENTITY.personId },
    sameAs: [...ORG_SAME_AS],
  };
}
