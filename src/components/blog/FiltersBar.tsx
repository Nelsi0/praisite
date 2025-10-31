import React from 'react';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/i18n/i18n';

interface FiltersBarProps {
  tags: string[];
  activeTag: string | null;
  onChange: (tag: string | null) => void;
}

const FiltersBar: React.FC<FiltersBarProps> = ({ tags, activeTag, onChange }) => {
  const { t } = useI18n();
  const labelFor = (slug: string) => {
    const key = `blog.tags.${slug}`;
    const translated = t(key);
    return translated === key ? slug : translated;
  };
  if (tags.length === 0) return null;
  return (
    <aside className="sticky top-16 z-10 -mx-4 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-midnight/40">
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <button
          className={`whitespace-nowrap ${activeTag === null ? 'opacity-100' : 'opacity-70'}`}
          onClick={() => onChange(null)}
          aria-pressed={activeTag === null}
        >
          <Badge variant="outline" className="border-royal/40 text-slate">{t('filters.all')}</Badge>
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={`whitespace-nowrap ${activeTag === tag ? 'opacity-100' : 'opacity-70'}`}
            onClick={() => onChange(activeTag === tag ? null : tag)}
            aria-pressed={activeTag === tag}
          >
            <Badge variant={activeTag === tag ? 'secondary' : 'outline'} className="border-royal/40 text-slate bg-royal/10">
              {labelFor(tag)}
            </Badge>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default FiltersBar;
