import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useI18n } from '@/i18n/i18n';
import ToC, { TocItem } from '@/components/blog/ToC';
import ShareButtons from '@/components/blog/ShareButtons';

// Types for MDX modules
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

const allPosts = Object.values(modules).map((m) => ({ Component: m.default, meta: m.meta }));

const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, basePath } = useI18n();

  const posts = useMemo(() =>
    [...allPosts].sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1)), []);

  const index = posts.findIndex((p) => p.meta.slug === slug);
  const post = posts[index];

  const articleRef = useRef<HTMLElement | null>(null);
  const [toc, setToc] = useState<TocItem[]>([]);

  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;
    const headings = Array.from(el.querySelectorAll('h2, h3')) as HTMLElement[];
    const items: TocItem[] = headings.map((h) => {
      const text = h.textContent?.trim() || '';
      const id = (text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
      if (!h.id) h.id = id;
      return { id, text, level: h.tagName === 'H3' ? 3 : 2 };
    });
    setToc(items);
  }, [slug]);

  if (!post) {
    return (
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-2">{t('notFound.title')}</h1>
        <p className="text-slate mt-2">{t('notFound.subtitle')}</p>
      </main>
    );
  }

  const { Component, meta } = post;
  const prev = index > 0 ? posts[index - 1] : null;
  const next = index < posts.length - 1 ? posts[index + 1] : null;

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
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${meta.title}`} />
        <meta name="twitter:description" content={meta.description || ''} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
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
        <div className="flex gap-10">
          <ToC items={toc} />
          <article ref={articleRef as any} className="max-w-3xl">
            <header className="mb-6">
              <h1 className="text-display-1 mb-2">{meta.title}</h1>
              <time className="text-slate text-sm" dateTime={meta.date}>{meta.date}</time>
            </header>
            <Component />
            <hr className="my-8 border-lime/10" />
            <div className="flex items-center justify-between flex-wrap gap-4">
              <ShareButtons url={canonical} title={meta.title} />
              <nav className="flex items-center gap-4 text-sm">
                {prev && (
                  <Link to={basePath(`/blog/${prev.meta.slug}`)} className="text-slate hover:text-white story-link">
                    ← {prev.meta.title}
                  </Link>
                )}
                {next && (
                  <Link to={basePath(`/blog/${next.meta.slug}`)} className="text-slate hover:text-white story-link">
                    {next.meta.title} →
                  </Link>
                )}
              </nav>
            </div>
          </article>
        </div>
      </main>
    </>
  );
};

export default BlogPost;
