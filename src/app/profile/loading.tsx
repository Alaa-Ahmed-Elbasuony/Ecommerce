import { AppContainer } from "@/components/layout/app-container";
import { ProfileSkeleton } from "@/features/profile/components/profile-skeleton";

export default function ProfileLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <ProfileSkeleton />
    </AppContainer>
  );
}
