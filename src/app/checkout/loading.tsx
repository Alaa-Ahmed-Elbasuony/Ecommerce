import { AppContainer } from "@/components/layout/app-container";
import { CheckoutSkeleton } from "@/features/checkout/components/checkout-skeleton";

export default function CheckoutLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <CheckoutSkeleton />
    </AppContainer>
  );
}
