'use client';

import HeroSection from '@/components/homepage/hero-section';
import MoodSelector from '@/components/homepage/mood-selector';
import FeaturedSahitya from '@/components/homepage/featured-sahitya';
import FeaturedAuthors from '@/components/homepage/featured-authors';
import CtaSection from '@/components/homepage/cta-section';
import { useLanguage } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import SahityaRow from '@/components/homepage/sahitya-row';
import AdPlaceholder from '@/components/shared/ad-placeholder';

export default function Home() {
  const { language } = useLanguage();

  const recent = [...mockSahitya].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const devotional = mockSahitya.filter(s => s.type === 'Devotional');
  const regional = mockSahitya.filter(s => s.type === 'Regional');
  const popular = [...mockSahitya].sort((a, b) => b.likes - a.likes);
  const newVoices = mockSahitya.filter(s => ['8', '9'].includes(s.author.id));

  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        <FeaturedSahitya />
        <MoodSelector />
        <SahityaRow title="Popular Now" sahityaList={popular} />
        <AdPlaceholder />
        <SahityaRow title="New Voices" sahityaList={newVoices} />
        <SahityaRow title="Devotional Works" sahityaList={devotional} />
        <AdPlaceholder />
        <SahityaRow title="Regional Flavors" sahityaList={regional} />
        <FeaturedAuthors />
        <CtaSection />
      </div>
    </div>
  );
}
