import { useLayoutEffect, useRef } from 'react';
import { createScopedAnimation, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';

/**
 * Portfolio Scale & Structure
 * Clean 4-column hairline ledger on Mineral Limestone (#F4F5F3) with animated counters.
 */
export function FactsSection({ facts }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap, reduced }) => {
      if (reduced) return;

      gsap.fromTo(
        '.fact-col',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      const counters = sectionRef.current.querySelectorAll('[data-counter-target]');
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-counter-target'));
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val)).padStart(2, '0');
          },
        });
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="facts-heading"
      className="py-section bg-[#F4F5F3] border-t border-[#E2E5E3]"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-2 border-b border-[#E2E5E3]">
          <div className="space-y-2 max-w-2xl">
            <span className="eyebrow-label block">Portfolio architecture</span>
            <SplitTextReveal
              id="facts-heading"
              text="Scale and institutional structure"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.06]"
            />
          </div>
          <p className="text-sm text-[#3F4A48] max-w-sm leading-relaxed">
            Structural portfolio inventory across all documented districts, programs, and stewardship domains.
          </p>
        </div>

        {/* 4-Column Quiet Architectural Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E5E3] border-b border-[#E2E5E3]">
          {facts.map((fact) => (
            <div
              key={fact.id}
              className="fact-col group relative py-8 px-2 sm:px-6 flex flex-col justify-between space-y-6 transition-colors hover:bg-white/80"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-[#0F6E66] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-silk"
              />
              <span
                data-counter-target={fact.numericValue}
                className="font-serif tabular-nums text-5xl sm:text-6xl lg:text-7xl font-normal text-[#0F6E66] leading-none block"
              >
                {String(fact.numericValue).padStart(2, '0')}
              </span>
              <div className="space-y-1.5">
                <h3 className="font-sans text-sm font-semibold text-[#111817]">
                  {fact.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#3F4A48] leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
