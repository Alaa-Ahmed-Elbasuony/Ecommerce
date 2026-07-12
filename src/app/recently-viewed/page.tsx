import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RecentlyViewedPageContent } from "@/features/recently-viewed/components/recently-viewed-page-content";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { createRecentlyViewedMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createRecentlyViewedMetadata();

export default function RecentlyViewedPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Browsing history"
        title={RECENTLY_VIEWED_LABELS.pageTitle}
        description={RECENTLY_VIEWED_LABELS.pageDescription}
      />
      <RecentlyViewedPageContent />
    </AppContainer>
  );
}
