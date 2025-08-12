import React, { useMemo } from 'react';
import { Link2 } from 'lucide-react';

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
        <Link2 className="h-4 w-4" />
      </a>
    </Tag>
  );
};

export default HeadingAnchor;
