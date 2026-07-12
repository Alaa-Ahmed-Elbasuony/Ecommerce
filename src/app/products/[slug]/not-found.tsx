import type { Metadata } from "next";
import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { createProductNotFoundMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createProductNotFoundMetadata();

export default function ProductNotFound() {
  return (
    <AppContainer as="section" className="py-16">
      <EmptyState
        title="Product not found"
        description="This product may have been removed, is temporarily unavailable, or the link is incorrect."
        action={
          <Link href={PRODUCT_ROUTES.list}>
            <Button>Browse all products</Button>
          </Link>
        }
      />
    </AppContainer>
  );
}
