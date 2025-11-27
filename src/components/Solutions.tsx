import React, { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import { Button } from '@/components/ui/button';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { Link } from 'react-router-dom';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Solutions = () => {
  const { t, basePath } = useI18n();
  const booking = useBookingDialog();
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  
  const RotateCwIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path>
      <path d="M21 3v5h-5"></path>
    </svg>
  );
  
  const solutions = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      ),
      title: t('solutions.cards.ai.title'),
      description: t('solutions.cards.ai.desc'),
      features: [
        t('solutions.cards.ai.features.0'),
        t('solutions.cards.ai.features.1'),
        t('solutions.cards.ai.features.2'),
        t('solutions.cards.ai.features.3'),
      ],
      gradient: "from-lime/10 to-lime/5"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
        </svg>
      ),
      title: t('solutions.cards.saas.title'),
      description: t('solutions.cards.saas.desc'),
      features: [
        t('solutions.cards.saas.features.0'),
        t('solutions.cards.saas.features.1'),
        t('solutions.cards.saas.features.2'),
        t('solutions.cards.saas.features.3'),
      ],
      gradient: "from-royal/10 to-royal/5"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
          <path d="M22 10v6"></path>
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
        </svg>
      ),
      title: t('solutions.cards.academy.title'),
      description: t('solutions.cards.academy.desc'),
      features: [
        t('solutions.cards.academy.features.0'),
        t('solutions.cards.academy.features.1'),
        t('solutions.cards.academy.features.2'),
        t('solutions.cards.academy.features.3'),
      ],
      gradient: "from-slate/10 to-slate/5"
    }
  ];

  return (
    <section id="solutions" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4 space-x-2">
            <div className="text-lime text-xl">[</div>
            <span className="text-slate text-sm font-mono tracking-wider">SOLUTIONS</span>
            <div className="text-lime text-xl">]</div>
          </div>
          <h2 className="text-display-2 mb-6">
            {t('solutions.title')}
          </h2>
          <p className="text-xl text-slate max-w-2xl mx-auto">
            {t('solutions.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 items-stretch">
          {solutions.map((solution, index) => {
            const handleFlip = () => {
              setFlippedCards(prev => ({ ...prev, [index]: !prev[index] }));
            };

            return (
              <div 
                key={index}
                data-reveal="up"
                data-reveal-delay={`${index * 100}`}
                className="h-full"
                style={{ perspective: '1000px' }}
              >
                <ReactCardFlip 
                  isFlipped={flippedCards[index] || false} 
                  flipDirection="horizontal"
                  containerStyle={{ position: 'relative' }}
                  cardStyles={{
                    front: { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' },
                    back: { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
                  }}
                >
                  {/* Front Side */}
                  <div 
                    className={`relative flex flex-col h-full min-h-[520px] p-6 lg:p-8 rounded-2xl border border-lime/10 bg-gradient-to-br ${solution.gradient} card-hover group overflow-hidden`}
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as React.CSSProperties}
                  >
                    <button
                      onClick={handleFlip}
                      className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-lime/10 hover:bg-lime/20 flex items-center justify-center transition-colors z-10"
                      aria-label="Flip card"
                    >
                      <span className="text-lime"><RotateCwIcon /></span>
                    </button>

                    <div className="mb-6">
                      <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center mb-4 group-hover:bg-lime/20 transition-colors text-lime">
                        {solution.icon}
                      </div>
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold tracking-tight mb-3 text-white break-words">{solution.title}</h3>
                      <p className="text-sm lg:text-base text-slate leading-[1.7] break-words" style={{ letterSpacing: '0.01em' }}>{solution.description}</p>
                    </div>

                    <ul className="space-y-2 mb-8">
                      {solution.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm text-slate">
                          <div className="w-1.5 h-1.5 rounded-full bg-lime mr-3 mt-2 shrink-0"></div>
                          <span className="break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button asChild variant="secondary" className="w-full mt-auto group btn-hover-fill-lime">
                      <Link to={index === 0 ? basePath('/solutions') : index === 1 ? basePath('/products') : basePath('/academy')}>
                        {t('cta.learnMore')}
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>

                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-lime-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>

                  {/* Back Side */}
                  <div 
                    className={`relative flex flex-col h-full min-h-[520px] p-6 lg:p-8 rounded-2xl border border-royal/20 bg-gradient-to-br from-royal/10 to-royal/5 card-hover group overflow-hidden`}
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as React.CSSProperties}
                  >
                    <button
                      onClick={handleFlip}
                      className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-royal/20 hover:bg-royal/30 flex items-center justify-center transition-colors z-10"
                      aria-label="Flip card back"
                    >
                      <span className="text-royal"><RotateCwIcon /></span>
                    </button>

                    <div className="mb-6">
                      <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mb-4 group-hover:bg-royal/20 transition-colors text-royal">
                        {solution.icon}
                      </div>
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold tracking-tight mb-3 text-white break-words">{solution.title}</h3>
                      <p className="text-royal/80 text-sm font-medium mb-4 break-words">
                        {index === 0 ? t('solutions.cards.ai.backTitle') : 
                         index === 1 ? t('solutions.cards.saas.backTitle') : 
                         t('solutions.cards.academy.backTitle')}
                      </p>
                    </div>

                    <div className="space-y-4 mb-8 flex-grow">
                      <div className="p-4 rounded-xl bg-midnight/40 border border-royal/10">
                        <p className="text-sm text-slate leading-relaxed break-words">
                          {index === 0 ? t('solutions.cards.ai.backDesc') : 
                           index === 1 ? t('solutions.cards.saas.backDesc') : 
                           t('solutions.cards.academy.backDesc')}
                        </p>
                      </div>
                    </div>

                    <Button 
                      onClick={booking.open}
                      variant="secondary" 
                      className="w-full mt-auto group bg-royal/20 hover:bg-royal/30 border-royal/20"
                    >
                      {t('cta.book')}
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Button>

                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-royal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </ReactCardFlip>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <MagneticButton onClick={booking.open} variant="primary" size="lg" className="group">
            {t('cta.discussProject')}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default Solutions;