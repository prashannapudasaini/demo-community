import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '../../components/EditorialImage';
import { SplitTextReveal } from '../../components/SplitTextReveal';
import { createScopedAnimation, MOTION } from '../../animations/gsapConfig';

/**
 * News & Architectural Journal Spread on White (#FFFFFF).
 */
export function NewsPreviewSection({ articles }) {
  const sectionRef = useRef(null);
  const [lead, ...rest] = articles;

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.news-row',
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
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="news-preview-heading"
      className="py-section bg-white border-t border-[#E2E5E3]"
    >
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E5E3] mb-8">
          <div className="space-y-2">
            <span className="eyebrow-label block">News and journal</span>
            <SplitTextReveal
              id="news-preview-heading"
              text="Dispatches and perspectives"
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817]"
            />
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111817] hover:text-[#0F6E66] link-underline self-start sm:self-auto transition-colors"
          >
            <span>All journal dispatches</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {lead && (
            <article className="lg:col-span-7 news-row group">
              <Link to={`/news/${lead.slug}`} className="block space-y-4">
                <EditorialImage
                  media={lead.image}
                  aspectClass="aspect-[16/10]"
                  className="rounded-xl border border-[#E2E5E3]"
                />
                <div className="flex items-center gap-2 text-xs text-[#0F6E66] font-medium">
                  <span>{lead.category}</span>
                  <span className="text-[#626E6B]">· {lead.readTime}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#111817] leading-tight group-hover:text-[#0F6E66] transition-colors">
                  {lead.title}
                </h3>
                <p className="text-sm text-[#3F4A48] leading-relaxed max-w-2xl">
                  {lead.excerpt}
                </p>
              </Link>
            </article>
          )}

          <div className="lg:col-span-5 divide-y divide-[#E2E5E3] border-t lg:border-t-0 border-[#E2E5E3]">
            {rest.slice(0, 3).map((article) => (
              <article key={article.slug} className="news-row py-4 first:pt-0 last:pb-0">
                <Link
                  to={`/news/${article.slug}`}
                  className="group grid grid-cols-12 gap-4 items-center py-2 rounded-lg transition-colors"
                >
                  <div className="col-span-4 aspect-[16/10] overflow-hidden rounded-lg bg-[#F4F5F3] border border-[#E2E5E3]">
                    <img
                      src={article.image.src}
                      alt={article.image.alt}
                      width={article.image.width}
                      height={article.image.height}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-silk group-hover:scale-105"
                    />
                  </div>
                  <div className="col-span-7 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#626E6B]">
                      <span className="text-[#0F6E66] font-medium">{article.category}</span>
                      <span>· {article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-serif font-normal text-[#111817] group-hover:text-[#0F6E66] transition-colors leading-snug">
                      {article.title}
                    </h3>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <ArrowUpRight
                      className="w-4 h-4 text-[#626E6B] group-hover:text-[#0F6E66] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
