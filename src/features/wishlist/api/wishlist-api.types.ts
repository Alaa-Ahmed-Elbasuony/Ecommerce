export type WishlistItemApiDto = {
  productId: string;
};

export type WishlistApiResponse = {
  items: WishlistItemApiDto[];
};

export type WishlistAddRequestApiDto = {
  productId: string;
};
