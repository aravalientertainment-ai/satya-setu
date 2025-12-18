'use client';

import { useTranslation, useLanguage } from '@/lib/i18n';
import { moods } from '@/lib/moods';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';

const MoodSelector = () => {
  const { t, language } = useTranslation();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <section className="py-12 md:py-16">
      <h2 className="text-3xl font-headline font-bold text-center text-primary mb-2">
        {t('mood_selector_title')}
      </h2>
      <p className="text-center text-muted-foreground mb-8">Click a mood to explore literature</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-9 gap-4">
        {moods.map((mood) => (
          <Button
            key={mood.name}
            variant="ghost"
            className={cn(
              "h-auto p-4 flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-transparent transition-all",
              "hover:border-primary hover:bg-primary/10",
              selectedMood === mood.name ? "border-primary bg-primary/10" : ""
            )}
            onClick={() => setSelectedMood(mood.name)}
            asChild
          >
            <Link href={`/sahitya?mood=${mood.name.toLowerCase()}`}>
              <mood.icon className={cn("h-8 w-8", mood.color)} />
              <span className="font-headline text-sm text-center text-foreground">
                {mood.translation[language] || mood.translation.en}
              </span>
            </Link>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default MoodSelector;
