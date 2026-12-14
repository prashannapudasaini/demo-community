import { MEDIA } from './media';

export const VERTICAL_GROUPS = [
  'All 7',
  'Energy & Ecology',
  'Mobility & Craft',
  'Communities & Civic',
];

/**
 * Seven Integrated Business Verticals for AURORA GROUP.
 * Each vertical carries its own distinct photograph, structured overview,
 * capability highlights, sub-sectors, and linked community monographs.
 */
export const BUSINESSES = [
  {
    id: 'energy-utilities',
    number: '01',
    title: 'Energy & Utilities',
    shortTitle: 'Energy & Utilities',
    filterGroup: 'Energy & Ecology',
    category: 'Clean Generation & Grid Resilience',
    horizonNote: 'Integrated district utilities · Verified MW telemetry pending ESG filing',
    tagline:
      'Powering resilient districts with clean solar generation, microgrids, and closed-loop water systems.',
    overview:
      'Clean energy and potable water reticulation are engineered at the district scale from day one—uniting hillside photovoltaic arrays, coastal desalination infrastructure, battery substations, and high-efficiency district cooling.',
    highlights: [
      'Landscape-integrated solar pavilions & upland generation terraces',
      'Closed-loop greywater reclamation & coastal desalination readiness',
      'Microgrid islanding capacity for critical civic & healthcare nodes',
    ],
    subsectors: [
      'Solar Pavilions',
      'Distributed Microgrids',
      'Energy Storage',
      'Water Reclamation',
    ],
    relatedCommunities: ['community-06', 'community-13', 'community-01'],
    route: '/verticals#energy-utilities',
    secondaryRoute: '/sustainability',
    secondaryCtaLabel: 'View Sustainability Charter',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.verticalEnergy,
    contentStatus: 'pending-verification',
  },
  {
    id: 'transport-logistics',
    number: '02',
    title: 'Transport & Logistics',
    shortTitle: 'Transport & Mobility',
    filterGroup: 'Mobility & Craft',
    category: 'Regional Mobility & Arteries',
    horizonNote: 'Multimodal corridor charter · Corridor lengths pending regional audit',
    tagline:
      'Creating unified light-rail arteries, regional interchanges, and buffered clean-logistics parks.',
    overview:
      'High-capacity expressways, passenger light-rail viaducts, and clean freight hubs designed alongside planted acoustic berms and retention ponds so movement strengthens regional hydrology.',
    highlights: [
      'Passenger light-rail transit gateways & arterial expressways',
      'Intermodal commuter hubs with sheltered park-and-ride links',
      'Green-roofed logistics parks buffered by planted cypress berms',
    ],
    subsectors: [
      'Light-Rail Gateways',
      'Arterial Expressways',
      'Clean Logistics Parks',
      'Stormwater Berms',
    ],
    relatedCommunities: ['community-03', 'community-09', 'community-14'],
    route: '/verticals#transport-logistics',
    secondaryRoute: '/projects',
    secondaryCtaLabel: 'Explore Mobility Programs',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.verticalMobility,
    contentStatus: 'pending-verification',
  },
  {
    id: 'masterplanned-communities',
    number: '03',
    title: 'Masterplanned Communities',
    shortTitle: '14 Communities',
    filterGroup: 'Communities & Civic',
    category: 'Fourteen Distinct Settlements',
    horizonNote: 'Portfolio structure verified: 14 active settlement monographs',
    tagline:
      'Stewarding fourteen coastal, civic, and botanical settlements built for multi-generational life.',
    overview:
      'Each settlement follows a site-specific masterplan uniting walkable neighborhood clusters, sheltered bay promenades, shaded olive spines, and public commons tailored to local topography.',
    highlights: [
      '14 distinct community districts spanning coastal, valley & upland zones',
      'Walkable 15-minute neighborhood fabric with shaded pedestrian spines',
      'Balanced mix of multi-generational housing and neighborhood commerce',
    ],
    subsectors: [
      'Coastal Precincts',
      'Courtyard Housing',
      'Waterfront Commons',
      'Gateway Townships',
    ],
    relatedCommunities: ['community-01', 'community-10', 'community-07'],
    route: '/verticals#masterplanned-communities',
    secondaryRoute: '/communities',
    secondaryCtaLabel: 'Explore 14 Communities',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.communityBay,
    contentStatus: 'pending-verification',
  },
  {
    id: 'civic-social',
    number: '04',
    title: 'Civic & Social Infrastructure',
    shortTitle: 'Civic & Social',
    filterGroup: 'Communities & Civic',
    category: 'Education, Health & Public Commons',
    horizonNote: 'Day-one civic sequencing · Operational counts pending archive',
    tagline:
      'Anchoring every neighborhood with schools, wellness clinics, and dignified limestone public forums.',
    overview:
      'Social infrastructure is commissioned alongside primary utilities—ensuring K–12 schools, primary healthcare clinics, university reading pavilions, and barrier-free plazas anchor community life early.',
    highlights: [
      'K–12 schools, lifelong libraries & technical learning campuses',
      'Neighborhood primary care clinics & community wellness cloisters',
      'Travertine colonnades & harborfront amphitheaters for public gatherings',
    ],
    subsectors: [
      'Education Campuses',
      'Primary Healthcare',
      'Cultural Cloisters',
      'Public Amphitheaters',
    ],
    relatedCommunities: ['community-11', 'community-02', 'community-07'],
    route: '/verticals#civic-social',
    secondaryRoute: '/communities/community-11',
    secondaryCtaLabel: 'Inspect Academic & Health Commons',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.communityAcademic,
    contentStatus: 'pending-verification',
  },
  {
    id: 'materials-craft',
    number: '05',
    title: 'Materials & Architectural Craft',
    shortTitle: 'Materials & Craft',
    filterGroup: 'Mobility & Craft',
    category: 'Low-Carbon Masonry & Passive Design',
    horizonNote: 'Regional travertine, timber & acoustic envelope standards',
    tagline:
      'Advancing low-carbon limestone masonry, cedar louver systems, and passive building envelopes.',
    overview:
      'Building envelopes draw on fluted regional travertine, honed limestone, and precision timber screens to moderate thermal gain naturally while delivering quiet, multi-decade structural permanence.',
    highlights: [
      'High-albedo fluted travertine & limestone masonry envelopes',
      'Cantilevered roof overhangs & deep recessed courtyard loggias',
      'Precision cedar louver shading calibrated to seasonal sun angles',
    ],
    subsectors: [
      'Fluted Travertine',
      'Passive Thermal Envelopes',
      'Cedar Louver Screens',
      'Modular Precasting',
    ],
    relatedCommunities: ['community-08', 'community-04', 'community-02'],
    route: '/verticals#materials-craft',
    secondaryRoute: '/projects',
    secondaryCtaLabel: 'View Architectural Programs',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.verticalMaterials,
    contentStatus: 'pending-verification',
  },
  {
    id: 'ecological-stewardship',
    number: '06',
    title: 'Ecological Stewardship',
    shortTitle: 'Ecology & Water',
    filterGroup: 'Energy & Ecology',
    category: 'Wetlands, Watersheds & Biodiversity',
    horizonNote: 'Watershed-first site sequencing across estuaries & river valleys',
    tagline:
      'Restoring riverine floodplains, coastal wetlands, and native urban canopies alongside growth.',
    overview:
      'Living shorelines, terraced sponge parklands, and reed filtration beds absorb seasonal storm runoff, nurture native flora and birdlife, and weave greenway footbridges directly through neighborhoods.',
    highlights: [
      'Riverine sponge-parkland terraces & stone pedestrian footbridges',
      'Restored coastal marshlands & elevated timber interpretive boardwalks',
      'Stormwater bioswales & continuous urban tree-canopy cooling belts',
    ],
    subsectors: [
      'Riverine Greenways',
      'Wetland Restoration',
      'Watershed Bioswales',
      'Native Urban Canopy',
    ],
    relatedCommunities: ['community-12', 'community-05', 'community-04'],
    route: '/verticals#ecological-stewardship',
    secondaryRoute: '/sustainability',
    secondaryCtaLabel: 'Read Ecology Charter',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.communityRiverine,
    contentStatus: 'pending-verification',
  },
  {
    id: 'cleantech-digital',
    number: '07',
    title: 'Clean-Tech & Digital Infrastructure',
    shortTitle: 'Clean-Tech & Digital',
    filterGroup: 'Energy & Ecology',
    category: 'Smart Grids, Sensors & Research Campuses',
    horizonNote: 'Unified underground municipal conduits & clean-tech laboratories',
    tagline:
      'Integrating fiber backbones, environmental telemetry, and clean-tech research labs across districts.',
    overview:
      'Beneath every street and courtyard lies unified fiber connectivity, smart water-leak telemetry, and dedicated innovation campuses supporting renewable storage R&D and regional enterprise.',
    highlights: [
      'District-wide underground fiber & resilient municipal data hubs',
      'Real-time watershed, air-quality & solar microgrid telemetry',
      'Low-slung limestone research pavilions for clean-tech laboratories',
    ],
    subsectors: [
      'Municipal Fiber Grid',
      'Clean-Tech Campuses',
      'Microgrid Telemetry',
      'Research Laboratories',
    ],
    relatedCommunities: ['community-13', 'community-09', 'community-06'],
    route: '/verticals#cleantech-digital',
    secondaryRoute: '/communities/community-13',
    secondaryCtaLabel: 'Explore Solar Innovation Valley',
    ctaLabel: 'Open Vertical Dossier',
    image: MEDIA.verticalCleantech,
    contentStatus: 'pending-verification',
  },
];
