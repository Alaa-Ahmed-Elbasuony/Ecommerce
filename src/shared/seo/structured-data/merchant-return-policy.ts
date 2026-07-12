import {
  SEO_DEFAULT_MERCHANT_RETURN_DAYS,
  SEO_MERCHANT_RETURN_FEES,
  SEO_MERCHANT_RETURN_METHOD,
  SEO_MERCHANT_RETURN_POLICY_CATEGORY,
  SEO_ORGANIZATION_DEFAULT_COUNTRY,
} from "@/shared/seo/constants";
import type { JsonLdMerchantReturnPolicy } from "@/shared/seo/types";

export function buildMerchantReturnPolicySchema(): JsonLdMerchantReturnPolicy {
  return {
    "@context": "https://schema.org",
    "@type": "MerchantReturnPolicy",
    applicableCountry: SEO_ORGANIZATION_DEFAULT_COUNTRY,
    returnPolicyCategory: SEO_MERCHANT_RETURN_POLICY_CATEGORY,
    merchantReturnDays: SEO_DEFAULT_MERCHANT_RETURN_DAYS,
    returnMethod: SEO_MERCHANT_RETURN_METHOD,
    returnFees: SEO_MERCHANT_RETURN_FEES,
  };
}
