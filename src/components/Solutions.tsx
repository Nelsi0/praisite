import React from 'react';
import { Button } from '@/components/ui/button';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight, Zap, Rocket, GraduationCap } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: Zap,
      title: "AI Automations",
      description: "Custom AI workflows that eliminate repetitive tasks and accelerate your business operations.",
      features: ["Process Automation", "Data Integration", "Custom AI Models", "ROI Tracking"],
      gradient: "from-lime/10 to-lime/5"
    },
    {
      icon: Rocket,
      title: "SaaS Products",
      description: "End-to-end SaaS development from MVP to scale, built with modern tech and best practices.",
      features: ["MVP Development", "Cloud Architecture", "User Analytics", "Growth Optimization"],
      gradient: "from-royal/10 to-royal/5"
    },
    {
      icon: GraduationCap,
      title: "Academy",
      description: "Upskill your team with hands-on training in AI, automation, and modern development practices.",
      features: ["Team Training", "Custom Workshops", "Certification Programs", "Ongoing Support"],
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
            <span className="text-white">Three ways we accelerate</span>{' '}
            <span className="text-gradient-lime">your growth</span>
          </h2>
          <p className="text-xl text-slate max-w-2xl mx-auto">
            From idea to implementation, we handle the complexity so you can focus on what matters most.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              data-reveal="up"
              data-reveal-delay={`${index * 100}`}
              className={`relative p-8 rounded-2xl border border-lime/10 bg-gradient-to-br ${solution.gradient} card-hover group`}
            >
              <div className="mb-6">
                <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center mb-4 group-hover:bg-lime/20 transition-colors">
                  <solution.icon className="w-6 h-6 text-lime" />
                </div>
                <h3 className="text-display-3 mb-3 text-white">{solution.title}</h3>
                <p className="text-slate leading-relaxed">{solution.description}</p>
              </div>

              <ul className="space-y-2 mb-8">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-slate">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="secondary" className="w-full group">
                Learn More
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>

              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-lime-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <MagneticButton variant="primary" size="lg" className="group">
            Discuss Your Project
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default Solutions;