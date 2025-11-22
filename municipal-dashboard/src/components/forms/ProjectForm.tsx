'use client';

import { useMemo, useState } from 'react';
import { Project } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

export interface ProjectFormValues {
  municipality_name: string;
  code: string;
  name: string;
  description: string;
  category: string;
  budget: number;
  spent: number;
  status: string;
  priority: string;
  start_date: string;
  end_date: string;
  progress: number;
  risk_level: string;
}

interface ProjectFormProps {
  initial?: Project;
  onSubmit: (values: ProjectFormValues) => Promise<void> | void;
  onCancel: () => void;
}

const statusOptions = ['planned', 'in_progress', 'completed', 'on_hold', 'cancelled'];
const priorityOptions = ['low', 'medium', 'high', 'critical'];
const riskOptions = ['low', 'medium', 'high'];

export function ProjectForm({ initial, onSubmit, onCancel }: ProjectFormProps) {
  const { t, dir } = useLanguage();
  const defaultValues = useMemo<ProjectFormValues>(
    () => ({
      municipality_name: '',
      code: '',
      name: '',
      description: '',
      category: '',
      budget: 0,
      spent: 0,
      status: 'planned',
      priority: 'medium',
      start_date: '',
      end_date: '',
      progress: 0,
      risk_level: 'low',
    }),
    [],
  );

  const [values, setValues] = useState<ProjectFormValues>(
    initial
      ? {
          municipality_name: '',
          code: initial.code,
          name: initial.name,
          description: initial.description ?? '',
          category: initial.category ?? '',
          budget: initial.budget,
          spent: initial.spent,
          status: initial.status,
          priority: initial.priority,
          start_date: initial.start_date ?? '',
          end_date: initial.end_date ?? '',
          progress: initial.progress,
          risk_level: initial.risk_level,
        }
      : defaultValues,
  );

  const handleChange = (key: keyof ProjectFormValues, value: string | number) => {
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
          <label className="text-sm font-semibold text-slate-700">{t('municipalityName')}</label>
          <input
            value={values.municipality_name}
            onChange={(event) => handleChange('municipality_name', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
            required={!initial}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectCode')}</label>
          <input
            value={values.code}
            onChange={(event) => handleChange('code', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectName')}</label>
          <input
            value={values.name}
            onChange={(event) => handleChange('name', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectCategory')}</label>
          <input
            value={values.category}
            onChange={(event) => handleChange('category', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectDescription')}</label>
          <textarea
            value={values.description}
            onChange={(event) => handleChange('description', event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
            rows={3}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectBudget')}</label>
          <input
            type="number"
            min={0}
            value={values.budget}
            onChange={(event) => handleChange('budget', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectSpent')}</label>
          <input
            type="number"
            min={0}
            value={values.spent}
            onChange={(event) => handleChange('spent', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectStatus')}</label>
          <select
            value={values.status}
            onChange={(event) => handleChange('status', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectPriority')}</label>
          <select
            value={values.priority}
            onChange={(event) => handleChange('priority', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            {priorityOptions.map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectStartDate')}</label>
          <input
            type="date"
            value={values.start_date}
            onChange={(event) => handleChange('start_date', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectEndDate')}</label>
          <input
            type="date"
            value={values.end_date}
            onChange={(event) => handleChange('end_date', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('progress')}</label>
          <input
            type="number"
            min={0}
            max={100}
            value={values.progress}
            onChange={(event) => handleChange('progress', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('projectRisk')}</label>
          <select
            value={values.risk_level}
            onChange={(event) => handleChange('risk_level', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            {riskOptions.map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3">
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
