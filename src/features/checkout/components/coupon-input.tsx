"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { CART_LABELS } from "@/features/cart/constants";
import { useCart } from "@/features/cart/hooks";
import { cartCouponCodeSchema } from "@/features/cart/schemas";
import { formatPrice } from "@/features/products/utils/format-price";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import {
  useApplyCheckoutCoupon,
  useRemoveCheckoutCoupon,
} from "@/features/checkout/hooks/use-checkout-coupon";
import { useCheckoutStore } from "@/features/checkout/store";
import { getCouponErrorMessage } from "@/features/checkout/utils";
import { cn } from "@/lib/utils";

const couponFormSchema = z.object({
  code: cartCouponCodeSchema,
});

type CouponFormValues = z.infer<typeof couponFormSchema>;

type CouponInputProps = {
  readonly className?: string;
};

function CouponInput({ className }: CouponInputProps) {
  const { data: cart } = useCart();
  const appliedCoupon = useCheckoutStore((state) => state.appliedCoupon);
  const setAppliedCoupon = useCheckoutStore((state) => state.setAppliedCoupon);
  const clearAppliedCoupon = useCheckoutStore(
    (state) => state.clearAppliedCoupon,
  );

  const applyCouponMutation = useApplyCheckoutCoupon();
  const removeCouponMutation = useRemoveCheckoutCoupon();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CouponFormValues>({
    resolver: zodResolver(couponFormSchema),
    defaultValues: { code: "" },
  });

  const codeValue = watch("code");

  // Keep checkout coupon state aligned with the cart coupon.
  useEffect(() => {
    if (!cart) {
      return;
    }

    if (cart.coupon) {
      if (
        appliedCoupon?.code !== cart.coupon.code ||
        appliedCoupon.discount !== cart.discount
      ) {
        setAppliedCoupon({
          code: cart.coupon.code,
          discount: cart.discount,
          message: CHECKOUT_LABELS.couponApplied,
        });
      }
      return;
    }

    if (appliedCoupon) {
      clearAppliedCoupon();
    }
  }, [appliedCoupon, cart, clearAppliedCoupon, setAppliedCoupon]);

  const onSubmit = handleSubmit(async (values) => {
    applyCouponMutation.reset();

    try {
      await applyCouponMutation.mutateAsync(values.code);
      reset();
    } catch {
      // Error is surfaced inline via mutation state.
    }
  });

  const handleRemove = async () => {
    removeCouponMutation.reset();
    applyCouponMutation.reset();

    try {
      await removeCouponMutation.mutateAsync();
      reset();
    } catch {
      // Error is surfaced inline via mutation state.
    }
  };

  const isApplying = isSubmitting || applyCouponMutation.isPending;
  const isRemoving = removeCouponMutation.isPending;
  const isBusy = isApplying || isRemoving;

  const enteredCode = (codeValue ?? "").trim().toUpperCase();
  const isSameAsApplied =
    Boolean(appliedCoupon) &&
    enteredCode.length > 0 &&
    enteredCode === appliedCoupon?.code;

  const formError = errors.code?.message;
  const applyError = applyCouponMutation.isError
    ? getCouponErrorMessage(applyCouponMutation.error)
    : null;
  const removeError = removeCouponMutation.isError
    ? getCouponErrorMessage(removeCouponMutation.error)
    : null;
  const errorMessage = formError ?? applyError ?? removeError;

  if (appliedCoupon) {
    return (
      <div
        className={cn("space-y-3", className)}
        aria-label="Applied coupon"
      >
        <div className="space-y-2">
          <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <output className="contents">
              {appliedCoupon.message || CHECKOUT_LABELS.couponApplied}
            </output>
          </p>
          <div className="border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3">
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-sm font-semibold tracking-wide">
                {appliedCoupon.code}
              </p>
              <p className="text-muted-foreground text-xs">
                {CART_LABELS.discount}: −
                {formatPrice(
                  appliedCoupon.discount,
                  cart?.currency ?? "USD",
                )}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isBusy}
              onClick={() => {
                void handleRemove();
              }}
              className="rounded-full"
            >
              {isRemoving ? (
                <>
                  <Spinner className="size-4" />
                  Removing...
                </>
              ) : (
                CHECKOUT_LABELS.removeCoupon
              )}
            </Button>
          </div>
        </div>
        {removeError ? (
          <p className="text-destructive text-sm" role="alert">
            {removeError}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-3", className)}
      aria-label="Coupon form"
    >
      <div className="space-y-2">
        <Label htmlFor="checkout-coupon-code">{CART_LABELS.couponLabel}</Label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            id="checkout-coupon-code"
            placeholder={CART_LABELS.couponPlaceholder}
            disabled={isBusy}
            aria-invalid={Boolean(errorMessage)}
            autoComplete="off"
            className="h-10 flex-1 rounded-full"
            {...register("code")}
          />
          <Button
            type="submit"
            variant="outline"
            disabled={isBusy || isSameAsApplied || !enteredCode}
            className="h-10 shrink-0 rounded-full px-5"
          >
            {isApplying ? (
              <>
                <Spinner className="size-4" />
                {CHECKOUT_LABELS.applyingCoupon}
              </>
            ) : (
              CART_LABELS.applyCoupon
            )}
          </Button>
        </div>
        {errorMessage ? (
          <p className="text-destructive text-sm" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}

export { CouponInput };
