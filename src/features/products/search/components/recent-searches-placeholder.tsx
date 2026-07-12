import { Clock } from "lucide-react";

type RecentSearchesPlaceholderProps = {
  className?: string;
};

function RecentSearchesPlaceholder({
  className,
}: RecentSearchesPlaceholderProps) {
  return (
    <div
      data-slot="recent-searches-placeholder"
      aria-hidden
      className={className}
    >
      <p className="text-muted-foreground flex items-center gap-2 text-xs">
        <Clock className="size-3.5" />
        Recent searches will appear here in a future release.
      </p>
    </div>
  );
}

export { RecentSearchesPlaceholder };
