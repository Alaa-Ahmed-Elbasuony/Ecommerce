"use client";

import { useState } from "react";

import { AccountPreferencesCard } from "@/features/profile/components/account-preferences-card";
import { AvatarUploader } from "@/features/profile/components/avatar-uploader";
import { ChangePasswordForm } from "@/features/profile/components/change-password-form";
import { ProfileEmptyState } from "@/features/profile/components/profile-empty-state";
import { ProfileErrorState } from "@/features/profile/components/profile-error-state";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { ProfileNavigation } from "@/features/profile/components/profile-navigation";
import { ProfileOverview } from "@/features/profile/components/profile-overview";
import { ProfileSection } from "@/features/profile/components/profile-section";
import { ProfileSkeleton } from "@/features/profile/components/profile-skeleton";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { useProfile } from "@/features/profile/hooks";
import type { ProfileSectionId } from "@/features/profile/types";

function ProfilePageContent() {
  const [activeSection, setActiveSection] =
    useState<ProfileSectionId>("overview");
  const { data: profile, isLoading, isError, error, refetch } = useProfile();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (isError) {
    return (
      <ProfileErrorState error={error} onRetry={() => void refetch()} />
    );
  }

  if (!profile) {
    return <ProfileEmptyState />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <ProfileNavigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        className="lg:sticky lg:top-24 lg:self-start"
      />

      <div className="space-y-6">
        {activeSection === "overview" ? (
          <ProfileOverview profile={profile} />
        ) : null}

        {activeSection === "personal-information" ? (
          <>
            <ProfileSection
              title={PROFILE_LABELS.editProfileTitle}
              description={PROFILE_LABELS.personalInfoDescription}
            >
              <AvatarUploader profile={profile} />
            </ProfileSection>

            <ProfileSection
              title={PROFILE_LABELS.personalInfoTitle}
              description={PROFILE_LABELS.personalInfoDescription}
            >
              <ProfileForm profile={profile} />
            </ProfileSection>
          </>
        ) : null}

        {activeSection === "change-password" ? (
          <ProfileSection
            title={PROFILE_LABELS.changePasswordTitle}
            description={PROFILE_LABELS.changePasswordDescription}
          >
            <ChangePasswordForm />
          </ProfileSection>
        ) : null}

        {activeSection === "account-preferences" ? (
          <ProfileSection
            title={PROFILE_LABELS.accountPreferencesTitle}
            description={PROFILE_LABELS.accountPreferencesDescription}
          >
            <AccountPreferencesCard />
          </ProfileSection>
        ) : null}
      </div>
    </div>
  );
}

export { ProfilePageContent };
