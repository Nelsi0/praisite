import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useI18n } from '@/i18n/i18n';

type MDXModule = {
  default: React.ComponentType;
  meta: {
    slug: string;
    title: string;
    date: string;
    description?: string;
  };
};

const modules = import.meta.glob('/src/content/cases/*.mdx', { eager: true }) as Record<string, MDXModule>;

const cases = Object.values(modules).map((m) => ({
  Component: m.default,
  meta: m.meta,
}));

const CaseStudy: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();

  const item = cases.find((c) => c.meta.slug === slug);

  if (!item) {
    return (
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-2">{t('notFound.title')}</h1>
        <p className="text-slate mt-2">{t('notFound.description')}</p>
      </main>
    );
  }

  const { Component, meta } = item;

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — Case Study: ${meta.title}`}</title>
        <meta name="description" content={meta.description || ''} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — Case Study: ${meta.title}`} />
        <meta property="og:description" content={meta.description || ''} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — Case Study: ${meta.title}`} />
        <meta name="twitter:description" content={meta.description || ''} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CaseStudy',
          headline: meta.title,
          datePublished: meta.date,
          mainEntityOfPage: canonical,
          author: { '@type': 'Organization', name: 'PRAI Tech' },
          publisher: { '@type': 'Organization', name: 'PRAI Tech' },
          description: meta.description || ''
        })}</script>
      </Helmet>
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <article className="max-w-3xl">
          <header className="mb-6">
            <h1 className="text-display-1 mb-2">Case Study: {meta.title}</h1>
            <time className="text-slate text-sm" dateTime={meta.date}>{meta.date}</time>
          </header>
          <Component />
        </article>
      </main>
    </>
  );
};

export default CaseStudy;
