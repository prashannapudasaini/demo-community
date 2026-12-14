import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

export default function ProjectsPage() {
  useDocumentTitle(
    'Projects & Development — AURORA GROUP',
    'Image-led editorial overview of infrastructure, mobility, residential, civic, and clean-energy development programs.'
  );

  const listRef = useRef(null);
  const [category, setCategory] = useState('All');

  const visibleProjects = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  useLayoutEffect(() => {
    return createScopedAnimation(listRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.project-spread',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
        }
      );
    });
  }, [category]);

  return (
    <div>
      <PageHeader
        number="03"
        eyebrow="Projects & Development"
        title="Civil Engineering, Civic Form, and Ecological Systems"
        subtitle="A curated development showcase documenting primary infrastructure and architectural programs across the fourteen communities."
      />

      {/* Category Filter */}
      <section className="py-4 bg-surface-ice border-b editorial-hairline">
        <div className="editorial-container flex items-center gap-2 overflow-x-auto no-scrollbar">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                category === cat
                  ? 'btn-glacier-dark shadow-sm'
                  : 'bg-white border border-azure-border text-ink hover:bg-surface-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Project Plates */}
      <section ref={listRef} className="py-section bg-surface-white">
        <div className="editorial-container space-y-12">
          {visibleProjects.map((proj, idx) => (
            <article
              key={proj.id}
              className="project-spread grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-10 border-b editorial-hairline last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <EditorialImage
                  media={proj.image}
                  aspectClass="aspect-[16/10]"
                  showCaption
                />
              </div>

              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="eyebrow-label text-azure block">
                  {proj.code} · {proj.category}
                </span>

                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-ink leading-[1.08]">
                  {proj.title}
                </h2>

                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                  <span>{proj.location}</span>
                </p>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {proj.summary}
                </p>

                <div className="space-y-2.5 pt-3 border-t border-azure-border/50">
                  <span className="eyebrow-label block">Development Stages</span>
                  {proj.stages.map((st) => (
                    <div
                      key={st.phase}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs py-1.5 border-b border-azure-border/35 last:border-b-0"
                    >
                      <span className="font-semibold text-ink">{st.phase}</span>
                      <span className="text-ink-muted">{st.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    to={`/communities/${proj.communitySlug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-azure hover:text-ink link-underline"
                  >
                    <span>Community: {proj.communityLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
