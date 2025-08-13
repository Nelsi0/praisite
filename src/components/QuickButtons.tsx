import React, { useEffect, useState } from 'react';
import { Send, MessageCircle, Bot, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ChatWidget from '@/components/ChatWidget';
import { useI18n } from '@/i18n/i18n';

const TELEGRAM_URL = 'https://t.me/praitech';

const QuickButtons: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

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
          <Send className="w-5 h-5" />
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

        {/* Petal: Chat */}
        <button
          type="button"
          aria-label="Open AI chat"
          onClick={() => {
            setOpen(false);
            setChatOpen(true);
          }}
          className={`group absolute inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-secondary-foreground shadow-glow hover:shadow-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 ease-out ${
            open ? 'opacity-100 scale-100 -translate-x-20' : 'opacity-0 scale-0 translate-x-0'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          <Bot className="w-5 h-5" />
        </button>

        {/* Main contact button */}
        <button
          type="button"
          aria-label={open ? 'Close contact menu' : 'Open contact menu'}
          onClick={() => setOpen((v) => !v)}
          className="group inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-royal-glow hover:shadow-glow-hover transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>

      {/* Chat widget */}
      <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} onFullyClose={closeAll} />
    </div>
  );
};

export default QuickButtons;
