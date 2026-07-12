import { SearchInput } from "@/features/products/search/components/search-input";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  className?: string;
};

function SearchBar({ className }: SearchBarProps) {
  return (
    <div data-slot="search-bar" className={cn("w-full", className)}>
      <SearchInput />
    </div>
  );
}

export { SearchBar };
