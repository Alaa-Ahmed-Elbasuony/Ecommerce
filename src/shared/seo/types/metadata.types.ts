import type { Metadata } from "next";

export type OpenGraphBuildInput = {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  images?: Array<{ url: string; alt?: string; width?: number; height?: number }>;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

export type TwitterCardBuildInput = {
  title: string;
  description: string;
  images?: string[];
  card?: "summary" | "summary_large_image";
};

export type CanonicalBuildInput = {
  path: string;
  searchParams?: Record<string, string | string[] | undefined>;
  allowedParams?: string[];
};

export type MetadataBuildInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  indexing?: "index" | "noindex";
  openGraphType?: "website" | "article";
  images?: Array<{ url: string; alt?: string; width?: number; height?: number }>;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  category?: string;
  other?: Record<string, string>;
};

export type MetadataBuilder = (input: MetadataBuildInput) => Metadata;
