import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Landmark,
  MapPin,
  Sprout,
} from 'lucide-react';
import { COMMUNITIES, getCommunityBySlug } from '../data/communities';
import { EditorialImage } from '../components/EditorialImage';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';

export default function CommunityDetailPage() {
  const { slug } = useParams();
  const community = getCommunityBySlug(slug);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    setSelectedGalleryIdx(0);
    return createScopedAnimation(pageRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.comm-detail-card',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.comm-detail-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, [slug]);

  useDocumentTitle(
    community
      ? `${community.indexLabel}: ${community.name} — AURORA GROUP`
      : 'Community Not Found — AURORA GROUP',
    community
      ? community.shortDescription
      : 'Requested community dossier could not be found.'
  );

  if (!community) {
    return <NotFoundPage />;
  }

  const currentIdx = COMMUNITIES.findIndex((c) => c.slug === community.slug);
  const prevComm = COMMUNITIES[(currentIdx - 1 + COMMUNITIES.length) % COMMUNITIES.length];
  const nextComm = COMMUNITIES[(currentIdx + 1) % COMMUNITIES.length];
  const relatedCommunities = community.relatedSlugs
    .map((s) => getCommunityBySlug(s))
    .filter(Boolean);

  const isEditorialSplitHero =
    community.layoutVariant === 'editorial-split' ||
    community.layoutVariant === 'monograph-asymmetric';

  return (
    <div ref={pageRef}>
      {/* 1. Community-Specific Cinematic Hero */}
      <section className="bg-surface-ice pt-24 sm:pt-32 pb-10 border-b editorial-hairline">
        <div className="editorial-container">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/communities"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted hover:text-azure transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All 14 Communities</span>
            </Link>
            <span className="eyebrow-label text-ink-soft">{community.indexLabel}</span>
          </div>

          {isEditorialSplitHero ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-5xl sm:text-6xl text-azure leading-none">
                    {community.number}
                  </span>
                  <span className="eyebrow-label text-azure">
                    {community.typology}
                  </span>
                </div>
                <SplitTextReveal
                  as="h1"
                  immediate
                  text={community.name}
                  className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-ink leading-[1.06]"
                />
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                  <span>{community.location}</span>
                </p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {community.shortDescription}
                </p>
              </div>
              <div className="lg:col-span-6">
                <EditorialImage
                  media={community.heroImage}
                  aspectClass="aspect-[4/3]"
                  priority
                  showCaption
                />
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="max-w-4xl space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-5xl sm:text-6xl text-azure leading-none">
                    {community.number}
                  </span>
                  <span className="eyebrow-label text-azure">
                    {community.typology}
                  </span>
                </div>
                <SplitTextReveal
                  as="h1"
                  immediate
                  text={community.name}
                  className="text-4xl sm:text-6xl lg:text-[4.25rem] font-serif font-normal text-ink leading-[1.03]"
                />
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                  <span>{community.location}</span>
                </p>
              </div>
              <EditorialImage
                media={community.heroImage}
                aspectClass="aspect-[16/9] sm:aspect-[21/9]"
                priority
                showCaption
              />
            </div>
          )}
        </div>
      </section>

      {/* 2 & 3. Introduction, Location & Key Highlights */}
      <section className="py-section bg-surface-white border-b editorial-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <span className="eyebrow-label block">01 · Introduction & Spatial Overview</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-ink">
              Spatial Mandate & Civic Composition
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              {community.fullDescription.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* 4. History & Development Slot */}
            <div className="mt-6 p-6 bg-surface-ice border border-azure-border space-y-2.5 rounded-xl">
              <span className="eyebrow-label flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                <span>History & Phased Development</span>
              </span>
              <p className="text-sm text-ink-muted leading-relaxed">
                Site acquisition dates, masterplan approval timelines, and phasing milestones for {community.name} will populate here upon integration of the verified regional archive.
              </p>
            </div>
          </div>

          {/* 10. Highlights & Fact Verification Panel */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 bg-white border border-azure-border space-y-5 rounded-xl shadow-editorial">
              <span className="eyebrow-label block">Dossier Summary</span>
              <dl className="divide-y divide-azure-border/50">
                {community.highlights.map((h) => (
                  <div key={h.label} className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-xs uppercase tracking-[0.12em] text-ink-soft">
                      {h.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink text-right">
                      {h.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-4 border-t border-azure-border/50 space-y-3">
                <span className="eyebrow-label block">Archive Status</span>
                {community.verifiedFacts.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-ink-muted">
                    {item.verified ? (
                      <CheckCircle2 className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Clock className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{item.fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 5, 6, 7, 8. Infrastructure, Important Projects, Facilities & Initiatives */}
      <section className="py-section bg-surface-ice border-b editorial-hairline">
        <div className="editorial-container comm-detail-grid grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="comm-detail-card p-6 sm:p-8 bg-white border border-azure-border space-y-4 rounded-xl">
            <span className="eyebrow-label flex items-center gap-2">
              <Building2 className="w-4 h-4 text-azure" aria-hidden="true" />
              <span>02 · Major Infrastructure</span>
            </span>
            <h3 className="text-2xl font-serif text-ink">
              Backbone Engineering & Utilities
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              {community.infrastructure.map((inf) => (
                <li key={inf} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                  <span>{inf}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="comm-detail-card p-6 sm:p-8 bg-white border border-azure-border space-y-4 rounded-xl">
            <span className="eyebrow-label flex items-center gap-2">
              <Landmark className="w-4 h-4 text-azure" aria-hidden="true" />
              <span>03 · Facilities & Amenities</span>
            </span>
            <h3 className="text-2xl font-serif text-ink">
              Education, Care & Public Commons
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              {community.facilities.map((fac) => (
                <li key={fac} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                  <span>{fac}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="comm-detail-card p-6 sm:p-8 bg-white border border-azure-border space-y-4 rounded-xl">
            <span className="eyebrow-label block">04 · Important Projects</span>
            <h3 className="text-2xl font-serif text-ink">Key Precinct Commissions</h3>
            <div className="space-y-4">
              {community.projects.map((proj) => (
                <div key={proj.title} className="pt-3 border-t border-azure-border/45 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-xl text-ink">{proj.title}</h4>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-azure">
                      {proj.status}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted mt-1">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="comm-detail-card p-6 sm:p-8 bg-white border border-azure-border space-y-4 rounded-xl">
            <span className="eyebrow-label flex items-center gap-2">
              <Sprout className="w-4 h-4 text-azure" aria-hidden="true" />
              <span>05 · Community & Ecological Initiatives</span>
            </span>
            <h3 className="text-2xl font-serif text-ink">Stewardship Programs</h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              {community.initiatives.map((init) => (
                <li key={init} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                  <span>{init}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Interactive Architectural Image Gallery */}
      <section className="py-section bg-surface-white border-b editorial-hairline">
        <div className="editorial-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="eyebrow-label block">06 · Visual Study Gallery</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink mt-1">
                Architectural & Landscape Plates
              </h2>
            </div>
            <span className="text-xs text-ink-soft">
              Illustrative architectural concept imagery
            </span>
          </div>

          <div className="aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden bg-surface-mist rounded-xl">
            <img
              src={community.gallery[selectedGalleryIdx].src}
              alt={community.gallery[selectedGalleryIdx].alt}
              width={community.gallery[selectedGalleryIdx].width}
              height={community.gallery[selectedGalleryIdx].height}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {community.gallery.map((media, idx) => (
              <button
                key={`${media.src}-${idx}`}
                type="button"
                onClick={() => setSelectedGalleryIdx(idx)}
                aria-label={`View gallery plate ${idx + 1}`}
                className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all ${
                  selectedGalleryIdx === idx
                    ? 'border-azure opacity-100 ring-2 ring-azure-bright/60'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={media.src}
                  alt=""
                  width={media.width}
                  height={media.height}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 11 & 12. Explore Other Communities */}
      <section className="py-section bg-surface-ice">
        <div className="editorial-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="eyebrow-label block">07 · Continue Exploration</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink mt-1">
                Related Community Monographs
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={`/communities/${prevComm.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-azure-border bg-white px-4 py-2 text-xs uppercase tracking-[0.14em] text-ink hover-glacier-dark"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{prevComm.number}</span>
              </Link>
              <Link
                to={`/communities/${nextComm.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-azure-border bg-white px-4 py-2 text-xs uppercase tracking-[0.14em] text-ink hover-glacier-dark"
              >
                <span>{nextComm.number}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCommunities.map((rel) => (
              <Link
                key={rel.slug}
                to={`/communities/${rel.slug}`}
                className="group block bg-white border border-azure-border p-5 space-y-3 hover:border-azure transition-colors rounded-xl shadow-editorial"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface-sky rounded-lg">
                  <img
                    src={rel.heroImage.src}
                    alt={rel.heroImage.alt}
                    width={rel.heroImage.width}
                    height={rel.heroImage.height}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-silk group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-azure uppercase tracking-[0.14em]">
                  <span>{rel.number}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-serif text-ink group-hover:text-azure transition-colors">
                  {rel.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
