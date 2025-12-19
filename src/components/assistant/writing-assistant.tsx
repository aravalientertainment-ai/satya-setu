'use client';

import { useState } from 'react';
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


type Message = {
    role: 'user' | 'model';
    content: { text: string }[];
};


export default function WritingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { language } = useLanguage();

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage: Message = { role: 'user', content: [{ text: message }] };
    setHistory(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    const { reply, error } = await chatAction({
        message,
        language,
        history,
    });
    
    setIsLoading(false);

    if (error) {
        const errorMessage: Message = { role: 'model', content: [{ text: `Sorry, I encountered an error: ${error}` }] };
        setHistory(prev => [...prev, errorMessage]);
    } else if (reply) {
        const assistantMessage: Message = { role: 'model', content: [{ text: reply }] };
        setHistory(prev => [...prev, assistantMessage]);
    }
  };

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
            <Card className="w-[350px] h-[500px] flex flex-col shadow-2xl">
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
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
                    {history.map((msg, index) => (
                      <div
                        key={index}
                        className={cn(
                          'flex items-end gap-2',
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        <div
                          className={cn(
                            'max-w-[80%] rounded-lg p-3 text-sm',
                            msg.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          )}
                        >
                          {msg.content[0].text}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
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
