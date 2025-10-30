import React, { useState } from 'react';
import { useI18n } from '@/i18n/i18n';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Building2, Quote } from 'lucide-react';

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
        <div className="container mx-auto px-6">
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
                  <Building2 className="w-6 h-6 text-lime" />
                  <DialogTitle className="text-2xl text-white">{selectedBrand.name}</DialogTitle>
                </div>
                <DialogDescription className="text-lime text-sm">
                  {t(`brands.${selectedBrandIndex}.industry`)}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-lime/20" />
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
