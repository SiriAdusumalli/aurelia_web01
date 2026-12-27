// All figures and places are illustrative placeholders. Replace with real project data.
export const PLACES = [
  { id: 'aurelia', name: 'Aurelia Residences', min: 0, kind: 'Home', x: 0, z: 0, image: '/photos/tower.jpg', text: 'Three gilded towers set around a private garden court.' },
  { id: 'gardens', name: 'Meridian Gardens', min: 4, kind: 'Park', x: -15, z: -6, image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', text: 'Twelve hectares of shaded walks, lawns and a reflecting pool.' },
  { id: 'school', name: 'Lantern School', min: 6, kind: 'School', x: 13, z: -11, image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80', text: 'Early years through senior school, with a music conservatory.' },
  { id: 'opera', name: 'The Opera House', min: 8, kind: 'Culture', x: 17, z: 5, image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80', text: 'Season concerts, ballet and a rooftop bar above the river.' },
  { id: 'market', name: 'Saffron Market', min: 5, kind: 'Dining', x: -9, z: 11, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', text: 'A covered market hall with bakers, growers and supper counters.' },
  { id: 'marina', name: 'River Marina', min: 3, kind: 'Leisure', x: 6, z: 14, image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80', text: 'Private moorings and the morning water-taxi into the centre.' },
  { id: 'clinic', name: 'St. Orla Clinic', min: 10, kind: 'Health', x: -18, z: 9, image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80', text: 'Round-the-clock care and a family practice.' },
]
export const HOMES = [
  { id: 'A-0804', name: 'The Cornice', beds: 1, floor: 8, area: 68, view: 'Garden court', tower: 'East' },
  { id: 'B-1402', name: 'The Colonnade', beds: 2, floor: 14, area: 104, view: 'River bend', tower: 'Centre' },
  { id: 'A-1901', name: 'The Loggia', beds: 2, floor: 19, area: 118, view: 'Old city', tower: 'East' },
  { id: 'C-2603', name: 'The Belvedere', beds: 3, floor: 26, area: 162, view: 'River and gardens', tower: 'West' },
  { id: 'B-3101', name: 'The Corona', beds: 3, floor: 31, area: 188, view: 'Full skyline', tower: 'Centre' },
  { id: 'B-3801', name: 'The Crown', beds: 4, floor: 38, area: 312, view: 'All four sides', tower: 'Centre' },
]
export const NAV = [
  ['architecture', 'Architecture'], ['arrival', 'Arrival'], ['living', 'Daily life'],
  ['location', 'Location'], ['residences', 'Residences'], ['interiors', 'Interiors'],
]
export const go = (id) => window.__lenis ? window.__lenis.scrollTo('#' + id, { duration: 1.8 }) : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
