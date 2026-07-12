import { Search } from "lucide-react";

type SearchSuggestionsPlaceholderProps = {
  className?: string;
};

function SearchSuggestionsPlaceholder({
  className,
}: SearchSuggestionsPlaceholderProps) {
  return (
    <div
      data-slot="search-suggestions-placeholder"
      aria-hidden
      className={className}
    >
      <p className="text-muted-foreground flex items-center gap-2 text-xs">
        <Search className="size-3.5" />
        Search suggestions will appear here in a future release.
      </p>
    </div>
  );
}

export { SearchSuggestionsPlaceholder };
