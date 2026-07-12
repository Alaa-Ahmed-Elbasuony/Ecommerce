import type { Metadata } from "next";

import { AboutPageContent } from "@/features/about/components";
import { getCachedAboutContent } from "@/shared/cache/cached-about.service";
import { JsonLdScript } from "@/shared/seo/components/json-ld-script";
import { createAboutMetadata } from "@/shared/seo/metadata";
import { buildOrganizationSchema } from "@/shared/seo/structured-data";

export const metadata: Metadata = createAboutMetadata();

export const revalidate = 60;

export default async function AboutPage() {
  const content = await getCachedAboutContent();

  return (
    <>
      <JsonLdScript
        id="about-organization-jsonld"
        data={buildOrganizationSchema()}
      />
      <AboutPageContent content={content} />
    </>
  );
}
