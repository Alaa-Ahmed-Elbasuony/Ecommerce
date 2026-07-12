import { Badge } from "@/components/ui/badge";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { cn } from "@/lib/utils";

type DefaultBadgeProps = {
  type: "shipping" | "billing";
  className?: string;
};

function DefaultBadge({ type, className }: DefaultBadgeProps) {
  const label =
    type === "shipping"
      ? ADDRESS_BOOK_LABELS.defaultShipping
      : ADDRESS_BOOK_LABELS.defaultBilling;

  return (
    <Badge
      variant="secondary"
      className={cn("capitalize", className)}
      aria-label={label}
    >
      {label}
    </Badge>
  );
}

export { DefaultBadge };
