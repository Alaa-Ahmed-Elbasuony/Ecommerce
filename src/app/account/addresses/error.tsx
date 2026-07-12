"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { getAddressBookErrorMessage } from "@/features/address-book/utils";

type AddressBookErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AddressBookErrorPage({
  error,
  reset,
}: AddressBookErrorPageProps) {
  return (
    <ErrorState
      title={ADDRESS_BOOK_LABELS.errorTitle}
      description={getAddressBookErrorMessage(error)}
      action={
        <Button type="button" variant="outline" onClick={reset}>
          {ADDRESS_BOOK_LABELS.retry}
        </Button>
      }
    />
  );
}
