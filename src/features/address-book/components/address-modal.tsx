"use client";

import { X } from "lucide-react";
import { useId, useRef } from "react";

import { Button } from "@/components/ui/button";
import { AddressForm } from "@/features/address-book/components/address-form";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import type { Address } from "@/features/address-book/types";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type AddressModalProps = {
  isOpen: boolean;
  address?: Address;
  onClose: () => void;
  className?: string;
};

function AddressModal({
  isOpen,
  address,
  onClose,
  className,
}: AddressModalProps) {
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isEditing = Boolean(address);
  const formId = `${dialogId}-form`;

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, onClose);
  useFocusTrap(panelRef, isOpen, closeButtonRef);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={cn("fixed inset-0 z-50", className)}>
      <button
        type="button"
        aria-label={ADDRESS_BOOK_LABELS.close}
        className="bg-background/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-background border-border absolute top-1/2 left-1/2 max-h-[90vh] w-[min(100%-2rem,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border p-6 shadow-lg"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 id={titleId} className="text-lg font-semibold">
              {isEditing
                ? ADDRESS_BOOK_LABELS.editAddressModalTitle
                : ADDRESS_BOOK_LABELS.addAddressModalTitle}
            </h2>
          </div>
          <Button
            ref={closeButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={ADDRESS_BOOK_LABELS.close}
          >
            <X aria-hidden />
          </Button>
        </div>

        <AddressForm
          formId={formId}
          address={address}
          hideActions
          onSuccess={onClose}
        />

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            {ADDRESS_BOOK_LABELS.cancel}
          </Button>
          <Button type="submit" form={formId}>
            {ADDRESS_BOOK_LABELS.saveAddress}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { AddressModal };
