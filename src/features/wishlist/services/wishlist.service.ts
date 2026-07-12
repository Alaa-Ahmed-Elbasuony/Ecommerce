import { wishlistRepository } from "@/features/wishlist/repository";
import { wishlistProductIdSchema } from "@/features/wishlist/schemas";
import type {
  Wishlist,
  WishlistToggleResult,
} from "@/features/wishlist/types";

export class WishlistService {
  constructor(
    private readonly repository = wishlistRepository,
  ) {}

  async getWishlist(): Promise<Wishlist> {
    return this.repository.getWishlist();
  }

  async addToWishlist(productId: string): Promise<void> {
    const validatedProductId = wishlistProductIdSchema.parse(productId);
    const isAlreadyWishlisted =
      await this.repository.isWishlisted(validatedProductId);

    if (isAlreadyWishlisted) {
      return;
    }

    await this.repository.addToWishlist(validatedProductId);
  }

  async removeFromWishlist(productId: string): Promise<void> {
    const validatedProductId = wishlistProductIdSchema.parse(productId);
    const isWishlisted = await this.repository.isWishlisted(validatedProductId);

    if (!isWishlisted) {
      return;
    }

    await this.repository.removeFromWishlist(validatedProductId);
  }

  async toggleWishlist(productId: string): Promise<WishlistToggleResult> {
    const validatedProductId = wishlistProductIdSchema.parse(productId);
    return this.repository.toggleWishlist(validatedProductId);
  }

  async isWishlisted(productId: string): Promise<boolean> {
    const validatedProductId = wishlistProductIdSchema.parse(productId);
    return this.repository.isWishlisted(validatedProductId);
  }

  async count(): Promise<number> {
    return this.repository.count();
  }
}

export const wishlistService = new WishlistService();
