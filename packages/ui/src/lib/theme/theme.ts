/** Shared between the provider and the pre-hydration script. No React here. */

export const MODES = ['light', 'dark', 'system'] as const;
export type Mode = (typeof MODES)[number];
export type ResolvedMode = 'light' | 'dark';

/** The shade of gray used when there is no brand, or with `data-tint="none"`. */
export const BASE_COLORS = ['neutral', 'zinc', 'stone'] as const;
export type BuiltInBaseColor = (typeof BASE_COLORS)[number];
/** Built-in names autocomplete, custom names are still allowed. */
export type BaseColor = BuiltInBaseColor | (string & {});

/** The color of the interface. `neutral` keeps it black, white and gray. */
export const BRAND_COLORS = ['neutral', 'green', 'blue', 'plum', 'clay', 'ochre'] as const;
export type BuiltInBrandColor = (typeof BRAND_COLORS)[number];
export type BrandColor = BuiltInBrandColor | (string & {});

export const DEFAULT_STORAGE_KEY = 'mate-theme';

export interface StoredTheme {
  mode: Mode;
  base: BaseColor;
  brand: BrandColor;
}

/** Names accepted from storage. Anything else falls back to the default. */
export interface ColorAllowlists {
  bases: readonly string[];
  brands: readonly string[];
}

export interface ThemeScriptOptions {
  storageKey?: string;
  defaultMode?: Mode;
  defaultBase?: BaseColor;
  defaultBrand?: BrandColor;
  bases?: readonly string[];
  brands?: readonly string[];
}

function allowed(value: unknown, list: readonly string[]): value is string {
  return typeof value === 'string' && list.includes(value);
}

/**
 * Reads the stored theme. Values are checked against allowlists before use:
 * localStorage is writable by any script on the origin, so it is treated as
 * untrusted input.
 */
export function readStoredTheme(
  storageKey: string,
  fallback: StoredTheme,
  { bases, brands }: ColorAllowlists,
): StoredTheme {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return fallback;
    const { mode, base, brand } = parsed as Record<string, unknown>;
    return {
      mode: MODES.includes(mode as Mode) ? (mode as Mode) : fallback.mode,
      base: allowed(base, bases) ? base : fallback.base,
      brand: allowed(brand, brands) ? brand : fallback.brand,
    };
  } catch {
    return fallback;
  }
}

/**
 * Inline script that applies the stored theme before first paint, so the page
 * never flashes the wrong mode or colors. Arguments are serialized with JSON
 * and `<` is escaped, so option values cannot break out of the script element.
 */
export function getThemeScript({
  storageKey = DEFAULT_STORAGE_KEY,
  defaultMode = 'system',
  defaultBase = 'neutral',
  defaultBrand = 'neutral',
  bases = BASE_COLORS,
  brands = BRAND_COLORS,
}: ThemeScriptOptions = {}): string {
  const args = JSON.stringify([storageKey, defaultMode, defaultBase, defaultBrand, bases, brands]).replace(
    /</g,
    '\\u003c',
  );
  return `(function(k,m,b,c,bs,cs){try{var s=JSON.parse(localStorage.getItem(k)||"{}");if(s.mode==="light"||s.mode==="dark"||s.mode==="system")m=s.mode;if(typeof s.base==="string"&&bs.indexOf(s.base)>-1)b=s.base;if(typeof s.brand==="string"&&cs.indexOf(s.brand)>-1)c=s.brand}catch(e){}var d=document.documentElement;var r=m==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;d.classList.remove("light","dark");d.classList.add(r);d.setAttribute("data-base",b);d.setAttribute("data-brand",c)}).apply(null,${args})`;
}
