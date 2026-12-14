import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { HeritageBookFlip } from '../components/HeritageBookFlip';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { ORGANIZATION } from '../data/organization';
import { MEDIA } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { createScopedAnimation, MOTION } from '../animations/gsapConfig';

export default function AboutPage() {
  useDocumentTitle(
    'About Us — AURORA GROUP',
    'Institutional mandate, chronicle, leadership governance framework, core values, and future direction of AURORA GROUP.'
  );

  const pageRef = useRef(null);

  useLayoutEffect(() => {
    return createScopedAnimation(pageRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.about-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.about-reveal-group',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-val-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '#values',
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        number="01"
        eyebrow="About AURORA GROUP"
        title="Stewardship Across Land, Infrastructure, and Community Life"
        subtitle="An international infrastructure and community development architecture designed around multi-generational permanence. Historical dates and executive appointments are structured as archival dossier slots awaiting corporate verification."
      />

      {/* Organization Overview */}
      <section id="overview" className="py-section bg-surface-white">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-label block">Institutional Introduction</span>
            <SplitTextReveal
              text={ORGANIZATION.introduction.title}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-ink leading-[1.08]"
            />
            {ORGANIZATION.introduction.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              media={MEDIA.heroPavilion}
              aspectClass="aspect-[16/10]"
              parallax
              showCaption
            />
          </div>
        </div>
      </section>

      {/* Interactive Book-Flip Heritage Chronicle */}
      <HeritageBookFlip chapters={ORGANIZATION.bookChronicle} />

      {/* Editorial Journey Timeline */}
      <section className="py-section bg-surface-ice border-y editorial-hairline">
        <div className="editorial-container about-reveal-group">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="eyebrow-label block">Our Journey · Chronological Framework</span>
            <SplitTextReveal
              text="Milestones & Institutional Evolution"
              className="text-4xl sm:text-5xl font-serif font-normal text-ink"
            />
            <p className="text-sm text-ink-muted leading-relaxed">
              Structured chapter progression preserving verifiable historical sequence once founding dates are integrated.
            </p>
          </div>

          <div className="divide-y divide-azure-border/65 border-y border-azure-border/65">
            {ORGANIZATION.bookChronicle.map((item) => (
              <div
                key={item.chapter}
                className="about-reveal py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3 space-y-1">
                  <span className="font-serif text-2xl text-azure block">
                    {item.chapter}
                  </span>
                  <span className="text-xs uppercase tracking-[0.12em] text-ink-soft">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-2xl font-serif text-ink">{item.title}</h3>
                </div>
                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-sm text-ink-muted leading-relaxed">{item.summary}</p>
                  <p className="text-xs text-ink-soft">{item.statusNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="values" className="py-section bg-surface-white">
        <div className="editorial-container">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="eyebrow-label block">Philosophy & Principles</span>
            <SplitTextReveal
              text="Core Institutional Values"
              className="text-4xl sm:text-5xl font-serif font-normal text-ink"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-azure-border/60 border-y border-azure-border/60">
            {ORGANIZATION.coreValues.map((val, idx) => (
              <article
                key={val.number}
                className={`about-val-item py-6 ${
                  idx === 0 ? 'sm:pr-7' : idx === 3 ? 'sm:pl-7' : 'sm:px-7'
                } space-y-3`}
              >
                <span className="font-serif text-4xl text-azure block">
                  {val.number}
                </span>
                <h3 className="text-2xl font-serif text-ink">{val.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{val.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Governance Slots */}
      <section id="leadership" className="py-section bg-surface-ice border-t editorial-hairline">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="eyebrow-label block">Governance Structure</span>
              <SplitTextReveal
                text="Leadership Framework"
                className="text-4xl sm:text-5xl font-serif font-normal text-ink"
              />
            </div>
            <p className="text-xs text-ink-soft">
              Executive names and tenure dates await official corporate board confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-azure-border/60 border-y border-azure-border/60">
            {ORGANIZATION.leadership.map((leader, idx) => (
              <article
                key={leader.id}
                className={`py-6 ${
                  idx === 0 ? 'md:pr-8' : idx === 2 ? 'md:pl-8' : 'md:px-8'
                } space-y-3`}
              >
                <span className="eyebrow-label text-azure block">
                  {leader.role}
                </span>
                <h3 className="text-2xl font-serif text-ink">{leader.name}</h3>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
                  {leader.tenure}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed pt-2 border-t border-azure-border/45">
                  {leader.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Future Direction */}
      <section className="py-section bg-[#0E1615] text-white">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[13px] font-medium text-[#D4A96A] block">Future direction</span>
            <SplitTextReveal
              text="Advancing Resilient Architecture Across Fourteen Communities"
              className="text-4xl sm:text-5xl font-serif font-normal text-white leading-[1.08]"
            />
            <p className="text-sm sm:text-base text-[#D5DFDC] leading-relaxed max-w-2xl">
              As verified regional masterplans, audited figures, and documentary records are integrated into this platform, each community monograph will reflect public institutional transparency.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              to="/communities"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#0E1615] hover:bg-[#EAECE8] transition-colors"
            >
              <span>Inspect 14 communities</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
