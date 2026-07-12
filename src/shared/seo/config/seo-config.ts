import { getClientEnv } from "@/shared/config/env";
import {
  SEO_DEFAULT_DESCRIPTION,
  SEO_DEFAULT_LOCALE,
  SEO_DEFAULT_SITE_NAME,
} from "@/shared/seo/constants";
import type { SeoOrganizationConfig, SeoSiteConfig } from "@/shared/seo/types";

function resolveSiteUrl(): string {
  const env = getClientEnv();
  return env.NEXT_PUBLIC_SITE_URL ?? env.NEXT_PUBLIC_APP_URL;
}

function resolveSiteName(): string {
  const env = getClientEnv();
  return env.NEXT_PUBLIC_SITE_NAME ?? SEO_DEFAULT_SITE_NAME;
}

export function getSeoSiteConfig(): SeoSiteConfig {
  const env = getClientEnv();
  const name = resolveSiteName();

  return {
    name,
    description: SEO_DEFAULT_DESCRIPTION,
    locale: SEO_DEFAULT_LOCALE,
    siteUrl: resolveSiteUrl(),
    defaultOgImage: env.NEXT_PUBLIC_DEFAULT_OG_IMAGE ?? null,
    twitterHandle: env.NEXT_PUBLIC_TWITTER_HANDLE ?? null,
    applicationName: name,
  };
}

export function getSeoOrganizationConfig(): SeoOrganizationConfig {
  const site = getSeoSiteConfig();

  return {
    name: site.name,
    url: site.siteUrl,
    logo: site.defaultOgImage,
    sameAs: [],
    contactEmail: null,
  };
}

export function isProductionEnvironment(): boolean {
  return process.env.NODE_ENV === "production";
}

export function shouldAllowIndexing(): boolean {
  return isProductionEnvironment();
}
