"use client";

import { PenLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { cn } from "@/lib/utils";

type WriteReviewButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
};

function WriteReviewButton({
  onClick,
  disabled = false,
  className,
}: WriteReviewButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(className)}
    >
      <PenLine aria-hidden className="size-4" />
      {REVIEWS_LABELS.writeReview}
    </Button>
  );
}

export { WriteReviewButton };
