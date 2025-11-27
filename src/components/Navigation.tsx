import React, { useState, useEffect } from 'react';
import MagneticButton from '@/components/MagneticButton';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12"></line>
    <line x1="4" x2="20" y1="6" y2="6"></line>
    <line x1="4" x2="20" y1="18" y2="18"></line>
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { basePath, t } = useI18n();
  const booking = useBookingDialog();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const { pathname } = useLocation();
  const isActive = (path: string) => pathname.startsWith(basePath(path));

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-midnight/90 backdrop-blur-md border-b border-lime/10' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:bg-background focus:text-foreground focus:border focus:border-lime px-4 py-2 rounded-md shadow-card z-[60]">
          Skip to content
        </a>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={basePath('/')} className="flex items-center">
            <img src="/images/logo/logo.png" alt="PRAI Tech" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            <Link
              to={basePath('/solutions')}
              className={`text-white text-sm xl:text-base transition-colors duration-200 relative group whitespace-nowrap ${isActive('/solutions') ? 'text-lime' : ''}`}
              aria-current={isActive('/solutions') ? 'page' : undefined}
            >
              {t('nav.solutions')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/solutions') ? 'w-full' : 'w-0'}`}></div>
            </Link>
            <Link
              to={basePath('/products')}
              className={`text-white text-sm xl:text-base transition-colors duration-200 relative group whitespace-nowrap ${isActive('/products') ? 'text-lime' : ''}`}
              aria-current={isActive('/products') ? 'page' : undefined}
            >
              {t('nav.products')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/products') ? 'w-full' : 'w-0'}`}></div>
            </Link>
            <Link
              to={basePath('/case-studies')}
              className={`text-white text-sm xl:text-base transition-colors duration-200 relative group whitespace-nowrap ${isActive('/case-studies') ? 'text-lime' : ''}`}
              aria-current={isActive('/case-studies') ? 'page' : undefined}
            >
              {t('nav.caseStudies')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/case-studies') ? 'w-full' : 'w-0'}`}></div>
            </Link>
            <Link
              to={basePath('/academy')}
              className={`text-white text-sm xl:text-base transition-colors duration-200 relative group whitespace-nowrap ${isActive('/academy') ? 'text-lime' : ''}`}
              aria-current={isActive('/academy') ? 'page' : undefined}
            >
              {t('nav.academy')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/academy') ? 'w-full' : 'w-0'}`}></div>
            </Link>
            <Link
              to={basePath('/blog')}
              className={`text-white text-sm xl:text-base transition-colors duration-200 relative group whitespace-nowrap ${isActive('/blog') ? 'text-lime' : ''}`}
              aria-current={isActive('/blog') ? 'page' : undefined}
            >
              {t('nav.blog')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/blog') ? 'w-full' : 'w-0'}`}></div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            <LanguageSwitcher />
            {/* CTA Button */}
            <MagneticButton onClick={booking.open} variant="primary" size="default" className="text-xs lg:text-sm xl:text-base px-3 lg:px-4 xl:px-6">
              {t('cta.book')}
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white transition-transform duration-300 h-11 w-11 inline-flex items-center justify-center relative overflow-hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <div className={`transition-all duration-300 absolute ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
              <MenuIcon />
            </div>
            <div className={`transition-all duration-300 absolute ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
              <XIcon />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-20 left-0 w-full bg-midnight/95 backdrop-blur-md border-b border-lime/10 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen 
            ? 'max-h-[calc(100vh-5rem)] opacity-100 translate-y-0' 
            : 'max-h-0 opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <div className="px-6 py-6 space-y-2 pb-[calc(env(safe-area-inset-bottom,0)+1rem)]">
            <Link 
              to={basePath('/solutions')} 
              className={`block text-white hover:text-lime transition-all duration-200 py-3 transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isOpen ? '50ms' : '0ms' }}
              onClick={() => setIsOpen(false)}
            >
              {t('nav.solutions')}
            </Link>
            <Link 
              to={basePath('/products')} 
              className={`block text-white hover:text-lime transition-all duration-200 py-3 transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isOpen ? '100ms' : '0ms' }}
              onClick={() => setIsOpen(false)}
            >
              {t('nav.products')}
            </Link>
            <Link 
              to={basePath('/case-studies')} 
              className={`block text-white hover:text-lime transition-all duration-200 py-3 transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isOpen ? '150ms' : '0ms' }}
              onClick={() => setIsOpen(false)}
            >
              {t('nav.caseStudies')}
            </Link>
            <Link 
              to={basePath('/academy')} 
              className={`block text-white hover:text-lime transition-all duration-200 py-3 transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isOpen ? '200ms' : '0ms' }}
              onClick={() => setIsOpen(false)}
            >
              {t('nav.academy')}
            </Link>
            <Link 
              to={basePath('/blog')} 
              className={`block text-white hover:text-lime transition-all duration-200 py-3 transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isOpen ? '250ms' : '0ms' }}
              onClick={() => setIsOpen(false)}
            >
              {t('nav.blog')}
            </Link>
            <div className={`pt-4 flex flex-col gap-4 items-stretch transform transition-all duration-300 ${
              isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
            }`}
            style={{ transitionDelay: isOpen ? '300ms' : '0ms' }}
            >
              <LanguageSwitcher />
              <MagneticButton 
                onClick={() => { setIsOpen(false); booking.open(); }} 
                variant="primary" 
                size="default" 
                className="w-full whitespace-normal sm:whitespace-nowrap"
              >
                {t('cta.book')}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;