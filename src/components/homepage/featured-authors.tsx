'use client';

import Link from 'next/link';
import Image from 'next/image';
import { mockSahitya } from '@/lib/mock-data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';

const FeaturedAuthors = () => {
  // Get unique authors from mock data
  const authors = Array.from(new Map(mockSahitya.map(s => [s.author.id, s.author])).values()).slice(0, 4);

  return (
    <section className="py-12 md:py-16 bg-card/50 rounded-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-headline font-bold text-primary">
                Meet Our Authors
            </h2>
             <Button variant="link" asChild>
                <Link href="/authors">
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {authors.map(author => (
            <Link key={author.id} href={`/authors/${author.id}`} className="group text-center">
              <div className="relative mx-auto h-32 w-32">
                <Avatar className="h-32 w-32 border-4 border-transparent group-hover:border-primary transition-all duration-300">
                    <AvatarImage src={author.avatarUrl} alt={author.name} />
                    <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>
              <h3 className="mt-4 font-headline text-xl font-bold">{author.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Creator</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAuthors;
