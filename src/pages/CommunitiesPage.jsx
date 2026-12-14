import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { COMMUNITIES } from '../data/communities';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

const FILTER_GROUPS = [
  { id: 'all', label: 'All 14' },
  { id: 'coastal', label: 'Coastal & Waterfront' },
  { id: 'civic', label: 'Civic & Academic' },
  { id: 'residential', label: 'Garden & Residential' },
  { id: 'infrastructure', label: 'Mobility & Ecology' },
];

function matchesFilter(community, filterId) {
  if (filterId === 'all') return true;
  const text = `${community.typology} ${community.name}`.toLowerCase();
  if (filterId === 'coastal') return text.includes('coastal') || text.includes('waterfront') || text.includes('estuary');
  if (filterId === 'civic') return text.includes('civic') || text.includes('education') || text.includes('campus') || text.includes('heritage');
  if (filterId === 'residential') return text.includes('residential') || text.includes('courtyard') || text.includes('gateway');
  if (filterId === 'infrastructure') return text.includes('transit') || text.includes('energy') || text.includes('mobility') || text.includes('watershed') || text.includes('conservation');
  return true;
}

export default function CommunitiesPage() {
  useDocumentTitle(
    'Communities Directory (01–14) — AURORA GROUP',
    'Editorial overview of all 14 masterplanned communities within the AURORA GROUP infrastructure and settlement portfolio.'
  );

  const listRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMUNITIES.filter((c) => {
      if (!matchesFilter(c, activeFilter)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.indexLabel.toLowerCase().includes(q) ||
        c.typology.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, query]);

  useLayoutEffect(() => {
    return createScopedAnimation(listRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.community-entry',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
        }
      );
    });
  }, [activeFilter, query]);

  const leadCommunity = COMMUNITIES[0];

  return (
    <div>
      <PageHeader
        number="02"
        eyebrow="Portfolio Overview · 14 Districts"
        title="Fourteen Communities, Distinct Architectural Identities"
        subtitle="Explore all fourteen community monographs across varied coastal, civic, residential, and ecological typologies. Regional names and metrics await official corporate dossier verification."
      />

      {/* Featured Lead Monograph */}
      <section className="py-section-sm bg-surface-white border-b editorial-hairline">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <Link to={`/communities/${leadCommunity.slug}`} className="block group">
                <EditorialImage
                  media={leadCommunity.heroImage}
                  aspectClass="aspect-[16/10]"
                  priority
                  showCaption
                />
              </Link>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow-label text-azure block">
                Featured Monograph · {leadCommunity.number}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-ink leading-[1.06]">
                {leadCommunity.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.14em] text-ink-soft flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                <span>{leadCommunity.location}</span>
              </p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {leadCommunity.shortDescription}
              </p>
              <Link
                to={`/communities/${leadCommunity.slug}`}
                className="inline-flex items-center gap-2.5 rounded-full btn-glacier-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] shadow-editorial"
              >
                <span>Open Community 01 Monograph</span>
                <ArrowUpRight className="w-4 h-4 text-azure-border" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar — horizontally scrollable chips on mobile */}
      <section className="py-4 bg-surface-ice border-b editorial-hairline sticky top-16 lg:top-20 z-30 backdrop-blur-md">
        <div className="editorial-container flex flex-col lg:flex-row lg:items-center justify-between gap-3 min-w-0">
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 w-full min-w-0"
            role="group"
            aria-label="Filter communities by typology"
          >
            {FILTER_GROUPS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                  activeFilter === f.id
                    ? 'btn-glacier-dark shadow-sm'
                    : 'bg-white border border-azure-border text-ink hover:bg-surface-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter communities by keyword"
              placeholder="Search district or typology"
              className="w-full rounded-full border border-azure-border bg-white pl-10 pr-4 py-1.5 text-sm text-ink placeholder:text-ink-soft focus:border-azure focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Asymmetric Alternating Editorial Compositions */}
      <section ref={listRef} className="py-section bg-surface-white">
        <div className="editorial-container space-y-12">
          {filtered.length === 0 ? (
            <div className="py-12 text-center space-y-4 border border-azure-border bg-white p-8 rounded-xl">
              <p className="font-serif text-3xl text-ink">
                No community monographs match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all');
                  setQuery('');
                }}
                className="rounded-full btn-glacier-dark px-6 py-2.5 text-xs uppercase tracking-[0.16em]"
              >
                Reset Directory Filters
              </button>
            </div>
          ) : (
            filtered.map((comm, idx) => {
              const isReversed = idx % 2 === 1;
              const isWideBand = idx % 4 === 2;

              if (isWideBand) {
                return (
                  <article
                    key={comm.slug}
                    className="community-entry border-y border-azure-border bg-surface-ice overflow-hidden group rounded-xl shadow-editorial"
                  >
                    <Link
                      to={`/communities/${comm.slug}`}
                      className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    >
                      <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden">
                        <img
                          src={comm.heroImage.src}
                          alt={comm.heroImage.alt}
                          width={comm.heroImage.width}
                          height={comm.heroImage.height}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-1000 ease-silk group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-surface-ice">
                        <div className="space-y-3">
                          <span className="font-serif text-4xl text-azure block">
                            {comm.number}
                          </span>
                          <span className="eyebrow-label block">{comm.typology}</span>
                          <h3 className="text-3xl font-serif text-ink group-hover:text-azure transition-colors">
                            {comm.name}
                          </h3>
                          <p className="text-sm text-ink-muted leading-relaxed">
                            {comm.shortDescription}
                          </p>
                        </div>
                        <div className="pt-5 mt-5 border-t border-azure-border/60 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-azure">
                          <span>Read Full Monograph</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              }

              return (
                <article
                  key={comm.slug}
                  className="community-entry grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center pb-10 border-b editorial-hairline last:border-b-0 last:pb-0 group"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Link to={`/communities/${comm.slug}`} className="block">
                      <EditorialImage media={comm.heroImage} aspectClass="aspect-[16/10]" />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-3.5 ${
                      isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-4xl text-azure leading-none">
                        {comm.number}
                      </span>
                      <span className="eyebrow-label">{comm.typology}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-serif font-normal text-ink group-hover:text-azure transition-colors">
                      <Link to={`/communities/${comm.slug}`}>{comm.name}</Link>
                    </h3>

                    <p className="text-xs uppercase tracking-[0.14em] text-ink-soft flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                      <span>{comm.location}</span>
                    </p>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {comm.shortDescription}
                    </p>

                    <div className="pt-1">
                      <Link
                        to={`/communities/${comm.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-azure link-underline"
                      >
                        <span>Explore {comm.indexLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
