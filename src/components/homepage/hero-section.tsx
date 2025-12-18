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
import { heroContent } from '@/lib/mock-data';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  return (
    <section className="w-full">
      <Carousel 
        opts={{ loop: true }}
        plugins={[
            Autoplay({
              delay: 5000,
            }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {heroContent.map((item, index) => {
            const heroImage = heroImages[index % heroImages.length];
            const title = item.title[language] || item.title.en;
            const excerpt = item.excerpt[language] || item.excerpt.en;
            return (
            <CarouselItem key={item.id}>
              <div className="relative w-full h-[40vh] md:h-[60vh] lg:h-[70vh]">
                <Image
                  src={heroImage.imageUrl}
                  alt={title}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                 <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-12 lg:p-16 max-w-2xl">
                  <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold text-primary">
                    {title}
                  </h2>
                  <p className="mt-2 text-lg md:text-xl text-foreground font-semibold">
                    {item.author.name}
                  </p>
                  <p className="mt-4 text-sm text-foreground/80 line-clamp-2">
                    {excerpt}
                  </p>
                  <Link href={`/sahitya/${item.id}`}>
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
