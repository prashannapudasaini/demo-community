import { MEDIA } from './media';

export const PROJECT_CATEGORIES = [
  'All',
  'Mobility & Infrastructure',
  'Residential Precincts',
  'Civic & Cultural',
  'Clean Energy & Ecology',
];

export const PROJECTS = [
  {
    id: 'proj-01',
    code: 'PRJ-01',
    title: 'Regional Mobility Interchange & Retention Basin',
    category: 'Mobility & Infrastructure',
    communitySlug: 'community-03',
    communityLabel: '03 · Eastern Mobility Gateway',
    location: 'Eastern Transit Corridor · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Multi-level arterial highway interchange engineered with landscaped acoustic embankments and an integrated circular stormwater retention lake.',
    stages: [
      { phase: '01 · Corridor Alignment', detail: 'Topographic & watershed alignment study' },
      { phase: '02 · Civil Earthworks', detail: 'Grade separation & planted embankment stabilization' },
      { phase: '03 · Ecological Finish', detail: 'Retention basin hydrology & commissioning' },
    ],
    image: MEDIA.infrastructureCorridor,
    contentStatus: 'pending-verification',
  },
  {
    id: 'proj-02',
    code: 'PRJ-02',
    title: 'Coastal Limestone Masterplan & Waterfront Promenade',
    category: 'Residential Precincts',
    communitySlug: 'community-01',
    communityLabel: '01 · Coastal Harbor Precinct',
    location: 'Coastal Shoreline Sector · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Low-to-mid-rise limestone courtyard blocks organized along pedestrian boulevards leading directly to a protected shoreline promenade.',
    stages: [
      { phase: '01 · Coastal Setback', detail: 'Shoreline ecological buffer & public access charter' },
      { phase: '02 · Precinct Blocks', detail: 'Limestone facade clusters & shaded courtyards' },
      { phase: '03 · Promenade Fit-Out', detail: 'Shaded maritime timber walk & dune plantings' },
    ],
    image: MEDIA.communityCoastal,
    contentStatus: 'pending-verification',
  },
  {
    id: 'proj-03',
    code: 'PRJ-03',
    title: 'Harborfront Stepped Amphitheater & Public Terrace',
    category: 'Civic & Cultural',
    communitySlug: 'community-02',
    communityLabel: '02 · Civic Colonnade Quarter',
    location: 'Central Metropolitan Axis · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Monumental limestone stepped public amphitheater and harbor terrace illuminated softly by low-glare bronze bollards for evening civic life.',
    stages: [
      { phase: '01 · Spatial Framework', detail: 'Public realm sightlines & coastal step geometry' },
      { phase: '02 · Stone & Lighting', detail: 'Honed limestone risers & warm low-glare fixtures' },
      { phase: '03 · Civic Commons', detail: 'Open public plaza activation across seasons' },
    ],
    image: MEDIA.newsUrbanPlaza,
    contentStatus: 'pending-verification',
  },
  {
    id: 'proj-04',
    code: 'PRJ-04',
    title: 'Terraced Stormwater Bioswales & Retention Network',
    category: 'Clean Energy & Ecology',
    communitySlug: 'community-05',
    communityLabel: '05 · Estuary Wetland Sanctuary',
    location: 'Estuary & Delta Zone · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Living watershed system weaving terraced coastal bioswales, turquoise circular retention ponds, and curved pedestrian paths.',
    stages: [
      { phase: '01 · Hydrological Baseline', detail: 'Catchment modeling & marshland contour excavation' },
      { phase: '02 · Retention Cells', detail: 'Bio-filtration reed ponds & limestone edge paths' },
      { phase: '03 · Greenway Integration', detail: 'Continuous cycling and trail access' },
    ],
    image: MEDIA.newsWater,
    contentStatus: 'pending-verification',
  },
  {
    id: 'proj-05',
    code: 'PRJ-05',
    title: 'Hillside Solar Pavilion & Distributed Microgrid',
    category: 'Clean Energy & Ecology',
    communitySlug: 'community-06',
    communityLabel: '06 · Highland Solar Ridge',
    location: 'Upland Terrace Belt · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Landscape-integrated photovoltaic arrays paired with a travertine energy control pavilion supplying clean power across upland communities.',
    stages: [
      { phase: '01 · Solar Yield Study', detail: 'Irradiance mapping & terraced terrain integration' },
      { phase: '02 · Substation Enclosure', detail: 'Travertine architectural shell & acoustic screening' },
      { phase: '03 · Grid Tie-In', detail: 'Community microgrid & storage readiness' },
    ],
    image: MEDIA.sustainabilitySolar,
    contentStatus: 'pending-verification',
  },
  {
    id: 'proj-06',
    code: 'PRJ-06',
    title: 'Botanical Courtyard Residences',
    category: 'Residential Precincts',
    communitySlug: 'community-04',
    communityLabel: '04 · Botanical Courtyard Settlement',
    location: 'Inland Valley Precinct · Region Pending',
    stage: 'Masterplan Specification',
    summary:
      'Walkable residential clusters featuring timber louver shading, stone colonnade walkways, and drought-tolerant native gardens.',
    stages: [
      { phase: '01 · Landscape First', detail: 'Soil remediation & shade-canopy planting' },
      { phase: '02 · Courtyard Clusters', detail: 'Low-rise limestone and timber housing assembly' },
      { phase: '03 · Microclimate Tuning', detail: 'Water rills & shaded pedestrian arcades' },
    ],
    image: MEDIA.communityResidential,
    contentStatus: 'pending-verification',
  },
];
