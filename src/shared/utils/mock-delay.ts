/**
 * Simulates network latency for mock repositories in the browser only.
 * Skips delay during SSR to avoid inflating TTFB in development and audits.
 */
export function mockNetworkDelay(ms: number): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
