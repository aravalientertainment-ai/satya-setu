import HeroSection from '@/components/homepage/hero-section';
import MoodSelector from '@/components/homepage/mood-selector';
import FeaturedSahitya from '@/components/homepage/featured-sahitya';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <HeroSection />
      <MoodSelector />
      <FeaturedSahitya />
    </div>
  );
}
