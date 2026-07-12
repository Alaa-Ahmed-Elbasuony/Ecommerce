import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchButtonProps = {
  isLoading?: boolean;
  className?: string;
};

function SearchButton({ isLoading = false, className }: SearchButtonProps) {
  return (
    <Button
      type="submit"
      variant="default"
      size="icon"
      aria-label={isLoading ? "Searching products" : "Search products"}
      disabled={isLoading}
      className={cn("shrink-0", className)}
    >
      <Search aria-hidden className="size-4" />
    </Button>
  );
}

export { SearchButton };
