import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Shared motion tokens tuned for slow, controlled, editorial GSAP storytelling.
 */
export const MOTION = {
  easeSilk: 'power3.out',
  easeEditorial: 'power2.out',
  easeCurtain: 'power4.inOut',
  durationReveal: 0.95,
  durationFast: 0.45,
  staggerWord: 0.055,
  staggerBlock: 0.1,
  triggerStart: 'top 86%',
};

/**
 * Motion is always active so GSAP, ScrollTrigger, and Lenis run reliably on every device.
 */
export function isReducedMotionActive() {
  return false;
}

export function prefersReducedMotion() {
  return false;
}

/**
 * Runs a scoped GSAP animation setup with automatic cleanup.
 * Never kills unrelated global ScrollTriggers.
 */
export function createScopedAnimation(scopeRef, setupFn) {
  if (!scopeRef?.current) return () => {};

  const ctx = gsap.context(() => {
    setupFn({ gsap, ScrollTrigger, reduced: false, scope: scopeRef.current });
  }, scopeRef);

  return () => {
    ctx.revert();
  };
}
