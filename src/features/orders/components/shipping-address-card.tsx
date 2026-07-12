import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderAddress } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type ShippingAddressCardProps = {
  address: OrderAddress;
  className?: string;
};

function ShippingAddressCard({ address, className }: ShippingAddressCardProps) {
  return (
    <section
      data-slot="shipping-address-card"
      className={cn(
        "border-border bg-card rounded-xl border p-4 text-sm",
        className,
      )}
      aria-label={ORDERS_LABELS.shippingAddress}
    >
      <h3 className="mb-2 font-semibold">{ORDERS_LABELS.shippingAddress}</h3>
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

export { ShippingAddressCard };
