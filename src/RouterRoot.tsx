import React, { useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { I18nProvider } from '@/i18n/i18n';
import SeoBreadcrumbs from '@/components/SeoBreadcrumbs';
import HreflangLinks from '@/components/seo/HreflangLinks';
import OrganizationJsonLd from '@/components/seo/OrganizationJsonLd';
import Index from '@/pages/Index';
import About from '@/pages/About';
import SolutionsPage from '@/pages/SolutionsPage';
import Products from '@/pages/Products';
import CaseStudies from '@/pages/CaseStudies';
import CaseStudy from '@/pages/CaseStudy';
import Blog from '@/pages/Blog';
import Academy from '@/pages/Academy';
import NotFound from '@/pages/NotFound';
import BlogPost from '@/pages/BlogPost';
import { BookingDialogProvider } from '@/components/BookingDialogProvider';
import QuickButtons from '@/components/QuickButtons';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const LangLayout: React.FC = () => {
  return (
    <I18nProvider>
      <BookingDialogProvider>
        <>
          <ScrollToTop />
          <HreflangLinks />
          <OrganizationJsonLd />
          <Helmet>
            <meta property="og:image" content="https://prai.tech/placeholder.svg" />
            <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
          </Helmet>
          {/* Global breadcrumbs JSON-LD for current path */}
          <SeoBreadcrumbs />
          <Outlet />
          <QuickButtons />
        </>
      </BookingDialogProvider>
    </I18nProvider>
  );
};

const RouterRoot: React.FC = () => {
  return (
    <HelmetProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path=":lang" element={<LangLayout />}>
          <Route index element={<Index />} />
          <Route path="about" element={<About />} />
          <Route path="solutions" element={<SolutionsPage />} />
          <Route path="products" element={<Products />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="case-studies/:slug" element={<CaseStudy />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="academy" element={<Academy />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HelmetProvider>
  );
};

export default RouterRoot;
