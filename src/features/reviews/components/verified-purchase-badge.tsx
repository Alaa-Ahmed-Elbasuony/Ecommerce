import { BadgeCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { cn } from "@/lib/utils";

type VerifiedPurchaseBadgeProps = {
  className?: string;
};

function VerifiedPurchaseBadge({ className }: VerifiedPurchaseBadgeProps) {
  return (
    <Badge
      variant="success"
      className={cn("gap-1", className)}
      aria-label={REVIEWS_LABELS.verifiedPurchase}
    >
      <BadgeCheck aria-hidden className="size-3" />
      {REVIEWS_LABELS.verifiedPurchase}
    </Badge>
  );
}

export { VerifiedPurchaseBadge };
