import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/i18n';
import { supabase } from '@/integrations/supabase/client';

interface WaitlistFormProps {
  product: string;
  compact?: boolean;
  onSubmitted?: () => void;
}

const WaitlistForm: React.FC<WaitlistFormProps> = ({ product, compact = false, onSubmitted }) => {
  const { toast } = useToast();
  const { lang, t } = useI18n();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [botField, setBotField] = useState(''); // honeypot

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField) return; // bot detected
    if (!email) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('waitlist').insert({
        email,
        product,
        lang,
        source_path: window.location.pathname,
      });
      if (error) throw error;
      toast({ title: t('waitlist.success') });
      setEmail('');
      onSubmitted?.();
    } catch (err) {
      // Error logged but not displayed in console
      toast({ title: t('waitlist.error') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className={`flex w-full items-stretch ${compact ? 'gap-2' : 'gap-3'} ${compact ? 'flex-col sm:flex-row' : 'flex-col'}`}>
      <label className="sr-only" htmlFor={`email-${product}`}>{t('waitlist.email.placeholder')}</label>
      <Input
        id={`email-${product}`}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={t('waitlist.email.placeholder')}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`${compact ? 'h-10 sm:flex-1' : 'h-12'} w-full`}
        required
      />
      {/* Honeypot field */}
      <input
        type="text"
        value={botField}
        onChange={(e) => setBotField(e.target.value)}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      />
      <Button type="submit" variant="royal" size={compact ? 'sm' : 'default'} disabled={loading} className={`w-full ${compact ? 'sm:w-auto' : ''} shrink-0 whitespace-normal text-center leading-snug`} aria-label={t('waitlist.cta')}>
        {loading ? '…' : t('waitlist.cta')}
      </Button>
    </form>
  );
};

export default WaitlistForm;
