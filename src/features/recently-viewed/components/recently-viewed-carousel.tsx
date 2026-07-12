"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { RecentlyViewedCard } from "@/features/recently-viewed/components/recently-viewed-card";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import type { RecentlyViewedItem } from "@/features/recently-viewed/types";
import { cn } from "@/lib/utils";

type RecentlyViewedCarouselProps = {
  items: RecentlyViewedItem[];
  className?: string;
};

function RecentlyViewedCarousel({
  items,
  className,
}: RecentlyViewedCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(items.length > 1);

  const updateScrollState = useCallback(() => {
    const container = scrollContainerRef.current;

    if (!container) {
      return;
    }

    const { scrollLeft, scrollWidth, clientWidth } = container;

    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  }, []);

  const scrollByDirection = useCallback((direction: "left" | "right") => {
    const container = scrollContainerRef.current;

    if (!container) {
      return;
    }

    const scrollAmount = container.clientWidth * 0.8;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }, []);

  useLayoutEffect(() => {
    updateScrollState();
  }, [items.length, updateScrollState]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="recently-viewed-carousel"
      className={cn("relative space-y-4", className)}
    >
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={RECENTLY_VIEWED_LABELS.previous}
          disabled={!canScrollLeft}
          onClick={() => scrollByDirection("left")}
        >
          <ChevronLeft aria-hidden className="size-4" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={RECENTLY_VIEWED_LABELS.next}
          disabled={!canScrollRight}
          onClick={() => scrollByDirection("right")}
        >
          <ChevronRight aria-hidden className="size-4" />
        </Button>
      </div>

      <div
        ref={scrollContainerRef}
        role="region"
        aria-label={RECENTLY_VIEWED_LABELS.carouselLabel}
        tabIndex={0}
        onScroll={updateScrollState}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div
            key={item.productId}
            className="w-64 shrink-0 snap-start"
          >
            <RecentlyViewedCard
              item={item}
              priorityImage={index < 2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export { RecentlyViewedCarousel };
