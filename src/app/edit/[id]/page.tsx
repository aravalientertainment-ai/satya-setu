'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SmartAudioTool from '@/components/audio/smart-audio-tool';
import { moods as allMoods } from '@/lib/moods';
import type { SahityaType, Sahitya } from '@/types/sahitya';
import { Checkbox } from '@/components/ui/checkbox';
import PosterGenerator from '@/components/poster/poster-generator';
import { plagiarismCheckAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { mockSahitya } from '@/lib/mock-data';
import { notFound } from 'next/navigation';

const sahityaTypes: SahityaType[] = ['Poem', 'Story', 'Article', 'Essay', 'Novel', 'Devotional', 'Regional'];

const formSchema = z.object({
  title_en: z.string().min(1, 'English title is required'),
  title_hi: z.string().min(1, 'Hindi title is required'),
  content_en: z.string().min(10, 'English content is too short'),
  content_hi: z.string().min(10, 'Hindi content is too short'),
  moods: z.array(z.string()).min(1, 'At least one mood is required'),
  type: z.string().min(1, 'Type is required'),
  enableAds: z.boolean().default(false),
  posterUrl: z.string().optional(),
  originality_disclaimer: z.boolean().refine(val => val === true, {
    message: 'You must confirm this is your original work.',
  }),
});

export default function EditSahityaPage({ params }: { params: { id: string } }) {
  const { t, language } = useTranslation();
  const { toast } = useToast();
  const router = useRouter();

  const [sahityaItem, setSahityaItem] = useState<Sahitya | null>(null);

  useEffect(() => {
    const item = mockSahitya.find(s => s.id === params.id);
    if (item) {
      setSahityaItem(item);
    } else {
      notFound();
    }
  }, [params.id]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_en: '',
      title_hi: '',
      content_en: '',
      content_hi: '',
      moods: [],
      type: '',
      enableAds: false,
      originality_disclaimer: true, // Assume user has already agreed
    },
  });
  
  useEffect(() => {
    if (sahityaItem) {
        form.reset({
            title_en: sahityaItem.title.en,
            title_hi: sahityaItem.title.hi,
            content_en: sahityaItem.content.en,
            content_hi: sahityaItem.content.hi,
            moods: sahityaItem.moods,
            type: sahityaItem.type,
            enableAds: sahityaItem.enableAds || false,
            posterUrl: sahityaItem.coverImageUrl,
            originality_disclaimer: true,
        });
    }
  }, [sahityaItem, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Simulate submission
    console.log("Updating values: ", values);

    toast({
        title: "Content Updated!",
        description: "Your work has been successfully updated.",
    });

    router.push('/dashboard/content');
  };
  
  const contentEn = form.watch('content_en');
  const contentHi = form.watch('content_hi');
  const title = form.watch('title_en') || form.watch('title_hi');
  const description = contentEn || contentHi;

  const [contentForAudio, setContentForAudio] = useState('');

  useEffect(() => {
    setContentForAudio(language === 'en' ? contentEn : contentHi);
  }, [language, contentEn, contentHi]);

  if (!sahityaItem) {
      return <div>Loading...</div>; // Or a skeleton loader
  }


  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-headline text-4xl font-bold text-primary">
        Edit "{sahityaItem.title[language] || sahityaItem.title.en}"
      </h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                  control={form.control}
                  name="title_en"
                  render={({ field }) => (
                  <FormItem>
                      <FormLabel>{t('title_en')}</FormLabel>
                      <FormControl>
                      <Input {...field} />
                      </FormControl>
                      <FormMessage />
                  </FormItem>
                  )}
              />
              <FormField
                  control={form.control}
                  name="title_hi"
                  render={({ field }) => (
                  <FormItem>
                      <FormLabel>{t('title_hi')}</FormLabel>
                      <FormControl>
                      <Input {...field} />
                      </FormControl>
                      <FormMessage />
                  </FormItem>
                  )}
              />
              </div>

              <FormField
              control={form.control}
              name="content_en"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>{t('content_en')}</FormLabel>
                  <FormControl>
                      <Textarea rows={10} {...field} />
                  </FormControl>
                  <FormMessage />
                  </FormItem>
              )}
              />
              <FormField
              control={form.control}
              name="content_hi"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>{t('content_hi')}</FormLabel>
                  <FormControl>
                      <Textarea rows={10} {...field} />
                  </FormControl>
                  <FormMessage />
                  </FormItem>
              )}
              />
              
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                  <FormItem>
                      <FormLabel>{t('select_type')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                          <SelectTrigger>
                          <SelectValue placeholder={t('select_type')} />
                          </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                          {sahityaTypes.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                      </SelectContent>
                      </Select>
                      <FormMessage />
                  </FormItem>
                  )}
                  />
                  <FormField
                    control={form.control}
                    name="moods"
                    render={() => (
                      <FormItem>
                        <FormLabel>{t('select_mood')}</FormLabel>
                         <div className="grid grid-cols-2 gap-2 rounded-lg border p-4">
                          {allMoods.map((mood) => (
                            <FormField
                              key={mood.name}
                              control={form.control}
                              name="moods"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={mood.name}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(mood.name)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, mood.name])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== mood.name
                                                )
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      {mood.translation[language] || mood.translation.en}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </div>

               <FormField
                control={form.control}
                name="enableAds"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        Enable Ads
                      </FormLabel>
                      <FormDescription>
                        Allow ads to be displayed on this content.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="flex gap-4">
                <Button type="submit">Update Content</Button>
                <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
              </div>
          </div>
          <div className="lg:col-span-1 space-y-8">
              <div className="sticky top-24 space-y-8">
                  <PosterGenerator 
                    title={title} 
                    description={description.substring(0, 200)} 
                    onPosterSelect={(url) => form.setValue('posterUrl', url)} 
                    initialImageUrl={sahityaItem.coverImageUrl}
                  />
                  <SmartAudioTool text={contentForAudio} />
              </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
