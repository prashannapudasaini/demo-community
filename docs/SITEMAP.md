# Sitemap & Information Architecture — AURORA GROUP

## 1. Public Route Hierarchy

| Route | Page Component | Indexable | Primary Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Yes | Cinematic introduction, vision, community portfolio preview, signature interactions, impact & news |
| `/about` | `AboutPage` | Yes | Heritage, book-flip narrative, editorial timeline, leadership placeholders, core values, future direction |
| `/communities` | `CommunitiesPage` | Yes | Editorial overview of all 14 communities with asymmetric showcase, filterable directory, and interactive map index |
| `/communities/:slug` | `CommunityDetailPage` | Yes | Dedicated editorial monograph for each of the 14 communities (`community-01` through `community-14`) |
| `/projects` | `ProjectsPage` | Yes | Image-led showcase of infrastructure and community development initiatives with stage breakdown |
| `/sustainability` | `SustainabilityPage` | Yes | Environmental stewardship, social programs, education & healthcare frameworks, and long-term commitments |
| `/news` | `NewsPage` | Yes | Editorial digital magazine featuring lead story, category filter, and insights grid |
| `/news/:slug` | `ArticleDetailPage` | Yes | Individual long-form dispatch / article reader with reading progress and related stories |
| `/contact` | `ContactPage` | Yes | Inquiry form (frontend-only), regional office placeholders, and interactive coordinate schematic |
| `*` | `NotFoundPage` | No | Graceful editorial 404 recovery page with direct navigation back to core hubs |

## 2. Core User Journeys

1. **Institutional Discovery:** `/` → Scroll-driven narrative → Featured Community → `/communities/:slug` → `/projects`
2. **Community Exploration:** Sticky Nav Mega-Menu → `/communities` → Filter / Directory Index → `/communities/community-01..14` → Cross-linked related communities
3. **Corporate Credibility & Heritage:** `/about` (Book Flip Story & Timeline) → `/sustainability` → `/contact`
4. **Editorial Press Reading:** `/news` → `/news/:slug` → Related Dispatches
