"use client";

import { Star } from "lucide-react";
import { useCallback, useId, useRef } from "react";

import { cn } from "@/lib/utils";

type StarRatingProps = {
  value: number;
  max?: number;
  size?: "sm" | "md";
  readOnly?: boolean;
  onChange?: (value: number) => void;
  className?: string;
  name?: string;
  disabled?: boolean;
  "aria-label"?: string;
};

function StarRating({
  value,
  max = 5,
  size = "md",
  readOnly = false,
  onChange,
  className,
  name,
  disabled = false,
  "aria-label": ariaLabel,
}: StarRatingProps) {
  const generatedId = useId();
  const groupName = name ?? generatedId;
  const starRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const iconSize = size === "sm" ? "size-3.5" : "size-4";
  const roundedValue = Math.round(value * 10) / 10;

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (readOnly || disabled || !onChange) {
        return;
      }

      let nextValue: number | null = null;

      if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        nextValue = Math.min(max, index + 2);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        nextValue = Math.max(1, index);
      } else if (event.key === "Home") {
        nextValue = 1;
      } else if (event.key === "End") {
        nextValue = max;
      }

      if (nextValue !== null) {
        event.preventDefault();
        onChange(nextValue);
        starRefs.current[nextValue - 1]?.focus();
      }
    },
    [disabled, max, onChange, readOnly],
  );

  if (readOnly) {
    return (
      <div
        data-slot="star-rating"
        className={cn("flex items-center gap-0.5", className)}
        aria-label={
          ariaLabel ?? `Rated ${roundedValue} out of ${max} stars`
        }
      >
        <div className="flex items-center" aria-hidden>
          {Array.from({ length: max }, (_, index) => {
            const fillPercentage = Math.min(
              Math.max(value - index, 0),
              1,
            );

            return (
              <span key={index} className={cn("relative inline-flex", iconSize)}>
                <Star className={cn("text-muted-foreground/40", iconSize)} />
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercentage * 100}%` }}
                >
                  <Star
                    className={cn("fill-amber-500 text-amber-500", iconSize)}
                  />
                </span>
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      data-slot="star-rating-input"
      role="radiogroup"
      aria-label={ariaLabel ?? "Rating"}
      className={cn("flex items-center gap-1", className)}
    >
      {Array.from({ length: max }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= value;
        const isChecked = starValue === value;

        return (
          <button
            key={starValue}
            ref={(element) => {
              starRefs.current[index] = element;
            }}
            type="button"
            role="radio"
            name={groupName}
            aria-checked={isChecked}
            tabIndex={isChecked || (value === 0 && starValue === 1) ? 0 : -1}
            aria-label={`${starValue} star${starValue === 1 ? "" : "s"}`}
            disabled={disabled}
            onClick={() => onChange?.(starValue)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "focus-visible:ring-ring/50 rounded-sm transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50",
              iconSize,
            )}
          >
            <Star
              aria-hidden
              className={cn(
                iconSize,
                isFilled
                  ? "fill-amber-500 text-amber-500"
                  : "text-muted-foreground/40",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

export { StarRating };
