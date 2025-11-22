'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export function LanguageSwitcher() {
  const { switchLanguage, t } = useLanguage();
  return (
    <button
      type="button"
      onClick={switchLanguage}
      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
    >
      {t('languageSwitch')}
    </button>
  );
}
