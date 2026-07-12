import type { ProductApiDto } from "@/features/products/api/product-api.types";
import type {
  AvailableProductFilters,
  ProductSearchParams,
  ProductSortOption,
} from "@/features/products/types/product-search.types";
import { mapStockStatusToAvailabilityFilter } from "@/features/products/utils/availability-mapper";
import { calculateTotalPages } from "@/features/products/utils/pagination";
import { MOCK_PRODUCTS } from "@/features/products/repository/mock-products.data";

function matchesQuery(product: ProductApiDto, query: string): boolean {
  const normalizedQuery = query.toLowerCase();

  return (
    product.title.toLowerCase().includes(normalizedQuery) ||
    product.description.toLowerCase().includes(normalizedQuery) ||
    product.brand.toLowerCase().includes(normalizedQuery) ||
    product.category.toLowerCase().includes(normalizedQuery) ||
    product.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
  );
}

function matchesFilters(
  product: ProductApiDto,
  params: ProductSearchParams,
): boolean {
  if (params.category && product.category !== params.category) {
    return false;
  }

  if (params.brand && product.brand !== params.brand) {
    return false;
  }

  if (params.minPrice !== undefined && product.price < params.minPrice) {
    return false;
  }

  if (params.maxPrice !== undefined && product.price > params.maxPrice) {
    return false;
  }

  if (
    params.rating !== undefined &&
    Math.floor(product.averageRating) < params.rating
  ) {
    return false;
  }

  if (params.availability) {
    const productAvailability = mapStockStatusToAvailabilityFilter(
      product.stockStatus,
    );

    if (productAvailability !== params.availability) {
      return false;
    }
  }

  return true;
}

function sortProducts(
  products: ProductApiDto[],
  sort: ProductSortOption | undefined,
): ProductApiDto[] {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort((left, right) => left.price - right.price);
    case "price-desc":
      return sorted.sort((left, right) => right.price - left.price);
    case "rating-desc":
      return sorted.sort(
        (left, right) => right.averageRating - left.averageRating,
      );
    case "popular":
      return sorted.sort((left, right) => right.reviewCount - left.reviewCount);
    case "newest":
    default:
      return sorted.sort(
        (left, right) =>
          new Date(right.createdAt).getTime() -
          new Date(left.createdAt).getTime(),
      );
  }
}

export function searchMockProducts(params: ProductSearchParams): {
  items: ProductApiDto[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
} {
  let filtered = MOCK_PRODUCTS;

  if (params.q) {
    filtered = filtered.filter((product) => matchesQuery(product, params.q!));
  }

  filtered = filtered.filter((product) => matchesFilters(product, params));
  filtered = sortProducts(filtered, params.sort);

  const totalItems = filtered.length;
  const totalPages = calculateTotalPages(totalItems, params.limit);
  const startIndex = (params.page - 1) * params.limit;
  const items = filtered.slice(startIndex, startIndex + params.limit);

  return {
    items,
    page: params.page,
    limit: params.limit,
    totalItems,
    totalPages,
  };
}

function countByField(
  products: ProductApiDto[],
  getValue: (product: ProductApiDto) => string,
) {
  const counts = new Map<string, number>();

  for (const product of products) {
    const value = getValue(product);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([value, count]) => ({
      value,
      label: value,
      count,
    }))
    .sort((left, right) => left.label.localeCompare(right.label));
}

export function getMockAvailableFilters(): AvailableProductFilters {
  const prices = MOCK_PRODUCTS.map((product) => product.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const ratingCounts = new Map<string, number>();

  for (const product of MOCK_PRODUCTS) {
    const rating = String(Math.floor(product.averageRating));
    ratingCounts.set(rating, (ratingCounts.get(rating) ?? 0) + 1);
  }

  const availabilityCounts = new Map<string, number>();

  for (const product of MOCK_PRODUCTS) {
    const availability = mapStockStatusToAvailabilityFilter(product.stockStatus);
    availabilityCounts.set(
      availability,
      (availabilityCounts.get(availability) ?? 0) + 1,
    );
  }

  return {
    categories: countByField(MOCK_PRODUCTS, (product) => product.category),
    brands: countByField(MOCK_PRODUCTS, (product) => product.brand),
    priceRange: { min: minPrice, max: maxPrice },
    ratings: Array.from(ratingCounts.entries())
      .map(([value, count]) => ({
        value,
        label: `${value}+ stars`,
        count,
      }))
      .sort((left, right) => Number(right.value) - Number(left.value)),
    availabilities: Array.from(availabilityCounts.entries()).map(
      ([value, count]) => ({
        value,
        label: value
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" "),
        count,
      }),
    ),
  };
}
