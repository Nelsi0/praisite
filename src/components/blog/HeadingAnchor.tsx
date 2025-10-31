import React, { useMemo } from 'react';

const Link2Icon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 17H7A5 5 0 0 1 7 7h2"></path>
    <path d="M15 7h2a5 5 0 1 1 0 10h-2"></path>
    <line x1="8" x2="16" y1="12" y2="12"></line>
  </svg>
);

interface HeadingAnchorProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as: 'h2' | 'h3';
}

const slugify = (text: string) =>
  (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

const HeadingAnchor: React.FC<HeadingAnchorProps> = ({ as, children, ...rest }) => {
  const Tag = as;
  const label = useMemo(() => (typeof children === 'string' ? children : ''), [children]);
  const id = useMemo(() => slugify(label), [label]);

  return (
    <Tag id={id} {...rest} className={`group scroll-mt-24 ${rest.className || ''}`}>
      <a href={`#${id}`} className="no-underline text-inherit">
        {children}
      </a>
      <a
        href={`#${id}`}
        aria-label={`Link to ${label}`}
        className="ml-2 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100 text-slate hover:text-royal"
      >
        <Link2Icon className="h-4 w-4" />
      </a>
    </Tag>
  );
};

export default HeadingAnchor;
