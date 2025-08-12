import React from 'react';
import { Send, Phone } from 'lucide-react';

const QuickButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href="https://t.me/praitech"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on Telegram"
        className="group inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-royal-glow hover:shadow-glow-hover transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Send className="w-5 h-5" />
      </a>
      <a
        href="https://wa.me/1234567890?text=Hello%20PRAI%20Tech"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-glow hover:shadow-glow-hover transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
};

export default QuickButtons;
