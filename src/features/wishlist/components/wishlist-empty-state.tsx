import Link from "next/link";
import { Heart } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function WishlistEmptyState() {
  return (
    <EmptyState
      icon={<Heart className="size-5" />}
      title={WISHLIST_LABELS.emptyTitle}
      description={WISHLIST_LABELS.emptyDescription}
      action={
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {WISHLIST_LABELS.continueShopping}
        </Link>
      }
    />
  );
}

export { WishlistEmptyState };
