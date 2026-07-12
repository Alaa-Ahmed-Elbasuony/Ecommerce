import type { CurrencyCode, StockStatus } from "@/features/products/types";

export type ProductImageApiDto = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductSpecificationApiDto = {
  key: string;
  value: string;
};

export type ProductAttributeApiDto = {
  key: string;
  label: string;
  value: string;
};

export type ProductVariantOptionApiDto = {
  id: string;
  label: string;
  value: string;
  available: boolean;
};

export type ProductVariantApiDto = {
  id: string;
  type: string;
  label: string;
  options: ProductVariantOptionApiDto[];
};

export type ProductApiDto = {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  sku: string;
  brand: string;
  category: string;
  images: ProductImageApiDto[];
  thumbnail: string;
  currency: CurrencyCode;
  price: number;
  compareAtPrice: number | null;
  discountPercentage: number | null;
  stockStatus: StockStatus;
  stockQuantity: number;
  averageRating: number;
  reviewCount: number;
  specifications: ProductSpecificationApiDto[];
  attributes: ProductAttributeApiDto[];
  variants: ProductVariantApiDto[];
  tags: string[];
  createdAt: string;
};

export type ProductListApiResponse = {
  items: ProductApiDto[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
};

export type ProductListApiParams = {
  page: number;
  limit: number;
  q?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  availability?: string;
  sort?: string;
};

export type ProductReviewPreviewItemApiDto = {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  excerpt: string;
  createdAt: string;
};

export type ProductReviewsPreviewApiResponse = {
  averageRating: number;
  reviewCount: number;
  items: ProductReviewPreviewItemApiDto[];
};

export type ProductRelatedApiResponse = {
  items: ProductApiDto[];
};
