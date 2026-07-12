import { AppContainer } from "@/components/layout/app-container";
import { OrdersSkeleton } from "@/features/orders/components/orders-skeleton";

export default function OrdersLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <OrdersSkeleton />
    </AppContainer>
  );
}
