export class CheckoutBusinessError extends Error {
  readonly code:
    | "empty_cart"
    | "invalid_checkout"
    | "invalid_coupon"
    | "placement_failed";

  constructor(code: CheckoutBusinessError["code"], message: string) {
    super(message);
    this.name = "CheckoutBusinessError";
    this.code = code;
  }
}

export function isCheckoutBusinessError(
  error: unknown,
): error is CheckoutBusinessError {
  return error instanceof CheckoutBusinessError;
}
