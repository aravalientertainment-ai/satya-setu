'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import { Edit, Trash2, PlusCircle, CheckCircle, XCircle, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import type { Sahitya } from '@/types/sahitya';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


// Add a plagiarized item to mock data for demonstration
const plagiarizedItem: Sahitya = {
    ...mockSahitya[0],
    id: 'plagiarized-1',
    title: { en: 'Copied Work', hi: 'नकल किया हुआ काम' },
    status: 'Under Review',
    plagiarismReport: {
        isPlagiarized: true,
        reason: 'High similarity detected with an existing online article.'
    }
};
const initialSahitya = [...mockSahitya, plagiarizedItem];


export default function AdminContentPage() {
  const { language } = useLanguage();
  const [sahityaItems, setSahityaItems] = useState<Sahitya[]>(initialSahitya);
  const [heroItems, setHeroItems] = useState<string[]>(['1', '2', '3']);

  const handleDelete = (id: string) => {
    setSahityaItems(prev => prev.filter(item => item.id !== id));
  };

  const handleHeroToggle = (id: string, checked: boolean) => {
    setHeroItems(prev => {
        if (checked) {
            return [...prev, id];
        } else {
            return prev.filter(itemId => itemId !== id);
        }
    });
  };
  
  const handlePlagiarismReview = (id: string, newStatus: 'Published' | 'Rejected') => {
      setSahityaItems(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };
  
  const plagiarismAlerts = sahityaItems.filter(item => item.status === 'Under Review');
  
  const getTitle = (item: Sahitya) => item.title[language] || item.title.en;

  return (
    <Tabs defaultValue="content">
        <div className="flex items-center">
            <TabsList>
                <TabsTrigger value="content">Content Management</TabsTrigger>
                <TabsTrigger value="plagiarism" className="relative">
                    Plagiarism Alerts 
                    {plagiarismAlerts.length > 0 && <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 transform flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">{plagiarismAlerts.length}</span>}
                </TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
                 <Button asChild size="sm">
                    <Link href="/create">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New
                    </Link>
                </Button>
            </div>
        </div>
      <TabsContent value="content">
        <Card>
            <CardHeader className="px-7">
                <CardTitle>Content</CardTitle>
                <CardDescription>
                    Review, approve, and manage all literature on the platform.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ads On</TableHead>
                    <TableHead>Hero</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sahityaItems.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">
                        {getTitle(item)}
                        </TableCell>
                        <TableCell>{item.author.name}</TableCell>
                        <TableCell>
                        <Badge
                            variant={
                            item.status === 'Published' ? 'default' : 'secondary'
                            }
                            className={
                            item.status === 'Published'
                                ? 'bg-green-700 hover:bg-green-800'
                                : item.status === 'Draft' ? 'bg-yellow-700 hover:bg-yellow-800' : item.status === 'Under Review' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-red-700 hover:bg-red-800'
                            }
                        >
                            {item.status}
                        </Badge>
                        </TableCell>
                        <TableCell>
                        <Badge variant={item.enableAds ? 'default' : 'outline'}>
                            {item.enableAds ? 'Yes' : 'No'}
                        </Badge>
                        </TableCell>
                        <TableCell>
                            <Switch
                                id={`hero-switch-${item.id}`}
                                checked={heroItems.includes(item.id)}
                                onCheckedChange={(checked) => handleHeroToggle(item.id, checked)}
                                />
                        </TableCell>
                        <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" asChild>
                            <Link href={`/edit/${item.id}`}>
                                <Edit className="h-4 w-4" />
                            </Link>
                            </Button>
                            <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this
                                    piece of literature from our servers.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(item.id)}>
                                    Continue
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                            </AlertDialog>
                        </div>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="plagiarism">
        <Card>
          <CardHeader className="px-7">
            <CardTitle className="flex items-center gap-2">
                <ShieldAlert />
                Plagiarism Alerts
            </CardTitle>
            <CardDescription>
              Content flagged for potential plagiarism by the automated system.
            </CardDescription>
          </CardHeader>
          <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {plagiarismAlerts.length > 0 ? plagiarismAlerts.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{getTitle(item)}</TableCell>
                      <TableCell>{item.author.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{item.plagiarismReport?.reason}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                           <Button variant="outline" size="sm" asChild>
                                <Link href={`/sahitya/${item.id}`} target="_blank">Review</Link>
                           </Button>
                          <Button variant="outline" size="sm" onClick={() => handlePlagiarismReview(item.id, 'Published')}>
                            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                            Approve
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handlePlagiarismReview(item.id, 'Rejected')}>
                            <XCircle className="mr-2 h-4 w-4 text-red-500" />
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">No plagiarism alerts.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
