
'use client';

import Link from 'next/link';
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
import { useLanguage, useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import { Edit, Trash2, PlusCircle } from 'lucide-react';

// For now, we'll assume all mock data belongs to the current "creator"
const creatorSahitya = mockSahitya;

export default function CreatorDashboardPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">
          {t('creator_dashboard')}
        </h1>
        <Button asChild>
          <Link href="/create">
            <PlusCircle className="mr-2" />
            {t('create_new_sahitya')}
          </Link>
        </Button>
      </div>
        <h2 className="text-2xl font-headline font-bold mb-4">{t('my_sahitya')}</h2>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Views</TableHead>
              <TableHead>Likes</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {creatorSahitya.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  {item.title[language]}
                </TableCell>
                <TableCell>{item.type}</TableCell>
                 <TableCell>{item.views.toLocaleString()}</TableCell>
                <TableCell>{item.likes.toLocaleString()}</TableCell>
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
