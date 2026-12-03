// Every design direction from the redesign. Each lives as a static page in public/drafts/<id>/.
export const DRAFTS = [
  {
    id: 'final',
    name: 'Final',
    tag: 'Shipped',
    blurb: 'The combined cut. Binary-digit portrait, pinned side-scroll work, liquid-glass bento and a retro desktop to drag around.',
    fonts: ['Instrument Serif', 'Onest', 'Geist Mono'],
    accent: '#8DB6FF',
  },
  {
    id: 'glass',
    name: 'Glass',
    tag: 'Liquid glass',
    blurb: 'Light-to-dark hero with the portrait drawn in ones and zeros, a flowing WebGL gradient and liquid-glass navigation.',
    fonts: ['Instrument Serif', 'Onest', 'Geist Mono'],
    accent: '#2F5BEA',
  },
  {
    id: 'grid',
    name: 'Grid',
    tag: 'Swiss',
    blurb: 'Swiss-style columns, oversized grotesk type and a single orange tick. Quiet, exact, all about the hierarchy.',
    fonts: ['Host Grotesk', 'JetBrains Mono'],
    accent: '#E8501E',
  },
  {
    id: 'studio',
    name: 'Studio',
    tag: 'Bento',
    blurb: 'Soft rounded cards, a friendly bento of wins and a lime status pill. The warmest of the set.',
    fonts: ['Bricolage Grotesque', 'Figtree'],
    accent: '#D7F25A',
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    tag: 'Editorial',
    blurb: 'Photo strip hero, giant cropped name and the horizontal project scroll the final version borrowed.',
    fonts: ['Funnel Display', 'Funnel Sans'],
    accent: '#3D5AFE',
  },
];

export const byId = (id) => DRAFTS.find((d) => d.id === id);
export const draftSrc = (id) => `/drafts/${id}/`;
