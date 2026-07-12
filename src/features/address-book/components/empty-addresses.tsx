import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";

type EmptyAddressesProps = {
  onAddAddress?: () => void;
};

function EmptyAddresses({ onAddAddress }: EmptyAddressesProps) {
  return (
    <EmptyState
      icon={<MapPin className="size-5" />}
      title={ADDRESS_BOOK_LABELS.emptyTitle}
      description={ADDRESS_BOOK_LABELS.emptyDescription}
      action={
        onAddAddress ? (
          <Button type="button" onClick={onAddAddress}>
            {ADDRESS_BOOK_LABELS.addAddress}
          </Button>
        ) : undefined
      }
    />
  );
}

export { EmptyAddresses };
