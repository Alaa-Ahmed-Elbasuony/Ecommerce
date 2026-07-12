import { apiRequest } from "@/shared/api/client/api-request";
import { CATEGORIES_ENDPOINTS } from "@/shared/api/endpoints/categories.endpoints";
import type {
  CategoryApiDto,
  CategoryListApiResponse,
} from "@/features/categories/api/category-api.types";

export class HttpCategoryApi {
  async getCategories(signal?: AbortSignal): Promise<CategoryListApiResponse> {
    return apiRequest<CategoryListApiResponse>({
      method: "GET",
      url: CATEGORIES_ENDPOINTS.list,
      config: { signal },
    });
  }

  async getCategoryBySlug(
    slug: string,
    signal?: AbortSignal,
  ): Promise<CategoryApiDto> {
    return apiRequest<CategoryApiDto>({
      method: "GET",
      url: CATEGORIES_ENDPOINTS.detail(slug),
      config: { signal },
    });
  }
}
