'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2, Mic } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { searchAction } from '@/app/actions';
import type { SearchOutput } from '@/ai/flows/search-flow';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';


export default function SmartSearchBar() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchOutput | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const router = useRouter();
  const isMobile = useIsMobile();
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        handleSearch(undefined, transcript); // Pass transcript directly
        setIsListening(false);
      };
      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      setRecognition(recognitionInstance);
      recognitionRef.current = recognitionInstance;
    }
  }, []);


  const handleSearch = async (e?: React.FormEvent, directQuery?: string) => {
    e?.preventDefault();
    const currentQuery = directQuery || query;
    if (!currentQuery) return;

    setIsLoading(true);
    const { results: searchResults, error } = await searchAction(currentQuery);
    setIsLoading(false);
    
    if (error) {
      console.error(error);
      return;
    }
    
    setResults(searchResults);
    setPopoverOpen(true);
  };
  
  const handleVoiceSearch = () => {
    const recognitionInstance = recognitionRef.current;
    if (recognitionInstance && !isListening) {
      setIsListening(true);
      recognitionInstance.start();
    }
  };

  if (isMobile) {
      return (
           <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Search</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-screen max-w-sm" align="end">
                  <form onSubmit={handleSearch} className="flex w-full items-center space-x-2">
                    <div className="relative flex-1">
                        <Input
                            type="text"
                            placeholder="Search for literature, authors, moods..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="pr-10"
                        />
                         <Button type="button" size="icon" variant="ghost" className={`absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 ${isListening ? 'text-primary animate-pulse' : ''}`} onClick={handleVoiceSearch} disabled={!recognition}>
                            <Mic className="h-4 w-4"/>
                        </Button>
                    </div>
                    <Button type="submit" size="icon" disabled={isLoading}>
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                </form>
                 {results && (
                    <div className="mt-4 space-y-2">
                        {results.length > 0 ? results.map(item => (
                            <Link href={`/sahitya/${item.id}`} key={item.id} className="block hover:bg-accent p-2 rounded-md" onClick={() => setPopoverOpen(false)}>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-sm text-muted-foreground">by {item.author}</p>
                            </Link>
                        )) : <p className="text-sm text-muted-foreground text-center">No results found.</p>}
                    </div>
                )}
              </PopoverContent>
           </Popover>
      )
  }

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <div className="relative w-full">
         <PopoverTrigger asChild>
            <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for literature, authors, moods..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setPopoverOpen(true);
                    }}
                    className="w-full pl-10 pr-10"
                    onFocus={() => setPopoverOpen(true)}
                />
                 {isLoading && <Loader2 className="absolute right-10 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin" />}
                 <Button type="button" size="icon" variant="ghost" className={`absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 ${isListening ? 'text-primary animate-pulse' : ''}`} onClick={handleVoiceSearch} disabled={!recognition}>
                    <Mic className="h-4 w-4"/>
                    <span className="sr-only">Search by voice</span>
                </Button>
            </form>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)]">
            {!results && !isLoading && <p className="text-sm text-muted-foreground text-center">Start typing to see search results.</p>}
            {isLoading && <div className="flex justify-center items-center p-4"><Loader2 className="h-6 w-6 animate-spin" /></div>}
             {results && (
                <div className="space-y-1">
                    {results.length > 0 ? results.map(item => (
                         <Link href={`/sahitya/${item.id}`} key={item.id} className="block hover:bg-accent p-2 rounded-md" onClick={() => setPopoverOpen(false)}>
                            <p className="font-semibold">{item.title}</p>
                            <p className="text-sm text-muted-foreground">by {item.author}</p>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.excerpt}</p>
                        </Link>
                    )) : <p className="text-sm text-muted-foreground text-center">No results found.</p>}
                </div>
            )}
        </PopoverContent>
      </div>
    </Popover>
  );
}
