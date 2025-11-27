import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import ChatWidget from '@/components/ChatWidget';
import TelegramChatWidget from '@/components/TelegramChatWidget';
import { useI18n } from '@/i18n/i18n';

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"></path>
    <path d="M22 2 11 13"></path>
  </svg>
);

const MessageCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
  </svg>
);

const BotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8"></path>
    <rect width="16" height="12" x="4" y="8" rx="2"></rect>
    <path d="M2 14h2"></path>
    <path d="M20 14h2"></path>
    <path d="M15 13v2"></path>
    <path d="M9 13v2"></path>
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

const TELEGRAM_URL = 'https://t.me/praitech';
const CHATBOT_ENABLED = false; // keep AI assistant hidden
const TELEGRAM_CHAT_ENABLED = true; // enable new Telegram chat

const QuickButtons: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false); // legacy AI chat (hidden)
  const [tgChatOpen, setTgChatOpen] = useState(false); // new Telegram relay chat

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const { t } = useI18n();
  const WHATSAPP_URL = `https://wa.me/1234567890?text=${encodeURIComponent(t('chat.whatsappDefaultText'))}`;

  const closeAll = () => {
    setOpen(false);
    setChatOpen(false);
  };
  return (
    <div className="fixed right-[calc(env(safe-area-inset-right,0)+1.5rem)] bottom-[calc(env(safe-area-inset-bottom,0)+1.5rem)] z-50">
      {/* Backdrop to close on outside click */}
      {open && (
        <button
          aria-hidden
          className="fixed inset-0 cursor-default bg-transparent"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Speed dial container */}
      <div className="relative flex items-center justify-center">
        {/* Petal: Telegram */}
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on Telegram"
          className={`group absolute inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-royal-glow hover:shadow-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 ease-out ${
            open ? 'opacity-100 scale-100 -translate-y-20' : 'opacity-0 scale-0 translate-y-0'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          <SendIcon />
        </a>

        {/* Petal: WhatsApp */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`group absolute inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-glow hover:shadow-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 ease-out ${
            open ? 'opacity-100 scale-100 -translate-y-14 -translate-x-14' : 'opacity-0 scale-0 translate-x-0 translate-y-0'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          <FaWhatsapp className="w-5 h-5" />
        </a>

        {/* Petal: Telegram Chat (new) */}
        {TELEGRAM_CHAT_ENABLED && (
          <button
            type="button"
            aria-label="Open Telegram chat"
            onClick={() => {
              setOpen(false);
              setTgChatOpen(true);
            }}
            className={`group absolute inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-secondary-foreground shadow-glow hover:shadow-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 ease-out ${
              open ? 'opacity-100 scale-100 -translate-x-20' : 'opacity-0 scale-0 translate-x-0'
            }`}
            style={{ willChange: 'transform, opacity' }}
          >
            <BotIcon />
          </button>
        )}

        {/* Main contact button */}
        <button
          type="button"
          aria-label={open ? 'Close contact menu' : 'Open contact menu'}
          onClick={() => setOpen((v) => !v)}
          className="group inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-royal-glow hover:shadow-glow-hover transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          <span className="w-6 h-6 inline-flex items-center justify-center">
            {open ? <XIcon /> : <MessageCircleIcon />}
          </span>
        </button>
      </div>

      {CHATBOT_ENABLED && (
        <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} onFullyClose={closeAll} />
      )}

      {TELEGRAM_CHAT_ENABLED && (
        <TelegramChatWidget open={tgChatOpen} onClose={() => setTgChatOpen(false)} onFullyClose={closeAll} />
      )}
    </div>
  );
};

export default QuickButtons;
