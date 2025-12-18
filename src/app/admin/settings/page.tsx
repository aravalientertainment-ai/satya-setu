'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, GripVertical, Video, Image } from 'lucide-react';
import type { HeroSlide } from '@/types/homepage';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const initialSlides: HeroSlide[] = [
    {
      id: '1',
      title: 'बुरा जो देखन मैं चला',
      subtitle: 'Kabir Das',
      link: '/sahitya/1',
      type: 'image',
      mediaUrl: PlaceHolderImages.find(img => img.id === 'hero-1')?.imageUrl || '',
    },
    {
      id: '2',
      title: 'रश्मिरथी',
      subtitle: 'Ramdhari Singh Dinkar',
      link: '/sahitya/9',
      type: 'video',
      mediaUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    },
     {
      id: '3',
      title: 'पायो जी मैंने राम रतन धन पायो',
      subtitle: 'Mira Bai',
      link: '/sahitya/2',
      type: 'image',
      mediaUrl: PlaceHolderImages.find(img => img.id === 'hero-2')?.imageUrl || '',
    },
]

export default function SettingsPage() {
    const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialSlides);
    
    const handleAddSlide = () => {
        const newSlide: HeroSlide = {
            id: `slide-${Date.now()}`,
            title: 'New Slide',
            subtitle: 'Subtitle',
            link: '/',
            type: 'image',
            mediaUrl: 'https://placehold.co/1920x1080',
        };
        setHeroSlides([...heroSlides, newSlide]);
    };
    
    const handleDeleteSlide = (id: string) => {
        setHeroSlides(heroSlides.filter(slide => slide.id !== id));
    };

    const handleSlideChange = (id: string, field: keyof HeroSlide, value: string) => {
        setHeroSlides(heroSlides.map(slide => slide.id === id ? { ...slide, [field]: value } : slide));
    };

  return (
    <Tabs defaultValue="homepage">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="homepage">Homepage</TabsTrigger>
          <TabsTrigger value="header">Header</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
            <Button>Save Changes</Button>
        </div>
      </div>
      <TabsContent value="homepage">
        <div className="grid gap-6">
            <Card>
            <CardHeader>
                <CardTitle>Hero Section Content</CardTitle>
                <CardDescription>Manage the slides in the main homepage carousel. Drag to reorder.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex justify-end">
                    <Button variant="outline" onClick={handleAddSlide}><PlusCircle className="mr-2" /> Add Slide</Button>
                </div>
                <div className="space-y-4 rounded-lg border p-4">
                    {heroSlides.map((slide, index) => (
                        <div key={slide.id} className="flex items-start gap-4 rounded-md border bg-background p-3">
                           <GripVertical className="h-5 w-5 mt-8 cursor-move text-muted-foreground" />
                           <div className="flex-1 space-y-3">
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <Label htmlFor={`slide-type-${index}`}>Type</Label>
                                        <div className="flex gap-2 mt-1">
                                            <Button size="sm" variant={slide.type === 'image' ? 'secondary' : 'ghost'} onClick={() => handleSlideChange(slide.id, 'type', 'image')}><Image className="mr-2"/> Image</Button>
                                            <Button size="sm" variant={slide.type === 'video' ? 'secondary' : 'ghost'} onClick={() => handleSlideChange(slide.id, 'type', 'video')}><Video className="mr-2"/> Video</Button>
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor={`slide-media-url-${index}`}>{slide.type === 'image' ? 'Image' : 'Video'} URL</Label>
                                        <Input id={`slide-media-url-${index}`} value={slide.mediaUrl} onChange={(e) => handleSlideChange(slide.id, 'mediaUrl', e.target.value)} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <Label htmlFor={`slide-title-${index}`}>Title</Label>
                                        <Input id={`slide-title-${index}`} value={slide.title} onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label htmlFor={`slide-subtitle-${index}`}>Subtitle</Label>
                                        <Input id={`slide-subtitle-${index}`} value={slide.subtitle} onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)} />
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor={`slide-link-${index}`}>Link URL</Label>
                                    <Input id={`slide-link-${index}`} value={slide.link} onChange={(e) => handleSlideChange(slide.id, 'link', e.target.value)} />
                                </div>
                           </div>
                            <Button variant="ghost" size="icon" className="mt-6" onClick={() => handleDeleteSlide(slide.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                    ))}
                </div>
            </CardContent>
            </Card>
            
            <Card>
            <CardHeader>
                <CardTitle>Homepage Sections</CardTitle>
                <CardDescription>Control the sections displayed on the homepage. Drag to reorder.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                {/* This would be a draggable list in a real implementation */}
                <div className="flex items-center justify-between rounded-md border bg-background p-3">
                    <div className="flex items-center gap-2">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <span>Featured Sahitya</span>
                    </div>
                    <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-md border bg-background p-3">
                    <div className="flex items-center gap-2">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <span>Mood Selector</span>
                    </div>
                    <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-md border bg-background p-3">
                     <div className="flex items-center gap-2">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <span>Popular Now</span>
                    </div>
                    <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-md border bg-background p-3">
                     <div className="flex items-center gap-2">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <span>New Voices</span>
                    </div>
                    <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-md border bg-background p-3">
                     <div className="flex items-center gap-2">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <span>Featured Authors</span>
                    </div>
                    <Switch defaultChecked />
                </div>
            </CardContent>
            </Card>
        </div>
      </TabsContent>
      <TabsContent value="header">
        <Card>
            <CardHeader>
                <CardTitle>Header Navigation</CardTitle>
                <CardDescription>Manage the main navigation links and dropdowns.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-end">
                    <Button variant="outline"><PlusCircle className="mr-2" /> Add Menu Item</Button>
                </div>
                {/* This would be a dynamic form/list */}
                 <div className="space-y-2">
                    <div className="flex items-center gap-2 rounded-md border bg-background p-3">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <Input defaultValue="Home" className="flex-1" />
                        <Input defaultValue="/" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-2 rounded-md border bg-background p-3">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <Input defaultValue="Literature" className="flex-1" />
                        <Input defaultValue="/sahitya" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-2 rounded-md border bg-background p-3">
                        <GripVertical className="cursor-move text-muted-foreground" />
                        <Input defaultValue="Moods (Dropdown)" className="flex-1" />
                        <Input defaultValue="#" disabled className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                </div>
            </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="footer">
        <Card>
            <CardHeader>
                <CardTitle>Footer Links</CardTitle>
                <CardDescription>Manage the links in the website footer.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex justify-end">
                    <Button variant="outline"><PlusCircle className="mr-2" /> Add Link or Column</Button>
                </div>
                 <p className="text-center text-muted-foreground p-8">Footer management UI coming soon.</p>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}