import React from 'react';
import { useI18n } from '@/i18n/i18n';

const SectionNav: React.FC = () => {
  const { t } = useI18n();
  const items = [
    { id: 'background', label: t('case.sections.background') },
    { id: 'solution', label: t('case.sections.solution') },
    { id: 'results', label: t('case.sections.results') },
  ];

  return (
    <nav aria-label="Case sections" className="sticky top-24 hidden lg:block">
      <ul className="space-y-2 text-sm text-slate">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="hover:text-foreground transition-colors">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SectionNav;
