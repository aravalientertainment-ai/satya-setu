'use client';

import { useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import SahityaRow from './sahitya-row';

const FeaturedSahitya = () => {
  const { t } = useTranslation();

  const featured = mockSahitya.filter(s => s.views > 1500).slice(0,10);

  return (
    <section className="space-y-12">
        <SahityaRow title={t('featured_sahitya')} sahityaList={featured} />
    </section>
  );
};

export default FeaturedSahitya;
