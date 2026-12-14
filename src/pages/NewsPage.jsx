import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { NEWS_ARTICLES } from '../data/news';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

export default function NewsPage() {
  useDocumentTitle(
    'News & Architectural Journal — AURORA GROUP',
    'Featured dispatches, community announcements, infrastructure updates, and editorial perspectives.'
  );

  const archiveRef = useRef(null);
  const categories = ['All', ...new Set(NEWS_ARTICLES.map((a) => a.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const featured = NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0];
  const filteredArticles = useMemo(() => {
    const pool = NEWS_ARTICLES.filter((a) => a.slug !== featured.slug);
    if (selectedCategory === 'All') return pool;
    return NEWS_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory, featured.slug]);

  useLayoutEffect(() => {
    return createScopedAnimation(archiveRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.journal-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
        }
      );
    });
  }, [selectedCategory]);

  return (
    <div>
      <PageHeader
        number="05"
        eyebrow="News & Insights"
        title="The AURORA Architectural Journal"
        subtitle="Dispatches on civic planning, ecological resilience, and infrastructure craft across our fourteen communities."
      />

      {/* Featured Lead Story */}
      <section className="py-section-sm bg-surface-white border-b editorial-hairline">
        <div className="editorial-container">
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <Link to={`/news/${featured.slug}`} className="block group">
                <EditorialImage
                  media={featured.image}
                  aspectClass="aspect-[16/10]"
                  priority
                />
              </Link>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow-label text-azure block">
                Featured · {featured.category}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-ink leading-[1.08]">
                <Link to={`/news/${featured.slug}`} className="hover:text-azure transition-colors">
                  {featured.title}
                </Link>
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-azure-border/50 text-xs text-ink-soft">
                <span>{featured.author}</span>
                <span>{featured.readTime}</span>
              </div>
              <Link
                to={`/news/${featured.slug}`}
                className="inline-flex items-center gap-2 rounded-full btn-glacier-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Read Lead Dispatch</span>
                <ArrowUpRight className="w-4 h-4 text-azure-border" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Category Filter + Broadsheet Archive */}
      <section ref={archiveRef} className="py-section bg-surface-ice">
        <div className="editorial-container space-y-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  selectedCategory === cat
                    ? 'btn-glacier-dark shadow-sm'
                    : 'bg-white border border-azure-border text-ink hover:bg-surface-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-azure-border/60 border-y border-azure-border/60">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="journal-item py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group"
              >
                <div className="lg:col-span-4">
                  <Link to={`/news/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-surface-sky">
                    <img
                      src={article.image.src}
                      alt={article.image.alt}
                      width={article.image.width}
                      height={article.image.height}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-silk group-hover:scale-105"
                    />
                  </Link>
                </div>
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-azure">
                    <span>{article.category}</span>
                    <span className="text-ink-soft">· {article.readTime}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-normal text-ink leading-snug group-hover:text-azure transition-colors">
                    <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    to={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-azure link-underline"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
