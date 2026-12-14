import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { BUSINESSES, VERTICAL_GROUPS } from '../data/businesses';
import { COMMUNITIES } from '../data/communities';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

const INTEGRATION_PILLARS = [
  {
    code: '01',
    title: 'Energy meets infrastructure',
    detail: 'Photovoltaic pavilions and thermal storage co-locate directly alongside highway and transit easements.',
  },
  {
    code: '02',
    title: 'Hydrology shapes layout',
    detail: 'Stormwater retention basins and bioswales establish block setbacks before residential parcels are drawn.',
  },
  {
    code: '03',
    title: 'Day-one social fabric',
    detail: 'Schools, wellness cloisters, and neighborhood public realms commission in lockstep with primary utilities.',
  },
  {
    code: '04',
    title: 'Unified digital backbone',
    detail: 'Subsurface fiber conduits and environmental telemetry run beneath every corridor and district spine.',
  },
];

export default function VerticalsPage() {
  useDocumentTitle(
    'Business Verticals',
    'Explore AURORA GROUP’s seven integrated operating divisions across clean energy, regional mobility, masterplanned settlements, civic institutions, architectural materials, ecology, and digital infrastructure.'
  );

  const { hash } = useLocation();
  const listRef = useRef(null);
  const [selectedGroup, setSelectedGroup] = useState('All 7');

  const visibleVerticals = useMemo(() => {
    if (selectedGroup === 'All 7') return BUSINESSES;
    return BUSINESSES.filter((b) => b.filterGroup === selectedGroup);
  }, [selectedGroup]);

  // Support deep linking via /verticals#<id>
  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.replace('#', '');
    setSelectedGroup('All 7');
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  useLayoutEffect(() => {
    return createScopedAnimation(listRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.vertical-chapter',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, [selectedGroup]);

  const communityMap = useMemo(() => {
    const map = {};
    COMMUNITIES.forEach((c) => {
      map[c.slug] = c;
    });
    return map;
  }, []);

  return (
    <div className="bg-white">
      <PageHeader
        number="02"
        eyebrow="Operating Divisions"
        title="Seven Integrated Business Verticals"
        subtitle="Rather than operating in isolated silos, AURORA GROUP integrates clean energy, multimodal mobility, fourteen communities, social infrastructure, and watershed stewardship as one cohesive system."
      />

      {/* Sticky Filter & Quick-Jump Division Bar */}
      <div className="sticky top-16 lg:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E5E3]">
        <div className="editorial-container py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {VERTICAL_GROUPS.map((group) => {
              const active = group === selectedGroup;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#0E1615] border-[#0E1615] text-white'
                      : 'bg-[#F4F5F3] border-[#E2E5E3] text-[#111817] hover:bg-[#EAECE8]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <nav aria-label="Jump to division" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {BUSINESSES.map((b) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                onClick={() => setSelectedGroup('All 7')}
                className="shrink-0 rounded-md border border-[#E2E5E3] bg-white hover:border-[#0F6E66] hover:text-[#0F6E66] px-2.5 py-1 text-[11px] font-medium text-[#3F4A48] transition-colors"
              >
                <span className="mono-index text-[#0F6E66] mr-1">{b.number}</span>
                {b.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Alternating Architectural Monographs for Every Vertical */}
      <div ref={listRef}>
        {visibleVerticals.map((biz, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <section
              key={biz.id}
              id={biz.id}
              aria-labelledby={`${biz.id}-title`}
              className={`vertical-chapter scroll-mt-32 py-section border-b border-[#E2E5E3] ${
                isEven ? 'bg-[#F4F5F3]' : 'bg-white'
              }`}
            >
              <div className="editorial-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Plate */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                    <EditorialImage
                      media={biz.image}
                      aspectClass="aspect-[16/10]"
                      className="rounded-2xl border border-[#E2E5E3]"
                    />
                  </div>

                  {/* Division Dossier */}
                  <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E5E3] pb-3">
                      <span className="mono-index text-xs text-[#0F6E66]">
                        Division {biz.number} of 0{BUSINESSES.length} · {biz.category}
                      </span>
                      <span className="text-xs text-[#626E6B]">{biz.filterGroup}</span>
                    </div>

                    <h2
                      id={`${biz.id}-title`}
                      className="font-serif text-3xl sm:text-4xl font-normal text-[#111817] leading-[1.08]"
                    >
                      {biz.title}
                    </h2>

                    <p className="text-base font-medium text-[#111817] leading-relaxed">
                      {biz.tagline}
                    </p>

                    <p className="text-sm text-[#3F4A48] leading-relaxed">{biz.overview}</p>

                    {/* Core Engineering Capabilities */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-medium text-[#111817] block">
                        Core mandate & engineering deliverables
                      </span>
                      <ul className="space-y-2">
                        {biz.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#3F4A48]">
                            <CheckCircle2
                              className="w-4 h-4 text-[#0F6E66] shrink-0 mt-0.5"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Sub-sectors */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {biz.subsectors.map((sub) => (
                        <span
                          key={sub}
                          className={`rounded-md border border-[#E2E5E3] px-3 py-1 text-xs font-medium text-[#111817] ${
                            isEven ? 'bg-white' : 'bg-[#F4F5F3]'
                          }`}
                        >
                          {sub}
                        </span>
                      ))}
                    </div>

                    {/* Linked Community Monographs */}
                    <div className="pt-4 border-t border-[#E2E5E3] space-y-2.5">
                      <span className="text-xs font-medium text-[#626E6B] block">
                        Representative communities implementing this vertical
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {biz.relatedCommunities.map((slug) => {
                          const c = communityMap[slug];
                          if (!c) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/communities/${c.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8CECB] bg-white hover:border-[#0F6E66] hover:text-[#0F6E66] px-3 py-1.5 text-xs font-medium text-[#111817] transition-colors"
                            >
                              <span className="mono-index text-[#0F6E66]">{c.number}</span>
                              <span>{c.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="text-xs text-[#626E6B]">{biz.horizonNote}</span>
                      <Link
                        to={biz.secondaryRoute}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2.5 text-xs font-medium transition-colors"
                      >
                        <span>{biz.secondaryCtaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Obsidian Pine Cross-Vertical Systems Matrix */}
      <section className="py-section bg-[#0E1615] text-white">
        <div className="editorial-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#D4A96A]" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[13px] font-medium text-[#D4A96A]">
                  Cross-vertical delivery model
                </span>
              </div>
              <SplitTextReveal
                text="How seven divisions reinforce one urban outcome"
                className="text-3xl sm:text-5xl font-serif font-normal text-white leading-[1.06]"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/communities"
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#EAECE8] text-[#0E1615] px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Browse 14 communities</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Inspect projects</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-b border-white/15 pb-6">
            {INTEGRATION_PILLARS.map((p, idx) => (
              <div
                key={p.code}
                className={`py-5 ${
                  idx === 0 ? 'lg:pr-7' : idx === 3 ? 'lg:pl-7' : 'lg:px-7'
                } space-y-2.5`}
              >
                <span className="mono-index text-xs text-[#7DD3C8] block">{p.code}</span>
                <h3 className="font-serif text-xl text-white">{p.title}</h3>
                <p className="text-sm text-[#D5DFDC] leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
