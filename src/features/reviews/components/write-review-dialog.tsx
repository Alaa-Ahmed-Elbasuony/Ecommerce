"use client";

import { X } from "lucide-react";
import { useId, useRef } from "react";

import { Button } from "@/components/ui/button";
import { ReviewForm } from "@/features/reviews/components/review-form";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type WriteReviewDialogProps = {
  isOpen: boolean;
  productId: string;
  page: number;
  limit: number;
  onClose: () => void;
  className?: string;
};

function WriteReviewDialog({
  isOpen,
  productId,
  page,
  limit,
  onClose,
  className,
}: WriteReviewDialogProps) {
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const formId = `${dialogId}-form`;

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);
  useFocusTrap(panelRef, isOpen, closeButtonRef);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={cn("fixed inset-0 z-50", className)}>
      <button
        type="button"
        aria-label={REVIEWS_LABELS.close}
        className="bg-background/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-background border-border absolute top-1/2 left-1/2 max-h-[90vh] w-[min(100%-2rem,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border p-6 shadow-lg"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold">
            {REVIEWS_LABELS.writeReviewTitle}
          </h2>
          <Button
            ref={closeButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={REVIEWS_LABELS.close}
          >
            <X aria-hidden />
          </Button>
        </div>

        <ReviewForm
          formId={formId}
          productId={productId}
          page={page}
          limit={limit}
          hideActions
          onSuccess={onClose}
        />

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            {REVIEWS_LABELS.cancel}
          </Button>
          <Button type="submit" form={formId}>
            {REVIEWS_LABELS.saveReview}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { WriteReviewDialog };
