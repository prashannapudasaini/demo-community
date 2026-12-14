import { SplitTextReveal } from './SplitTextReveal';

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  number,
}) {
  return (
    <section className="bg-[#F4F5F3] pt-28 sm:pt-32 pb-10 sm:pb-12 border-b border-[#E2E5E3]">
      <div className="editorial-container">
        <div className="max-w-4xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {number && (
              <span className="mono-index text-sm text-[#0F6E66] leading-none">
                {number}
              </span>
            )}
            <span className="eyebrow-label">{eyebrow}</span>
          </div>
          <SplitTextReveal
            as="h1"
            text={title}
            immediate
            className="text-[2.25rem] sm:text-5xl lg:text-[4rem] font-serif font-normal text-[#111817] leading-[1.06]"
          />
          {subtitle && (
            <p className="text-sm sm:text-base text-[#3F4A48] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
