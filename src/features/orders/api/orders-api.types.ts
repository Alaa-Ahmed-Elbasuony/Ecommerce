import type {
  OrderApiResponse,
  OrderListApiResponse,
} from "@/features/orders/schemas";
import type {
  Order,
  OrderListItem,
  OrderListResult,
} from "@/features/orders/types";

export type OrderListApiParams = {
  page: number;
  limit: number;
};

export type { OrderApiResponse, OrderListApiResponse };

export function mapOrderApiResponseToOrder(validated: OrderApiResponse): Order {
  return {
    id: validated.id,
    orderNumber: validated.orderNumber,
    status: validated.status,
    createdAt: validated.createdAt,
    updatedAt: validated.updatedAt,
    currency: validated.currency,
    subtotal: validated.subtotal,
    shipping: validated.shipping,
    tax: validated.tax,
    discount: validated.discount,
    total: validated.total,
    items: validated.items.map((item) => ({
      productId: item.productId,
      productSlug: item.productSlug,
      productName: item.productName,
      thumbnail: item.thumbnail,
      sku: item.sku,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice,
    })),
    shippingAddress: validated.shippingAddress,
    billingAddress: validated.billingAddress,
    payment: validated.payment,
    summary: validated.summary,
    timeline: validated.timeline,
  };
}

export function mapOrderListApiResponseToResult(
  validated: OrderListApiResponse,
): OrderListResult {
  return {
    items: validated.items.map(mapOrderListItemApiToListItem),
    page: validated.page,
    limit: validated.limit,
    totalItems: validated.totalItems,
    totalPages: validated.totalPages,
  };
}

export function mapOrderListItemApiToListItem(
  item: OrderListApiResponse["items"][number],
): OrderListItem {
  return {
    id: item.id,
    orderNumber: item.orderNumber,
    status: item.status,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    currency: item.currency,
    total: item.total,
    itemCount: item.itemCount,
    previewThumbnails: item.previewThumbnails,
  };
}
