import React from 'react';
import { useI18n } from '@/i18n/i18n';
import { useNavigate } from 'react-router-dom';
import { animate } from 'motion';

const LanguageSwitcher: React.FC = () => {
  const { lang, changeLang } = useI18n();
  const navigate = useNavigate();

  const onSwitch = (next: 'en' | 'ru' | 'ua') => {
    if (next === lang) return;
    const el = document.getElementById('lang-label');
    if (el) {
      animate(el, { opacity: [1, 0, 1] }, { duration: 0.4 });
    }
    changeLang(next);
  };

  const pill = (code: 'en' | 'ru' | 'ua') => (
    <button
      key={code}
      onClick={() => onSwitch(code)}
      className={`px-3 py-1 rounded-full text-xs border transition-colors ${
        lang === code ? 'border-lime text-lime' : 'border-lime/20 text-slate hover:text-white'
      }`}
      aria-current={lang === code}
    >
      {code.toUpperCase()}
    </button>
  );

  return (
    <div className="flex items-center space-x-1" aria-label="Language switcher">
      <span id="lang-label" className="sr-only">Language</span>
      {(['en','ru','ua'] as const).map(pill)}
    </div>
  );
};

export default LanguageSwitcher;
