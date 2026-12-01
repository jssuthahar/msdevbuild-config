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
} as const;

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
