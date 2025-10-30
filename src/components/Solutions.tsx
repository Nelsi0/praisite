import React, { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import { Button } from '@/components/ui/button';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight, Zap, Rocket, GraduationCap, RotateCw } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { Link } from 'react-router-dom';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Solutions = () => {
  const { t, basePath } = useI18n();
  const booking = useBookingDialog();
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const solutions = [
    {
      icon: Zap,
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
      icon: Rocket,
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
      icon: GraduationCap,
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
      <div className="container mx-auto px-6">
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

        <div className="grid md:grid-cols-3 gap-8 mb-16 items-stretch">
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
                    className={`relative flex flex-col h-full min-h-[520px] p-8 rounded-2xl border border-lime/10 bg-gradient-to-br ${solution.gradient} card-hover group`}
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as React.CSSProperties}
                  >
                    <button
                      onClick={handleFlip}
                      className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-lime/10 hover:bg-lime/20 flex items-center justify-center transition-colors z-10"
                      aria-label="Flip card"
                    >
                      <RotateCw className="w-4 h-4 text-lime" />
                    </button>

                    <div className="mb-6">
                      <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center mb-4 group-hover:bg-lime/20 transition-colors">
                        <solution.icon className="w-6 h-6 text-lime" />
                      </div>
                      <h3 className="text-display-3 mb-3 text-white">{solution.title}</h3>
                      <p className="text-slate leading-[1.7]" style={{ letterSpacing: '0.01em' }}>{solution.description}</p>
                    </div>

                    <ul className="space-y-2 mb-8">
                      {solution.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-slate">
                          <div className="w-1.5 h-1.5 rounded-full bg-lime mr-3"></div>
                          {feature}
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
                    className={`relative flex flex-col h-full min-h-[520px] p-8 rounded-2xl border border-royal/20 bg-gradient-to-br from-royal/10 to-royal/5 card-hover group`}
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as React.CSSProperties}
                  >
                    <button
                      onClick={handleFlip}
                      className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-royal/20 hover:bg-royal/30 flex items-center justify-center transition-colors z-10"
                      aria-label="Flip card back"
                    >
                      <RotateCw className="w-4 h-4 text-royal" />
                    </button>

                    <div className="mb-6">
                      <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mb-4 group-hover:bg-royal/20 transition-colors">
                        <solution.icon className="w-6 h-6 text-royal" />
                      </div>
                      <h3 className="text-display-3 mb-3 text-white">{solution.title}</h3>
                      <p className="text-royal/80 text-sm font-medium mb-4">
                        {index === 0 ? t('solutions.cards.ai.backTitle') : 
                         index === 1 ? t('solutions.cards.saas.backTitle') : 
                         t('solutions.cards.academy.backTitle')}
                      </p>
                    </div>

                    <div className="space-y-4 mb-8 flex-grow">
                      <div className="p-4 rounded-xl bg-midnight/40 border border-royal/10">
                        <p className="text-sm text-slate leading-relaxed">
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