import { HeroSection } from '../sections/home/HeroSection';
import { IntroSection } from '../sections/home/IntroSection';
import { BusinessesSection } from '../sections/home/BusinessesSection';
import { PhilosophySection } from '../sections/home/PhilosophySection';
import { CommunitiesPreviewSection } from '../sections/home/CommunitiesPreviewSection';
import { InfrastructureShowcaseSection } from '../sections/home/InfrastructureShowcaseSection';
import { InteractiveMasterplanSection } from '../sections/home/InteractiveMasterplanSection';
import { FlashlightShowcase } from '../components/FlashlightShowcase';
import { HeritageBookFlip } from '../components/HeritageBookFlip';
import { PondRippleSurface } from '../components/PondRippleSurface';
import { FactsSection } from '../sections/home/FactsSection';
import { SustainabilityPreviewSection } from '../sections/home/SustainabilityPreviewSection';
import { NewsPreviewSection } from '../sections/home/NewsPreviewSection';
import { FinalCtaSection } from '../sections/home/FinalCtaSection';
import { ORGANIZATION } from '../data/organization';
import { BUSINESSES } from '../data/businesses';
import { COMMUNITIES } from '../data/communities';
import { PROJECTS } from '../data/projects';
import { SUSTAINABILITY_DATA } from '../data/sustainability';
import { NEWS_ARTICLES } from '../data/news';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  useDocumentTitle(siteConfig.defaultMeta.title, siteConfig.defaultMeta.description);

  return (
    <>
      <HeroSection hero={ORGANIZATION.hero} projects={PROJECTS} />
      <IntroSection intro={ORGANIZATION.introduction} />
      <BusinessesSection businesses={BUSINESSES} />
      <PhilosophySection philosophy={ORGANIZATION.philosophy} />
      <CommunitiesPreviewSection communities={COMMUNITIES} />
      <InfrastructureShowcaseSection projects={PROJECTS} />
      <InteractiveMasterplanSection />
      <FlashlightShowcase data={ORGANIZATION.flashlightSection} />
      <HeritageBookFlip chapters={ORGANIZATION.bookChronicle} />
      <PondRippleSurface data={ORGANIZATION.pondRippleSection} />
      <FactsSection facts={ORGANIZATION.keyFacts} />
      <SustainabilityPreviewSection sustainability={SUSTAINABILITY_DATA} />
      <NewsPreviewSection articles={NEWS_ARTICLES} />
      <FinalCtaSection />
    </>
  );
}
