import { CART_QUANTITY_RULES } from "@/features/cart/constants";
import { cartRepository } from "@/features/cart/repository";
import {
  cartAddItemRequestSchema,
  cartApplyCouponRequestSchema,
  cartCouponCodeSchema,
  cartItemIdSchema,
  cartProductIdSchema,
} from "@/features/cart/schemas";
import type {
  AddCartItemInput,
  Cart,
  ShippingEstimate,
  StoredCartItem,
  UpdateCartItemQuantityInput,
} from "@/features/cart/types";
import {
  createShippingEstimate,
  getMaxAllowedQuantity,
  mergeStoredCartItems,
  normalizeQuantity,
} from "@/features/cart/utils/cart-calculations";
import { CartBusinessError } from "@/features/cart/utils/cart-errors";
import { paymentApi } from "@/features/checkout/api/payment.api";
import { productService } from "@/features/products/services/product.service";

export class CartService {
  constructor(
    private readonly repository = cartRepository,
  ) {}

  async getCart(): Promise<Cart> {
    return this.repository.getCart();
  }

  async addItem(input: AddCartItemInput): Promise<Cart> {
    const validated = cartAddItemRequestSchema.parse(input);
    const product = await this.getProductOrThrow(validated.productId);
    const quantity = normalizeQuantity(validated.quantity);

    this.assertQuantityRules(quantity);
    this.assertStockAvailable(product.stockStatus, product.stockQuantity, quantity);

    return this.repository.addItem({
      productId: validated.productId,
      quantity,
    });
  }

  async removeItem(itemId: string): Promise<Cart> {
    const validatedItemId = cartItemIdSchema.parse(itemId);
    const cart = await this.repository.getCart();
    const item = cart.items.find((entry) => entry.id === validatedItemId);

    if (!item) {
      throw new CartBusinessError("item_not_found", "This cart item no longer exists.");
    }

    return this.repository.removeItem(validatedItemId);
  }

  async updateQuantity(input: UpdateCartItemQuantityInput): Promise<Cart> {
    const validatedItemId = cartItemIdSchema.parse(input.itemId);
    const quantity = normalizeQuantity(input.quantity);

    this.assertQuantityRules(quantity);

    const cart = await this.repository.getCart();
    const item = cart.items.find((entry) => entry.id === validatedItemId);

    if (!item) {
      throw new CartBusinessError("item_not_found", "This cart item no longer exists.");
    }

    const product = await this.getProductOrThrow(item.productId);
    this.assertStockAvailable(product.stockStatus, product.stockQuantity, quantity);

    if (quantity < CART_QUANTITY_RULES.min) {
      return this.repository.removeItem(validatedItemId);
    }

    return this.repository.updateQuantity({
      itemId: validatedItemId,
      quantity,
    });
  }

  async clearCart(): Promise<Cart> {
    return this.repository.clearCart();
  }

  async applyCoupon(code: string): Promise<Cart> {
    const validated = cartApplyCouponRequestSchema.parse({ code });
    const cart = await this.repository.getCart();

    if (cart.coupon?.code === validated.code) {
      throw new CartBusinessError(
        "invalid_coupon",
        "This coupon is already applied.",
      );
    }

    await paymentApi.applyCoupon({
      code: validated.code,
      subtotal: cart.subtotal,
    });

    return this.repository.applyCoupon(validated.code);
  }

  async removeCoupon(): Promise<Cart> {
    return this.repository.removeCoupon();
  }

  async estimateShipping(cart?: Cart): Promise<ShippingEstimate> {
    const resolvedCart = cart ?? (await this.repository.getCart());
    return createShippingEstimate(resolvedCart);
  }

  /**
   * Future authenticated flow: merge guest cart into the user cart after login.
   * Policy belongs in the service layer; transport belongs in repository implementations.
   */
  async mergeGuestCartAfterLogin(
    guestItems: StoredCartItem[],
  ): Promise<Cart> {
    const currentCart = await this.repository.getCart();
    const mergedItems = mergeStoredCartItems(
      currentCart.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
      })),
      guestItems,
    );

    await this.repository.clearCart();

    let nextCart = await this.repository.getCart();

    for (const item of mergedItems) {
      nextCart = await this.repository.addItem({
        productId: item.productId,
        quantity: item.quantity,
      });
    }

    return nextCart;
  }

  private async getProductOrThrow(productId: string) {
    const validatedProductId = cartProductIdSchema.parse(productId);
    const products = await productService.getProductsByIds([validatedProductId]);
    const product = products[0];

    if (!product) {
      throw new CartBusinessError(
        "item_not_found",
        "This product is no longer available.",
      );
    }

    return product;
  }

  private assertQuantityRules(quantity: number) {
    if (quantity < CART_QUANTITY_RULES.min) {
      throw new CartBusinessError(
        "invalid_quantity",
        `Minimum quantity is ${CART_QUANTITY_RULES.min}.`,
      );
    }

    if (quantity > CART_QUANTITY_RULES.max) {
      throw new CartBusinessError(
        "invalid_quantity",
        `Maximum quantity is ${CART_QUANTITY_RULES.max}.`,
      );
    }

    if (quantity % CART_QUANTITY_RULES.step !== 0) {
      throw new CartBusinessError(
        "invalid_quantity",
        `Quantity must be in steps of ${CART_QUANTITY_RULES.step}.`,
      );
    }
  }

  private assertStockAvailable(
    stockStatus: Cart["items"][number]["stockStatus"],
    stockQuantity: number,
    requestedQuantity: number,
  ) {
    if (stockStatus === "out_of_stock") {
      throw new CartBusinessError(
        "stock_unavailable",
        "This product is currently out of stock.",
      );
    }

    const maxAllowed = getMaxAllowedQuantity(stockStatus, stockQuantity);

    if (requestedQuantity > maxAllowed) {
      throw new CartBusinessError(
        "stock_unavailable",
        `Only ${maxAllowed} item${maxAllowed === 1 ? "" : "s"} available.`,
      );
    }
  }

  validateCouponCode(code: string) {
    return cartCouponCodeSchema.parse(code);
  }
}

export const cartService = new CartService();
