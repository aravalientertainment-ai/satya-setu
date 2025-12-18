'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Headphones, Eye, ThumbsUp } from 'lucide-react';
import type { Sahitya } from '@/types/sahitya';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { getMoodDetails } from '@/lib/moods';

interface SahityaCardProps {
  sahitya: Sahitya;
  className?: string;
}

const SahityaCard = ({ sahitya, className }: SahityaCardProps) => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  const primaryMood = sahitya.moods[0] ? getMoodDetails(sahitya.moods[0]) : null;

  return (
    <Card className={cn("group w-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/40 hover:scale-105", className)}>
      <Link href={`/sahitya/${sahitya.id}`} className="block">
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={sahitya.coverImageUrl}
            alt={sahitya.title[language]}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            data-ai-hint="book cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-headline text-xl font-bold text-white leading-tight">
              {sahitya.title[language]}
            </h3>
            <p className="text-sm text-white/80 mt-1">{sahitya.author.name}</p>
          </div>
          <div className="absolute top-2 right-2 flex items-center justify-center rounded-full bg-primary/80 p-2 text-primary-foreground backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Headphones className="h-5 w-5" />
          </div>
          {primaryMood && (
             <div className="absolute top-2 left-2 flex items-center gap-2 rounded-full bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                <primaryMood.icon className={cn("h-4 w-4", primaryMood.color)} />
                <span className={primaryMood.color}>{primaryMood.translation[language]}</span>
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-3 bg-card">
        <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">
          {sahitya.excerpt[language]}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span>{sahitya.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
                <ThumbsUp className="h-4 w-4" />
                <span>{sahitya.likes.toLocaleString()}</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SahityaCard;
