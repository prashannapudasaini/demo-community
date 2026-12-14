import { MEDIA } from './media';

export const NEWS_ARTICLES = [
  {
    slug: 'architecture-of-civic-permanence',
    category: 'Architecture',
    dateLabel: 'Journal Monograph · Issue 01',
    readTime: '4 min read',
    featured: true,
    title: 'The Architecture of Civic Permanence Across Fourteen Masterplanned Communities',
    excerpt:
      'How daylight-filled limestone halls, watershed-first planning, and early social infrastructure define the AURORA GROUP development charter.',
    image: MEDIA.newsArchitecture,
    author: 'AURORA Editorial Desk',
    contentStatus: 'pending-verification',
    body: [
      'Enduring infrastructure organizations are judged not by initial announcements, but by how gracefully their neighborhoods function thirty, fifty, and one hundred years after commissioning.',
      'Across the fourteen community frameworks structured within AURORA GROUP, three architectural principles remain constant: respect for regional climate and topography, preference for natural materials such as travertine and timber, and the early delivery of shaded public plazas alongside residential housing.',
      'Archival Note: This editorial monograph serves as a structured publication layout ready for official corporate press dispatches and verified project announcements.',
    ],
  },
  {
    slug: 'wetland-buffers-in-coastal-infrastructure',
    category: 'Sustainability',
    dateLabel: 'Journal Monograph · Issue 02',
    readTime: '3 min read',
    featured: false,
    title: 'Living Thresholds: Why Restored Bioswales Outperform Hard Coastal Armor',
    excerpt:
      'Examining how terraced retention cells, reed beds, and stone pedestrian trails protect shoreline communities while creating public parkland.',
    image: MEDIA.newsWater,
    author: 'Ecological Planning Studio',
    contentStatus: 'pending-verification',
    body: [
      'Coastal infrastructure has historically relied on rigid walls that sever neighborhoods from the water. Contemporary ecological engineering demonstrates that terraced wetlands absorb storm energy more resiliently while nurturing native biodiversity.',
      'Within our coastal and estuary districts, elevated boardwalk networks invite residents to experience seasonal water cycles directly—turning essential watershed infrastructure into daily civic calm.',
    ],
  },
  {
    slug: 'mobility-corridors-as-landscaped-spines',
    category: 'Infrastructure',
    dateLabel: 'Journal Monograph · Issue 03',
    readTime: '3 min read',
    featured: false,
    title: 'Clean Logistics Campuses: Sedum Green Roofs and Buffered Freight Corridors',
    excerpt:
      'High-capacity industrial and logistics facilities can enrich regional landscapes when green roofs, solar canopies, and acoustic berms are engineered together.',
    image: MEDIA.communityLogistics,
    author: 'Civil Systems Division',
    contentStatus: 'pending-verification',
    body: [
      'Regional connectivity forms the backbone of thriving communities. By topping logistics centers with sedum roofs, channeling runoff into retention ponds, and framing avenues with cypress windbreaks, economic infrastructure coexists with healthy residential neighborhoods.',
    ],
  },
  {
    slug: 'coastal-desalination-marine-energy-architecture',
    category: 'Clean Energy',
    dateLabel: 'Journal Monograph · Issue 04',
    readTime: '4 min read',
    featured: false,
    title: 'Marine Stewardship: Architectural Integration of Coastal Water & Energy Pavilions',
    excerpt:
      'Moving beyond utilitarian industrial fences to house clean marine intake and renewable energy hardware in honed architectural concrete.',
    image: MEDIA.verticalPortEnergy,
    author: 'Energy & Grids Desk',
    contentStatus: 'pending-verification',
    body: [
      'Decarbonizing coastal infrastructure requires pairing solar arrays with low-visual-impact desalination and thermal exchange stations that respect horizon sightlines and rocky littoral ecosystems.',
    ],
  },
  {
    slug: 'courtyard-microclimates-limestone-housing',
    category: 'Community Life',
    dateLabel: 'Journal Monograph · Issue 05',
    readTime: '3 min read',
    featured: false,
    title: 'Passive Microclimates: Lessons from Limestone Colonnades and Shaded Courtyards',
    excerpt:
      'Lowering cooling demand naturally through cross-ventilation, timber louvers, and planted courtyard gardens.',
    image: MEDIA.communityResidential,
    author: 'Residential Architecture Studio',
    contentStatus: 'pending-verification',
    body: [
      'Before mechanical cooling is sized, building orientation, deep cantilevered eaves, and shaded pedestrian arcades quietly reduce ambient courtyard temperatures throughout peak summer hours.',
    ],
  },
  {
    slug: 'civic-colonnades-public-dignity',
    category: 'Civic Design',
    dateLabel: 'Journal Monograph · Issue 06',
    readTime: '3 min read',
    featured: false,
    title: 'Public Space as Social Anchor: Stepped Amphitheaters Across Fourteen Districts',
    excerpt:
      'Why generous public thresholds, twilight-lit stone terraces, and quiet harbor overlooks strengthen civic cohesion.',
    image: MEDIA.newsUrbanPlaza,
    author: 'Public Realm Group',
    contentStatus: 'pending-verification',
    body: [
      'Every settlement requires a recognizable civic center—a stepped limestone terrace where residents, students, elders, and visitors gather freely from morning light into evening calm.',
    ],
  },
];

export function getArticleBySlug(slug) {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}
