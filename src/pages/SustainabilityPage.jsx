import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { PondRippleSurface } from '../components/PondRippleSurface';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { SUSTAINABILITY_DATA } from '../data/sustainability';
import { ORGANIZATION } from '../data/organization';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function SustainabilityPage() {
  useDocumentTitle(
    'Sustainability & Social Impact — AURORA GROUP',
    'Environmental responsibility, clean energy microgrids, education, healthcare, and ecological restoration frameworks.'
  );

  return (
    <div>
      <PageHeader
        number="04"
        eyebrow={SUSTAINABILITY_DATA.hero.eyebrow}
        title={SUSTAINABILITY_DATA.hero.title}
        subtitle={SUSTAINABILITY_DATA.hero.subtitle}
      />

      {/* Pillar Chapters */}
      <section className="py-section bg-surface-white">
        <div className="editorial-container space-y-14">
          {SUSTAINABILITY_DATA.pillars.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-4xl text-azure leading-none">
                    {pillar.number}
                  </span>
                  <Leaf className="w-4 h-4 text-azure" aria-hidden="true" />
                </div>
                <SplitTextReveal
                  text={pillar.title}
                  className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-ink leading-[1.08]"
                />
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {pillar.summary}
                </p>
                <ul className="space-y-2.5 pt-3 border-t border-azure-border/50">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-ink">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <EditorialImage
                  media={pillar.image}
                  aspectClass="aspect-[16/10]"
                  parallax
                  showCaption
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <PondRippleSurface data={ORGANIZATION.pondRippleSection} />

      {/* Auditable Impact Goal Ledger */}
      <section className="py-section bg-[#0E1615] text-white">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/15">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[13px] font-medium text-[#D4A96A] block">Accountability ledger</span>
              <SplitTextReveal
                text="Sustainability Commitments & Benchmarks"
                className="text-4xl sm:text-5xl font-serif font-normal text-white"
              />
            </div>
            <p className="text-xs text-[#9AA8A4]">
              Audited third-party ESG metrics populate here upon report publication.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-b border-white/15 pb-8">
            {SUSTAINABILITY_DATA.goals.map((g, idx) => (
              <div
                key={g.label}
                className={`py-5 ${
                  idx === 0 ? 'sm:pr-7' : idx === 3 ? 'sm:pl-7' : 'sm:px-7'
                } space-y-3`}
              >
                <span className="font-serif text-3xl text-[#7DD3C8] block">{g.value}</span>
                <h3 className="font-sans text-xs font-semibold text-white">
                  {g.label}
                </h3>
                <p className="text-xs text-[#D5DFDC] leading-relaxed">{g.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#D5DFDC]">
              See how ecological buffers and civic services are structured across all 14 districts.
            </p>
            <Link
              to="/communities"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#0E1615] hover:bg-[#EAECE8] transition-colors"
            >
              <span>Browse community monographs</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
