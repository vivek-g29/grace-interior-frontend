// Reviews and gallery items shown on the site (previously seeded into the backend database). Edit here to change them.
export const FALLBACK_REVIEWS = [
  { id: 1, initials: 'AK', name: 'Ahmed Khan', location: 'Downtown Dubai', timeAgo: '2 weeks ago', rating: 5,
    comment: 'Called at 2 AM during peak summer. Technician arrived in 25 minutes and had our AC running within the hour. Lifesaving!' },
  { id: 2, initials: 'MS', name: 'Maria Santos', location: 'Dubai Marina', timeAgo: '1 month ago', rating: 5,
    comment: 'Thorough and professional. The difference in air quality was immediate. They showed me before/after photos of the coils.' },
  { id: 3, initials: 'RM', name: 'Robert Mitchell', location: 'JBR', timeAgo: '3 weeks ago', rating: 5,
    comment: 'Installed central AC for my villa. Incredibly professional, ahead of schedule, and the system runs flawlessly.' },
];

export const FALLBACK_WORK = [
  { id: 1, title: 'Deep Coil Cleaning', subtitle: 'Clogged coil → peak cooling restored', tag: 'Before & After', category: 'ba', mediaKind: 'IMAGE', fileName: 'before-after-coil-cleaning.jpg', emoji: '🧼' },
  { id: 2, title: 'Frozen Coil Restored', subtitle: 'Dirty & frozen → clean & running', tag: 'Before & After', category: 'ba', mediaKind: 'IMAGE', fileName: 'before-after-frozen-coil.jpg', emoji: '🧊' },
  { id: 3, title: 'Live Service Footage', subtitle: 'Real technician, real job', tag: 'In Progress', category: 'prog', mediaKind: 'VIDEO', fileName: 'video-1.mp4', emoji: '🎬' },
  { id: 4, title: 'Output Verified at 11.4°C', subtitle: 'Infrared temp check post-service', tag: 'In Progress', category: 'prog', mediaKind: 'IMAGE', fileName: 'thermometer.jpg', emoji: '🌡️' },
  { id: 5, title: 'Outdoor Unit Diagnostics', subtitle: 'Full electrical & refrigerant check', tag: 'In Progress', category: 'prog', mediaKind: 'IMAGE', fileName: 'technician-outdoor.jpg', emoji: '🔧' },
  { id: 6, title: 'Neglected LG Unit', category: 'other', mediaKind: 'IMAGE', fileName: 'lg-unit-before.jpg', emoji: '📦' },
  { id: 7, title: 'Control Board Inspection', category: 'other', mediaKind: 'IMAGE', fileName: 'pcb-repair-1.jpg', emoji: '🔌' },
  { id: 8, title: 'Inverter PCB Replaced', category: 'other', mediaKind: 'IMAGE', fileName: 'pcb-repair-2.jpg', emoji: '🔋' },
  { id: 9, title: 'Compressor & Copper Piping', category: 'other', mediaKind: 'IMAGE', fileName: 'unit-internals.jpg', emoji: '⚙️' },
  { id: 10, title: 'Technician at Work', subtitle: 'Hands-on precision service', tag: 'In Progress', category: 'prog', mediaKind: 'VIDEO', fileName: 'video-2.mp4', emoji: '🎬' },
  { id: 11, title: 'New O·General Unit', subtitle: 'Full rooftop installation — same day', tag: 'Installation', category: 'inst', mediaKind: 'IMAGE', fileName: 'general-installation.jpg', emoji: '❄️' },
  { id: 12, title: 'Service in Action', subtitle: 'Watch our team deliver', tag: 'In Progress', category: 'prog', mediaKind: 'VIDEO', fileName: 'video-3.mp4', emoji: '🎬' },
  { id: 13, title: 'On-Site AC Service', subtitle: 'Live rooftop repair by our technician', tag: 'In Progress', category: 'prog', mediaKind: 'VIDEO', fileName: 'ac-service-live.mp4', emoji: '🎬' },
  { id: 14, title: 'Rooftop Unit Service', subtitle: 'FreezeAC technician on the job', tag: 'In Progress', category: 'prog', mediaKind: 'IMAGE', fileName: 'rooftop-technician.jpg', emoji: '🏢' },
  { id: 15, title: 'Technician at Work', subtitle: 'Hands-on outdoor unit servicing', tag: 'In Progress', category: 'prog', mediaKind: 'VIDEO', fileName: 'ac-technician-action.mp4', emoji: '🎬' },
  { id: 16, title: 'Full Villa Renovation', subtitle: 'Complete villa renovation & construction work', tag: 'Villa Renovation', category: 'villa', mediaKind: 'VIDEO', fileName: 'villa-ac-renovation.mp4', emoji: '🏗️' },
];
