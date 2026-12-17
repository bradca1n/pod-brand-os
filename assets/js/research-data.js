// Research Centre cards, from the Figma frame "Research Centre / All".
// col: its column in the Figma board. type: reference or concept. tag: what it's for. status: concepts only. tall: the 360px image.
export const RESEARCH = [
  { col: 0, title: 'Editorial charts with serif figures', type: 'reference', tag: 'Social', tall: true },
  { col: 0, title: 'Fund launch carousel', type: 'concept', tag: 'Social', status: 'In review' },
  { col: 0, title: 'Event signage on paper stock', type: 'reference', tag: 'Event' },
  { col: 1, title: 'Referral card in forest green', type: 'concept', tag: 'Referral', status: 'In review', tall: true },
  { col: 1, title: 'Monthly email masthead', type: 'reference', tag: 'Email' },
  { col: 2, title: 'Dots that open on hover', type: 'reference', tag: 'Motion' },
  { col: 2, title: 'Paper texture close-ups', type: 'reference', tag: 'Brand', tall: true },
  { col: 2, title: 'Ad set for fund returns', type: 'concept', tag: 'Ad', status: 'Draft' },
];

// Side nav: [label, hash, filter]. Sub items are indented.
export const RESEARCH_NAV = [
  { label: 'All', hash: 'all', test: () => true },
  { label: 'References', hash: 'references', test: (c) => c.type === 'reference' },
  ...['Brand', 'Social', 'Motion', 'Web'].map((t) => ({
    label: t, hash: `references-${t.toLowerCase()}`, sub: true, parent: 'references',
    test: (c) => c.type === 'reference' && c.tag === t,
  })),
  { label: 'Concepts', hash: 'concepts', test: (c) => c.type === 'concept' },
  ...['In review', 'Approved', 'Parked'].map((s) => ({
    label: s, hash: `concepts-${s.toLowerCase().replace(' ', '-')}`, sub: true, parent: 'concepts',
    test: (c) => c.type === 'concept' && c.status === s,
  })),
];

export const meta = (c) => `${c.type === 'concept' ? 'Concept' : 'Reference'} · ${c.tag}`;
