import { AppContainer } from "@/components/layout/app-container";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionSkeleton } from "@/components/ui/section-skeleton";

function AboutSkeleton() {
  return (
    <div
      data-slot="about-skeleton"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading about page"
    >
      <section className="border-border bg-muted/30 border-b">
        <AppContainer className="grid gap-8 py-16 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full max-w-lg" />
            <Skeleton className="h-20 w-full max-w-xl" />
          </div>
          <Skeleton className="aspect-[4/3] w-full rounded-xl" />
        </AppContainer>
      </section>

      <AppContainer className="flex flex-col gap-16 py-16">
        <SectionSkeleton />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-40 rounded-xl" />
          ))}
        </div>
        <SectionSkeleton />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-24 rounded-xl" />
          ))}
        </div>
      </AppContainer>
    </div>
  );
}

export { AboutSkeleton };
