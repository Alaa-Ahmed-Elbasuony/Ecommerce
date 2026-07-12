"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CART_LABELS } from "@/features/cart/constants";
import { useRemoveCartItem } from "@/features/cart/hooks";
import { getCartErrorMessage } from "@/features/cart/utils";
import { cn } from "@/lib/utils";

type RemoveCartButtonProps = {
  itemId: string;
  className?: string;
  variant?: "ghost" | "outline" | "destructive";
  size?: "default" | "sm" | "icon" | "icon-sm";
};

function RemoveCartButton({
  itemId,
  className,
  variant = "ghost",
  size = "icon-sm",
}: RemoveCartButtonProps) {
  const { mutate, isPending, error } = useRemoveCartItem(itemId);

  return (
    <div className="space-y-1">
      <Button
        type="button"
        variant={variant}
        size={size}
        disabled={isPending}
        aria-label={CART_LABELS.remove}
        onClick={() => mutate(itemId)}
        className={cn(className)}
      >
        <Trash2 aria-hidden />
        <span className="sr-only">{CART_LABELS.remove}</span>
      </Button>
      {error ? (
        <p className="text-destructive sr-only" role="alert">
          {getCartErrorMessage(error)}
        </p>
      ) : null}
    </div>
  );
}

export { RemoveCartButton };
