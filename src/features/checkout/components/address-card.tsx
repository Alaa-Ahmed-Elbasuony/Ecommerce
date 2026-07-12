import type { CheckoutAddress } from "@/features/checkout/types";
import { cn } from "@/lib/utils";

type AddressCardProps = {
  title: string;
  address: CheckoutAddress;
  className?: string;
};

function AddressCard({ title, address, className }: AddressCardProps) {
  return (
    <section
      data-slot="address-card"
      className={cn(
        "border-border/60 bg-card/60 rounded-xl border p-4 text-sm shadow-sm",
        className,
      )}
      aria-label={title}
    >
      <h3 className="mb-2 font-semibold">{title}</h3>
      <address className="text-muted-foreground not-italic">
        <p>
          {address.firstName} {address.lastName}
        </p>
        <p>{address.email}</p>
        <p>{address.phone}</p>
        <p>{address.addressLine1}</p>
        {address.addressLine2 ? <p>{address.addressLine2}</p> : null}
        <p>
          {address.city}
          {address.state ? `, ${address.state}` : ""} {address.postalCode}
        </p>
        <p>{address.country}</p>
      </address>
    </section>
  );
}

export { AddressCard };
