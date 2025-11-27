import React from 'react';
import { useI18n } from '@/i18n/i18n';
import { TrendingUp, Shield, Target } from 'lucide-react';

const About = () => {
  const { t } = useI18n();

  const stats = [
    { value: t('about.stats.0.value'), label: t('about.stats.0.label') },
    { value: t('about.stats.1.value'), label: t('about.stats.1.label') },
    { value: t('about.stats.2.value'), label: t('about.stats.2.label') },
  ];

  const values = [
    {
      icon: TrendingUp,
      title: t('about.values.0.title'),
      desc: t('about.values.0.desc'),
    },
    {
      icon: Shield,
      title: t('about.values.1.title'),
      desc: t('about.values.1.desc'),
    },
    {
      icon: Target,
      title: t('about.values.2.title'),
      desc: t('about.values.2.desc'),
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-lime/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-lime/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4 space-x-2">
            <div className="text-lime text-xl">[</div>
            <span className="text-slate text-sm font-mono tracking-wider">{t('about.badge')}</span>
            <div className="text-lime text-xl">]</div>
          </div>
          <h2 className="text-display-2 mb-6" data-reveal="up">
            {t('about.title')}
          </h2>
          <p className="text-xl text-slate max-w-3xl mx-auto leading-relaxed" data-reveal="up" data-reveal-delay="100">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-20" data-reveal="up" data-reveal-delay="200">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-lime/5 to-transparent border border-lime/10 hover:border-lime/20 transition-colors group"
            >
              <div className="text-5xl font-bold text-lime mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-slate text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Mission */}
          <div data-reveal="left" data-reveal-delay="300">
            <div className="bg-gradient-to-br from-lime/10 to-lime/5 rounded-2xl p-8 border border-lime/20">
              <h3 className="text-2xl font-bold text-white mb-4">{t('about.mission.title')}</h3>
              <p className="text-slate leading-relaxed">
                {t('about.mission.text')}
              </p>
            </div>
          </div>

          {/* Values */}
          <div data-reveal="right" data-reveal-delay="300">
            <h3 className="text-2xl font-bold text-white mb-6">{t('about.values.title')}</h3>
            <div className="space-y-6">
              {values.map((value, index) => (
                <div 
                  key={index} 
                  className="flex gap-4 p-4 rounded-xl hover:bg-lime/5 transition-colors group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center group-hover:bg-lime/15 transition-colors">
                      <value.icon className="w-6 h-6 text-lime" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{value.title}</h4>
                    <p className="text-slate text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

