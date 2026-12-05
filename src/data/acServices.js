// import { Brush, Wrench, Plug, Fuel, Bug, Snowflake } from 'lucide-react';

// // Ratings, review counts and prices were copied from your original site: keep only what is true.
// export const AC_REVIEWS_TOTAL = '3,346+';

// export const AC_GROUPS = [
//   {
//     id: 'cleaning', title: 'Cleaning', icon: Brush,
//     items: [
//       { id: 'split-ac-cleaning', name: 'Split AC Cleaning', accent: '#2457d6', price: 150, rating: 4.9, reviews: '2,353+',
//         desc: 'Professional split AC deep cleaning with filter wash & sanitization',
//         features: ['Indoor unit cleaning', 'Filter deep wash', 'Anti-bacterial treatment', 'Performance check'] },
//       { id: 'centralized-ac-cleaning', name: 'Centralized AC Cleaning', accent: '#6a3fd1', price: 350, rating: 5, reviews: '1,032+',
//         desc: 'Complete centralized HVAC system cleaning & duct sanitization',
//         features: ['Duct cleaning', 'AHU servicing', 'Coil cleaning', 'Air quality test'] },
//       { id: 'deep-ac-cleaning', name: 'Deep AC Cleaning', accent: '#0e9f8e', price: 250, rating: 4.8, reviews: '1,802+',
//         desc: 'High-pressure coil wash with complete unit disassembly & cleaning',
//         features: ['High-pressure wash', 'Coil chemical cleaning', 'Drain line flush', 'Full reassembly'] },
//       { id: 'full-ac-cleaning', name: 'Full AC Cleaning', accent: '#14804a', price: 400, rating: 4.9, reviews: '1,471+',
//         desc: 'Complete AC overhaul — every part dismantled, cleaned & optimized',
//         features: ['Full disassembly', 'Every component cleaned', 'Gas level check', 'Performance optimization'] },
//       { id: 'coil-cleaning', name: 'Coil Cleaning', accent: '#c26a0a', price: 300, rating: 5, reviews: '845+',
//         desc: 'Evaporator + condenser coil deep cleaning combo for best cooling',
//         features: ['Evaporator coil clean', 'Condenser coil clean', 'Chemical treatment', 'Cooling efficiency boost'] },
//     ],
//   },
//   {
//     id: 'repairs', title: 'Repairs', icon: Wrench,
//     items: [
//       { id: 'ac-repair', name: 'AC Repairs', accent: '#d9482f', price: 200, rating: 4.8, reviews: '2,109+',
//         desc: 'Expert diagnostics & repair for all AC brands — guaranteed fix',
//         features: ['Full diagnostics', 'Component repair', 'Gas top-up available', '60-day warranty'] },
//     ],
//   },
//   {
//     id: 'install', title: 'Installation & Replacement', icon: Plug,
//     note: 'Prices vary — get a free WhatsApp quote',
//     items: [
//       { id: 'split-ac-installation', name: 'Split AC Installation', accent: '#6a3fd1', quote: true, isNew: true, range: '300 – 800',
//         summary: 'Basic install AED 300–400 · With piping AED 350–600 · Villa AED 500–800',
//         desc: 'Professional split AC installation with copper piping, wiring & full commissioning',
//         features: ['Basic install from AED 300', 'With 3–5m piping AED 350–600', 'Villa/high-wall from AED 500', 'Tested & commissioned'] },
//       { id: 'villa-ac-installation', name: 'Full Villa AC Installation', accent: '#2457d6', quote: true, isNew: true, range: '500 – 10,000+',
//         summary: 'Small system AED 500–1,500 · Full villa AED 3,000–10,000+ depending on size & duct work',
//         desc: 'Complete villa central & ducted AC system installation — full duct work, wiring & commissioning',
//         features: ['Small system from 500', 'Full villa from 3,000', 'Duct design & installation', 'Brand & size dependent'] },
//       { id: 'split-ac-replacement', name: 'Split AC Replacement', accent: '#0e9f8e', quote: true, isNew: true, range: '300 – 500',
//         summary: 'Old-to-new split AC unit swap with removal, installation & commissioning',
//         desc: 'Old-to-new split AC unit swap — removal, installation & commissioning included',
//         features: ['Old unit safe removal', 'New unit installation', 'Piping reuse / replacement', 'Full commissioning'] },
//       { id: 'central-ac-replacement', name: 'Central AC Replacement', accent: '#6a3fd1', quote: true, isNew: true, range: '800 – 2,000+',
//         summary: 'Complete central AC system replacement with duct inspection & performance testing',
//         desc: 'Complete central AC system replacement with duct inspection & performance testing',
//         features: ['Full system removal', 'New system installation', 'Duct inspection', 'Performance testing'] },
//     ],
//   },
//   {
//     id: 'gas', title: 'Gas Refilling', icon: Fuel,
//     note: 'Price depends on gas type & unit — get a free quote',
//     items: [
//       { id: 'ac-gas-refilling', name: 'AC Gas Refilling', accent: '#14804a', quote: true, isNew: true, range: '150 – 600+',
//         summary: 'Split AC: 150–250 · Central AC: 300–600+',
//         desc: 'Refrigerant top-up for all AC types — R32, R410A & R22 supported',
//         features: ['Split AC: 150–250 per unit', 'Central AC: 300–600+', 'Leak detection included', 'Pressure test & performance check'] },
//     ],
//   },
//   {
//     id: 'mold', title: 'Mold Disinfection', icon: Bug,
//     note: 'Price depends on unit type & size — get a free quote',
//     items: [
//       { id: 'ac-mold-disinfection', name: 'AC Mold Disinfection', accent: '#d9482f', quote: true, isNew: true, range: '200 – 1,500+',
//         summary: 'Split AC: 200–400 per unit · Central AC / Duct: 500–1,500+',
//         desc: 'Professional anti-mold treatment for split & central AC systems — eliminates mold, bacteria & bad odours',
//         features: ['Split AC: 200–400 per unit', 'Central AC / Duct: 500–1,500+', 'Anti-mold chemical treatment', 'Air quality improvement'] },
//     ],
//   },
// ];

// export const EMERGENCY = {
//   id: 'emergency-vip',
//   name: 'Emergency VIP Service',
//   short: 'Emergency VIP',
//   sub: '24/7 priority same-hour response',
//   price: 500,
//   perks: ['24/7 instant response', 'Priority technician', 'Same-hour service', 'VIP treatment'],
// };

// /** WhatsApp link with a ready-made quotation message. */
// export const waLink = (site, name) => {
//   const text = encodeURIComponent(`Hi, I'd like a quotation for: ${name}`);
//   return `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${text}`;
// };

// /** WhatsApp link with any ready-made message. */
// export const waUrl = (site, text) =>
//   `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(text)}`;

// /** Everything the generic services tab needs for the AC page. */
// export const AC_PAGE = {
//   id: 'ac',
//   title: 'AC Services & Repairing',
//   icon: Snowflake,
//   intro: 'Choose a service below to book online. All services include professional technicians, genuine parts, and satisfaction guarantee.',
//   reviews: AC_REVIEWS_TOTAL,
//   groups: AC_GROUPS,
//   emergency: EMERGENCY,
// };


import { Brush, Wrench, Plug, Fuel, Bug } from 'lucide-react';
import LogoIcon from '../components/LogoIcon.jsx';

// Ratings and review counts were copied from your original site: keep only what is true.
export const AC_REVIEWS_TOTAL = '3,346+';

const QUOTE_NOTE = 'Get a free quote on WhatsApp';

export const AC_GROUPS = [
  {
    id: 'cleaning', title: 'Cleaning', icon: Brush,
    items: [
      { id: 'split-ac-cleaning', name: 'Split AC Cleaning', accent: '#2457d6', rating: 4.9, reviews: '2,353+',
        desc: 'Professional split AC deep cleaning with filter wash & sanitization',
        features: ['Indoor unit cleaning', 'Filter deep wash', 'Anti-bacterial treatment', 'Performance check'] },
      { id: 'centralized-ac-cleaning', name: 'Centralized AC Cleaning', accent: '#6a3fd1', rating: 5, reviews: '1,032+',
        desc: 'Complete centralized HVAC system cleaning & duct sanitization',
        features: ['Duct cleaning', 'AHU servicing', 'Coil cleaning', 'Air quality test'] },
      { id: 'deep-ac-cleaning', name: 'Deep AC Cleaning', accent: '#0e9f8e', rating: 4.8, reviews: '1,802+',
        desc: 'High-pressure coil wash with complete unit disassembly & cleaning',
        features: ['High-pressure wash', 'Coil chemical cleaning', 'Drain line flush', 'Full reassembly'] },
      { id: 'full-ac-cleaning', name: 'Full AC Cleaning', accent: '#14804a', rating: 4.9, reviews: '1,471+',
        desc: 'Complete AC overhaul — every part dismantled, cleaned & optimized',
        features: ['Full disassembly', 'Every component cleaned', 'Gas level check', 'Performance optimization'] },
      { id: 'coil-cleaning', name: 'Coil Cleaning', accent: '#c26a0a', rating: 5, reviews: '845+',
        desc: 'Evaporator + condenser coil deep cleaning combo for best cooling',
        features: ['Evaporator coil clean', 'Condenser coil clean', 'Chemical treatment', 'Cooling efficiency boost'] },
    ],
  },
  {
    id: 'repairs', title: 'Repairs', icon: Wrench,
    items: [
      { id: 'ac-repair', name: 'AC Repairs', accent: '#d9482f', rating: 4.8, reviews: '2,109+',
        desc: 'Expert diagnostics & repair for all AC brands — guaranteed fix',
        features: ['Full diagnostics', 'Component repair', 'Gas top-up available', '60-day warranty'] },
    ],
  },
  {
    id: 'install', title: 'Installation & Replacement', icon: Plug, note: QUOTE_NOTE,
    items: [
      { id: 'split-ac-installation', name: 'Split AC Installation', accent: '#6a3fd1', quote: true, isNew: true,
        desc: 'Professional split AC installation with copper piping, wiring & full commissioning',
        features: ['Basic installation', 'Installation with 3–5m piping', 'Villa / high-wall installation', 'Tested & commissioned'] },
      { id: 'villa-ac-installation', name: 'Full Villa AC Installation', accent: '#2457d6', quote: true, isNew: true,
        desc: 'Complete villa central & ducted AC system installation — full duct work, wiring & commissioning',
        features: ['Small systems', 'Full villa systems', 'Duct design & installation', 'Brand & size dependent'] },
      { id: 'split-ac-replacement', name: 'Split AC Replacement', accent: '#0e9f8e', quote: true, isNew: true,
        desc: 'Old-to-new split AC unit swap — removal, installation & commissioning included',
        features: ['Old unit safe removal', 'New unit installation', 'Piping reuse / replacement', 'Full commissioning'] },
      { id: 'central-ac-replacement', name: 'Central AC Replacement', accent: '#6a3fd1', quote: true, isNew: true,
        desc: 'Complete central AC system replacement with duct inspection & performance testing',
        features: ['Full system removal', 'New system installation', 'Duct inspection', 'Performance testing'] },
    ],
  },
  {
    id: 'gas', title: 'Gas Refilling', icon: Fuel, note: QUOTE_NOTE,
    items: [
      { id: 'ac-gas-refilling', name: 'AC Gas Refilling', accent: '#14804a', quote: true, isNew: true,
        desc: 'Refrigerant top-up for all AC types — R32, R410A & R22 supported',
        features: ['Split AC units', 'Central AC systems', 'Leak detection included', 'Pressure test & performance check'] },
    ],
  },
  {
    id: 'mold', title: 'Mold Disinfection', icon: Bug, note: QUOTE_NOTE,
    items: [
      { id: 'ac-mold-disinfection', name: 'AC Mold Disinfection', accent: '#d9482f', quote: true, isNew: true,
        desc: 'Professional anti-mold treatment for split & central AC systems — eliminates mold, bacteria & bad odours',
        features: ['Split AC units', 'Central AC & duct systems', 'Anti-mold chemical treatment', 'Air quality improvement'] },
    ],
  },
];

export const EMERGENCY = {
  id: 'emergency-vip',
  name: 'Emergency VIP Service',
  short: 'Emergency VIP',
  sub: '24/7 priority same-hour response',
  perks: ['24/7 instant response', 'Priority technician', 'Same-hour service', 'VIP treatment'],
};

/** WhatsApp link with any ready-made message. */
export const waUrl = (site, text) =>
  `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(text)}`;

/** WhatsApp link with a ready-made quotation message. */
export const waLink = (site, name) => waUrl(site, `Hi, I'd like a quotation for: ${name}`);

/** Everything the generic services tab needs for the AC page. */
export const AC_PAGE = {
  id: 'ac',
  title: 'AC Services & Repairing',
  icon: LogoIcon,
  intro: 'Choose a service below to book online. All services include professional technicians, genuine parts, and satisfaction guarantee.',
  reviews: AC_REVIEWS_TOTAL,
  groups: AC_GROUPS,
  emergency: EMERGENCY,
};