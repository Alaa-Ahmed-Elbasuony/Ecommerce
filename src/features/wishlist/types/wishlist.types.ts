export type WishlistItem = {
  productId: string;
};

export type Wishlist = {
  items: WishlistItem[];
};

export type WishlistToggleResult = {
  productId: string;
  isWishlisted: boolean;
};

export type WishlistMutationContext = {
  previousWishlist: Wishlist | undefined;
};
