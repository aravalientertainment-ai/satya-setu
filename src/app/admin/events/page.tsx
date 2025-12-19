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
import { Trash2, PlusCircle, Edit, Calendar, Trophy } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockSahitya } from '@/lib/mock-data';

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

const allAuthors = Array.from(new Map(mockSahitya.map(s => [s.author.id, s.author])).values());
const leaderboardData = allAuthors.map(author => ({
    ...author,
    posts: mockSahitya.filter(s => s.author.id === author.id).length,
})).sort((a, b) => b.posts - a.posts).slice(0, 5);


export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Tabs defaultValue="events">
      <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2"><Calendar /> Events & Competitions</h1>
            <p className="text-muted-foreground">Create and manage events, and view leaderboards.</p>
             <TabsList className="mt-4">
                <TabsTrigger value="events">All Events</TabsTrigger>
                <TabsTrigger value="leaderboards">Leaderboards & Awards</TabsTrigger>
            </TabsList>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Event
                </Button>
            </DialogTrigger>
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
      </div>

      <TabsContent value="events">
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
      </TabsContent>
      <TabsContent value="leaderboards">
         <Card>
            <CardHeader>
                <CardTitle>Creator Leaderboard</CardTitle>
                <CardDescription>
                    Top creators based on their contributions.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rank</TableHead>
                            <TableHead>Creator</TableHead>
                            <TableHead>Posts</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leaderboardData.map((author, index) => (
                            <TableRow key={author.id}>
                                <TableCell className="font-bold">{index + 1}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                        <AvatarImage src={author.avatarUrl} alt={author.name} />
                                        <AvatarFallback>{author.name[0]}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{author.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{author.posts}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">
                                        <Trophy className="mr-2 h-4 w-4" />
                                        Give Award
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
