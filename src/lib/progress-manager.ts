export type ProgressStatus = "idle" | "loading" | "completing" | "error";

export type ProgressSource =
  | "manual"
  | "navigation"
  | "react-query"
  | "suspense";

export type ProgressSnapshot = {
  visible: boolean;
  progress: number;
  status: ProgressStatus;
  activeCount: number;
};

export type ProgressManagerConfig = {
  showDelay: number;
  trickleSpeed: number;
  minimumVisibleDuration: number;
  completeDuration: number;
  fadeOutDuration: number;
  navigationTimeout: number;
};

type LoadingToken = {
  id: string;
  source: ProgressSource;
  createdAt: number;
};

type Listener = () => void;

const IDLE_SNAPSHOT: ProgressSnapshot = {
  visible: false,
  progress: 0,
  status: "idle",
  activeCount: 0,
};

const DEFAULT_CONFIG: ProgressManagerConfig = {
  showDelay: 80,
  trickleSpeed: 200,
  minimumVisibleDuration: 300,
  completeDuration: 200,
  fadeOutDuration: 300,
  navigationTimeout: 30_000,
};

let tokenCounter = 0;

function createTokenId(): string {
  tokenCounter += 1;
  return `progress-${tokenCounter}-${Date.now()}`;
}

class ProgressManager {
  private readonly tokens = new Map<string, LoadingToken>();
  private readonly listeners = new Set<Listener>();
  private readonly navigationTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

  private config: ProgressManagerConfig = { ...DEFAULT_CONFIG };
  private snapshot: ProgressSnapshot = { ...IDLE_SNAPSHOT };

  private showDelayTimer: ReturnType<typeof setTimeout> | null = null;
  private trickleTimer: ReturnType<typeof setInterval> | null = null;
  private completeTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private minimumVisibleTimer: ReturnType<typeof setTimeout> | null = null;

  private visibleSince: number | null = null;
  private pendingVisible = false;
  private completionRequested = false;

  configure(partial: Partial<ProgressManagerConfig>): void {
    const next = { ...this.config };

    for (const [key, value] of Object.entries(partial) as Array<
      [keyof ProgressManagerConfig, ProgressManagerConfig[keyof ProgressManagerConfig]]
    >) {
      if (value !== undefined) {
        next[key] = value;
      }
    }

    this.config = next;
  }

  start(source: ProgressSource = "manual"): string {
    const id = createTokenId();
    const token: LoadingToken = {
      id,
      source,
      createdAt: Date.now(),
    };

    this.tokens.set(id, token);
    this.clearCompletionTimers();
    this.completionRequested = false;

    if (this.snapshot.status === "error") {
      this.updateSnapshot({
        status: "loading",
        progress: Math.max(this.snapshot.progress, 8),
      });
    }

    this.updateSnapshot({ activeCount: this.tokens.size });

    if (!this.snapshot.visible && !this.pendingVisible) {
      if (source === "navigation") {
        this.showImmediately();
      } else {
        this.scheduleShow();
      }
    } else if (this.snapshot.visible && this.snapshot.status === "loading") {
      this.ensureTrickle();
    }

    if (source === "navigation") {
      this.scheduleNavigationTimeout(id);
    }

    return id;
  }

  finish(tokenId: string): void {
    const token = this.tokens.get(tokenId);
    if (!token) {
      return;
    }

    this.tokens.delete(tokenId);
    this.clearNavigationTimeout(tokenId);
    this.updateSnapshot({ activeCount: this.tokens.size });

    if (this.tokens.size === 0) {
      this.requestCompletion();
    }
  }

  finishBySource(source: ProgressSource): void {
    const tokenIds = [...this.tokens.values()]
      .filter((token) => token.source === source)
      .map((token) => token.id);

    for (const tokenId of tokenIds) {
      this.finish(tokenId);
    }
  }

  fail(tokenId?: string): void {
    if (tokenId) {
      this.tokens.delete(tokenId);
      this.clearNavigationTimeout(tokenId);
      this.updateSnapshot({ activeCount: this.tokens.size });
    } else {
      this.tokens.clear();
      this.clearAllNavigationTimeouts();
      this.updateSnapshot({ activeCount: 0 });
    }

    this.clearCompletionTimers();
    this.stopTrickle();
    this.clearShowDelay();

    this.updateSnapshot({
      visible: true,
      status: "error",
      progress: 100,
      activeCount: this.tokens.size,
    });

    this.hideTimer = setTimeout(() => {
      this.reset();
    }, this.config.fadeOutDuration);
  }

  reset(): void {
    this.tokens.clear();
    this.clearAllNavigationTimeouts();
    this.clearCompletionTimers();
    this.clearShowDelay();
    this.stopTrickle();

    this.pendingVisible = false;
    this.visibleSince = null;
    this.completionRequested = false;
    this.snapshot = { ...IDLE_SNAPSHOT };
    this.notify();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  unsubscribe(listener: Listener): void {
    this.listeners.delete(listener);
  }

  getSnapshot(): ProgressSnapshot {
    return this.snapshot;
  }

  getServerSnapshot(): ProgressSnapshot {
    return IDLE_SNAPSHOT;
  }

  private scheduleShow(): void {
    this.pendingVisible = true;

    this.showDelayTimer = setTimeout(() => {
      this.showDelayTimer = null;

      if (this.tokens.size === 0) {
        this.pendingVisible = false;
        return;
      }

      this.pendingVisible = false;
      this.visibleSince = Date.now();

      this.updateSnapshot({
        visible: true,
        status: "loading",
        progress: Math.max(this.snapshot.progress, 8),
      });

      this.ensureTrickle();
    }, this.config.showDelay);
  }

  private requestCompletion(): void {
    if (this.completionRequested) {
      return;
    }

    this.completionRequested = true;
    this.stopTrickle();
    this.clearShowDelay();

    const complete = (): void => {
      this.updateSnapshot({
        status: "completing",
        progress: 100,
      });

      this.completeTimer = setTimeout(() => {
        this.completeTimer = null;

        this.hideTimer = setTimeout(() => {
          this.reset();
        }, this.config.fadeOutDuration);
      }, this.config.completeDuration);
    };

    if (this.snapshot.visible && this.visibleSince !== null) {
      const elapsed = Date.now() - this.visibleSince;
      const remaining = this.config.minimumVisibleDuration - elapsed;

      if (remaining > 0) {
        this.minimumVisibleTimer = setTimeout(() => {
          this.minimumVisibleTimer = null;
          complete();
        }, remaining);
        return;
      }
    }

    if (!this.snapshot.visible) {
      if (this.pendingVisible) {
        this.showImmediately();
        complete();
        return;
      }

      this.reset();
      return;
    }

    complete();
  }

  private showImmediately(): void {
    this.clearShowDelay();
    this.pendingVisible = false;
    this.visibleSince = Date.now();

    this.updateSnapshot({
      visible: true,
      status: "loading",
      progress: Math.max(this.snapshot.progress, 10),
    });

    this.ensureTrickle();
  }

  private ensureTrickle(): void {
    if (this.trickleTimer) {
      return;
    }

    this.trickleTimer = setInterval(() => {
      if (this.tokens.size === 0 || this.snapshot.status !== "loading") {
        return;
      }

      const current = this.snapshot.progress;
      if (current >= 80) {
        return;
      }

      const remaining = 80 - current;
      const increment = Math.max(remaining * 0.08, 0.4);
      this.updateSnapshot({
        progress: Math.min(current + increment, 80),
      });
    }, this.config.trickleSpeed);
  }

  private stopTrickle(): void {
    if (this.trickleTimer) {
      clearInterval(this.trickleTimer);
      this.trickleTimer = null;
    }
  }

  private scheduleNavigationTimeout(tokenId: string): void {
    const timeout = setTimeout(() => {
      this.navigationTimeouts.delete(tokenId);
      if (this.tokens.has(tokenId)) {
        this.fail(tokenId);
      }
    }, this.config.navigationTimeout);

    this.navigationTimeouts.set(tokenId, timeout);
  }

  private clearNavigationTimeout(tokenId: string): void {
    const timeout = this.navigationTimeouts.get(tokenId);
    if (timeout) {
      clearTimeout(timeout);
      this.navigationTimeouts.delete(tokenId);
    }
  }

  private clearAllNavigationTimeouts(): void {
    for (const timeout of this.navigationTimeouts.values()) {
      clearTimeout(timeout);
    }
    this.navigationTimeouts.clear();
  }

  private clearShowDelay(): void {
    if (this.showDelayTimer) {
      clearTimeout(this.showDelayTimer);
      this.showDelayTimer = null;
    }
    this.pendingVisible = false;
  }

  private clearCompletionTimers(): void {
    if (this.completeTimer) {
      clearTimeout(this.completeTimer);
      this.completeTimer = null;
    }
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (this.minimumVisibleTimer) {
      clearTimeout(this.minimumVisibleTimer);
      this.minimumVisibleTimer = null;
    }
  }

  private updateSnapshot(patch: Partial<ProgressSnapshot>): void {
    const next: ProgressSnapshot = {
      ...this.snapshot,
      ...patch,
    };

    const hasChanged =
      next.visible !== this.snapshot.visible ||
      next.progress !== this.snapshot.progress ||
      next.status !== this.snapshot.status ||
      next.activeCount !== this.snapshot.activeCount;

    if (!hasChanged) {
      return;
    }

    this.snapshot = next;
    this.notify();
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const progressManager = new ProgressManager();
