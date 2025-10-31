import React from 'react';
import { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import WaitlistForm from '@/components/WaitlistForm';
import { useI18n } from '@/i18n/i18n';
import { cn } from '@/lib/utils';

interface WaitlistDialogProps {
  product: string;
  size?: React.ComponentProps<typeof Button>['size'];
  variant?: React.ComponentProps<typeof Button>['variant'];
  className?: string;
}

const WaitlistDialog: React.FC<WaitlistDialogProps> = ({
  product,
  size = 'default',
  variant = 'royal',
  className,
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={cn('w-full sm:w-auto shrink-0', className)}
          aria-label={t('waitlist.cta')}
        >
          {t('waitlist.cta')}
        </Button>
      </DialogTrigger>
      <DialogContent className="mx-4 w-[min(92vw,480px)] rounded-xl p-6 sm:p-7">
        <DialogHeader>
          <DialogTitle className="text-center">{t('waitlist.title')}</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">{t('waitlist.subtitle')}</DialogDescription>
        </DialogHeader>
        <WaitlistForm product={product} onSubmitted={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default WaitlistDialog;
