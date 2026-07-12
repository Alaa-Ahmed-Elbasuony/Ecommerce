import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RecentlyViewedPageSkeleton } from "@/features/recently-viewed/components/recently-viewed-skeleton";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";

export default function RecentlyViewedLoading() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Browsing history"
        title={RECENTLY_VIEWED_LABELS.pageTitle}
        description={RECENTLY_VIEWED_LABELS.pageDescription}
      />
      <RecentlyViewedPageSkeleton />
    </AppContainer>
  );
}
