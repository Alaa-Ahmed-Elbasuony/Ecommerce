import { MockWishlistRepository } from "@/features/wishlist/repository/mock-wishlist.repository";
import {
  HttpWishlistRepository,
  type WishlistRepository,
} from "@/features/wishlist/repository/wishlist.repository";

export type WishlistDataSource = "mock" | "http";

function resolveWishlistDataSource(): WishlistDataSource {
  const source = process.env.NEXT_PUBLIC_WISHLIST_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createWishlistRepository(): WishlistRepository {
  const dataSource = resolveWishlistDataSource();

  if (dataSource === "http") {
    return new HttpWishlistRepository();
  }

  return new MockWishlistRepository();
}

export const wishlistRepository = createWishlistRepository();
