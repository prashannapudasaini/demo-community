import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { SplitTextReveal } from '../../components/SplitTextReveal';
import { createScopedAnimation, gsap, MOTION } from '../../animations/gsapConfig';

/**
 * Sustainability & Social Impact Showcase on Obsidian Pine (#0E1615).
 */
export function SustainabilityPreviewSection({ sustainability }) {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g, reduced }) => {
      if (reduced) return;
      g.fromTo(
        '.sust-item',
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

  const handleSelectPillar = (idx) => {
    if (idx === activePillarIdx) return;
    setActivePillarIdx(idx);
    if (plateRef.current) {
      gsap.fromTo(
        plateRef.current,
        { opacity: 0.45, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.6, ease: MOTION.easeSilk }
      );
    }
  };

  const activePillar = sustainability.pillars[activePillarIdx];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sustainability-preview-heading"
      className="py-section bg-[#0E1615] text-white"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="sust-item flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#D4A96A]" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-[13px] font-medium text-[#D4A96A]">
                Sustainability and social impact
              </span>
            </div>

            <SplitTextReveal
              id="sustainability-preview-heading"
              text="Ecological restoration and civic well-being"
              className="text-3xl sm:text-5xl font-serif font-normal text-white leading-[1.06]"
            />

            <p className="sust-item text-sm sm:text-base text-[#D5DFDC] leading-relaxed">
              {sustainability.hero.subtitle}
            </p>

            {/* Hairline Pillar Switcher */}
            <div className="sust-item divide-y divide-white/12 border-y border-white/12">
              {sustainability.pillars.map((pillar, idx) => {
                const isSelected = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => handleSelectPillar(idx)}
                    onClick={() => handleSelectPillar(idx)}
                    className={`w-full text-left py-4 px-4 rounded-lg flex items-start gap-4 transition-colors duration-200 border-l-2 ${
                      isSelected
                        ? 'bg-[#162220] border-l-[#7DD3C8]'
                        : 'border-l-transparent hover:bg-[#162220]/50'
                    }`}
                  >
                    <span
                      className={`mono-index text-xs pt-1 shrink-0 transition-colors ${
                        isSelected ? 'text-[#7DD3C8]' : 'text-[#9AA8A4]'
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="text-lg font-serif text-white">{pillar.title}</h3>
                      <p className="text-xs sm:text-sm text-[#D5DFDC] leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="sust-item pt-2">
              <Link
                to="/sustainability"
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#EAECE8] px-5 py-2.5 text-sm font-medium text-[#0E1615] transition-colors"
              >
                <span>Read sustainability charter</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/15 aspect-[16/10] bg-[#162220]">
              <img
                ref={plateRef}
                src={activePillar.image.src}
                alt={activePillar.image.alt}
                width={activePillar.image.width}
                height={activePillar.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 liquid-glass-dark rounded-lg px-4 py-2 text-xs text-white flex items-center justify-between">
                <span className="mono-index text-[#7DD3C8]">{activePillar.number}</span>
                <span>{activePillar.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
