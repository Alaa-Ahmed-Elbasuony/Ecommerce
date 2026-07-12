"use client";

import { AddressCard } from "@/features/address-book/components/address-card";
import { EmptyAddresses } from "@/features/address-book/components/empty-addresses";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import type { Address } from "@/features/address-book/types";
import { cn } from "@/lib/utils";

type AddressListProps = {
  addresses: Address[];
  onAddAddress: () => void;
  onEditAddress: (address: Address) => void;
  onDeleteAddress: (address: Address) => void;
  onSetDefaultShipping: (address: Address) => void;
  onSetDefaultBilling: (address: Address) => void;
  isLoading?: boolean;
  className?: string;
};

function AddressList({
  addresses,
  onAddAddress,
  onEditAddress,
  onDeleteAddress,
  onSetDefaultShipping,
  onSetDefaultBilling,
  isLoading = false,
  className,
}: AddressListProps) {
  if (addresses.length === 0) {
    return <EmptyAddresses onAddAddress={onAddAddress} />;
  }

  return (
    <section
      aria-label={ADDRESS_BOOK_LABELS.addressListLabel}
      className={cn("space-y-4", className)}
    >
      <ul className="grid list-none gap-4 md:grid-cols-2">
        {addresses.map((address) => (
          <li key={address.id}>
            <AddressCard
              address={address}
              onEdit={onEditAddress}
              onDelete={onDeleteAddress}
              onSetDefaultShipping={onSetDefaultShipping}
              onSetDefaultBilling={onSetDefaultBilling}
              isLoading={isLoading}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export { AddressList };
