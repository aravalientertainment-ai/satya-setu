'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SmartAudioTool from '@/components/audio/smart-audio-tool';
import { moods } from '@/lib/moods';
import type { SahityaType, Mood } from '@/types/sahitya';

const sahityaTypes: SahityaType[] = ['Poem', 'Story', 'Article', 'Essay', 'Novel', 'Devotional', 'Regional'];

const formSchema = z.object({
  title_en: z.string().min(1, 'English title is required'),
  title_hi: z.string().min(1, 'Hindi title is required'),
  content_en: z.string().min(10, 'English content is too short'),
  content_hi: z.string().min(10, 'Hindi content is too short'),
  moods: z.array(z.string()).min(1, 'At least one mood is required'),
  type: z.string().min(1, 'Type is required'),
});

export default function CreateSahityaPage() {
  const { t, language } = useTranslation();
  const [contentForAudio, setContentForAudio] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_en: '',
      title_hi: '',
      content_en: '',
      content_hi: '',
      moods: [],
      type: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    // Here you would typically send the data to your backend API
  };
  
  const contentEn = form.watch('content_en');
  const contentHi = form.watch('content_hi');

  // This effect updates the text in the SmartAudioTool
  // whenever the content in the selected language changes.
  useState(() => {
    setContentForAudio(language === 'en' ? contentEn : contentHi);
  });


  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-headline text-4xl font-bold text-primary">
        {t('create_new_sahitya')}
      </h1>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('select_mood')}</FormLabel>
                            {/* This is a simplified single-select for moods. A multi-select would be better for production. */}
                             <Select onValueChange={(value) => field.onChange([value])} >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder={t('select_mood')} />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {moods.map(mood => (
                                    <SelectItem key={mood.name} value={mood.name}>{mood.translation[language]}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                

                <div className="flex gap-4">
                <Button type="submit">{t('publish')}</Button>
                <Button type="button" variant="secondary">{t('save_draft')}</Button>
                </div>
            </form>
            </Form>
        </div>
        <div className="lg:col-span-1">
            <div className="sticky top-24">
                <SmartAudioTool text={language === 'en' ? contentEn : contentHi} />
            </div>
        </div>
      </div>
    </div>
  );
}
