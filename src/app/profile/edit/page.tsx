'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

// Mock data, in a real app, this would come from a user session
const currentUser = {
    name: 'Kabir Das',
    email: 'kabir.das@example.com',
    bio: 'A mystical poet and saint of India, whose writings have greatly influenced the Bhakti movement.',
    avatarUrl: 'https://images.unsplash.com/photo-1580893472468-01373fe4c97e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdCUyMHBlcnNvbnxlbnwwfHx8fDE3NjYwMjIxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    role: 'Poet'
};

const profileFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  bio: z.string().max(300, 'Bio must not be longer than 300 characters.').optional(),
  avatarUrl: z.string().url('Invalid URL').optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;


export default function EditProfilePage() {
    const { toast } = useToast();
    const [avatarPreview, setAvatarPreview] = useState<string | undefined>(currentUser.avatarUrl);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            name: currentUser.name,
            bio: currentUser.bio,
            avatarUrl: currentUser.avatarUrl,
        },
        mode: 'onChange',
    });

    const onSubmit = (data: ProfileFormValues) => {
        console.log("Profile updated:", data);
        toast({
            title: 'Profile Updated',
            description: 'Your profile has been successfully updated.',
        });
    };

    const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setAvatarPreview(result);
                form.setValue('avatarUrl', result, { shouldValidate: true });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-headline font-bold text-primary mb-8">
          Edit Your Profile
        </h1>
        <Card>
            <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>Customize your public presence.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={avatarPreview} alt={currentUser.name} />
                                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                             <Button asChild variant="outline">
                                <label htmlFor="avatar-upload">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload Photo
                                    <Input id="avatar-upload" type="file" className="sr-only" onChange={handleAvatarUpload} accept="image/*" />
                                </label>
                            </Button>
                        </div>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Your name" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Bio</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Tell us a little bit about yourself"
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Update Profile</Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
      </div>
    );
  }
  
