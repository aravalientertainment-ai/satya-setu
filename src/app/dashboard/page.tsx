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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import { Edit, Trash2, PlusCircle, DollarSign, Eye, ThumbsUp, Users, Settings } from 'lucide-react';
import { CreatorChart } from '@/components/dashboard/creator-chart';

// For now, we'll assume all mock data belongs to the current "creator"
const creatorSahitya = mockSahitya;

const stats = {
  totalRevenue: 125,
  totalViews: 45890,
  totalLikes: 12340,
  followers: 2350,
}

export default function CreatorDashboardPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-headline font-bold text-primary">
          {t('creator_dashboard')}
        </h1>
        <div className="flex gap-2">
            <Button asChild variant="outline">
                <Link href="/profile/edit">
                    <Settings className="mr-2" />
                    Edit Profile
                </Link>
            </Button>
            <Button asChild>
                <Link href="/create">
                    <PlusCircle className="mr-2" />
                    {t('create_new_sahitya')}
                </Link>
            </Button>
        </div>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +10% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Views
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +15.2% from last month
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLikes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +180 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Followers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{stats.followers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +50 this month
            </p>
          </CardContent>
        </Card>
      </div>

        <Card>
            <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Your content views over the last 30 days.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <CreatorChart />
            </CardContent>
        </Card>


      <Card>
        <CardHeader>
            <h2 className="text-2xl font-headline font-bold">{t('my_sahitya')}</h2>
        </CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>
    </div>
  );
}
