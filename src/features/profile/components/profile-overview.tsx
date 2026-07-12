import { PersonalInformationCard } from "@/features/profile/components/personal-information-card";
import { ProfileHeader } from "@/features/profile/components/profile-header";
import { ProfileSection } from "@/features/profile/components/profile-section";
import { PROFILE_GENDER_OPTIONS, PROFILE_LABELS } from "@/features/profile/constants";
import type { Profile } from "@/features/profile/types";
import { formatProfileDate } from "@/features/profile/utils";

type ProfileOverviewProps = {
  profile: Profile;
};

function getGenderLabel(value: Profile["gender"]): string {
  if (!value) {
    return "—";
  }

  const option = PROFILE_GENDER_OPTIONS.find((entry) => entry.value === value);
  return option?.label ?? value;
}

function ProfileOverview({ profile }: ProfileOverviewProps) {
  return (
    <div className="space-y-6">
      <ProfileHeader profile={profile} />

      <ProfileSection
        title={PROFILE_LABELS.overviewTitle}
        description={PROFILE_LABELS.overviewDescription}
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground text-sm">{PROFILE_LABELS.email}</dt>
            <dd className="font-medium">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-sm">{PROFILE_LABELS.phone}</dt>
            <dd className="font-medium">{profile.phone}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-sm">
              {PROFILE_LABELS.dateOfBirth}
            </dt>
            <dd className="font-medium">
              {formatProfileDate(profile.dateOfBirth)}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-sm">{PROFILE_LABELS.gender}</dt>
            <dd className="font-medium">{getGenderLabel(profile.gender)}</dd>
          </div>
        </dl>
      </ProfileSection>

      <PersonalInformationCard profile={profile} />
    </div>
  );
}

export { ProfileOverview };
