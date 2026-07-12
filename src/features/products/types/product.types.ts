export type StockStatus =
  | "in_stock"
  | "low_stock"
  | "out_of_stock"
  | "preorder";

export type CurrencyCode = "USD" | "EUR" | "GBP";

export type ProductImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductSpecification = {
  key: string;
  value: string;
};

export type ProductAttribute = {
  key: string;
  label: string;
  value: string;
};

export type ProductVariantType = "color" | "size" | "storage" | string;

export type ProductVariantOption = {
  id: string;
  label: string;
  value: string;
  available: boolean;
};

export type ProductVariant = {
  id: string;
  type: ProductVariantType;
  label: string;
  options: ProductVariantOption[];
};

export type ProductReviewPreviewItem = {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  excerpt: string;
  createdAt: string;
};

export type ProductReviewsPreview = {
  averageRating: number;
  reviewCount: number;
  items: ProductReviewPreviewItem[];
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  sku: string;
  brand: string;
  category: string;
  images: ProductImage[];
  thumbnail: string;
  currency: CurrencyCode;
  price: number;
  compareAtPrice: number | null;
  discountPercentage: number | null;
  stockStatus: StockStatus;
  stockQuantity: number;
  averageRating: number;
  reviewCount: number;
  specifications: ProductSpecification[];
  attributes: ProductAttribute[];
  variants: ProductVariant[];
  tags: string[];
  createdAt: string;
};

export type ProductListParams = {
  page: number;
  limit: number;
};

export type ProductListResult = {
  items: Product[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
};

export type ProductBreadcrumbItem = {
  label: string;
  href?: string;
};
