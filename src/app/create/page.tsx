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
import type { SahityaType, Mood } from '@/types/sahitya';
import { Checkbox } from '@/components/ui/checkbox';
import PosterGenerator from '@/components/poster/poster-generator';
import { plagiarismCheckAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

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

export default function CreateSahityaPage() {
  const { t, language } = useTranslation();
  const { toast } = useToast();
  const router = useRouter();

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
      originality_disclaimer: false,
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Simulate submission
    console.log("Submitting values: ", values);

    // Plagiarism check
    const contentToCheck = language === 'en' ? values.content_en : values.content_hi;
    const { report, error } = await plagiarismCheckAction(contentToCheck);

    if (error) {
        toast({
            variant: "destructive",
            title: "Plagiarism Check Failed",
            description: error,
        });
        return;
    }

    if (report?.isPlagiarized) {
        toast({
            variant: "destructive",
            title: "Plagiarism Detected",
            description: "This content has been flagged for plagiarism and is under review. " + report.reason,
        });
        // Here you would save the content with 'Under Review' status
        console.log("Content flagged for plagiarism:", report.reason);
        // Redirect or show a message
    } else {
        toast({
            title: "Content Published!",
            description: "Your work has been successfully published.",
        });
        // Here you would save the content with 'Published' status
        console.log("Content is original and published.");
    }

    // For demo, redirecting to dashboard
    router.push('/dashboard');
  };
  
  const contentEn = form.watch('content_en');
  const contentHi = form.watch('content_hi');
  const title = language === 'en' ? form.watch('title_en') : form.watch('title_hi');
  const description = language === 'en' ? contentEn : contentHi;

  const [contentForAudio, setContentForAudio] = useState('');

  useEffect(() => {
    setContentForAudio(language === 'en' ? contentEn : contentHi);
  }, [language, contentEn, contentHi]);


  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-headline text-4xl font-bold text-primary">
        {t('create_new_sahitya')}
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
                                      {mood.translation[language]}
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
              
              <FormField
                control={form.control}
                name="originality_disclaimer"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Original Work Confirmation
                      </FormLabel>
                      <FormDescription>
                        I confirm that this is my original work and I am fully liable for its content. I understand that plagiarized content will be removed.
                      </FormDescription>
                       <FormMessage />
                    </div>
                  </FormItem>
                )}
              />


              <div className="flex gap-4">
              <Button type="submit">{t('publish')}</Button>
              <Button type="button" variant="secondary">{t('save_draft')}</Button>
              </div>
          </div>
          <div className="lg:col-span-1 space-y-8">
              <div className="sticky top-24 space-y-8">
                  <PosterGenerator title={title} description={description.substring(0, 200)} onPosterSelect={(url) => form.setValue('posterUrl', url)} />
                  <SmartAudioTool text={contentForAudio} />
              </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
