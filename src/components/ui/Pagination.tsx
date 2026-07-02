"use client";

import { cn } from "@/lib/utils";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="flex h-10 w-10 items-center justify-center rounded-xl glass disabled:opacity-30 hover:border-indigo-500/30 transition-colors"
        aria-label="Previous page"
      >
        <HiChevronLeft className="h-5 w-5" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-medium transition-colors",
            page === currentPage
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
              : "glass hover:border-indigo-500/30",
          )}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="flex h-10 w-10 items-center justify-center rounded-xl glass disabled:opacity-30 hover:border-indigo-500/30 transition-colors"
        aria-label="Next page"
      >
        <HiChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
