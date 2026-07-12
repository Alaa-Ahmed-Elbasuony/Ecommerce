import type { Product } from "@/features/products/types";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { buildMerchantReturnPolicySchema } from "@/shared/seo/structured-data/merchant-return-policy";
import { buildShippingDetailsSchema } from "@/shared/seo/structured-data/shipping-details";
import type { JsonLdOffer } from "@/shared/seo/types";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

const SCHEMA_AVAILABILITY: Record<Product["stockStatus"], string> = {
  in_stock: "https://schema.org/InStock",
  low_stock: "https://schema.org/InStock",
  out_of_stock: "https://schema.org/OutOfStock",
  preorder: "https://schema.org/PreOrder",
};

export function buildOfferSchema(input: {
  product: Product;
  organizationName: string;
}): JsonLdOffer {
  const { product, organizationName } = input;

  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    url: buildAbsoluteUrl(PRODUCT_ROUTES.detail(product.slug)),
    priceCurrency: product.currency,
    price: product.price.toFixed(2),
    availability: SCHEMA_AVAILABILITY[product.stockStatus],
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: organizationName,
    },
    shippingDetails: buildShippingDetailsSchema(),
    hasMerchantReturnPolicy: buildMerchantReturnPolicySchema(),
  };
}
