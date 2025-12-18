'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2 } from 'lucide-react';

export default function SettingsPage() {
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
        <Card>
          <CardHeader>
            <CardTitle>Homepage Management</CardTitle>
            <CardDescription>Control the sections displayed on the homepage.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4 rounded-lg border p-4">
                 <h4 className="font-semibold">Homepage Sections</h4>
                 <p className="text-sm text-muted-foreground">Drag to reorder, toggle visibility.</p>
                 {/* This would be a draggable list in a real implementation */}
                 <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-md border bg-background p-3">
                        <span>Featured Sahitya</span>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-md border bg-background p-3">
                        <span>Mood Selector</span>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-md border bg-background p-3">
                        <span>Popular Now</span>
                        <Switch defaultChecked />
                    </div>
                     <div className="flex items-center justify-between rounded-md border bg-background p-3">
                        <span>New Voices</span>
                        <Switch defaultChecked />
                    </div>
                     <div className="flex items-center justify-between rounded-md border bg-background p-3">
                        <span>Featured Authors</span>
                        <Switch defaultChecked />
                    </div>
                 </div>
            </div>
            <div className="space-y-4 rounded-lg border p-4">
                 <h4 className="font-semibold">Hero Section Content</h4>
                 <p className="text-sm text-muted-foreground">Select which items appear in the hero carousel.</p>
                 {/* This would be a searchable select list */}
                 <p className="text-center text-muted-foreground p-4">Content selection UI coming soon.</p>
            </div>
          </CardContent>
        </Card>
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
                        <Input defaultValue="Home" className="flex-1" />
                        <Input defaultValue="/" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-2 rounded-md border bg-background p-3">
                        <Input defaultValue="Literature" className="flex-1" />
                        <Input defaultValue="/sahitya" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-2 rounded-md border bg-background p-3">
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
