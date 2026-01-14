import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/i18n/i18n';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from '@/components/ui/drawer';
import { useIsMobile } from '@/hooks/use-mobile';
import { generateId } from '@/lib/utils';

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"></path>
    <path d="M22 2 11 13"></path>
  </svg>
);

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
  const { t, lang } = useI18n();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: t('chat.welcome'),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const isMobile = useIsMobile();
  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, content: t('chat.welcome') } : m))
    );
  }, [lang, t]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg: ChatMessage = { id: generateId(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Try calling the edge function (will fail until OPENAI_API_KEY is configured)
      const { data, error } = await supabase.functions.invoke('generate-with-ai', {
        body: { prompt: text },
      });

      if (error) throw error;

      const reply = (data as any)?.generatedText || '...'; //gfd
      const assistantMsg: ChatMessage = { id: generateId(), role: 'assistant', content: String(reply) };
      
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      // Graceful fallback when function is not available yet
      const assistantMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: t('chat.unavailable.inline'),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      toast({
        title: t('chat.unavailable.title'),
        description: err?.message || t('chat.unavailable.desc'),
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return isMobile ? (
    <Drawer open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DrawerContent className="h-[85dvh] max-h-[85dvh] rounded-t-2xl p-0">
        <DrawerHeader className="px-4 py-3">
          <DrawerTitle>{t('chat.title')}</DrawerTitle>
          <DrawerDescription>{t('chat.subtitle')}</DrawerDescription>
        </DrawerHeader>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 no-scrollbar">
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
              <span className="opacity-70">{t('chat.typing')}</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t p-2 flex gap-2 sticky bottom-0 bg-background">
          <input
            aria-label={t('chat.inputAria')}
            className="flex-1 bg-background border rounded-md px-3 py-2 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder={t('chat.placeholder')}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" size="sm" disabled={!canSend} className="gap-1">
            <SendIcon />
            {t('chat.send')}
          </Button>
        </form>
      </DrawerContent>
    </Drawer>
  ) : (
    <div className="fixed bottom-24 right-6 z-50 animate-enter">
      <div className="w-[22rem] max-w-[calc(100vw-2rem)] h-[28rem] bg-background text-foreground border rounded-xl shadow-royal-glow flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-card/60 backdrop-blur-sm">
          <div>
            <h2 className="text-sm font-semibold">{t('chat.title')}</h2>
            <p className="text-xs text-muted-foreground">{t('chat.subtitle')}</p>
          </div>
          <button
            aria-label={t('chat.closeAria')}
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 no-scrollbar">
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
              <span className="opacity-70">{t('chat.typing')}</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t p-2 flex gap-2">
          <input
            aria-label={t('chat.inputAria')}
            className="flex-1 bg-background border rounded-md px-3 py-2 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder={t('chat.placeholder')}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <Button type="submit" size="sm" disabled={!canSend} className="gap-1">
            <SendIcon />
            {t('chat.send')}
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
