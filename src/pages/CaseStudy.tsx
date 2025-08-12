import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useI18n } from '@/i18n/i18n';
import CaseHero from '@/components/case/CaseHero';
import KpiGrid from '@/components/case/KpiGrid';
import StackBadges from '@/components/case/StackBadges';
import MediaGallery from '@/components/case/MediaGallery';
import SectionNav from '@/components/case/SectionNav';
 type MDXModule = {
  default: React.ComponentType;
  meta: {
    slug: string;
    title: string;
    date: string;
    description?: string;
    client?: string;
    industry?: string;
    image?: string;
    kpis?: { label: string; value: string }[];
    stack?: string[];
    images?: string[];
    videoUrl?: string;
  };
};

const modulesDefault = import.meta.glob('/src/content/cases/*.mdx', { eager: true }) as Record<string, MDXModule>;
const modulesEn = import.meta.glob('/src/content/cases/en/*.mdx', { eager: true }) as Record<string, MDXModule>;
const modulesRu = import.meta.glob('/src/content/cases/ru/*.mdx', { eager: true }) as Record<string, MDXModule>;
const modulesUa = import.meta.glob('/src/content/cases/ua/*.mdx', { eager: true }) as Record<string, MDXModule>;

const CaseStudy: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, lang } = useI18n();

const modulesByLang: Record<string, Record<string, MDXModule>> = { en: modulesEn, ru: modulesRu, ua: modulesUa };
  const selected: Record<string, MDXModule> =
    modulesByLang[lang] && Object.keys(modulesByLang[lang]).length ? modulesByLang[lang] : modulesDefault;

  const cases = Object.values(selected).map((m) => ({
    Component: m.default,
    meta: m.meta,
  }));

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
        <meta property="og:image" content={meta.image || 'https://prai.tech/placeholder.svg'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — Case Study: ${meta.title}`} />
        <meta name="twitter:description" content={meta.description || ''} />
        <meta name="twitter:image" content={meta.image || 'https://prai.tech/placeholder.svg'} />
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
        <div className="max-w-6xl mx-auto">
          <CaseHero meta={meta as any} />
          <KpiGrid kpis={meta.kpis} />
          <StackBadges stack={meta.stack} />

          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <SectionNav />
            </aside>
            <article className="lg:col-span-9 post-prose">
              <Component />
            </article>
          </div>

          <MediaGallery images={meta.images} videoUrl={meta.videoUrl} title={meta.title} />
        </div>
      </main>
    </>
  );
};

export default CaseStudy;
