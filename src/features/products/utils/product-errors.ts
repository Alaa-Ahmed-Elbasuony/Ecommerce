import { isApiError } from "@/shared/api/errors";

export class ProductNotFoundError extends Error {
  constructor(slug: string) {
    super(`Product not found: ${slug}`);
    this.name = "ProductNotFoundError";
  }
}

export class ProductNotImplementedError extends Error {
  constructor(method: string) {
    super(`${method} is not implemented yet.`);
    this.name = "ProductNotImplementedError";
  }
}

export function getProductErrorMessage(error: unknown): string {
  if (error instanceof ProductNotFoundError) {
    return "This product could not be found. It may have been removed or the link is incorrect.";
  }

  if (isApiError(error)) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred while loading products.";
}
