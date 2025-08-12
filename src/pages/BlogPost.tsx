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

const modules = import.meta.glob('/src/content/blog/*.mdx', { eager: true }) as Record<string, MDXModule>;

const posts = Object.values(modules).map((m) => ({
  Component: m.default,
  meta: m.meta,
}));

const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();

  const post = posts.find((p) => p.meta.slug === slug);

  if (!post) {
    return (
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-2">{t('notFound.title')}</h1>
        <p className="text-slate mt-2">{t('notFound.description')}</p>
      </main>
    );
  }

  const { Component, meta } = post;

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${meta.title}`}</title>
        <meta name="description" content={meta.description || ''} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${meta.title}`} />
        <meta property="og:description" content={meta.description || ''} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${meta.title}`} />
        <meta name="twitter:description" content={meta.description || ''} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: meta.title,
          datePublished: meta.date,
          mainEntityOfPage: canonical,
          author: { '@type': 'Organization', name: 'PRAI Tech' },
          publisher: { '@type': 'Organization', name: 'PRAI Tech' },
        })}</script>
      </Helmet>
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <article className="max-w-3xl">
          <header className="mb-6">
            <h1 className="text-display-1 mb-2">{meta.title}</h1>
            <time className="text-slate text-sm" dateTime={meta.date}>{meta.date}</time>
          </header>
          <Component />
        </article>
      </main>
    </>
  );
};

export default BlogPost;
