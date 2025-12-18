import HeroSection from '@/components/homepage/hero-section';
import MoodSelector from '@/components/homepage/mood-selector';
import FeaturedSahitya from '@/components/homepage/featured-sahitya';
import FeaturedAuthors from '@/components/homepage/featured-authors';
import CtaSection from '@/components/homepage/cta-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-12">
        <FeaturedSahitya />
        <MoodSelector />
        <FeaturedAuthors />
        <CtaSection />
      </div>
    </div>
  );
}
