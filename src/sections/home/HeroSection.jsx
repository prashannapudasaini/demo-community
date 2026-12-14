import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { MEDIA } from '../../data/media';
import { gsap, MOTION } from '../../animations/gsapConfig';

/**
 * Full-Viewport Architectural Scene Hero
 * - Opens immediately into the sunlit travertine & water pavilion scene (no glass shutter).
 * - Single orchestrated GSAP entrance on initial mount.
 * - Bottom edge-anchored architectural dock cycles across the flagship pavilion and key projects.
 */
export function HeroSection({ hero, projects = [] }) {
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const slides = useMemo(() => {
    const flagshipLead = {
      id: 'headquarters-pavilion',
      code: 'HQ · 00',
      category: 'Institutional Pavilion',
      title: 'Travertine Headquarters & Horizon Basin',
      location: 'Mediterranean Masterplan Core',
      summary: hero.subheadline,
      linkPath: '/communities',
      linkLabel: 'Explore directory',
      image: hero.image || MEDIA.heroPavilion,
    };

    const projectSlides = projects.slice(0, 5).map((proj) => ({
      id: proj.id,
      code: proj.code,
      category: proj.category,
      title: proj.title,
      location: proj.location,
      summary: proj.summary,
      linkPath: `/communities/${proj.communitySlug}`,
      linkLabel: 'Inspect district',
      image: proj.image,
    }));

    return [flagshipLead, ...projectSlides];
  }, [hero, projects]);

  const activeSlide = slides[activeSlideIdx] || slides[0];

  // Single orchestrated entrance sequence on mount
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.06 },
          { scale: 1, duration: 1.4, ease: MOTION.easeSilk, clearProps: 'transform' }
        );
      }
      gsap.fromTo(
        '.hero-stagger',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          clearProps: 'transform,opacity',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Gentle transition when switching bottom dock project plates
  useEffect(() => {
    if (!bgImgRef.current) return undefined;
    const tween = gsap.fromTo(
      bgImgRef.current,
      { scale: 1.035, opacity: 0.72 },
      { scale: 1, opacity: 1, duration: 0.8, ease: MOTION.easeSilk }
    );
    return () => tween.kill();
  }, [activeSlideIdx]);

  const handleSelectSlide = (nextIdx) => {
    if (!slides.length) return;
    const wrapped = (nextIdx + slides.length) % slides.length;
    setActiveSlideIdx(wrapped);
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative min-h-[92svh] lg:min-h-[100svh] lg:max-h-[960px] flex flex-col justify-between overflow-hidden bg-[#0E1615] text-white"
    >
      {/* Full-Bleed Architectural Photograph */}
      <div className="absolute inset-0">
        <img
          ref={bgImgRef}
          key={activeSlide.image.src}
          src={activeSlide.image.src}
          alt={activeSlide.image.alt}
          width={activeSlide.image.width}
          height={activeSlide.image.height}
          loading="eager"
          className="w-full h-full object-cover"
        />
        {/* Calibrated Neutral Obsidian Scrim preserving sunlit center while ensuring WCAG contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,22,21,0.68) 0%, rgba(14,22,21,0.22) 44%, rgba(14,22,21,0.88) 100%)',
          }}
        />
      </div>

      {/* Upper Architectural Editorial Copy */}
      <div className="relative z-10 editorial-container pt-28 sm:pt-32 lg:pt-36 pb-10 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-5">
          <div className="hero-stagger flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#D4A96A]" aria-hidden="true" />
            <span className="text-[13px] font-medium text-[#D4A96A]">
              International infrastructure and community architecture
            </span>
          </div>

          <h1
            id="hero-heading"
            className="hero-stagger font-serif font-normal text-[2.65rem] sm:text-6xl lg:text-[4.85rem] leading-[1.02] tracking-[-0.025em] text-white"
          >
            {hero.headlineLine1} {hero.headlineLine2.toLowerCase()}
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-[#E4ECEA] max-w-xl leading-relaxed">
            {hero.subheadline}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={hero.primaryCta.path}
              className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0E1615] hover:bg-[#EAECE8] px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>Explore 14 communities</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link
              to={hero.secondaryCta.path}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>View projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Edge-Anchored Architectural Portfolio Dock */}
      <div className="relative z-10 border-t border-white/15 bg-[#0E1615]/68 backdrop-blur-md">
        <div className="editorial-container py-4 sm:py-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Active Scene Meta + Direct Link */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="mono-index text-xs text-[#7DD3C8]">
                  {String(activeSlideIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <span className="text-xs text-[#9AA8A4]" aria-hidden="true">·</span>
                <span className="text-xs text-[#D4A96A] font-medium truncate">
                  {activeSlide.category}
                </span>
              </div>

              <div className="min-w-0">
                <p className="font-serif text-lg sm:text-xl text-white leading-snug truncate">
                  {activeSlide.title}
                </p>
                <p className="text-xs text-[#D5DFDC] flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#7DD3C8] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="truncate">{activeSlide.location}</span>
                </p>
              </div>
            </div>

            {/* Scene Selector Strip + Controls */}
            <div className="flex items-center justify-between lg:justify-end gap-3">
              {/* Desktop Horizontal Plate Tabs */}
              <div
                role="tablist"
                aria-label="Featured architectural plates"
                className="hidden xl:flex items-center gap-1"
              >
                {slides.map((s, idx) => {
                  const isActive = idx === activeSlideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectSlide(idx)}
                      className={`px-3 py-2 text-left rounded-md transition-colors border-t-2 ${
                        isActive
                          ? 'border-[#7DD3C8] bg-white/10 text-white'
                          : 'border-transparent text-[#9AA8A4] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className="mono-index text-[11px] block">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={activeSlide.linkPath}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white hover:text-[#0E1615] px-3.5 py-2 text-xs font-medium text-white transition-colors"
                >
                  <span>{activeSlide.linkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleSelectSlide(activeSlideIdx - 1)}
                  aria-label="Previous scene"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-white/25 text-white hover:bg-white/15 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectSlide(activeSlideIdx + 1)}
                  aria-label="Next scene"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-white/25 text-white hover:bg-white/15 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
