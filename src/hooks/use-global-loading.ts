"use client";

import { useCallback, useEffect, useRef } from "react";

import {
  progressManager,
  type ProgressSource,
} from "@/lib/progress-manager";

export type GlobalLoadingScope = {
  id: string;
  finish: () => void;
  fail: () => void;
};

export type UseGlobalLoadingOptions = {
  source?: ProgressSource;
};

function useGlobalLoading(
  options: UseGlobalLoadingOptions = {},
): {
  start: () => GlobalLoadingScope;
  finish: (scope: GlobalLoadingScope) => void;
  fail: (scope?: GlobalLoadingScope) => void;
} {
  const source = options.source ?? "manual";
  const activeScopesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const activeScopes = activeScopesRef.current;

    return () => {
      for (const scopeId of activeScopes) {
        progressManager.finish(scopeId);
      }
      activeScopes.clear();
    };
  }, []);

  const start = useCallback((): GlobalLoadingScope => {
    const id = progressManager.start(source);
    activeScopesRef.current.add(id);

    const finish = (): void => {
      progressManager.finish(id);
      activeScopesRef.current.delete(id);
    };

    const fail = (): void => {
      progressManager.fail(id);
      activeScopesRef.current.delete(id);
    };

    return { id, finish, fail };
  }, [source]);

  const finish = useCallback((scope: GlobalLoadingScope): void => {
    scope.finish();
  }, []);

  const fail = useCallback((scope?: GlobalLoadingScope): void => {
    if (scope) {
      scope.fail();
      return;
    }

    progressManager.fail();
  }, []);

  return { start, finish, fail };
}

export { useGlobalLoading };
