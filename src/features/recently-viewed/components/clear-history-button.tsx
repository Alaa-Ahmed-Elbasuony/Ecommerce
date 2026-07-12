"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { useClearRecentlyViewed } from "@/features/recently-viewed/hooks";
import { getRecentlyViewedErrorMessage } from "@/features/recently-viewed/utils";
import { cn } from "@/lib/utils";

type ClearHistoryButtonProps = {
  className?: string;
};

function ClearHistoryButton({ className }: ClearHistoryButtonProps) {
  const { mutate, isPending, error } = useClearRecentlyViewed();

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={RECENTLY_VIEWED_LABELS.clearHistory}
        disabled={isPending}
        onClick={() => mutate()}
      >
        <Trash2 aria-hidden className="size-4" />
        {RECENTLY_VIEWED_LABELS.clearHistory}
      </Button>
      {error ? (
        <p className="text-destructive text-xs" role="alert">
          {getRecentlyViewedErrorMessage(error)}
        </p>
      ) : null}
    </div>
  );
}

export { ClearHistoryButton };
