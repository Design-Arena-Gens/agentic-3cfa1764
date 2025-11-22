'use client';

import { Project, ProjectResource, Resource } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface ResourceAssignmentsProps {
  projects: Project[];
  resources: Resource[];
  assignments: Record<number, ProjectResource[]>;
  onAssign: (project: Project) => void;
}

const availabilityColors: Record<string, string> = {
  available: 'bg-emerald-100 text-emerald-700',
  busy: 'bg-amber-100 text-amber-700',
  leave: 'bg-rose-100 text-rose-700',
};

export function ResourceAssignments({
  projects,
  resources,
  assignments,
  onAssign,
}: ResourceAssignmentsProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{t('resources')}</h3>
          <p className="text-sm text-slate-500">{t('resourceAssignments')}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (resources.length === 0 || projects.length === 0) return;
            onAssign(projects[0]);
          }}
          className="rounded-full border border-sky-400 px-4 py-2 text-sm font-semibold text-sky-600 transition hover:bg-sky-50"
        >
          + {t('assignResource')}
        </button>
      </div>
      <div className="mt-4 space-y-4">
        {resources.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            {t('noData')}
          </div>
        )}
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">{resource.name}</h4>
                <p className="text-xs text-slate-500">{resource.specialization ?? resource.role ?? '—'}</p>
              </div>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  availabilityColors[resource.availability] ?? 'bg-slate-200 text-slate-600'
                }`}
              >
                {resource.availability}
              </span>
            </div>
            <div className="mt-3 space-y-2 text-xs text-slate-500">
              <p>{resource.contact_email ?? '—'} | {resource.contact_phone ?? '—'}</p>
              <div className="space-y-1">
                {(assignments[resource.id] ?? []).map((assignment) => {
                  const project = projects.find((p) => p.id === assignment.project_id);
                  return (
                    <div key={assignment.id} className="rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                        <span>{project?.name ?? '—'}</span>
                        <span>{assignment.allocation_percentage}%</span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">{assignment.assignment_role ?? '—'}</p>
                    </div>
                  );
                })}
                {(assignments[resource.id] ?? []).length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 px-3 py-2 text-center text-xs text-slate-400">
                    {t('noData')}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
