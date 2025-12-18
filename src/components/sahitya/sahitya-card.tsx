'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Headphones, PlayCircle } from 'lucide-react';
import type { Sahitya } from '@/types/sahitya';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface SahityaCardProps {
  sahitya: Sahitya;
  className?: string;
}

const SahityaCard = ({ sahitya, className }: SahityaCardProps) => {
  const { language } = useLanguage();
  const title = sahitya.title[language] || sahitya.title.en;

  return (
    <Link href={`/sahitya/${sahitya.id}`} className="block group">
        <div className={cn("relative aspect-[3/4] w-full overflow-hidden rounded-lg transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:shadow-primary/40", className)}>
            <Image
                src={sahitya.coverImageUrl}
                alt={title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                data-ai-hint="book cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
                <PlayCircle className="h-16 w-16 text-white/80" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-headline text-lg font-bold text-white leading-tight truncate">
                {title}
                </h3>
            </div>
        </div>
         <div className="mt-2">
            <p className="text-sm font-medium text-foreground truncate">{title}</p>
            <p className="text-xs text-muted-foreground">{sahitya.author.name}</p>
        </div>
    </Link>
  );
};

export default SahityaCard;
