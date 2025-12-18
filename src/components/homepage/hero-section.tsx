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

const HeroSection = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  return (
    <section className="py-12 md:py-20">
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
            return (
            <CarouselItem key={item.id}>
              <Card className="overflow-hidden border-0 bg-transparent">
                <div className="relative h-[300px] md:h-[400px] lg:h-[500px]">
                  <Image
                    src={heroImage.imageUrl}
                    alt={item.title[language]}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-12">
                    <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold text-primary">
                      {item.title[language]}
                    </h2>
                    <p className="mt-2 text-lg md:text-xl text-foreground">
                      {item.author.name}
                    </p>
                    <Link href={`/sahitya/${item.id}`}>
                      <Button className="mt-4" variant="default" size="lg">
                        {t('listen')}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </CarouselItem>
          )})}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden md:flex" />
        <CarouselNext className="right-4 hidden md:flex" />
      </Carousel>
    </section>
  );
};

export default HeroSection;
