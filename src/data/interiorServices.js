import { Sofa, Ruler, Paintbrush } from 'lucide-react';

// Interior Design & Decoration services, same shape as the other service pages (see tradeServices.js).
// All items are "quote" items: the button sends a WhatsApp quotation request.
// EDIT the names / descriptions / features below so they match exactly what you offer.
// Optional `photo`: a file in /public/media/services/ (without .png) to use instead of <id>.png

export const INTERIOR_PAGE = {
  id: 'interior',
  title: 'Interior Design & Decoration',
  icon: Sofa,
  intro: 'Thoughtful interiors for homes, villas and offices. Tell us about your space and we will send you a quotation.',
  groups: [
    {
      id: 'interior-design', title: 'Design & Planning', icon: Ruler,
      items: [
        { id: 'interior-design-consultation', name: 'Design Consultation', quote: true,
          desc: 'Talk through your space, style and budget with our design team',
          features: ['Site visit', 'Style & colour direction', 'Budget guidance', 'Clear quotation'] },
        { id: 'space-planning', name: 'Space Planning & Layout', quote: true,
          desc: 'Make better use of every room with a practical layout',
          features: ['Furniture layout', 'Traffic flow', 'Storage ideas', 'Room-by-room plan'] },
        { id: 'decoration-styling', name: 'Decoration & Styling', quote: true,
          desc: 'Finishing touches that bring a space together',
          features: ['Soft furnishings', 'Art & accessories', 'Plants & greenery', 'Final styling'] },
      ],
    },
    {
      id: 'interior-finishes', title: 'Finishes & Fit-out', icon: Paintbrush,
      items: [
        { id: 'wall-finishes-painting', name: 'Wall Finishes & Painting', quote: true, photo: 'painting-touch-up',
          desc: 'Fresh paint, wallpaper and feature walls for a new look',
          features: ['Surface preparation', 'Paint & wallpaper', 'Feature walls', 'Clean finish'] },
        { id: 'curtains-blinds', name: 'Curtains & Blinds', quote: true, photo: 'curtain-fixing',
          desc: 'Made-to-measure curtains and blinds, fitted neatly',
          features: ['Measuring', 'Fabric selection', 'Fitting', 'Finishing'] },
        { id: 'lighting-design', name: 'Lighting Design', quote: true,
          desc: 'Layered lighting that suits how you use each room',
          features: ['Lighting plan', 'Fixture selection', 'Dimmer options', 'Installation'] },
        { id: 'custom-furniture-joinery', name: 'Custom Furniture & Joinery', quote: true, photo: 'furniture-assembly',
          desc: 'Built-in wardrobes, shelving and made-to-fit furniture',
          features: ['Design & measuring', 'Material choice', 'Workshop build', 'On-site installation'] },
      ],
    },
  ],
};

const ALL = INTERIOR_PAGE.groups.flatMap((g) => g.items);
const page = (id, title, icon, intro, ids) => ({
  id, title, icon, intro,
  groups: [{ id: `${id}-list`, title, icon, items: ALL.filter((i) => ids.includes(i.id)) }],
});

export const DESIGN_PAGE = page('design', 'Interior Design', Ruler,
  'Planning your home, villa or office. Tell us about your space and we will send you a quotation.',
  ['interior-design-consultation', 'space-planning', 'lighting-design']);

export const DECORATION_PAGE = page('decoration', 'Interior Decoration', Sofa,
  'Finishes and furnishings that bring a space together.',
  ['decoration-styling', 'wall-finishes-painting', 'curtains-blinds', 'custom-furniture-joinery']);
