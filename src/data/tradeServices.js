// import { Zap, Droplets, Droplet, Wrench, Lightbulb, Hammer, Paintbrush } from 'lucide-react';

// // DUMMY DATA: names, prices, ratings and review counts are placeholders. Replace with your real ones.

// export const ELECTRICAL_PAGE = {
//   id: 'electrical',
//   title: 'Electrical Works',
//   icon: Zap,
//   intro: 'Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
//   reviews: '1,900+',
//   groups: [
//     {
//       id: 'electrical-repairs', title: 'Electrical Repairs', icon: Wrench,
//       items: [
//         { id: 'switch-socket-repair', name: 'Switch & Socket Repair', accent: '#0e9f8e', price: 80, rating: 4.8, reviews: '640+',
//           desc: 'Repair or replace faulty switches, sockets and cover plates',
//           features: ['Fault diagnosis', 'Switch & socket replacement', 'Safety testing', 'Same-day service'] },
//         { id: 'wiring-fault-finding', name: 'Wiring & Fault Finding', accent: '#c26a0a', price: 150, rating: 4.9, reviews: '520+',
//           desc: 'Trace and fix tripping, flickering or dead circuits',
//           features: ['Circuit testing', 'Fault tracing', 'Wiring repair', 'Safety report'] },
//         { id: 'db-breaker-repair', name: 'DB & Circuit Breaker Repair', accent: '#2457d6', price: 200, rating: 4.7, reviews: '310+',
//           desc: 'Repair or replace distribution board parts and breakers',
//           features: ['DB inspection', 'Breaker replacement', 'Load check', 'Circuit labelling'] },
//       ],
//     },
//     {
//       id: 'electrical-install', title: 'Electrical Installation', icon: Lightbulb,
//       items: [
//         { id: 'light-fan-installation', name: 'Light & Fan Installation', accent: '#6a3fd1', price: 120, rating: 4.8, reviews: '430+',
//           desc: 'Neat installation of ceiling lights, chandeliers and fans',
//           features: ['Fixture mounting', 'Wiring & connection', 'Testing', 'Old fitting removal'] },
//         { id: 'led-spotlight-installation', name: 'LED & Spotlight Installation', accent: '#14804a', quote: true, isNew: true,
//           range: '150 – 800+', summary: 'Price depends on the number of lights — get a free quote',
//           desc: 'Recessed LED and spotlight installation for rooms and villas',
//           features: ['Ceiling cut-outs', 'Driver & wiring', 'Dimmer options', 'Clean finish'] },
//       ],
//     },
//   ],
// };

// export const PLUMBING_PAGE = {
//   id: 'plumbing',
//   title: 'Plumbing Works',
//   icon: Droplets,
//   intro: 'Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
//   reviews: '1,500+',
//   groups: [
//     {
//       id: 'plumbing-repairs', title: 'Plumbing Repairs', icon: Wrench,
//       items: [
//         { id: 'leak-repair', name: 'Leak Detection & Repair', accent: '#2457d6', price: 150, rating: 4.9, reviews: '580+',
//           desc: 'Find and fix leaking pipes, joints and fittings',
//           features: ['Leak detection', 'Pipe & joint repair', 'Pressure test', 'Clean-up after work'] },
//         { id: 'drain-unblocking', name: 'Drain Unblocking', accent: '#0e9f8e', price: 120, rating: 4.8, reviews: '490+',
//           desc: 'Clear blocked sinks, floor drains and bathroom drains',
//           features: ['Blockage removal', 'Drain line flush', 'Odour check', 'Flow test'] },
//         { id: 'water-heater-repair', name: 'Water Heater Repair', accent: '#d9482f', price: 180, rating: 4.7, reviews: '270+',
//           desc: 'Repair or replace heaters, thermostats and heating elements',
//           features: ['Heater diagnosis', 'Thermostat & element repair', 'Safety check', 'Hot water test'] },
//       ],
//     },
//     {
//       id: 'plumbing-fittings', title: 'Plumbing Fittings', icon: Droplet,
//       items: [
//         { id: 'tap-mixer-replacement', name: 'Tap & Mixer Replacement', accent: '#c26a0a', price: 90, rating: 4.8, reviews: '360+',
//           desc: 'Fit-only or supply-and-fit replacement of taps and mixers',
//           features: ['Old tap removal', 'New tap fitting', 'Leak check', 'Sealing & finishing'] },
//         { id: 'bathroom-fittings-installation', name: 'Bathroom & Kitchen Fittings', accent: '#6a3fd1', quote: true, isNew: true,
//           range: '150 – 900+', summary: 'Price depends on the fittings and work involved',
//           desc: 'Installation of basins, toilets, showers and kitchen sinks',
//           features: ['Basin & WC fitting', 'Shower installation', 'Kitchen sink fitting', 'Pressure & leak test'] },
//       ],
//     },
//   ],
// };


// export const HANDYMAN_PAGE = {
//   id: 'handyman',
//   title: 'Handyman Services',
//   icon: Hammer,
//   intro: 'One call for everyday home fixes. Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
//   reviews: '2,200+',
//   groups: [
//     {
//       id: 'handyman-fixing', title: 'Fixing & Fitting', icon: Wrench,
//       items: [
//         { id: 'door-lock-repair', name: 'Door Lock Repair', accent: '#0e9f8e', price: 120, rating: 4.8, reviews: '410+',
//           desc: 'Repair, re-key or replace faulty door locks and cylinders',
//           features: ['Lock diagnosis', 'Repair or replacement', 'Re-keying', 'Smooth-operation test'] },
//         { id: 'door-handle-fitting', name: 'Door Handle Fitting', accent: '#2457d6', price: 80, rating: 4.7, reviews: '290+',
//           desc: 'Fit or replace door handles, knobs and latches',
//           features: ['Old handle removal', 'New handle fitting', 'Alignment check', 'Clean finish'] },
//         { id: 'curtain-fixing', name: 'Curtain Fixing', accent: '#6a3fd1', price: 100, rating: 4.8, reviews: '360+',
//           desc: 'Curtain rails, rods and blinds fitted straight and secure',
//           features: ['Rail & rod mounting', 'Blinds installation', 'Level & measure', 'Wall-safe fixing'] },
//       ],
//     },
//     {
//       id: 'handyman-assembly', title: 'Assembly & Finishing', icon: Paintbrush,
//       items: [
//         { id: 'furniture-assembly', name: 'Furniture Assembly', accent: '#c26a0a', price: 150, rating: 4.9, reviews: '520+',
//           desc: 'Beds, wardrobes, desks and more assembled properly',
//           features: ['Full assembly', 'Wall anchoring', 'Stability check', 'Packaging removal'] },
//         { id: 'shelf-installation', name: 'Shelf & TV Mounting', accent: '#14804a', price: 90, rating: 4.8, reviews: '330+',
//           desc: 'Shelves, mirrors, frames and TV brackets mounted level',
//           features: ['Wall scan', 'Level mounting', 'Secure fixings', 'Cable tidy'] },
//         { id: 'painting-touch-up', name: 'Painting Touch-up', accent: '#d9482f', quote: true, isNew: true,
//           range: '150 – 600+', summary: 'Price depends on the area and number of walls — get a free quote',
//           desc: 'Patch, sand and repaint marks, holes and small areas',
//           features: ['Surface preparation', 'Patching & sanding', 'Colour matching', 'Clean-up'] },
//       ],
//     },
//   ],
// };



import { Zap, Droplets, Droplet, Wrench, Lightbulb, Hammer, Paintbrush } from 'lucide-react';

// DUMMY DATA: names, ratings and review counts are placeholders. Replace with your real ones.

export const ELECTRICAL_PAGE = {
  id: 'electrical',
  title: 'Electrical Works',
  icon: Zap,
  intro: 'Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
  reviews: '1,900+',
  groups: [
    {
      id: 'electrical-repairs', title: 'Electrical Repairs', icon: Wrench,
      items: [
        { id: 'switch-socket-repair', name: 'Switch & Socket Repair', accent: '#0e9f8e', rating: 4.8, reviews: '640+',
          desc: 'Repair or replace faulty switches, sockets and cover plates',
          features: ['Fault diagnosis', 'Switch & socket replacement', 'Safety testing', 'Same-day service'] },
        { id: 'wiring-fault-finding', name: 'Wiring & Fault Finding', accent: '#c26a0a', rating: 4.9, reviews: '520+',
          desc: 'Trace and fix tripping, flickering or dead circuits',
          features: ['Circuit testing', 'Fault tracing', 'Wiring repair', 'Safety report'] },
        { id: 'db-breaker-repair', name: 'DB & Circuit Breaker Repair', accent: '#2457d6', rating: 4.7, reviews: '310+',
          desc: 'Repair or replace distribution board parts and breakers',
          features: ['DB inspection', 'Breaker replacement', 'Load check', 'Circuit labelling'] },
      ],
    },
    {
      id: 'electrical-install', title: 'Electrical Installation', icon: Lightbulb,
      items: [
        { id: 'light-fan-installation', name: 'Light & Fan Installation', accent: '#6a3fd1', rating: 4.8, reviews: '430+',
          desc: 'Neat installation of ceiling lights, chandeliers and fans',
          features: ['Fixture mounting', 'Wiring & connection', 'Testing', 'Old fitting removal'] },
        { id: 'led-spotlight-installation', name: 'LED & Spotlight Installation', accent: '#14804a', quote: true, isNew: true,
          desc: 'Recessed LED and spotlight installation for rooms and villas',
          features: ['Ceiling cut-outs', 'Driver & wiring', 'Dimmer options', 'Clean finish'] },
      ],
    },
  ],
};

export const PLUMBING_PAGE = {
  id: 'plumbing',
  title: 'Plumbing Works',
  icon: Droplets,
  intro: 'Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
  reviews: '1,500+',
  groups: [
    {
      id: 'plumbing-repairs', title: 'Plumbing Repairs', icon: Wrench,
      items: [
        { id: 'leak-repair', name: 'Leak Detection & Repair', accent: '#2457d6', rating: 4.9, reviews: '580+',
          desc: 'Find and fix leaking pipes, joints and fittings',
          features: ['Leak detection', 'Pipe & joint repair', 'Pressure test', 'Clean-up after work'] },
        { id: 'drain-unblocking', name: 'Drain Unblocking', accent: '#0e9f8e', rating: 4.8, reviews: '490+',
          desc: 'Clear blocked sinks, floor drains and bathroom drains',
          features: ['Blockage removal', 'Drain line flush', 'Odour check', 'Flow test'] },
        { id: 'water-heater-repair', name: 'Water Heater Repair', accent: '#d9482f', rating: 4.7, reviews: '270+',
          desc: 'Repair or replace heaters, thermostats and heating elements',
          features: ['Heater diagnosis', 'Thermostat & element repair', 'Safety check', 'Hot water test'] },
      ],
    },
    {
      id: 'plumbing-fittings', title: 'Plumbing Fittings', icon: Droplet,
      items: [
        { id: 'tap-mixer-replacement', name: 'Tap & Mixer Replacement', accent: '#c26a0a', rating: 4.8, reviews: '360+',
          desc: 'Fit-only or supply-and-fit replacement of taps and mixers',
          features: ['Old tap removal', 'New tap fitting', 'Leak check', 'Sealing & finishing'] },
        { id: 'bathroom-fittings-installation', name: 'Bathroom & Kitchen Fittings', accent: '#6a3fd1', quote: true, isNew: true,
          desc: 'Installation of basins, toilets, showers and kitchen sinks',
          features: ['Basin & WC fitting', 'Shower installation', 'Kitchen sink fitting', 'Pressure & leak test'] },
      ],
    },
  ],
};

export const HANDYMAN_PAGE = {
  id: 'handyman',
  title: 'Handyman Services',
  icon: Hammer,
  intro: 'One call for everyday home fixes. Choose a service below to book online. All services include professional technicians and a satisfaction guarantee.',
  reviews: '2,200+',
  groups: [
    {
      id: 'handyman-fixing', title: 'Fixing & Fitting', icon: Wrench,
      items: [
        { id: 'door-lock-repair', name: 'Door Lock Repair', accent: '#0e9f8e', rating: 4.8, reviews: '410+',
          desc: 'Repair, re-key or replace faulty door locks and cylinders',
          features: ['Lock diagnosis', 'Repair or replacement', 'Re-keying', 'Smooth-operation test'] },
        { id: 'door-handle-fitting', name: 'Door Handle Fitting', accent: '#2457d6', rating: 4.7, reviews: '290+',
          desc: 'Fit or replace door handles, knobs and latches',
          features: ['Old handle removal', 'New handle fitting', 'Alignment check', 'Clean finish'] },
        { id: 'curtain-fixing', name: 'Curtain Fixing', accent: '#6a3fd1', rating: 4.8, reviews: '360+',
          desc: 'Curtain rails, rods and blinds fitted straight and secure',
          features: ['Rail & rod mounting', 'Blinds installation', 'Level & measure', 'Wall-safe fixing'] },
      ],
    },
    {
      id: 'handyman-assembly', title: 'Assembly & Finishing', icon: Paintbrush,
      items: [
        { id: 'furniture-assembly', name: 'Furniture Assembly', accent: '#c26a0a', rating: 4.9, reviews: '520+',
          desc: 'Beds, wardrobes, desks and more assembled properly',
          features: ['Full assembly', 'Wall anchoring', 'Stability check', 'Packaging removal'] },
        { id: 'shelf-installation', name: 'Shelf & TV Mounting', accent: '#14804a', rating: 4.8, reviews: '330+',
          desc: 'Shelves, mirrors, frames and TV brackets mounted level',
          features: ['Wall scan', 'Level mounting', 'Secure fixings', 'Cable tidy'] },
        { id: 'painting-touch-up', name: 'Painting Touch-up', accent: '#d9482f', quote: true, isNew: true,
          desc: 'Patch, sand and repaint marks, holes and small areas',
          features: ['Surface preparation', 'Patching & sanding', 'Colour matching', 'Clean-up'] },
      ],
    },
  ],
};