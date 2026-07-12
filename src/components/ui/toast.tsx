"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import type { ToastItem, ToastVariant } from "@/lib/toast-manager";

const toastVariants = cva(
  [
    "toast-panel group/toast relative flex w-full max-w-[min(24rem,calc(100vw-2rem))] overflow-hidden",
    "rounded-xl border backdrop-blur-xl",
    "shadow-[0_12px_40px_-16px_oklch(0_0_0_/_0.35)]",
    "transition-[opacity,transform,filter] duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
    "motion-reduce:transition-none",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "border-foreground/12 bg-background/80 text-foreground dark:border-white/12 dark:bg-background/70",
        success:
          "border-success/35 bg-background/80 text-foreground dark:border-success/40 dark:bg-background/70",
        error:
          "border-destructive/35 bg-background/80 text-foreground dark:border-destructive/40 dark:bg-background/70",
        warning:
          "border-warning/40 bg-background/80 text-foreground dark:border-warning/45 dark:bg-background/70",
        info: "border-ring/40 bg-background/80 text-foreground dark:border-ring/50 dark:bg-background/70",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const signalVariants: Record<ToastVariant, string> = {
  default: "bg-foreground/70",
  success: "bg-success",
  error: "bg-destructive",
  warning: "bg-warning",
  info: "bg-ring",
};

const timerVariants: Record<ToastVariant, string> = {
  default: "bg-foreground/40",
  success: "bg-success",
  error: "bg-destructive",
  warning: "bg-warning",
  info: "bg-ring",
};

const statusLabels: Record<ToastVariant, string> = {
  default: "SYSTEM",
  success: "OK",
  error: "FAULT",
  warning: "WARN",
  info: "INFO",
};

const statusIcons: Record<ToastVariant, ReactNode> = {
  default: <Info className="size-4" aria-hidden="true" />,
  success: <CheckCircle2 className="size-4" aria-hidden="true" />,
  error: <XCircle className="size-4" aria-hidden="true" />,
  warning: <TriangleAlert className="size-4" aria-hidden="true" />,
  info: <Info className="size-4" aria-hidden="true" />,
};

type ToastProps = {
  toast: ToastItem;
  onDismiss: (id: string) => void;
} & VariantProps<typeof toastVariants>;

function getToastState(
  dismissing: boolean,
  entered: boolean,
): "idle" | "open" | "closed" {
  if (dismissing) {
    return "closed";
  }

  if (entered) {
    return "open";
  }

  return "idle";
}

function Toast({ toast, onDismiss }: ToastProps) {
  const [entered, setEntered] = useState(false);
  const state = getToastState(toast.dismissing, entered);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <li
      data-slot="toast"
      data-variant={toast.variant}
      data-state={state}
      role="status"
      aria-live={toast.variant === "error" ? "assertive" : "polite"}
      aria-atomic="true"
      className={cn(
        "pointer-events-auto",
        toastVariants({ variant: toast.variant }),
      )}
    >
      <span
        aria-hidden="true"
        className={cn("toast-signal absolute inset-y-3 left-0 w-px", signalVariants[toast.variant])}
      />

      <span aria-hidden="true" className="toast-corner toast-corner-tl" />
      <span aria-hidden="true" className="toast-corner toast-corner-tr" />
      <span aria-hidden="true" className="toast-corner toast-corner-bl" />
      <span aria-hidden="true" className="toast-corner toast-corner-br" />

      <div className="relative flex w-full gap-3 px-4 pt-3.5 pb-3.5">
        <div
          className={cn(
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border",
            "border-current/15 bg-current/5 text-current",
            toast.variant === "success" && "text-success",
            toast.variant === "error" && "text-destructive",
            toast.variant === "warning" && "text-warning",
            toast.variant === "info" && "text-ring",
            toast.variant === "default" && "text-foreground",
          )}
        >
          {statusIcons[toast.variant]}
        </div>

        <div className="min-w-0 flex-1 space-y-1 pr-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
              {statusLabels[toast.variant]}
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-linear-to-r from-border to-transparent"
            />
          </div>

          <p className="text-sm leading-snug font-medium tracking-tight">{toast.title}</p>

          {toast.description ? (
            <p className="text-muted-foreground text-xs leading-relaxed">
              {toast.description}
            </p>
          ) : null}

          {toast.action ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="mt-1.5 h-6 px-2 font-mono text-[0.65rem] tracking-wider uppercase"
              onClick={() => {
                toast.action?.onClick();
                onDismiss(toast.id);
              }}
            >
              {toast.action.label}
            </Button>
          ) : null}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss notification"
          className="absolute top-2.5 right-2.5 opacity-60 hover:opacity-100"
          onClick={() => onDismiss(toast.id)}
        >
          <X />
        </Button>
      </div>

      {toast.duration > 0 ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-border/40"
        >
          <div
            className={cn(
              "toast-timer h-full origin-left",
              timerVariants[toast.variant],
              toast.dismissing && "opacity-0",
            )}
            style={{
              animationDuration: `${toast.duration}ms`,
            }}
          />
        </div>
      ) : null}
    </li>
  );
}

function Toaster() {
  const mounted = useMounted();
  const { toasts, dismiss } = useToast();

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div
      data-slot="toaster"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-toast flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
    >
      <ol className="flex w-full max-w-[min(24rem,calc(100vw-2rem))] flex-col-reverse gap-2.5">
        {toasts.map((item) => (
          <Toast key={item.id} toast={item} onDismiss={dismiss} />
        ))}
      </ol>
    </div>,
    document.body,
  );
}

export { Toast, Toaster, toastVariants };
