import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';
import MagneticButton from '@/components/MagneticButton';
import { Button } from '@/components/ui/button';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Showcase: React.FC = () => {
  const { basePath, t } = useI18n();
  const booking = useBookingDialog();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [canAutoplay, setCanAutoplay] = useState(true);

  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanAutoplay(!reduce);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (canAutoplay) {
      const tryPlay = async () => {
        try {
          await v.play();
        } catch {
          // Autoplay might be blocked; keep paused until user interaction
        }
      };
      // small delay so layout is ready
      const id = setTimeout(tryPlay, 50);
      return () => clearTimeout(id);
    } else {
      v.pause();
    }
  }, [canAutoplay]);

  const handlePlayClick = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
  };

  return (
    <section className="py-20" aria-labelledby="showcase-heading">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-lime/10 bg-midnight/60 shadow-card" data-reveal="up">
          {/* Video background */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            src="/videos/showcase.mp4"
            poster="/images/showcase-poster.png"
            playsInline
            muted
            loop
            autoPlay
            preload="none"
            aria-label={t('showcase.video.alt')}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" aria-hidden />

          {/* Content */}
          <div className="relative z-10 px-8 py-24 text-center">
            <h2 id="showcase-heading" className="text-display-2 text-white mb-3">
              {t('showcase.title')}
            </h2>
            <p className="text-slate max-w-2xl mx-auto mb-8">{t('showcase.subtitle')}</p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <MagneticButton onClick={booking.open} size="lg" variant="primary" className="group w-full sm:w-auto whitespace-normal sm:whitespace-nowrap">
                {t('cta.book')}
              </MagneticButton>
              <Link to={basePath('/case-studies')} className="w-full sm:w-auto inline-block">
                <Button size="lg" variant="secondary" className="hover-scale w-full sm:w-auto whitespace-normal sm:whitespace-nowrap">
                  {t('cta.seeCases')}
                </Button>
              </Link>
              {/* Visible only if autoplay is off */}
              <Button size="lg" variant="outline" className="hover-scale hidden md:inline-flex" onClick={handlePlayClick} aria-label="Play video">
                ▶
              </Button>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <Link to={basePath('/case-studies')} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover block" data-reveal="up" data-reveal-delay="50">
            <h3 className="text-white text-lg font-semibold">{t('showcase.links.cases')}</h3>
            <span className="text-royal story-link mt-2 inline-block">{t('cta.seeCases')}</span>
          </Link>
          <Link to={basePath('/products')} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover block" data-reveal="up" data-reveal-delay="100">
            <h3 className="text-white text-lg font-semibold">{t('showcase.links.products')}</h3>
            <span className="text-royal story-link mt-2 inline-block">{t('cta.open')}</span>
          </Link>
          <Link to={basePath('/blog')} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover block" data-reveal="up" data-reveal-delay="150">
            <h3 className="text-white text-lg font-semibold">{t('showcase.links.blog')}</h3>
            <span className="text-royal story-link mt-2 inline-block">{t('blog.read')}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
