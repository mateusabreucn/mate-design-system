import { describe, expect, it } from 'vitest';
import { getPaginationRange } from './pagination.js';

describe('getPaginationRange', () => {
  it('lists every page when they all fit', () => {
    expect(getPaginationRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPaginationRange(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('collapses the far end near the start', () => {
    expect(getPaginationRange(1, 24)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 24]);
    expect(getPaginationRange(3, 24)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 24]);
  });

  it('collapses both sides in the middle', () => {
    expect(getPaginationRange(12, 24)).toEqual([1, 'ellipsis-start', 11, 12, 13, 'ellipsis-end', 24]);
  });

  it('collapses the near end close to the last page', () => {
    expect(getPaginationRange(24, 24)).toEqual([1, 'ellipsis-start', 20, 21, 22, 23, 24]);
  });

  it('keeps the same number of entries on every page, so the control does not jump', () => {
    const lengths = new Set(
      Array.from({ length: 24 }, (_, index) => getPaginationRange(index + 1, 24).length),
    );
    expect([...lengths]).toEqual([7]);
  });

  it('honors siblingCount', () => {
    expect(getPaginationRange(10, 30, 2)).toEqual([
      1, 'ellipsis-start', 8, 9, 10, 11, 12, 'ellipsis-end', 30,
    ]);
    expect(getPaginationRange(5, 9, 0)).toEqual([1, 'ellipsis-start', 5, 'ellipsis-end', 9]);
  });

  it('handles empty and single-page lists', () => {
    expect(getPaginationRange(1, 0)).toEqual([]);
    expect(getPaginationRange(1, 1)).toEqual([1]);
  });
});
