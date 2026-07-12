import { Inbox } from "lucide-react";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <section
      data-slot="empty-state"
      aria-labelledby="empty-state-title"
      className={cn(
        "border-border bg-card flex flex-col items-center justify-center gap-4 rounded-xl border px-6 py-16 text-center shadow-sm",
        className,
      )}
    >
      <div
        aria-hidden
        className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full"
      >
        {icon ?? <Inbox className="size-5" />}
      </div>
      <div className="space-y-2">
        <h2 id="empty-state-title" className="text-lg font-semibold">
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

export { EmptyState };
