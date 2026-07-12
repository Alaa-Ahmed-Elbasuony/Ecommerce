"use client";

import { useEffect, useRef } from "react";

import { useTrackRecentlyViewed } from "@/features/recently-viewed/hooks";
import type { RecentlyViewedTrackInput } from "@/features/recently-viewed/types";

type RecentlyViewedTrackerProps = {
  product: RecentlyViewedTrackInput;
};

function RecentlyViewedTracker({ product }: RecentlyViewedTrackerProps) {
  const { mutate } = useTrackRecentlyViewed(product.productId);
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current) {
      return;
    }

    hasTrackedRef.current = true;
    mutate(product);
  }, [mutate, product]);

  return null;
}

export { RecentlyViewedTracker };
