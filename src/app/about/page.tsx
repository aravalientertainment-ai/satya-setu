'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative h-64 w-full rounded-lg overflow-hidden mb-12">
        <Image
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2940&auto=format&fit=crop"
          alt="Library background"
          fill
          className="object-cover"
          data-ai-hint="library books"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-5xl font-headline font-bold text-white">About SatyaSetu</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>
                SatyaSetu was born from a simple yet profound idea: to create a modern, accessible, and vibrant digital home for Indian literature. In an age of fleeting content, we aim to build a bridge (Setu) to the timeless truths (Satya) embedded in our rich literary heritage.
              </p>
              <p>
                Our mission is to provide a platform where classic and contemporary Indian voices can flourish, where ancient couplets and modern stories can coexist, and where readers from all walks of life can discover the magic of words. We believe in the power of literature to inspire, to connect, and to transcend boundaries.
              </p>
              <p>
                This is a non-commercial, copyright-free platform dedicated to the pure joy of reading and sharing.
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                    We envision a future where technology and tradition merge to make Indian literature more engaging than ever. Through features like smart audio generation, multilingual support, and community engagement, we hope to foster a new generation of readers and writers who are deeply connected to their cultural roots.
                </p>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader className="items-center">
                <Avatar className="h-32 w-32 border-4 border-primary">
                    <AvatarImage src="https://picsum.photos/seed/hs-meena/200/200" alt="HS Meena" data-ai-hint="indian man" />
                    <AvatarFallback className="text-5xl">HM</AvatarFallback>
                </Avatar>
              <CardTitle className="pt-4">Meet the Founder</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <h3 className="text-xl font-bold font-headline text-primary">HS Meena</h3>
              <p className="text-sm text-muted-foreground">Deeg, Rajasthan</p>
              <p className="mt-4 text-sm">
                HS Meena, the visionary behind SatyaSetu, is a passionate advocate for Indian culture and literature. With a background in technology and a deep love for the arts, he embarked on this journey to create a space where the beauty of Indian Sahitya could be preserved and celebrated for generations to come.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
