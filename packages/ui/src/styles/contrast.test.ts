import { describe, expect, it } from 'vitest';
import { BASE_COLORS, BRAND_COLORS } from '@/lib/theme/theme';
import palettesCss from './palettes.css?raw';
import tokensCss from './tokens.css?raw';

/**
 * Reads the real stylesheets and checks WCAG contrast for every base, brand
 * and mode. It understands only the CSS those two files use: var(),
 * light-dark(), oklch() with calc/min/max/clamp, relative oklch(from ...) and a
 * black-or-white color(from ... srgb-linear ...).
 */

type Mode = 'light' | 'dark';
interface Color {
  l: number;
  c: number;
  h: number;
  a: number;
}
type Rgb = [number, number, number];

const css = (tokensCss + palettesCss).replace(/\/\*[\s\S]*?\*\//g, '');

const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(
  ([, selector, body]) => ({
    selectors: selector!.split(',').map((part) => part.trim()),
    declarations: [...body!.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(
      ([, name, value]) => [name!, value!.replace(/\s+/g, ' ').trim()] as const,
    ),
  }),
);

const BRANDED = "[data-brand]:where(:not([data-brand='neutral']))";

/** The custom properties on an <html> with these attributes. */
function tokens(
  base: string,
  brand: string,
  { custom, tint = true, contrast: level }: { custom?: string; tint?: boolean; contrast?: 'less' | 'more' } = {},
): Map<string, string> {
  const applies = (selector: string) =>
    [
      ':root',
      '[data-base]',
      '[data-brand]',
      `[data-base='${base}']`,
      `[data-brand='${brand}']`,
      brand !== 'neutral' ? BRANDED : '',
      brand !== 'neutral' && tint ? `${BRANDED}:where(:not([data-tint='none']))` : '',
      level ? `[data-contrast='${level}']` : '',
      level && brand === 'neutral' ? `[data-contrast='${level}']:where(:not([data-brand]), [data-brand='neutral'])` : '',
      level && brand !== 'neutral' && tint ? `[data-contrast='${level}']${BRANDED}:where(:not([data-tint='none']))` : '',
    ].includes(selector);
  const map = new Map<string, string>();
  for (const rule of rules) {
    if (rule.selectors.some(applies)) for (const [name, value] of rule.declarations) map.set(name, value);
  }
  if (custom) map.set('--brand', custom);
  return map;
}

/** Splits on a separator, ignoring anything inside parentheses. */
function split(text: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of text) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (char === separator && depth === 0) {
      if (current) parts.push(current);
      current = '';
    } else current += char;
  }
  if (current) parts.push(current);
  return parts.map((part) => part.trim());
}

function number(expression: string, from?: Color, rgb: Rgb = [0, 0, 0]): number {
  const source = expression
    .replace(/\bcalc\(/g, '(')
    .replace(/\bclamp\(([^,]+),(.+),([^,]+)\)$/, 'Math.min(Math.max($1,$2),$3)')
    .replace(/(?<!\.)\b(min|max)\(/g, 'Math.$1(');
  return new Function('l', 'c', 'h', 'r', 'g', 'b', `return ${source}`)(
    from?.l,
    from?.c,
    from?.h,
    ...rgb.map(toLinear),
  ) as number;
}

function color(value: string, map: Map<string, string>, mode: Mode): Color {
  const expanded = value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    const found = map.get(name);
    if (found === undefined) throw new Error(`Unknown token ${name}`);
    return found;
  });
  if (expanded.includes('var(')) return color(expanded, map, mode);

  if (expanded.startsWith('light-dark(')) {
    const [light, dark] = split(expanded.slice(11, -1), ',');
    return color(mode === 'light' ? light! : dark!, map, mode);
  }
  if (expanded.startsWith('color(')) {
    const [, source, , red] = split(expanded.slice(6, -1).trim(), ' ');
    const rgb = toSrgb(color(source!, map, mode));
    return { l: number(red!, undefined, rgb), c: 0, h: 0, a: 1 };
  }
  const parts = split(expanded.slice('oklch('.length, -1), ' ');
  let from: Color | undefined;
  if (parts[0] === 'from') {
    from = color(parts[1]!, map, mode);
    parts.splice(0, 2);
  }
  return {
    l: number(parts[0]!, from),
    c: number(parts[1]!, from),
    h: number(parts[2]!, from),
    a: parts[3] === '/' ? number(parts[4]!) : 1,
  };
}

function toSrgb({ l, c, h }: Color): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const gamma = (x: number) => {
    const v = Math.min(1, Math.max(0, x));
    return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  };
  return [
    gamma(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S),
    gamma(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S),
    gamma(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S),
  ];
}

const over = (top: Color, under: Rgb, alpha = top.a): Rgb =>
  toSrgb(top).map((channel, i) => channel * alpha + under[i]! * (1 - alpha)) as Rgb;

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(toLinear) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

const combinations = (['light', 'dark'] as const).flatMap((mode) =>
  BASE_COLORS.flatMap((base) =>
    BRAND_COLORS.flatMap((brand) => [true, false].map((tint) => ({ mode, base, brand, tint }))),
  ),
);

const levels = combinations.flatMap((item) => [undefined, 'less' as const].map((level) => ({ ...item, level })));

describe.each(levels)('$mode, $base base, $brand brand, tint $tint, contrast $level', ({ mode, base, brand, tint, level }) => {
  const map = tokens(base, brand, { tint, contrast: level });
  const get = (name: string) => color(map.get(name)!, map, mode);
  const background = toSrgb(get('--background'));
  const planes = { background, surface: toSrgb(get('--surface')), popover: toSrgb(get('--popover')) };

  it.each(Object.entries(planes))('text is readable on %s, also over glazes', (_, plane) => {
    for (const name of ['--foreground', '--muted-foreground', '--brand-text']) {
      expect(contrast(toSrgb(get(name)), plane), name).toBeGreaterThanOrEqual(4.5);
      expect(contrast(toSrgb(get(name)), over(get('--muted'), plane)), `${name} on muted`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('status colors are readable as text, on tints and as fills', () => {
    for (const [name, tint] of [['success', 0.12], ['warning', 0.14], ['destructive', 0.1], ['info', 0.1]] as const) {
      const status = get(`--${name}`);
      for (const [plane, rgb] of Object.entries(planes)) {
        expect(contrast(toSrgb(status), rgb), `${name} on ${plane}`).toBeGreaterThanOrEqual(4.5);
        expect(contrast(toSrgb(status), over(status, rgb, tint)), `${name} tint on ${plane}`).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(toSrgb(get(`--${name}-foreground`)), toSrgb(status)), name).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('text on primary is readable', () => {
    expect(contrast(toSrgb(get('--primary-foreground')), toSrgb(get('--primary')))).toBeGreaterThanOrEqual(4.5);
  });

  it('edges of controls and the focus ring hold 3:1', () => {
    for (const name of ['--input', '--ring']) {
      expect(contrast(toSrgb(get(name)), background), name).toBeGreaterThanOrEqual(3);
      expect(contrast(toSrgb(get(name)), planes.surface), `${name} on surface`).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('a custom brand', () => {
  // Hues all around the wheel, from navy to pale yellow.
  const samples = [0.25, 0.4, 0.5, 0.55, 0.59, 0.61, 0.65, 0.75, 0.85, 0.95].flatMap((l) =>
    Array.from({ length: 12 }, (_, i) => `oklch(${l} 0.12 ${i * 30})`),
  );

  it.each(['light', 'dark'] as const)('always gets readable text and visible edges in %s', (mode) => {
    for (const sample of samples) {
      const map = tokens('neutral', 'custom', { custom: sample });
      const read = (name: string) => color(map.get(name)!, map, mode);
      const get = (name: string) => toSrgb(read(name));
      expect(contrast(get('--primary-foreground'), get('--primary')), sample).toBeGreaterThanOrEqual(4.5);
      for (const plane of ['--background', '--surface', '--popover']) {
        for (const name of ['--foreground', '--muted-foreground', '--brand-text']) {
          expect(contrast(get(name), over(read('--muted'), get(plane))), `${sample} ${name} ${plane}`).toBeGreaterThanOrEqual(4.5);
        }
        for (const name of ['--success', '--warning', '--destructive', '--info']) {
          expect(contrast(get(name), over(read(name), get(plane), 0.1)), `${sample} ${name} ${plane}`).toBeGreaterThanOrEqual(4.5);
        }
        for (const name of ['--input', '--ring']) {
          expect(contrast(get(name), get(plane)), `${sample} ${name} ${plane}`).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });
});

describe('more contrast', () => {
  it.each(combinations)('$mode, $base base, $brand brand, tint $tint: text 7:1, dividers 3:1', ({ mode, base, brand, tint }) => {
    const map = tokens(base, brand, { tint, contrast: 'more' });
    const get = (name: string) => toSrgb(color(map.get(name)!, map, mode));
    for (const plane of ['--background', '--surface', '--popover']) {
      expect(contrast(get('--muted-foreground'), get(plane)), plane).toBeGreaterThanOrEqual(7);
      expect(contrast(get('--border'), get(plane)), plane).toBeGreaterThanOrEqual(3);
    }
  });

  it('says the same for the system setting and for the attribute', () => {
    const [media, attribute] = [":root:not([data-contrast])", "[data-contrast='more']"].map(
      (selector) => rules.find((rule) => rule.selectors.some((part) => part.endsWith(selector)))?.declarations,
    );
    expect(media).toBeDefined();
    expect(media).toEqual(attribute);
  });
});

describe('less contrast', () => {
  it.each(combinations)('$mode, $base base, $brand brand, tint $tint: text is softer than standard', ({ mode, base, brand, tint }) => {
    const ratio = (level?: 'less') => {
      const map = tokens(base, brand, { tint, contrast: level });
      const get = (name: string) => toSrgb(color(map.get(name)!, map, mode));
      return contrast(get('--foreground'), get('--background'));
    };
    expect(ratio('less')).toBeLessThan(ratio() * 0.85);
  });
});
