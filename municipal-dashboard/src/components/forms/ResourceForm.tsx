'use client';

import { useState } from 'react';
import { Resource } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

export interface ResourceFormValues {
  name: string;
  role: string;
  specialization: string;
  contact_email: string;
  contact_phone: string;
  availability: 'available' | 'busy' | 'leave';
}

interface ResourceFormProps {
  initial?: Resource;
  onSubmit: (values: ResourceFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export function ResourceForm({ initial, onSubmit, onCancel }: ResourceFormProps) {
  const { t, dir } = useLanguage();
  const [values, setValues] = useState<ResourceFormValues>({
    name: initial?.name ?? '',
    role: initial?.role ?? '',
    specialization: initial?.specialization ?? '',
    contact_email: initial?.contact_email ?? '',
    contact_phone: initial?.contact_phone ?? '',
    availability: (initial?.availability as ResourceFormValues['availability']) ?? 'available',
  });

  const handleChange = (key: keyof ResourceFormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [key]: value as ResourceFormValues[typeof key],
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
          <label className="text-sm font-semibold text-slate-700">{t('resourceName')}</label>
          <input
            value={values.name}
            onChange={(event) => handleChange('name', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourceRole')}</label>
          <input
            value={values.role}
            onChange={(event) => handleChange('role', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourceSpecialization')}</label>
          <input
            value={values.specialization}
            onChange={(event) => handleChange('specialization', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourceEmail')}</label>
          <input
            type="email"
            value={values.contact_email}
            onChange={(event) => handleChange('contact_email', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourcePhone')}</label>
          <input
            value={values.contact_phone}
            onChange={(event) => handleChange('contact_phone', event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">{t('resourceAvailability')}</label>
          <select
            value={values.availability}
            onChange={(event) =>
              handleChange('availability', event.target.value as ResourceFormValues['availability'])
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-400 focus:bg-white focus:outline-none"
          >
            <option value="available">{t('available')}</option>
            <option value="busy">{t('inProgress')}</option>
            <option value="leave">{t('onHold')}</option>
          </select>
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
