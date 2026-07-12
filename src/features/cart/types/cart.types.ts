import type { CurrencyCode, StockStatus } from "@/features/products/types";

export type CartCoupon = {
  code: string;
  discountAmount: number;
  discountType: "fixed" | "percentage";
} | null;

export type CartItem = {
  id: string;
  productId: string;
  productSlug: string;
  sku: string;
  title: string;
  thumbnail: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  stockStatus: StockStatus;
  color?: string;
  size?: string;
};

export type Cart = {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  coupon: CartCoupon;
  createdAt: string;
  updatedAt: string;
};

export type AddCartItemInput = {
  productId: string;
  quantity?: number;
};

export type UpdateCartItemQuantityInput = {
  itemId: string;
  quantity: number;
};

export type CartMutationContext = {
  previousCart: Cart | undefined;
};

export type ShippingEstimate = {
  amount: number;
  currency: CurrencyCode;
  estimatedDeliveryDays: number;
  methodId: string;
};

export type StoredCartItem = {
  id: string;
  productId: string;
  quantity: number;
};

export type StoredCart = {
  id: string;
  items: StoredCartItem[];
  couponCode: string | null;
  createdAt: string;
  updatedAt: string;
};
