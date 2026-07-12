import { AppContainer } from "@/components/layout/app-container";
import { AddressSkeleton } from "@/features/address-book/components/address-skeleton";

export default function AddressBookLoadingPage() {
  return (
    <AppContainer as="section" className="py-16">
      <AddressSkeleton />
    </AppContainer>
  );
}
