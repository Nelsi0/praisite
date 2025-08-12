import React, { useEffect, useRef } from 'react';
import { animate } from 'motion';
import { Search, Palette, Code, Link, RotateCw } from 'lucide-react';
const Process = () => {
  const steps = [
    {
      icon: Search,
      title: "Discover",
      description: "Deep dive into your business challenges, goals, and technical requirements.",
      details: ["Business Analysis", "Technical Audit", "Goal Setting", "Success Metrics"]
    },
    {
      icon: Palette,
      title: "Design", 
      description: "Craft user-centered solutions with modern design principles and best practices.",
      details: ["User Experience", "System Architecture", "Technical Specs", "Prototyping"]
    },
    {
      icon: Code,
      title: "Build",
      description: "Develop robust, scalable solutions using cutting-edge technologies and frameworks.",
      details: ["Agile Development", "Quality Assurance", "Performance Optimization", "Security"]
    },
    {
      icon: Link,
      title: "Integrate",
      description: "Seamlessly connect with your existing systems and deploy to production.",
      details: ["System Integration", "Data Migration", "Production Deployment", "Team Training"]
    },
    {
      icon: RotateCw,
      title: "Iterate",
      description: "Continuously optimize based on real-world usage and performance metrics.",
      details: ["Performance Monitoring", "User Feedback", "Feature Enhancement", "Scaling"]
    }
  ];

  const highlightRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = highlightRef.current;
    if (!el || prefersReducedMotion()) return;
    const controls = animate(
      el,
      { transform: ['translateX(-30%)', 'translateX(130%)'] } as any,
      { duration: 4, repeat: Infinity }
    );
    return () => { try { (controls as any)?.cancel?.(); } catch {} };
  }, []);

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4 space-x-2">
            <div className="text-lime text-xl">[</div>
            <span className="text-slate text-sm font-mono tracking-wider">PROCESS</span>
            <div className="text-lime text-xl">]</div>
          </div>
          <h2 className="text-display-2 mb-6">
            <span className="text-white">Our proven</span>{' '}
            <span className="text-gradient-royal">5-step approach</span>
          </h2>
          <p className="text-xl text-slate max-w-2xl mx-auto">
            From discovery to delivery, we follow a structured process that ensures success at every stage.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={highlightRef}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-lime/15 to-transparent blur-md -z-20"
          />
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} data-reveal="up" data-reveal-delay={`${index * 100}`} className="relative group">
                {/* Step Number */}
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-lime/10 border-2 border-lime/20 mx-auto mb-6 group-hover:border-lime/40 transition-colors">
                  <span className="text-lime font-bold text-sm">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate/10 to-slate/5 mx-auto mb-4 group-hover:from-lime/10 group-hover:to-lime/5 transition-colors">
                  <step.icon className="w-8 h-8 text-slate group-hover:text-lime transition-colors" />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate text-sm leading-relaxed mb-4">{step.description}</p>
                  
                  {/* Details */}
                  <ul className="space-y-1">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-xs text-slate/70">
                        • {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-lime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-lime/10 border border-lime/20">
            <div className="w-2 h-2 rounded-full bg-lime animate-pulse"></div>
            <span className="text-lime text-sm font-medium">Ready to start your project?</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;