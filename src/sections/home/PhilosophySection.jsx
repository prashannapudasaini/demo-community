import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';

/**
 * 03 · Vision & Philosophy
 * - Desktop (>= 1024px): Staggered GSAP Clip-Path Architectural Triptych with opposing scroll parallax
 *   and interactive hover elevation.
 * - Mobile & Tablet (< 1024px): Clean 3-tab segmented switcher.
 */
export function PhilosophySection({ philosophy }) {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      // Staggered vertical clip-path curtain reveal for each triptych panel
      gsap.fromTo(
        '.triptych-img-wrap',
        { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.15,
          stagger: 0.16,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.triptych-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );

      // Opposing vertical parallax per column as user scrolls past
      const cols = sectionRef.current.querySelectorAll('.triptych-col');
      const offsets = [-18, 12, -22];
      cols.forEach((col, i) => {
        gsap.fromTo(
          col,
          { y: -offsets[i] },
          {
            y: offsets[i],
            ease: 'none',
            scrollTrigger: {
              trigger: '.triptych-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const activePillar = philosophy.pillars[activeTab];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="py-section bg-[#0F6E66] text-white border-t border-white/15"
    >
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-5 border-b border-white/20">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-4xl text-[#A7E6DD] leading-none">03</span>
              <span className="eyebrow-label text-[#C5ECE6]">{philosophy.eyebrow}</span>
            </div>
            <SplitTextReveal
              id="philosophy-heading"
              text={philosophy.visionStatement}
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-normal leading-[1.1] text-white"
            />
          </div>
          <p className="text-sm text-[#E6F2F0] max-w-sm leading-relaxed">
            {philosophy.missionStatement}
          </p>
        </div>

        {/* Desktop Staggered Clip-Path Triptych */}
        <div className="triptych-grid hidden lg:grid grid-cols-3 gap-7 items-start py-2">
          {philosophy.pillars.map((pillar, idx) => (
            <article
              key={pillar.code}
              className={`triptych-col group ${idx === 1 ? 'mt-8' : ''}`}
            >
              <div className="triptych-img-wrap relative overflow-hidden aspect-[4/3] bg-[#0A524C]">
                <img
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  width={pillar.image.width}
                  height={pillar.image.height}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-silk group-hover:scale-[1.06]"
                />
                <div className="absolute top-3.5 left-3.5 liquid-glass rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink">
                  Mandate {pillar.code}
                </div>
              </div>

              <div className="pt-4 space-y-2 border-b border-white/20 pb-4 group-hover:border-white/55 transition-colors duration-300">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-3xl font-serif font-normal text-white group-hover:text-[#A7E6DD] transition-colors">
                    {pillar.title}
                  </h3>
                  <span className="font-serif text-2xl text-[#A7E6DD]">{pillar.code}</span>
                </div>
                <p className="text-sm text-[#E6F2F0] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile & Tablet (< 1024px) Interactive Tab Switcher */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Philosophy mandates"
            className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[#0A524C] border border-white/20"
          >
            {philosophy.pillars.map((pillar, idx) => (
              <button
                key={pillar.code}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                onClick={() => setActiveTab(idx)}
                className={`py-2 px-2 rounded-full text-[11px] font-medium uppercase tracking-[0.06em] transition-colors ${
                  activeTab === idx
                    ? 'bg-white text-[#0E1615] shadow-sm'
                    : 'text-[#E6F2F0] hover:text-white'
                }`}
              >
                {pillar.code} · {pillar.shortTitle}
              </button>
            ))}
          </div>

          <article className="bg-white rounded-xl border border-azure-border/65 overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-surface-mist">
              <img
                src={activePillar.image.src}
                alt={activePillar.image.alt}
                width={activePillar.image.width}
                height={activePillar.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-2">
              <span className="eyebrow-label text-azure block">
                Mandate {activePillar.code}
              </span>
              <h3 className="text-2xl font-serif text-ink">{activePillar.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {activePillar.description}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
