export const WISHLIST_ROUTES = {
  list: "/wishlist",
} as const;

export const WISHLIST_QUERY_KEYS = {
  all: ["wishlist"] as const,
  detail: () => [...WISHLIST_QUERY_KEYS.all, "detail"] as const,
  count: () => [...WISHLIST_QUERY_KEYS.all, "count"] as const,
} as const;

export const WISHLIST_MUTATION_KEYS = {
  toggle: (productId: string) =>
    [...WISHLIST_QUERY_KEYS.all, "toggle", productId] as const,
  add: (productId: string) =>
    [...WISHLIST_QUERY_KEYS.all, "add", productId] as const,
  remove: (productId: string) =>
    [...WISHLIST_QUERY_KEYS.all, "remove", productId] as const,
} as const;

export const WISHLIST_QUERY_STALE_TIME_MS = 60_000;
export const WISHLIST_QUERY_RETRY_COUNT = 2;

export const WISHLIST_MOCK_STORAGE_KEY = "ecommerce:wishlist";
export const WISHLIST_MOCK_NETWORK_DELAY_MS = 300;

export const WISHLIST_LABELS = {
  pageTitle: "My Wishlist",
  pageDescription: "Products you have saved for later.",
  emptyTitle: "Your wishlist is empty",
  emptyDescription:
    "Save items you love and come back to them anytime. Start exploring the catalog to build your wishlist.",
  continueShopping: "Continue shopping",
  add: "Add to wishlist",
  remove: "Remove from wishlist",
  added: "Added to wishlist",
  removed: "Removed from wishlist",
  loading: "Loading wishlist",
  errorTitle: "Unable to load wishlist",
  retry: "Try again",
} as const;
