import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";

type WishlistIconProps = {
  isWishlisted?: boolean;
  className?: string;
};

function WishlistIcon({ isWishlisted = false, className }: WishlistIconProps) {
  return (
    <Heart
      aria-hidden
      className={cn(
        "size-4 transition-colors",
        isWishlisted ? "fill-primary text-primary" : "text-foreground",
        className,
      )}
    />
  );
}

export { WishlistIcon };
