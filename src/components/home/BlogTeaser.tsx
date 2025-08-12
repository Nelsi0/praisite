import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';

// posts are localized below inside the component

const BlogTeaser: React.FC = () => {
  const { basePath, t } = useI18n();
  const posts = [
    { title: t('blog.posts.guardrails.title'), date: '2024-07-12' },
    { title: t('blog.posts.velocity.title'), date: '2024-06-28' },
    { title: t('blog.posts.dataMesh.title'), date: '2024-06-10' },
  ];
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-display-2 text-white">{t('home.blogTeaser.title')}</h2>
            <p className="text-slate">{t('home.blogTeaser.subtitle')}</p>
          </div>
          <Link to={basePath('/blog')} className="story-link text-royal">{t('nav.blog')}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.title} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
              <time className="text-slate/70 text-xs">{p.date}</time>
              <h3 className="text-white mt-2 text-lg font-semibold">{p.title}</h3>
              <span className="text-royal hover:underline text-sm mt-3 inline-block">{t('blog.read')}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogTeaser;
