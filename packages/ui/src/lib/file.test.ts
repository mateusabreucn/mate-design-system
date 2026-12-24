import { describe, expect, it } from 'vitest';
import { formatBytes, matchesAccept } from './file';

describe('matchesAccept', () => {
  const png = { name: 'Photo.PNG', type: 'image/png' };

  it('matches extensions, exact types and wildcards, ignoring case', () => {
    expect(matchesAccept(png, '.png')).toBe(true);
    expect(matchesAccept(png, 'image/png')).toBe(true);
    expect(matchesAccept(png, 'application/pdf, image/*')).toBe(true);
  });

  it('rejects everything else', () => {
    expect(matchesAccept(png, '.pdf,.csv')).toBe(false);
    expect(matchesAccept({ name: 'image.png.exe', type: '' }, '.png,image/*')).toBe(false);
  });

  it('accepts any file when there are no rules', () => {
    expect(matchesAccept(png, ' ')).toBe(true);
  });
});

describe('formatBytes', () => {
  it('scales the unit and uses the locale separators', () => {
    expect(formatBytes(512, 'en-US')).toBe('512 byte');
    expect(formatBytes(1_536_000, 'en-US')).toBe('1.5 MB');
    expect(formatBytes(1_536_000, 'pt-BR')).toBe('1,5 MB');
    expect(formatBytes(20_000_000, 'en-US')).toBe('20 MB');
  });
});
