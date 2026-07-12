"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PRODUCT_SEARCH_DEBOUNCE_MS } from "@/features/products/constants";
import { SearchButton } from "@/features/products/search/components/search-button";
import { useDebouncedValue } from "@/features/products/search/hooks/use-debounced-value";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import { cn } from "@/lib/utils";

type SearchInputProps = {
  className?: string;
};

function SearchInput({ className }: SearchInputProps) {
  const inputId = useId();
  const { params, updateParams, isPending } = useUpdateProductSearchParams();
  const [value, setValue] = useState(params.q ?? "");
  const debouncedValue = useDebouncedValue(value, PRODUCT_SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    setValue(params.q ?? "");
  }, [params.q]);

  useEffect(() => {
    const normalizedValue = debouncedValue.trim();
    const currentQuery = params.q ?? "";

    if (normalizedValue === currentQuery) {
      return;
    }

    updateParams(
      { q: normalizedValue || undefined },
      { resetPage: true },
    );
  }, [debouncedValue, params.q, updateParams]);

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const normalizedValue = value.trim();

      updateParams(
        { q: normalizedValue || undefined },
        { resetPage: true },
      );
    },
    [updateParams, value],
  );

  const handleClear = useCallback(() => {
    setValue("");
    updateParams({}, { clearQuery: true, resetPage: true });
  }, [updateParams]);

  return (
    <form
      role="search"
      aria-label="Product search"
      onSubmit={handleSubmit}
      className={cn("relative flex w-full items-center gap-2", className)}
    >
      <Label htmlFor={inputId} className="sr-only">
        Search products
      </Label>
      <div className="relative flex-1">
        <Input
          id={inputId}
          type="search"
          name="q"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search products..."
          autoComplete="off"
          enterKeyHint="search"
          aria-describedby={`${inputId}-status`}
          className="pr-10"
        />
        {value.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 -translate-y-1/2"
          >
            <X aria-hidden className="size-4" />
          </Button>
        ) : null}
      </div>
      <SearchButton isLoading={isPending} />
      <p id={`${inputId}-status`} className="sr-only" aria-live="polite">
        {isPending ? "Searching products" : ""}
      </p>
    </form>
  );
}

export { SearchInput };
