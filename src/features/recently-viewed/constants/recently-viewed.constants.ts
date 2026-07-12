export const RECENTLY_VIEWED_ROUTES = {
  list: "/recently-viewed",
} as const;

export const RECENTLY_VIEWED_QUERY_KEYS = {
  all: ["recently-viewed"] as const,
  list: () => [...RECENTLY_VIEWED_QUERY_KEYS.all, "list"] as const,
} as const;

export const RECENTLY_VIEWED_MUTATION_KEYS = {
  track: (productId: string) =>
    [...RECENTLY_VIEWED_QUERY_KEYS.all, "track", productId] as const,
  remove: (productId: string) =>
    [...RECENTLY_VIEWED_QUERY_KEYS.all, "remove", productId] as const,
  clear: () => [...RECENTLY_VIEWED_QUERY_KEYS.all, "clear"] as const,
} as const;

export const RECENTLY_VIEWED_MAX_ITEMS = 20;
export const RECENTLY_VIEWED_CAROUSEL_VISIBLE_ITEMS = 4;

export const RECENTLY_VIEWED_QUERY_STALE_TIME_MS = 60_000;
export const RECENTLY_VIEWED_QUERY_RETRY_COUNT = 2;

export const RECENTLY_VIEWED_MOCK_STORAGE_KEY = "ecommerce:recently-viewed";
export const RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS = 300;

export const RECENTLY_VIEWED_LABELS = {
  pageTitle: "Recently Viewed",
  pageDescription: "Products you have browsed recently.",
  sectionTitle: "Recently Viewed",
  sectionDescription: "Pick up where you left off.",
  carouselLabel: "Recently viewed products carousel",
  gridLabel: "Recently viewed products",
  emptyTitle: "No recently viewed products",
  emptyDescription:
    "Products you view will appear here so you can find them again quickly. Start browsing the catalog to build your history.",
  continueShopping: "Continue shopping",
  clearHistory: "Clear history",
  clearHistoryConfirm: "Clear all recently viewed products?",
  remove: "Remove from recently viewed",
  historyCount: (count: number) =>
    `${count} ${count === 1 ? "item" : "items"} in history`,
  loading: "Loading recently viewed products",
  errorTitle: "Unable to load recently viewed products",
  retry: "Try again",
  previous: "Previous products",
  next: "Next products",
  viewAll: "View all",
} as const;
