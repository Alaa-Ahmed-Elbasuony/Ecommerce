import { HttpWishlistApi } from "@/features/wishlist/api/http-wishlist.api";
import {
  wishlistAddRequestSchema,
  wishlistApiResponseSchema,
} from "@/features/wishlist/schemas";
import type {
  Wishlist,
  WishlistToggleResult,
} from "@/features/wishlist/types";

export interface WishlistRepository {
  getWishlist(): Promise<Wishlist>;
  addToWishlist(productId: string): Promise<void>;
  removeFromWishlist(productId: string): Promise<void>;
  toggleWishlist(productId: string): Promise<WishlistToggleResult>;
  isWishlisted(productId: string): Promise<boolean>;
  count(): Promise<number>;
}

export class HttpWishlistRepository implements WishlistRepository {
  constructor(private readonly api: HttpWishlistApi = new HttpWishlistApi()) {}

  async getWishlist(): Promise<Wishlist> {
    const response = await this.api.getWishlist();
    const validated = wishlistApiResponseSchema.parse(response);

    return {
      items: validated.items.map((item) => ({
        productId: item.productId,
      })),
    };
  }

  async addToWishlist(productId: string): Promise<void> {
    const payload = wishlistAddRequestSchema.parse({ productId });
    await this.api.addToWishlist(payload);
  }

  async removeFromWishlist(productId: string): Promise<void> {
    await this.api.removeFromWishlist(productId);
  }

  async toggleWishlist(productId: string): Promise<WishlistToggleResult> {
    const isWishlisted = await this.isWishlisted(productId);

    if (isWishlisted) {
      await this.removeFromWishlist(productId);

      return {
        productId,
        isWishlisted: false,
      };
    }

    await this.addToWishlist(productId);

    return {
      productId,
      isWishlisted: true,
    };
  }

  async isWishlisted(productId: string): Promise<boolean> {
    const wishlist = await this.getWishlist();
    return wishlist.items.some((item) => item.productId === productId);
  }

  async count(): Promise<number> {
    const wishlist = await this.getWishlist();
    return wishlist.items.length;
  }
}
