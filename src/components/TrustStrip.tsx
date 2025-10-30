import React from 'react';
import { animate } from 'motion';
import { useI18n } from '@/i18n/i18n';

const brands = [
  'Algorate', 'Quantumlytics', 'NovaOps', 'ByteForge', 'DataFlow', 'Stackly', 'FluxGrid', 'Corewave'
];

const TrustStrip: React.FC = () => {
  const { t } = useI18n();
  return (
    <section aria-label="Trusted by" className="py-10 border-t border-lime/10">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate text-sm mb-6">{t('home.trusted')}</p>
        <div className="relative overflow-hidden">
          <div
            className="flex gap-10 whitespace-nowrap will-change-transform"
            style={{ animation: 'marquee 28s linear infinite' as any }}
            aria-hidden
          >
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="text-slate/60 hover:text-white transition-colors text-sm md:text-base px-2 py-1 rounded"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </section>
  );
};

export default TrustStrip;
