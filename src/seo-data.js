// Single source of truth for page titles / descriptions / sitemap.
// Used by the app (src/seo.js) and by scripts/postbuild.mjs (prerender + sitemap).
import { AREAS } from './data/areas.js';

export const SITE_URL = 'https://www.graceinteriorme.com';   // primary domain (non-www redirects here in Vercel)
export const BRAND = 'Grace Interior';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const PAGES = {
  '/': {
    title: 'Grace Interior | Interior Design & Home Maintenance, Dubai',
    description: 'Interior design, home renovation, AC repair, plumbing, electrical and handyman services across Dubai. Call 24/7 or book online with Grace Interior.',
    sitemap: true, priority: '1.0',
  },
  '/services': {
    title: 'AC, Plumbing, Electrical & Handyman Dubai | Grace Interior',
    description: 'Book AC cleaning and repair, electricians, plumbers, handyman and interior services in Dubai. Professional technicians and a satisfaction guarantee.',
    sitemap: true, priority: '0.9',
  },
  '/about': {
    title: 'About Us | Grace Interior Decoration L.L.C., Dubai',
    description: 'Grace Interior Decoration L.L.C. is a trusted interior design, decoration and property maintenance company in Dubai, UAE.',
    sitemap: true, priority: '0.6',
  },
  '/projects': {
    title: 'Our Projects & Before/After Work in Dubai | Grace Interior',
    description: 'See completed interior, renovation, AC, plumbing and electrical projects by Grace Interior across Dubai, including before-and-after results.',
    sitemap: true, priority: '0.7',
  },
  '/contact': {
    title: 'Contact Us | Grace Interior Decoration L.L.C., Dubai',
    description: 'Call, WhatsApp or message Grace Interior for a quote on interior design, AC, plumbing, electrical or handyman work in Dubai.',
    sitemap: true, priority: '0.8',
  },
  '/amc': {
    title: 'AC Annual Maintenance Contract (AMC) in Dubai | Grace Interior',
    description: 'Keep your AC running all year with a Grace Interior annual maintenance contract (AMC) for homes and villas in Dubai.',
    sitemap: true, priority: '0.6',
  },
  '/careers': {
    title: 'Careers | Join Grace Interior in Dubai',
    description: 'Join the Grace Interior team in Dubai. See open roles for technicians and interior professionals.',
    sitemap: true, priority: '0.3',
  },
  '/book': {
    title: 'Book a Service | Grace Interior, Dubai',
    description: 'Choose your service and book Grace Interior in minutes. We confirm on WhatsApp.',
    sitemap: false,
  },
  '/terms': {
    title: 'Terms & Conditions | Grace Interior',
    description: 'Terms and conditions for Grace Interior Decoration L.L.C. services in Dubai.',
    sitemap: false,
  },
  '/privacy': {
    title: 'Privacy Policy | Grace Interior',
    description: 'How Grace Interior Decoration L.L.C. collects and uses your information.',
    sitemap: false,
  },
};

const areaMeta = (a) => ({
  title: `AC Repair in ${a.name} | Grace Interior`,
  description: `Fast, affordable AC repair, cleaning and maintenance in ${a.name}, Dubai. Book online, WhatsApp or call Grace Interior.`,
  sitemap: true, priority: '0.5',
});

/** Every indexable/prerendered route: [{ path, title, description, sitemap, priority }] */
export const ROUTES = [
  ...Object.entries(PAGES).map(([path, m]) => ({ path, ...m })),
  ...AREAS.map((a) => ({ path: `/areas/${a.slug}`, ...areaMeta(a) })),
];

const BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

/** Metadata for a URL path. Unknown paths get noindex (the app shows the home page for them). */
export function metaFor(path) {
  const clean = (path || '/').replace(/\/+$/, '') || '/';
  const hit = BY_PATH.get(clean);
  if (hit) return { title: hit.title, description: hit.description, canonical: SITE_URL + (clean === '/' ? '/' : clean), noindex: false };
  const home = BY_PATH.get('/');
  return { title: home.title, description: home.description, canonical: SITE_URL + '/', noindex: true };
}
