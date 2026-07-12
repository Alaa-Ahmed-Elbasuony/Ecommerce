import Link from "next/link";
import { FolderOpen } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function CategoryEmptyState() {
  return (
    <EmptyState
      icon={<FolderOpen className="size-5" />}
      title={CATEGORY_LABELS.emptyTitle}
      description={CATEGORY_LABELS.emptyDescription}
      action={
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {CATEGORY_LABELS.browseProducts}
        </Link>
      }
    />
  );
}

export { CategoryEmptyState };
