"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type AccessibleDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  titleId?: string;
  description?: string;
  descriptionId?: string;
  children: ReactNode;
  className?: string;
  panelClassName?: string;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  closeLabel?: string;
};

function AccessibleDialog({
  isOpen,
  onClose,
  title,
  titleId,
  description,
  descriptionId,
  children,
  className,
  panelClassName,
  initialFocusRef,
  closeLabel = "Close dialog",
}: AccessibleDialogProps) {
  const generatedId = useId();
  const resolvedTitleId = titleId ?? `${generatedId}-title`;
  const resolvedDescriptionId = descriptionId ?? `${generatedId}-description`;
  const panelRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);
  useFocusTrap(panelRef, isOpen, initialFocusRef);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const main = document.getElementById("main-content");
    if (!main) {
      return;
    }

    const previousInert = main.inert;
    main.inert = true;

    return () => {
      main.inert = previousInert;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={cn("fixed inset-0 z-50", className)}>
      <button
        type="button"
        aria-label={closeLabel}
        className="bg-background/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={resolvedTitleId}
        aria-describedby={description ? resolvedDescriptionId : undefined}
        className={cn(
          "bg-background border-border absolute top-1/2 left-1/2 max-h-[90vh] w-[min(100%-2rem,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border p-6 shadow-lg",
          panelClassName,
        )}
      >
        <h2 id={resolvedTitleId} className="sr-only">
          {title}
        </h2>
        {description ? (
          <p id={resolvedDescriptionId} className="sr-only">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export { AccessibleDialog };
