"use client";

import { ChevronDown } from "lucide-react";
import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

export type FaqAccordionItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqAccordionItem[];
  allowMultiple?: boolean;
  className?: string;
  "aria-label"?: string;
};

function FaqAccordion({
  items,
  allowMultiple = false,
  className,
  "aria-label": ariaLabel = "Frequently asked questions",
}: FaqAccordionProps) {
  const baseId = useId();
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggleItem = useCallback(
    (id: string) => {
      setOpenIds((current) => {
        const next = new Set(current);

        if (next.has(id)) {
          next.delete(id);
        } else if (allowMultiple) {
          next.add(id);
        } else {
          return new Set([id]);
        }

        return next;
      });
    },
    [allowMultiple],
  );

  const focusItem = useCallback((id: string) => {
    itemRefs.current.get(id)?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, itemId: string, index: number) => {
      const { key } = event;

      if (key === "ArrowDown") {
        event.preventDefault();
        const nextItem = items[index + 1];

        if (nextItem) {
          focusItem(nextItem.id);
        }
      } else if (key === "ArrowUp") {
        event.preventDefault();
        const previousItem = items[index - 1];

        if (previousItem) {
          focusItem(previousItem.id);
        }
      } else if (key === "Home") {
        event.preventDefault();
        const firstItem = items[0];

        if (firstItem) {
          focusItem(firstItem.id);
        }
      } else if (key === "End") {
        event.preventDefault();
        const lastItem = items[items.length - 1];

        if (lastItem) {
          focusItem(lastItem.id);
        }
      } else if (key === "Enter" || key === " ") {
        event.preventDefault();
        toggleItem(itemId);
      }
    },
    [focusItem, items, toggleItem],
  );

  return (
    <div
      data-slot="faq-accordion"
      role="region"
      aria-label={ariaLabel}
      className={cn("flex flex-col gap-2", className)}
    >
      {items.map((item, index) => {
        const isOpen = openIds.has(item.id);
        const buttonId = `${baseId}-button-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="border-border bg-card rounded-xl border shadow-sm"
          >
            <h3>
              <button
                ref={(element) => {
                  if (element) {
                    itemRefs.current.set(item.id, element);
                  } else {
                    itemRefs.current.delete(item.id);
                  }
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(event) => handleKeyDown(event, item.id, index)}
                className="focus-visible:ring-ring flex w-full items-center justify-between gap-4 rounded-xl px-4 py-4 text-left text-sm font-medium transition-colors outline-none focus-visible:ring-3"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "text-muted-foreground size-4 shrink-0 transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 pb-4"
            >
              <p className="text-muted-foreground text-sm text-pretty">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { FaqAccordion };
