import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Cpu, Database, Cloud, Zap, Layers, Send } from 'lucide-react';
import { animate, inView } from 'motion';
import MagneticButton from '@/components/MagneticButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { toast } from '@/components/ui/use-toast';
import { useI18n } from '@/i18n/i18n';
const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [animating, setAnimating] = useState(false);
  const dialogContentRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (animating) return;
    setAnimating(true);

    if (dialogContentRef.current) {
      await animate(
        dialogContentRef.current,
        { scale: 0.92, borderRadius: '16px' } as any,
        { duration: 0.25 }
      ).finished;
    }

    if (planeRef.current) {
      planeRef.current.style.opacity = '1';
      await animate(
        planeRef.current,
        {
          translateX: ['0px', '320px'],
          translateY: ['0px', '-220px'],
          scale: [0.8, 0.9],
          rotate: ['-8deg', '-15deg'],
          opacity: [1, 0],
        } as any,
        { duration: 0.7 }
      ).finished;
    }

    toast({
      title: t('cta.book'),
      description: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    });
    setOpen(false);

    // Reset styles
    requestAnimationFrame(() => {
      if (dialogContentRef.current) {
        (dialogContentRef.current as any).style.transform = '';
        (dialogContentRef.current as any).style.borderRadius = '';
      }
      if (planeRef.current) {
        planeRef.current.style.opacity = '0';
        (planeRef.current as any).style.transform = '';
      }
      setAnimating(false);
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReduced) {
      // Draw a single static pass
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(152,244,67,0.15)';
      ctx.fillRect(0, canvas.height * 0.4, canvas.width * 0.5, 2);
      ctx.fillRect(canvas.width * 0.2, canvas.height * 0.7, canvas.width * 0.3, 2);
      return () => {
        window.removeEventListener('resize', resizeCanvas);
      };
    }

    // Animation variables
    let animationId: number;
    const dataLines: Array<{ x: number; y: number; width: number; speed: number; opacity: number; }> = [];

    for (let i = 0; i < 10; i++) {
      dataLines.push({
        x: -200,
        y: Math.random() * canvas.height,
        width: Math.random() * 400 + 150,
        speed: Math.random() * 1.0 + 0.5,
        opacity: Math.random() * 0.4 + 0.2,
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const parallax = (window.scrollY || 0) * 0.05;

      dataLines.forEach((line) => {
        ctx.save();
        ctx.translate(0, parallax);
        const gradient = ctx.createLinearGradient(line.x, 0, line.x + line.width, 0);
        gradient.addColorStop(0, `rgba(152, 244, 67, 0)`);
        gradient.addColorStop(0.5, `rgba(152, 244, 67, ${line.opacity})`);
        gradient.addColorStop(1, `rgba(152, 244, 67, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(line.x, line.y, line.width, 3);
        ctx.restore();

        // Update position
        line.x += line.speed;
        if (line.x > canvas.width) {
          line.x = -line.width;
          line.y = Math.random() * canvas.height;
        }
      });

      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'transparent' }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated Bracket Accents */}
          <div className="flex items-center justify-center mb-8 space-x-4">
            <div className="text-lime text-4xl font-bold animate-pulse">[</div>
            <div className="text-slate text-sm font-mono tracking-wider">PRAI TECH</div>
            <div className="text-lime text-4xl font-bold animate-pulse">]</div>
          </div>

          {/* Main Headline */}
          <h1 className="text-display-1 mb-6 animate-fade-in">
            {t('home.headline')}
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-slate mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {t('home.sub')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <MagneticButton onClick={() => setOpen(true)} variant="primary" size="lg" className="group">
                  {t('cta.book')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </MagneticButton>
              </DialogTrigger>
              <DialogContent ref={dialogContentRef} className={`${animating ? 'pointer-events-none' : ''}`} aria-labelledby="booking-title">
                <DialogHeader>
                  <DialogTitle id="booking-title">{t('cta.book')}</DialogTitle>
                  <DialogDescription>Заполните форму, и мы свяжемся с вами.</DialogDescription>
                </DialogHeader>
                <div className="relative">
                  {animating && (
                    <div ref={planeRef} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 opacity-0">
                      <Send className="w-10 h-10 text-lime" />
                    </div>
                  )}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Имя</Label>
                      <Input id="name" name="name" required placeholder="Ваше имя" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company">Компания</Label>
                      <Input id="company" name="company" placeholder="Название компании" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="details">Детали</Label>
                      <Textarea id="details" name="details" rows={4} placeholder="Опишите ваш запрос" />
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="secondary" disabled={animating}>Отмена</Button>
                      </DialogClose>
                      <Button type="submit" variant="primary" disabled={animating}>Отправить</Button>
                    </DialogFooter>
                  </form>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="secondary" size="lg" className="group">
              <Play size={18} />
              {t('cta.seeCases')}
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <p className="text-slate text-sm mb-6">{t('home.trusted')}</p>
            <div className="flex items-center justify-center gap-10">
              <Cpu className="w-7 h-7 text-slate transition-colors hover:text-lime" aria-label="AI Compute" />
              <Database className="w-7 h-7 text-slate transition-colors hover:text-lime" aria-label="Data Platform" />
              <Cloud className="w-7 h-7 text-slate transition-colors hover:text-lime" aria-label="Cloud Infra" />
              <Zap className="w-7 h-7 text-slate transition-colors hover:text-lime" aria-label="Automations" />
              <Layers className="w-7 h-7 text-slate transition-colors hover:text-lime" aria-label="Stacks" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-midnight to-transparent"></div>
    </section>
  );
};

export default Hero;