'use client';

import { DashboardSummary } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface SummaryCardsProps {
  summary: DashboardSummary;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'SAR' }).format(value);

export function SummaryCards({ summary }: SummaryCardsProps) {
  const { t } = useLanguage();

  const cards = [
    {
      title: t('summaryActiveProjects'),
      value: summary.activeProjects,
      sub: `${summary.totalProjects} ${t('projects')}`,
      accent: 'bg-sky-500 text-white',
    },
    {
      title: t('summaryCompletionRate'),
      value: `${Math.round(summary.completionRate)}%`,
      sub: t('overallHealth'),
      accent: 'bg-emerald-500 text-white',
    },
    {
      title: t('summaryTotalBudget'),
      value: formatCurrency(summary.totalBudget),
      sub: `${t('spent')}: ${formatCurrency(summary.totalSpent)}`,
      accent: 'bg-amber-500 text-white',
    },
    {
      title: t('summaryResourceUtilization'),
      value: `${summary.resourceUtilization}%`,
      sub: t('resourcesUtilization'),
      accent: 'bg-violet-500 text-white',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
        >
          <div className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold ${card.accent}`}>
            {card.sub}
          </div>
          <h3 className="mt-6 text-sm font-medium text-slate-500">{card.title}</h3>
          <p className="mt-2 text-3xl font-bold text-slate-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
