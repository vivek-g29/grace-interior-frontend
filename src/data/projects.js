// Projects shown on the /projects page.
//
// category: 'interior' | 'maintenance' | 'ba'   (ba = Before & After)
// file:     a file inside /public/media/ (photo or .mp4 video)
// optional: true  ->  the card hides itself if the file does not exist yet.
//
// HOW TO ADD YOUR INTERIOR PROJECTS: copy your photos into /public/media/projects/ using the file names
// below (interior-1.jpg ... interior-6.jpg) and change the titles. They appear automatically.

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'interior', label: 'Interior Design' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'ba', label: 'Before & After' },
];

export const PROJECTS = [
  { id: 'i1', category: 'interior', optional: true, file: 'projects/interior-1.jpg', title: 'Living Room Design', subtitle: 'Dubai' },
  { id: 'i2', category: 'interior', optional: true, file: 'projects/interior-2.jpg', title: 'Bedroom Design', subtitle: 'Dubai' },
  { id: 'i3', category: 'interior', optional: true, file: 'projects/interior-3.jpg', title: 'Kitchen & Dining', subtitle: 'Dubai' },
  { id: 'i4', category: 'interior', optional: true, file: 'projects/interior-4.jpg', title: 'Villa Interior', subtitle: 'Dubai' },
  { id: 'i5', category: 'interior', optional: true, file: 'projects/interior-5.jpg', title: 'Office Space', subtitle: 'Dubai' },
  { id: 'i6', category: 'interior', optional: true, file: 'projects/interior-6.jpg', title: 'Apartment Makeover', subtitle: 'Dubai' },

  { id: 'b1', category: 'ba', file: 'before-after-coil-cleaning.jpg', title: 'Deep Coil Cleaning', subtitle: 'Clogged coil to peak cooling restored' },
  { id: 'b2', category: 'ba', file: 'before-after-frozen-coil.jpg', title: 'Frozen Coil Restored', subtitle: 'Dirty and frozen to clean and running' },
  { id: 'b3', category: 'ba', file: 'before-after-ac.jpg', title: 'AC Cleaning', subtitle: 'Before and after service' },

  { id: 'm1', category: 'maintenance', file: 'general-installation.jpg', title: 'New AC Unit Installation', subtitle: 'Full rooftop installation, same day' },
  { id: 'm2', category: 'maintenance', file: 'rooftop-technician.jpg', title: 'Rooftop Unit Service', subtitle: 'Technician on the job' },
  { id: 'm3', category: 'maintenance', file: 'technician-outdoor.jpg', title: 'Outdoor Unit Diagnostics', subtitle: 'Electrical and refrigerant check' },
  { id: 'm4', category: 'maintenance', file: 'unit-internals.jpg', title: 'Compressor & Copper Piping', subtitle: 'Inspection and repair' },
  { id: 'm5', category: 'maintenance', file: 'pcb-repair-2.jpg', title: 'Inverter PCB Replaced', subtitle: 'Control board repair' },
  { id: 'm6', category: 'maintenance', file: 'villa-ac-renovation.mp4', video: true, title: 'Villa Renovation Works', subtitle: 'Complete villa work' },
  { id: 'm7', category: 'maintenance', file: 'ac-technician-action.mp4', video: true, title: 'Technician at Work', subtitle: 'Hands-on outdoor unit servicing' },
  { id: 'm8', category: 'maintenance', file: 'pcb-repair-1.jpg', title: 'PCB Diagnostics', subtitle: 'Fault finding on the control board' },
  { id: 'm9', category: 'maintenance', file: 'thermometer.jpg', title: 'Cooling Performance Test', subtitle: 'Temperature check after service' },
  { id: 'm10', category: 'maintenance', file: 'freezeac-technician.jpg', title: 'Site Technician', subtitle: 'On-site service visit' },
  { id: 'b4', category: 'ba', file: 'lg-unit-before.jpg', title: 'Unit Condition Before Service', subtitle: 'Inspection photo' },
  { id: 'm11', category: 'maintenance', file: 'ac-service-live.mp4', video: true, title: 'AC Service Live', subtitle: 'Full service walkthrough' },
  { id: 'm12', category: 'maintenance', file: 'video-1.mp4', video: true, title: 'Project Reel 1', subtitle: 'Our team at work' },
  { id: 'm13', category: 'maintenance', file: 'video-2.mp4', video: true, title: 'Project Reel 2', subtitle: 'Our team at work' },
  { id: 'm14', category: 'maintenance', file: 'video-3.mp4', video: true, title: 'Project Reel 3', subtitle: 'Our team at work' },
];
