import {
  CART_MOCK_COUPONS,
  CART_MOCK_NETWORK_DELAY_MS,
  CART_MOCK_STORAGE_KEY,
} from "@/features/cart/constants";
import type { CartRepository } from "@/features/cart/repository/cart.repository";
import type {
  AddCartItemInput,
  Cart,
  StoredCart,
  StoredCartItem,
  UpdateCartItemQuantityInput,
} from "@/features/cart/types";
import {
  buildCartFromStored,
  createCartItemId,
  createEmptyStoredCart,
} from "@/features/cart/utils/cart-calculations";
import { CartBusinessError } from "@/features/cart/utils/cart-errors";
import { productService } from "@/features/products/services/product.service";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function readStoredCart(): StoredCart {
  if (!isBrowserEnvironment()) {
    return createEmptyStoredCart();
  }

  try {
    const raw = window.localStorage.getItem(CART_MOCK_STORAGE_KEY);

    if (!raw) {
      return createEmptyStoredCart();
    }

    const parsed: unknown = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("id" in parsed) ||
      typeof parsed.id !== "string" ||
      !("items" in parsed) ||
      !Array.isArray(parsed.items)
    ) {
      return createEmptyStoredCart();
    }

    const items = parsed.items
      .filter(
        (item): item is StoredCartItem =>
          Boolean(item) &&
          typeof item === "object" &&
          "id" in item &&
          typeof item.id === "string" &&
          "productId" in item &&
          typeof item.productId === "string" &&
          "quantity" in item &&
          typeof item.quantity === "number",
      )
      .map((item) => ({
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
      }));

    return {
      id: parsed.id,
      items,
      couponCode:
        "couponCode" in parsed && typeof parsed.couponCode === "string"
          ? parsed.couponCode
          : null,
      createdAt:
        "createdAt" in parsed && typeof parsed.createdAt === "string"
          ? parsed.createdAt
          : new Date().toISOString(),
      updatedAt:
        "updatedAt" in parsed && typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return createEmptyStoredCart();
  }
}

function writeStoredCart(stored: StoredCart): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(CART_MOCK_STORAGE_KEY, JSON.stringify(stored));
}

async function buildCart(stored: StoredCart): Promise<Cart> {
  const productIds = stored.items.map((item) => item.productId);
  const products = await productService.getProductsByIds(productIds);
  return buildCartFromStored(stored, products);
}

export class MockCartRepository implements CartRepository {
  private stored: StoredCart = createEmptyStoredCart();

  constructor() {
    this.stored = readStoredCart();
  }

  private touchStored(nextItems: StoredCartItem[], couponCode?: string | null) {
    this.stored = {
      ...this.stored,
      items: nextItems,
      couponCode: couponCode ?? this.stored.couponCode,
      updatedAt: new Date().toISOString(),
    };
    writeStoredCart(this.stored);
  }

  async getCart(): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();
    return buildCart(this.stored);
  }

  async addItem(input: AddCartItemInput): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();

    const quantity = input.quantity ?? 1;
    const existing = this.stored.items.find(
      (item) => item.productId === input.productId,
    );

    const nextItems = existing
      ? this.stored.items.map((item) =>
          item.productId === input.productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      : [
          ...this.stored.items,
          {
            id: createCartItemId(input.productId),
            productId: input.productId,
            quantity,
          },
        ];

    this.touchStored(nextItems);
    return buildCart(this.stored);
  }

  async removeItem(itemId: string): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();
    const nextItems = this.stored.items.filter((item) => item.id !== itemId);
    this.touchStored(nextItems);
    return buildCart(this.stored);
  }

  async updateQuantity(input: UpdateCartItemQuantityInput): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();

    const nextItems = this.stored.items.map((item) =>
      item.id === input.itemId
        ? { ...item, quantity: input.quantity }
        : item,
    );

    this.touchStored(nextItems);
    return buildCart(this.stored);
  }

  async clearCart(): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = {
      ...readStoredCart(),
      items: [],
      couponCode: null,
      updatedAt: new Date().toISOString(),
    };
    writeStoredCart(this.stored);
    return buildCart(this.stored);
  }

  async applyCoupon(code: string): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();

    const normalizedCode = code.toUpperCase();

    if (!(normalizedCode in CART_MOCK_COUPONS)) {
      throw new CartBusinessError(
        "invalid_coupon",
        "This coupon code is not valid.",
      );
    }

    if (this.stored.couponCode === normalizedCode) {
      throw new CartBusinessError(
        "invalid_coupon",
        "This coupon is already applied.",
      );
    }

    this.touchStored(this.stored.items, normalizedCode);
    return buildCart(this.stored);
  }

  async removeCoupon(): Promise<Cart> {
    await mockNetworkDelay(CART_MOCK_NETWORK_DELAY_MS);
    this.stored = readStoredCart();
    this.touchStored(this.stored.items, null);
    return buildCart(this.stored);
  }
}
