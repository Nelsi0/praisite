import React, { useState } from 'react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import MagneticButton from '@/components/MagneticButton';
import { Skeleton } from '@/components/ui/skeleton';
import { useParallaxTilt } from '@/hooks/useParallaxTilt';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useI18n } from '@/i18n/i18n';

interface FeaturedPostProps {
  title: string;
  date: string;
  href: string;
  cover?: string;
  coverAlt?: string;
}

const FeaturedPost: React.FC<FeaturedPostProps> = ({ title, date, href, cover, coverAlt }) => {
  useScrollReveal();
  const { containerRef, mediaRef } = useParallaxTilt({ maxTilt: 6, scale: 1.08, parallax: 14 });
  const [loaded, setLoaded] = useState(false);
  const { t } = useI18n();

  return (
    <section ref={containerRef as any} data-reveal="up" className="relative rounded-3xl gradient-border bg-midnight/60 shadow-card overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="relative">
          <AspectRatio ratio={16 / 9}>
            {cover ? (
              <>
                {!loaded && <Skeleton className="absolute inset-0" />}
                <img
                  ref={mediaRef as any}
                  src={cover}
                  alt={coverAlt || title}
                  loading="eager"
                  className={`h-full w-full object-cover ${loaded ? '' : 'opacity-0'}`}
                  onLoad={() => setLoaded(true)}
                />
              </>
            ) : (
              <div ref={mediaRef as any} className="h-full w-full bg-gradient-to-br from-royal/30 via-midnight to-lime/20" />
            )}
          </AspectRatio>
        </div>
        <div className="p-8 lg:p-10 flex flex-col justify-center">
          <time className="text-slate/70 text-xs" dateTime={date}>{date}</time>
          <h2 className="mt-3 text-2xl md:text-3xl font-bold text-white">{title}</h2>
          <div className="mt-6">
            <MagneticButton size="lg" asChild>
              <a href={href} aria-label={`${title} — ${t('blog.read')}`}>
                {t('blog.read')}
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPost;
