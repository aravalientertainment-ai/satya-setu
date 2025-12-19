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
import type { HomepageSection } from '@/types/homepage';
import ActiveEventBanner from '@/components/homepage/active-event-banner';

// In a real app, this would come from admin settings / database
const homepageSections: HomepageSection[] = [
    { id: 'active-event', name: 'Active Event/Task', enabled: true },
    { id: 'featured', name: 'Featured Sahitya', enabled: true },
    { id: 'moods', name: 'Mood Selector', enabled: true },
    { id: 'popular', name: 'Popular Now', enabled: true },
    { id: 'ad1', name: 'Ad Placeholder 1', enabled: true },
    { id: 'new-voices', name: 'New Voices', enabled: true },
    { id: 'devotional', name: 'Devotional Works', enabled: true },
    { id: 'ad2', name: 'Ad Placeholder 2', enabled: true },
    { id: 'regional', name: 'Regional Flavors', enabled: true },
    { id: 'authors', name: 'Featured Authors', enabled: true },
    { id: 'cta', name: 'Call to Action', enabled: true },
];

export default function Home() {
  const { language } = useLanguage();

  const recent = [...mockSahitya].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const devotional = mockSahitya.filter(s => s.type === 'Devotional');
  const regional = mockSahitya.filter(s => s.type === 'Regional');
  const popular = [...mockSahitya].sort((a, b) => b.likes - a.likes);
  const newVoices = mockSahitya.filter(s => ['8', '9'].includes(s.author.id));

  const sectionsMap = {
    'active-event': <ActiveEventBanner />,
    'featured': <FeaturedSahitya />,
    'moods': <MoodSelector />,
    'popular': <SahityaRow title="Popular Now" sahityaList={popular} />,
    'ad1': <AdPlaceholder />,
    'new-voices': <SahityaRow title="New Voices" sahityaList={newVoices} />,
    'devotional': <SahityaRow title="Devotional Works" sahityaList={devotional} />,
    'ad2': <AdPlaceholder />,
    'regional': <SahityaRow title="Regional Flavors" sahityaList={regional} />,
    'authors': <FeaturedAuthors />,
    'cta': <CtaSection />,
  };

  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        {homepageSections.filter(s => s.enabled).map(section => (
            <div key={section.id}>
                {sectionsMap[section.id as keyof typeof sectionsMap]}
            </div>
        ))}
      </div>
    </div>
  );
}
