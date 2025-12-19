'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, GripVertical, Video, Image as ImageIcon, Palette, icons, Upload } from 'lucide-react';
import type { HeroSlide } from '@/types/homepage';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { SahityaType, Mood } from '@/types/sahitya';
import { moods as initialMoods } from '@/lib/moods';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
];

const initialCategories: {id: string, name: SahityaType}[] = [
    {id: '1', name: 'Poem'},
    {id: '2', name: 'Story'},
    {id: '3', name: 'Article'},
    {id: '4', name: 'Essay'},
    {id: '5', name: 'Novel'},
    {id: '6', name: 'Devotional'},
    {id: '7', name: 'Regional'},
    {id: '8', name: 'Lyrics'},
];

const LucideIconNames = Object.keys(icons);

export default function SettingsPage() {
    const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialSlides);
    const [categories, setCategories] = useState(initialCategories);
    const [moods, setMoods] = useState(initialMoods.map(m => ({...m, id: `mood-${m.name}`})));
    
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

    const handleMediaUpload = (event: React.ChangeEvent<HTMLInputElement>, slideId: string) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                handleSlideChange(slideId, 'mediaUrl', result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleAddCategory = () => {
        const newCategory = { id: `cat-${Date.now()}`, name: 'New Category' as SahityaType };
        setCategories([...categories, newCategory]);
    }
    
    const handleCategoryChange = (id: string, value: string) => {
        setCategories(categories.map(cat => cat.id === id ? { ...cat, name: value as SahityaType } : cat));
    }
    
    const handleDeleteCategory = (id: string) => {
        setCategories(categories.filter(cat => cat.id !== id));
    }
    
    const handleAddMood = () => {
        const newMood = {
            id: `mood-${Date.now()}`,
            name: 'New Mood' as Mood,
            translation: { en: 'New Mood', hi: 'नया भाव' },
            icon: 'Smile' as keyof typeof icons,
            color: 'text-gray-400',
        };
        setMoods([...moods, newMood]);
    };
    
    const handleMoodChange = (id: string, field: string, value: string) => {
        setMoods(moods.map(mood => {
            if (mood.id === id) {
                if (field === 'en' || field === 'hi') {
                    return { ...mood, translation: { ...mood.translation, [field]: value } };
                }
                return { ...mood, [field]: value };
            }
            return mood;
        }));
    };
    
    const handleDeleteMood = (id: string) => {
        setMoods(moods.filter(mood => mood.id !== id));
    };

  return (
    <Tabs defaultValue="homepage">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="homepage">Homepage</TabsTrigger>
          <TabsTrigger value="taxonomies">Taxonomies</TabsTrigger>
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
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <div>
                                        <Label htmlFor={`slide-type-${index}`}>Type</Label>
                                        <div className="flex gap-2 mt-1">
                                            <Button size="sm" variant={slide.type === 'image' ? 'secondary' : 'ghost'} onClick={() => handleSlideChange(slide.id, 'type', 'image')}><ImageIcon className="mr-2"/> Image</Button>
                                            <Button size="sm" variant={slide.type === 'video' ? 'secondary' : 'ghost'} onClick={() => handleSlideChange(slide.id, 'type', 'video')}><Video className="mr-2"/> Video</Button>
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor={`slide-media-url-${index}`}>{slide.type === 'image' ? 'Image' : 'Video'} URL</Label>
                                        <div className="flex gap-2">
                                            <Input id={`slide-media-url-${index}`} value={slide.mediaUrl} onChange={(e) => handleSlideChange(slide.id, 'mediaUrl', e.target.value)} />
                                            <Button asChild variant="outline">
                                                <label htmlFor={`media-upload-${index}`} className="cursor-pointer">
                                                    <Upload className="mr-2" />
                                                    Upload
                                                    <Input id={`media-upload-${index}`} type="file" className="sr-only" onChange={(e) => handleMediaUpload(e, slide.id)} accept="image/*,video/*" />
                                                </label>
                                            </Button>
                                        </div>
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
       <TabsContent value="taxonomies">
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Categories</CardTitle>
                    <CardDescription>Manage content categories like Poem, Story, etc.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex justify-end">
                        <Button variant="outline" onClick={handleAddCategory}><PlusCircle className="mr-2" /> Add Category</Button>
                    </div>
                    <div className="space-y-2">
                        {categories.map(cat => (
                            <div key={cat.id} className="flex items-center gap-2">
                                <Input value={cat.name} onChange={(e) => handleCategoryChange(cat.id, e.target.value)} />
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(cat.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Moods</CardTitle>
                    <CardDescription>Manage moods like Veer, Prem, etc., including their icons and colors.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-end">
                        <Button variant="outline" onClick={handleAddMood}><PlusCircle className="mr-2" /> Add Mood</Button>
                    </div>
                    <div className="space-y-4">
                        {moods.map(mood => (
                            <div key={mood.id} className="space-y-3 rounded-md border p-3">
                                 <div className="flex items-end gap-2">
                                    <div className="grid grid-cols-2 gap-2 flex-1">
                                        <div className="space-y-1">
                                            <Label>Name (EN)</Label>
                                            <Input value={mood.translation.en} onChange={(e) => handleMoodChange(mood.id, 'en', e.target.value)} />
                                        </div>
                                         <div className="space-y-1">
                                            <Label>Name (HI)</Label>
                                            <Input value={mood.translation.hi} onChange={(e) => handleMoodChange(mood.id, 'hi', e.target.value)} />
                                        </div>
                                         <div className="space-y-1">
                                            <Label>Icon</Label>
                                            <Select value={mood.icon as string} onValueChange={(value) => handleMoodChange(mood.id, 'icon', value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select icon" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {LucideIconNames.map(iconName => (
                                                        <SelectItem key={iconName} value={iconName}>{iconName}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                         <div className="space-y-1">
                                            <Label>Color Class</Label>
                                            <Input value={mood.color} onChange={(e) => handleMoodChange(mood.id, 'color', e.target.value)} />
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => handleDeleteMood(mood.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                </div>
                            </div>
                        ))}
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
                <CardDescription>Manage the links in the website footer, organized by column.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex justify-end">
                    <Button variant="outline"><PlusCircle className="mr-2" /> Add Column</Button>
                </div>
                 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                     {/* Column 1 */}
                     <div className="space-y-3 rounded-md border p-4">
                        <div className="flex justify-between items-center">
                            <Input defaultValue="Categories" className="font-bold text-lg" />
                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                        <div className="space-y-2">
                             <div className="flex items-center gap-2">
                                <Input defaultValue="Poetry" />
                                <Input defaultValue="/sahitya?type=Poem" />
                                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                             </div>
                             <div className="flex items-center gap-2">
                                <Input defaultValue="Stories" />
                                <Input defaultValue="/sahitya?type=Story" />
                                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                             </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full"><PlusCircle className="mr-2" /> Add Link</Button>
                     </div>
                     {/* Column 2 */}
                      <div className="space-y-3 rounded-md border p-4">
                        <div className="flex justify-between items-center">
                            <Input defaultValue="Moods" className="font-bold text-lg" />
                             <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                        <div className="space-y-2">
                             <div className="flex items-center gap-2">
                                <Input defaultValue="Veer" />
                                <Input defaultValue="/sahitya?mood=veer" />
                                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                             </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full"><PlusCircle className="mr-2" /> Add Link</Button>
                     </div>
                      {/* Column 3 & 4 */}
                 </div>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
