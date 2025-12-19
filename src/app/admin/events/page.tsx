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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, PlusCircle, Edit, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type EventStatus = 'Upcoming' | 'Active' | 'Ended';

type Event = {
    id: string;
    title: string;
    description: string;
    status: EventStatus;
    startDate: string;
    endDate: string;
};

const mockEvents: Event[] = [
    { id: 'event-1', title: 'Monsoon Poetry Contest', description: 'Share your best poems about the rainy season.', status: 'Active', startDate: '2024-06-01', endDate: '2024-07-31' },
    { id: 'event-2', title: 'Short Story Challenge: Mythology Reimagined', description: 'Rewrite a mythological tale from a new perspective.', status: 'Upcoming', startDate: '2024-08-01', endDate: '2024-08-31' },
    { id: 'event-3', title: 'Diwali Special: Festival of Lights', description: 'A collection of stories and poems celebrating Diwali.', status: 'Ended', startDate: '2023-11-01', endDate: '2023-11-15' },
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2"><Calendar /> Events & Competitions</h1>
                    <p className="text-muted-foreground">Create and manage events to engage the community.</p>
                </div>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Create Event
                    </Button>
                </DialogTrigger>
            </div>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>
                    Fill in the details for the new event or competition.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title" className="text-right">Title</Label>
                        <Input id="title" placeholder="e.g., Poetry Contest" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">Description</Label>
                        <Textarea id="description" placeholder="A short description of the event." className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="startDate" className="text-right">Start Date</Label>
                        <Input id="startDate" type="date" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="endDate" className="text-right">End Date</Label>
                        <Input id="endDate" type="date" className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                <Button type="submit" onClick={() => setIsDialogOpen(false)}>Save Event</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        
        <Card>
        <CardHeader>
            <CardTitle>All Events</CardTitle>
            <CardDescription>
                Monitor and manage all events on the platform.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {events.map(event => (
                <TableRow key={event.id}>
                    <TableCell className="font-medium">{event.title}</TableCell>
                    <TableCell>
                        <Badge
                            variant={event.status === 'Active' ? 'default' : (event.status === 'Ended' ? 'secondary' : 'outline')}
                            className={event.status === 'Active' ? 'bg-green-600' : (event.status === 'Upcoming' ? 'bg-blue-600' : '')}
                        >
                            {event.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{new Date(event.startDate).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(event.endDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                         <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                         </div>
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
