import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PROFILE_LABELS } from "@/features/profile/constants";
import type { Profile } from "@/features/profile/types";
import { getProfileInitials } from "@/features/profile/utils";
import { cn } from "@/lib/utils";

type ProfileAvatarProps = {
  profile: Pick<Profile, "firstName" | "lastName" | "avatar">;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: "size-10 text-xs",
  md: "size-16 text-sm",
  lg: "size-20 text-base",
} as const;

function ProfileAvatar({ profile, size = "md", className }: ProfileAvatarProps) {
  const initials = getProfileInitials(profile);
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();

  return (
    <Avatar
      className={cn(sizeClasses[size], className)}
      aria-label={`${PROFILE_LABELS.avatarTitle}: ${fullName}`}
    >
      {profile.avatar ? (
        <AvatarImage src={profile.avatar} alt={fullName} />
      ) : null}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

export { ProfileAvatar };
