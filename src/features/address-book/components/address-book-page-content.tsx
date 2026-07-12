"use client";

import { Plus } from "lucide-react";
import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { AddressErrorState } from "@/features/address-book/components/address-error-state";
import { AddressList } from "@/features/address-book/components/address-list";
import { AddressModal } from "@/features/address-book/components/address-modal";
import { AddressSkeleton } from "@/features/address-book/components/address-skeleton";
import { DeleteDialog } from "@/features/address-book/components/delete-dialog";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import {
  useAddresses,
  useSetDefaultBilling,
  useSetDefaultShipping,
} from "@/features/address-book/hooks";
import type { Address } from "@/features/address-book/types";

type ModalState =
  | { mode: "closed" }
  | { mode: "create" }
  | { mode: "edit"; address: Address };

function AddressBookPageContent() {
  const [modalState, setModalState] = useState<ModalState>({ mode: "closed" });
  const [addressToDelete, setAddressToDelete] = useState<Address | null>(null);

  const {
    data: addresses = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useAddresses();
  const setDefaultShippingMutation = useSetDefaultShipping();
  const setDefaultBillingMutation = useSetDefaultBilling();

  const isMutating =
    setDefaultShippingMutation.isPending || setDefaultBillingMutation.isPending;

  const openCreateModal = useCallback(() => {
    setModalState({ mode: "create" });
  }, []);

  const openEditModal = useCallback((address: Address) => {
    setModalState({ mode: "edit", address });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ mode: "closed" });
  }, []);

  const openDeleteDialog = useCallback((address: Address) => {
    setAddressToDelete(address);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setAddressToDelete(null);
  }, []);

  const handleSetDefaultShipping = useCallback(
    (address: Address) => {
      void setDefaultShippingMutation.mutateAsync(address.id);
    },
    [setDefaultShippingMutation],
  );

  const handleSetDefaultBilling = useCallback(
    (address: Address) => {
      void setDefaultBillingMutation.mutateAsync(address.id);
    },
    [setDefaultBillingMutation],
  );

  if (isLoading) {
    return <AddressSkeleton />;
  }

  if (isError) {
    return (
      <AddressErrorState error={error} onRetry={() => void refetch()} />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button type="button" onClick={openCreateModal}>
          <Plus aria-hidden className="size-4" />
          {ADDRESS_BOOK_LABELS.addAddress}
        </Button>
      </div>

      <AddressList
        addresses={addresses}
        onAddAddress={openCreateModal}
        onEditAddress={openEditModal}
        onDeleteAddress={openDeleteDialog}
        onSetDefaultShipping={handleSetDefaultShipping}
        onSetDefaultBilling={handleSetDefaultBilling}
        isLoading={isMutating}
      />

      <AddressModal
        isOpen={modalState.mode !== "closed"}
        address={modalState.mode === "edit" ? modalState.address : undefined}
        onClose={closeModal}
      />

      <DeleteDialog
        address={addressToDelete}
        isOpen={Boolean(addressToDelete)}
        onClose={closeDeleteDialog}
      />
    </div>
  );
}

export { AddressBookPageContent };
