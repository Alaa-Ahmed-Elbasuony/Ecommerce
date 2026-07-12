import { AppContainer } from "@/components/layout/app-container";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthLoading() {
  return (
    <AppContainer
      as="section"
      aria-busy="true"
      aria-live="polite"
      className="flex justify-center py-16"
    >
      <div className="border-border w-full max-w-md space-y-6 rounded-xl border p-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
      </div>
    </AppContainer>
  );
}
