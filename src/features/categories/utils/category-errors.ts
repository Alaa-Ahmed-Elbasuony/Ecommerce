import { isApiError } from "@/shared/api/errors";

export class CategoryNotFoundError extends Error {
  constructor(slug: string) {
    super(`Category not found: ${slug}`);
    this.name = "CategoryNotFoundError";
  }
}

export function getCategoryErrorMessage(error: unknown): string {
  if (error instanceof CategoryNotFoundError) {
    return "This category could not be found. It may have been removed or the link is incorrect.";
  }

  if (isApiError(error)) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred while loading categories.";
}
