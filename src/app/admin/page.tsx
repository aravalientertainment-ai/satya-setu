'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import { Edit, Trash2, Star, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const { language } = useLanguage();

  const isHero = (id: string) => ['1', '2', '3'].includes(id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Admin Dashboard
        </h1>
        <Button asChild>
          <Link href="/create">
            <PlusCircle className="mr-2" />
            Create New
          </Link>
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Hero</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockSahitya.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  {item.title[language]}
                </TableCell>
                <TableCell>{item.author.name}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.status === 'Published' ? 'default' : 'secondary'
                    }
                    className={
                      item.status === 'Published'
                        ? 'bg-green-700 hover:bg-green-800'
                        : ''
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {isHero(item.id) && (
                    <Badge variant="secondary" className="text-yellow-400 border-yellow-400">
                      <Star className="mr-1 h-3 w-3" />
                      Hero
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/edit/${item.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
