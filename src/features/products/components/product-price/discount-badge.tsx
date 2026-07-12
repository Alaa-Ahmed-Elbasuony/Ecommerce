import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type DiscountBadgeProps = {
  discountPercentage: number;
  className?: string;
};

function DiscountBadge({ discountPercentage, className }: DiscountBadgeProps) {
  return (
    <Badge
      data-slot="discount-badge"
      variant="destructive"
      className={cn("text-xs font-semibold", className)}
      aria-label={`${discountPercentage}% off`}
    >
      -{discountPercentage}%
    </Badge>
  );
}

export { DiscountBadge };
