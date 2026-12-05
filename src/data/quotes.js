// import { Snowflake, Zap, Droplets, Hammer } from 'lucide-react';
// import { CATEGORIES } from './services.js';

// const handyman = CATEGORIES.find((c) => c.nav === 'Handyman');

// // DUMMY quotations for layout only: replace names and prices with your real ones.
// const HANDY_PRICES = [
//   'AED 80 – 150', 'AED 60 – 120', 'AED 50 – 100', 'AED 100 – 250',
//   'AED 60 – 120', 'AED 150 – 400', 'AED 80 – 150', 'AED 80 – 150',
// ];

// export const QUOTE_TABS = [
//   { id: 'ac', label: 'AC', icon: Snowflake, title: 'AC Services',
//     blurb: 'Repair, cleaning, gas and installation for your AC.',
//     items: [
//       { name: 'FREE AC Inspection', desc: 'Full diagnostics · Gas check · Performance report', price: 'FREE', book: 'free-inspection' },
//       { name: 'AC Repair', price: 'AED 150 – 400', book: 'repair' },
//       { name: 'AC Deep Cleaning', desc: 'Removes dust, mold and bacteria.', price: 'AED 150 – 250', book: 'cleaning' },
//       { name: 'Gas Top-up', price: 'AED 200 – 350', book: 'gas' },
//       { name: 'AC Installation', price: 'AED 250 – 500', book: 'install' },
//     ] },
//   { id: 'electrical', label: 'Electrical', icon: Zap, title: 'Electrical Works',
//     blurb: 'Electrical repairs and fittings for homes and villas.',
//     items: [
//       { name: 'Switch & Socket Repair', price: 'AED 80 – 150', book: 'electrical' },
//       { name: 'Light Fitting Installation', price: 'AED 100 – 200', book: 'electrical' },
//       { name: 'Circuit Breaker Check', price: 'AED 150 – 300', book: 'electrical' },
//     ] },
//   { id: 'plumbing', label: 'Plumbing', icon: Droplets, title: 'Plumbing Works',
//     blurb: 'Plumbing repairs and fittings for homes and villas.',
//     items: [
//       { name: 'Leak Repair', price: 'AED 100 – 250', book: 'plumbing' },
//       { name: 'Tap & Mixer Replacement', price: 'AED 90 – 180', book: 'plumbing' },
//       { name: 'Drain Unblocking', price: 'AED 120 – 300', book: 'plumbing' },
//     ] },
//   { id: 'handyman', label: 'Handyman', icon: Hammer, title: 'Handyman',
//     blurb: 'One call for everyday home fixes.',
//     items: handyman.items.map((i, n) => ({ name: i.label, price: HANDY_PRICES[n], book: i.service })),
//   },
// ];



// import { Snowflake, Zap, Droplets, Hammer } from 'lucide-react';

// // Tabs on /services and the service cards on the area pages.
// export const QUOTE_TABS = [
//   { id: 'ac', label: 'AC', icon: Snowflake, title: 'AC Services',
//     blurb: 'Repair, cleaning, gas and installation for your AC.' },
//   { id: 'electrical', label: 'Electrical', icon: Zap, title: 'Electrical Works',
//     blurb: 'Electrical repairs and fittings for homes and villas.' },
//   { id: 'plumbing', label: 'Plumbing', icon: Droplets, title: 'Plumbing Works',
//     blurb: 'Plumbing repairs and fittings for homes and villas.' },
//   { id: 'handyman', label: 'Handyman', icon: Hammer, title: 'Handyman',
//     blurb: 'One call for everyday home fixes.' },
// ];



import { Zap, Droplets, Hammer } from 'lucide-react';
import LogoIcon from '../components/LogoIcon.jsx';

// Tabs on /services and the service cards on the area pages.
export const QUOTE_TABS = [
  { id: 'ac', label: 'AC', icon: LogoIcon, title: 'AC Services',
    blurb: 'Repair, cleaning, gas and installation for your AC.' },
  { id: 'electrical', label: 'Electrical', icon: Zap, title: 'Electrical Works',
    blurb: 'Electrical repairs and fittings for homes and villas.' },
  { id: 'plumbing', label: 'Plumbing', icon: Droplets, title: 'Plumbing Works',
    blurb: 'Plumbing repairs and fittings for homes and villas.' },
  { id: 'handyman', label: 'Handyman', icon: Hammer, title: 'Handyman',
    blurb: 'One call for everyday home fixes.' },
];