const NAMES = [
  'Palm Jebel Ali', 'Dubai South', 'Dubai Creek Harbour', 'Dubai Islands', 'The Oasis', 'Tilal Al Ghaf',
  'Expo City Dubai', 'Ghaf Woods', 'Rashid Yachts & Marina', 'Emaar Beachfront', 'Downtown Dubai',
  'Business Bay', 'Dubai Marina', 'JBR (Jumeirah Beach Residence)', 'Palm Jumeirah', 'Dubai Hills Estate',
  'JVC (Jumeirah Village Circle)', 'JVT (Jumeirah Village Triangle)', 'Arabian Ranches',
  'Mohammed Bin Rashid City', 'DAMAC Hills', 'Al Barari', 'Jumeirah Golf Estates', 'The Valley',
  'Mudon', 'Serena', 'Town Square', 'Deira', 'Bur Dubai', 'Al Barsha', 'Barsha Heights (TECOM)', 'Jumeirah',
  'Umm Suqeim', 'DIFC', 'Al Karama', 'Satwa', 'Al Mankhool', 'Dubai Silicon Oasis', 'International City',
  'Al Qusais', 'Al Nahda', 'Muhaisanah', 'Al Khawaneej', 'Mirdif', 'Jebel Ali', 'Arjan',
  'Dubai Land Residence Complex', 'Motor City', 'Dubai Sports City', 'Meydan', 'Sheikh Zayed Road',
];

// Optional landmarks shown as "Near: …" on the area page. Add more as you collect them.
const NEAR = {
  'al-karama': 'Karama Shopping Centre, Al Karama Park',
};

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const AREAS = NAMES.map((name) => {
  const slug = slugify(name);
  return { name, slug, near: NEAR[slug] };
});

export const findArea = (slug) => AREAS.find((a) => a.slug === slug);