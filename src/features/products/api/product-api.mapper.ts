import type {
  ProductApiDto,
  ProductListApiResponse,
  ProductRelatedApiResponse,
  ProductReviewPreviewItemApiDto,
  ProductReviewsPreviewApiResponse,
} from "@/features/products/api/product-api.types";
import type {
  Product,
  ProductListResult,
  ProductReviewPreviewItem,
  ProductReviewsPreview,
} from "@/features/products/types";

export function mapProductApiDtoToProduct(dto: ProductApiDto): Product {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    description: dto.description,
    shortDescription: dto.shortDescription,
    sku: dto.sku,
    brand: dto.brand,
    category: dto.category,
    images: dto.images,
    thumbnail: dto.thumbnail,
    currency: dto.currency,
    price: dto.price,
    compareAtPrice: dto.compareAtPrice,
    discountPercentage: dto.discountPercentage,
    stockStatus: dto.stockStatus,
    stockQuantity: dto.stockQuantity,
    averageRating: dto.averageRating,
    reviewCount: dto.reviewCount,
    specifications: dto.specifications,
    attributes: dto.attributes,
    variants: dto.variants,
    tags: dto.tags,
    createdAt: dto.createdAt,
  };
}

export function mapProductListApiResponseToResult(
  response: ProductListApiResponse,
): ProductListResult {
  return {
    items: response.items.map(mapProductApiDtoToProduct),
    page: response.page,
    limit: response.limit,
    totalItems: response.totalItems,
    totalPages: response.totalPages,
  };
}

export function mapProductRelatedApiResponseToProducts(
  response: ProductRelatedApiResponse,
): Product[] {
  return response.items.map(mapProductApiDtoToProduct);
}

function mapProductReviewPreviewItemApiDtoToItem(
  dto: ProductReviewPreviewItemApiDto,
): ProductReviewPreviewItem {
  return {
    id: dto.id,
    authorName: dto.authorName,
    rating: dto.rating,
    title: dto.title,
    excerpt: dto.excerpt,
    createdAt: dto.createdAt,
  };
}

export function mapProductReviewsPreviewApiResponseToPreview(
  response: ProductReviewsPreviewApiResponse,
): ProductReviewsPreview {
  return {
    averageRating: response.averageRating,
    reviewCount: response.reviewCount,
    items: response.items.map(mapProductReviewPreviewItemApiDtoToItem),
  };
}
