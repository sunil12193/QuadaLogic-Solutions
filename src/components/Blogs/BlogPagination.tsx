"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function BlogPagination({
  currentPage,
  totalPages,
  onPageChange,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="mt-16 flex flex-wrap items-center justify-center gap-3">

      {/* Previous */}

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:border-blue-600 hover:bg-blue-600 hover:text-white disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Pages */}

      {getPages().map((page, index) =>
        page === "..." ? (
          <span
            key={index}
            className="px-2 text-slate-500"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border font-semibold transition ${
              currentPage === page
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:border-blue-600 hover:bg-blue-600 hover:text-white disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>

    </div>
  );
}