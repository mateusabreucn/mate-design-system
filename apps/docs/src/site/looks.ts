import type { Localized } from './site-locale';

/**
 * Looks: sets of token values that give the same components another character.
 * Nothing here is part of the library. It is what a project would write in its
 * own CSS, and the Looks page prints it that way. No React in this file: the
 * Vite config uses it to apply the stored look before the first paint.
 */
export const LOOK_STORAGE_KEY = 'mate-look';

export const DENSITIES = ['compact', 'default', 'comfortable'] as const;
export type Density = (typeof DENSITIES)[number];

export const RADII = ['0rem', '0.25rem', '0.5rem', '0.875rem', '1.25rem'] as const;
export type Radius = (typeof RADII)[number];

/** Where the brand shows: the whole interface, or only buttons and marked states. */
export const REACHES = ['all', 'accents'] as const;
export type Reach = (typeof REACHES)[number];

/** Percent of the browser text size. Everything in Mate is in rem, so all of it grows. */
export const TEXT_SIZES = [100, 112.5, 125] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export interface Look {
  id: string;
  name: string;
  description: Localized;
  base: 'neutral' | 'zinc' | 'stone';
  /** Null means black, white and gray. */
  brand: string | null;
  /** Set when the brand is one of the named palettes, so its swatch shows as chosen. */
  brandName?: string;
  radius: Radius;
  density: Density;
  /** Contrast the look starts with, when the person has not chosen one. */
  contrast: 'less' | 'standard';
  /** Any other token the look redefines. Empty keeps the defaults. */
  tokens: Record<string, string>;
  /** Font packages, for the exported code. */
  fonts: string[];
}

const MONA = '@fontsource-variable/mona-sans/wdth.css';
const GEIST_MONO = '@fontsource-variable/geist-mono';

export const looks: Look[] = [
  {
    id: 'mate',
    name: 'Mate',
    description: {
      pt: 'O padrão: preto e branco, títulos largos.',
      en: 'The default: black and white, wide titles.',
      es: 'El predeterminado: blanco y negro, títulos anchos.',
    },
    base: 'neutral',
    brand: null,
    radius: '0.5rem',
    density: 'default',
    contrast: 'less',
    tokens: {},
    fonts: [MONA, GEIST_MONO],
  },
  {
    id: 'jornal',
    name: 'Jornal',
    description: {
      pt: 'Tudo em serifa, cantos retos e fios aparentes.',
      en: 'Newspaper: serif throughout, square corners and visible rules.',
      es: 'Periódico: todo en serifa, esquinas rectas y filetes visibles.',
    },
    base: 'neutral',
    // The same orange as the 'clay' palette.
    brand: '#bf4320',
    brandName: 'clay',
    radius: '0rem',
    density: 'default',
    // Black ink on the page is the point of a newspaper.
    contrast: 'standard',
    tokens: {
      '--typeface-sans': "'Source Serif 4 Variable', Georgia, serif",
      '--typeface-display': "'Source Serif 4 Variable', Georgia, serif",
      '--display-weight': '800',
      '--display-width': '100%',
      '--display-tracking': '-0.025em',
      '--display-word-spacing': '0em',
      '--border': 'var(--border-strong)',
    },
    fonts: ['@fontsource-variable/source-serif-4/opsz.css', GEIST_MONO],
  },
  {
    id: 'grade',
    name: 'Grade',
    description: {
      pt: 'Ferramenta de trabalho: letra de máquina, cantos retos, linhas compactas.',
      en: 'A work tool: monospaced type, square corners, compact rows.',
      es: 'Herramienta de trabajo: letra de máquina, esquinas rectas, filas compactas.',
    },
    base: 'neutral',
    brand: '#2c6e49',
    radius: '0rem',
    density: 'compact',
    // Thin monospaced letters at small sizes need the full ink.
    contrast: 'standard',
    tokens: {
      '--typeface-sans': "'Geist Mono Variable', ui-monospace, monospace",
      '--typeface-display': "'Geist Mono Variable', ui-monospace, monospace",
      '--display-weight': '600',
      '--display-width': '100%',
      '--display-tracking': '-0.03em',
      '--display-word-spacing': '-0.14em',
    },
    fonts: [GEIST_MONO],
  },
  {
    id: 'gibi',
    name: 'Gibi',
    description: {
      pt: 'Jovem e bem-humorado: letra gorda, contorno grosso, cantos redondos.',
      en: 'Young and playful: chunky type, thick outlines, round corners.',
      es: 'Joven y con humor: letra gruesa, contorno grueso, esquinas redondas.',
    },
    base: 'neutral',
    brand: '#ff5c8a',
    radius: '1.25rem',
    density: 'comfortable',
    contrast: 'less',
    tokens: {
      '--typeface-sans': "'Nunito Variable', ui-rounded, system-ui, sans-serif",
      '--typeface-display': "'Baloo 2 Variable', ui-rounded, system-ui, sans-serif",
      '--display-weight': '800',
      '--display-width': '100%',
      '--display-tracking': '-0.02em',
      '--display-word-spacing': '0em',
      '--line': '2px',
      // Not ink: the edges follow the contrast setting, like every other color.
      '--border': 'var(--border-strong)',
    },
    fonts: ['@fontsource-variable/baloo-2', '@fontsource-variable/nunito', GEIST_MONO],
  },
  {
    id: 'sereno',
    name: 'Sereno',
    description: {
      pt: 'Sério sem ser frio: títulos leves, cantos suaves, azul-petróleo.',
      en: 'Serious but not cold: light titles, soft corners, teal.',
      es: 'Serio sin ser frío: títulos ligeros, esquinas suaves, azul petróleo.',
    },
    base: 'zinc',
    brand: '#0b6e80',
    radius: '0.875rem',
    density: 'default',
    contrast: 'less',
    tokens: {
      '--display-weight': '480',
      '--display-width': '104%',
      '--display-tracking': '-0.02em',
      '--display-word-spacing': '0em',
    },
    fonts: [MONA, GEIST_MONO],
  },
];

/** 'auto' follows the look, or the system when it asks for more. The others are values of data-contrast. */
export const CONTRASTS = ['auto', 'less', 'standard', 'more'] as const;
export type Contrast = (typeof CONTRASTS)[number];

/** What is saved. Null means "whatever the look says". */
export interface StoredLook {
  look: string;
  brandColor: string | null;
  radius: Radius | null;
  density: Density | null;
  reach: Reach;
  textSize: TextSize;
  contrast: Contrast;
}

export const defaultLook: StoredLook = {
  look: 'mate',
  brandColor: null,
  radius: null,
  density: null,
  reach: 'all',
  textSize: 100,
  contrast: 'auto',
};

const HEX = /^#[0-9a-f]{6}$/i;

/** localStorage is writable by any script on the origin, so every field is checked. */
export function parseStoredLook(raw: string | null): StoredLook {
  try {
    const data = JSON.parse(raw ?? '{}') as Partial<Record<keyof StoredLook, unknown>>;
    return {
      look: looks.some((look) => look.id === data.look) ? (data.look as string) : 'mate',
      brandColor: typeof data.brandColor === 'string' && HEX.test(data.brandColor) ? data.brandColor : null,
      radius: RADII.includes(data.radius as Radius) ? (data.radius as Radius) : null,
      density: DENSITIES.includes(data.density as Density) ? (data.density as Density) : null,
      reach: data.reach === 'accents' ? 'accents' : 'all',
      textSize: TEXT_SIZES.includes(data.textSize as TextSize) ? (data.textSize as TextSize) : 100,
      contrast: CONTRASTS.includes(data.contrast as Contrast) ? (data.contrast as Contrast) : 'auto',
    };
  } catch {
    return defaultLook;
  }
}

export function findLook(id: string): Look {
  return looks.find((look) => look.id === id) ?? looks[0]!;
}

/** The data-contrast to put on <html>, or null to leave it to the stylesheet. */
export function contrastAttribute(stored: StoredLook, systemWantsMore: boolean): string | null {
  if (stored.contrast !== 'auto') return stored.contrast;
  if (systemWantsMore) return null;
  return findLook(stored.look).contrast === 'less' ? 'less' : null;
}

/** Every property a look can set, so switching clears the previous one. */
export const LOOK_PROPERTIES = [
  '--radius',
  '--brand',
  'font-size',
  ...new Set(looks.flatMap((look) => Object.keys(look.tokens))),
];

/** Inline properties for <html>. `--brand` only applies when the brand is custom. */
export function lookProperties(stored: StoredLook): Record<string, string> {
  const look = findLook(stored.look);
  const brand = stored.brandColor ?? look.brand;
  return {
    ...look.tokens,
    '--radius': stored.radius ?? look.radius,
    ...(brand && { '--brand': brand }),
    ...(stored.textSize !== 100 && { 'font-size': `${stored.textSize}%` }),
  };
}

/** Applies the stored look before first paint. Runs after the theme script, which sets data-brand. */
export function getLookScript(): string {
  const table = Object.fromEntries(
    looks.map((look) => [look.id, { v: { ...look.tokens, '--radius': look.radius }, b: look.brand, d: look.density, c: look.contrast }]),
  );
  const args = JSON.stringify([LOOK_STORAGE_KEY, table, RADII, DENSITIES, TEXT_SIZES, CONTRASTS.slice(1)]).replace(/</g, '\\u003c');
  return `(function(k,t,rs,ds,ts,cs){try{var s=JSON.parse(localStorage.getItem(k)||"{}"),l=Object.prototype.hasOwnProperty.call(t,s.look)?t[s.look]:t.mate,e=document.documentElement;for(var p in l.v)e.style.setProperty(p,l.v[p]);if(rs.indexOf(s.radius)>-1)e.style.setProperty("--radius",s.radius);var b=/^#[0-9a-f]{6}$/i.test(s.brandColor)?s.brandColor:l.b;if(b&&e.getAttribute("data-brand")==="custom")e.style.setProperty("--brand",b);if(s.textSize!==100&&ts.indexOf(s.textSize)>-1)e.style.fontSize=s.textSize+"%";if(s.reach==="accents")e.setAttribute("data-tint","none");if(cs.indexOf(s.contrast)>-1)e.setAttribute("data-contrast",s.contrast);else if(l.c==="less"&&!matchMedia("(prefers-contrast: more)").matches)e.setAttribute("data-contrast","less");e.setAttribute("data-density",ds.indexOf(s.density)>-1?s.density:l.d)}catch(e){}}).apply(null,${args})`;
}
