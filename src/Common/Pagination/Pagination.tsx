import React from "react";
import "./Pagination.css";

export type PageSizeOption = 5 | 10 | 15 | 20 | "ALL";

export const PAGE_SIZE_OPTIONS: PageSizeOption[] = [5, 10, 15, 20, "ALL"];

interface GridPaginationProps {
  totalItems: number;
  pageSize: PageSizeOption;
  currentPage: number;
  onPageSizeChange: (size: PageSizeOption) => void;
  onPageChange: (page: number) => void;
}

const GridPagination: React.FC<GridPaginationProps> = ({
  totalItems,
  pageSize,
  currentPage,
  onPageSizeChange,
  onPageChange,
}) => {
  const effectiveSize = pageSize === "ALL" ? totalItems : pageSize;
  const totalPages = effectiveSize > 0 ? Math.max(1, Math.ceil(totalItems / effectiveSize)) : 1;
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages || pageSize === "ALL";

  const from = totalItems === 0 ? 0 : (currentPage - 1) * effectiveSize + 1;
  const to = pageSize === "ALL" ? totalItems : Math.min(currentPage * effectiveSize, totalItems);

  return (
    <div className="gp-container">
      {/* Left: results per page */}
      <div className="gp-left">
        <span className="gp-label">Results per page</span>
        <select
          className="gp-size-select"
          value={String(pageSize)}
          onChange={(e) => {
            const val = e.target.value;
            onPageSizeChange(val === "ALL" ? "ALL" : (Number(val) as PageSizeOption));
            onPageChange(1);
          }}
          aria-label="Rows per page"
        >
          {PAGE_SIZE_OPTIONS.map((opt) => (
            <option key={String(opt)} value={String(opt)}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Right: range info + page arrows */}
      <div className="gp-right">
        <span className="gp-range">
          {from}–{to} of {totalItems}
        </span>

        <div className="gp-nav" aria-label="Page navigation">
          <button
            className="gp-arrow"
            disabled={isFirst}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            ‹
          </button>

          <span className="gp-page-num" aria-current="page">
            {pageSize === "ALL" ? 1 : currentPage}
          </span>

          <button
            className="gp-arrow"
            disabled={isLast}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default GridPagination;
