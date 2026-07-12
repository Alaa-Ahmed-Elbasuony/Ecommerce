import type { Metadata } from "next";

import {
  createBaseMetadata,
  getSeoSiteConfig,
} from "@/shared/seo";

export const siteConfig = {
  get name() {
    return getSeoSiteConfig().name;
  },
  get description() {
    return getSeoSiteConfig().description;
  },
  get locale() {
    return getSeoSiteConfig().locale;
  },
} as const;

export const baseMetadata: Metadata = createBaseMetadata();
