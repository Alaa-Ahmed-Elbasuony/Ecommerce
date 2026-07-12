import { UserRound } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { PROFILE_LABELS } from "@/features/profile/constants";

function ProfileEmptyState() {
  return (
    <EmptyState
      icon={<UserRound className="size-6" aria-hidden />}
      title={PROFILE_LABELS.emptyTitle}
      description={PROFILE_LABELS.emptyDescription}
    />
  );
}

export { ProfileEmptyState };
