'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, X, SkipBack, SkipForward } from 'lucide-react';
import { useAudioPlayer } from '@/contexts/audio-player-context';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

const AudioPlayer = () => {
  const { playerState, pause, resume, close, setPlayerState } = useAudioPlayer();
  const { currentTrack, isPlaying, audioDataUri } = playerState;
  const { language } = useLanguage();
  const { t } = useTranslation();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audioDataUri) {
      if (audio.src !== audioDataUri) {
        audio.src = audioDataUri;
        audio.load();
      }
      if (isPlaying) {
        audio.play().catch(console.error);
      } else {
        audio.pause();
      }
    }
  }, [isPlaying, audioDataUri]);

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  };
  
  const handleTimeUpdate = () => {
    if (audioRef.current) {
        const progress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
        setPlayerState(prev => ({ ...prev, progress }));
    }
  };

  const handleEnded = () => {
      close();
  };

  if (!currentTrack || !audioDataUri) {
    return null;
  }
  
  const title = currentTrack.title[language] || currentTrack.title.en;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 md:p-4">
        <Card className={cn(
            "w-full max-w-4xl mx-auto border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
            "rounded-lg overflow-hidden shadow-2xl"
        )}>
        <audio 
            ref={audioRef}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => setPlayerState(p => ({...p, isPlaying: true}))}
            onPause={() => setPlayerState(p => ({...p, isPlaying: false}))}
        />
        <div className="p-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="relative h-12 w-12 flex-shrink-0">
                        <Image
                            src={currentTrack.coverImageUrl}
                            alt={title}
                            fill
                            className="rounded-md object-cover"
                        />
                    </div>
                    <div className="min-w-0">
                        <h4 className="font-bold font-headline text-sm truncate">{title}</h4>
                        <p className="text-xs text-muted-foreground truncate">{currentTrack.author.name}</p>
                    </div>
                </div>
            
                <div className="flex items-center gap-1 md:gap-2">
                    <Button variant="ghost" size="icon">
                        <SkipBack className="h-5 w-5" />
                    </Button>
                    <Button variant="default" size="icon" className="h-10 w-10" onClick={handlePlayPause}>
                        {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                        <span className="sr-only">{isPlaying ? t('pause') : t('play')}</span>
                    </Button>
                     <Button variant="ghost" size="icon">
                        <SkipForward className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={close} className="ml-2">
                        <X className="h-5 w-5" />
                        <span className="sr-only">{t('close')}</span>
                    </Button>
                </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
                 <span className="text-xs text-muted-foreground">
                    {audioRef.current ? new Date(audioRef.current.currentTime * 1000).toISOString().substr(14, 5) : '00:00'}
                </span>
                <Progress value={playerState.progress} className="h-1 w-full" />
                 <span className="text-xs text-muted-foreground">
                    {audioRef.current && audioRef.current.duration ? new Date(audioRef.current.duration * 1000).toISOString().substr(14, 5) : '00:00'}
                </span>
            </div>
        </div>
        </Card>
    </div>
  );
};

export default AudioPlayer;
