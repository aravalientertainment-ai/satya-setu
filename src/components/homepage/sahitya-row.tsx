'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Sahitya } from '@/types/sahitya';
import SahityaCard from '../sahitya/sahitya-card';

interface SahityaRowProps {
  title: string;
  sahityaList: Sahitya[];
}

export default function SahityaRow({ title, sahityaList }: SahityaRowProps) {
  if (!sahityaList || sahityaList.length === 0) {
    return null;
  }

  return (
    <div>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-headline font-bold text-primary">
            {title}
          </h3>
          <div className="hidden md:flex gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
          </div>
        </div>
        <CarouselContent className="-ml-4">
          {sahityaList.map((item) => (
            <CarouselItem
              key={item.id}
              className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
            >
              <SahityaCard sahitya={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
