"use client";

import {
  useQueryClient,
  type Mutation,
  type Query,
} from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

import {
  ProgressBar,
  type ProgressBarConfig,
} from "@/components/ui/progress-bar";
import { useMounted } from "@/hooks/use-mounted";
import { progressManager } from "@/lib/progress-manager";

export type ReactQueryProgressConfig = {
  enabled?: boolean;
  trackMutations?: boolean;
  trackBackgroundRefetch?: boolean;
};

export type ProgressProviderConfig = ProgressBarConfig & {
  showDelay?: number;
  trickleSpeed?: number;
  minimumVisibleDuration?: number;
  completeDuration?: number;
  fadeOutDuration?: number;
  navigationTimeout?: number;
  navigationSettleDelay?: number;
  reactQuery?: ReactQueryProgressConfig;
};

type ProgressProviderProps = Readonly<{
  children: ReactNode;
  config?: ProgressProviderConfig;
}>;

const DEFAULT_NAVIGATION_SETTLE_DELAY = 150;
const NAVIGATION_START_DEBOUNCE_MS = 50;

function isModifiedClick(event: MouseEvent): boolean {
  return event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
}

function getAnchorFromEvent(event: MouseEvent): HTMLAnchorElement | null {
  const target = event.target;

  if (!(target instanceof Element)) {
    return null;
  }

  const anchor = target.closest("a");
  return anchor instanceof HTMLAnchorElement ? anchor : null;
}

function shouldHandleNavigation(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute("href");

  if (!href || href.startsWith("#")) {
    return false;
  }

  if (anchor.target === "_blank" || anchor.hasAttribute("download")) {
    return false;
  }

  try {
    const url = new URL(href, window.location.href);

    if (url.origin !== window.location.origin) {
      return false;
    }

    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search
    ) {
      return false;
    }
  } catch {
    return false;
  }

  return true;
}

function shouldTrackQuery(
  query: Query,
  trackBackgroundRefetch: boolean,
): boolean {
  const { fetchStatus, status } = query.state;

  if (fetchStatus !== "fetching") {
    return false;
  }

  if (status === "pending") {
    return true;
  }

  return trackBackgroundRefetch && status === "success";
}

function shouldTrackMutation(mutation: Mutation): boolean {
  return mutation.state.status === "pending";
}

function isNextNavigationFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const url =
    typeof input === "string"
      ? input
      : input instanceof URL
        ? input.href
        : input.url;

  try {
    const parsed = new URL(url, window.location.origin);

    if (parsed.origin !== window.location.origin) {
      return false;
    }
  } catch {
    return false;
  }

  const headers = new Headers(
    init?.headers ?? (input instanceof Request ? input.headers : undefined),
  );

  return (
    headers.get("RSC") === "1" ||
    headers.has("Next-Router-State-Tree") ||
    headers.has("Next-Url")
  );
}

function getRouteKey(): string {
  return `${window.location.pathname}${window.location.search}`;
}

function NavigationBridge({ settleDelay }: { settleDelay: number }) {
  const pathname = usePathname();
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const routeKeyRef = useRef<string | null>(null);
  const isFirstRenderRef = useRef(true);
  const lastNavigationStartRef = useRef(0);

  const scheduleNavigationComplete = useCallback(() => {
    if (settleTimerRef.current) {
      clearTimeout(settleTimerRef.current);
    }

    settleTimerRef.current = setTimeout(() => {
      progressManager.finishBySource("navigation");
      settleTimerRef.current = null;
    }, settleDelay);
  }, [settleDelay]);

  useEffect(() => {
    const handleNavigationStart = (): void => {
      const now = Date.now();

      if (now - lastNavigationStartRef.current < NAVIGATION_START_DEBOUNCE_MS) {
        return;
      }

      lastNavigationStartRef.current = now;
      progressManager.start("navigation");
    };

    const handleDocumentClick = (event: Event): void => {
      if (!(event instanceof MouseEvent)) {
        return;
      }

      if (event.defaultPrevented || isModifiedClick(event)) {
        return;
      }

      const anchor = getAnchorFromEvent(event);
      if (!anchor || !shouldHandleNavigation(anchor)) {
        return;
      }

      handleNavigationStart();
    };

    const handlePopState = (): void => {
      handleNavigationStart();
      scheduleNavigationComplete();
    };

    const originalPushState = history.pushState.bind(history);
    const originalReplaceState = history.replaceState.bind(history);
    const originalFetch = window.fetch.bind(window);

    history.pushState = (...args) => {
      handleNavigationStart();
      const result = originalPushState(...args);
      scheduleNavigationComplete();
      return result;
    };

    history.replaceState = (...args) => {
      handleNavigationStart();
      const result = originalReplaceState(...args);
      scheduleNavigationComplete();
      return result;
    };

    window.fetch = (input, init) => {
      if (isNextNavigationFetch(input, init)) {
        handleNavigationStart();
      }

      return originalFetch(input, init);
    };

    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
      window.fetch = originalFetch;

      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };
  }, [scheduleNavigationComplete]);

  useEffect(() => {
    const routeKey = getRouteKey();

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      routeKeyRef.current = routeKey;
      return;
    }

    if (routeKeyRef.current === routeKey) {
      return;
    }

    routeKeyRef.current = routeKey;
    scheduleNavigationComplete();
  }, [pathname, scheduleNavigationComplete]);

  return null;
}

function ReactQueryBridge({ config }: { config: ReactQueryProgressConfig }) {
  const queryClient = useQueryClient();
  const tokenRef = useRef<string | null>(null);
  const activeCountRef = useRef(0);

  const enabled = config.enabled ?? true;
  const trackMutations = config.trackMutations ?? true;
  const trackBackgroundRefetch = config.trackBackgroundRefetch ?? false;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const syncToken = (): void => {
      let activeCount = 0;

      for (const query of queryClient.getQueryCache().getAll()) {
        if (shouldTrackQuery(query, trackBackgroundRefetch)) {
          activeCount += 1;
        }
      }

      if (trackMutations) {
        for (const mutation of queryClient.getMutationCache().getAll()) {
          if (shouldTrackMutation(mutation)) {
            activeCount += 1;
          }
        }
      }

      if (activeCount > 0 && activeCountRef.current === 0) {
        tokenRef.current = progressManager.start("react-query");
      } else if (activeCount === 0 && activeCountRef.current > 0 && tokenRef.current) {
        progressManager.finish(tokenRef.current);
        tokenRef.current = null;
      }

      activeCountRef.current = activeCount;
    };

    const unsubscribeQueries = queryClient
      .getQueryCache()
      .subscribe(syncToken);
    const unsubscribeMutations = queryClient
      .getMutationCache()
      .subscribe(syncToken);

    syncToken();

    return () => {
      unsubscribeQueries();
      unsubscribeMutations();

      if (tokenRef.current) {
        progressManager.finish(tokenRef.current);
        tokenRef.current = null;
      }

      activeCountRef.current = 0;
    };
  }, [
    enabled,
    queryClient,
    trackBackgroundRefetch,
    trackMutations,
  ]);

  return null;
}

function SuspenseFallbackReporter() {
  const scopeRef = useRef<string | null>(null);

  useEffect(() => {
    scopeRef.current = progressManager.start("suspense");

    return () => {
      if (scopeRef.current) {
        progressManager.finish(scopeRef.current);
        scopeRef.current = null;
      }
    };
  }, []);

  return null;
}

type ProgressSuspenseProps = Readonly<{
  children: ReactNode;
  fallback?: ReactNode;
}>;

function ProgressSuspense({ children, fallback = null }: ProgressSuspenseProps) {
  return (
    <Suspense
      fallback={
        <>
          <SuspenseFallbackReporter />
          {fallback}
        </>
      }
    >
      {children}
    </Suspense>
  );
}

function ProgressProvider({ children, config = {} }: ProgressProviderProps) {
  const mounted = useMounted();
  const {
    showDelay,
    trickleSpeed,
    minimumVisibleDuration,
    completeDuration,
    fadeOutDuration,
    navigationTimeout,
    navigationSettleDelay = DEFAULT_NAVIGATION_SETTLE_DELAY,
    reactQuery,
    height,
    zIndex,
    colorClass,
    errorColorClass,
  } = config;

  useEffect(() => {
    progressManager.configure({
      showDelay,
      trickleSpeed,
      minimumVisibleDuration,
      completeDuration,
      fadeOutDuration,
      navigationTimeout,
    });
  }, [
    showDelay,
    trickleSpeed,
    minimumVisibleDuration,
    completeDuration,
    fadeOutDuration,
    navigationTimeout,
  ]);

  return (
    <>
      {mounted
        ? createPortal(
            <ProgressBar
              height={height}
              zIndex={zIndex}
              colorClass={colorClass}
              errorColorClass={errorColorClass}
              completeDuration={completeDuration}
              fadeOutDuration={fadeOutDuration}
            />,
            document.body,
          )
        : null}
      <NavigationBridge settleDelay={navigationSettleDelay} />
      {reactQuery?.enabled ? (
        <ReactQueryBridge
          config={{
            enabled: true,
            trackMutations: reactQuery.trackMutations ?? true,
            trackBackgroundRefetch: reactQuery.trackBackgroundRefetch ?? false,
          }}
        />
      ) : null}
      {children}
    </>
  );
}

export { ProgressProvider, ProgressSuspense };
