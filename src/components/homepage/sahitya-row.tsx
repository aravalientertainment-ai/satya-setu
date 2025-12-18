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
      <h3 className="text-2xl font-headline font-bold text-primary mb-4">
        {title}
      </h3>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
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
        <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>
    </div>
  );
}
