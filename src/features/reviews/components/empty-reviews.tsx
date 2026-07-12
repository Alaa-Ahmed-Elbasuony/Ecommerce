import { MessageSquare } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { cn } from "@/lib/utils";

type EmptyReviewsProps = {
  action?: React.ReactNode;
  className?: string;
};

function EmptyReviews({ action, className }: EmptyReviewsProps) {
  return (
    <EmptyState
      icon={<MessageSquare className="size-5" />}
      title={REVIEWS_LABELS.emptyTitle}
      description={REVIEWS_LABELS.emptyDescription}
      action={action}
      className={cn(className)}
    />
  );
}

export { EmptyReviews };
