import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/i18n';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';

interface BookDialogProps {
  product: string;
  size?: React.ComponentProps<typeof Button>['size'];
  variant?: React.ComponentProps<typeof Button>['variant'];
  className?: string;
}

const N8N_WEBHOOK_URL = 'https://n8n.praitech.io/webhook/df10861f-1355-41d0-a26a-8730967d73bc';

const BookDialog: React.FC<BookDialogProps> = ({
  product,
  size = 'default',
  variant = 'royal',
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { t, lang } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      // Сохраняем в БД
      const { error: dbError } = await (supabase as any).from('product_bookings').insert({
        email: email.trim(),
        product: product,
        lang: lang,
        source_path: window.location.pathname,
      });

      if (dbError) throw dbError;

      // Отправляем в n8n webhook
      const webhookResponse = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: product,
          email: email.trim(),
          lang: lang,
          source_path: window.location.pathname,
        }),
      });

      if (!webhookResponse.ok) {
        throw new Error('Webhook request failed');
      }

      toast({ 
        title: t('book.success') || 'Спасибо! Мы свяжемся с вами в ближайшее время.',
        description: t('book.successDescription') || 'Ваша заявка успешно отправлена.'
      });
      setEmail('');
      setOpen(false);
    } catch (err) {
      // Error logged but not displayed in console
      toast({ 
        title: t('book.error') || 'Ошибка отправки',
        description: t('book.errorDescription') || 'Не удалось отправить заявку. Попробуйте позже.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={cn('w-full sm:w-auto shrink-0', className)}
          aria-label={t('cta.book')}
        >
          {t('cta.book')}
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">{t('book.title') || 'Записаться на консультацию'}</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            {t('book.description') || 'Оставьте ваш email, и мы свяжемся с вами.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor={`book-email-${product}`} className="sr-only">
              {t('waitlist.email.placeholder')}
            </label>
            <Input
              id={`book-email-${product}`}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={t('waitlist.email.placeholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full"
              required
              disabled={loading}
            />
          </div>
          <Button 
            type="submit" 
            variant="primary" 
            size="default" 
            disabled={loading} 
            className="w-full"
            aria-label={t('cta.book')}
          >
            {loading ? (t('book.submitting') || 'Отправка...') : t('cta.book')}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookDialog;

