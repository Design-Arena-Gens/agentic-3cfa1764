'use client';

import { Milestone } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface MilestonesListProps {
  milestones: Milestone[];
  onAdd: () => void;
}

export function MilestonesList({ milestones, onAdd }: MilestonesListProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{t('upcomingMilestones')}</h3>
          <p className="text-sm text-slate-500">{t('reminders')}</p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600"
        >
          + {t('milestones')}
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {milestones.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            {t('emptyMilestones')}
          </div>
        )}
        {milestones.map((milestone) => (
          <div
            key={milestone.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div>
              <h4 className="text-sm font-semibold text-slate-800">{milestone.name}</h4>
              <p className="text-xs text-slate-500">{milestone.description ?? '—'}</p>
            </div>
            <div className="text-xs font-semibold text-slate-600">{milestone.due_date ?? '—'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
