'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Sahitya } from '@/types/sahitya';
import { useAudioPlayer } from '@/contexts/audio-player-context';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Headphones, Eye, ThumbsUp, Calendar, ArrowRight, Loader2, MessageCircle, Share2, Heart, Check, Music } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getMoodDetails } from '@/lib/moods';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockSahitya } from '@/lib/mock-data';
import SahityaCard from '../sahitya/sahitya-card';
import Link from 'next/link';
import { generateEnhancedAudioAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import AdPlaceholder from '../shared/ad-placeholder';


interface SahityaDetailClientProps {
  sahitya: Sahitya;
}

export default function SahityaDetailClient({ sahitya }: SahityaDetailClientProps) {
  const { play } = useAudioPlayer();
  const { language, t } = useTranslation();
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const { toast } = useToast();

  const title = sahitya.title[language] || sahitya.title.en;
  const content = sahitya.content[language] || sahitya.content.en;

  const handlePlay = async () => {
    setIsLoadingAudio(true);
    try {
        const textToSpeak = content;
        const { audioData, error } = await generateEnhancedAudioAction(textToSpeak);

        if (error || !audioData) {
            toast({
                variant: 'destructive',
                title: 'Audio Generation Failed',
                description: error || 'Could not generate audio.',
            });
            return;
        }
        
        play(sahitya, audioData.media);

    } catch (e) {
        console.error(e);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'An unexpected error occurred while generating audio.',
        });
    } finally {
        setIsLoadingAudio(false);
    }
  };
  
  const otherWorks = mockSahitya.filter(s => s.author.id === sahitya.author.id && s.id !== sahitya.id).slice(0, 5);
  const likesCount = isLiked ? sahitya.likes + 1 : sahitya.likes;

  return (
    <div className="py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Image
              src={sahitya.coverImageUrl}
              alt={title}
              width={400}
              height={600}
              className="w-full rounded-lg shadow-lg object-cover"
              data-ai-hint="book cover"
            />
             <div className="mt-4 space-y-2">
                <Button onClick={handlePlay} className="w-full" size="lg" disabled={isLoadingAudio}>
                {isLoadingAudio ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                    <Headphones className="mr-2 h-5 w-5" />
                )}
                {isLoadingAudio ? t('generating_audio') : t('listen')}
                </Button>
                <div className="flex gap-2">
                    <Button variant={isLiked ? "default" : "outline"} className="w-full" onClick={() => setIsLiked(!isLiked)}>
                        <Heart className="mr-2 h-4 w-4" />
                        {likesCount.toLocaleString()}
                    </Button>
                    <Button variant="outline" className="w-full">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Comment
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                    </Button>
                </div>
            </div>
            <div className="mt-4 flex justify-around text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>{sahitya.views.toLocaleString()} {t('views')}</span>
                </div>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-tight">
            {title}
          </h1>
          
          <div className="my-6 flex items-center gap-4">
             <Link href={`/authors/${sahitya.author.id}`} className="flex items-center gap-4 group">
                <Avatar>
                    <AvatarImage src={sahitya.author.avatarUrl} alt={sahitya.author.name} />
                    <AvatarFallback>{sahitya.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold group-hover:underline">{t('by')} {sahitya.author.name}</p>
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(sahitya.createdAt), 'MMMM d, yyyy')}
                    </p>
                </div>
             </Link>
          </div>

          <div className="my-6 flex flex-wrap gap-2">
              <Badge variant="secondary">{sahitya.type}</Badge>
              {sahitya.moods.map(moodName => {
                  const mood = getMoodDetails(moodName);
                  if (!mood) return null;
                  return (
                      <Badge key={moodName} variant="secondary" className="font-headline">
                         <mood.icon className="mr-2 h-4 w-4" />
                         {mood.translation[language] || mood.translation.en}
                      </Badge>
                  )
              })}
          </div>

          <article className="prose prose-lg dark:prose-invert max-w-none font-body text-foreground/90 whitespace-pre-wrap leading-relaxed">
            {content}
          </article>
          
          <div className="my-8">
            <AdPlaceholder />
          </div>
        </div>
      </div>
      
      <div className="mt-16 md:mt-24">
        <Card className="bg-card/50">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <div className="md:col-span-1 flex flex-col items-center text-center">
                 <Avatar className="h-32 w-32 mb-4 border-4 border-primary">
                    <AvatarImage src={sahitya.author.avatarUrl} alt={sahitya.author.name} />
                    <AvatarFallback className="text-4xl">{sahitya.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold font-headline">{sahitya.author.name}</h3>
                <p className="text-sm text-muted-foreground">{sahitya.author.role}</p>
              </div>
              <div className="md:col-span-3">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-xl font-bold font-headline text-primary">More from this author</h4>
                    <Button variant="link" asChild>
                        <Link href={`/authors/${sahitya.author.id}`}>
                            View All <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
                {otherWorks.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {otherWorks.map(work => (
                           <SahityaCard key={work.id} sahitya={work} />
                        ))}
                    </div>
                ): (
                    <p className="text-muted-foreground">No other works found from this author.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
