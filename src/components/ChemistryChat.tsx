import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Bot, User } from 'lucide-react';
import { ExplanationItem } from './ExplanationItem';
import { MOCK_CHATS } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export const ChemistryChat = () => {
  const [messages, setMessages] = React.useState(MOCK_CHATS);
  const [input, setInput] = React.useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { role: 'user', content: input };
    setMessages([...messages, newMessage]);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: "I'm processing your question about '" + input + "'. In a real app, I'd provide a detailed chemical analysis here.",
        explanation: [
          { step: 1, title: 'Analyze Request', description: 'Reviewing the chemical components mentioned.' },
          { step: 2, title: 'Apply Principles', description: 'Consulting periodic trends and reaction rules.' },
        ]
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[600px] border rounded-xl bg-card shadow-sm overflow-hidden">
      <div className="p-4 border-b bg-muted/50 flex items-center gap-3">
        <Avatar className="h-10 w-10 border-2 border-primary/20">
          <AvatarImage src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/aee3b885-b01f-4c5b-93f5-dfe0bede0acb/ai-tutor-avatar-4426d121-1782938929414.webp" />
          <AvatarFallback><Bot /></AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-bold leading-none">Chemistry Tutor AI</h3>
          <p className="text-xs text-muted-foreground">Online | Ready to help</p>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-muted rounded-tl-none'}`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  {msg.role === 'ai' && (msg as any).explanation && (
                    <ExplanationItem steps={(msg as any).explanation} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t bg-background">
        <div className="flex gap-2">
          <Textarea 
            placeholder="Ask a chemistry question... (e.g., 'What is an exothermic reaction?')"
            className="min-h-[60px] resize-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <Button size="icon" className="h-[60px] w-[60px] shrink-0" onClick={handleSend}>
            <Send className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-[10px] text-center mt-2 text-muted-foreground">
          AI can make mistakes. Verify important chemical calculations.
        </p>
      </div>
    </div>
  );
};
