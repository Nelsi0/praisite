import React from 'react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

interface PostHeroProps {
  title: string;
  date: string;
  cover?: string;
  coverAlt?: string;
}

const PostHero: React.FC<PostHeroProps> = ({ title, date, cover, coverAlt }) => {
  return (
    <header className="mb-10">
      <div className="mb-6">
        <h1 className="text-display-1 mb-2">{title}</h1>
        <time className="text-slate text-sm" dateTime={date}>{date}</time>
      </div>
      {cover ? (
        <div className="rounded-2xl overflow-hidden border border-lime/10 shadow-card relative">
          <AspectRatio ratio={16/9}>
            <img
              src={cover}
              alt={coverAlt || title}
              loading="eager"
              className="h-full w-full object-cover will-change-transform scale-100 hover:scale-[1.02] transition-transform duration-700 ease-out"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/60 via-midnight/10 to-transparent" />
          </AspectRatio>
        </div>
      ) : null}
    </header>
  );
};

export default PostHero;
