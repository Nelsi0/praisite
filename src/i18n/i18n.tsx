import React, { createContext, useContext, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import en from '@/locales/en.json';
import ru from '@/locales/ru.json';
import ua from '@/locales/ua.json';
import chatEn from '@/locales/chat/en.json';
import chatRu from '@/locales/chat/ru.json';
import chatUa from '@/locales/chat/ua.json';

export type Lang = 'en' | 'ru' | 'ua';

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = { en, ru, ua };
const chatDictionaries: Record<Lang, Dict> = { en: chatEn, ru: chatRu, ua: chatUa };

interface I18nContextValue {
  lang: Lang;
  t: (key: string) => string;
  changeLang: (next: Lang) => void;
  basePath: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const lang = (params.lang as Lang) || 'en';

  const dict = useMemo(() => ({
    ...(dictionaries[lang] ?? dictionaries.en),
    ...(chatDictionaries[lang] ?? chatDictionaries.en),
  }), [lang]);

  const value = useMemo<I18nContextValue>(() => ({
    lang,
    t: (key: string) => dict[key] ?? key,
    changeLang: (next: Lang) => {
      const segments = location.pathname.split('/').filter(Boolean);
      if (segments[0] === 'en' || segments[0] === 'ru' || segments[0] === 'ua') {
        segments[0] = next;
      } else {
        segments.unshift(next);
      }
      navigate('/' + segments.join('/') + location.search, { replace: false });
    },
    basePath: (path: string) => `/${lang}${path}`,
  }), [lang, dict, location.pathname, location.search, navigate]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
