import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProfilePageContent } from "@/features/profile/components/profile-page-content";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { createProfileMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createProfileMetadata();

export default function ProfilePage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow={PROFILE_LABELS.eyebrow}
        title={PROFILE_LABELS.pageTitle}
        description={PROFILE_LABELS.pageDescription}
      />
      <ProfilePageContent />
    </AppContainer>
  );
}
