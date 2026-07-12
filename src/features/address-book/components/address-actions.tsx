"use client";

import { Pencil, Star, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import type { Address } from "@/features/address-book/types";
import { cn } from "@/lib/utils";

type AddressActionsProps = {
  address: Address;
  onEdit: (address: Address) => void;
  onDelete: (address: Address) => void;
  onSetDefaultShipping: (address: Address) => void;
  onSetDefaultBilling: (address: Address) => void;
  isLoading?: boolean;
  className?: string;
};

function AddressActions({
  address,
  onEdit,
  onDelete,
  onSetDefaultShipping,
  onSetDefaultBilling,
  isLoading = false,
  className,
}: AddressActionsProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-2", className)}
      role="group"
      aria-label={`Actions for ${address.firstName} ${address.lastName}`}
    >
      {!address.isDefaultShipping ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isLoading}
          onClick={() => onSetDefaultShipping(address)}
          aria-label={`${ADDRESS_BOOK_LABELS.setDefaultShipping} for ${address.firstName} ${address.lastName}`}
        >
          <Star aria-hidden className="size-3.5" />
          {ADDRESS_BOOK_LABELS.setDefaultShipping}
        </Button>
      ) : null}

      {!address.isDefaultBilling ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isLoading}
          onClick={() => onSetDefaultBilling(address)}
          aria-label={`${ADDRESS_BOOK_LABELS.setDefaultBilling} for ${address.firstName} ${address.lastName}`}
        >
          <Star aria-hidden className="size-3.5" />
          {ADDRESS_BOOK_LABELS.setDefaultBilling}
        </Button>
      ) : null}

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isLoading}
        onClick={() => onEdit(address)}
        aria-label={`${ADDRESS_BOOK_LABELS.edit} address for ${address.firstName} ${address.lastName}`}
      >
        <Pencil aria-hidden className="size-3.5" />
        {ADDRESS_BOOK_LABELS.edit}
      </Button>

      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={isLoading}
        onClick={() => onDelete(address)}
        aria-label={`${ADDRESS_BOOK_LABELS.delete} address for ${address.firstName} ${address.lastName}`}
      >
        <Trash2 aria-hidden className="size-3.5" />
        {ADDRESS_BOOK_LABELS.delete}
      </Button>
    </div>
  );
}

export { AddressActions };
