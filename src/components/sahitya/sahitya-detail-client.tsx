'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Sahitya } from '@/types/sahitya';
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
import { useToast } from '@/hooks/use-toast';
import AdPlaceholder from '../shared/ad-placeholder';
import { getVoices, findVoice, speak, cancel } from '@/lib/tts';
import { Textarea } from '@/components/ui/textarea';

interface SahityaDetailClientProps {
  sahitya: Sahitya;
}

const mockComments = [
    { id: 1, author: { name: 'Reader One', avatarUrl: 'https://picsum.photos/seed/reader1/40/40' }, content: 'This is a beautiful piece of work!', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 2, author: { name: 'Another Fan', avatarUrl: 'https://picsum.photos/seed/reader2/40/40' }, content: 'Truly inspiring. The words touched my soul.', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), reply: { author: { name: 'Kabir Das' }, content: 'Thank you for your kind words.' } },
];


export default function SahityaDetailClient({ sahitya }: SahityaDetailClientProps) {
  const { language, t } = useTranslation();
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const { toast } = useToast();

  const title = sahitya.title[language] || sahitya.title.en;
  const content = sahitya.content[language] || sahitya.content.en;

  const handlePlay = async () => {
    setIsLoadingAudio(true);
    try {
        const utterance = new SpeechSynthesisUtterance(content);
        const voices = await getVoices();
        const voice = findVoice(voices, language);
        if (voice) {
            utterance.voice = voice;
        }
        speak(utterance);

    } catch (e) {
        console.error(e);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not play audio.',
        });
    } finally {
        setIsLoadingAudio(false);
    }
  };
  
  const otherWorks = mockSahitya.filter(s => s.author.id === sahitya.author.id && s.id !== sahitya.id).slice(0, 5);
  const likesCount = isLiked ? sahitya.likes + 1 : sahitya.likes;

  return (
    <div className="py-12 md:py-16">
       <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 mb-4">
                <Badge variant="secondary">{sahitya.type}</Badge>
                {sahitya.moods.map(moodName => {
                    const mood = getMoodDetails(moodName);
                    if (!mood) return null;
                    return (
                        <Link href={`/sahitya?mood=${moodName.toLowerCase()}`} key={moodName}>
                            <Badge variant="outline" className="font-headline hover:bg-primary/10">
                                <mood.icon className="mr-2 h-4 w-4" />
                                {mood.translation[language] || mood.translation.en}
                            </Badge>
                        </Link>
                    )
                })}
            </div>

            <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary leading-tight">
                {title}
            </h1>
            
            <div className="mt-6 flex items-center justify-center gap-4">
                <Link href={`/authors/${sahitya.author.id}`} className="flex items-center gap-3 group">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={sahitya.author.avatarUrl} alt={sahitya.author.name} />
                        <AvatarFallback>{sahitya.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold group-hover:underline text-lg">{sahitya.author.name}</p>
                        <p className="text-sm text-muted-foreground">
                            {format(new Date(sahitya.createdAt), 'MMMM d, yyyy')}
                        </p>
                    </div>
                </Link>
            </div>
        </div>
        
        <Card className="my-8 sticky top-20 z-10 bg-background/80 backdrop-blur-sm">
            <CardContent className="p-3">
                 <div className="flex justify-between items-center">
                     <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{sahitya.views.toLocaleString()}</span>
                        </div>
                         <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{likesCount.toLocaleString()}</span>
                        </div>
                         <div className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />
                            <span>{mockComments.length.toLocaleString()}</span>
                        </div>
                    </div>
                     <div className="flex items-center gap-2">
                        <Button variant={isLiked ? "default" : "outline"} size="sm" onClick={() => setIsLiked(!isLiked)}>
                            <Heart className="mr-2 h-4 w-4" />
                            Like
                        </Button>
                        <Button onClick={handlePlay} size="sm" disabled={isLoadingAudio}>
                            {isLoadingAudio ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Headphones className="mr-2 h-4 w-4" />}
                            {isLoadingAudio ? t('generating_audio') : t('listen')}
                        </Button>
                        <Button variant="outline" size="sm">
                            <Share2 className="mr-2 h-4 w-4" />
                            Share
                        </Button>
                    </div>
                 </div>
            </CardContent>
        </Card>

        <article className="prose prose-lg dark:prose-invert max-w-none font-body text-foreground/90 whitespace-pre-wrap leading-relaxed selection:bg-primary/20">
            {content}
        </article>

        <Card className="mt-12">
            <CardHeader>
                <CardTitle>Comments ({mockComments.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex gap-4">
                    <Avatar>
                        <AvatarImage src="https://picsum.photos/seed/currentuser/40/40" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                        <Textarea placeholder="Add your comment..." />
                        <Button>Post Comment</Button>
                    </div>
                </div>
                <div className="space-y-6">
                    {mockComments.map(comment => (
                        <div key={comment.id} className="flex gap-4">
                            <Avatar>
                                <AvatarImage src={comment.author.avatarUrl} />
                                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold">{comment.author.name}</p>
                                    <p className="text-xs text-muted-foreground">{format(comment.createdAt, 'PPp')}</p>
                                </div>
                                <p className="text-sm mt-1">{comment.content}</p>
                                {comment.reply && (
                                     <div className="mt-4 ml-8 p-3 rounded-lg bg-muted/50 flex gap-3">
                                         <Avatar className="h-8 w-8">
                                            <AvatarImage src={sahitya.author.avatarUrl} />
                                            <AvatarFallback>{sahitya.author.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="font-semibold text-sm">{comment.reply.author.name} <span className="text-muted-foreground text-xs">(Author)</span></p>
                                            <p className="text-sm mt-1">{comment.reply.content}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        
        <div className="my-12">
            <AdPlaceholder />
        </div>

        <div className="mt-16 md:mt-24">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold font-headline text-primary">More from {sahitya.author.name}</h3>
                <Button variant="link" asChild>
                    <Link href={`/authors/${sahitya.author.id}`}>
                        View All <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
            {otherWorks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {otherWorks.map(work => (
                        <SahityaCard key={work.id} sahitya={work} />
                    ))}
                </div>
            ) : (
                <p className="text-muted-foreground">No other works found from this author.</p>
            )}
        </div>
      </div>
    </div>
  );
}
