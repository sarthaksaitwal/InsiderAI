/**
 * Site-wide facts. Anything set to null has not been supplied by InsiderAI yet
 * and renders as a clearly marked placeholder. Fill these in before launch.
 */
export const site = {
  name: 'InsiderAI',
  description:
    'InsiderAI researches emerging AI, advises businesses, builds software products and shares technology knowledge.',
  email: null,
  location: null,
};

export const mainNav = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'What we do', to: '/what-we-do' },
  { label: 'Our work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

/** Social channels. Set `url` once the handle is confirmed. */
export const socials = [
  { label: 'LinkedIn', url: null },
  { label: 'Instagram', url: null },
  { label: 'X', url: null },
  { label: 'YouTube', url: null },
];

/**
 * InsiderAI runs 10+ Instagram pages on different technology topics.
 * Topics and URLs have not been supplied yet — add one entry per page.
 */
export const instagramPages = [];
export const instagramPageCount = '10+';
