'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generatePosterAction } from '@/app/actions';
import { Sparkles, Loader2, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';

interface PosterGeneratorProps {
  title: string;
  description: string;
  onPosterSelect: (url: string) => void;
  initialImageUrl?: string;
}

export default function PosterGenerator({ title, description, onPosterSelect, initialImageUrl }: PosterGeneratorProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(initialImageUrl || null);

  useEffect(() => {
    if (initialImageUrl) {
        setGeneratedImageUrl(initialImageUrl);
    }
  }, [initialImageUrl]);

  const handleGenerate = async () => {
    if (!title || !description) {
        toast({
            variant: 'destructive',
            title: 'Title and Content Required',
            description: 'Please provide a title and some content before generating a poster.',
        });
        return;
    }

    setIsLoading(true);
    setGeneratedImageUrl(null);

    const result = await generatePosterAction(title, description);

    setIsLoading(false);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Poster Generation Failed',
        description: result.error,
      });
    } else if (result.posterData?.imageUrl) {
      const url = result.posterData.imageUrl;
      setGeneratedImageUrl(url);
      onPosterSelect(url);
      toast({
        title: 'Poster Generated!',
        description: 'AI has created a unique poster for your work.',
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string;
        setGeneratedImageUrl(url);
        onPosterSelect(url);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-accent h-6 w-6" />
          Cover Poster
        </CardTitle>
        <CardDescription>Auto-generate a poster with AI or upload your own.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {generatedImageUrl && (
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg">
            <Image src={generatedImageUrl} alt="Generated Poster" fill className="object-cover" />
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-2">
            <Button onClick={handleGenerate} disabled={isLoading || !title}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Generating...' : 'AI Generate'}
            </Button>
            
            <Button asChild variant="outline">
                <label htmlFor="poster-upload">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload
                    <Input id="poster-upload" type="file" className="sr-only" onChange={handleFileUpload} accept="image/*" />
                </label>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
