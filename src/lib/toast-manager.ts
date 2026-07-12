export type ToastVariant = "default" | "success" | "error" | "warning" | "info";

export type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration: number;
  createdAt: number;
  dismissing: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export type ToastSnapshot = {
  toasts: ToastItem[];
};

type Listener = () => void;

const DEFAULT_DURATION = 4200;
const DISMISS_ANIMATION_MS = 280;
const MAX_VISIBLE = 3;

const EMPTY_SNAPSHOT: ToastSnapshot = { toasts: [] };

let toastCounter = 0;

function createToastId(): string {
  toastCounter += 1;
  return `toast-${toastCounter}-${Date.now()}`;
}

class ToastManager {
  private readonly listeners = new Set<Listener>();
  private readonly dismissTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly removeTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private snapshot: ToastSnapshot = EMPTY_SNAPSHOT;

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot(): ToastSnapshot {
    return this.snapshot;
  }

  getServerSnapshot(): ToastSnapshot {
    return EMPTY_SNAPSHOT;
  }

  show(input: ToastInput | string): string {
    const normalized =
      typeof input === "string"
        ? { title: input }
        : input;

    const id = createToastId();
    const duration = normalized.duration ?? DEFAULT_DURATION;

    const toast: ToastItem = {
      id,
      title: normalized.title,
      description: normalized.description,
      variant: normalized.variant ?? "default",
      duration,
      createdAt: Date.now(),
      dismissing: false,
      action: normalized.action,
    };

    const nextToasts = [toast, ...this.snapshot.toasts];

    while (nextToasts.length > MAX_VISIBLE) {
      const overflow = nextToasts.pop();
      if (overflow) {
        this.clearTimers(overflow.id);
      }
    }

    this.snapshot = { toasts: nextToasts };
    this.notify();

    if (duration > 0) {
      this.dismissTimers.set(
        id,
        setTimeout(() => {
          this.dismiss(id);
        }, duration),
      );
    }

    return id;
  }

  success(title: string, options?: Omit<ToastInput, "title" | "variant">): string {
    return this.show({ ...options, title, variant: "success" });
  }

  error(title: string, options?: Omit<ToastInput, "title" | "variant">): string {
    return this.show({ ...options, title, variant: "error" });
  }

  warning(title: string, options?: Omit<ToastInput, "title" | "variant">): string {
    return this.show({ ...options, title, variant: "warning" });
  }

  info(title: string, options?: Omit<ToastInput, "title" | "variant">): string {
    return this.show({ ...options, title, variant: "info" });
  }

  dismiss(id: string): void {
    const target = this.snapshot.toasts.find((toast) => toast.id === id);

    if (!target || target.dismissing) {
      return;
    }

    this.clearDismissTimer(id);

    this.snapshot = {
      toasts: this.snapshot.toasts.map((toast) =>
        toast.id === id ? { ...toast, dismissing: true } : toast,
      ),
    };
    this.notify();

    this.removeTimers.set(
      id,
      setTimeout(() => {
        this.remove(id);
      }, DISMISS_ANIMATION_MS),
    );
  }

  dismissAll(): void {
    for (const toast of this.snapshot.toasts) {
      this.dismiss(toast.id);
    }
  }

  private remove(id: string): void {
    this.clearTimers(id);
    this.snapshot = {
      toasts: this.snapshot.toasts.filter((toast) => toast.id !== id),
    };
    this.notify();
  }

  private clearDismissTimer(id: string): void {
    const timer = this.dismissTimers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.dismissTimers.delete(id);
    }
  }

  private clearTimers(id: string): void {
    this.clearDismissTimer(id);

    const removeTimer = this.removeTimers.get(id);
    if (removeTimer) {
      clearTimeout(removeTimer);
      this.removeTimers.delete(id);
    }
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

const toastManager = new ToastManager();

function toast(input: ToastInput | string): string {
  return toastManager.show(input);
}

toast.success = toastManager.success.bind(toastManager);
toast.error = toastManager.error.bind(toastManager);
toast.warning = toastManager.warning.bind(toastManager);
toast.info = toastManager.info.bind(toastManager);
toast.dismiss = toastManager.dismiss.bind(toastManager);
toast.dismissAll = toastManager.dismissAll.bind(toastManager);

export { toast, toastManager, DEFAULT_DURATION, DISMISS_ANIMATION_MS };
