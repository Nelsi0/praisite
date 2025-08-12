import React from 'react';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/i18n/i18n';

const StackBadges: React.FC<{ stack?: string[] }> = ({ stack }) => {
  const { t } = useI18n();
  if (!stack || stack.length === 0) return null;
  return (
    <section aria-labelledby="stack-title" className="mb-10">
      <h2 id="stack-title" className="sr-only">{t('case.stack.title')}</h2>
      <div className="flex flex-wrap gap-2">
        {stack.map((s, i) => (
          <Badge key={i} variant="secondary" className="bg-secondary text-foreground border border-border">
            {s}
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default StackBadges;
