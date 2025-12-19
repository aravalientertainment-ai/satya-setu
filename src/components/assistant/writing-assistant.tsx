'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/lib/i18n';
import { chatAction } from '@/app/actions';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Link from 'next/link';


type Message = {
    role: 'user' | 'model' | 'tool';
    content: {
        text?: string;
        toolRequest?: { name: string; input: any };
        toolResponse?: { name: string; output: any };
    }[];
};


export default function WritingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { language } = useLanguage();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [history]);

  const handleSend = async (messageContent?: string) => {
    const currentMessage = messageContent || message;
    if (!currentMessage.trim()) return;

    const userMessage: Message = { role: 'user', content: [{ text: currentMessage }] };
    const newHistory = [...history, userMessage];
    setHistory(newHistory);
    setMessage('');
    setIsLoading(true);

    let finalResponseReceived = false;
    let tempHistory = newHistory;

    while (!finalResponseReceived) {
        const { reply, error } = await chatAction({
            message: currentMessage,
            language,
            history: tempHistory,
        });
        
        if (error) {
            const errorMessage: Message = { role: 'model', content: [{ text: `Sorry, I encountered an error: ${error}` }] };
            setHistory(prev => [...prev, errorMessage]);
            finalResponseReceived = true;
        } else if (reply?.text) {
            const assistantMessage: Message = { role: 'model', content: [{ text: reply.text }] };
            setHistory(prev => [...prev, assistantMessage]);
            finalResponseReceived = true;
        } else if (reply?.toolRequest) {
             const toolRequestMessage: Message = { role: 'model', content: [reply] };
             setHistory(prev => [...prev, toolRequestMessage]);
             // Add a temporary text message to show what the tool is doing
             const toolStatusMessage: Message = { role: 'model', content: [{text: `Searching for \`${reply.toolRequest.input}\`...`}]};
             setHistory(prev => [...prev, toolStatusMessage]);


            // This is the tool call from the LLM. We need to call the action again with the tool response.
            const { reply: toolReply, error: toolError } = await chatAction({
                language,
                history: [...tempHistory, toolRequestMessage]
            });
            if (toolError) {
                 const errorMessage: Message = { role: 'model', content: [{ text: `Sorry, I encountered an error using a tool: ${toolError}` }] };
                setHistory(prev => [...prev, errorMessage]);
                finalResponseReceived = true;
            } else if (toolReply?.toolResponse) {
                const toolResponseMessage: Message = { role: 'tool', content: [toolReply] };
                // Replace the temporary status message with the actual tool response
                setHistory(prev => [...prev.slice(0, -1), toolResponseMessage]);
                tempHistory = [...tempHistory, toolRequestMessage, toolResponseMessage];
                // Loop continues to get the final text response from the LLM
            }
        }
    }
    setIsLoading(false);
  };

  const renderContent = (contentItem: Message['content'][0]) => {
      if (contentItem.text) {
          return <div dangerouslySetInnerHTML={{ __html: contentItem.text.replace(/(\/sahitya\/\d+)/g, '<a href="$1" class="text-primary underline" target="_blank">link</a>') }} />;
      }
      if (contentItem.toolRequest) {
          return <div className="text-xs text-muted-foreground italic">Tool call: {contentItem.toolRequest.name}</div>
      }
      if (contentItem.toolResponse) {
          const output = contentItem.toolResponse.output;
          let content = null;
          if (Array.isArray(output)) { // Search results
              content = output.map((item: any) => (
                  <div key={item.id} className="p-2 border-t">
                      <Link href={`/sahitya/${item.id}`} className="font-semibold text-primary hover:underline" target="_blank">{item.title}</Link>
                      <p className="text-xs">by {item.author}</p>
                  </div>
              ));
          } else { // Plagiarism check
              content = (
                <div className="p-2 border-t">
                    <p>Plagiarized: <span className={cn('font-bold', output.isPlagiarized ? 'text-destructive' : 'text-green-600')}>{output.isPlagiarized ? 'Yes' : 'No'}</span></p>
                    <p>Confidence: {Math.round(output.confidenceScore * 100)}%</p>
                    {output.isPlagiarized && <p>Reason: {output.reason}</p>}
                </div>
              )
          }

          return (
            <div>
                 <div className="text-xs text-muted-foreground italic border-b pb-1 mb-1">Tool result: {contentItem.toolResponse.name}</div>
                 <div className="space-y-1">{content}</div>
            </div>
          );
      }
      return null;
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button onClick={() => setIsOpen(!isOpen)} size="icon" className="w-16 h-16 rounded-full shadow-lg">
          <AnimatePresence>
            {isOpen ? <X size={32} /> : <Bot size={32} />}
          </AnimatePresence>
          <span className="sr-only">Toggle Writing Assistant</span>
        </Button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40"
          >
            <Card className="w-[400px] h-[600px] flex flex-col shadow-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Avatar>
                        <AvatarImage src="https://picsum.photos/seed/assistant/100" />
                        <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    Sahitya Sahayak
                </CardTitle>
                <CardDescription>Your AI writing partner.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                  <div className="space-y-4">
                    {history.map((msg, index) => (
                      <div
                        key={index}
                        className={cn(
                          'flex items-end gap-2',
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                         {msg.role !== 'user' && msg.role !== 'tool' && <Avatar className="h-6 w-6"><AvatarImage src="https://picsum.photos/seed/assistant/100" /><AvatarFallback>AI</AvatarFallback></Avatar>}
                        <div
                          className={cn(
                            'max-w-[85%] rounded-lg p-3 text-sm',
                            msg.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : msg.role === 'tool' ? 'bg-muted/50 border text-xs w-full' : 'bg-muted'
                          )}
                        >
                          {renderContent(msg.content[0])}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start items-center gap-2">
                            <Avatar className="h-6 w-6"><AvatarImage src="https://picsum.photos/seed/assistant/100" /><AvatarFallback>AI</AvatarFallback></Avatar>
                            <div className="bg-muted p-3 rounded-lg">
                                <Loader2 className="h-5 w-5 animate-spin" />
                            </div>
                        </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex w-full items-center space-x-2"
                >
                  <Input
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button type="submit" size="icon" disabled={isLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
