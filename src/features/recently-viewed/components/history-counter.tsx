import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { cn } from "@/lib/utils";

type HistoryCounterProps = {
  count: number;
  className?: string;
};

function HistoryCounter({ count, className }: HistoryCounterProps) {
  return (
    <p
      data-slot="history-counter"
      className={cn("text-muted-foreground text-sm", className)}
      aria-live="polite"
    >
      {RECENTLY_VIEWED_LABELS.historyCount(count)}
    </p>
  );
}

export { HistoryCounter };
