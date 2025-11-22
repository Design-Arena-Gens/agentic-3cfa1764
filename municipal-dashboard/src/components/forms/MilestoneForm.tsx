'use client';

import { useState } from 'react';
import { Project } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

export interface MilestoneFormValues {
  project_id: number;
  name: string;
  description: string;
  due_date: string;
  completed: number;
}

interface MilestoneFormProps {
  projects: Project[];
  projectId: number;
  onSubmit: (values: MilestoneFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export function MilestoneForm({ projects, projectId, onSubmit, onCancel }: MilestoneFormProps) {
  const { t, dir } = useLanguage();
  const [values, setValues] = useState<MilestoneFormValues>({
    project_id: projectId,
    name: '',
    description: '',
    due_date: '',
    completed: 0,
  });

  const handleChange = (key: keyof MilestoneFormValues, value: string | number) => {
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
        <label className="text-sm font-semibold text-slate-700">{t('milestones')}</label>
        <input
          value={values.name}
          onChange={(event) => handleChange('name', event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">{t('phaseDescription')}</label>
        <textarea
          value={values.description}
          onChange={(event) => handleChange('description', event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          rows={3}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">{t('phaseEndDate')}</label>
        <input
          type="date"
          value={values.due_date}
          onChange={(event) => handleChange('due_date', event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
        />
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
