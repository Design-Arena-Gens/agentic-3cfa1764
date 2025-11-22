'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDirection, SupportedLang, translations } from '@/i18n/translations';

interface LanguageContextValue {
  lang: SupportedLang;
  dir: 'rtl' | 'ltr';
  t: (key: string) => string;
  switchLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<SupportedLang>(() => {
    if (typeof window === 'undefined') return 'ar';
    const stored = window.localStorage.getItem('lang') as SupportedLang | null;
    if (stored && translations[stored]) {
      return stored;
    }
    return 'ar';
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = getDirection(lang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('lang', lang);
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: getDirection(lang),
      t: (key: string) => translations[lang][key] ?? key,
      switchLanguage: () => setLang((current) => (current === 'ar' ? 'en' : 'ar')),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
