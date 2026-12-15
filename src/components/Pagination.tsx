import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  compact?: boolean;
}

function buildPageList(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemLabel,
  onPageChange,
  compact = false,
}) => {
  const pages = useMemo(
    () => buildPageList(currentPage, totalPages),
    [currentPage, totalPages]
  );

  if (totalPages <= 1) return null;

  return (
    <nav
      className={`pagination-bar ${compact ? 'pagination-bar--compact' : ''}`}
      aria-label="Phân trang danh sách"
    >
      <span className="pagination-bar__info">
        Trang <strong>{currentPage}</strong> / {totalPages} ({totalItems.toLocaleString('vi-VN')}{' '}
        {itemLabel})
      </span>

      <div className="pagination-pages">
        <button
          type="button"
          className={`btn btn-outline ${compact ? 'btn-xs' : 'btn-sm'}`}
          disabled={currentPage <= 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        >
          <ChevronLeft size={14} /> Trước
        </button>

        {pages.map((entry, idx) =>
          entry === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="pagination-ellipsis">
              …
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              className={`pagination-num ${entry === currentPage ? 'active' : ''}`}
              onClick={() => onPageChange(entry)}
              aria-current={entry === currentPage ? 'page' : undefined}
            >
              {entry}
            </button>
          )
        )}

        <button
          type="button"
          className={`btn btn-outline ${compact ? 'btn-xs' : 'btn-sm'}`}
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        >
          Sau <ChevronRight size={14} />
        </button>
      </div>
    </nav>
  );
};
