# Frontend → Backend API Contracts

Contracts the frontend expects the backend to implement. Paths are relative to the API base URL.

**Base URL:** `{API_BASE_URL}` (frontend default: `http://localhost:4000/api`)

Set via `NEXT_PUBLIC_API_BASE_URL` (browser) and `API_BASE_URL` (server).

---

## Conventions

| Topic | Contract |
|--------|----------|
| Content-Type | `application/json` (except avatar upload: `multipart/form-data`) |
| Accept | `application/json` |
| Credentials | Cookies enabled (`withCredentials: true`) |
| Auth header | `Authorization: Bearer {accessToken}` |
| Success body | **Raw DTO** at response root (not wrapped in `{ data: ... }`) |
| Dates | ISO 8601 strings (`z.string().datetime()` where validated) |
| Currency | `"USD"` \| `"EUR"` \| `"GBP"` |

### Error response

```ts
{
  message: string
  code?: string
  details?: unknown // often field validation errors
}
```

| Status | Meaning |
|--------|---------|
| `401` | Unauthorized |
| `403` | Forbidden |
| `404` | Not found |
| `422` | Validation error |

On `401` (non-auth routes), the client calls `POST /auth/refresh`, retries once, then clears the session.

### Data sources

Most feature modules support `mock` (default) and `http` via env flags such as `NEXT_PUBLIC_CART_DATA_SOURCE=http`. **Auth is always HTTP** (no mock mode).

| Env flag | Feature |
|----------|---------|
| `NEXT_PUBLIC_PRODUCT_DATA_SOURCE` | Products |
| `NEXT_PUBLIC_CATEGORY_DATA_SOURCE` | Categories |
| `NEXT_PUBLIC_CART_DATA_SOURCE` | Cart |
| `NEXT_PUBLIC_CHECKOUT_DATA_SOURCE` | Checkout + payment/coupon |
| `NEXT_PUBLIC_ORDERS_DATA_SOURCE` | Orders |
| `NEXT_PUBLIC_PROFILE_DATA_SOURCE` | Profile |
| `NEXT_PUBLIC_ADDRESS_BOOK_DATA_SOURCE` | Address book |
| `NEXT_PUBLIC_WISHLIST_DATA_SOURCE` | Wishlist |
| `NEXT_PUBLIC_REVIEW_DATA_SOURCE` | Reviews |
| `NEXT_PUBLIC_RECENTLY_VIEWED_DATA_SOURCE` | Recently viewed |

### Suggested build order

1. Auth
2. Products + Categories
3. Cart
4. Checkout (`/checkout`, `/payment`, `/coupon`) + Orders
5. Profile + Addresses
6. Wishlist + Reviews + Recently Viewed

---

## Endpoint index

| # | Area | Paths |
|---|------|-------|
| 1 | [Auth](#1-auth) | `/auth/*` (7 routes) |
| 2 | [Products](#2-products) | `/products/*` (5 routes) |
| 3 | [Categories](#3-categories) | `/categories/*` (2 routes) |
| 4 | [Cart](#4-cart) | `/cart/*` (5 routes) |
| 5 | [Wishlist](#5-wishlist) | `/wishlist/*` (3 routes) |
| 6 | [Recently Viewed](#6-recently-viewed) | `/recently-viewed/*` (4 routes) |
| 7 | [Reviews](#7-reviews) | `/products/{id}/reviews`, `/reviews/{id}` (5 routes) |
| 8 | [Orders](#8-orders) | `/orders/*` (2 routes) |
| 9 | [Addresses](#9-addresses-address-book) | `/addresses/*` (5 routes) |
| 10 | [Checkout & Payment](#10-checkout--payment) | `/checkout/*`, `/payment`, `/coupon` (4 routes) |
| 11 | [Profile](#11-profile) | `/profile/*` (4 routes) |

---

## 1. Auth

Auth is always HTTP on the frontend (no mock mode).

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `POST` | `/auth/login` | Public | `LoginRequest` | `AuthSession` |
| `POST` | `/auth/register` | Public | `RegisterRequest` | `AuthSession` |
| `POST` | `/auth/forgot-password` | Public | `ForgotPasswordRequest` | `MessageResponse` |
| `POST` | `/auth/reset-password` | Public | `ResetPasswordRequest` | `MessageResponse` |
| `POST` | `/auth/refresh` | Public | `RefreshTokenRequest` | `RefreshTokenResponse` |
| `POST` | `/auth/logout` | Bearer | `{}` | empty / void |
| `GET` | `/auth/me` | Bearer | — | `AuthUser` |

```ts
type LoginRequest = {
  email: string
  password: string // 8–128 chars
}

type RegisterRequest = {
  name: string // 2–100 chars
  email: string
  password: string // 8–128 chars
  confirmPassword: string // must match password
}

type ForgotPasswordRequest = {
  email: string
}

type ResetPasswordRequest = {
  token: string
  password: string // 8–128 chars
  confirmPassword: string // must match password
}

type RefreshTokenRequest = {
  refreshToken?: string
}

type RefreshTokenResponse = {
  accessToken: string
  expiresIn: number // seconds
}

type MessageResponse = {
  message: string
}

type AuthUser = {
  id: string
  name: string
  email: string
}

type AuthSession = {
  accessToken: string
  refreshToken?: string
  expiresIn: number // seconds
  user: AuthUser
}
```

---

## 2. Products

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/products` | Public | Query (below) | `ProductListResponse` |
| `GET` | `/products/filters` | Public | — | `AvailableProductFilters` |
| `GET` | `/products/{slug}` | Public | — | `Product` |
| `GET` | `/products/{slug}/related` | Public | — | `{ items: Product[] }` |
| `GET` | `/products/{slug}/reviews-preview` | Public | — | `ReviewsPreview` |

### List query params

| Param | Type | Notes |
|-------|------|-------|
| `page` | number | default `1`, min `1` |
| `limit` | number | default `20`, min `1`, max `100` |
| `q` | string | search |
| `category` | string | slug/value |
| `brand` | string | |
| `minPrice` | number | must be ≤ `maxPrice` when both set |
| `maxPrice` | number | |
| `rating` | number | integer 1–5 |
| `availability` | string | `in-stock` \| `out-of-stock` \| `low-stock` \| `preorder` |
| `sort` | string | `newest` \| `price-asc` \| `price-desc` \| `rating-desc` \| `popular` |

```ts
type ProductImage = {
  url: string
  alt: string
  width: number
  height: number
}

type Product = {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  sku: string
  brand: string
  category: string
  images: ProductImage[]
  thumbnail: string
  currency: "USD" | "EUR" | "GBP"
  price: number
  compareAtPrice: number | null
  discountPercentage: number | null // 0–100
  stockStatus: "in_stock" | "low_stock" | "out_of_stock" | "preorder"
  stockQuantity: number
  averageRating: number // 0–5
  reviewCount: number
  specifications: { key: string; value: string }[]
  attributes: { key: string; label: string; value: string }[]
  variants: {
    id: string
    type: string
    label: string
    options: {
      id: string
      label: string
      value: string
      available: boolean
    }[]
  }[]
  tags: string[]
  createdAt: string // ISO datetime
}

type ProductListResponse = {
  items: Product[]
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

type FilterOption = {
  value: string
  label: string
  count: number
}

type AvailableProductFilters = {
  categories: FilterOption[]
  brands: FilterOption[]
  priceRange: { min: number; max: number }
  ratings: FilterOption[]
  availabilities: FilterOption[]
}

type ReviewsPreview = {
  averageRating: number // 0–5
  reviewCount: number
  items: {
    id: string
    authorName: string
    rating: number // 0–5
    title: string
    excerpt: string
    createdAt: string // ISO datetime
  }[]
}
```

---

## 3. Categories

| Method | Path | Auth | Response |
|--------|------|------|----------|
| `GET` | `/categories` | Public | `{ items: Category[]; totalItems: number }` |
| `GET` | `/categories/{slug}` | Public | `Category` |

```ts
type CategoryImage = {
  url: string
  alt: string
  width: number
  height: number
}

type Category = {
  id: string
  slug: string
  name: string
  description: string
  image: CategoryImage
  banner: CategoryImage | null
  icon: string
  parentId: string | null
  children: Category[] // nested tree
  productCount: number
  isFeatured: boolean
  createdAt: string // ISO datetime
  updatedAt: string // ISO datetime
}
```

---

## 4. Cart

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/cart` | Bearer* | — | `Cart` |
| `POST` | `/cart/items` | Bearer* | `AddCartItemRequest` | `Cart` |
| `PATCH` | `/cart/items/{itemId}` | Bearer* | `UpdateCartItemRequest` | `Cart` |
| `DELETE` | `/cart/items/{itemId}` | Bearer* | — | `Cart` |
| `DELETE` | `/cart` | Bearer* | — | `Cart` (cleared) |

\*Guest/auth cart strategy is backend-defined. Frontend tolerates `401`.

> **Coupon note:** Cart and checkout UIs apply coupons through the cart service. Coupon validation is defined at [`POST /coupon`](#103-apply-coupon). After a coupon is applied, subsequent `GET /cart` and `GET /checkout/summary` should reflect updated `discount`, `total`, and `coupon` on the `Cart` DTO. The HTTP cart client does not call `/coupon` yet — wire when moving off mock mode.

```ts
type AddCartItemRequest = {
  productId: string
  quantity?: number // integer ≥ 1, default 1
}

type UpdateCartItemRequest = {
  quantity: number // integer ≥ 1
}

type ApplyCouponRequest = {
  code: string // 3–32 chars, uppercased by client
}

type CartItem = {
  id: string
  productId: string
  productSlug: string
  sku: string
  title: string
  thumbnail: string
  quantity: number // integer ≥ 1
  unitPrice: number
  totalPrice: number
  stockStatus: "in_stock" | "low_stock" | "out_of_stock" | "preorder"
}

type CartCoupon = {
  code: string
  discountAmount: number
  discountType: "fixed" | "percentage"
} | null

type Cart = {
  id: string
  items: CartItem[]
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  currency: "USD" | "EUR" | "GBP"
  coupon: CartCoupon
  createdAt: string
  updatedAt: string
}
```

---

## 5. Wishlist

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/wishlist` | Bearer | — | `WishlistResponse` |
| `POST` | `/wishlist` | Bearer | `AddWishlistItemRequest` | void |
| `DELETE` | `/wishlist/{productId}` | Bearer | — | void |

Product details are loaded separately via the Products API.

```ts
type WishlistResponse = {
  items: { productId: string }[]
}

type AddWishlistItemRequest = {
  productId: string
}
```

---

## 6. Recently Viewed

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/recently-viewed` | Soft / optional | — | `RecentlyViewedResponse` |
| `POST` | `/recently-viewed` | Soft / optional | `TrackRequest` | `RecentlyViewedResponse` |
| `DELETE` | `/recently-viewed/{productId}` | Soft / optional | — | `RecentlyViewedResponse` |
| `DELETE` | `/recently-viewed` | Soft / optional | — | `RecentlyViewedResponse` |

```ts
type RecentlyViewedItem = {
  productId: string
  slug: string
  title: string
  thumbnail: string
  price: number
  currency: "USD" | "EUR" | "GBP"
  viewedAt: string // ISO datetime
}

type TrackRequest = {
  productId: string
  slug: string
  title: string
  thumbnail: string
  price: number
  currency: "USD" | "EUR" | "GBP"
}

type RecentlyViewedResponse = {
  items: RecentlyViewedItem[]
  total: number
}
```

---

## 7. Reviews

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/products/{productId}/reviews` | Public | Query: `page`, `limit` | `ReviewList` |
| `POST` | `/products/{productId}/reviews` | Bearer | `CreateReviewRequest` | `Review` |
| `GET` | `/products/{productId}/rating-summary` | Public | — | `RatingSummary` |
| `PATCH` | `/reviews/{reviewId}` | Bearer (owner) | `UpdateReviewRequest` | `Review` |
| `DELETE` | `/reviews/{reviewId}` | Bearer (owner) | — | void |

**List defaults:** `page` default `1`; `limit` default `5`, max `20`.

```ts
type CreateReviewRequest = {
  rating: number // integer 1–5
  title: string // 3–100 chars
  comment: string // 10–1000 chars
}

type UpdateReviewRequest = CreateReviewRequest

type Review = {
  id: string
  userId: string
  userName: string
  userAvatar: string | null
  rating: number // integer 1–5
  title: string // 3–100 chars
  comment: string // 10–1000 chars
  verifiedPurchase: boolean
  createdAt: string
  updatedAt: string
}

type ReviewList = {
  items: Review[]
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

type RatingSummary = {
  averageRating: number // 0–5
  totalReviews: number
  distribution: {
    "1": number
    "2": number
    "3": number
    "4": number
    "5": number
  }
}
```

---

## 8. Orders

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/orders` | Bearer | Query: `page`, `limit` | `OrderList` |
| `GET` | `/orders/{id}` | Bearer | — | `Order` |

**Order status:** `pending` \| `confirmed` \| `processing` \| `shipped` \| `delivered` \| `cancelled` \| `returned`

**List defaults:** `page` default `1`; `limit` default `10`, max `100`.

```ts
type OrderListItem = {
  id: string
  orderNumber: string
  status: OrderStatus
  createdAt: string
  updatedAt: string
  currency: "USD" | "EUR" | "GBP"
  total: number
  itemCount: number
  previewThumbnails: string[]
}

type OrderList = {
  items: OrderListItem[]
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

type CheckoutAddress = {
  firstName: string // 2–80 chars
  lastName: string // 2–80 chars
  email: string
  phone: string // 7–20 chars
  addressLine1: string // 3–120 chars
  addressLine2?: string // max 120 chars
  city: string // 2–80 chars
  state?: string // max 80 chars
  postalCode: string // 3–12 chars
  country: string // 2–80 chars
}

type Order = {
  id: string
  orderNumber: string
  status: OrderStatus
  createdAt: string
  updatedAt: string
  currency: "USD" | "EUR" | "GBP"
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
  items: {
    productId: string
    productSlug: string
    productName: string
    thumbnail: string
    sku: string
    quantity: number
    unitPrice: number
    totalPrice: number
  }[]
  shippingAddress: CheckoutAddress
  billingAddress: CheckoutAddress
  payment: {
    methodId: string
    methodLabel: string
    last4?: string
    brand?: string
    displayStatus: string
  }
  summary: {
    subtotal: number
    shipping: number
    tax: number
    discount: number
    total: number
    currency: "USD" | "EUR" | "GBP"
    itemCount: number
  }
  timeline: {
    status: OrderStatus
    label: string
    description: string
    occurredAt: string | null
    isComplete: boolean
    isCurrent: boolean
  }[]
}
```

---

## 9. Addresses (Address Book)

Different shape from checkout addresses (`street` / `building` vs `addressLine1` / `addressLine2`).

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/addresses` | Bearer | — | `{ addresses: Address[] }` |
| `POST` | `/addresses` | Bearer | `CreateAddress` | `Address` |
| `PATCH` | `/addresses/{id}` | Bearer | `UpdateAddress` | `Address` |
| `DELETE` | `/addresses/{id}` | Bearer | — | void |
| `PATCH` | `/addresses/{id}/default` | Bearer | `{ type: "shipping" \| "billing" }` | `Address` |

```ts
type Address = {
  id: string
  firstName: string // 2–50 chars
  lastName: string // 2–50 chars
  phone: string // 7–20 chars
  country: string // 2–80 chars
  state: string // 2–80 chars
  city: string // 2–80 chars
  street: string // 3–120 chars
  building: string // 1–80 chars
  apartment: string | null // max 80 chars
  postalCode: string // 3–20 chars
  label: "home" | "work" | "other"
  isDefaultShipping: boolean
  isDefaultBilling: boolean
}

type CreateAddress = {
  firstName: string
  lastName: string
  phone: string
  country: string
  state: string
  city: string
  street: string
  building: string
  apartment?: string
  postalCode: string
  label: "home" | "work" | "other"
  isDefaultShipping?: boolean
  isDefaultBilling?: boolean
}

type UpdateAddress = CreateAddress
```

---

## 10. Checkout & Payment

Frontend delivery/payment catalogs (not from API today):

- Delivery: `"standard"` \| `"express"`
- Payment: `"card"` \| `"paypal"` \| `"cod"`

### 10.1 Checkout summary

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/checkout/summary` | Bearer* | Query (below) | `CheckoutSummary` |

**Query params:** `deliveryMethodId`, `paymentMethodId`, `sameAsShipping` (from saved checkout form state).

### 10.2 Place order

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `POST` | `/checkout` | Bearer* | `CheckoutForm` | `PlaceOrderResult` |

**Checkout flow (HTTP mode):** when `paymentMethodId !== "cod"`, the client calls `POST /payment` first, then `POST /checkout` on success.

### 10.3 Process payment

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `POST` | `/payment` | Bearer* | `ProcessPaymentRequest` | `ProcessPaymentResult` |

Skipped when `paymentMethodId === "cod"`.

### 10.4 Apply coupon

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `POST` | `/coupon` | Bearer* | `ApplyCouponRequest` | `ApplyCouponResult` |

Coupon code: 3–32 chars (client uppercases). See [Cart coupon note](#4-cart).

```ts
type PaymentDetails = {
  cardholderName: string // required when paymentMethodId === "card"
  cardNumber: string
  expiry: string // MM/YY
  cvv: string
}

type CheckoutForm = {
  shippingAddress: CheckoutAddress
  billingAddress: CheckoutAddress
  sameAsShipping: boolean
  deliveryMethodId: string
  paymentMethodId: string
  paymentDetails: PaymentDetails // card fields validated when paymentMethodId === "card"
}

type CheckoutSummary = {
  items: {
    id: string
    productId: string
    title: string
    thumbnail: string
    quantity: number
    unitPrice: number
    totalPrice: number
    color?: string
    size?: string
  }[]
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  currency: "USD" | "EUR" | "GBP"
  deliveryMethodId: string
  paymentMethodId: string
}

type PlaceOrderResult = {
  orderId: string
  status: "placed"
  placedAt: string
  message: string
  estimatedDelivery?: string
}

type ProcessPaymentRequest = {
  paymentMethodId: string
  paymentDetails: PaymentDetails
  amount: number
  currency: string
}

type ProcessPaymentResult = {
  transactionId: string
  status: "authorized" | "pending"
  message: string
}

type ApplyCouponResult = {
  code: string
  discount: number
  message: string
}
```

---

## 11. Profile

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/profile` | Bearer | — | `Profile` |
| `PATCH` | `/profile` | Bearer | `UpdateProfile` | `Profile` |
| `PATCH` | `/profile/password` | Bearer | `ChangePasswordRequest` | void |
| `POST` | `/profile/avatar` | Bearer | `multipart/form-data` field `avatar` | `{ avatar: string }` (URL) |
| `DELETE` | `/profile/avatar` | Bearer | — | void |

```ts
type Profile = {
  id: string
  firstName: string // 2–50 chars
  lastName: string // 2–50 chars
  email: string
  phone: string // 7–20 chars
  avatar: string | null // URL
  dateOfBirth: string | null // YYYY-MM-DD
  gender: "male" | "female" | "other" | "prefer_not_to_say" | null
  createdAt: string
  updatedAt: string
}

type UpdateProfile = {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string | null
  gender: "male" | "female" | "other" | "prefer_not_to_say" | null
}

type ChangePasswordRequest = {
  currentPassword: string
  newPassword: string // 8–128 chars
}
```

---

## Out of scope (frontend-only today)

| Area | Notes |
|------|--------|
| About page | Mock CMS content only — no HTTP endpoints |
| Delivery / payment method catalogs | Hardcoded on frontend (`DELIVERY_METHODS`, `PAYMENT_METHODS`) |
| Real payment processor | Placeholder methods only; `/payment` is an architecture stub |

---

## Frontend source of truth

| Area | Paths |
|------|-------|
| Endpoint constants | `src/shared/api/endpoints/*.ts` |
| Error types | `src/shared/api/types/api.types.ts` |
| Domain DTOs / Zod | `src/features/*/schemas/*.ts`, `src/features/*/api/*-api.types.ts` |
| Auth types | `src/features/auth/types/auth.types.ts` |
| Payment / coupon client | `src/features/checkout/api/payment.api.ts` |
