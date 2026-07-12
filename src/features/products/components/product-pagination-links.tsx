import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { buildProductSearchUrl } from "@/features/products/search/utils/build-search-url";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";
import { getPaginationRange } from "@/features/products/utils/pagination";
import { cn } from "@/lib/utils";

type ProductPaginationLinksProps = {
  params: ProductSearchParams;
  currentPage: number;
  totalPages: number;
  className?: string;
};

function ProductPaginationLinks({
  params,
  currentPage,
  totalPages,
  className,
}: ProductPaginationLinksProps) {
  const pages = getPaginationRange(currentPage, totalPages);
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      data-slot="pagination"
      aria-label="Product pagination"
      className={cn("flex items-center justify-center gap-1", className)}
    >
      <Link
        href={buildProductSearchUrl(params, { page: currentPage - 1 })}
        aria-label="Go to previous page"
        aria-disabled={!canGoPrevious}
        className={cn(
          buttonVariants({ variant: "outline", size: "icon-sm" }),
          !canGoPrevious && "pointer-events-none opacity-50",
        )}
      >
        <ChevronLeft className="size-4" />
      </Link>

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
              <Link
                href={buildProductSearchUrl(params, { page })}
                aria-label={`Go to page ${page}`}
                aria-current={isCurrentPage ? "page" : undefined}
                className={cn(
                  buttonVariants({
                    variant: isCurrentPage ? "default" : "outline",
                    size: "sm",
                  }),
                )}
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href={buildProductSearchUrl(params, { page: currentPage + 1 })}
        aria-label="Go to next page"
        aria-disabled={!canGoNext}
        className={cn(
          buttonVariants({ variant: "outline", size: "icon-sm" }),
          !canGoNext && "pointer-events-none opacity-50",
        )}
      >
        <ChevronRight className="size-4" />
      </Link>
    </nav>
  );
}

export { ProductPaginationLinks };
