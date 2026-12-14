import { useLayoutEffect, useRef } from 'react';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

/**
 * Word-by-word / line-mask GSAP text reveal.
 * Preserves full accessible text via aria-label on the heading/container element.
 */
export function SplitTextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  italicLastWords = 0,
  accentClassName = 'text-azure',
  immediate = false,
  delay = 0,
  stagger = MOTION.staggerWord,
  id,
}) {
  const ref = useRef(null);
  const words = text.split(' ');
  const splitIdx = italicLastWords > 0 ? Math.max(0, words.length - italicLastWords) : words.length;

  useLayoutEffect(() => {
    return createScopedAnimation(ref, ({ gsap, reduced }) => {
      if (reduced) return;
      const targets = ref.current.querySelectorAll('.split-word-inner');
      if (!targets.length) return;

      const animVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger,
        delay,
        ease: MOTION.easeSilk,
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(targets, { yPercent: 112, opacity: 0 }, animVars);
    });
  }, [immediate, delay, stagger, text]);

  return (
    <Tag ref={ref} id={id} aria-label={text} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.06em]"
        >
          <span
            className={`split-word-inner inline-block will-change-transform ${
              idx >= splitIdx ? accentClassName : ''
            }`}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
