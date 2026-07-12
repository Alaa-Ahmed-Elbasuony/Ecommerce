import type { CurrencyCode } from "@/features/products/types";

export type RecentlyViewedItem = {
  productId: string;
  slug: string;
  title: string;
  thumbnail: string;
  price: number;
  currency: CurrencyCode;
  viewedAt: string;
};

export type RecentlyViewedCollection = {
  items: RecentlyViewedItem[];
  total: number;
};

export type RecentlyViewedTrackInput = {
  productId: string;
  slug: string;
  title: string;
  thumbnail: string;
  price: number;
  currency: CurrencyCode;
};

export type RecentlyViewedMutationContext = {
  previousCollection: RecentlyViewedCollection | undefined;
};
