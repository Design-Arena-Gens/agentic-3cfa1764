'use client';

import { useState } from 'react';
import { Project, Resource } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

export interface AssignmentFormValues {
  project_id: number;
  resource_id: number;
  assignment_role: string;
  allocation_percentage: number;
  start_date: string;
  end_date: string;
}

interface AssignmentFormProps {
  projects: Project[];
  resources: Resource[];
  defaultProjectId?: number;
  onSubmit: (values: AssignmentFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export function AssignmentForm({
  projects,
  resources,
  defaultProjectId,
  onSubmit,
  onCancel,
}: AssignmentFormProps) {
  const { t, dir } = useLanguage();
  const [values, setValues] = useState<AssignmentFormValues>({
    project_id: defaultProjectId ?? (projects[0]?.id ?? 0),
    resource_id: resources[0]?.id ?? 0,
    assignment_role: '',
    allocation_percentage: 50,
    start_date: '',
    end_date: '',
  });

  const handleChange = (key: keyof AssignmentFormValues, value: string | number) => {
    setValues((prev) => ({
      ...prev,
      [key]: typeof prev[key] === 'number' ? Number(value) : value,
    }));
  };

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSubmit(values);
      }}
      dir={dir}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectName')}</label>
          <select
            value={values.project_id}
            onChange={(event) => handleChange('project_id', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourceName')}</label>
          <select
            value={values.resource_id}
            onChange={(event) => handleChange('resource_id', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            {resources.map((resource) => (
              <option key={resource.id} value={resource.id}>
                {resource.name}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('assignResource')}</label>
          <input
            value={values.assignment_role}
            onChange={(event) => handleChange('assignment_role', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('progress')}</label>
          <input
            type="number"
            min={0}
            max={100}
            value={values.allocation_percentage}
            onChange={(event) => handleChange('allocation_percentage', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('phaseStartDate')}</label>
          <input
            type="date"
            value={values.start_date}
            onChange={(event) => handleChange('start_date', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('phaseEndDate')}</label>
          <input
            type="date"
            value={values.end_date}
            onChange={(event) => handleChange('end_date', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        >
          {t('cancel')}
        </button>
        <button
          type="submit"
          className="rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600"
        >
          {t('save')}
        </button>
      </div>
    </form>
  );
}
