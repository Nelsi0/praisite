import React, { createContext, useContext, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';
import { useI18n } from '@/i18n/i18n';
import { animate } from 'motion';
import { supabase } from '@/integrations/supabase/client';
// Rebuilt form from scratch: simple controlled fields with manual validation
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
export const BookingDialogProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [open, setOpen] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const {
    t
  } = useI18n();
  const runSubmitAnimation = async () => {
    if (animating) return;
    setAnimating(true);
    const content = contentRef.current;
    if (!content) {
      setAnimating(false);
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      await animate(content, { scale: 0.95, opacity: [1, 0] } as any, { duration: 0.2 }).finished;
      toast({ title: t('cta.book'), description: t('booking.success') });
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
    Object.assign(trailLayer.style, { position: 'fixed', left: '0', top: '0', width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: '9998' } as CSSStyleDeclaration);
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
        zIndex: '9997'
      } as CSSStyleDeclaration);
      trailLayer.appendChild(dot);
      animate(dot, { transform: [`translate3d(0,0,0) scale(1)`, `translate3d(${-40 - Math.random() * 20}px, ${10 - Math.random() * 20}px, 0) scale(0.2)`], opacity: [0.85, 0] } as any, { duration: 0.8 }).finished.then(() => dot.remove());
      trailTimer = window.setTimeout(spawnTrail, 60) as unknown as number;
    };
    await animate(ghost, { clipPath: ['polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 'polygon(10% 15%, 100% 50%, 10% 85%, 30% 50%)'] as any, transform: ['translate3d(0,0,0) scale(1) rotate(0deg)', 'translate3d(0,0,0) scale(0.9) rotate(-2deg)'] } as any, { duration: 0.45 }).finished;
    await new Promise(r => setTimeout(r, 350));
    tracing = true;
    spawnTrail();
    const flight = animate(ghost, { transform: ['translate3d(0,0,0) scale(0.9) rotate(-2deg)', `translate3d(${window.innerWidth * 0.6}px, ${-window.innerHeight * 0.5}px, 0) scale(0.6) rotate(-18deg)`] } as any, { duration: 0.7 });
    await flight.finished;
    tracing = false;
    if (trailTimer) clearTimeout(trailTimer);
    ghost.remove();
    trailLayer.remove();
    toast({ title: t('cta.book'), description: t('booking.success') });
    setOpen(false);
    requestAnimationFrame(() => {
      (content as any).style.opacity = '';
      (content as any).style.transform = '';
      (content as any).style.borderRadius = '';
      setAnimating(false);
    });
  };

  const [values, setValues] = useState({ name: '', email: '', company: '', details: '', website: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; company?: string; details?: string } | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const detailsRef = useRef<HTMLTextAreaElement | null>(null);

  const validate = () => {
    const next: { name?: string; email?: string; company?: string; details?: string } = {};
    if (!values.name || values.name.trim().length === 0) next.name = t('booking.validation.name.required');
    else if (values.name.trim().length < 2) next.name = t('academy.enroll.validation.name.min');
    if (!values.email || values.email.trim().length === 0) next.email = t('academy.enroll.validation.email.required');
    else {
      const emailPattern = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
      if (!emailPattern.test(values.email.trim())) next.email = t('academy.enroll.validation.email.invalid');
    }
    if (!values.company || values.company.trim().length === 0) next.company = t('booking.validation.company.required');
    if (!values.details || values.details.trim().length === 0) next.details = t('booking.validation.details.required');
    setErrors(next);
    const firstKey = (['name','email','company','details'] as const).find((k) => (next as any)[k]);
    if (firstKey === 'name') nameRef.current?.focus();
    else if (firstKey === 'email') emailRef.current?.focus();
    else if (firstKey === 'company') companyRef.current?.focus();
    else if (firstKey === 'details') detailsRef.current?.focus();
    return Object.keys(next).length === 0;
  };

  const validateField = (key: 'name' | 'email' | 'company' | 'details', value: string): string | undefined => {
    const v = (value ?? '').trim();
    if (key === 'name') {
      if (v.length === 0) return t('booking.validation.name.required');
      if (v.length < 2) return t('academy.enroll.validation.name.min');
      return undefined;
    }
    if (key === 'email') {
      if (v.length === 0) return t('academy.enroll.validation.email.required');
      const emailPattern = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
      if (!emailPattern.test(v)) return t('academy.enroll.validation.email.invalid');
      return undefined;
    }
    if (key === 'company') {
      if (v.length === 0) return t('booking.validation.company.required');
      return undefined;
    }
    if (key === 'details') {
      if (v.length === 0) return t('booking.validation.details.required');
      return undefined;
    }
    return undefined;
  };
  return <BookingDialogContext.Provider value={{
    open: () => setOpen(true),
    close: () => setOpen(false)
  }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent ref={contentRef} className={`${animating ? 'pointer-events-none' : ''} !max-w-4xl`} aria-labelledby="booking-title">
          <DialogHeader>
            <DialogTitle id="booking-title">{t('cta.book')}</DialogTitle>
            <DialogDescription>{t('booking.description')}</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = validate();
                if (!ok) return;
                if (values.website && values.website.length > 0) { setOpen(false); return; }

                try {
                  setSubmitting(true);
                  const params = new URLSearchParams(window.location.search);
                  const { error } = await (supabase as any).from('crm_leads').insert([
                    {
                      name: values.name.trim(),
                      email: values.email.trim(),
                      company: values.company.trim(),
                      message: values.details.trim(),
                      source: window.location.pathname || 'booking_dialog',
                      utm_source: params.get('utm_source'),
                      utm_medium: params.get('utm_medium'),
                      utm_campaign: params.get('utm_campaign'),
                      utm_term: params.get('utm_term'),
                      utm_content: params.get('utm_content'),
                    },
                  ]);
                  if (error) throw error;
                  await runSubmitAnimation();
                  setValues({ name: '', email: '', company: '', details: '', website: '' });
                } catch (err: any) {
                  // Error logged but not displayed in console
                  toast({ description: t('waitlist.error') });
                } finally {
                  setSubmitting(false);
                }
              }}
              className="space-y-4"
            >
              <div className="grid gap-2">
                <label htmlFor="booking_name" className={errors?.name ? 'text-destructive' : undefined}>{t('booking.form.name')}</label>
                <Input
                  id="booking_name"
                  ref={nameRef}
                  placeholder={t('booking.placeholders.name')}
                  value={values.name}
                  onChange={(e) => {
                    const nv = e.target.value;
                    setValues((v) => ({ ...v, name: nv }));
                    setErrors((prev) => {
                      const next = { ...(prev ?? {}) } as any;
                      const msg = validateField('name', nv);
                      if (msg) next.name = msg; else delete next.name;
                      return next;
                    });
                  }}
                  aria-invalid={Boolean(errors?.name)}
                  className={errors?.name ? 'border-destructive ring-1 ring-destructive focus-visible:ring-destructive' : undefined}
                />
                {errors?.name && <p className="text-sm font-medium text-destructive">{errors.name}</p>}
              </div>
              <div className="grid gap-2">
                <label htmlFor="booking_email" className={errors?.email ? 'text-destructive' : undefined}>{t('booking.form.email')}</label>
                <Input
                  id="booking_email"
                  ref={emailRef}
                  type="email"
                  placeholder={t('booking.placeholders.email')}
                  value={values.email}
                  onChange={(e) => {
                    const nv = e.target.value;
                    setValues((v) => ({ ...v, email: nv }));
                    setErrors((prev) => {
                      const next = { ...(prev ?? {}) } as any;
                      const msg = validateField('email', nv);
                      if (msg) next.email = msg; else delete next.email;
                      return next;
                    });
                  }}
                  aria-invalid={Boolean(errors?.email)}
                  className={errors?.email ? 'border-destructive ring-1 ring-destructive focus-visible:ring-destructive' : undefined}
                />
                {errors?.email && <p className="text-sm font-medium text-destructive">{errors.email}</p>}
              </div>
              <div className="grid gap-2">
                <label htmlFor="booking_company" className={errors?.company ? 'text-destructive' : undefined}>{t('booking.form.company')}</label>
                <Input
                  id="booking_company"
                  ref={companyRef}
                  placeholder={t('booking.placeholders.company')}
                  value={values.company}
                  onChange={(e) => {
                    const nv = e.target.value;
                    setValues((v) => ({ ...v, company: nv }));
                    setErrors((prev) => {
                      const next = { ...(prev ?? {}) } as any;
                      const msg = validateField('company', nv);
                      if (msg) next.company = msg; else delete next.company;
                      return next;
                    });
                  }}
                  aria-invalid={Boolean(errors?.company)}
                  className={errors?.company ? 'border-destructive ring-1 ring-destructive focus-visible:ring-destructive' : undefined}
                />
                {errors?.company && <p className="text-sm font-medium text-destructive">{errors.company}</p>}
              </div>
              <div className="grid gap-2">
                <label htmlFor="booking_details" className={errors?.details ? 'text-destructive' : undefined}>{t('booking.form.details')}</label>
                <Textarea
                  id="booking_details"
                  ref={detailsRef}
                  rows={4}
                  placeholder={t('booking.placeholders.details')}
                  value={values.details}
                  onChange={(e) => {
                    const nv = e.target.value;
                    setValues((v) => ({ ...v, details: nv }));
                    setErrors((prev) => {
                      const next = { ...(prev ?? {}) } as any;
                      const msg = validateField('details', nv);
                      if (msg) next.details = msg; else delete next.details;
                      return next;
                    });
                  }}
                  aria-invalid={Boolean(errors?.details)}
                  className={errors?.details ? 'border-destructive ring-1 ring-destructive focus-visible:ring-destructive' : undefined}
                />
                {errors?.details && <p className="text-sm font-medium text-destructive">{errors.details}</p>}
              </div>
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
                value={values.website}
                onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
              />
              <DialogFooter className="flex-row items-center justify-end gap-2">
                <Button type="submit" variant="primary" size="lg" disabled={animating || submitting}>{t('booking.submit')}</Button>
              </DialogFooter>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </BookingDialogContext.Provider>;
};