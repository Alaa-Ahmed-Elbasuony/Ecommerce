export class CartBusinessError extends Error {
  readonly code:
    | "invalid_quantity"
    | "stock_unavailable"
    | "item_not_found"
    | "invalid_coupon";

  constructor(
    code: CartBusinessError["code"],
    message: string,
  ) {
    super(message);
    this.name = "CartBusinessError";
    this.code = code;
  }
}

export function isCartBusinessError(error: unknown): error is CartBusinessError {
  return error instanceof CartBusinessError;
}
