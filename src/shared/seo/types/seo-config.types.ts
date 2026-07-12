export type SeoLocale = "en";

export type SeoIndexingPolicy = "index" | "noindex";

export type SeoRouteVisibility = "public" | "private" | "transactional";

export type SeoSiteConfig = {
  name: string;
  description: string;
  locale: SeoLocale;
  siteUrl: string;
  defaultOgImage: string | null;
  twitterHandle: string | null;
  applicationName: string;
};

export type SeoOrganizationConfig = {
  name: string;
  url: string;
  logo: string | null;
  sameAs: string[];
  contactEmail: string | null;
};

export type SeoRouteDefinition = {
  path: string;
  visibility: SeoRouteVisibility;
  indexing: SeoIndexingPolicy;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  includeInSitemap: boolean;
};

export type SeoPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  indexing?: SeoIndexingPolicy;
  openGraphType?: "website" | "article";
  images?: Array<{ url: string; alt?: string; width?: number; height?: number }>;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  category?: string;
  other?: Record<string, string>;
};

export type SeoProductMetadataInput = {
  product: import("@/features/products/types").Product;
  reviewsPreview?: import("@/features/products/types").ProductReviewsPreview;
};

export type SeoCategoryMetadataInput = {
  params: import("@/features/products/types/product-search.types").ProductSearchParams;
};
