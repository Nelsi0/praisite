import React, { useState } from 'react';
import { useI18n } from '@/i18n/i18n';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const Building2Icon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
    <path d="M10 6h4"></path>
    <path d="M10 10h4"></path>
    <path d="M10 14h4"></path>
    <path d="M10 18h4"></path>
  </svg>
);

const QuoteIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
  </svg>
);

interface BrandData {
  name: string;
  author: string;
}

const brandsData: BrandData[] = [
  { name: 'Algorate', author: 'Sarah Chen' },
  { name: 'Quantumlytics', author: 'Michael Ross' },
  { name: 'NovaOps', author: 'Alex Turner' },
  { name: 'ByteForge', author: 'David Kim' },
  { name: 'DataFlow', author: 'Emma Johnson' },
  { name: 'Stackly', author: 'James Wilson' },
  { name: 'FluxGrid', author: 'Lisa Martinez' },
  { name: 'Corewave', author: 'Robert Chang' }
];

const TrustStrip: React.FC = () => {
  const { t } = useI18n();
  const [selectedBrandIndex, setSelectedBrandIndex] = useState<number | null>(null);

  const handleBrandClick = (index: number) => {
    setSelectedBrandIndex(index);
  };

  const selectedBrand = selectedBrandIndex !== null ? brandsData[selectedBrandIndex] : null;

  return (
    <>
      <section aria-label="Trusted by" className="py-10 border-t border-lime/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <p className="text-center text-slate text-sm mb-6">{t('home.trusted')}</p>
          <div className="relative overflow-hidden">
            <div
              className="flex gap-10 whitespace-nowrap will-change-transform"
              style={{ animation: 'marquee 28s linear infinite' as any }}
            >
              {[...brandsData, ...brandsData].map((brand, i) => (
                <button
                  key={i}
                  onClick={() => handleBrandClick(i % brandsData.length)}
                  className="text-slate/60 hover:text-lime hover:scale-105 transition-all text-sm md:text-base px-2 py-1 rounded cursor-pointer focus:outline-none focus:ring-2 focus:ring-lime/50"
                  aria-label={`View testimonial from ${brand.name}`}
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        `}</style>
      </section>

      <Dialog open={selectedBrandIndex !== null} onOpenChange={(open) => !open && setSelectedBrandIndex(null)}>
        <DialogContent className="sm:max-w-[600px] bg-midnight border-lime/20">
          {selectedBrand && selectedBrandIndex !== null && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building2Icon className="w-6 h-6 text-lime" />
                  <DialogTitle className="text-2xl text-white">{selectedBrand.name}</DialogTitle>
                </div>
                <DialogDescription className="text-lime text-sm">
                  {t(`brands.${selectedBrandIndex}.industry`)}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                <div className="relative">
                  <QuoteIcon className="absolute -top-2 -left-2 w-8 h-8 text-lime/20" />
                  <p className="text-slate text-base leading-relaxed pl-6 italic">
                    "{t(`brands.${selectedBrandIndex}.testimonial`)}"
                  </p>
                </div>

                <div className="bg-lime/5 border border-lime/20 rounded-lg p-4">
                  <h4 className="text-lime text-sm font-semibold mb-2">{t('brands.results')}:</h4>
                  <p className="text-white text-sm">{t(`brands.${selectedBrandIndex}.result`)}</p>
                </div>

                <div className="border-t border-lime/10 pt-4">
                  <p className="text-white font-medium">{selectedBrand.author}</p>
                  <p className="text-slate text-sm">{t(`brands.${selectedBrandIndex}.position`)}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TrustStrip;
