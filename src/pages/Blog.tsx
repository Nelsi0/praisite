import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import FeaturedPost from '@/components/blog/FeaturedPost';
import BlogCard from '@/components/blog/BlogCard';
import FiltersBar from '@/components/blog/FiltersBar';
const Blog: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, basePath, lang } = useI18n();

  type MDXModule = { default: React.ComponentType; meta: { slug: string; title: string; date: string; description?: string; cover?: string; coverAltKey?: string; tags?: string[]; featured?: boolean } };
  const modules = import.meta.glob('/src/content/blog/**/*.mdx', { eager: true }) as Record<string, MDXModule>;

  type Entry = { lang: 'en' | 'ru' | 'ua'; meta: MDXModule['meta'] };
  const entries: Entry[] = Object.entries(modules).map(([path, m]) => {
    const match = path.match(/\/blog\/(en|ru|ua)\/.+\.mdx$/);
    const entryLang = (match?.[1] as Entry['lang']) || 'en';
    return { lang: entryLang, meta: m.meta };
  });

  const grouped: Record<string, Record<Entry['lang'], Entry>> = {};
  entries.forEach((e) => {
    (grouped[e.meta.slug] ||= {} as Record<Entry['lang'], Entry>)[e.lang] = e;
  });

  const rawPosts = Object.values(grouped)
    .map((byLang) => byLang[lang] || byLang['en'])
    .filter(Boolean)
    .map((e) => e!.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const computeAlt = (coverAltKey?: string, title?: string) => {
    if (!coverAltKey) return title || '';
    const translated = t(coverAltKey);
    return translated !== coverAltKey ? translated : (title || '');
  };

  const posts = rawPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    description: p.description,
    cover: p.cover,
    alt: computeAlt(p.coverAltKey, p.title),
    tags: (p.tags || []).map((x) => x.toLowerCase()),
    featured: p.featured === true,
    href: basePath(`/blog/${p.slug}`),
  }));

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const restPosts = posts.filter((p) => p.slug !== featuredPost?.slug);

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags || [])));

  // Search param filter
  const sp = new URLSearchParams(window.location.search);
  const activeTag = sp.get('tag');
  const filtered = activeTag ? restPosts.filter((p) => p.tags?.includes((activeTag || '').toLowerCase())) : restPosts;

  // Spotlight vars handler
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    (e.currentTarget as HTMLElement).style.setProperty('--mx', `${mx}px`);
    (e.currentTarget as HTMLElement).style.setProperty('--my', `${my}px`);
  };

  const setTag = (tag: string | null) => {
    const url = new URL(window.location.href);
    if (tag) url.searchParams.set('tag', tag);
    else url.searchParams.delete('tag');
    window.history.replaceState({}, '', url.toString());
  };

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
        <meta property="og:image" content={featuredPost?.cover || 'https://prai.tech/placeholder.svg'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.blog')}`} />
        <meta name="twitter:description" content="Insights on AI automations, product building, and growth." />
        <meta name="twitter:image" content={featuredPost?.cover || 'https://prai.tech/placeholder.svg'} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "BlogPosting", headline: p.title, datePublished: p.date, url: `https://prai.tech${p.href}`, image: p.cover }
            }))
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative" onMouseMove={onMouseMove}>
        <div className="spotlight-overlay" aria-hidden />
        <h1 className="text-display-1 mb-8">{t('nav.blog')}</h1>

        {featuredPost && (
          <div className="mb-12">
            <FeaturedPost
              title={featuredPost.title}
              date={featuredPost.date}
              href={featuredPost.href}
              cover={featuredPost.cover}
              coverAlt={featuredPost.alt}
            />
          </div>
        )}

        <FiltersBar
          tags={allTags}
          activeTag={activeTag}
          onChange={(tag) => setTag(tag)}
        />

        <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {filtered.map((p, idx) => (
            <BlogCard
              key={p.slug}
              slug={p.slug}
              title={p.title}
              date={p.date}
              href={p.href}
              cover={p.cover}
              coverAlt={p.alt}
              tags={p.tags}
              reveal="up"
              revealDelay={idx * 60}
            />
          ))}
        </section>
      </main>
    </>
  );
};

export default Blog;
