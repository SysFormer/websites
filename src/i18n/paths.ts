import type { Locale, ServiceKey } from './types';
import pl from '../constants/pl';
import en from '../constants/en';

const URLS: Record<Locale, Record<ServiceKey, string>> = {
  pl: pl.NAV.URLS,
  en: en.NAV.URLS,
};

const LOCALES = Object.keys(URLS) as Locale[];
const SERVICES = Object.keys(URLS.pl) as ServiceKey[];

/** Every locale's slug for a service page, so a link in one language still opens when the site is shown in another */
export const SERVICE_SLUGS: Record<ServiceKey, string[]> = Object.fromEntries(
  SERVICES.map((key) => [key, [...new Set(LOCALES.map((locale) => URLS[locale][key]))]]),
) as Record<ServiceKey, string[]>;

/** Legal pages exist in Polish only */
const PL_ONLY_PATHS = ['/polityka-prywatnosci', '/regulamin'];

/** The address of the same page in another language */
export function translatePath(pathname: string, to: Locale): string {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  const service = SERVICES.find((key) => SERVICE_SLUGS[key].includes(slug));
  if (service) return `/${URLS[to][service]}`;
  if (to !== 'pl' && PL_ONLY_PATHS.includes(`/${slug}`)) return '/';
  return pathname;
}
