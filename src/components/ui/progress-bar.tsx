"use client";

import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";
import { progressManager } from "@/lib/progress-manager";

export type ProgressBarConfig = {
  height?: number;
  zIndex?: number;
  colorClass?: string;
  errorColorClass?: string;
  completeDuration?: number;
  fadeOutDuration?: number;
};

type ProgressBarProps = ProgressBarConfig & {
  className?: string;
};

const DEFAULT_HEIGHT = 3;
const DEFAULT_Z_INDEX = 70;

function subscribe(listener: () => void): () => void {
  return progressManager.subscribe(listener);
}

function getSnapshot() {
  return progressManager.getSnapshot();
}

function getServerSnapshot() {
  return progressManager.getServerSnapshot();
}

function ProgressBar({
  height = DEFAULT_HEIGHT,
  zIndex,
  colorClass = "bg-primary",
  errorColorClass = "bg-destructive",
  completeDuration = 200,
  fadeOutDuration = 300,
  className,
}: ProgressBarProps) {
  const { visible, progress, status } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isError = status === "error";
  const isCompleting = status === "completing";
  const isHidden = !visible && status === "idle";

  if (isHidden) {
    return null;
  }

  return (
    <div
      data-slot="progress-bar"
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 overflow-hidden opacity-100 motion-reduce:transition-none",
        className,
      )}
      style={{
        height,
        zIndex: zIndex ?? DEFAULT_Z_INDEX,
        transitionProperty: "opacity",
        transitionDuration: `${fadeOutDuration}ms`,
        transitionTimingFunction: "var(--ease-out)",
      }}
    >
      <div
        className={cn(
          "h-full w-full origin-left will-change-transform motion-reduce:transition-none",
          isError ? errorColorClass : colorClass,
        )}
        style={{
          transform: `scaleX(${Math.min(Math.max(progress, 0), 100) / 100})`,
          transitionProperty: "transform",
          transitionDuration: isCompleting
            ? `${completeDuration}ms`
            : "var(--duration-normal)",
          transitionTimingFunction: "var(--ease-out)",
        }}
      />
    </div>
  );
}

export { ProgressBar };
