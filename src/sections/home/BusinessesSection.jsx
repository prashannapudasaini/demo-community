import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { createScopedAnimation, gsap, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';

/**
 * 02 · Business Verticals — Kinetic Architectural Blade Wall
 * - Desktop (>= lg): 7 side-by-side expanding architectural blades. Activating a blade
 *   triggers smooth flex-grow expansion, staggered GSAP content reveal, and subtle pointer parallax.
 * - Mobile (< lg): Interactive numbered vertical selector chips + responsive dossier card.
 */
export function BusinessesSection({ businesses }) {
  const sectionRef = useRef(null);
  const contentAnimRef = useRef(null);
  const activePhotoRef = useRef(null);
  const quickPx = useRef(null);
  const quickPy = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g }) => {
      g.fromTo(
        '.biz-header-reveal',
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

      g.fromTo(
        '.kinetic-blade',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.kinetic-blade-wall',
            start: 'top 85%',
            once: true,
          },
        }
      );
    });
  }, []);

  // Setup GSAP staggered reveal + pointer parallax on currently active blade
  useEffect(() => {
    if (contentAnimRef.current) {
      const children = contentAnimRef.current.querySelectorAll('.blade-stagger');
      if (children.length) {
        gsap.fromTo(
          children,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.055, ease: MOTION.easeSilk }
        );
      }
    }

    if (activePhotoRef.current) {
      gsap.fromTo(
        activePhotoRef.current,
        { scale: 1.09 },
        { scale: 1.03, duration: 0.85, ease: MOTION.easeSilk }
      );
      quickPx.current = gsap.quickTo(activePhotoRef.current, 'x', {
        duration: 0.55,
        ease: 'power3.out',
      });
      quickPy.current = gsap.quickTo(activePhotoRef.current, 'y', {
        duration: 0.55,
        ease: 'power3.out',
      });
    }
  }, [activeIdx]);

  const handleBladePointerMove = (e, isActive) => {
    if (!isActive || !quickPx.current || !quickPy.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    quickPx.current(nx);
    quickPy.current(ny);
  };

  const resetParallax = () => {
    if (quickPx.current) quickPx.current(0);
    if (quickPy.current) quickPy.current(0);
  };

  const activeBiz = businesses[activeIdx] || businesses[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="businesses-heading"
      className="py-section bg-white border-b border-[#E2E5E3]"
    >
      <div className="editorial-container">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2E5E3]">
          <div className="space-y-2 max-w-2xl">
            <div className="biz-header-reveal flex items-center gap-3">
              <span className="mono-index text-xs text-[#0F6E66]">02</span>
              <span className="h-px w-6 bg-[#C8CECB]" aria-hidden="true" />
              <span className="eyebrow-label">Business verticals</span>
            </div>
            <SplitTextReveal
              id="businesses-heading"
              text="Seven operating divisions across infrastructure"
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-serif font-normal text-[#111817] leading-[1.08]"
            />
          </div>

          <div className="biz-header-reveal flex flex-wrap items-center gap-4 self-start lg:self-auto">
            <span className="mono-index text-xs text-[#626E6B]">
              {activeBiz.number} / 0{businesses.length}
            </span>
            <Link
              to="/verticals"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2.5 text-xs font-medium transition-colors"
            >
              <span>Explore verticals page</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* DESKTOP: Kinetic Expanding Architectural Blade Wall (>= lg) */}
        <div
          className="kinetic-blade-wall hidden lg:flex items-stretch gap-2.5 h-[540px]"
          onMouseLeave={resetParallax}
        >
          {businesses.map((biz, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={biz.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onPointerMove={(e) => handleBladePointerMove(e, isActive)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={`${biz.number} ${biz.title}: ${biz.category}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={`kinetic-blade relative overflow-hidden rounded-xl border cursor-pointer transition-[flex-grow,border-color] duration-700 ease-silk min-w-0 ${
                  isActive
                    ? 'flex-[4.6] border-[#0E1615] bg-[#0E1615] shadow-editorial'
                    : 'flex-[0.65] hover:flex-[0.85] border-[#E2E5E3] bg-[#0E1615]'
                }`}
              >
                {/* Blade Photography Layer */}
                <img
                  ref={isActive ? activePhotoRef : undefined}
                  src={biz.image.src}
                  alt={biz.image.alt}
                  width={biz.image.width}
                  height={biz.image.height}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover will-change-transform transition-all duration-700 ${
                    isActive
                      ? 'scale-[1.03] opacity-100 saturate-100'
                      : 'scale-105 opacity-45 grayscale-[55%] hover:opacity-70 hover:grayscale-[20%]'
                  }`}
                />

                {/* Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: isActive
                      ? 'linear-gradient(180deg, rgba(14,22,21,0.38) 0%, rgba(14,22,21,0.18) 38%, rgba(14,22,21,0.92) 100%)'
                      : 'linear-gradient(180deg, rgba(14,22,21,0.70) 0%, rgba(14,22,21,0.50) 50%, rgba(14,22,21,0.90) 100%)',
                  }}
                />

                {/* Top Index Bar */}
                <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                  <span
                    className={`mono-index text-xs font-medium ${
                      isActive ? 'text-[#7DD3C8]' : 'text-[#D4A96A]'
                    }`}
                  >
                    {biz.number}
                  </span>
                  {isActive && (
                    <span className="liquid-glass-dark rounded-md px-3 py-1 text-[11px] font-medium text-[#E4ECEA]">
                      {biz.category}
                    </span>
                  )}
                </div>

                {/* INACTIVE BLADE: Vertical Sculptural Spine Label */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center px-2">
                    <span className="[writing-mode:vertical-rl] rotate-180 font-serif text-lg text-white/95 tracking-wide whitespace-nowrap">
                      {biz.shortTitle}
                    </span>
                  </div>
                )}

                {/* ACTIVE BLADE: Staggered Kinetic Editorial Dossier */}
                {isActive && (
                  <div
                    ref={contentAnimRef}
                    className="absolute inset-x-0 bottom-0 z-10 p-7 xl:p-8 space-y-4"
                  >
                    <div className="space-y-2 max-w-xl">
                      <h3 className="blade-stagger font-serif text-3xl xl:text-4xl font-normal text-white leading-[1.08]">
                        {biz.title}
                      </h3>
                      <p className="blade-stagger text-sm text-[#E4ECEA] leading-relaxed">
                        {biz.tagline}
                      </p>
                    </div>

                    <div className="blade-stagger flex flex-wrap gap-1.5">
                      {biz.subsectors.map((sub) => (
                        <span
                          key={sub}
                          className="rounded-md border border-white/20 bg-white/10 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>

                    <div className="blade-stagger pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                      <Link
                        to={biz.route}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#EAECE8] text-[#0E1615] px-4 py-2 text-xs font-medium transition-colors"
                      >
                        <span>{biz.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>

                      <Link
                        to={biz.secondaryRoute}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7DD3C8] hover:text-white transition-colors"
                      >
                        <span>{biz.secondaryCtaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Scrollable Division Selector + Single Dossier Stage (< lg) */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Select business vertical mobile"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {businesses.map((biz, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={biz.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors ${
                    isSelected
                      ? 'bg-[#0E1615] border-[#0E1615] text-white'
                      : 'bg-[#F4F5F3] border-[#E2E5E3] text-[#111817]'
                  }`}
                >
                  <span className="mono-index mr-1.5 opacity-75">{biz.number}</span>
                  {biz.shortTitle}
                </button>
              );
            })}
          </div>

          <article className="border border-[#E2E5E3] rounded-xl overflow-hidden bg-white shadow-editorial">
            <div className="relative aspect-[16/10] bg-[#0E1615] overflow-hidden">
              <img
                src={activeBiz.image.src}
                alt={activeBiz.image.alt}
                width={activeBiz.image.width}
                height={activeBiz.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1615]/80 via-transparent to-transparent"
              />
              <span className="absolute top-3 left-3 liquid-glass-dark rounded-md px-3 py-1 font-mono text-[11px] text-[#7DD3C8]">
                {activeBiz.number} · {activeBiz.category}
              </span>
            </div>
            <div className="p-5 space-y-3">
              <h3 className="font-serif text-2xl text-[#111817]">{activeBiz.title}</h3>
              <p className="text-sm text-[#3F4A48] leading-relaxed">{activeBiz.tagline}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeBiz.subsectors.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-[#F4F5F3] border border-[#E2E5E3] px-2.5 py-1 text-[11px] font-medium text-[#3F4A48]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-2">
                <Link
                  to={activeBiz.route}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2.5 text-xs font-medium transition-colors"
                >
                  <span>{activeBiz.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
