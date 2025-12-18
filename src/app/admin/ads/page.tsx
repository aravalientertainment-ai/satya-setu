'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Trash2, PlusCircle } from 'lucide-react';
import { mockAds } from '@/lib/mock-ads';
import type { BannerAd } from '@/types/ads';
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
import { useForm, type SubmitHandler } from 'react-hook-form';

type FormValues = {
    imageUrl: string;
    linkUrl: string;
};

export default function AdsPage() {
  const [ads, setAds] = useState<BannerAd[]>(mockAds);
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const handleAddAd: SubmitHandler<FormValues> = (data) => {
    const newAd: BannerAd = {
      id: `ad-${Date.now()}`,
      imageUrl: data.imageUrl,
      linkUrl: data.linkUrl,
      isActive: true,
    };
    setAds(prevAds => [newAd, ...prevAds]);
    reset();
  };
  
  const handleToggleStatus = (adId: string, isActive: boolean) => {
    setAds(prevAds =>
      prevAds.map(ad => (ad.id === adId ? { ...ad, isActive } : ad))
    );
  };

  const handleDeleteAd = (adId: string) => {
    setAds(prevAds => prevAds.filter(ad => ad.id !== adId));
  };


  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Add New Banner Ad</CardTitle>
                <CardDescription>Enter the image URL and the target link for the new ad.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(handleAddAd)} className="flex items-end gap-4">
                    <div className="flex-1">
                        <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium">Image URL</label>
                        <Input id="imageUrl" placeholder="https://example.com/ad.png" {...register('imageUrl', { required: true })} />
                    </div>
                     <div className="flex-1">
                        <label htmlFor="linkUrl" className="mb-2 block text-sm font-medium">Link URL</label>
                        <Input id="linkUrl" placeholder="https://target-website.com" {...register('linkUrl', { required: true })} />
                    </div>
                    <Button type="submit">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Ad
                    </Button>
                </form>
            </CardContent>
        </Card>
        
        <Card>
        <CardHeader>
            <CardTitle>Ad Management</CardTitle>
            <CardDescription>
            Manage banner ads across the platform.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Link URL</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {ads.map(ad => (
                <TableRow key={ad.id}>
                    <TableCell>
                        <Image src={ad.imageUrl} alt="Ad banner" width={120} height={60} className="rounded-md object-cover" />
                    </TableCell>
                    <TableCell>
                        <a href={ad.linkUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                            {ad.linkUrl}
                        </a>
                    </TableCell>
                    <TableCell>
                        <Switch
                            checked={ad.isActive}
                            onCheckedChange={(checked) => handleToggleStatus(ad.id, checked)}
                        />
                    </TableCell>
                    <TableCell className="text-right">
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will permanently delete this banner ad.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteAd(ad.id)}>
                                    Delete
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
        </Card>
    </div>
  );
}
