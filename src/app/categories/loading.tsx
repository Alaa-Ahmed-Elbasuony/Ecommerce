import { AppContainer } from "@/components/layout/app-container";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryGridSkeleton } from "@/features/categories/components/category-grid-skeleton";
import { SectionSkeleton } from "@/components/ui/section-skeleton";

export default function CategoriesLoading() {
  return (
    <>
      <section
        aria-busy="true"
        aria-live="polite"
        aria-label="Loading categories page"
        className="border-border bg-muted/30 border-b"
      >
        <AppContainer className="flex flex-col gap-4 py-16">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-16 w-full max-w-2xl" />
        </AppContainer>
      </section>

      <AppContainer className="flex flex-col gap-12 py-12">
        <SectionSkeleton />
        <CategoryGridSkeleton />
      </AppContainer>
    </>
  );
}
