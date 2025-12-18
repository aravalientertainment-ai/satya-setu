import Image from 'next/image';
import { mockSahitya } from '@/lib/mock-data';
import SahityaCard from '@/components/sahitya/sahitya-card';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, ThumbsUp, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { notFound } from 'next/navigation';
import type { Author } from '@/types/sahitya';
import AuthorProfileClient from './page-client';

type Props = {
  params: { id: string };
};

export default async function AuthorProfilePage({ params }: Props) {
  const authorId = params.id;
  // In a real app, you might fetch author details separately
  const author = Array.from(new Map(mockSahitya.map(s => [s.author.id, s.author])).values()).find(a => a.id === authorId);
  
  if (!author) {
    notFound();
  }

  const authorWorks = mockSahitya.filter(s => s.author.id === authorId);
  
  return <AuthorProfileClient author={author} authorWorks={authorWorks} />;
}


export async function generateStaticParams() {
    const authorIds = Array.from(new Set(mockSahitya.map(s => s.author.id)));
    return authorIds.map(id => ({
      id: id,
    }));
  }
