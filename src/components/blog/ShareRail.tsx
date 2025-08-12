import React from 'react';
import { Twitter, Linkedin } from 'lucide-react';

interface ShareRailProps {
  url: string;
  title: string;
}

const ShareRail: React.FC<ShareRailProps> = ({ url, title }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, Icon: Twitter },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, Icon: Linkedin },
  ];

  return (
    <aside aria-label="Share" className="sticky top-24 hidden lg:flex w-[56px] shrink-0 flex-col items-center gap-4">
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-lime/10 bg-midnight/40 text-slate hover:text-royal hover-scale shadow-card"
        >
          <Icon className="h-4 w-4" aria-hidden />
        </a>
      ))}
    </aside>
  );
};

export default ShareRail;
