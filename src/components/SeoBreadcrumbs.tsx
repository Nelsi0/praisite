import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const titleCase = (str: string) => str.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const SeoBreadcrumbs: React.FC = () => {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  // Build JSON-LD BreadcrumbList
  const itemListElement = segments.map((seg, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: idx === 0 ? seg.toUpperCase() : titleCase(seg),
    item: `https://praitech.io/${segments.slice(0, idx + 1).join('/')}`,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <link rel="canonical" href={`https://praitech.io${pathname}`} />
    </Helmet>
  );
};

export default SeoBreadcrumbs;
