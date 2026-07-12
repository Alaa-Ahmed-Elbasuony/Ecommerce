"use client";

import { ClearHistoryButton } from "@/features/recently-viewed/components/clear-history-button";
import { HistoryCounter } from "@/features/recently-viewed/components/history-counter";
import { RecentlyViewedEmptyState } from "@/features/recently-viewed/components/recently-viewed-empty-state";
import { RecentlyViewedError } from "@/features/recently-viewed/components/recently-viewed-error";
import {
  RecentlyViewedGrid,
  RecentlyViewedGridItem,
} from "@/features/recently-viewed/components/recently-viewed-grid";
import { RecentlyViewedItem } from "@/features/recently-viewed/components/recently-viewed-item";
import { RecentlyViewedSkeleton } from "@/features/recently-viewed/components/recently-viewed-skeleton";
import { useRecentlyViewed } from "@/features/recently-viewed/hooks";

function RecentlyViewedPageContent() {
  const { data, isLoading, isError, error, refetch } = useRecentlyViewed();

  if (isLoading) {
    return <RecentlyViewedSkeleton count={6} />;
  }

  if (isError) {
    return (
      <RecentlyViewedError error={error} onRetry={() => void refetch()} />
    );
  }

  if (!data || data.items.length === 0) {
    return <RecentlyViewedEmptyState />;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <HistoryCounter count={data.total} />
        <ClearHistoryButton />
      </div>

      <RecentlyViewedGrid>
        {data.items.map((item, index) => (
          <RecentlyViewedGridItem key={item.productId}>
            <RecentlyViewedItem
              item={item}
              priorityImage={index < 3}
            />
          </RecentlyViewedGridItem>
        ))}
      </RecentlyViewedGrid>
    </div>
  );
}

export { RecentlyViewedPageContent };
