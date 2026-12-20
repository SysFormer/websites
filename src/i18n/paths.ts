import type { Locale } from './types';
import pl from '../constants/pl';
import en from '../constants/en';

const URLS: Record<Locale, { TRAINING: string; IMPLEMENTATIONS: string }> = {
  pl: pl.NAV.URLS,
  en: en.NAV.URLS,
};

const LOCALES = Object.keys(URLS) as Locale[];

/** Every locale's slug for a page, so a link in one language still opens when the site is shown in another */
export const TRAINING_SLUGS = [...new Set(LOCALES.map((locale) => URLS[locale].TRAINING))];
export const IMPLEMENTATION_SLUGS = [...new Set(LOCALES.map((locale) => URLS[locale].IMPLEMENTATIONS))];

/** Legal pages exist in Polish only */
const PL_ONLY_PATHS = ['/polityka-prywatnosci', '/regulamin'];

/** The address of the same page in another language */
export function translatePath(pathname: string, to: Locale): string {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  if (TRAINING_SLUGS.includes(slug)) return `/${URLS[to].TRAINING}`;
  if (IMPLEMENTATION_SLUGS.includes(slug)) return `/${URLS[to].IMPLEMENTATIONS}`;
  if (to !== 'pl' && PL_ONLY_PATHS.includes(`/${slug}`)) return '/';
  return pathname;
}
