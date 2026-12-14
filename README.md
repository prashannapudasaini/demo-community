# AURORA GROUP — Digital Headquarters Prototype

International infrastructure and community development corporate website prototype built with React, Vite, Tailwind CSS, GSAP + ScrollTrigger, Lenis, React Router, and Lucide React.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Content & Verification Architecture

- All domain data resides in `src/data/` (`communities.js`, `projects.js`, `organization.js`, `sustainability.js`, `news.js`, `contact.js`, `navigation.js`).
- Because the supplied reference PDFs were engineering/design playbooks without entity-specific data, all 14 communities (`community-01` through `community-14`), project capacities, leadership slots, and organizational claims are transparently tagged `[Pending Verification]` so no unverified information is presented as fact.
- See `docs/CONTENT_INVENTORY.md`, `docs/SITEMAP.md`, and `docs/DESIGN_SYSTEM.md` for full documentation.
