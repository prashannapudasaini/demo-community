import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getArticleBySlug, NEWS_ARTICLES } from '../data/news';
import { EditorialImage } from '../components/EditorialImage';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  useDocumentTitle(
    article ? `${article.title} — AURORA Journal` : 'Dispatch Not Found — AURORA GROUP',
    article ? article.excerpt : 'Requested journal dispatch was not found.'
  );

  if (!article) {
    return <NotFoundPage />;
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="bg-surface-white">
      <header className="bg-surface-ice pt-24 sm:pt-32 pb-10 border-b editorial-hairline">
        <div className="editorial-container max-w-4xl space-y-5">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted hover:text-azure"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>

          <span className="eyebrow-label text-azure block">{article.category}</span>

          <SplitTextReveal
            as="h1"
            immediate
            text={article.title}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-ink leading-[1.06]"
          />

          <div className="flex flex-wrap items-center gap-5 text-xs text-ink-soft pt-2">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.dateLabel}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </header>

      <div className="editorial-container max-w-5xl py-10">
        <EditorialImage
          media={article.image}
          aspectClass="aspect-[16/9]"
          priority
          showCaption
        />
      </div>

      <div className="editorial-container max-w-3xl pb-16 space-y-6">
        <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
          {article.excerpt}
        </p>
        <div className="h-px bg-azure-border/60 my-6" />
        {article.body.map((paragraph, idx) => (
          <p key={idx} className="text-base sm:text-lg text-ink-muted leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      <section className="py-section bg-surface-ice border-t editorial-hairline">
        <div className="editorial-container space-y-8">
          <span className="eyebrow-label block">Continue Reading</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}`}
                className="group bg-white border border-azure-border/70 p-6 space-y-3 hover:border-azure transition-colors shadow-editorial"
              >
                <span className="text-[11px] uppercase tracking-[0.14em] text-azure">
                  {item.category}
                </span>
                <h2 className="text-2xl font-serif text-ink group-hover:text-azure transition-colors leading-snug">
                  {item.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-azure pt-2">
                  <span>Open Dispatch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
