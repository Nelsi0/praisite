import React, { createContext, useContext, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';
import { useI18n } from '@/i18n/i18n';
import { animate } from 'motion';

interface BookingDialogContextValue {
  open: () => void;
  close: () => void;
}

const BookingDialogContext = createContext<BookingDialogContextValue | null>(null);

export const useBookingDialog = () => {
  const ctx = useContext(BookingDialogContext);
  if (!ctx) throw new Error('useBookingDialog must be used within BookingDialogProvider');
  return ctx;
};

export const BookingDialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [animating, setAnimating] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { t } = useI18n();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (animating) return;
    setAnimating(true);

    const content = contentRef.current;
    if (!content) {
      setAnimating(false);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      await animate(
        content,
        { scale: 0.95, opacity: [1, 0] } as any,
        { duration: 0.2 }
      ).finished;

      toast({
        title: t('cta.book'),
        description: t('booking.success'),
      });
      setOpen(false);
      requestAnimationFrame(() => {
        (content as any).style.transform = '';
        setAnimating(false);
      });
      return;
    }

    await animate(content, { scale: 0.97 } as any, { duration: 0.15 }).finished;

    const rect = content.getBoundingClientRect();
    const cs = window.getComputedStyle(content);

    (content as any).style.opacity = '0';

    const trailLayer = document.createElement('div');
    Object.assign(trailLayer.style, {
      position: 'fixed', left: '0', top: '0', width: '100vw', height: '100vh',
      pointerEvents: 'none', zIndex: '9998'
    } as CSSStyleDeclaration);
    document.body.appendChild(trailLayer);

    const ghost = document.createElement('div');
    Object.assign(ghost.style, {
      position: 'fixed',
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      background: cs.backgroundColor || 'hsl(var(--background))',
      borderRadius: cs.borderRadius || 'var(--radius)',
      boxShadow: cs.boxShadow || 'var(--shadow-card)',
      border: `1px solid hsl(var(--border))`,
      zIndex: '9999',
      transformOrigin: 'center',
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
    } as CSSStyleDeclaration);
    document.body.appendChild(ghost);

    let trailTimer: number | undefined;
    let tracing = false;
    const spawnTrail = () => {
      if (!tracing) return;
      const gr = ghost.getBoundingClientRect();
      const size = Math.random() * 6 + 4;
      const dot = document.createElement('div');
      Object.assign(dot.style, {
        position: 'fixed',
        left: `${gr.left + Math.max(6, size)}px`,
        top: `${gr.top + gr.height / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '9999px',
        background: 'hsl(var(--lime))',
        filter: 'blur(1px)',
        opacity: '0.85',
        zIndex: '9997',
      } as CSSStyleDeclaration);
      trailLayer.appendChild(dot);
      animate(
        dot,
        {
          transform: [
            `translate3d(0,0,0) scale(1)`,
            `translate3d(${-40 - Math.random() * 20}px, ${10 - Math.random() * 20}px, 0) scale(0.2)`
          ],
          opacity: [0.85, 0],
        } as any,
        { duration: 0.8 }
      ).finished.then(() => dot.remove());

      trailTimer = window.setTimeout(spawnTrail, 60) as unknown as number;
    };

    await animate(
      ghost,
      {
        clipPath: [
          'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          'polygon(10% 15%, 100% 50%, 10% 85%, 30% 50%)',
        ] as any,
        transform: [
          'translate3d(0,0,0) scale(1) rotate(0deg)',
          'translate3d(0,0,0) scale(0.9) rotate(-2deg)',
        ],
      } as any,
      { duration: 0.45 }
    ).finished;

    await new Promise((r) => setTimeout(r, 350));

    tracing = true;
    spawnTrail();

    const flight = animate(
      ghost,
      {
        transform: [
          'translate3d(0,0,0) scale(0.9) rotate(-2deg)',
          `translate3d(${window.innerWidth * 0.6}px, ${-window.innerHeight * 0.5}px, 0) scale(0.6) rotate(-18deg)`,
        ],
      } as any,
      { duration: 0.7 }
    );

    await flight.finished;

    tracing = false;
    if (trailTimer) clearTimeout(trailTimer);

    ghost.remove();
    trailLayer.remove();

    toast({
      title: t('cta.book'),
      description: t('booking.success'),
    });
    setOpen(false);

    requestAnimationFrame(() => {
      (content as any).style.opacity = '';
      (content as any).style.transform = '';
      (content as any).style.borderRadius = '';
      setAnimating(false);
    });
  };

  return (
    <BookingDialogContext.Provider value={{ open: () => setOpen(true), close: () => setOpen(false) }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent ref={contentRef} className={`${animating ? 'pointer-events-none' : ''}`} aria-labelledby="booking-title">
          <DialogHeader>
            <DialogTitle id="booking-title">{t('cta.book')}</DialogTitle>
            <DialogDescription>{t('booking.description')}</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">{t('booking.form.name')}</Label>
                <Input id="name" name="name" required placeholder={t('booking.placeholders.name')} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">{t('booking.form.email')}</Label>
                <Input id="email" name="email" type="email" required placeholder={t('booking.placeholders.email')} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="company">{t('booking.form.company')}</Label>
                <Input id="company" name="company" placeholder={t('booking.placeholders.company')} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="details">{t('booking.form.details')}</Label>
                <Textarea id="details" name="details" rows={4} placeholder={t('booking.placeholders.details')} />
              </div>
              <DialogFooter className="space-y-2 sm:space-y-0">
                <DialogClose asChild>
                  <Button type="button" variant="secondary" size="sm" disabled={animating}>{t('booking.cancel')}</Button>
                </DialogClose>
                <Button type="submit" variant="primary" size="sm" disabled={animating}>{t('booking.submit')}</Button>
              </DialogFooter>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </BookingDialogContext.Provider>
  );
};
