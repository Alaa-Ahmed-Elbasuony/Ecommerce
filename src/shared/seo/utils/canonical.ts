import { getSeoSiteConfig } from "@/shared/seo/config";
import type { CanonicalBuildInput } from "@/shared/seo/types";

function normalizePath(path: string): string {
  if (path === "/") {
    return "/";
  }

  return path.startsWith("/") ? path : `/${path}`;
}

function buildSearchString(
  searchParams: Record<string, string | string[] | undefined> | undefined,
  allowedParams: string[] | undefined,
): string {
  if (!searchParams) {
    return "";
  }

  const allowed = new Set(allowedParams ?? Object.keys(searchParams));
  const entries: Array<[string, string]> = [];

  for (const key of [...allowed].sort()) {
    const value = searchParams[key];

    if (value === undefined || value === "") {
      continue;
    }

    const normalizedValue = Array.isArray(value) ? value[0] : value;

    if (!normalizedValue) {
      continue;
    }

    entries.push([key, normalizedValue]);
  }

  if (entries.length === 0) {
    return "";
  }

  const query = new URLSearchParams(entries).toString();
  return query ? `?${query}` : "";
}

export function buildCanonicalUrl(input: CanonicalBuildInput): string {
  const { siteUrl } = getSeoSiteConfig();
  const normalizedPath = normalizePath(input.path);
  const search = buildSearchString(input.searchParams, input.allowedParams);

  return new URL(`${normalizedPath}${search}`, siteUrl).toString();
}

export function buildAbsoluteUrl(path: string): string {
  return buildCanonicalUrl({ path });
}
