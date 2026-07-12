import { getSeoOrganizationConfig } from "@/shared/seo/config";
import { SEO_ORGANIZATION_CONTACT_TYPE } from "@/shared/seo/constants";
import type { JsonLdOrganization } from "@/shared/seo/types";

export function buildOrganizationSchema(): JsonLdOrganization {
  const organization = getSeoOrganizationConfig();

  const schema: JsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organization.name,
    url: organization.url,
  };

  if (organization.logo) {
    schema.logo = organization.logo;
  }

  if (organization.sameAs.length > 0) {
    schema.sameAs = organization.sameAs;
  }

  if (organization.contactEmail) {
    schema.contactPoint = [
      {
        "@type": "ContactPoint",
        contactType: SEO_ORGANIZATION_CONTACT_TYPE,
        email: organization.contactEmail,
        availableLanguage: ["en"],
      },
    ];
  }

  return schema;
}
