'use client';

import Image from 'next/image';
import type { Sahitya } from '@/types/sahitya';
import { useAudioPlayer } from '@/contexts/audio-player-context';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Headphones, Eye, ThumbsUp, Calendar } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getMoodDetails } from '@/lib/moods';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface SahityaDetailClientProps {
  sahitya: Sahitya;
}

export default function SahityaDetailClient({ sahitya }: SahityaDetailClientProps) {
  const { play } = useAudioPlayer();
  const { language, t } = useTranslation();

  const handlePlay = () => {
    play(sahitya);
  };

  return (
    <div className="py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Image
              src={sahitya.coverImageUrl}
              alt={sahitya.title[language]}
              width={400}
              height={600}
              className="w-full rounded-lg shadow-lg object-cover"
              data-ai-hint="book cover"
            />
            <Button onClick={handlePlay} className="w-full mt-6" size="lg">
              <Headphones className="mr-2 h-5 w-5" />
              {t('listen')}
            </Button>
            <div className="mt-6 flex justify-around text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>{sahitya.views.toLocaleString()} {t('views')}</span>
                </div>
                <div className="flex items-center gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{sahitya.likes.toLocaleString()} {t('likes')}</span>
                </div>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-tight">
            {sahitya.title[language]}
          </h1>
          
          <div className="my-6 flex items-center gap-4">
             <Avatar>
                <AvatarImage src={sahitya.author.avatarUrl} alt={sahitya.author.name} />
                <AvatarFallback>{sahitya.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{t('by')} {sahitya.author.name}</p>
                 <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(sahitya.createdAt), 'MMMM d, yyyy')}
                </p>
            </div>
          </div>

          <div className="my-6 flex flex-wrap gap-2">
              {sahitya.moods.map(moodName => {
                  const mood = getMoodDetails(moodName);
                  if (!mood) return null;
                  return (
                      <Badge key={moodName} variant="secondary" className="font-headline">
                         <mood.icon className="mr-2 h-4 w-4" />
                         {mood.translation[language]}
                      </Badge>
                  )
              })}
          </div>

          <article className="prose prose-lg dark:prose-invert max-w-none font-body text-foreground/90 whitespace-pre-wrap leading-relaxed">
            {sahitya.content[language]}
          </article>
        </div>
      </div>
    </div>
  );
}
