import { productService } from "@/features/products/services";
import type { Product } from "@/features/products/types";
import type { Wishlist } from "@/features/wishlist/types";

export async function resolveWishlistProducts(
  wishlist: Wishlist,
): Promise<Product[]> {
  const productIds = wishlist.items.map((item) => item.productId);

  if (productIds.length === 0) {
    return [];
  }

  return productService.getProductsByIds(productIds);
}
