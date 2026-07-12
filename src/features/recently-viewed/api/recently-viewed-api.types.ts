import type { CurrencyCode } from "@/features/products/types";

export type RecentlyViewedItemApiDto = {
  productId: string;
  slug: string;
  title: string;
  thumbnail: string;
  price: number;
  currency: CurrencyCode;
  viewedAt: string;
};

export type RecentlyViewedApiResponse = {
  items: RecentlyViewedItemApiDto[];
  total: number;
};

export type RecentlyViewedTrackRequestApiDto = {
  productId: string;
  slug: string;
  title: string;
  thumbnail: string;
  price: number;
  currency: CurrencyCode;
};
