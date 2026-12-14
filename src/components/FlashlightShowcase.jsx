import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Eye, Sparkles, Sun } from 'lucide-react';
import { createScopedAnimation, gsap, MOTION, prefersReducedMotion } from '../animations/gsapConfig';
import { SplitTextReveal } from './SplitTextReveal';

/**
 * Signature Effect 2: Flashlight Mode
 * - Desktop: GSAP quickTo radial spotlight & warm champagne halo following the cursor.
 * - Mobile / Touch: Adaptive interactive Daylight Illumination slider for deliberate tactile exploration.
 */
export function FlashlightShowcase({ data }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const quickXRef = useRef(null);
  const quickYRef = useRef(null);
  const [fullReveal, setFullReveal] = useState(false);
  const [mobileExposure, setMobileExposure] = useState(48);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g, reduced }) => {
      if (reduced) return;
      g.fromTo(
        '.flash-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return undefined;

    quickXRef.current = gsap.quickTo(stage, '--fx', {
      duration: 0.42,
      ease: 'power3.out',
      unit: '%',
    });
    quickYRef.current = gsap.quickTo(stage, '--fy', {
      duration: 0.42,
      ease: 'power3.out',
      unit: '%',
    });

    return undefined;
  }, []);

  const handlePointerMove = (e) => {
    if (fullReveal || prefersReducedMotion()) return;
    const stage = stageRef.current;
    if (!stage || !quickXRef.current || !quickYRef.current) return;
    const rect = stage.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    quickXRef.current(xPct);
    quickYRef.current(yPct);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="flashlight-heading"
      className="relative bg-glacier-dark text-white py-section overflow-hidden"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flash-item flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#7DD3C8]" aria-hidden="true" />
              <span className="eyebrow-label text-[#7DD3C8]">{data.eyebrow}</span>
            </div>

            <SplitTextReveal
              id="flashlight-heading"
              text={data.title}
              accentClassName="text-[#7DD3C8]"
              className="text-4xl sm:text-5xl lg:text-[3.35rem] font-serif font-normal leading-[1.05] text-white"
            />

            <p className="flash-item text-sm sm:text-base leading-relaxed text-[#E4ECEA]">
              {data.description}
            </p>

            <ul className="flash-item space-y-2 pt-3 border-t border-[#D5DFDC]/25">
              {data.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-xs sm:text-sm text-[#D5DFDC]"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#7DD3C8] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Desktop Button */}
            <div className="flash-item pt-2 hidden lg:block">
              <button
                type="button"
                onClick={() => setFullReveal((prev) => !prev)}
                className="inline-flex items-center gap-2.5 rounded-full border border-azure-border/55 btn-glacier-dark px-5 py-2.5 text-xs uppercase tracking-[0.18em]"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{fullReveal ? 'Return to Beam Focus' : 'Reveal Full Colonnade'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flash-item space-y-4">
            {/* Desktop interactive cursor stage */}
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              className="hidden lg:block flashlight-surface relative aspect-[16/10] w-full overflow-hidden border border-azure-border/35 bg-azure-royal cursor-crosshair select-none"
            >
              <img
                src={data.image.src}
                alt={data.image.alt}
                width={data.image.width}
                height={data.image.height}
                loading="lazy"
                className="w-full h-full object-cover opacity-15 grayscale contrast-125"
              />
              <img
                src={data.image.src}
                alt=""
                aria-hidden="true"
                width={data.image.width}
                height={data.image.height}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  fullReveal ? 'opacity-100' : 'flashlight-mask opacity-100'
                }`}
              />
              {!fullReveal && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flashlight-halo"
                />
              )}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#E4ECEA]">
                <span className="liquid-glass-dark px-3.5 py-1.5 rounded-full">
                  {fullReveal ? 'Full Illumination Active' : 'Move Cursor to Illuminate'}
                </span>
              </div>
            </div>

            {/* Mobile / Tablet adaptive daylight exposure stage */}
            <div className="lg:hidden space-y-3">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-azure-border/35 bg-azure-royal">
                <img
                  src={data.image.src}
                  alt={data.image.alt}
                  width={data.image.width}
                  height={data.image.height}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-15 grayscale contrast-125"
                />
                <img
                  src={data.image.src}
                  alt=""
                  aria-hidden="true"
                  width={data.image.width}
                  height={data.image.height}
                  loading="lazy"
                  style={{ opacity: mobileExposure / 100 }}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-150"
                />
              </div>

              <div className="liquid-glass-dark rounded-xl px-4 py-3 flex items-center gap-4">
                <Sun className="w-4 h-4 text-azure-bright shrink-0" aria-hidden="true" />
                <label htmlFor="mobile-illumination" className="sr-only">
                  Adjust stone colonnade illumination
                </label>
                <input
                  id="mobile-illumination"
                  type="range"
                  min={15}
                  max={100}
                  value={mobileExposure}
                  onChange={(e) => setMobileExposure(Number(e.target.value))}
                  className="w-full accent-[#0F6E66] cursor-pointer"
                />
                <span className="text-[11px] font-medium tabular-nums text-azure-bright shrink-0 w-10 text-right">
                  {mobileExposure}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
