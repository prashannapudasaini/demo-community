import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  MapPin,
  Plus,
  Scale,
  X,
} from 'lucide-react';
import { gsap, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';

const FILTERS = [
  { id: 'all', label: 'All 14' },
  { id: 'coastal', label: 'Coastal' },
  { id: 'civic', label: 'Civic & Campus' },
  { id: 'residential', label: 'Residential' },
  { id: 'ecology', label: 'Mobility & Ecology' },
];

const DOSSIER_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'projects', label: 'Projects' },
];

function matchTypology(c, id) {
  if (id === 'all') return true;
  const t = `${c.typology} ${c.name}`.toLowerCase();
  if (id === 'coastal') return t.includes('coastal') || t.includes('waterfront') || t.includes('estuary');
  if (id === 'civic') return t.includes('civic') || t.includes('education') || t.includes('campus') || t.includes('heritage');
  if (id === 'residential') return t.includes('residential') || t.includes('courtyard') || t.includes('gateway');
  if (id === 'ecology') return t.includes('transit') || t.includes('energy') || t.includes('mobility') || t.includes('watershed') || t.includes('conservation');
  return true;
}

/**
 * 04 · Interactive Territory Atlas, Multi-Tab Dossier & District Comparator
 * Keeps visitors engaged exploring all 14 districts spatially on a cartographic map,
 * inspecting infrastructure/facilities/projects live, and comparing up to 3 settlements side-by-side.
 */
export function CommunitiesPreviewSection({ communities }) {
  const stageImgRef = useRef(null);
  const tabBodyRef = useRef(null);

  const [filter, setFilter] = useState('all');
  const [selectedSlug, setSelectedSlug] = useState(communities[0].slug);
  const [activeTab, setActiveTab] = useState('overview');
  const [compareSlugs, setCompareSlugs] = useState([]);

  const visibleSet = useMemo(() => {
    const s = new Set();
    communities.filter((c) => matchTypology(c, filter)).forEach((c) => s.add(c.slug));
    return s;
  }, [communities, filter]);

  const activeCommunity =
    communities.find((c) => c.slug === selectedSlug) || communities[0];

  const comparedCommunities = useMemo(
    () => compareSlugs.map((slug) => communities.find((c) => c.slug === slug)).filter(Boolean),
    [compareSlugs, communities]
  );

  useEffect(() => {
    if (stageImgRef.current) {
      gsap.fromTo(
        stageImgRef.current,
        { opacity: 0.5, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.65, ease: MOTION.easeSilk }
      );
    }
  }, [selectedSlug]);

  useEffect(() => {
    if (tabBodyRef.current) {
      gsap.fromTo(
        tabBodyRef.current,
        { opacity: 0.35, y: 6 },
        { opacity: 1, y: 0, duration: 0.35, ease: MOTION.easeSilk }
      );
    }
  }, [activeTab, selectedSlug]);

  const handleActivate = (comm) => {
    if (comm.slug !== selectedSlug) {
      setSelectedSlug(comm.slug);
    }
  };

  const toggleCompare = (slug) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  const seedSampleCompare = () => {
    setCompareSlugs(['community-01', 'community-06', 'community-11']);
  };

  const isPinned = compareSlugs.includes(activeCommunity.slug);

  return (
    <section
      aria-labelledby="communities-overview-heading"
      className="py-section bg-white border-y border-[#E2E5E3]"
    >
      <div className="editorial-container space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E2E5E3]">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="mono-index text-xs text-[#0F6E66]">04</span>
              <span className="h-px w-6 bg-[#C8CECB]" aria-hidden="true" />
              <span className="eyebrow-label">Fourteen masterplanned settlements</span>
            </div>
            <SplitTextReveal
              id="communities-overview-heading"
              text="The Communities Portfolio Atlas"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.05]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <span className="mono-index text-xs text-[#626E6B]">
              {visibleSet.size} of {communities.length} active
            </span>
            <Link
              to="/communities"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2.5 text-xs font-medium transition-colors"
            >
              <span>Full directory</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Typology Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    const firstMatch = communities.find((c) => matchTypology(c, f.id));
                    if (firstMatch) setSelectedSlug(firstMatch.slug);
                  }}
                  className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#0E1615] border-[#0E1615] text-white'
                      : 'border-[#E2E5E3] bg-[#F4F5F3] text-[#111817] hover:bg-[#EAECE8]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={compareSlugs.length ? () => setCompareSlugs([]) : seedSampleCompare}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F6E66] hover:text-[#111817] transition-colors"
          >
            <Scale className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>
              {compareSlugs.length
                ? `Clear comparison (${compareSlugs.length}/3)`
                : 'Compare Coastal vs. Solar vs. Academic'}
            </span>
          </button>
        </div>

        {/* 12-Col Interactive Cartographic Atlas (Left 7) + Tabbed Dossier (Right 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 7 Cols: Interactive SVG Territory Atlas + 14-District Quick Strip */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative rounded-2xl border border-[#E2E5E3] bg-[#0E1615] text-white overflow-hidden">
              {/* Atlas Top Telemetry Bar */}
              <div className="px-4 py-3 border-b border-white/12 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#7DD3C8]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-medium text-white">Regional territory schematic</span>
                </div>
                <span className="mono-index text-[11px] text-[#9AA8A4]">
                  Click pins 01–14 to inspect
                </span>
              </div>

              {/* Cartographic SVG Layer + Interactive Pins */}
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full select-none">
                <svg
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Subtle Coordinate Grid */}
                  <defs>
                    <pattern id="atlasGrid" width="80" height="80" patternUnits="userSpaceOnUse">
                      <path
                        d="M 80 0 L 0 0 0 80"
                        fill="none"
                        stroke="rgba(213,223,220,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="800" height="500" fill="url(#atlasGrid)" />

                  {/* Stylized Coastal Seafront & Estuary Curve */}
                  <path
                    d="M 0 365 C 140 340, 220 430, 390 420 C 560 410, 670 365, 800 390 L 800 500 L 0 500 Z"
                    fill="rgba(15, 110, 102, 0.16)"
                    stroke="rgba(125, 211, 200, 0.28)"
                    strokeWidth="1.5"
                  />

                  {/* Riverine Watershed Line */}
                  <path
                    d="M 600 95 C 540 185, 510 270, 495 360 C 485 405, 450 430, 390 420"
                    fill="none"
                    stroke="rgba(125, 211, 200, 0.32)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Primary East-West Regional Corridor */}
                  <path
                    d="M 90 190 C 260 210, 460 245, 720 235"
                    fill="none"
                    stroke="rgba(212, 169, 106, 0.30)"
                    strokeWidth="1.5"
                  />

                  {/* Geographic Zone Labels */}
                  <text x="58" y="468" fill="rgba(125,211,200,0.55)" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    COASTAL BAY &amp; ESTUARY
                  </text>
                  <text x="560" y="64" fill="rgba(212,169,106,0.55)" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    NORTHERN UPLANDS &amp; SOLAR RIDGE
                  </text>
                  <text x="315" y="290" fill="rgba(228,236,234,0.38)" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    CENTRAL CIVIC AXIS
                  </text>
                </svg>

                {/* Interactive District Markers (01-14) */}
                {communities.map((comm) => {
                  const isActive = comm.slug === activeCommunity.slug;
                  const isVisible = visibleSet.has(comm.slug);
                  const isPinnedOnMap = compareSlugs.includes(comm.slug);
                  return (
                    <button
                      key={comm.slug}
                      type="button"
                      onClick={() => handleActivate(comm)}
                      aria-label={`${comm.number} ${comm.name} — ${comm.zone}`}
                      aria-pressed={isActive}
                      style={{ left: `${comm.mapX}%`, top: `${comm.mapY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#7DD3C8] ${
                        isActive ? 'z-30 scale-115' : 'z-10 hover:z-20 hover:scale-110'
                      } ${isVisible ? 'opacity-100' : 'opacity-25'}`}
                    >
                      <span
                        className={`relative flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-full font-mono text-[11px] font-medium border transition-colors ${
                          isActive
                            ? 'bg-[#0F6E66] border-white text-white ring-4 ring-[#7DD3C8]/35'
                            : isPinnedOnMap
                              ? 'bg-[#D4A96A] border-[#0E1615] text-[#0E1615]'
                              : 'bg-[#162220]/95 border-white/40 text-white hover:border-[#7DD3C8]'
                        }`}
                      >
                        {comm.number}
                      </span>

                      {isActive && (
                        <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 -top-8 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-[#111817] shadow-editorial pointer-events-none">
                          {comm.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Map Legend Strip */}
              <div className="px-4 py-2.5 border-t border-white/12 bg-[#162220] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#D5DFDC]">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F6E66] border border-white" />
                    Selected district
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4A96A]" />
                    Pinned in comparison
                  </span>
                </div>
                <span className="mono-index text-[#7DD3C8]">
                  Zone: {activeCommunity.zone}
                </span>
              </div>
            </div>

            {/* Compact 14-District Quick Selector Strip below the map */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-1.5">
              {communities.map((comm) => {
                const isSelected = comm.slug === activeCommunity.slug;
                const isVisible = visibleSet.has(comm.slug);
                return (
                  <button
                    key={comm.slug}
                    type="button"
                    onClick={() => handleActivate(comm)}
                    className={`text-left px-2.5 py-2 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#0E1615] border-[#0E1615] text-white'
                        : 'bg-[#F4F5F3] border-[#E2E5E3] text-[#111817] hover:bg-[#EAECE8]'
                    } ${isVisible ? '' : 'opacity-40'}`}
                  >
                    <span
                      className={`mono-index text-[10px] block ${
                        isSelected ? 'text-[#7DD3C8]' : 'text-[#0F6E66]'
                      }`}
                    >
                      {comm.number}
                    </span>
                    <span className="text-[11px] font-medium truncate block">
                      {comm.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Interactive Multi-Tab District Dossier */}
          <article className="lg:col-span-5 bg-white border border-[#E2E5E3] rounded-2xl overflow-hidden shadow-editorial">
            <div className="relative aspect-[16/10] bg-[#0E1615] overflow-hidden">
              <img
                ref={stageImgRef}
                key={activeCommunity.heroImage.src}
                src={activeCommunity.heroImage.src}
                alt={activeCommunity.heroImage.alt}
                width={activeCommunity.heroImage.width}
                height={activeCommunity.heroImage.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1615]/80 via-transparent to-transparent"
              />
              <span className="absolute top-3.5 left-3.5 liquid-glass-dark rounded-md px-3 py-1 font-mono text-xs text-[#7DD3C8]">
                {activeCommunity.number} · {activeCommunity.typology}
              </span>
              <div className="absolute bottom-3.5 left-4 right-4">
                <h3 className="text-2xl sm:text-3xl font-serif text-white leading-tight">
                  {activeCommunity.name}
                </h3>
                <p className="text-xs text-[#D5DFDC] flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7DD3C8] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{activeCommunity.zone} · {activeCommunity.location}</span>
                </p>
              </div>
            </div>

            {/* Interactive Tab Strip inside Dossier */}
            <div
              role="tablist"
              aria-label="Inspect community details"
              className="grid grid-cols-4 border-b border-[#E2E5E3] bg-[#F4F5F3]"
            >
              {DOSSIER_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2.5 px-2 text-xs font-medium border-b-2 transition-colors ${
                      active
                        ? 'bg-white border-[#0F6E66] text-[#111817]'
                        : 'border-transparent text-[#626E6B] hover:text-[#111817]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Tab Panel Content */}
            <div ref={tabBodyRef} className="p-5 sm:p-6 min-h-[210px] space-y-4">
              {activeTab === 'overview' && (
                <div className="space-y-3">
                  <p className="text-sm text-[#3F4A48] leading-relaxed">
                    {activeCommunity.shortDescription}
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E2E5E3]">
                    {activeCommunity.highlights.map((h) => (
                      <div key={h.label}>
                        <span className="text-[11px] text-[#626E6B] block">{h.label}</span>
                        <span className="text-xs font-medium text-[#111817]">{h.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'infrastructure' && (
                <ul className="space-y-2.5">
                  {activeCommunity.infrastructure.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#3F4A48]">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F6E66] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'facilities' && (
                <ul className="space-y-2.5">
                  {activeCommunity.facilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#3F4A48]">
                      <Building2 className="w-4 h-4 text-[#0F6E66] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-3">
                  {activeCommunity.projects.map((p) => (
                    <div
                      key={p.title}
                      className="rounded-lg bg-[#F4F5F3] border border-[#E2E5E3] p-3.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#111817]">{p.title}</span>
                        <span className="mono-index text-[10px] text-[#0F6E66]">{p.status}</span>
                      </div>
                      <p className="text-xs text-[#3F4A48] leading-relaxed">{p.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Action Pair */}
            <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E2E5E3] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => toggleCompare(activeCommunity.slug)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isPinned
                    ? 'bg-[#E6F2F0] border-[#0F6E66] text-[#0F6E66]'
                    : 'bg-white border-[#C8CECB] text-[#111817] hover:bg-[#F4F5F3]'
                }`}
              >
                {isPinned ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Pinned to compare</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Add to compare</span>
                  </>
                )}
              </button>

              <Link
                to={`/communities/${activeCommunity.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2 text-xs font-medium transition-colors"
              >
                <span>Open monograph</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        {/* Interactive Side-by-Side District Comparison Drawer (up to 3 communities) */}
        {comparedCommunities.length > 0 && (
          <div className="rounded-2xl border border-[#E2E5E3] bg-[#F4F5F3] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E5E3] pb-3">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#0F6E66]" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="font-serif text-xl text-[#111817]">
                  Side-by-side district comparison ({comparedCommunities.length}/3)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareSlugs([])}
                className="text-xs font-medium text-[#626E6B] hover:text-[#111817]"
              >
                Clear comparison
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comparedCommunities.map((comm) => (
                <div
                  key={comm.slug}
                  className="bg-white border border-[#E2E5E3] rounded-xl p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="mono-index text-[11px] text-[#0F6E66]">
                          {comm.number} · {comm.zone}
                        </span>
                        <h4 className="font-serif text-xl text-[#111817] leading-snug">
                          {comm.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCompare(comm.slug)}
                        aria-label={`Remove ${comm.name} from comparison`}
                        className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-[#E2E5E3] text-[#626E6B] hover:text-[#111817]"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs pt-2 border-t border-[#E2E5E3]">
                      <p>
                        <span className="text-[#626E6B]">Typology:</span>{' '}
                        <span className="font-medium text-[#111817]">{comm.typology}</span>
                      </p>
                      <p>
                        <span className="text-[#626E6B]">Focus:</span>{' '}
                        <span className="text-[#3F4A48]">{comm.projects[0]?.summary}</span>
                      </p>
                      <p>
                        <span className="text-[#626E6B]">Civic anchor:</span>{' '}
                        <span className="text-[#3F4A48]">{comm.facilities[0]}</span>
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/communities/${comm.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F6E66] hover:text-[#111817] pt-2 border-t border-[#E2E5E3]"
                  >
                    <span>Open monograph</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
