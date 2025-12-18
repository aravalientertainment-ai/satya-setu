'use client';

import { useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import type { Sahitya, SahityaType, Mood } from '@/types/sahitya';
import SahityaRow from './sahitya-row';

const FeaturedSahitya = () => {
  const { t } = useTranslation();

  const poems = mockSahitya.filter(s => s.type === 'Poem');
  const devotional = mockSahitya.filter(s => s.type === 'Devotional');
  const philosophical = mockSahitya.filter(s => s.moods.includes('Darshanik'));
  const recent = [...mockSahitya].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());


  return (
    <section className="py-12 md:py-16 space-y-12">
        <SahityaRow title={t('featured_sahitya')} sahityaList={mockSahitya} />
        <SahityaRow title="Recent Additions" sahityaList={recent} />
        <SahityaRow title="Popular Poems" sahityaList={poems} />
        <SahityaRow title="Devotional Works" sahityaList={devotional} />
        <SahityaRow title="Philosophical Insights" sahityaList={philosophical} />
    </section>
  );
};

export default FeaturedSahitya;
