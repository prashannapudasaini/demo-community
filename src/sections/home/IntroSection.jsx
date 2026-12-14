import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { createScopedAnimation, MOTION } from '../../animations/gsapConfig';

const MANDATE_LEDGER = [
  {
    code: '01',
    title: 'Fourteen masterplanned districts',
    note: 'Coastlines, wetlands, educational quarters, and regional corridors conceived under one shared civic charter.',
  },
  {
    code: '02',
    title: 'Generational time horizon',
    note: 'Civil geometry and architectural massing engineered to mature over decades rather than development cycles.',
  },
  {
    code: '03',
    title: 'Unified civic backbone',
    note: 'Schools, clinics, stormwater hydrology, and clean energy integrated directly with neighborhood form.',
  },
];

/**
 * 01 · Our Story
 * Quiet editorial composition on Mineral Limestone (#F4F5F3):
 * - Left 4-col editorial anchor + narrative lead + full-chronicle link.
 * - Right 8-col scrubbed word-by-word Newsreader manifesto.
 * - Bottom 3-column hairline institutional ledger (no boxy white cards).
 */
export function IntroSection({ intro }) {
  const sectionRef = useRef(null);
  const words = intro.storyStatement.split(' ');

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g }) => {
      const wordEls = sectionRef.current.querySelectorAll('.story-follow-word');
      if (wordEls.length) {
        g.fromTo(
          wordEls,
          { opacity: 0.24 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: '.story-statement-block',
              start: 'top 84%',
              end: 'bottom 52%',
              scrub: 0.4,
            },
          }
        );
      }

      g.fromTo(
        '.story-sub-reveal',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.story-sub-reveal',
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      aria-labelledby="intro-heading"
      className="bg-[#F4F5F3] py-section border-b border-[#E2E5E3]"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Anchor */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="mono-index text-xs text-[#0F6E66]">{intro.sectionNumber}</span>
              <span className="h-px w-6 bg-[#C8CECB]" aria-hidden="true" />
              <h2 id="intro-heading" className="eyebrow-label">
                {intro.title}
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#3F4A48] leading-relaxed">
              {intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#111817] hover:text-[#0F6E66] transition-colors"
              >
                <span className="link-underline">Explore the full chronicle</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Manifesto (Scrubbed Word Illumination, Uniform Ink) */}
          <div className="lg:col-span-8">
            <p
              aria-label={intro.storyStatement}
              className="story-statement-block font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.22] tracking-[-0.015em] text-[#111817]"
            >
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  aria-hidden="true"
                  className="story-follow-word inline-block mr-[0.24em]"
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Hairline 3-Column Institutional Mandate Ledger */}
        <div className="story-sub-reveal grid grid-cols-1 md:grid-cols-3 border-t border-[#E2E5E3] pt-8 gap-8 md:gap-0 md:divide-x md:divide-[#E2E5E3]">
          {MANDATE_LEDGER.map((item, idx) => (
            <div
              key={item.code}
              className={`space-y-2 ${idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}`}
            >
              <span className="mono-index text-xs text-[#0F6E66] block">{item.code}</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#111817] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#3F4A48] leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
