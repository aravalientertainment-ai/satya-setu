'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import { generateEnhancedAudioAction } from '@/app/actions';
import { Sparkles, Loader2 } from 'lucide-react';

interface SmartAudioToolProps {
  text: string;
}

export default function SmartAudioTool({ text: initialText }: SmartAudioToolProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const [text, setText] = useState(initialText);

  const handleGenerate = async () => {
    setIsLoading(true);
    setAudioDataUri(null);

    const result = await generateEnhancedAudioAction(text);

    setIsLoading(false);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Audio Generation Failed',
        description: result.error,
      });
    } else if (result.audioData) {
      setAudioDataUri(result.audioData.media);
      toast({
        title: 'Audio Generated',
        description: 'Your expressive audio is ready to preview.',
      });
    }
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
        <CardDescription>{t('enhance_your_audio_with_ai')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground font-code bg-muted p-3 rounded-md h-24 overflow-y-auto">
          {text || "Your content for audio generation will appear here."}
        </p>
        <Button onClick={handleGenerate} disabled={isLoading || !text} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {isLoading ? t('generating_audio') : t('generate_expressive_audio')}
        </Button>
        {audioDataUri && (
          <div className="mt-4">
            <audio controls src={audioDataUri} className="w-full">
              Your browser does not support the audio element.
            </audio>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
