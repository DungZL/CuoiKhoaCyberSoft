import { Dispatch, SetStateAction, useCallback, useEffect, useMemo, useState } from 'react';

export function calculateTotalPages(totalItems: number, pageSize: number): number {
  const safeSize = Math.max(1, pageSize);
  return Math.max(1, Math.ceil(Math.max(0, totalItems) / safeSize));
}

export function clampPage(page: number, totalPages: number): number {
  const safeTotal = Math.max(1, totalPages);
  if (page < 1) return 1;
  if (page > safeTotal) return safeTotal;
  return page;
}

export function slicePageItems<T>(items: T[], page: number, pageSize: number): T[] {
  const safeSize = Math.max(1, pageSize);
  const safePage = clampPage(page, calculateTotalPages(items.length, safeSize));
  const start = (safePage - 1) * safeSize;
  return items.slice(start, start + safeSize);
}

export interface PaginationState<T> {
  currentPage: number;
  totalPages: number;
  paginatedItems: T[];
  setCurrentPage: Dispatch<SetStateAction<number>>;
  resetPage: () => void;
}

export function usePagination<T>(items: T[], pageSize: number): PaginationState<T> {
  const safeSize = Math.max(1, pageSize);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = calculateTotalPages(items.length, safeSize);

  useEffect(() => {
    const clamped = clampPage(currentPage, totalPages);
    if (clamped !== currentPage) {
      setCurrentPage(clamped);
    }
  }, [currentPage, totalPages]);

  const paginatedItems = useMemo(
    () => slicePageItems(items, currentPage, safeSize),
    [items, currentPage, safeSize]
  );

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    totalPages,
    paginatedItems,
    setCurrentPage,
    resetPage,
  };
}
