import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Locale, SiteContent } from './types';
import pl from '../constants/pl';
import en from '../constants/en';

const CONTENT_MAP: Record<Locale, SiteContent> = { pl, en };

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
 * Order: `?lang=` in the address, then the visitor's earlier choice, otherwise Polish.
 * English is one click away in the menu.
 */
function detectLocale(): Locale {
  const paramLang = new URLSearchParams(window.location.search).get('lang');
  if (paramLang === 'pl' || paramLang === 'en') {
    storeLocale(paramLang);
    return paramLang;
  }

  return storedLocale() ?? 'pl';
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
