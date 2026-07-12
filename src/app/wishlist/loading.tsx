import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WishlistPageLoading } from "@/features/wishlist/components/wishlist-skeleton";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";

export default function WishlistLoading() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Saved items"
        title={WISHLIST_LABELS.pageTitle}
        description={WISHLIST_LABELS.pageDescription}
      />
      <WishlistPageLoading />
    </AppContainer>
  );
}
