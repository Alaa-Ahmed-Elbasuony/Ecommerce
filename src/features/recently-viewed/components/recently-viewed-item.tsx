"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RecentlyViewedCard } from "@/features/recently-viewed/components/recently-viewed-card";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { useRemoveRecentlyViewed } from "@/features/recently-viewed/hooks";
import type { RecentlyViewedItem as RecentlyViewedItemModel } from "@/features/recently-viewed/types";
import { getRecentlyViewedErrorMessage } from "@/features/recently-viewed/utils";
import { cn } from "@/lib/utils";

type RemoveRecentlyViewedButtonProps = {
  productId: string;
  className?: string;
};

function RemoveRecentlyViewedButton({
  productId,
  className,
}: RemoveRecentlyViewedButtonProps) {
  const { mutate, isPending, error } = useRemoveRecentlyViewed(productId);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={`${RECENTLY_VIEWED_LABELS.remove} for product ${productId}`}
        disabled={isPending}
        onClick={() => mutate(productId)}
      >
        <Trash2 aria-hidden className="size-4" />
        {RECENTLY_VIEWED_LABELS.remove}
      </Button>
      {error ? (
        <p className="text-destructive text-xs" role="alert">
          {getRecentlyViewedErrorMessage(error)}
        </p>
      ) : null}
    </div>
  );
}

type RecentlyViewedItemProps = {
  item: RecentlyViewedItemModel;
  priorityImage?: boolean;
  showRemoveButton?: boolean;
  className?: string;
};

function RecentlyViewedItem({
  item,
  priorityImage = false,
  showRemoveButton = true,
  className,
}: RecentlyViewedItemProps) {
  return (
    <article
      data-slot="recently-viewed-item"
      className={cn("flex h-full flex-col gap-3", className)}
    >
      <RecentlyViewedCard item={item} priorityImage={priorityImage} />
      {showRemoveButton ? (
        <RemoveRecentlyViewedButton productId={item.productId} />
      ) : null}
    </article>
  );
}

export { RecentlyViewedItem, RemoveRecentlyViewedButton };
