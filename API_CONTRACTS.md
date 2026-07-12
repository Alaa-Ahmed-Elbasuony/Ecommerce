# Frontend → Backend API Contracts

Contracts the frontend expects the backend to implement. Paths are relative to the API base URL.

**Base URL:** `{API_BASE_URL}` (frontend default: `http://localhost:4000/api`)

---

## Conventions

| Topic | Contract |
|--------|----------|
| Content-Type | `application/json` (except avatar upload: `multipart/form-data`) |
| Accept | `application/json` |
| Credentials | Cookies enabled (`withCredentials: true`) |
| Auth header | `Authorization: Bearer {accessToken}` |
| Success body | **Raw DTO** at response root (not wrapped in `{ data: ... }`) |
| Dates | ISO 8601 strings |
| Currency | `"USD"` \| `"EUR"` \| `"GBP"` |

### Error response

```ts
{
  message: string
  code?: string
  details?: Record<string, string | string[]> // field validation errors
}
```

| Status | Meaning |
|--------|---------|
| `401` | Unauthorized |
| `403` | Forbidden |
| `404` | Not found |
| `422` | Validation error |

On `401` (non-auth routes), the client calls `POST /auth/refresh`, retries once, then clears the session.

### Suggested build order

1. Auth
2. Products + Categories
3. Cart (+ coupon)
4. Checkout + Orders
5. Profile + Addresses
6. Wishlist + Reviews + Recently Viewed

---

## 1. Auth

Auth is always HTTP on the frontend (no mock mode).

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `POST` | `/auth/login` | Public | `LoginRequest` | `AuthSession` |
| `POST` | `/auth/register` | Public | `RegisterRequest` | `AuthSession` |
| `POST` | `/auth/forgot-password` | Public | `{ email }` | `{ message }` |
| `POST` | `/auth/reset-password` | Public | `ResetPasswordRequest` | `{ message }` |
| `POST` | `/auth/refresh` | Public | `{ refreshToken? }` or `{}` | `{ accessToken, expiresIn }` |
| `POST` | `/auth/logout` | Bearer | `{}` | empty / void |
| `GET` | `/auth/me` | Bearer | — | `{ id, name, email }` |

```ts
type LoginRequest = {
  email: string
  password: string // 8–128 chars
}

type RegisterRequest = {
  name: string // 2–100 chars
  email: string
  password: string
  confirmPassword: string // must match password
}

type ResetPasswordRequest = {
  token: string
  password: string
  confirmPassword: string
}

type AuthSession = {
  accessToken: string
  refreshToken?: string
  expiresIn: number // seconds
  user: {
    id: string
    name: string
    email: string
  }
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
| `page` | number | required |
| `limit` | number | required |
| `q` | string | search |
| `category` | string | slug/value |
| `brand` | string | |
| `minPrice` | number | |
| `maxPrice` | number | |
| `rating` | number | 1–5 |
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
  discountPercentage: number | null
  stockStatus: "in_stock" | "low_stock" | "out_of_stock" | "preorder"
  stockQuantity: number
  averageRating: number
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
  createdAt: string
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
  averageRating: number
  reviewCount: number
  items: {
    id: string
    authorName: string
    rating: number
    title: string
    excerpt: string
    createdAt: string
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
| `POST` | `/cart/items` | Bearer* | `{ productId: string; quantity?: number }` | `Cart` |
| `PATCH` | `/cart/items/{itemId}` | Bearer* | `{ quantity: number }` | `Cart` |
| `DELETE` | `/cart/items/{itemId}` | Bearer* | — | `Cart` |
| `DELETE` | `/cart` | Bearer* | — | `Cart` (cleared) |
| `POST` | `/cart/coupon` | Bearer* | `{ code: string }` | `Cart` |

\*Guest/auth cart strategy is backend-defined. Frontend tolerates `401`.

> **Note:** Apply-coupon UI exists on the frontend. Prefer `POST /cart/coupon` with body `{ code }` (3–32 chars, uppercased). This route is not wired in the HTTP client yet; please implement it.

```ts
type CartItem = {
  id: string
  productId: string
  productSlug: string
  sku: string
  title: string
  thumbnail: string
  quantity: number // integer >= 1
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
| `GET` | `/wishlist` | Bearer | — | `{ items: { productId: string }[] }` |
| `POST` | `/wishlist` | Bearer | `{ productId: string }` | void |
| `DELETE` | `/wishlist/{productId}` | Bearer | — | void |

Product details are loaded separately via the Products API.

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
  viewedAt: string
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
| `GET` | `/products/{productId}/reviews` | Public | Query: `page`, `limit` (default 5, max 20) | `ReviewList` |
| `POST` | `/products/{productId}/reviews` | Bearer | `{ rating, title, comment }` | `Review` |
| `GET` | `/products/{productId}/rating-summary` | Public | — | `RatingSummary` |
| `PATCH` | `/reviews/{reviewId}` | Bearer (owner) | `{ rating, title, comment }` | `Review` |
| `DELETE` | `/reviews/{reviewId}` | Bearer (owner) | — | void |

```ts
type Review = {
  id: string
  userId: string
  userName: string
  userAvatar: string | null
  rating: number // 1–5 integer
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
| `GET` | `/orders` | Bearer | Query: `page` (default 1), `limit` (1–100, default 10) | `OrderList` |
| `GET` | `/orders/{id}` | Bearer | — | `Order` |

**Order status:** `pending` \| `confirmed` \| `processing` \| `shipped` \| `delivered` \| `cancelled` \| `returned`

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

type OrderAddress = {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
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
  shippingAddress: OrderAddress
  billingAddress: OrderAddress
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
  firstName: string
  lastName: string
  phone: string
  country: string
  state: string
  city: string
  street: string
  building: string
  apartment: string | null
  postalCode: string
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

## 10. Checkout

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/checkout/summary` | Bearer* | Query: `deliveryMethodId`, `paymentMethodId`, `sameAsShipping` | `CheckoutSummary` |
| `POST` | `/checkout` | Bearer* | `CheckoutForm` | `PlaceOrderResult` |

Frontend delivery/payment catalogs (not from API today):

- Delivery: `"standard"` \| `"express"`
- Payment: `"card"` \| `"paypal"` \| `"cod"`

```ts
type CheckoutAddress = {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

type CheckoutForm = {
  shippingAddress: CheckoutAddress
  billingAddress: CheckoutAddress
  sameAsShipping: boolean
  deliveryMethodId: string
  paymentMethodId: string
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
}
```

---

## 11. Profile

| Method | Path | Auth | Request | Response |
|--------|------|------|---------|----------|
| `GET` | `/profile` | Bearer | — | `Profile` |
| `PATCH` | `/profile` | Bearer | `UpdateProfile` | `Profile` |
| `PATCH` | `/profile/password` | Bearer | `{ currentPassword, newPassword }` | void |
| `POST` | `/profile/avatar` | Bearer | `multipart/form-data` field `avatar` | `{ avatar: string }` (URL) |
| `DELETE` | `/profile/avatar` | Bearer | — | void |

```ts
type Profile = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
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
```

---

## Out of scope (frontend-only today)

| Area | Notes |
|------|--------|
| About page | Mock CMS content only — no HTTP endpoints |
| Delivery / payment method catalogs | Hardcoded on frontend |
| Real payment processor | Placeholder methods only |

---

## Frontend source of truth

| Area | Paths |
|------|-------|
| Endpoint constants | `src/shared/api/endpoints/*.ts` |
| Error types | `src/shared/api/types/api.types.ts` |
| Domain DTOs / Zod | `src/features/*/schemas/*.ts`, `src/features/*/api/*-api.types.ts` |
| Auth types | `src/features/auth/types/auth.types.ts` |
