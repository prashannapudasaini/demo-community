import { useLayoutEffect, useRef } from 'react';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

export function EditorialImage({
  media,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
  reveal = true,
  parallax = false,
  scaleScrub = true,
  showCaption = false,
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useLayoutEffect(() => {
    if (!reveal && !parallax && !scaleScrub) return undefined;
    return createScopedAnimation(containerRef, ({ gsap, reduced }) => {
      if (reduced) return;

      if (reveal) {
        gsap.fromTo(
          containerRef.current,
          {
            clipPath: 'inset(12% 4% 12% 4%)',
            opacity: 0.72,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.25,
            ease: MOTION.easeSilk,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      if ((parallax || scaleScrub) && imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.12, yPercent: parallax ? -4 : 0 },
          {
            scale: 1.0,
            yPercent: parallax ? 4 : 0,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    });
  }, [reveal, parallax, scaleScrub]);

  if (!media) return null;

  return (
    <figure className={`group ${className}`}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-surface-sky ${aspectClass}`}
      >
        <img
          ref={imgRef}
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
          className={`w-full h-full object-cover will-change-transform transition-transform duration-1000 ease-silk group-hover:scale-[1.03] ${imgClassName}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-azure-royal/25 via-transparent to-transparent opacity-60"
        />
      </div>
      {showCaption && media.caption && (
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft">
          <span>{media.caption}</span>
          {media.imageSource === 'illustrative-concept' && (
            <span className="shrink-0 uppercase tracking-[0.14em] text-[10px] text-azure">
              Illustrative Visual
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
