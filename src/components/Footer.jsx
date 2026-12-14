import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { FOOTER_GROUPS } from '../data/navigation';
import { siteConfig } from '../config/siteConfig';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

export function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    return createScopedAnimation(footerRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.footer-reveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-wordmark',
        { yPercent: 20, opacity: 0 },
        {
          yPercent: 0,
          opacity: 0.06,
          duration: 1.0,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, []);

  const scrollToTop = () => {
    if (window.__auroraLenis) {
      window.__auroraLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0E1615] text-white border-t border-white/10 pt-14 pb-24 lg:pb-8"
    >
      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          <div className="lg:col-span-5 space-y-4 footer-reveal">
            <BrandMark tone="light" />
            <p className="text-sm text-[#D5DFDC] max-w-md leading-relaxed">
              {siteConfig.brandTagline}. Unifying fourteen masterplanned communities, national infrastructure corridors, and ecological stewardship.
            </p>
            <p className="text-xs text-[#9AA8A4] max-w-md leading-relaxed border-l border-[#D4A96A]/60 pl-3.5">
              {siteConfig.dataVerificationNotice}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 footer-reveal">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="space-y-3">
                <h3 className="font-sans text-[13px] font-medium text-[#D4A96A]">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-[#E4ECEA] hover:text-[#7DD3C8] link-underline transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 footer-reveal">
          <p className="text-xs text-[#9AA8A4]">
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#162220] hover:bg-[#0F6E66] hover:border-[#0F6E66] text-white px-4 py-2 text-xs font-medium transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-wordmark pointer-events-none select-none font-serif text-[16vw] lg:text-[13vw] leading-none text-white text-center tracking-[0.06em] -mb-6 lg:-mb-8 pt-4 opacity-0"
      >
        AURORA
      </div>
    </footer>
  );
}
