import { afterEach, describe, expect, it, vi } from 'vitest';
import { BASE_COLORS, BRAND_COLORS, getThemeScript, readStoredTheme } from '@/lib/theme/theme';

const fallback = { mode: 'system', base: 'neutral', brand: 'neutral' } as const;
const lists = { bases: BASE_COLORS, brands: BRAND_COLORS };

function stubStorage(value: string | null | Error) {
  vi.stubGlobal('window', {
    localStorage: {
      getItem: () => {
        if (value instanceof Error) throw value;
        return value;
      },
    },
  });
}

afterEach(() => vi.unstubAllGlobals());

describe('readStoredTheme', () => {
  it('returns stored values that are on the allowlists', () => {
    stubStorage(JSON.stringify({ mode: 'dark', base: 'zinc', brand: 'blue' }));
    expect(readStoredTheme('k', fallback, lists)).toEqual({ mode: 'dark', base: 'zinc', brand: 'blue' });
  });

  it('falls back when nothing is stored', () => {
    stubStorage(null);
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
  });

  it('replaces unknown values field by field', () => {
    stubStorage(JSON.stringify({ mode: 'neon', base: 'stone', brand: 'blue' }));
    expect(readStoredTheme('k', fallback, lists)).toEqual({ mode: 'system', base: 'stone', brand: 'blue' });
    stubStorage(JSON.stringify({ mode: 'light', base: '"><img src=x onerror=alert(1)>', brand: 'plum' }));
    expect(readStoredTheme('k', fallback, lists)).toEqual({ mode: 'light', base: 'neutral', brand: 'plum' });
  });

  it('ignores values of the wrong type', () => {
    stubStorage(JSON.stringify({ mode: ['dark'], base: { name: 'zinc' }, brand: 3 }));
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
    stubStorage('"dark"');
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
    stubStorage('null');
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
  });

  it('survives corrupt JSON and blocked storage', () => {
    stubStorage('{not json');
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
    stubStorage(new Error('SecurityError'));
    expect(readStoredTheme('k', fallback, lists)).toEqual(fallback);
  });

  it('accepts custom colors only when they are listed', () => {
    stubStorage(JSON.stringify({ mode: 'dark', base: 'sand', brand: 'sunset' }));
    expect(readStoredTheme('k', fallback, lists)).toMatchObject({ base: 'neutral', brand: 'neutral' });
    const custom = { bases: [...BASE_COLORS, 'sand'], brands: [...BRAND_COLORS, 'sunset'] };
    expect(readStoredTheme('k', fallback, custom)).toMatchObject({ base: 'sand', brand: 'sunset' });
  });
});

describe('getThemeScript', () => {
  /** Runs the generated script against a fake document and reports what it set. */
  function run(script: string, stored: string | null, prefersDark = false) {
    const classes = new Set<string>(['light']);
    const attributes: Record<string, string> = {};
    const fake = {
      localStorage: { getItem: () => stored },
      matchMedia: () => ({ matches: prefersDark }),
      document: {
        documentElement: {
          classList: {
            remove: (...names: string[]) => names.forEach((name) => classes.delete(name)),
            add: (name: string) => classes.add(name),
          },
          setAttribute: (name: string, value: string) => {
            attributes[name] = value;
          },
        },
      },
    };
    new Function('localStorage', 'matchMedia', 'document', script)(
      fake.localStorage,
      fake.matchMedia,
      fake.document,
    );
    return { classes: [...classes], base: attributes['data-base'], brand: attributes['data-brand'] };
  }

  const neutral = { base: 'neutral', brand: 'neutral' };

  it('applies the stored mode and colors', () => {
    const result = run(getThemeScript(), JSON.stringify({ mode: 'dark', base: 'stone', brand: 'ochre' }));
    expect(result).toEqual({ classes: ['dark'], base: 'stone', brand: 'ochre' });
  });

  it('follows the system when nothing is stored', () => {
    expect(run(getThemeScript(), null, true)).toEqual({ classes: ['dark'], ...neutral });
    expect(run(getThemeScript(), null, false)).toEqual({ classes: ['light'], ...neutral });
  });

  it('uses the defaults it was given', () => {
    const script = getThemeScript({ defaultMode: 'dark', defaultBase: 'zinc', defaultBrand: 'green' });
    expect(run(script, null)).toEqual({ classes: ['dark'], base: 'zinc', brand: 'green' });
  });

  it('ignores stored values that are not allowed', () => {
    const result = run(getThemeScript(), JSON.stringify({ mode: 'evil', base: 'x" onload="y', brand: 'z' }));
    expect(result).toEqual({ classes: ['light'], ...neutral });
  });

  it('does not throw on corrupt storage', () => {
    expect(run(getThemeScript(), '{oops')).toEqual({ classes: ['light'], ...neutral });
  });

  it('cannot be broken out of with a closing script tag in an option', () => {
    const script = getThemeScript({ storageKey: '</script><script>alert(1)</script>' });
    expect(script).not.toContain('</script');
    expect(script).not.toContain('<');
    // Still valid JavaScript that runs.
    expect(run(script, null).base).toBe('neutral');
  });
});
