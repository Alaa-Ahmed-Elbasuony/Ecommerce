import { AppContainer } from "@/components/layout/app-container";
import { CartSkeleton } from "@/features/cart/components/cart-skeleton";

export default function CartLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <CartSkeleton />
        <CartSkeleton count={1} />
      </div>
    </AppContainer>
  );
}
