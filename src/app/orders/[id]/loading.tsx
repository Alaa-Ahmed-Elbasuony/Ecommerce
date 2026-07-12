import { AppContainer } from "@/components/layout/app-container";
import { OrderDetailsSkeleton } from "@/features/orders/components/orders-skeleton";

export default function OrderDetailLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <OrderDetailsSkeleton />
    </AppContainer>
  );
}
