import "server-only";

import { cache } from "react";

import { ordersService } from "@/features/orders/services";

export const getCachedOrderById = cache((id: string) =>
  ordersService.getOrderById(id),
);
