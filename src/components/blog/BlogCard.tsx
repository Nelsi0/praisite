import React, { useState } from 'react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import MagneticButton from '@/components/MagneticButton';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallaxTilt } from '@/hooks/useParallaxTilt';
import { useI18n } from '@/i18n/i18n';

interface BlogCardProps {
  slug: string;
  title: string;
  date: string;
  href: string;
  cover?: string;
  coverAlt?: string;
  tags?: string[];
  reveal?: 'up' | 'left' | 'right' | 'down';
  revealDelay?: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ slug, title, date, href, cover, coverAlt, tags = [], reveal = 'up', revealDelay = 0 }) => {
  useScrollReveal();
  const { containerRef, mediaRef } = useParallaxTilt({ maxTilt: 7, scale: 1.06, parallax: 12 });
  const [loaded, setLoaded] = useState(false);
  const { t } = useI18n();
  const labelFor = (slug: string) => {
    const key = `blog.tags.${slug}`;
    const translated = t(key);
    return translated === key ? slug : translated;
  };
  return (
    <article
      ref={containerRef as any}
      data-reveal={reveal}
      data-reveal-delay={revealDelay}
      className="gradient-border rounded-2xl bg-midnight/50 shadow-card card-hover tilt-willchange content-visibility-auto"
    >
      <a href={href} aria-label={title} className="block">
        <div className="overflow-hidden rounded-t-2xl">
          <AspectRatio ratio={16 / 9}>
            {cover ? (
              <>
                {!loaded && <Skeleton className="absolute inset-0" />}
                <img
                  ref={mediaRef as any}
                  src={cover}
                  alt={coverAlt || title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-300 ${loaded ? '' : 'opacity-0'}`}
                  onLoad={() => setLoaded(true)}
                />
              </>
            ) : (
              <div ref={mediaRef as any} className="h-full w-full bg-gradient-to-br from-royal/30 via-midnight to-lime/20" />
            )}
          </AspectRatio>
        </div>
      </a>

      <div className="p-5">
        <time className="text-slate/70 text-xs" dateTime={date}>{date}</time>
        <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-royal/20 text-royal border border-royal/30">{labelFor(tag)}</Badge>
            ))}
          </div>
        )}
        <div className="mt-4">
          <MagneticButton asChild>
            <a href={href} aria-label={`${title} — ${t('blog.read')}`}>
              {t('blog.read')}
            </a>
          </MagneticButton>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
