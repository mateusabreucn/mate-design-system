import { describe, expect, it } from 'vitest';
import { maskDate, parseTypedDate } from './date.js';

describe('maskDate', () => {
  it('inserts separators as digits arrive', () => {
    expect(maskDate('1', 'dd/MM/yyyy')).toBe('1');
    expect(maskDate('1203', 'dd/MM/yyyy')).toBe('12/03');
    expect(maskDate('12032026', 'dd/MM/yyyy')).toBe('12/03/2026');
  });

  it('follows the pattern, not a fixed layout', () => {
    expect(maskDate('20260312', 'yyyy/MM/dd')).toBe('2026/03/12');
  });

  it('drops everything that is not a digit and caps the length', () => {
    expect(maskDate('12a/0-3.2026999', 'dd/MM/yyyy')).toBe('12/03/2026');
    expect(maskDate('<script>', 'dd/MM/yyyy')).toBe('');
  });

  it('appends the next separator only when asked, and never after the year', () => {
    expect(maskDate('12', 'dd/MM/yyyy')).toBe('12');
    expect(maskDate('12', 'dd/MM/yyyy', true)).toBe('12/');
    expect(maskDate('1203', 'dd/MM/yyyy', true)).toBe('12/03/');
    expect(maskDate('12032026', 'dd/MM/yyyy', true)).toBe('12/03/2026');
  });
});

describe('parseTypedDate', () => {
  it('parses a complete date in the given pattern', () => {
    const br = parseTypedDate('25/12/2026', 'dd/MM/yyyy');
    expect([br?.getFullYear(), br?.getMonth(), br?.getDate()]).toEqual([2026, 11, 25]);
    const us = parseTypedDate('12/25/2026', 'MM/dd/yyyy');
    expect([us?.getFullYear(), us?.getMonth(), us?.getDate()]).toEqual([2026, 11, 25]);
  });

  it('returns null while the date is still being typed', () => {
    expect(parseTypedDate('25/12', 'dd/MM/yyyy')).toBeNull();
    expect(parseTypedDate('', 'dd/MM/yyyy')).toBeNull();
  });

  it('rejects dates that do not exist', () => {
    expect(parseTypedDate('31/02/2026', 'dd/MM/yyyy')).toBeNull();
    expect(parseTypedDate('25/13/2026', 'dd/MM/yyyy')).toBeNull();
    expect(parseTypedDate('29/02/2025', 'dd/MM/yyyy')).toBeNull();
    expect(parseTypedDate('29/02/2024', 'dd/MM/yyyy')).not.toBeNull();
  });

  it('rejects years with fewer than four real digits', () => {
    expect(parseTypedDate('25/12/0026', 'dd/MM/yyyy')).toBeNull();
  });
});
