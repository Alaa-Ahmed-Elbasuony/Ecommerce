"use client";

import { useSyncExternalStore } from "react";

import {
  toast,
  toastManager,
  type ToastInput,
  type ToastItem,
  type ToastSnapshot,
  type ToastVariant,
} from "@/lib/toast-manager";

export type { ToastInput, ToastItem, ToastVariant };

function subscribe(listener: () => void): () => void {
  return toastManager.subscribe(listener);
}

function getSnapshot(): ToastSnapshot {
  return toastManager.getSnapshot();
}

function getServerSnapshot(): ToastSnapshot {
  return toastManager.getServerSnapshot();
}

function useToast(): {
  toasts: ToastItem[];
  toast: typeof toast;
  dismiss: (id: string) => void;
  dismissAll: () => void;
} {
  const { toasts } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return {
    toasts,
    toast,
    dismiss: toast.dismiss,
    dismissAll: toast.dismissAll,
  };
}

export { useToast, toast };
