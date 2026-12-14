export const NAV_ITEMS = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'About',
    path: '/about',
    children: [
      { label: 'Institutional Profile', path: '/about#overview', note: 'Mandate' },
      { label: 'Chronicle Folio', path: '/about#heritage', note: 'Heritage' },
      { label: 'Core Values', path: '/about#values', note: 'Principles' },
      { label: 'Governance', path: '/about#leadership', note: 'Leadership' },
    ],
  },
  {
    label: 'Communities',
    path: '/communities',
    hasMegaMenu: true,
  },
  {
    label: 'Verticals',
    path: '/verticals',
  },
  {
    label: 'Projects',
    path: '/projects',
  },
  {
    label: 'Sustainability',
    path: '/sustainability',
  },
  {
    label: 'News',
    path: '/news',
  },
  {
    label: 'Contact',
    path: '/contact',
  },
];

export const FOOTER_GROUPS = [
  {
    title: 'Institution',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about' },
      { label: 'Business Verticals', path: '/verticals' },
      { label: 'Projects & Development', path: '/projects' },
      { label: 'Sustainability', path: '/sustainability' },
    ],
  },
  {
    title: 'Communities',
    links: [
      { label: 'All 14 Communities', path: '/communities' },
      { label: '01 · Coastal Harbor', path: '/communities/community-01' },
      { label: '02 · Civic Colonnade', path: '/communities/community-02' },
      { label: '07 · Horizon Pavilion', path: '/communities/community-07' },
    ],
  },
  {
    title: 'Communications',
    links: [
      { label: 'Journal & News', path: '/news' },
      { label: 'Contact Inquiries', path: '/contact' },
    ],
  },
];
