import { HttpCartApi } from "@/features/cart/api/http-cart.api";
import {
  cartAddItemRequestSchema,
  cartApiResponseSchema,
  cartUpdateItemRequestSchema,
} from "@/features/cart/schemas";
import type { AddCartItemInput, Cart, UpdateCartItemQuantityInput } from "@/features/cart/types";

export interface CartRepository {
  getCart(): Promise<Cart>;
  addItem(input: AddCartItemInput): Promise<Cart>;
  removeItem(itemId: string): Promise<Cart>;
  updateQuantity(input: UpdateCartItemQuantityInput): Promise<Cart>;
  clearCart(): Promise<Cart>;
  applyCoupon(code: string): Promise<Cart>;
  removeCoupon(): Promise<Cart>;
}

function mapCartResponse(validated: ReturnType<typeof cartApiResponseSchema.parse>): Cart {
  return {
    id: validated.id,
    items: validated.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      productSlug: item.productSlug ?? item.productId,
      sku: item.sku,
      title: item.title,
      thumbnail: item.thumbnail,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice,
      stockStatus: item.stockStatus,
    })),
    subtotal: validated.subtotal,
    discount: validated.discount,
    shipping: validated.shipping,
    tax: validated.tax,
    total: validated.total,
    currency: validated.currency,
    coupon: validated.coupon,
    createdAt: validated.createdAt,
    updatedAt: validated.updatedAt,
  };
}

export class HttpCartRepository implements CartRepository {
  constructor(private readonly api: HttpCartApi = new HttpCartApi()) {}

  async getCart(): Promise<Cart> {
    const response = await this.api.getCart();
    return mapCartResponse(cartApiResponseSchema.parse(response));
  }

  async addItem(input: AddCartItemInput): Promise<Cart> {
    const payload = cartAddItemRequestSchema.parse(input);
    const response = await this.api.addItem(payload);
    return mapCartResponse(cartApiResponseSchema.parse(response));
  }

  async removeItem(itemId: string): Promise<Cart> {
    const response = await this.api.removeItem(itemId);
    return mapCartResponse(cartApiResponseSchema.parse(response));
  }

  async updateQuantity(input: UpdateCartItemQuantityInput): Promise<Cart> {
    const payload = cartUpdateItemRequestSchema.parse({
      quantity: input.quantity,
    });
    const response = await this.api.updateItem(input.itemId, payload);
    return mapCartResponse(cartApiResponseSchema.parse(response));
  }

  async clearCart(): Promise<Cart> {
    const response = await this.api.clearCart();
    return mapCartResponse(cartApiResponseSchema.parse(response));
  }

  async applyCoupon(code: string): Promise<Cart> {
    // Backend already applied the coupon via POST /coupon in CartService.
    void code;
    return this.getCart();
  }

  async removeCoupon(): Promise<Cart> {
    // Coupon removal is not yet defined on the HTTP cart contract.
    // Refetch so the client stays aligned with the server cart.
    return this.getCart();
  }
}
