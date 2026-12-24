'use client';

import * as React from 'react';
import {
  BASE_COLORS,
  BRAND_COLORS,
  DEFAULT_STORAGE_KEY,
  getThemeScript,
  readStoredTheme,
  type BaseColor,
  type BrandColor,
  type Mode,
  type ResolvedMode,
  type StoredTheme,
  type ThemeScriptOptions,
} from '@/lib/theme/theme';

interface ThemeContextValue {
  /** What the user picked: light, dark or system. */
  mode: Mode;
  /** What is on screen right now. */
  resolvedMode: ResolvedMode;
  setMode: (mode: Mode) => void;
  base: BaseColor;
  setBase: (base: BaseColor) => void;
  /** Base colors this provider accepts. */
  bases: readonly string[];
  brand: BrandColor;
  setBrand: (brand: BrandColor) => void;
  /** Brand colors this provider accepts. */
  brands: readonly string[];
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  /** @default 'system' */
  defaultMode?: Mode;
  /** @default 'neutral' */
  defaultBase?: BaseColor;
  /** @default 'neutral' */
  defaultBrand?: BrandColor;
  /** localStorage key. Set to `null` to disable persistence. */
  storageKey?: string | null;
  /** Allowed base colors. Add your own here after defining them in CSS. */
  bases?: readonly string[];
  /** Allowed brand colors. Add your own here after defining them in CSS. */
  brands?: readonly string[];
  children: React.ReactNode;
}

const DARK_QUERY = '(prefers-color-scheme: dark)';

function systemMode(): ResolvedMode {
  return typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/** Applies the theme to <html> with transitions paused, so nothing animates mid-switch. */
function applyTheme(resolved: ResolvedMode, base: BaseColor, brand: BrandColor) {
  const root = document.documentElement;
  const style = document.createElement('style');
  style.appendChild(document.createTextNode('*,*::before,*::after{transition:none!important}'));
  document.head.appendChild(style);

  root.classList.remove('light', 'dark');
  root.classList.add(resolved);
  root.setAttribute('data-base', base);
  root.setAttribute('data-brand', brand);

  // Force a style flush, then restore transitions on the next frame.
  void window.getComputedStyle(root).opacity;
  requestAnimationFrame(() => style.remove());
}

export function ThemeProvider({
  defaultMode = 'system',
  defaultBase = 'neutral',
  defaultBrand = 'neutral',
  storageKey = DEFAULT_STORAGE_KEY,
  bases = BASE_COLORS,
  brands = BRAND_COLORS,
  children,
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState<StoredTheme>({
    mode: defaultMode,
    base: defaultBase,
    brand: defaultBrand,
  });
  const [system, setSystem] = React.useState<ResolvedMode>('light');
  // False until storage has been read, so defaults are never painted over a stored choice.
  const [ready, setReady] = React.useState(false);

  const fallback = React.useMemo<StoredTheme>(
    () => ({ mode: defaultMode, base: defaultBase, brand: defaultBrand }),
    [defaultMode, defaultBase, defaultBrand],
  );

  // Read storage after mount so server and client markup match.
  React.useEffect(() => {
    setSystem(systemMode());
    if (storageKey) setTheme(readStoredTheme(storageKey, fallback, { bases, brands }));
    setReady(true);
    // Defaults are read once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const onChange = () => setSystem(media.matches ? 'dark' : 'light');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Keep other tabs in sync.
  React.useEffect(() => {
    if (!storageKey) return;
    const onStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      setTheme(readStoredTheme(storageKey, fallback, { bases, brands }));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey, fallback, bases, brands]);

  const resolvedMode: ResolvedMode = theme.mode === 'system' ? system : theme.mode;

  React.useEffect(() => {
    if (!ready) return;
    applyTheme(resolvedMode, theme.base, theme.brand);
  }, [ready, resolvedMode, theme.base, theme.brand]);

  const update = React.useCallback(
    (patch: Partial<StoredTheme>) => {
      setTheme((current) => {
        const next = { ...current, ...patch };
        if (storageKey) {
          try {
            window.localStorage.setItem(storageKey, JSON.stringify(next));
          } catch {
            // Storage can be unavailable (private mode, quota). The theme still applies.
          }
        }
        return next;
      });
    },
    [storageKey],
  );

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      mode: theme.mode,
      resolvedMode,
      setMode: (mode) => update({ mode }),
      base: theme.base,
      setBase: (base) => {
        if (bases.includes(base)) update({ base });
      },
      bases,
      brand: theme.brand,
      setBrand: (brand) => {
        if (brands.includes(brand)) update({ brand });
      },
      brands,
    }),
    [theme, resolvedMode, update, bases, brands],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>.');
  }
  return context;
}

export interface ThemeScriptProps extends ThemeScriptOptions {
  /** CSP nonce, when your policy does not allow inline scripts. */
  nonce?: string;
}

/**
 * Put this in <head> to apply the stored theme before first paint.
 * Use the same options as your <ThemeProvider>.
 */
export function ThemeScript({ nonce, ...options }: ThemeScriptProps) {
  return (
    <script
      nonce={nonce}
      suppressHydrationWarning
      // Static, self-authored script. Options are JSON-escaped in getThemeScript.
      dangerouslySetInnerHTML={{ __html: getThemeScript(options) }}
    />
  );
}
