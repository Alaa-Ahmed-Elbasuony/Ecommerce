import type { QueryClient } from "@tanstack/react-query";

import { CART_QUERY_KEYS } from "@/features/cart/constants";
import type { Cart, CartItem } from "@/features/cart/types";
import {
  buildCartItemFromProduct,
  createCartItemId,
} from "@/features/cart/utils/cart-calculations";
import type { Product } from "@/features/products/types";

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getCartItemCount(cart: Cart | undefined): number {
  return cart?.items.reduce((count, item) => count + item.quantity, 0) ?? 0;
}

export function getCartSnapshot(queryClient: QueryClient): Cart | undefined {
  return queryClient.getQueryData<Cart>(CART_QUERY_KEYS.detail());
}

export function setCartSnapshot(queryClient: QueryClient, cart: Cart): void {
  queryClient.setQueryData(CART_QUERY_KEYS.detail(), cart);
}

export async function cancelCartQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({ queryKey: CART_QUERY_KEYS.all });
}

function recalculateCartTotals(cart: Cart): Cart {
  const subtotal = roundCurrency(
    cart.items.reduce((sum, item) => sum + item.totalPrice, 0),
  );
  const discount = cart.discount;
  const discountedSubtotal = Math.max(subtotal - discount, 0);
  const shipping =
    discountedSubtotal >= 75 ? 0 : cart.shipping > 0 ? cart.shipping : 9.99;
  const tax = roundCurrency(discountedSubtotal * 0.08);
  const total = roundCurrency(discountedSubtotal + shipping + tax);

  return {
    ...cart,
    subtotal,
    shipping,
    tax,
    total,
    updatedAt: new Date().toISOString(),
  };
}

export function createOptimisticCartItem(
  product: Product,
  quantity: number,
  existingItem?: CartItem,
): CartItem {
  if (existingItem) {
    const nextQuantity = existingItem.quantity + quantity;

    return {
      ...existingItem,
      quantity: nextQuantity,
      totalPrice: roundCurrency(existingItem.unitPrice * nextQuantity),
    };
  }

  return buildCartItemFromProduct(product, quantity, createCartItemId(product.id));
}

export function createCartWithItemAdded(
  cart: Cart | undefined,
  product: Product,
  quantity: number,
): Cart {
  const now = new Date().toISOString();
  const baseCart: Cart = cart ?? {
    id: "cart-optimistic",
    items: [],
    subtotal: 0,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 0,
    currency: product.currency,
    coupon: null,
    createdAt: now,
    updatedAt: now,
  };

  const existingItem = baseCart.items.find(
    (item) => item.productId === product.id,
  );
  const nextItems = existingItem
    ? baseCart.items.map((item) =>
        item.productId === product.id
          ? createOptimisticCartItem(product, quantity, item)
          : item,
      )
    : [...baseCart.items, createOptimisticCartItem(product, quantity)];

  return recalculateCartTotals({
    ...baseCart,
    items: nextItems,
    currency: product.currency,
  });
}

export function createCartWithItemRemoved(
  cart: Cart | undefined,
  itemId: string,
): Cart {
  if (!cart) {
    return {
      id: "cart-empty",
      items: [],
      subtotal: 0,
      discount: 0,
      shipping: 0,
      tax: 0,
      total: 0,
      currency: "USD",
      coupon: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  return recalculateCartTotals({
    ...cart,
    items: cart.items.filter((item) => item.id !== itemId),
  });
}

export function createCartWithQuantityUpdated(
  cart: Cart | undefined,
  itemId: string,
  quantity: number,
): Cart {
  if (!cart) {
    return {
      id: "cart-empty",
      items: [],
      subtotal: 0,
      discount: 0,
      shipping: 0,
      tax: 0,
      total: 0,
      currency: "USD",
      coupon: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  return recalculateCartTotals({
    ...cart,
    items: cart.items.map((item) =>
      item.id === itemId
        ? {
            ...item,
            quantity,
            totalPrice: roundCurrency(item.unitPrice * quantity),
          }
        : item,
    ),
  });
}

export function createEmptyCart(cart: Cart | undefined): Cart {
  const now = new Date().toISOString();

  return {
    id: cart?.id ?? "cart-empty",
    items: [],
    subtotal: 0,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 0,
    currency: cart?.currency ?? "USD",
    coupon: null,
    createdAt: cart?.createdAt ?? now,
    updatedAt: now,
  };
}
