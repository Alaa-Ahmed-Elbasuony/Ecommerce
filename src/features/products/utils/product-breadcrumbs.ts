import type { Product } from "@/features/products/types";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { PRODUCT_SEARCH_URL_PARAMS } from "@/features/products/constants/product-search.constants";
import type { ProductBreadcrumbItem } from "@/features/products/types";

export function buildProductBreadcrumbs(product: Product): ProductBreadcrumbItem[] {
  const categoryHref = `${PRODUCT_ROUTES.list}?${PRODUCT_SEARCH_URL_PARAMS.category}=${encodeURIComponent(product.category)}`;

  return [
    { label: "Home", href: "/" },
    { label: "Products", href: PRODUCT_ROUTES.list },
    { label: product.category, href: categoryHref },
    { label: product.title },
  ];
}
