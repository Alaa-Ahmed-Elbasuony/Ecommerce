import { type ReactNode, useId } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type LoadingStateProps = {
  title?: string;
  description?: string;
  variant?: "spinner" | "skeleton";
  action?: ReactNode;
  className?: string;
};

function LoadingState({
  title = "Loading",
  description,
  variant = "spinner",
  action,
  className,
}: LoadingStateProps) {
  const titleId = useId();

  return (
    <section
      data-slot="loading-state"
      aria-busy="true"
      aria-live="polite"
      aria-labelledby={titleId}
      className={cn(
        "border-border bg-card flex flex-col items-center justify-center gap-4 rounded-xl border px-6 py-16 text-center shadow-sm",
        className,
      )}
    >
      {variant === "spinner" ? (
        <Spinner className="size-6" label={title} />
      ) : (
        <div className="flex w-full max-w-md flex-col gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      )}
      <div className="space-y-2">
        <h2 id={titleId} className="text-lg font-semibold">
          {title}
        </h2>
        {description ? (
          <p className="text-muted-foreground max-w-md text-sm">{description}</p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </section>
  );
}

export { LoadingState };
