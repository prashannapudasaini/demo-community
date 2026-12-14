import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found — AURORA GROUP', 'The requested monograph or route does not exist.');

  return (
    <section className="min-h-[75vh] bg-surface-white flex items-center py-32">
      <div className="editorial-container text-center max-w-2xl mx-auto space-y-6">
        <span className="font-serif text-7xl text-azure block leading-none">
          404
        </span>
        <h1 className="text-4xl sm:text-5xl font-serif font-normal text-ink">
          Archive Entry Not Found
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          The page or community slug you requested does not match an active directory entry. Return to the main headquarters or browse all fourteen communities.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full btn-glacier-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="w-4 h-4 text-azure-border" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/communities"
            className="inline-flex items-center gap-2 rounded-full border border-azure bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:bg-surface-ice transition-colors"
          >
            <span>Browse 14 Communities</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
