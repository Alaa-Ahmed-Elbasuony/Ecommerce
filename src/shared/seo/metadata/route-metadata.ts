import { ADDRESS_BOOK_ROUTES } from "@/features/address-book/constants";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { ABOUT_ROUTES } from "@/features/about/constants";
import { CATEGORY_ROUTES } from "@/features/categories/constants";
import { CART_ROUTES } from "@/features/cart/constants";
import { CART_LABELS } from "@/features/cart/constants";
import { CHECKOUT_ROUTES } from "@/features/checkout/constants";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { ORDERS_ROUTES } from "@/features/orders/constants";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { PROFILE_ROUTES } from "@/features/profile/constants";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { RECENTLY_VIEWED_ROUTES } from "@/features/recently-viewed/constants";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { WISHLIST_ROUTES } from "@/features/wishlist/constants";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { APP_ROUTES } from "@/shared/constants/app";
import { getSeoSiteConfig } from "@/shared/seo/config";
import { createPageMetadata } from "@/shared/seo/metadata/create-page-metadata";
import type { Metadata } from "next";

export function createHomeMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: site.name,
    description: site.description,
    path: APP_ROUTES.home,
    indexing: "index",
  });
}

export function createWishlistMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: WISHLIST_LABELS.pageTitle,
    description: `View and manage your saved products at ${site.name}.`,
    path: WISHLIST_ROUTES.list,
    indexing: "noindex",
  });
}

export function createCartMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: CART_LABELS.pageTitle,
    description: `Review your shopping cart at ${site.name}.`,
    path: CART_ROUTES.list,
    indexing: "noindex",
  });
}

export function createCheckoutMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: CHECKOUT_LABELS.pageTitle,
    description: `Complete your purchase at ${site.name}.`,
    path: CHECKOUT_ROUTES.checkout,
    indexing: "noindex",
  });
}

export function createOrdersMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: ORDERS_LABELS.pageTitle,
    description: `View your order history at ${site.name}.`,
    path: ORDERS_ROUTES.list,
    indexing: "noindex",
  });
}

export function createOrderDetailMetadata(
  orderId: string,
  orderNumber: string,
): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: `${ORDERS_LABELS.detailTitle} ${orderNumber}`,
    description: `Order details for ${orderNumber} at ${site.name}.`,
    path: ORDERS_ROUTES.detail(orderId),
    indexing: "noindex",
  });
}

export function createOrderNotFoundMetadata(): Metadata {
  return createPageMetadata({
    title: ORDERS_LABELS.notFoundTitle,
    description: ORDERS_LABELS.notFoundDescription,
    path: ORDERS_ROUTES.list,
    indexing: "noindex",
  });
}

export function createProfileMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: PROFILE_LABELS.pageTitle,
    description: `Manage your account profile at ${site.name}.`,
    path: PROFILE_ROUTES.profile,
    indexing: "noindex",
  });
}

export function createAddressBookMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: ADDRESS_BOOK_LABELS.pageTitle,
    description: `Manage your saved addresses at ${site.name}.`,
    path: ADDRESS_BOOK_ROUTES.addresses,
    indexing: "noindex",
  });
}

export function createRecentlyViewedMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: RECENTLY_VIEWED_LABELS.pageTitle,
    description: `View your browsing history at ${site.name}.`,
    path: RECENTLY_VIEWED_ROUTES.list,
    indexing: "noindex",
  });
}

export function createNotFoundMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: "Page Not Found",
    description: `The page you are looking for does not exist on ${site.name}.`,
    path: APP_ROUTES.home,
    indexing: "noindex",
  });
}

export function createErrorMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: "Something Went Wrong",
    description: `An unexpected error occurred on ${site.name}. Please try again.`,
    path: APP_ROUTES.home,
    indexing: "noindex",
  });
}

export function createProductsListingMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: "Products",
    description: `Browse the full product catalog at ${site.name}.`,
    path: PRODUCT_ROUTES.list,
    indexing: "index",
    category: "ecommerce",
  });
}

export function createCategoriesMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: "Categories",
    description: `Explore product categories and discover curated collections at ${site.name}.`,
    path: CATEGORY_ROUTES.list,
    indexing: "index",
    category: "ecommerce",
    keywords: ["categories", "shop", "collections", "ecommerce"],
  });
}

export function createAboutMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createPageMetadata({
    title: "About Us",
    description: `Learn about ${site.name}, our mission, values, and commitment to delivering a world-class shopping experience.`,
    path: ABOUT_ROUTES.page,
    indexing: "index",
    openGraphType: "website",
    keywords: ["about", "company", "mission", "values", "team"],
  });
}
