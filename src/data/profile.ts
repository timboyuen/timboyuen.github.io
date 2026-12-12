// Your name, pitch, links and site-wide text. Edit here; every page picks it up.

export const profile = {
  name: 'Timbo Yuen',
  partNumber: 'TY-2026',
  revision: '2026.12',
  title: 'Sr. Software Engineer',
  specialty: 'IoT · VR · Camera · Audio · Edge AI · Qualcomm stack',
  oneLine: 'From Qualcomm silicon to SLAM research. Engineer, researcher, founder-in-progress, musician.',
  location: 'Vancouver, BC, Canada',
  // Public addresses only (Cloudflare Email Routing forwards them). Never put a personal inbox here.
  email: {
    general: 'timbo@timboyuen.com',
    business: 'business@timboyuen.com',
    jobs: 'jobs@timboyuen.com',
    research: 'research@timboyuen.com',
  },
  photo: '/headshot.png',
  careerLocEstimate: '~250k',
  careerLocNote: 'Self-estimated lines of production C/C++/C# across my career (employer code is not public).',
};

// Social links. Leave url empty ('') to hide one. Shown in the header strip, footer and Personal page.
export const socials: { label: string; url: string; group: 'work' | 'social' | 'music' }[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/timboyuen/', group: 'work' },
  { label: 'GitHub', url: 'https://github.com/timboyuen', group: 'work' },
  { label: 'YouTube', url: 'https://www.youtube.com/channel/UC-of78wMN7cv0wP8Zm0BxWg', group: 'social' },
  { label: 'Instagram', url: 'https://www.instagram.com/timboyuen/', group: 'social' },
  { label: 'X / Twitter', url: 'https://twitter.com/Tranc3r', group: 'social' },
  // TODO: add your music profiles when ready.
  { label: 'SoundCloud', url: '', group: 'music' },
  { label: 'Spotify', url: '', group: 'music' },
  { label: 'Bandcamp', url: '', group: 'music' },
];

// Datasheet "sections": each page is one section of the sheet.
export const nav = [
  { href: '/', label: 'Overview', sec: '1' },
  { href: '/business/', label: 'Business', sec: '2' },
  { href: '/research/', label: 'Research', sec: '3' },
  { href: '/code/', label: 'Code', sec: '4' },
  { href: '/personal/', label: 'Personal', sec: '5' },
  { href: '/philanthropy/', label: 'Philanthropy', sec: '6' },
  { href: '/contact/', label: 'Contact', sec: '7' },
];

export const disclaimer =
  'Everything on this site, including opinions, commentary, reading notes, news and events, is my own personal opinion. ' +
  'It does not represent, and is not endorsed by, any employer, client, school or other organization named here. ' +
  'Mentioning an organization, product or event does not imply affiliation or sponsorship. Trademarks belong to their owners.';

export const shortDisclaimer = 'Personal opinions only. Not affiliated with or endorsed by any organization named.';
