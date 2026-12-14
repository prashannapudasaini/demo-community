import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, isReducedMotionActive, MOTION } from '../animations/gsapConfig';

/**
 * Silk Page Effect:
 * Dual-layer champagne & ivory silk curtain wipe on route navigation.
 * Skips the curtain on initial page load so the Hero entrance plays unobstructed.
 */
export function SilkPageTransition({ children }) {
  const { pathname, hash } = useLocation();
  const veilPrimaryRef = useRef(null);
  const veilGoldRef = useRef(null);
  const contentRef = useRef(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (hash) {
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: isReducedMotionActive() ? 'auto' : 'smooth' });
        }, 80);
      }
    } else if (window.__auroraLenis) {
      window.__auroraLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    if (isInitialMount.current) {
      isInitialMount.current = false;
      const t = setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => clearTimeout(t);
    }

    if (isReducedMotionActive()) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (veilPrimaryRef.current && veilGoldRef.current) {
        tl.fromTo(
          veilGoldRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 0.92 },
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            autoAlpha: 0,
            duration: 0.72,
            ease: MOTION.easeCurtain,
          },
          0
        ).fromTo(
          veilPrimaryRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 0.98 },
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            autoAlpha: 0,
            duration: 0.62,
            ease: MOTION.easeCurtain,
          },
          0.08
        );
      }

      if (contentRef.current) {
        tl.fromTo(
          contentRef.current,
          { opacity: 0.72, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: MOTION.easeSilk,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }
    });

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 240);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname, hash]);

  return (
    <div className="relative">
      <div
        ref={veilGoldRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-azure-bright/20 opacity-0"
      />
      <div
        ref={veilPrimaryRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-surface-ice opacity-0"
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
