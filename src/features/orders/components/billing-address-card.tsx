import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderAddress } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type BillingAddressCardProps = {
  address: OrderAddress;
  className?: string;
};

function BillingAddressCard({ address, className }: BillingAddressCardProps) {
  return (
    <section
      data-slot="billing-address-card"
      className={cn(
        "border-border bg-card rounded-xl border p-4 text-sm",
        className,
      )}
      aria-label={ORDERS_LABELS.billingAddress}
    >
      <h3 className="mb-2 font-semibold">{ORDERS_LABELS.billingAddress}</h3>
      <address className="text-muted-foreground not-italic">
        <p>
          {address.firstName} {address.lastName}
        </p>
        <p>{address.email}</p>
        <p>{address.phone}</p>
        <p>{address.addressLine1}</p>
        {address.addressLine2 ? <p>{address.addressLine2}</p> : null}
        <p>
          {address.city}, {address.state} {address.postalCode}
        </p>
        <p>{address.country}</p>
      </address>
    </section>
  );
}

export { BillingAddressCard };
