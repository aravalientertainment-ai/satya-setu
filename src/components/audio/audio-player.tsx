'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, X, ChevronUp, ChevronDown } from 'lucide-react';
import { useAudioPlayer } from '@/contexts/audio-player-context';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import * as TTS from '@/lib/tts';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

const AudioPlayer = () => {
  const { playerState, pause, resume, close, setPlayerState } = useAudioPlayer();
  const { currentTrack, isPlaying } = playerState;
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [isMinimized, setIsMinimized] = useState(true);

  useEffect(() => {
    TTS.getVoices().then(setVoices);
    
    // Cleanup on component unmount
    return () => {
        TTS.cancel();
    }
  }, []);

  useEffect(() => {
    if (!currentTrack || !voices.length) {
        TTS.cancel();
        return;
    }

    const textToSpeak = currentTrack.content[language];
    const voice = TTS.findVoice(voices, language);
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;
    
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      setPlayerState(prev => ({ ...prev, isPlaying: true, progress: 0 }));
    };

    utterance.onend = () => {
      close();
    };

    utterance.onboundary = (event) => {
        const progress = (event.charIndex / textToSpeak.length) * 100;
        setPlayerState(prev => ({ ...prev, progress }));
    };
    
    utterance.onerror = (event) => {
        console.error('SpeechSynthesisUtterance.onerror', event);
        close();
    }

    if (isPlaying) {
      TTS.speak(utterance);
    } else {
      TTS.cancel();
    }

    return () => {
      TTS.cancel();
    };
  }, [currentTrack, isPlaying, language, voices]);

  const handlePlayPause = () => {
    if (isPlaying) {
      TTS.pause();
      pause();
    } else {
      TTS.resume();
      resume();
    }
  };
  
  const handleClose = () => {
    TTS.cancel();
    close();
  };


  if (!currentTrack) {
    return null;
  }

  return (
    <Card className={cn(
        "fixed bottom-0 left-0 right-0 z-50 w-full border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        "transition-transform duration-300 ease-in-out",
        isMinimized ? "translate-y-[calc(100%-88px)]" : "translate-y-0"
    )}>
      <Progress value={playerState.progress} className="h-1" />

      <div className="container mx-auto p-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                 <div className="relative h-12 w-12 flex-shrink-0">
                    <Image
                        src={currentTrack.coverImageUrl}
                        alt={currentTrack.title[language]}
                        fill
                        className="rounded-md object-cover"
                    />
                </div>
                <div>
                    <h4 className="font-bold font-headline text-sm">{currentTrack.title[language]}</h4>
                    <p className="text-xs text-muted-foreground">{currentTrack.author.name}</p>
                </div>
            </div>
          
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={handlePlayPause}>
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    <span className="sr-only">{isPlaying ? t('pause') : t('play')}</span>
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setIsMinimized(!isMinimized)}>
                    {isMinimized ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                     <span className="sr-only">Toggle Player</span>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleClose}>
                    <X className="h-5 w-5" />
                    <span className="sr-only">{t('close')}</span>
                </Button>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default AudioPlayer;
