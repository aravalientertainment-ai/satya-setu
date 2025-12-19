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
import { mockSahitya } from '@/lib/mock-data';
import { ThumbsUp, MessageSquare, Reply, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

const mockComments = [
    { id: 1, sahityaId: '1', sahityaTitle: 'I Went to See the Evil', user: { name: 'Reader One', avatarUrl: 'https://picsum.photos/seed/reader1/40/40' }, content: 'This is a beautiful piece of work! So profound.', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), approved: true, reply: null },
    { id: 2, sahityaId: '2', sahityaTitle: 'I Have Received the Jewel of Ram', user: { name: 'Another Fan', avatarUrl: 'https://picsum.photos/seed/reader2/40/40' }, content: 'Truly inspiring. The words touched my soul.', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), approved: true, reply: { content: 'Thank you for your kind words.' } },
    { id: 3, sahityaId: '1', sahityaTitle: 'I Went to See the Evil', user: { name: 'Critic', avatarUrl: 'https://picsum.photos/seed/reader3/40/40' }, content: 'A bit simplistic, but the message is powerful.', createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), approved: false, reply: null },
];


export default function CommentsPage() {
  const [comments, setComments] = useState(mockComments);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleApprove = (id: number) => {
    setComments(comments.map(c => c.id === id ? { ...c, approved: true } : c));
  };
  
  const handleDelete = (id: number) => {
    setComments(comments.filter(c => c.id !== id));
  };

  const handleStartReply = (id: number) => {
    setReplyingTo(id);
    setReplyText('');
  };

  const handleSendReply = () => {
    if (!replyingTo || !replyText) return;
    setComments(comments.map(c => c.id === replyingTo ? { ...c, reply: { content: replyText } } : c));
    setReplyingTo(null);
    setReplyText('');
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Comment Management</CardTitle>
        <CardDescription>
          Moderate and reply to comments on your content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Comment</TableHead>
              <TableHead>On Content</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comments.map(comment => (
              <TableRow key={comment.id}>
                <TableCell className="max-w-md">
                   <div className="flex items-start gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={comment.user.avatarUrl} alt={comment.user.name} />
                            <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-0.5">
                            <div className="flex items-center gap-2">
                                <span className="font-medium">{comment.user.name}</span>
                                <span className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{comment.content}</p>
                            {comment.reply ? (
                                <div className="mt-2 text-sm text-green-700 bg-green-50 p-2 rounded-md">
                                    <p className="font-semibold">Your reply:</p>
                                    <p>{comment.reply.content}</p>
                                </div>
                            ) : replyingTo === comment.id && (
                                <div className="mt-2 space-y-2">
                                    <Textarea value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Write your reply..."/>
                                    <div className="flex gap-2">
                                        <Button size="sm" onClick={handleSendReply}>Send Reply</Button>
                                        <Button size="sm" variant="ghost" onClick={() => setReplyingTo(null)}>Cancel</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                   </div>
                </TableCell>
                <TableCell>
                  <Link href={`/sahitya/${comment.sahityaId}`} className="hover:underline text-sm font-medium">
                    {comment.sahityaTitle}
                  </Link>
                </TableCell>
                <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                        {!comment.reply && replyingTo !== comment.id && (
                             <Button variant="outline" size="sm" onClick={() => handleStartReply(comment.id)}>
                                <Reply className="mr-2 h-3 w-3"/>
                                Reply
                            </Button>
                        )}
                        {!comment.approved && (
                            <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700" onClick={() => handleApprove(comment.id)}>
                                <CheckCircle className="mr-2 h-3 w-3"/>
                                Approve
                            </Button>
                        )}
                         <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(comment.id)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
