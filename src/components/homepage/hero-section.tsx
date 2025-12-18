'use client';

import Image from 'next/image';
import Link from 'next/link';
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card } from '@/components/ui/card';
import { heroContent as staticHeroContent, mockSahitya } from '@/lib/mock-data';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import type { HeroSlide } from '@/types/homepage';

// In a real app, this data would come from the admin settings
const heroSlides: HeroSlide[] = [
    {
      id: '1',
      title: 'बुरा जो देखन मैं चला',
      subtitle: 'Kabir Das',
      link: '/sahitya/1',
      type: 'image',
      mediaUrl: PlaceHolderImages.find(img => img.id === 'hero-1')?.imageUrl || '',
      mediaHint: 'indian literature',
    },
    {
      id: '2',
      title: 'रश्मिरथी',
      subtitle: 'Ramdhari Singh Dinkar',
      link: '/sahitya/9',
      type: 'video',
      mediaUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      mediaHint: 'epic battle',
    },
     {
      id: '3',
      title: 'पायो जी मैंने राम रतन धन पायो',
      subtitle: 'Mira Bai',
      link: '/sahitya/2',
      type: 'image',
      mediaUrl: PlaceHolderImages.find(img => img.id === 'hero-2')?.imageUrl || '',
      mediaHint: 'ancient manuscript',
    },
]


const HeroSection = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  return (
    <section className="w-full">
      <Carousel 
        opts={{ loop: true }}
        plugins={[
            Autoplay({
              delay: 7000,
            }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {heroSlides.map((slide) => {
            return (
            <CarouselItem key={slide.id}>
              <div className="relative w-full h-[40vh] md:h-[60vh] lg:h-[70vh]">
                {slide.type === 'image' ? (
                     <Image
                        src={slide.mediaUrl}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        data-ai-hint={slide.mediaHint}
                        priority
                    />
                ) : (
                    <video
                        src={slide.mediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    />
                )}
               
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                 <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-12 lg:p-16 max-w-2xl">
                  <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold text-primary">
                    {slide.title}
                  </h2>
                  <p className="mt-2 text-lg md:text-xl text-foreground font-semibold">
                    {slide.subtitle}
                  </p>
                  
                  <Link href={slide.link}>
                    <Button className="mt-6" variant="default" size="lg">
                      {t('listen')}
                    </Button>
                  </Link>
                </div>
              </div>
            </CarouselItem>
          )})}
        </CarouselContent>
        <div className="absolute bottom-4 right-4 hidden md:flex gap-2">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </section>
  );
};

export default HeroSection;