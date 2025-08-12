import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const Blog: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, basePath } = useI18n();

  type MDXModule = { default: React.ComponentType; meta: { slug: string; title: string; date: string; description?: string } };
  const modules = import.meta.glob('/src/content/blog/*.mdx', { eager: true }) as Record<string, MDXModule>;
  const posts = Object.values(modules)
    .map((m) => m.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.blog')}`}</title>
        <meta name="description" content="Insights on AI automations, product building, and growth." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.blog')}`} />
        <meta property="og:description" content="Insights on AI automations, product building, and growth." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.blog')}`} />
        <meta name="twitter:description" content="Insights on AI automations, product building, and growth." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "BlogPosting", headline: p.title, datePublished: p.date, url: `https://prai.tech${basePath(`/blog/${p.slug}`)}` }
            }))
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">{t('nav.blog')}</h1>
        <section className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
              <time className="text-slate/70 text-xs" dateTime={p.date}>{p.date}</time>
              <h2 className="text-white mt-2 text-lg font-semibold">
                {t(`blog.posts.${p.slug}.title`) !== `blog.posts.${p.slug}.title` ? t(`blog.posts.${p.slug}.title`) : p.title}
              </h2>
              <a href={basePath(`/blog/${p.slug}`)} className="text-royal hover:underline text-sm mt-3 inline-block" aria-label={`${t('blog.read')}: ${t(`blog.posts.${p.slug}.title`) !== `blog.posts.${p.slug}.title` ? t(`blog.posts.${p.slug}.title`) : p.title}`}>
                {t('blog.read')}
              </a>
            </article>
          ))}
        </section>
      </main>
    </>
  );
};

export default Blog;
