import type {
  CategoryApiDto,
  CategoryListApiResponse,
} from "@/features/categories/api/category-api.types";
import type { Category, CategoryListResult } from "@/features/categories/types";

export function mapCategoryApiDtoToCategory(dto: CategoryApiDto): Category {
  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    description: dto.description,
    image: dto.image,
    banner: dto.banner,
    icon: dto.icon,
    parentId: dto.parentId,
    children: dto.children.map(mapCategoryApiDtoToCategory),
    productCount: dto.productCount,
    isFeatured: dto.isFeatured,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}

export function mapCategoryListApiResponseToResult(
  response: CategoryListApiResponse,
): CategoryListResult {
  return {
    items: response.items.map(mapCategoryApiDtoToCategory),
    totalItems: response.totalItems,
  };
}
