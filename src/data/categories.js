import { Sofa, Snowflake, Droplets, Zap, Hammer, ClipboardCheck } from 'lucide-react';

/**
 * The six service categories shown in the header menu, home page, services page, footer and booking page.
 * `img` is a fallback chain of files inside /public/media/ - drop your own photo in
 * /public/media/design/ with the first file name and it is picked up automatically.
 */
export const SERVICE_CATS = [
  { id: 'interior', title: 'Interior Design & Decoration', icon: Sofa,
    blurb: 'Stylish and functional spaces for your home or office.',
    img: ['design/svc-interior.jpg', 'services/bathroom-fittings-installation.png'],
    href: '/services?cat=interior' },
  { id: 'ac', title: 'AC Services', icon: Snowflake,
    blurb: 'Repair, maintenance, cleaning & installation.',
    img: ['design/svc-ac.jpg', 'services/ac-gas-refilling.png'],
    href: '/services?cat=ac' },
  { id: 'plumbing', title: 'Plumbing', icon: Droplets,
    blurb: 'Repairs, fittings & installation.',
    img: ['design/svc-plumbing.jpg', 'services/plumbing-works.png'],
    href: '/services?cat=plumbing' },
  { id: 'electrical', title: 'Electrical', icon: Zap,
    blurb: 'Installation, repairs & fault finding.',
    img: ['design/svc-electrical.jpg', 'services/electrical-works.png'],
    href: '/services?cat=electrical' },
  { id: 'handyman', title: 'Handyman', icon: Hammer,
    blurb: 'General repairs, assembly & home improvement.',
    img: ['design/svc-handyman.jpg', 'services/shelf-installation.png'],
    href: '/services?cat=handyman' },
  { id: 'amc', title: 'AMC', icon: ClipboardCheck,
    blurb: 'Annual maintenance contracts for worry-free service.',
    img: ['design/svc-amc.jpg', 'services/deep-ac-cleaning.png'],
    href: '/amc' },
];

export const HOME_CATS = SERVICE_CATS.filter((c) => c.id !== 'amc');
