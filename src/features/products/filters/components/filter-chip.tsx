"use client";

import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FilterChipProps = {
  label: string;
  value: string;
  onRemove: () => void;
  className?: string;
};

function FilterChip({ label, value, onRemove, className }: FilterChipProps) {
  return (
    <Badge
      variant="secondary"
      className={cn("gap-1 pr-1", className)}
      data-slot="filter-chip"
    >
      <span className="text-xs">
        <span className="font-medium">{label}:</span> {value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={onRemove}
        aria-label={`Remove ${label.toLowerCase()} filter`}
        className="size-5"
      >
        <X aria-hidden className="size-3" />
      </Button>
    </Badge>
  );
}

export { FilterChip };
