'use client';

import { useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import SahityaCard from '@/components/sahitya/sahitya-card';

const FeaturedSahitya = () => {
  const { t } = useTranslation();

  return (
    <section className="py-12 md:py-16">
      <h2 className="text-3xl font-headline font-bold text-center text-primary mb-8">
        {t('featured_sahitya')}
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {mockSahitya.map((item) => (
          <SahityaCard key={item.id} sahitya={item} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedSahitya;
