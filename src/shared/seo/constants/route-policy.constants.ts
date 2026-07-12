import { ADDRESS_BOOK_ROUTES } from "@/features/address-book/constants";
import { ABOUT_ROUTES } from "@/features/about/constants";
import { CATEGORY_ROUTES } from "@/features/categories/constants";
import { CART_ROUTES } from "@/features/cart/constants";
import { CHECKOUT_ROUTES } from "@/features/checkout/constants";
import { ORDERS_ROUTES } from "@/features/orders/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { PROFILE_ROUTES } from "@/features/profile/constants";
import { RECENTLY_VIEWED_ROUTES } from "@/features/recently-viewed/constants";
import { WISHLIST_ROUTES } from "@/features/wishlist/constants";
import { APP_ROUTES } from "@/shared/constants/app";
import type { SeoRouteDefinition } from "@/shared/seo/types";

export const SEO_STATIC_ROUTES: SeoRouteDefinition[] = [
  {
    path: APP_ROUTES.home,
    visibility: "public",
    indexing: "index",
    changeFrequency: "daily",
    priority: 1,
    includeInSitemap: true,
  },
  {
    path: PRODUCT_ROUTES.list,
    visibility: "public",
    indexing: "index",
    changeFrequency: "daily",
    priority: 0.9,
    includeInSitemap: true,
  },
  {
    path: CATEGORY_ROUTES.list,
    visibility: "public",
    indexing: "index",
    changeFrequency: "weekly",
    priority: 0.8,
    includeInSitemap: true,
  },
  {
    path: ABOUT_ROUTES.page,
    visibility: "public",
    indexing: "index",
    changeFrequency: "monthly",
    priority: 0.6,
    includeInSitemap: true,
  },
  {
    path: WISHLIST_ROUTES.list,
    visibility: "private",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: CART_ROUTES.list,
    visibility: "transactional",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: CHECKOUT_ROUTES.checkout,
    visibility: "transactional",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: ORDERS_ROUTES.list,
    visibility: "private",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: PROFILE_ROUTES.profile,
    visibility: "private",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: ADDRESS_BOOK_ROUTES.addresses,
    visibility: "private",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
  {
    path: RECENTLY_VIEWED_ROUTES.list,
    visibility: "private",
    indexing: "noindex",
    changeFrequency: "never",
    priority: 0,
    includeInSitemap: false,
  },
];

export const SEO_ROBOTS_DISALLOW_PATHS = [
  "/account",
  "/profile",
  "/wishlist",
  "/cart",
  "/checkout",
  "/orders",
  "/recently-viewed",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
] as const;

export const SEO_CANONICAL_ALLOWED_SEARCH_PARAMS = [
  "q",
  "category",
  "brand",
  "page",
] as const;
