"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { FilterSidebar } from "@/features/products/filters/components/filter-sidebar";
import { ResetFiltersButton } from "@/features/products/filters/components/reset-filters-button";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type MobileFilterDrawerProps = {
  availableFilters: AvailableProductFilters;
  className?: string;
};

function MobileFilterDrawer({
  availableFilters,
  className,
}: MobileFilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = "mobile-filter-drawer-panel";

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, () => setIsOpen(false));
  useFocusTrap(panelRef, isOpen, closeButtonRef);

  return (
    <div className={cn("lg:hidden", className)}>
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <SlidersHorizontal aria-hidden className="size-4" />
        Filters
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close filters"
            className="bg-background/80 absolute inset-0 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="bg-background border-border absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t p-6 shadow-lg"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filters</h2>
              <div className="flex items-center gap-2">
                <ResetFiltersButton />
                <Button
                  ref={closeButtonRef}
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close filters"
                >
                  <X aria-hidden />
                </Button>
              </div>
            </div>
            <FilterSidebar availableFilters={availableFilters} showHeader={false} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export { MobileFilterDrawer };
