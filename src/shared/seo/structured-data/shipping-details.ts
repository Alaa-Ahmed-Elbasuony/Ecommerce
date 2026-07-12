import {
  SEO_SHIPPING_CURRENCY,
  SEO_SHIPPING_DESTINATION_COUNTRY,
  SEO_SHIPPING_HANDLING_DAYS_MAX,
  SEO_SHIPPING_HANDLING_DAYS_MIN,
  SEO_SHIPPING_TRANSIT_DAYS_MAX,
  SEO_SHIPPING_TRANSIT_DAYS_MIN,
  SEO_TIME_UNIT_CODE,
} from "@/shared/seo/constants";
import type { JsonLdShippingDetails } from "@/shared/seo/types";

export function buildShippingDetailsSchema(): JsonLdShippingDetails {
  return {
    "@context": "https://schema.org",
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0",
      currency: SEO_SHIPPING_CURRENCY,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: SEO_SHIPPING_DESTINATION_COUNTRY,
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: SEO_SHIPPING_HANDLING_DAYS_MIN,
        maxValue: SEO_SHIPPING_HANDLING_DAYS_MAX,
        unitCode: SEO_TIME_UNIT_CODE,
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: SEO_SHIPPING_TRANSIT_DAYS_MIN,
        maxValue: SEO_SHIPPING_TRANSIT_DAYS_MAX,
        unitCode: SEO_TIME_UNIT_CODE,
      },
    },
  };
}
