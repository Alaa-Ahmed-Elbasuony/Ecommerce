import {
  CART_MOCK_COUPONS,
  CART_MOCK_DEFAULT_SHIPPING,
  CART_MOCK_FREE_SHIPPING_THRESHOLD,
  CART_MOCK_TAX_RATE,
  CART_QUANTITY_RULES,
} from "@/features/cart/constants";
import type {
  Cart,
  CartCoupon,
  CartItem,
  ShippingEstimate,
  StoredCart,
  StoredCartItem,
} from "@/features/cart/types";
import type { Product, StockStatus } from "@/features/products/types";

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function createCartItemId(productId: string): string {
  return `cart-item-${productId}`;
}

export function buildCartItemFromProduct(
  product: Product,
  quantity: number,
  itemId?: string,
): CartItem {
  const colorVariant = product.variants.find((variant) => variant.type === "color");
  const sizeVariant = product.variants.find((variant) => variant.type === "size");
  const defaultColor = colorVariant?.options.find((option) => option.available)?.label;
  const defaultSize = sizeVariant?.options.find((option) => option.available)?.label;

  return {
    id: itemId ?? createCartItemId(product.id),
    productId: product.id,
    productSlug: product.slug,
    sku: product.sku,
    title: product.title,
    thumbnail: product.thumbnail,
    quantity,
    unitPrice: product.price,
    totalPrice: roundCurrency(product.price * quantity),
    stockStatus: product.stockStatus,
    color: defaultColor,
    size: defaultSize,
  };
}

export function resolveCouponDiscount(
  subtotal: number,
  couponCode: string | null,
): { discount: number; coupon: CartCoupon } {
  if (!couponCode) {
    return { discount: 0, coupon: null };
  }

  const normalizedCode = couponCode.toUpperCase();
  const couponConfig =
    CART_MOCK_COUPONS[normalizedCode as keyof typeof CART_MOCK_COUPONS];

  if (!couponConfig) {
    return { discount: 0, coupon: null };
  }

  const discount =
    couponConfig.discountType === "percentage"
      ? roundCurrency(subtotal * (couponConfig.discountAmount / 100))
      : roundCurrency(Math.min(couponConfig.discountAmount, subtotal));

  return {
    discount,
    coupon: {
      code: normalizedCode,
      discountAmount: couponConfig.discountAmount,
      discountType: couponConfig.discountType,
    },
  };
}

export function calculateShippingAmount(subtotal: number): number {
  if (subtotal >= CART_MOCK_FREE_SHIPPING_THRESHOLD) {
    return 0;
  }

  return CART_MOCK_DEFAULT_SHIPPING;
}

export function buildCartFromStored(
  stored: StoredCart,
  products: Product[],
): Cart {
  const productMap = new Map(products.map((product) => [product.id, product]));
  const items: CartItem[] = [];

  for (const storedItem of stored.items) {
    const product = productMap.get(storedItem.productId);

    if (!product) {
      continue;
    }

    items.push(
      buildCartItemFromProduct(product, storedItem.quantity, storedItem.id),
    );
  }

  const currency = items[0]?.unitPrice
    ? (products.find((product) => product.id === items[0]?.productId)
        ?.currency ?? "USD")
    : "USD";

  const subtotal = roundCurrency(
    items.reduce((sum, item) => sum + item.totalPrice, 0),
  );
  const { discount, coupon } = resolveCouponDiscount(
    subtotal,
    stored.couponCode,
  );
  const discountedSubtotal = Math.max(subtotal - discount, 0);
  const shipping = calculateShippingAmount(discountedSubtotal);
  const tax = roundCurrency(discountedSubtotal * CART_MOCK_TAX_RATE);
  const total = roundCurrency(discountedSubtotal + shipping + tax);

  return {
    id: stored.id,
    items,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    currency,
    coupon,
    createdAt: stored.createdAt,
    updatedAt: stored.updatedAt,
  };
}

export function createEmptyStoredCart(): StoredCart {
  const now = new Date().toISOString();

  return {
    id: `cart-${crypto.randomUUID()}`,
    items: [],
    couponCode: null,
    createdAt: now,
    updatedAt: now,
  };
}

export function getCartItemCount(cart: Cart | undefined): number {
  return cart?.items.reduce((count, item) => count + item.quantity, 0) ?? 0;
}

export function getMaxAllowedQuantity(
  stockStatus: StockStatus,
  stockQuantity: number,
): number {
  if (stockStatus === "out_of_stock") {
    return 0;
  }

  if (stockStatus === "preorder") {
    return CART_QUANTITY_RULES.max;
  }

  return Math.min(CART_QUANTITY_RULES.max, stockQuantity);
}

export function normalizeQuantity(quantity: number): number {
  const stepped =
    Math.round(quantity / CART_QUANTITY_RULES.step) * CART_QUANTITY_RULES.step;

  return Math.max(CART_QUANTITY_RULES.min, stepped);
}

export function createShippingEstimate(
  cart: Cart,
  methodId = "standard",
): ShippingEstimate {
  return {
    amount: cart.shipping,
    currency: cart.currency,
    estimatedDeliveryDays: methodId === "express" ? 2 : 5,
    methodId,
  };
}

export function mergeStoredCartItems(
  currentItems: StoredCartItem[],
  incomingItems: StoredCartItem[],
): StoredCartItem[] {
  const merged = new Map(currentItems.map((item) => [item.productId, item]));

  for (const incomingItem of incomingItems) {
    const existing = merged.get(incomingItem.productId);

    if (existing) {
      merged.set(incomingItem.productId, {
        ...existing,
        quantity: existing.quantity + incomingItem.quantity,
      });
      continue;
    }

    merged.set(incomingItem.productId, incomingItem);
  }

  return Array.from(merged.values());
}

export function findCartItemByProductId(
  cart: Cart | undefined,
  productId: string,
): CartItem | undefined {
  return cart?.items.find((item) => item.productId === productId);
}
