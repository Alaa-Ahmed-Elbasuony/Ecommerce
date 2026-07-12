"use client";

import { useCallback, useId, useRef } from "react";

import { Button } from "@/components/ui/button";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { useDeleteReview } from "@/features/reviews/hooks";
import type { Review } from "@/features/reviews/types";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type DeleteReviewDialogProps = {
  review: Review | null;
  isOpen: boolean;
  productId: string;
  page: number;
  limit: number;
  onClose: () => void;
  onDeleted?: () => void;
  className?: string;
};

function DeleteReviewDialog({
  review,
  isOpen,
  productId,
  page,
  limit,
  onClose,
  onDeleted,
  className,
}: DeleteReviewDialogProps) {
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const deleteReviewMutation = useDeleteReview(productId, page, limit);

  const handleEscape = useCallback(() => {
    if (!deleteReviewMutation.isPending) {
      onClose();
    }
  }, [deleteReviewMutation.isPending, onClose]);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, handleEscape);
  useFocusTrap(panelRef, isOpen, cancelButtonRef);

  if (!isOpen || !review) {
    return null;
  }

  const handleDelete = async () => {
    try {
      await deleteReviewMutation.mutateAsync(review.id);
      onDeleted?.();
      onClose();
    } catch {
      // Mutation error can be surfaced later through dialog state.
    }
  };

  return (
    <div className={cn("fixed inset-0 z-50", className)}>
      <button
        type="button"
        aria-label={REVIEWS_LABELS.close}
        className="bg-background/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
        disabled={deleteReviewMutation.isPending}
      />
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="bg-background border-border absolute top-1/2 left-1/2 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border p-6 shadow-lg"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 id={titleId} className="text-lg font-semibold">
              {REVIEWS_LABELS.deleteTitle}
            </h2>
            <p id={descriptionId} className="text-muted-foreground text-sm">
              {REVIEWS_LABELS.deleteDescription}
            </p>
            <p className="text-sm font-medium">{review.title}</p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Button
              ref={cancelButtonRef}
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={deleteReviewMutation.isPending}
            >
              {REVIEWS_LABELS.cancel}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => void handleDelete()}
              disabled={deleteReviewMutation.isPending}
            >
              {deleteReviewMutation.isPending
                ? REVIEWS_LABELS.deleting
                : REVIEWS_LABELS.confirmDelete}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DeleteReviewDialog };
