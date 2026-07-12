import { PackageOpen } from "lucide-react";
import { type ReactNode } from "react";

import { EmptyState } from "@/components/ui/empty-state";

type EmptyProductsProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
};

function EmptyProducts({
  title = "No products found",
  description = "There are no products to display right now. Please check back later.",
  action,
}: EmptyProductsProps) {
  return (
    <EmptyState
      icon={<PackageOpen className="size-5" />}
      title={title}
      description={description}
      action={action}
    />
  );
}

export { EmptyProducts };
