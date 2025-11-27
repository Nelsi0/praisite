import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import CaseStudiesGrid from '@/components/case/CaseStudiesGrid';

const CaseStudies: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t } = useI18n();

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('cases.title')}`}</title>
        <meta name="description" content={t('cases.subtitle')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('cases.title')}`} />
        <meta property="og:description" content={t('cases.subtitle')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('cases.title')}`} />
        <meta name="twitter:description" content={t('cases.subtitle')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative">
        <div className="mb-12">
          <h1 className="text-display-1 mb-4">{t('cases.title')}</h1>
          <p className="text-slate text-lg mb-8 max-w-2xl">{t('cases.subtitle')}</p>
        </div>
        <CaseStudiesGrid />
      </main>
    </>
  );
};

export default CaseStudies;
