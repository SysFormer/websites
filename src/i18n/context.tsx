import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Locale, SiteContent } from './types';
import pl from '../constants/pl';
import en from '../constants/en';

const CONTENT_MAP: Record<Locale, SiteContent> = { pl, en };

/** First of the visitor's browser languages that the site is available in */
function browserLocale(): Locale {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const code = (language || '').toLowerCase();
    if (code.startsWith('pl')) return 'pl';
    if (code.startsWith('en')) return 'en';
  }
  return 'en';
}

function storedLocale(): Locale | null {
  try {
    const stored = localStorage.getItem('locale');
    return stored === 'pl' || stored === 'en' ? stored : null;
  } catch {
    return null;
  }
}

function storeLocale(locale: Locale) {
  try {
    localStorage.setItem('locale', locale);
  } catch {
    /* storage unavailable: the choice lasts for this visit only */
  }
}

/**
 * Order: `?lang=` in the address, the visitor's earlier choice, the Polish domain,
 * then the browser language.
 */
function detectLocale(): Locale {
  const paramLang = new URLSearchParams(window.location.search).get('lang');
  if (paramLang === 'pl' || paramLang === 'en') {
    storeLocale(paramLang);
    return paramLang;
  }

  const stored = storedLocale();
  if (stored) return stored;

  if (window.location.hostname.includes('potega.ai')) return 'pl';

  return browserLocale();
}

interface LanguageContextType {
  locale: Locale;
  content: SiteContent;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = (newLocale: Locale) => {
    storeLocale(newLocale);
    setLocaleState(newLocale);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, content: CONTENT_MAP[locale], setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
