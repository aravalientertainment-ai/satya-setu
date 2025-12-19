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
import { Trash2, PlusCircle, BarChart, Edit, Eye } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type SurveyStatus = 'Active' | 'Draft' | 'Closed';

type Survey = {
    id: string;
    title: string;
    status: SurveyStatus;
    responses: number;
    createdAt: string;
};

const mockSurveys: Survey[] = [
    { id: 'survey-1', title: 'User Satisfaction Survey 2024', status: 'Active', responses: 452, createdAt: '2024-05-01' },
    { id: 'survey-2', title: 'New Feature Wishlist', status: 'Closed', responses: 1203, createdAt: '2024-03-15' },
    { id: 'survey-3', title: 'Language Preferences', status: 'Draft', responses: 0, createdAt: '2024-05-20' },
];

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>(mockSurveys);

  return (
    <div className="space-y-6">
         <div className="flex justify-between items-start">
            <div>
                <h1 className="text-2xl font-bold">Surveys</h1>
                <p className="text-muted-foreground">Create and manage surveys to gather user feedback.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Create Survey
            </Button>
        </div>
        <Card>
        <CardHeader>
            <CardTitle>All Surveys</CardTitle>
            <CardDescription>
                Monitor and manage all surveys on the platform.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Responses</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {surveys.map(survey => (
                <TableRow key={survey.id}>
                    <TableCell className="font-medium">{survey.title}</TableCell>
                    <TableCell>
                        <Badge
                            variant={survey.status === 'Active' ? 'default' : (survey.status === 'Closed' ? 'secondary' : 'outline')}
                            className={survey.status === 'Active' ? 'bg-green-600' : ''}
                        >
                            {survey.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{survey.responses.toLocaleString()}</TableCell>
                    <TableCell>{new Date(survey.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                         <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm"><Eye className="mr-2 h-3 w-3"/> View Results</Button>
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
