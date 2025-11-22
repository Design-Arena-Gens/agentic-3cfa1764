'use client';

import { clsx } from 'clsx';
import { useLanguage } from '@/contexts/LanguageContext';

interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  planned: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-amber-100 text-amber-700',
  completed: 'bg-green-100 text-green-700',
  on_hold: 'bg-slate-200 text-slate-700',
  cancelled: 'bg-rose-100 text-rose-700',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useLanguage();
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        statusStyles[status] ?? 'bg-slate-200 text-slate-700',
      )}
    >
      {t(status)}
    </span>
  );
}
