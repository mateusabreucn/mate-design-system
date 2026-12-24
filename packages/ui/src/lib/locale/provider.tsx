'use client';

import * as React from 'react';
import { enUS } from '@/lib/locale/en-us';
import type { LocaleDefinition, Messages } from '@/lib/locale/types';

const LocaleContext = React.createContext<LocaleDefinition>(enUS);

export interface MateProviderProps {
  /**
   * Locale for built-in strings, date names and number formatting.
   * Import the ones you need: `enUS`, `ptBR`, `es`. Only imported locales
   * end up in your bundle.
   * @default enUS
   */
  locale?: LocaleDefinition;
  /** Override individual strings without writing a whole locale. */
  messages?: Partial<Messages>;
  children: React.ReactNode;
}

/**
 * Sets the locale for every Mate component below it. Optional: without a
 * provider, components render in English.
 */
export function MateProvider({ locale = enUS, messages, children }: MateProviderProps) {
  const value = React.useMemo<LocaleDefinition>(
    () => (messages ? { ...locale, messages: { ...locale.messages, ...messages } } : locale),
    [locale, messages],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** The active locale: `code`, `messages`, `dateLocale` and `dateFormat`. */
export function useLocale(): LocaleDefinition {
  return React.useContext(LocaleContext);
}
