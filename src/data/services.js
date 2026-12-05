import { Zap, Droplets, Hammer } from 'lucide-react';
import LogoIcon from '../components/LogoIcon.jsx';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const CATEGORIES = [
    { nav: 'AC', icon: LogoIcon, title: 'AC Services', text: 'Repair, cleaning, gas and installation for your AC.',
    service: 'ac-repair', cta: 'Book AC Service',
    items: [
      { label: 'Split AC Cleaning', service: 'split-ac-cleaning' },
      { label: 'Centralized AC Cleaning', service: 'centralized-ac-cleaning' },
      { label: 'Deep AC Cleaning', service: 'deep-ac-cleaning' },
      { label: 'Full AC Cleaning', service: 'full-ac-cleaning' },
      { label: 'Coil Cleaning', service: 'coil-cleaning' },
      { label: 'AC Repairs', service: 'ac-repair' },
      { label: 'Emergency VIP', service: 'emergency-vip' },
    ] },
   { nav: 'Electrical', icon: Zap, title: 'Electrical Works', text: 'Electrical repairs and fittings for homes and villas.',
    service: 'switch-socket-repair', cta: 'Book Electrician',
    items: [
      { label: 'Switch & Socket Repair', service: 'switch-socket-repair' },
      { label: 'Wiring & Fault Finding', service: 'wiring-fault-finding' },
      { label: 'DB & Circuit Breaker Repair', service: 'db-breaker-repair' },
      { label: 'Light & Fan Installation', service: 'light-fan-installation' },
      { label: 'LED & Spotlight Installation', service: 'led-spotlight-installation' },
    ] },
  { nav: 'Plumbing', icon: Droplets, title: 'Plumbing Works', text: 'Plumbing repairs and fittings for homes and villas.',
    service: 'leak-repair', cta: 'Book Plumber',
    items: [
      { label: 'Leak Detection & Repair', service: 'leak-repair' },
      { label: 'Drain Unblocking', service: 'drain-unblocking' },
      { label: 'Water Heater Repair', service: 'water-heater-repair' },
      { label: 'Tap & Mixer Replacement', service: 'tap-mixer-replacement' },
      { label: 'Bathroom & Kitchen Fittings', service: 'bathroom-fittings-installation' },
    ] },
   { nav: 'Handyman', icon: Hammer, title: 'Handyman', text: 'One call for everyday home fixes.',
    service: 'door-lock-repair', cta: 'Book Handyman',
    items: [
      { label: 'Door Lock Repair', service: 'door-lock-repair' },
      { label: 'Door Handle Fitting', service: 'door-handle-fitting' },
      { label: 'Curtain Fixing', service: 'curtain-fixing' },
      { label: 'Furniture Assembly', service: 'furniture-assembly' },
      { label: 'Shelf Installation', service: 'shelf-installation' },
      { label: 'Painting Touch-up', service: 'painting-touch-up' },
    ] },
];