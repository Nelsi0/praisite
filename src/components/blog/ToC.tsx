import React from 'react';

export type TocItem = { id: string; text: string; level: number };

interface ToCProps {
  items: TocItem[];
  activeId?: string;
}

const ToC: React.FC<ToCProps> = ({ items, activeId }) => {
  if (!items.length) return null;
  return (
    <aside aria-label="Table of contents" className="sticky top-24 hidden lg:block w-64 shrink-0">
      <div className="rounded-2xl border border-lime/10 bg-midnight/40 p-4 shadow-card">
        <h3 className="text-sm font-semibold text-white mb-2">On this page</h3>
        <nav>
          <ul className="space-y-1 text-sm">
            {items.map((it) => {
              const isActive = it.id === activeId;
              return (
                <li key={it.id} className={(it.level === 3 ? 'pl-4 ' : '') + (isActive ? 'border-l border-royal/40 ml-[-1px]' : '')}>
                  <a
                    href={`#${it.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={
                      'story-link ' +
                      (isActive ? 'text-royal' : 'text-slate hover:text-royal')
                    }
                  >
                    {it.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default ToC;
