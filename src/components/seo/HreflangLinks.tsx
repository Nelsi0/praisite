import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';

const HreflangLinks: React.FC = () => {
  const { pathname } = useLocation();
  const { lang } = useI18n();

  const host = 'https://prai.tech';
  const langs: Array<'en' | 'ru' | 'ua'> = ['en', 'ru', 'ua'];
  const segments = pathname.split('/').filter(Boolean);

  const buildPath = (target: 'en' | 'ru' | 'ua') => {
    const copy = [...segments];
    if (copy[0] === 'en' || copy[0] === 'ru' || copy[0] === 'ua') {
      copy[0] = target;
    } else {
      copy.unshift(target);
    }
    return `/${copy.join('/')}`;
  };

  return (
    <Helmet>
      {/* x-default */}
      <link rel="alternate" hrefLang="x-default" href={`${host}${buildPath('en')}`} />
      {langs.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={`${host}${buildPath(l)}`} />
      ))}
    </Helmet>
  );
};

export default HreflangLinks;
