import { enUS, es, ptBR, type LocaleDefinition } from '@mate-ui/react';
import * as React from 'react';
import { copy, type SiteCopy } from './copy';

export const SITE_LOCALES = ['en', 'pt', 'es'] as const;
export type SiteLocale = (typeof SITE_LOCALES)[number];

/** Text in every site language. A missing translation is a type error. */
export type Localized<T = string> = Record<SiteLocale, T>;

export const LOCALE_LABELS: Record<SiteLocale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  pt: { short: 'PT', name: 'Português' },
  es: { short: 'ES', name: 'Español' },
};

export const MATE_LOCALES: Record<SiteLocale, LocaleDefinition> = {
  en: enUS,
  pt: ptBR,
  es,
};

const STORAGE_KEY = 'mate-docs-locale';

function isSiteLocale(value: unknown): value is SiteLocale {
  return typeof value === 'string' && (SITE_LOCALES as readonly string[]).includes(value);
}

function initialLocale(): SiteLocale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isSiteLocale(stored)) return stored;
  } catch {
    // Storage unavailable: fall through to the browser language.
  }
  const preferred =
    typeof navigator !== 'undefined'
      ? navigator.languages?.length
        ? navigator.languages
        : [navigator.language]
      : [];
  for (const entry of preferred) {
    const language = entry.toLowerCase();
    if (language.startsWith('pt')) return 'pt';
    if (language.startsWith('es')) return 'es';
    if (language.startsWith('en')) return 'en';
  }
  return 'en';
}

interface SiteLocaleValue {
  locale: SiteLocale;
  setLocale: (locale: SiteLocale) => void;
  /** Chrome and home page strings. */
  t: SiteCopy;
  /** Picks the active language from a localized value. */
  tx: <T>(text: Localized<T>) => T;
}

const SiteLocaleContext = React.createContext<SiteLocaleValue | null>(null);

export function SiteLocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<SiteLocale>(initialLocale);

  React.useEffect(() => {
    document.documentElement.lang = MATE_LOCALES[locale].code;
  }, [locale]);

  const setLocale = React.useCallback((next: SiteLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  }, []);

  const value = React.useMemo<SiteLocaleValue>(
    () => ({ locale, setLocale, t: copy[locale], tx: (text) => text[locale] }),
    [locale, setLocale],
  );
  return <SiteLocaleContext.Provider value={value}>{children}</SiteLocaleContext.Provider>;
}

export function useSite(): SiteLocaleValue {
  const value = React.useContext(SiteLocaleContext);
  if (!value) throw new Error('useSite must be used inside <SiteLocaleProvider>.');
  return value;
}
