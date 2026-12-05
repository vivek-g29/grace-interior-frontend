// import { Search, Snowflake, Zap, Droplets, Hammer } from 'lucide-react';
// import { CATEGORIES } from './services.js';

// const handyman = CATEGORIES.find((c) => c.nav === 'Handyman');

// // Add `price: 150` (AED) to any item to show its price.
// export const CATALOG = [
//   { group: 'Inspection', icon: Search, items: [
//        { id: 'free-inspection', label: 'FREE AC Inspection with Repair Service',
//       desc: 'Full diagnostics · Gas check · Performance report', free: true,
//       perks: ['Certified technician', 'Same day available'] },
//   ] },
//   { group: 'AC Services', icon: Snowflake, items: [
//     { id: 'repair', label: 'AC Repair' },
//     { id: 'cleaning', label: 'AC Deep Cleaning',
//       desc: 'Removes dust, mold and bacteria — improves airflow and reduces energy bills.' },
//     { id: 'gas', label: 'Gas Top-up' },
//     { id: 'install', label: 'AC Installation' },
//   ] },
//   { group: 'Electrical', icon: Zap, items: [
//     { id: 'electrical', label: 'Electrical Works', desc: 'Electrical repairs and fittings for homes and villas.' },
//   ] },
//   { group: 'Plumbing', icon: Droplets, items: [
//     { id: 'plumbing', label: 'Plumbing Works', desc: 'Plumbing repairs and fittings for homes and villas.' },
//   ] },
//   { group: 'Handyman', icon: Hammer, items: [
//     { id: 'handyman', label: 'General Handyman Visit', desc: 'One call for everyday home fixes.' },
//     ...handyman.items.map((i) => ({ id: i.service, label: i.label })),
//   ] },
// ];

// export const ALL_ITEMS = CATALOG.flatMap((g) => g.items);

// // Placeholder slots: replace with your real hours (max 40 characters each).
// export const TIME_SLOTS = ['Morning (8am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)'];









// import { Search, Siren, Zap, Droplets, Hammer } from 'lucide-react';
// import { CATEGORIES } from './services.js';
// import { AC_GROUPS, EMERGENCY } from './acServices.js';

// const handyman = CATEGORIES.find((c) => c.nav === 'Handyman');

// // AC groups come from acServices.js so /services, /book and the home page always match.
// const acGroups = AC_GROUPS.map((g) => ({
//   group: g.title,
//   icon: g.icon,
//   note: g.note,
//   items: g.items.map((i) => (i.quote
//     ? { id: i.id, label: i.name, desc: i.summary, range: i.range, quote: true }
//     : { id: i.id, label: i.name, desc: i.desc, price: i.price })),
// }));

// export const CATALOG = [
//   { group: 'Inspection', icon: Search, items: [
//     { id: 'free-inspection', label: 'FREE AC Inspection with Repair Service',
//       desc: 'Full diagnostics · Gas check · Performance report', free: true,
//       perks: ['Certified technician', 'Same day available'] },
//   ] },
//   ...acGroups,
//   { group: 'Emergency', icon: Siren, care: true, items: [
//     { id: EMERGENCY.id, label: EMERGENCY.short, desc: '24/7 priority same-hour service', price: EMERGENCY.price },
//   ] },
//   { group: 'Electrical', icon: Zap, items: [
//     { id: 'electrical', label: 'Electrical Works', desc: 'Electrical repairs and fittings for homes and villas.' },
//   ] },
//   { group: 'Plumbing', icon: Droplets, items: [
//     { id: 'plumbing', label: 'Plumbing Works', desc: 'Plumbing repairs and fittings for homes and villas.' },
//   ] },
//   { group: 'Handyman', icon: Hammer, items: [
//     { id: 'handyman', label: 'General Handyman Visit', desc: 'One call for everyday home fixes.' },
//     ...handyman.items.map((i) => ({ id: i.service, label: i.label })),
//   ] },
// ];

// export const ALL_ITEMS = CATALOG.flatMap((g) => g.items);

// // Old links such as /book?service=repair still work.
// export const LEGACY_IDS = { repair: 'ac-repair', cleaning: 'deep-ac-cleaning' };

// // Placeholder slots: replace with your real hours (max 40 characters each).
// export const TIME_SLOTS = ['Morning (8am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)'];




// import { Search, Siren } from 'lucide-react';
// import { AC_GROUPS, EMERGENCY } from './acServices.js';
// import { ELECTRICAL_PAGE, PLUMBING_PAGE, HANDYMAN_PAGE } from './tradeServices.js';

// // Every category comes from its data file, so /services and /book always match.
// const toBookGroups = (groups) => groups.map((g) => ({
//   group: g.title,
//   icon: g.icon,
//   note: g.note,
//   items: g.items.map((i) => (i.quote
//     ? { id: i.id, label: i.name, desc: i.summary, range: i.range, quote: true }
//     : { id: i.id, label: i.name, desc: i.desc, price: i.price })),
// }));

// export const CATALOG = [
//   { group: 'Inspection', icon: Search, items: [
//     { id: 'free-inspection', label: 'FREE AC Inspection with Repair Service',
//       desc: 'Full diagnostics · Gas check · Performance report', free: true,
//       perks: ['Certified technician', 'Same day available'] },
//   ] },
//   ...toBookGroups(AC_GROUPS),
//   { group: 'Emergency', icon: Siren, care: true, items: [
//     { id: EMERGENCY.id, label: EMERGENCY.short, desc: '24/7 priority same-hour service', price: EMERGENCY.price },
//   ] },
//   ...toBookGroups(ELECTRICAL_PAGE.groups),
//   ...toBookGroups(PLUMBING_PAGE.groups),
//   ...toBookGroups(HANDYMAN_PAGE.groups),
// ];

// export const ALL_ITEMS = CATALOG.flatMap((g) => g.items);

// // Old links such as /book?service=repair still work.
// export const LEGACY_IDS = {
//   repair: 'ac-repair',
//   cleaning: 'deep-ac-cleaning',
//   electrical: 'switch-socket-repair',
//   plumbing: 'leak-repair',
//   handyman: 'door-lock-repair',
// };

// // Placeholder slots: replace with your real hours (max 40 characters each).
// export const TIME_SLOTS = ['Morning (8am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)'];



import { Search, Siren } from 'lucide-react';
import { AC_GROUPS, EMERGENCY } from './acServices.js';
import { ELECTRICAL_PAGE, PLUMBING_PAGE, HANDYMAN_PAGE } from './tradeServices.js';

// Every category comes from its data file, so /services and /book always match.
const toBookGroups = (groups) => groups.map((g) => ({
  group: g.title,
  icon: g.icon,
  note: g.note,
  items: g.items.map((i) => ({ id: i.id, label: i.name, desc: i.desc, quote: Boolean(i.quote) })),
}));

export const CATALOG = [
  { group: 'Inspection', icon: Search, items: [
    { id: 'free-inspection', label: 'FREE AC Inspection with Repair Service',
      desc: 'Full diagnostics · Gas check · Performance report', free: true,
      perks: ['Certified technician', 'Same day available'] },
  ] },
  ...toBookGroups(AC_GROUPS),
  { group: 'Emergency', icon: Siren, care: true, items: [
    { id: EMERGENCY.id, label: EMERGENCY.short, desc: '24/7 priority same-hour service' },
  ] },
  ...toBookGroups(ELECTRICAL_PAGE.groups),
  ...toBookGroups(PLUMBING_PAGE.groups),
  ...toBookGroups(HANDYMAN_PAGE.groups),
];

export const ALL_ITEMS = CATALOG.flatMap((g) => g.items);

// Old links such as /book?service=repair still work.
export const LEGACY_IDS = {
  repair: 'ac-repair',
  cleaning: 'deep-ac-cleaning',
  electrical: 'switch-socket-repair',
  plumbing: 'leak-repair',
  handyman: 'door-lock-repair',
};

// Placeholder slots: replace with your real hours (max 40 characters each).
export const TIME_SLOTS = ['Morning (8am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)'];