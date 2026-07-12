import Link from "next/link";
import { History } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function RecentlyViewedEmptyState() {
  return (
    <EmptyState
      icon={<History className="size-5" />}
      title={RECENTLY_VIEWED_LABELS.emptyTitle}
      description={RECENTLY_VIEWED_LABELS.emptyDescription}
      action={
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {RECENTLY_VIEWED_LABELS.continueShopping}
        </Link>
      }
    />
  );
}

export { RecentlyViewedEmptyState };
