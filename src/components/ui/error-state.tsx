import { AlertCircle } from "lucide-react";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  description: string;
  action?: ReactNode;
  className?: string;
};

function ErrorState({
  title = "Something went wrong",
  description,
  action,
  className,
}: ErrorStateProps) {
  return (
    <section
      data-slot="error-state"
      role="alert"
      aria-labelledby="error-state-title"
      className={cn(
        "border-destructive/20 bg-card flex flex-col gap-4 rounded-xl border px-6 py-8 shadow-sm",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          aria-hidden
          className="text-destructive mt-0.5 size-5 shrink-0"
        />
        <div className="space-y-2">
          <h2 id="error-state-title" className="text-lg font-semibold">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>
      {action ? <div>{action}</div> : null}
    </section>
  );
}

export { ErrorState };
