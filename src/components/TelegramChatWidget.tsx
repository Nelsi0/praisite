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

interface TelegramChatWidgetProps {
  open: boolean;
  onClose: () => void;
  onFullyClose?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const WEBHOOK_URL = 'https://n8n.praitech.io/webhook/0b5696cd-2cf4-4b9c-a0c8-db56aeaf3960';
const SESSION_KEY = 'tg_chat_session_public_id';

function ensureSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = generateId();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

const TelegramChatWidget: React.FC<TelegramChatWidgetProps> = ({ open, onClose, onFullyClose }) => {
  const { toast } = useToast();
  const { t, lang } = useI18n();
  const sessionId = useMemo(() => ensureSessionId(), []);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [autoNoticeId, setAutoNoticeId] = useState<string | null>(null);
  const autoNoticeRef = useRef<string | null>(null);
  const noticeShownThisMountRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      const a = new Audio('/mp3/plyus_org-z_uk-u_edomleniya-4.mp3');
      a.preload = 'auto';
      a.volume = 1;
      audioRef.current = a;
    } catch {
      audioRef.current = null;
    }
  }, []);

  const fallbackBeep = () => {
    try {
      const AudioCtx: typeof AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) audioContextRef.current = new AudioCtx();
      const ctx = audioContextRef.current;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 880; // Hz
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.2);
    } catch {
      // ignore audio errors
    }
  };

  const playNotification = () => {
    const a = audioRef.current;
    if (a) {
      try {
        a.pause();
        a.currentTime = 0;
        const p = a.play();
        const timer = setTimeout(() => {
          try { a.pause(); a.currentTime = 0; } catch {}
        }, 1000);
        if (p && typeof (p as any).catch === 'function') {
          (p as Promise<void>).catch(() => { clearTimeout(timer); fallbackBeep(); });
        }
        return;
      } catch {
        // fall through to beep
      }
    }
    fallbackBeep();
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: t('chat.consultantWelcome'),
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
      prev.map((m) => (m.id === 'welcome' ? { ...m, content: t('chat.consultantWelcome') } : m))
    );
  }, [lang, t]);

  useEffect(() => {
    const channel = supabase
      .channel(`tg-chat-${sessionId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `session_public_id=eq.${sessionId}` },
        (payload) => {
          const row = payload.new as any;
          if (row.role !== 'user') {
            const toRemoveId = autoNoticeRef.current;
            setMessages((prev) => {
              const cleaned = toRemoveId ? prev.filter((m) => m.id !== toRemoveId) : prev;
              return [
                ...cleaned,
                { id: String(row.id), role: 'assistant', content: String(row.content) },
              ];
            });
            if (toRemoveId) {
              setAutoNoticeId(null);
              autoNoticeRef.current = null;
            }
            // nothing to do with waiting flags anymore; auto-notice is one-time per session
            playNotification();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg: ChatMessage = { id: generateId(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);

    // Auto notice: show once per page load (first user message of the visit)
    try {
      if (!noticeShownThisMountRef.current) {
        const id = generateId();
        setAutoNoticeId(id);
        autoNoticeRef.current = id;
        setMessages((prev) => [
          ...prev,
          { id, role: 'assistant', content: t('chat.consultantAutoNotice') },
        ]);
        noticeShownThisMountRef.current = true;
      }
    } catch {}
    setInput('');
    setLoading(true);

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          session_public_id: sessionId,
          content: text,
          locale: lang,
          page: typeof location !== 'undefined' ? location.pathname : undefined,
          user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
        }),
      });
    } catch (err: any) {
      const assistantMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: t('chat.n8nUnavailable.inline'),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      toast({
        title: t('chat.n8nUnavailable.title'),
        description: err?.message || t('chat.n8nUnavailable.desc'),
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
          <DrawerTitle>{t('chat.consultantTitle')}</DrawerTitle>
          <DrawerDescription>{t('chat.consultantSubtitle')}</DrawerDescription>
        </DrawerHeader>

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
          {/* typing indicator hidden for consultant chat */}
          <div ref={endRef} />
        </div>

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
        <div className="flex items-center justify-between px-4 py-3 border-b bg-card/60 backdrop-blur-sm">
          <div>
            <h2 className="text-sm font-semibold">{t('chat.consultantTitle')}</h2>
            <p className="text-xs text-muted-foreground">{t('chat.consultantSubtitle')}</p>
          </div>
          <button
            aria-label={t('chat.closeAria')}
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon />
          </button>
        </div>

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
          {/* typing indicator hidden for consultant chat */}
          <div ref={endRef} />
        </div>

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

      {onFullyClose && (
        <button aria-hidden className="sr-only" onClick={onFullyClose} />
      )}
    </div>
  );
};

export default TelegramChatWidget;


