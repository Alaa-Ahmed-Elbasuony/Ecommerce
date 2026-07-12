"use client";

import { useCallback, useId, useRef } from "react";

import { Button } from "@/components/ui/button";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { useDeleteAddress } from "@/features/address-book/hooks";
import type { Address } from "@/features/address-book/types";
import { buildAddressFullName } from "@/features/address-book/utils";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type DeleteDialogProps = {
  address: Address | null;
  isOpen: boolean;
  onClose: () => void;
  onDeleted?: () => void;
  className?: string;
};

function DeleteDialog({
  address,
  isOpen,
  onClose,
  onDeleted,
  className,
}: DeleteDialogProps) {
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const deleteAddressMutation = useDeleteAddress();

  const handleEscape = useCallback(() => {
    if (!deleteAddressMutation.isPending) {
      onClose();
    }
  }, [deleteAddressMutation.isPending, onClose]);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, handleEscape);
  useFocusTrap(panelRef, isOpen, cancelButtonRef);

  if (!isOpen || !address) {
    return null;
  }

  const handleDelete = async () => {
    try {
      await deleteAddressMutation.mutateAsync(address.id);
      onDeleted?.();
      onClose();
    } catch {
      // Error handling is surfaced through mutation state if needed later.
    }
  };

  return (
    <div className={cn("fixed inset-0 z-50", className)}>
      <button
        type="button"
        aria-label={ADDRESS_BOOK_LABELS.close}
        className="bg-background/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
        disabled={deleteAddressMutation.isPending}
      />
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="bg-background border-border absolute top-1/2 left-1/2 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border p-6 shadow-lg"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 id={titleId} className="text-lg font-semibold">
              {ADDRESS_BOOK_LABELS.deleteTitle}
            </h2>
            <p id={descriptionId} className="text-muted-foreground text-sm">
              {ADDRESS_BOOK_LABELS.deleteDescription}
            </p>
            <p className="text-sm font-medium">
              {buildAddressFullName(address)}
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Button
              ref={cancelButtonRef}
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={deleteAddressMutation.isPending}
            >
              {ADDRESS_BOOK_LABELS.cancel}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => void handleDelete()}
              disabled={deleteAddressMutation.isPending}
            >
              {deleteAddressMutation.isPending
                ? ADDRESS_BOOK_LABELS.deleting
                : ADDRESS_BOOK_LABELS.confirmDelete}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DeleteDialog };
