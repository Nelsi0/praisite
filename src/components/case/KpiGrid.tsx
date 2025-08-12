import React from 'react';

export type KPI = { label: string; value: string };

const KpiGrid: React.FC<{ kpis?: KPI[] }> = ({ kpis }) => {
  if (!kpis || kpis.length === 0) return null;
  return (
    <section aria-labelledby="kpi-title" className="mb-10">
      <div className="grid gap-4 md:grid-cols-3">
        {kpis.map((k, i) => (
          <div key={i} className="rounded-xl border border-border bg-card/60 shadow-card p-5">
            <div className="text-sm text-slate mb-1">{k.label}</div>
            <div className="text-2xl font-semibold text-white">{k.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KpiGrid;
