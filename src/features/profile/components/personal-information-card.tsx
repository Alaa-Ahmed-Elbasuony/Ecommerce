import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PROFILE_GENDER_OPTIONS, PROFILE_LABELS } from "@/features/profile/constants";
import type { Profile } from "@/features/profile/types";
import { formatProfileDate } from "@/features/profile/utils";

type PersonalInformationCardProps = {
  profile: Profile;
};

function getGenderLabel(value: Profile["gender"]): string {
  if (!value) {
    return "—";
  }

  const option = PROFILE_GENDER_OPTIONS.find((entry) => entry.value === value);
  return option?.label ?? value;
}

function PersonalInformationCard({ profile }: PersonalInformationCardProps) {
  return (
    <Card aria-label={PROFILE_LABELS.personalInfoTitle}>
      <CardHeader>
        <CardTitle>{PROFILE_LABELS.personalInfoTitle}</CardTitle>
        <CardDescription>{PROFILE_LABELS.personalInfoDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground text-sm">
              {PROFILE_LABELS.firstName}
            </dt>
            <dd className="font-medium">{profile.firstName}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-sm">
              {PROFILE_LABELS.lastName}
            </dt>
            <dd className="font-medium">{profile.lastName}</dd>
          </div>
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
      </CardContent>
    </Card>
  );
}

export { PersonalInformationCard };
