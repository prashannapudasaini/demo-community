import { useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { createScopedAnimation, gsap, MOTION, prefersReducedMotion } from '../animations/gsapConfig';
import { SplitTextReveal } from './SplitTextReveal';

/**
 * Signature Effect: Architectural Folio & Timeline
 * Connected 4-chapter milestone bar + two-leaf monograph spread with 3D GSAP page turn.
 */
export function HeritageBookFlip({ chapters }) {
  const sectionRef = useRef(null);
  const spreadRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTurning, setIsTurning] = useState(false);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g, reduced }) => {
      if (reduced) return;
      g.fromTo(
        spreadRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: spreadRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, []);

  const goTo = (nextIdx) => {
    if (isTurning || nextIdx === activeIndex || nextIdx < 0 || nextIdx >= chapters.length) {
      return;
    }
    if (prefersReducedMotion() || !spreadRef.current) {
      setActiveIndex(nextIdx);
      return;
    }

    setIsTurning(true);
    const direction = nextIdx > activeIndex ? -1 : 1;
    const isDesktop = window.innerWidth >= 1024;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsTurning(false);
      },
    });

    tl.to(spreadRef.current, {
      rotateY: isDesktop ? direction * 12 : 0,
      scale: 0.985,
      opacity: 0.35,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => setActiveIndex(nextIdx),
    }).fromTo(
      spreadRef.current,
      { rotateY: isDesktop ? -direction * 10 : 0, scale: 0.985, opacity: 0.35 },
      {
        rotateY: 0,
        scale: 1,
        opacity: 1,
        duration: 0.52,
        ease: MOTION.easeSilk,
        clearProps: 'transform',
      }
    );
  };

  const current = chapters[activeIndex];

  return (
    <section
      id="heritage"
      ref={sectionRef}
      aria-labelledby="book-chronicle-heading"
      className="py-section bg-[#F4F5F3] border-t border-[#E2E5E3]"
    >
      <div className="editorial-container space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0F6E66]" strokeWidth={1.5} aria-hidden="true" />
              <span className="eyebrow-label">Institutional folio</span>
            </div>
            <SplitTextReveal
              id="book-chronicle-heading"
              text="Chronicle and evolution"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.06]"
            />
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <span className="mono-index text-xs text-[#626E6B] mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0 || isTurning}
              aria-label="Previous folio chapter"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E5E3] bg-white text-[#111817] hover:bg-[#EAECE8] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === chapters.length - 1 || isTurning}
              aria-label="Next folio chapter"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Connected Horizontal Chapter Timeline Rail */}
        <div
          role="tablist"
          aria-label="Folio chapters"
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2E5E3] rounded-xl overflow-hidden bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E5E3]"
        >
          {chapters.map((ch, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={ch.chapter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(i)}
                className={`text-left px-4 py-3.5 transition-colors border-t-2 ${
                  isActive
                    ? 'bg-[#E6F2F0]/70 border-t-[#0F6E66] text-[#111817]'
                    : 'bg-white border-t-transparent text-[#626E6B] hover:bg-[#F4F5F3]'
                }`}
              >
                <span className="mono-index text-[11px] text-[#0F6E66] block">
                  {ch.chapter}
                </span>
                <span className="text-xs font-medium text-[#111817] line-clamp-1 mt-0.5 block">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="book-perspective">
          <div
            ref={spreadRef}
            className="book-leaf grid grid-cols-1 lg:grid-cols-12 border border-[#E2E5E3] rounded-2xl bg-white shadow-editorial overflow-hidden"
          >
            {/* Photographic Plate (Right Leaf on Desktop, Top on Mobile) */}
            <div className="lg:order-2 lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[#0E1615]">
              <img
                src={current.image.src}
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0E1615]/25 to-transparent hidden lg:block"
              />
            </div>

            {/* Editorial Text Leaf */}
            <div className="lg:order-1 lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-[#E2E5E3] bg-white">
              <div className="space-y-4">
                <span className="mono-index text-xs text-[#0F6E66] block">
                  {current.chapter} · {current.period}
                </span>
                <h3 className="text-2xl sm:text-4xl font-serif font-normal text-[#111817] leading-[1.12]">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#3F4A48]">
                  {current.summary}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2E5E3] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#626E6B]">{current.statusNote}</p>
                <span className="mono-index text-[11px] text-[#0F6E66]">
                  Folio 0{activeIndex + 1}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
