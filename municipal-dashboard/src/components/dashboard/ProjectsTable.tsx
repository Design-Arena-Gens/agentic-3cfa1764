'use client';

import { useMemo, useState } from 'react';
import { Project } from '@/lib/types';
import { StatusBadge } from '@/components/common/StatusBadge';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProjectsTableProps {
  projects: Project[];
  onSelect: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

export function ProjectsTable({ projects, onSelect, onEdit, onDelete }: ProjectsTableProps) {
  const { t, dir } = useLanguage();
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    if (!query.trim()) return projects;
    const lower = query.toLowerCase();
    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(lower) ||
        project.code.toLowerCase().includes(lower) ||
        (project.category ?? '').toLowerCase().includes(lower),
    );
  }, [projects, query]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{t('projects')}</h3>
          <p className="text-sm text-slate-500">
            {t('summaryActiveProjects')}: {projects.length}
          </p>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('searchPlaceholder')}
          className="w-full md:w-72 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          dir={dir}
        />
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('projectCode')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('projectName')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('projectCategory')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('progress')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('status')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('priority')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('projectStartDate')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('projectEndDate')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('budget')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('spent')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('remaining')}
              </th>
              <th className="px-3 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan={12} className="px-3 py-6 text-center text-sm text-slate-500">
                  {t('noData')}
                </td>
              </tr>
            )}
            {filteredProjects.map((project) => (
              <tr
                key={project.id}
                className="cursor-pointer transition hover:bg-slate-50"
                onClick={() => onSelect(project)}
              >
                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-slate-900">
                  {project.code}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-800">{project.name}</td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-500">
                  {project.category ?? '—'}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div
                        className="h-2 rounded-full bg-sky-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="whitespace-nowrap text-xs font-semibold text-slate-600">
                      {Math.round(project.progress)}%
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <StatusBadge status={project.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-600">
                  {project.priority}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-500">
                  {project.start_date ?? '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-500">
                  {project.end_date ?? '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-slate-700">
                  {project.budget.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-slate-700">
                  {project.spent.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-600">
                  {(project.budget - project.spent).toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600 hover:border-sky-300 hover:text-sky-600"
                      onClick={(event) => {
                        event.stopPropagation();
                        onEdit(project);
                      }}
                    >
                      ✏️
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-rose-200 px-4 py-1 text-xs font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDelete(project);
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
