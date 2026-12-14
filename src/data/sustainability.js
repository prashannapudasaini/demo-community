import { MEDIA } from './media';

export const SUSTAINABILITY_DATA = {
  hero: {
    eyebrow: 'Environmental & Social Stewardship',
    title: 'Designed to Regenerate Land, Water, and Civic Opportunity',
    subtitle:
      'Sustainability at AURORA GROUP is the structural logic governing watershed engineering, passive limestone architecture, distributed solar grids, and community health and learning.',
    image: MEDIA.sustainabilityWetland,
  },
  pillars: [
    {
      id: 'environment',
      number: '01',
      title: 'Environmental Responsibility & Watersheds',
      summary:
        'Integrating olive canopy corridors, water rills, and wetland buffers across every masterplanned footprint.',
      points: [
        'Wetland and riparian buffer protection established ahead of vertical construction',
        'Passive solar orientation, deep colonnades, and high-albedo limestone envelopes',
        'Closed-loop landscape irrigation and natural stormwater harvesting',
      ],
      image: MEDIA.communityBotanical,
    },
    {
      id: 'clean-energy',
      number: '02',
      title: 'Clean Energy & Low-Carbon Infrastructure',
      summary:
        'Pairing district-scale solar generation with resilient grid architecture to reduce operational carbon across all fourteen communities.',
      points: [
        'Terraced solar arrays and architectural photovoltaic pavilions',
        'Heat-island mitigation through evaporative water basins and tree canopy',
        'EV-ready transit corridors and continuous shaded pedestrian spines',
      ],
      image: MEDIA.verticalEnergy,
    },
    {
      id: 'education-health',
      number: '03',
      title: 'Education, Healthcare & Social Infrastructure',
      summary:
        'Ensuring schools, vocational centers, primary health clinics, and inclusive civic cloisters sit within walking reach of every neighborhood.',
      points: [
        'Community-level K-12 and lifelong learning campuses embedded per district',
        'Accessible primary healthcare and wellness clinics anchored at civic hubs',
        'Barrier-free universal accessibility across public plazas and transit nodes',
      ],
      image: MEDIA.communityAcademic,
    },
  ],
  goals: [
    {
      label: 'Watershed First',
      value: '100%',
      note: 'Masterplans structured around natural stormwater retention and wetland buffers.',
    },
    {
      label: 'Communities Covered',
      value: '14',
      note: 'Uniform ecological and social infrastructure charter across every district.',
    },
    {
      label: 'Clean Energy Integration',
      value: 'Audit Pending',
      note: 'Verified megawatt capacity and net-zero target year awaiting ESG report.',
    },
    {
      label: 'Social Facilities Ledger',
      value: 'Audit Pending',
      note: 'Verified operational count of schools and clinics awaiting corporate archive.',
    },
  ],
};
