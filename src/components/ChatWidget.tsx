import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface ChatWidgetProps {
  open: boolean;
  onClose: () => void;
  onFullyClose?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ open, onClose, onFullyClose }) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm your AI assistant. Ask me anything about our products and services.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Try calling the edge function (will fail until OPENAI_API_KEY is configured)
      const { data, error } = await supabase.functions.invoke('generate-with-ai', {
        body: { prompt: text },
      });

      if (error) throw error;

      const reply = (data as any)?.generatedText || '...';
      const assistantMsg: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: String(reply) };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      // Graceful fallback when function is not available yet
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content:
          'I cannot access the AI service right now. Please try again later. If you are the site owner, add OPENAI_API_KEY to Supabase secrets.',
      };
      setMessages((prev) => [...prev, assistantMsg]);
      toast({
        title: 'AI unavailable',
        description:
          err?.message || 'The AI service is not configured yet. Set OPENAI_API_KEY in Supabase secrets.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 animate-enter">
      <div className="w-[22rem] max-w-[calc(100vw-2rem)] h-[28rem] bg-background text-foreground border rounded-xl shadow-royal-glow flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-card/60 backdrop-blur-sm">
          <div>
            <h2 className="text-sm font-semibold">AI Assistant</h2>
            <p className="text-xs text-muted-foreground">Ask about solutions, pricing, or anything else</p>
          </div>
          <button
            aria-label="Close chat"
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={
                m.role === 'user'
                  ? 'ml-auto max-w-[85%] rounded-lg bg-primary text-primary-foreground px-3 py-2 text-sm shadow'
                  : 'mr-auto max-w-[85%] rounded-lg bg-muted text-foreground px-3 py-2 text-sm shadow'
              }
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="mr-auto max-w-[85%] rounded-lg bg-muted text-foreground px-3 py-2 text-sm shadow">
              <span className="opacity-70">Assistant is typing…</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t p-2 flex gap-2">
          <input
            aria-label="Your message"
            className="flex-1 bg-background border rounded-md px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" size="sm" disabled={!canSend} className="gap-1">
            <Send className="w-4 h-4" />
            Send
          </Button>
        </form>
      </div>

      {/* Optional full close below widget */}
      {onFullyClose && (
        <button aria-hidden className="sr-only" onClick={onFullyClose} />
      )}
    </div>
  );
};

export default ChatWidget;
