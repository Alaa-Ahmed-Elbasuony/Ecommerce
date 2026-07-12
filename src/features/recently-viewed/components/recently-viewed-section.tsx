"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { RecentlyViewedCarousel } from "@/features/recently-viewed/components/recently-viewed-carousel";
import { RecentlyViewedCarouselSkeleton } from "@/features/recently-viewed/components/recently-viewed-skeleton";
import { RecentlyViewedError } from "@/features/recently-viewed/components/recently-viewed-error";
import {
  RECENTLY_VIEWED_LABELS,
  RECENTLY_VIEWED_ROUTES,
} from "@/features/recently-viewed/constants";
import { useRecentlyViewed } from "@/features/recently-viewed/hooks";
import { excludeRecentlyViewedProduct } from "@/features/recently-viewed/utils";
import { cn } from "@/lib/utils";

type RecentlyViewedSectionProps = {
  excludeProductId?: string;
  showViewAllLink?: boolean;
  className?: string;
};

function RecentlyViewedSection({
  excludeProductId,
  showViewAllLink = true,
  className,
}: RecentlyViewedSectionProps) {
  const { data, isLoading, isError, error, refetch } = useRecentlyViewed();

  if (isLoading) {
    return (
      <section
        data-slot="recently-viewed-section"
        aria-busy="true"
        aria-label={RECENTLY_VIEWED_LABELS.sectionTitle}
        className={cn("space-y-6", className)}
      >
        <SectionHeading
          as="h2"
          title={RECENTLY_VIEWED_LABELS.sectionTitle}
          description={RECENTLY_VIEWED_LABELS.sectionDescription}
        />
        <RecentlyViewedCarouselSkeleton />
      </section>
    );
  }

  if (isError) {
    return (
      <section
        data-slot="recently-viewed-section"
        className={cn("space-y-6", className)}
      >
        <SectionHeading
          as="h2"
          title={RECENTLY_VIEWED_LABELS.sectionTitle}
          description={RECENTLY_VIEWED_LABELS.sectionDescription}
        />
        <RecentlyViewedError error={error} onRetry={() => void refetch()} />
      </section>
    );
  }

  const collection = excludeProductId
    ? excludeRecentlyViewedProduct(data, excludeProductId)
    : data;

  if (!collection || collection.items.length === 0) {
    return null;
  }

  return (
    <section
      data-slot="recently-viewed-section"
      aria-label={RECENTLY_VIEWED_LABELS.sectionTitle}
      className={cn("space-y-6", className)}
    >
      <SectionHeading
        as="h2"
        title={RECENTLY_VIEWED_LABELS.sectionTitle}
        description={RECENTLY_VIEWED_LABELS.sectionDescription}
        action={
          showViewAllLink ? (
            <Link
              href={RECENTLY_VIEWED_ROUTES.list}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {RECENTLY_VIEWED_LABELS.viewAll}
            </Link>
          ) : null
        }
      />

      <RecentlyViewedCarousel items={collection.items} />
    </section>
  );
}

export { RecentlyViewedSection };
