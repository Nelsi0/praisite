import React from 'react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useI18n } from '@/i18n/i18n';

// Temporary feature flag: hide gallery until media assets are ready
const SHOW_CASE_GALLERY = false;

const MediaGallery: React.FC<{ images?: string[]; videoUrl?: string; title?: string }> = ({ images, videoUrl, title }) => {
  const { t } = useI18n();
  const hasMedia = (images && images.length > 0) || !!videoUrl;
  if (!hasMedia) return null;
  return SHOW_CASE_GALLERY ? (
    <section aria-labelledby="gallery-title" className="mb-10">
      <h2 id="gallery-title" className="text-display-3 mb-4">{t('case.gallery.title')}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {videoUrl && (
          <div className="rounded-xl overflow-hidden border border-border bg-card/60 shadow-card">
            <AspectRatio ratio={16/9}>
              <video src={videoUrl} controls className="w-full h-full object-cover" preload="metadata" />
            </AspectRatio>
          </div>
        )}
        {images?.map((src, i) => (
          <div key={i} className="rounded-xl overflow-hidden border border-border bg-card/60 shadow-card">
            <AspectRatio ratio={16/9}>
              <img src={src} alt={`${title || 'Case'} media ${i+1}`} className="w-full h-full object-cover" loading="lazy" />
            </AspectRatio>
          </div>
        ))}
      </div>
    </section>
  ) : null;
};

export default MediaGallery;
