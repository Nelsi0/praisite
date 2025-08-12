import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const Academy: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.academy')}`}</title>
        <meta name="description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.academy')}`} />
        <meta property="og:description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.academy')}`} />
        <meta name="twitter:description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">{t('nav.academy')}</h1>
        <p className="text-slate max-w-3xl">Course grid and details coming soon.</p>
      </main>
    </>
  );
};

export default Academy;
