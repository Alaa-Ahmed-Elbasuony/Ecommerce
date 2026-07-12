"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AddressActions } from "@/features/address-book/components/address-actions";
import { DefaultBadge } from "@/features/address-book/components/default-badge";
import {
  buildAddressFullName,
  formatAddressLabel,
  formatAddressLines,
} from "@/features/address-book/utils";
import type { Address } from "@/features/address-book/types";
import { cn } from "@/lib/utils";

type AddressCardProps = {
  address: Address;
  onEdit: (address: Address) => void;
  onDelete: (address: Address) => void;
  onSetDefaultShipping: (address: Address) => void;
  onSetDefaultBilling: (address: Address) => void;
  isLoading?: boolean;
  className?: string;
};

function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefaultShipping,
  onSetDefaultBilling,
  isLoading = false,
  className,
}: AddressCardProps) {
  const fullName = buildAddressFullName(address);
  const lines = formatAddressLines(address);

  return (
    <Card
      data-slot="address-card"
      className={cn("h-full", className)}
      aria-label={`${formatAddressLabel(address.label)} address for ${fullName}`}
    >
      <CardHeader className="border-b">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <CardTitle className="text-base">
            {formatAddressLabel(address.label)}
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            {address.isDefaultShipping ? (
              <DefaultBadge type="shipping" />
            ) : null}
            {address.isDefaultBilling ? (
              <DefaultBadge type="billing" />
            ) : null}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <address className="text-muted-foreground space-y-1 text-sm not-italic">
          {lines.map((line) => (
            <p key={`${address.id}-${line}`}>{line}</p>
          ))}
        </address>
      </CardContent>

      <CardFooter className="border-t">
        <AddressActions
          address={address}
          onEdit={onEdit}
          onDelete={onDelete}
          onSetDefaultShipping={onSetDefaultShipping}
          onSetDefaultBilling={onSetDefaultBilling}
          isLoading={isLoading}
        />
      </CardFooter>
    </Card>
  );
}

export { AddressCard };
