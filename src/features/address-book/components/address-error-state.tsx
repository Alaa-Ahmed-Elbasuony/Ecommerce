"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { getAddressBookErrorMessage } from "@/features/address-book/utils";

type AddressErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
  title?: string;
};

function AddressErrorState({
  error,
  onRetry,
  title = ADDRESS_BOOK_LABELS.errorTitle,
}: AddressErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={getAddressBookErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {ADDRESS_BOOK_LABELS.retry}
          </Button>
        ) : undefined
      }
    />
  );
}

export { AddressErrorState };
