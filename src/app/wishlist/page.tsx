import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WishlistPageContent } from "@/features/wishlist/components/wishlist-page-content";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { createWishlistMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createWishlistMetadata();

export default function WishlistPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Saved items"
        title={WISHLIST_LABELS.pageTitle}
        description={WISHLIST_LABELS.pageDescription}
      />
      <WishlistPageContent />
    </AppContainer>
  );
}
