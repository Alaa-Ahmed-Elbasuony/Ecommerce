"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { getPaginationRange } from "@/features/products/utils/pagination";
import { cn } from "@/lib/utils";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = getPaginationRange(currentPage, totalPages);
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      data-slot="pagination"
      aria-label={REVIEWS_LABELS.paginationLabel}
      className={cn("flex items-center justify-center gap-1", className)}
    >
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label="Go to previous page"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft className="size-4" />
      </Button>

      <ul className="flex items-center gap-1">
        {pages.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <li key={`ellipsis-${index}`} aria-hidden>
                <span className="text-muted-foreground px-2 text-sm">…</span>
              </li>
            );
          }

          const isCurrentPage = page === currentPage;

          return (
            <li key={page}>
              <Button
                type="button"
                variant={isCurrentPage ? "default" : "outline"}
                size="sm"
                aria-label={`Go to page ${page}`}
                aria-current={isCurrentPage ? "page" : undefined}
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            </li>
          );
        })}
      </ul>

      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label="Go to next page"
        disabled={!canGoNext}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}

export { Pagination };
