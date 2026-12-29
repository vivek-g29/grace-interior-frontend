import { Sofa, Snowflake, Droplets, Zap, Hammer, ClipboardCheck, Ruler, Wrench } from 'lucide-react';

/**
 * The three main service categories (plus AMC) shown in the header menu, home page, services page, footer and booking page.
 * `img` is a fallback chain of files inside /public/media/ - drop your own photo in
 * /public/media/design/ with the first file name and it is picked up automatically.
 */
export const SERVICE_CATS = [
  { id: 'design', title: 'Interior Design', icon: Ruler,
    blurb: 'Consultation, space planning and lighting design.',
    img: ['design/svc-interior.jpg', 'hero-dubai.jpg'],
    href: '/services?cat=design' },
  { id: 'decoration', title: 'Interior Decoration', icon: Sofa,
    blurb: 'Styling, wall finishes, curtains and furniture.',
    img: ['design/svc-decoration.jpg', 'services/painting-touch-up.png', 'services/bathroom-fittings-installation.png'],
    href: '/services?cat=decoration' },
  { id: 'fitout', title: 'Interior Fit-Out', icon: Wrench,
    blurb: 'Electrical, plumbing, AC and handyman works.',
    img: ['design/svc-fitout.jpg', 'services/electrical-works.png'],
    href: '/services?cat=fitout',
    children: [
      { id: 'electrical', title: 'Electrical Works', icon: Zap, href: '/services?cat=electrical' },
      { id: 'plumbing', title: 'Plumbing Works', icon: Droplets, href: '/services?cat=plumbing' },
      { id: 'ac', title: 'AC Installation & Works', icon: Snowflake, href: '/services?cat=ac' },
      { id: 'handyman', title: 'Handyman & Installation Works', icon: Hammer, href: '/services?cat=handyman' },
    ] },
  { id: 'amc', title: 'AMC', icon: ClipboardCheck,
    blurb: 'Annual maintenance contracts for worry-free service.',
    img: ['design/svc-amc.jpg', 'services/deep-ac-cleaning.png'],
    href: '/amc' },
];

export const HOME_CATS = SERVICE_CATS.filter((c) => c.id !== 'amc');
