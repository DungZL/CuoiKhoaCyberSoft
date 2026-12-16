import { describe, expect, it } from 'vitest';
import { calculateTotalPages, clampPage, slicePageItems } from './usePagination';

describe('usePagination helpers', () => {
  it('calculates at least 1 page even when item list is empty or pageSize <= 0', () => {
    expect(calculateTotalPages(0, 8)).toBe(1);
    expect(calculateTotalPages(8, 8)).toBe(1);
    expect(calculateTotalPages(9, 8)).toBe(2);
    expect(calculateTotalPages(5, 0)).toBe(5);
  });

  it('clamps out-of-range page numbers safely within [1, totalPages]', () => {
    expect(clampPage(0, 3)).toBe(1);
    expect(clampPage(-2, 3)).toBe(1);
    expect(clampPage(2, 3)).toBe(2);
    expect(clampPage(5, 3)).toBe(3);
  });

  it('slices exact items for the requested page and falls back to last page when overflowing', () => {
    const data = ['a', 'b', 'c', 'd', 'e'];
    expect(slicePageItems(data, 1, 2)).toEqual(['a', 'b']);
    expect(slicePageItems(data, 2, 2)).toEqual(['c', 'd']);
    expect(slicePageItems(data, 3, 2)).toEqual(['e']);
    expect(slicePageItems(data, 99, 2)).toEqual(['e']);
  });
});
