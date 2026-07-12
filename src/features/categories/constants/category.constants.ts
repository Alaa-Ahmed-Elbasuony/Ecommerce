export const CATEGORY_ROUTES = {
  list: "/categories",
  detail: (slug: string) => `/categories/${slug}` as const,
  products: (slug: string) => `/products?category=${slug}` as const,
} as const;

export const CATEGORY_QUERY_KEYS = {
  all: ["categories"] as const,
  lists: () => [...CATEGORY_QUERY_KEYS.all, "list"] as const,
  list: () => [...CATEGORY_QUERY_KEYS.lists()] as const,
  featured: () => [...CATEGORY_QUERY_KEYS.all, "featured"] as const,
  detail: (slug: string) =>
    [...CATEGORY_QUERY_KEYS.all, "detail", slug] as const,
} as const;

export const CATEGORY_QUERY_STALE_TIME_MS = 60_000;
export const CATEGORY_QUERY_RETRY_COUNT = 2;

export const CATEGORY_GRID_COLUMNS = {
  mobile: 1,
  tablet: 2,
  desktop: 3,
} as const;

export const CATEGORY_FEATURED_LIMIT = 3;
export const CATEGORY_SKELETON_COUNT = 6;

export const CATEGORY_LABELS = {
  pageTitle: "Categories",
  pageEyebrow: "Browse",
  pageDescription:
    "Explore our curated product categories. Find exactly what you need across electronics, fashion, home, and more.",
  featuredTitle: "Featured Categories",
  featuredDescription:
    "Hand-picked collections showcasing our most popular and trending product lines.",
  allCategoriesTitle: "All Categories",
  allCategoriesDescription:
    "Browse the full range of categories available in our store.",
  productCount: (count: number) =>
    count === 1 ? "1 product" : `${count} products`,
  emptyTitle: "No categories available",
  emptyDescription:
    "We could not find any categories at the moment. Please check back soon.",
  errorTitle: "Unable to load categories",
  retry: "Try again",
  browseProducts: "Browse products",
  viewCategory: (name: string) => `View ${name}`,
} as const;
