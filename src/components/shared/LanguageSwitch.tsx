import React from 'react';
import { useLanguage } from '../../i18n/context';
import styles from './LanguageSwitch.module.css';

/** One compact button that shows the language it switches to */
export const LanguageSwitch: React.FC = () => {
  const { locale, content, setLocale } = useLanguage();
  const target = locale === 'pl' ? 'en' : 'pl';
  const { TARGET_CODE, LABEL } = content.LANGUAGE_SWITCH;

  return (
    <button
      type="button"
      className={styles.switch}
      onClick={() => setLocale(target)}
      aria-label={LABEL}
      title={LABEL}
      lang={target}
    >
      {TARGET_CODE}
    </button>
  );
};
