import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AppContainer } from "@/components/layout/app-container";
import { OrderDetailView } from "@/features/orders/components/order-detail-view";
import { getCachedOrderById } from "@/shared/cache/cached-orders.service";
import { OrderNotFoundError } from "@/features/orders/utils/order-errors";
import {
  createOrderDetailMetadata,
  createOrderNotFoundMetadata,
} from "@/shared/seo/metadata";

type OrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: OrderDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const order = await getCachedOrderById(id);

    return createOrderDetailMetadata(id, order.orderNumber);
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      return createOrderNotFoundMetadata();
    }

    throw error;
  }
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;

  try {
    const order = await getCachedOrderById(id);

    return (
      <AppContainer as="section" className="py-16">
        <OrderDetailView order={order} />
      </AppContainer>
    );
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      notFound();
    }

    throw error;
  }
}
