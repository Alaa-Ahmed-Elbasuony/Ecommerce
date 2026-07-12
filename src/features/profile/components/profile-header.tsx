import { ProfileAvatar } from "@/features/profile/components/profile-avatar";
import { PROFILE_LABELS } from "@/features/profile/constants";
import type { Profile } from "@/features/profile/types";
import { formatProfileDate } from "@/features/profile/utils";
import { cn } from "@/lib/utils";

type ProfileHeaderProps = {
  profile: Profile;
  className?: string;
};

function ProfileHeader({ profile, className }: ProfileHeaderProps) {
  return (
    <header
      className={cn(
        "bg-card flex flex-col gap-6 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <ProfileAvatar profile={profile} size="lg" />
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            {profile.fullName}
          </h2>
          <p className="text-muted-foreground text-sm">{profile.email}</p>
        </div>
      </div>

      <dl className="text-muted-foreground grid gap-2 text-sm sm:text-right">
        <div>
          <dt className="sr-only">{PROFILE_LABELS.memberSince}</dt>
          <dd>
            {PROFILE_LABELS.memberSince}{" "}
            <span className="text-foreground font-medium">
              {formatProfileDate(profile.createdAt)}
            </span>
          </dd>
        </div>
        <div>
          <dt className="sr-only">{PROFILE_LABELS.lastUpdated}</dt>
          <dd>
            {PROFILE_LABELS.lastUpdated}{" "}
            <span className="text-foreground font-medium">
              {formatProfileDate(profile.updatedAt)}
            </span>
          </dd>
        </div>
      </dl>
    </header>
  );
}

export { ProfileHeader };
