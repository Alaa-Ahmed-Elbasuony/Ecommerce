import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OrdersList } from "@/features/orders/components/orders-list";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { ordersService } from "@/features/orders/services";
import { parseOrderListParams } from "@/features/orders/utils/parse-order-params";
import { createOrdersMetadata } from "@/shared/seo/metadata";

type OrdersPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = createOrdersMetadata();

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const params = parseOrderListParams(await searchParams);
  const results = await ordersService.getOrders(params);

  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Account"
        title={ORDERS_LABELS.pageTitle}
        description={ORDERS_LABELS.pageDescription}
      />
      <OrdersList params={params} results={results} />
    </AppContainer>
  );
}
