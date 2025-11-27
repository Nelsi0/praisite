import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useI18n } from '@/i18n/i18n';
import ToC, { TocItem } from '@/components/blog/ToC';
import ShareButtons from '@/components/blog/ShareButtons';
import { MDXProvider } from '@mdx-js/react';
import PostHero from '@/components/blog/PostHero';
import ShareRail from '@/components/blog/ShareRail';
import ReadingProgress from '@/components/blog/ReadingProgress';
import HeadingAnchor from '@/components/blog/HeadingAnchor';
import CodeBlock from '@/components/blog/CodeBlock';
// Types for MDX modules
 type MDXModule = {
  default: React.ComponentType;
  meta: {
    slug: string;
    title: string;
    date: string;
    description?: string;
    cover?: string;
    coverAltKey?: string;
  };
};

const modules = import.meta.glob('/src/content/blog/**/*.mdx', { eager: true }) as Record<string, MDXModule>;

// Language-aware entries and grouping by slug
 type Entry = { lang: 'en' | 'ru' | 'ua'; Component: React.ComponentType; meta: MDXModule['meta'] };
 const entries: Entry[] = Object.entries(modules).map(([path, m]) => {
   const match = path.match(/\/blog\/(en|ru|ua)\/.+\.mdx$/);
   const lang = (match?.[1] as Entry['lang']) || 'en';
   return { lang, Component: m.default, meta: m.meta };
 });
 const grouped = entries.reduce((acc, e) => {
   (acc[e.meta.slug] ||= {} as Record<Entry['lang'], Entry>)[e.lang] = e;
   return acc;
 }, {} as Record<string, Record<Entry['lang'], Entry>>);

const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t, basePath, lang } = useI18n();

  const posts = useMemo(() => {
    const resolved = Object.values(grouped).map((byLang) => byLang[lang] ?? byLang['en']);
    return resolved.filter(Boolean).sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
  }, [lang]);

  const index = posts.findIndex((p) => p.meta.slug === slug);
  const post = posts[index];

const articleRef = useRef<HTMLElement | null>(null);
const [toc, setToc] = useState<TocItem[]>([]);
const [activeId, setActiveId] = useState<string | undefined>(undefined);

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

  // Scroll spy for active section
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (a.target as HTMLElement).offsetTop - (b.target as HTMLElement).offsetTop);
      if (visible[0]) {
        setActiveId((visible[0].target as HTMLElement).id);
      }
    },
    { rootMargin: '0px 0px -70% 0px', threshold: [0, 1] }
  );
  headings.forEach((h) => observer.observe(h));
  return () => observer.disconnect();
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
      <meta property="og:image" content={meta.cover ? `https://praitech.io${meta.cover}` : 'https://praitech.io/placeholder.svg'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`PRAI Tech — ${meta.title}`} />
      <meta name="twitter:description" content={meta.description || ''} />
      <meta name="twitter:image" content={meta.cover ? `https://praitech.io${meta.cover}` : 'https://praitech.io/placeholder.svg'} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.title,
        datePublished: meta.date,
        mainEntityOfPage: canonical,
        image: meta.cover ? [`https://praitech.io${meta.cover}`] : undefined,
        author: { '@type': 'Organization', name: 'PRAI Tech' },
        publisher: { '@type': 'Organization', name: 'PRAI Tech' },
      })}</script>
    </Helmet>
    <Navigation />
    <ReadingProgress targetRef={articleRef as any} />

    <main id="main-content" className="container mx-auto px-6 py-24 overflow-x-clip">
      <PostHero title={meta.title} date={meta.date} cover={meta.cover} coverAlt={(meta as any).coverAltKey ? t((meta as any).coverAltKey) : meta.title} />

      <div className="grid gap-10 lg:grid-cols-[56px_minmax(0,1fr)_256px]">
        <ShareRail url={canonical} title={meta.title} />

        <article ref={articleRef as any} className="content-visibility-auto post-prose">
          <MDXProvider
            components={{
              h2: (props: any) => <HeadingAnchor as="h2" {...props} />,
              h3: (props: any) => <HeadingAnchor as="h3" {...props} />,
              pre: (props: any) => <CodeBlock {...props} />,
              img: (props: any) => (
                <figure className="my-6">
                  <img {...props} loading="lazy" className="w-full rounded-2xl border border-lime/10 bg-midnight/40 shadow-card" />
                  {props.alt ? (
                    <figcaption className="mt-2 text-xs text-slate">{props.alt}</figcaption>
                  ) : null}
                </figure>
              ),
              code: (props: any) => <code className="rounded-md border border-lime/10 bg-midnight/60 px-1.5 py-0.5 text-sm" {...props} />,
            }}
          >
            <Component />
          </MDXProvider>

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

        <ToC items={toc} activeId={activeId} />
      </div>
    </main>
  </>
);
};

export default BlogPost;
