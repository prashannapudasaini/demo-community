import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitTextReveal } from '../../components/SplitTextReveal';
import { createScopedAnimation, MOTION } from '../../animations/gsapConfig';

/**
 * Asymmetric 12-Col Architectural Closing Band on Mineral Limestone (#F4F5F3).
 */
export function FinalCtaSection() {
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    return createScopedAnimation(ctaRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.cta-reveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={ctaRef}
      aria-labelledby="final-cta-heading"
      className="py-section bg-[#F4F5F3] border-t border-[#E2E5E3]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="eyebrow-label block">Aurora Group · Digital headquarters</span>
            <SplitTextReveal
              id="final-cta-heading"
              text="Discover fourteen communities shaped for permanence"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.06]"
            />
          </div>

          <div className="cta-reveal lg:col-span-5 space-y-5">
            <p className="text-sm sm:text-base text-[#3F4A48] leading-relaxed">
              Review the individual community monographs, inspect regional engineering programs, or reach our corporate communications office.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/communities"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-5 py-3 text-sm font-medium transition-colors"
              >
                <span>Enter directory</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C8CECB] bg-white hover:bg-[#EAECE8] px-5 py-3 text-sm font-medium text-[#111817] transition-colors"
              >
                <span>Corporate inquiries</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
