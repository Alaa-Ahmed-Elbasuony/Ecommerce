import { AppContainer } from "@/components/layout/app-container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <AppContainer
      as="section"
      aria-busy="true"
      aria-live="polite"
      className="flex flex-col gap-8 py-16"
    >
      <div className="space-y-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-12 w-full max-w-3xl" />
        <Skeleton className="h-20 w-full max-w-2xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    </AppContainer>
  );
}
