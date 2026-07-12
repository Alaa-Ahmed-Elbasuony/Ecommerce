export class OrdersBusinessError extends Error {
  readonly code: "order_not_found" | "invalid_params" | "unauthorized";

  constructor(code: OrdersBusinessError["code"], message: string) {
    super(message);
    this.name = "OrdersBusinessError";
    this.code = code;
  }
}

export class OrderNotFoundError extends OrdersBusinessError {
  readonly orderId: string;

  constructor(orderId: string) {
    super("order_not_found", `Order ${orderId} was not found.`);
    this.name = "OrderNotFoundError";
    this.orderId = orderId;
  }
}

export function isOrdersBusinessError(
  error: unknown,
): error is OrdersBusinessError {
  return error instanceof OrdersBusinessError;
}

export function isOrderNotFoundError(
  error: unknown,
): error is OrderNotFoundError {
  return error instanceof OrderNotFoundError;
}
