import React from 'react';
import { Helmet } from 'react-helmet-async';

const OrganizationJsonLd: React.FC = () => {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PRAI Tech',
    url: 'https://praitech.io',
    logo: 'https://praitech.io/images/logo/logo.png',
    sameAs: [
      'https://t.me/praitech'
    ]
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(org)}</script>
    </Helmet>
  );
};

export default OrganizationJsonLd;
