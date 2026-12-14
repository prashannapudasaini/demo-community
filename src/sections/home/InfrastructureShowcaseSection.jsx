import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, MapPin } from 'lucide-react';
import { createScopedAnimation, gsap, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';

/**
 * 05 · Infrastructure & Development
 * Architectural Blueprint Dossier on Mineral Limestone (#F4F5F3):
 * - Horizontal Folder-Tab Program Strip across the top.
 * - Left 7-col Engineering Photograph Plate with clip-path curtain wipe on switch.
 * - Right 5-col White Specification Sheet with Vertical 3-Stage Phasing Timeline.
 */
export function InfrastructureShowcaseSection({ projects }) {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);
  const stagesRef = useRef(null);

  const visibleProjects = projects.slice(0, 5);
  const [activeIdx, setActiveIdx] = useState(0);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g }) => {
      g.fromTo(
        '.infra-reveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, []);

  const selectProject = (nextIdx) => {
    if (!visibleProjects.length) return;
    const wrapped = (nextIdx + visibleProjects.length) % visibleProjects.length;
    if (wrapped === activeIdx) return;
    setActiveIdx(wrapped);

    if (plateRef.current) {
      gsap.fromTo(
        plateRef.current,
        { clipPath: 'inset(0% 0% 0% 8%)', scale: 1.05, opacity: 0.7 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: MOTION.easeSilk,
        }
      );
    }

    if (stagesRef.current) {
      const items = stagesRef.current.querySelectorAll('.stage-node');
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 10, opacity: 0.35 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: MOTION.easeSilk }
        );
      }
    }
  };

  const active = visibleProjects[activeIdx] || visibleProjects[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="infrastructure-heading"
      className="py-section bg-[#F4F5F3] border-b border-[#E2E5E3]"
    >
      <div className="editorial-container">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E2E5E3]">
          <div className="space-y-2 max-w-2xl">
            <div className="infra-reveal flex items-center gap-3">
              <span className="mono-index text-xs text-[#0F6E66]">05</span>
              <span className="h-px w-6 bg-[#C8CECB]" aria-hidden="true" />
              <span className="eyebrow-label">Infrastructure and development</span>
            </div>
            <SplitTextReveal
              id="infrastructure-heading"
              text="Engineering the civic spine"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.06]"
            />
          </div>

          <div className="infra-reveal flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="mono-index text-xs text-[#626E6B] mr-1">
                0{activeIdx + 1} / 0{visibleProjects.length}
              </span>
              <button
                type="button"
                onClick={() => selectProject(activeIdx - 1)}
                aria-label="Previous engineering program"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#E2E5E3] bg-white text-[#111817] hover:bg-[#EAECE8] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => selectProject(activeIdx + 1)}
                aria-label="Next engineering program"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111817] hover:text-[#0F6E66] link-underline transition-colors"
            >
              <span>All projects</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal Architectural Folder-Tab Program Strip */}
        <div
          role="tablist"
          aria-label="Select infrastructure program"
          className="infra-reveal flex items-stretch gap-2 overflow-x-auto no-scrollbar border-b border-[#E2E5E3] mb-8"
        >
          {visibleProjects.map((proj, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectProject(idx)}
                className={`shrink-0 text-left px-4 py-3.5 border-b-2 transition-colors ${
                  isSelected
                    ? 'border-[#0F6E66] text-[#111817] bg-white/70'
                    : 'border-transparent text-[#626E6B] hover:text-[#111817]'
                }`}
              >
                <span className="mono-index text-[11px] text-[#0F6E66] block">
                  {proj.code}
                </span>
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                  {proj.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 12-Col Blueprint Spread */}
        {active && (
          <div className="infra-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left 7 Cols: Panoramic Visual Plate */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-xl border border-[#E2E5E3] bg-[#0E1615] aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
              <img
                ref={plateRef}
                src={active.image.src}
                alt={active.image.alt}
                width={active.image.width}
                height={active.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(14,22,21,0.86) 0%, rgba(14,22,21,0.22) 48%, transparent 100%)',
                }}
              />

              <div className="absolute top-4 left-4">
                <span className="liquid-glass-dark rounded-md px-3 py-1.5 font-mono text-xs text-white">
                  {active.code} · {active.stage}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
                <span className="text-xs font-medium text-[#7DD3C8] block">
                  {active.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                  {active.title}
                </h3>
                <p className="text-xs text-[#D5DFDC]">{active.image.caption}</p>
              </div>
            </div>

            {/* Right 5 Cols: White Architectural Specification & Vertical Phasing Timeline */}
            <div className="lg:col-span-5 bg-white border border-[#E2E5E3] rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-editorial">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E5E3] pb-3">
                  <span className="mono-index text-xs text-[#0F6E66]">
                    Program specification
                  </span>
                  <span className="text-xs text-[#626E6B] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0F6E66]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{active.location}</span>
                  </span>
                </div>

                <p className="text-sm text-[#3F4A48] leading-relaxed">{active.summary}</p>

                <div ref={stagesRef} className="pt-3 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#111817]">
                    <Layers className="w-4 h-4 text-[#0F6E66]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Documented phasing sequence</span>
                  </div>

                  <ol className="relative border-l border-[#C8CECB] ml-2 pl-5 space-y-4">
                    {active.stages.map((st, idx) => (
                      <li key={st.phase} className="stage-node relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-[#0F6E66] ring-4 ring-white"
                        />
                        <span className="mono-index text-[11px] text-[#0F6E66] block">
                          0{idx + 1} · {st.phase}
                        </span>
                        <p className="text-xs text-[#3F4A48] leading-relaxed mt-0.5">
                          {st.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E5E3] flex items-center justify-between gap-3">
                <span className="text-xs text-[#626E6B] truncate">{active.communityLabel}</span>
                <Link
                  to={`/communities/${active.communitySlug}`}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2 text-xs font-medium transition-colors"
                >
                  <span>Inspect district</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
