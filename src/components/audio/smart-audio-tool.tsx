'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Loader2, Play } from 'lucide-react';
import { speak, getVoices, findVoice } from '@/lib/tts';

interface SmartAudioToolProps {
  text: string;
}

export default function SmartAudioTool({ text: initialText }: SmartAudioToolProps) {
  const { t, language } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [text, setText] = useState(initialText);

  const handleGenerate = async () => {
    setIsLoading(true);

    try {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = await getVoices();
        const voice = findVoice(voices, language);
        if (voice) {
            utterance.voice = voice;
        }
        speak(utterance);
        toast({
            title: 'Audio Playing',
            description: 'Your content is being read out loud.',
        });
    } catch (error) {
        console.error('Speech synthesis error:', error);
        toast({
            variant: 'destructive',
            title: 'Audio Generation Failed',
            description: 'Could not generate audio.',
        });
    }


    setIsLoading(false);
  };
  
  // Update local text state when initialText prop changes
  // Use an effect to avoid re-renders during typing
  useEffect(() => {
    if (initialText !== text) {
      setText(initialText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialText]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary h-6 w-6" />
          {t('smart_audio_generation')}
        </CardTitle>
        <CardDescription>Use browser's built-in text-to-speech.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground font-code bg-muted p-3 rounded-md h-24 overflow-y-auto">
          {text || "Your content for audio generation will appear here."}
        </p>
        <Button onClick={handleGenerate} disabled={isLoading || !text} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          {isLoading ? t('generating_audio') : 'Read Aloud'}
        </Button>
      </CardContent>
    </Card>
  );
}
