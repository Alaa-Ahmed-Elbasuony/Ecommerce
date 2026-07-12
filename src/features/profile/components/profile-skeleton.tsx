import { Skeleton } from "@/components/ui/skeleton";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { cn } from "@/lib/utils";

type ProfileCardSkeletonProps = {
  className?: string;
};

function ProfileCardSkeleton({ className }: ProfileCardSkeletonProps) {
  return (
    <div
      data-slot="profile-card-skeleton"
      aria-busy="true"
      className={cn("bg-card space-y-4 rounded-xl border p-6", className)}
    >
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-4 w-full max-w-md" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

function FormSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="form-skeleton"
      aria-busy="true"
      className={cn("space-y-4", className)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={`form-skeleton-${index}`} className="h-10 w-full" />
        ))}
      </div>
      <Skeleton className="h-10 w-32" />
    </div>
  );
}

function AvatarSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="avatar-skeleton"
      aria-busy="true"
      className={cn("flex items-center gap-4", className)}
    >
      <Skeleton className="size-20 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-9 w-28" />
      </div>
    </div>
  );
}

type ProfileSkeletonProps = {
  className?: string;
};

function ProfileSkeleton({ className }: ProfileSkeletonProps) {
  return (
    <div
      data-slot="profile-skeleton"
      aria-busy="true"
      aria-label={PROFILE_LABELS.loading}
      className={cn("space-y-8", className)}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Skeleton className="size-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-56" />
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <div className="space-y-2">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={`nav-skeleton-${index}`} className="h-10 w-full" />
          ))}
        </div>
        <div className="space-y-6">
          <ProfileCardSkeleton />
          <ProfileCardSkeleton />
        </div>
      </div>
    </div>
  );
}

export {
  AvatarSkeleton,
  FormSkeleton,
  ProfileCardSkeleton,
  ProfileSkeleton,
};
