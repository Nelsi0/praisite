import React, { useEffect, useRef } from 'react';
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
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';
import BlogPost from '@/pages/BlogPost';
import { BookingDialogProvider } from '@/components/BookingDialogProvider';
import QuickButtons from '@/components/QuickButtons';
import TodosDemo from '@/pages/TodosDemo';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const prevRestPathRef = useRef<string | null>(null);

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean);
    const restPath = segments.slice(1).join('/');
    if (prevRestPathRef.current === null) {
      prevRestPathRef.current = restPath;
      return;
    }
    if (prevRestPathRef.current !== restPath) {
      window.scrollTo(0, 0);
    }
    prevRestPathRef.current = restPath;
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
            <meta property="og:image" content="https://praitech.io/placeholder.svg" />
            <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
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
          <Route path="contact" element={<Contact />} />
          <Route path="todos-demo" element={<TodosDemo />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HelmetProvider>
  );
};

export default RouterRoot;
