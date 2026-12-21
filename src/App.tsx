import React, { useEffect } from 'react'
import { BrowserRouter, Navigate, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { LanguageProvider, useLanguage } from './i18n/context'
import { ThemeProvider } from './context/ThemeContext'
import { useContent } from './hooks/useContent'
import { HomePage } from './pages/HomePage'
import { SzkoleniePage } from './pages/SzkoleniePage'
import { WdrozeniaPage } from './pages/WdrozeniaPage'
import { PlatformPage } from './pages/PlatformPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsOfUsePage } from './pages/TermsOfUsePage'
import { CASE_STUDIES_PATH } from './constants/links'
import { SERVICE_SLUGS, translatePath } from './i18n/paths'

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

/**
 * Keeps the address and the tab title in step with the language: after a switch (or a link
 * written in the other language) `/szkolenie` becomes `/training` and the other way round.
 */
const LocaleSync: React.FC = () => {
  const { content } = useContent();
  const { locale } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname } = location;

  useEffect(() => {
    const localized = translatePath(pathname, locale);
    if (localized !== pathname) {
      navigate({ pathname: localized, search: location.search, hash: location.hash }, { replace: true });
    }
    // Case study pages set their own title
    if (!pathname.startsWith(`/${CASE_STUDIES_PATH}/`)) {
      document.title = content.META.TITLE;
    }
  }, [pathname, locale]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
};

const AppRoutes: React.FC = () => {
  const { locale } = useLanguage();

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {SERVICE_SLUGS.TRAINING.map((slug) => (
        <Route key={slug} path={`/${slug}`} element={<SzkoleniePage />} />
      ))}
      {SERVICE_SLUGS.IMPLEMENTATIONS.map((slug) => (
        <Route key={slug} path={`/${slug}`} element={<WdrozeniaPage />} />
      ))}
      {SERVICE_SLUGS.PLATFORM.map((slug) => (
        <Route key={slug} path={`/${slug}`} element={<PlatformPage />} />
      ))}
      <Route path={`/${CASE_STUDIES_PATH}/:slug`} element={<CaseStudyPage />} />
      {locale === 'pl' && (
        <>
          <Route path="/polityka-prywatnosci" element={<PrivacyPolicyPage />} />
          <Route path="/regulamin" element={<TermsOfUsePage />} />
        </>
      )}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollManager />
          <LocaleSync />
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
