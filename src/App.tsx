import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider, useLanguage } from './i18n/context'
import { ThemeProvider } from './context/ThemeContext'
import { useContent } from './hooks/useContent'
import { HomePage } from './pages/HomePage'
import { SzkoleniePage } from './pages/SzkoleniePage'
import { WdrozeniaPage } from './pages/WdrozeniaPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsOfUsePage } from './pages/TermsOfUsePage'
import { CASE_STUDIES_PATH } from './constants/links'

/**
 * On navigation: jump to the section named in `location.state.scrollTo`
 * (set by nav links that target a section on another page), otherwise to the top.
 */
const ScrollManager: React.FC = () => {
  const { pathname, state } = useLocation();
  const target: string | undefined = state?.scrollTo;

  useEffect(() => {
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, target]);

  return null;
};

const AppRoutes: React.FC = () => {
  const { content } = useContent();
  const { locale } = useLanguage();

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path={`/${content.NAV.URLS.TRAINING}`} element={<SzkoleniePage />} />
      <Route path={`/${content.NAV.URLS.IMPLEMENTATIONS}`} element={<WdrozeniaPage />} />
      <Route path={`/${CASE_STUDIES_PATH}/:slug`} element={<CaseStudyPage />} />
      {locale === 'pl' && (
        <>
          <Route path="/polityka-prywatnosci" element={<PrivacyPolicyPage />} />
          <Route path="/regulamin" element={<TermsOfUsePage />} />
        </>
      )}
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollManager />
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
