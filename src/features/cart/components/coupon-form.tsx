"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CART_LABELS } from "@/features/cart/constants";
import { useApplyCartCoupon } from "@/features/cart/hooks";
import { cartCouponCodeSchema } from "@/features/cart/schemas";
import { getCartErrorMessage } from "@/features/cart/utils";
import { cn } from "@/lib/utils";

const couponFormSchema = z.object({
  code: cartCouponCodeSchema,
});

type CouponFormValues = z.infer<typeof couponFormSchema>;

type CouponFormProps = {
  className?: string;
};

function CouponForm({ className }: CouponFormProps) {
  const applyCouponMutation = useApplyCartCoupon();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CouponFormValues>({
    resolver: zodResolver(couponFormSchema),
    defaultValues: { code: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await applyCouponMutation.mutateAsync(values.code);
    } catch {
      // Error surfaced below via mutation state.
    }
  });

  const isLoading = isSubmitting || applyCouponMutation.isPending;
  const formError = applyCouponMutation.isError
    ? getCartErrorMessage(applyCouponMutation.error)
    : errors.code?.message;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-3", className)}
      aria-label="Coupon form"
    >
      <div className="space-y-2">
        <Label htmlFor="coupon-code">{CART_LABELS.couponLabel}</Label>
        <div className="flex gap-2">
          <Input
            id="coupon-code"
            placeholder={CART_LABELS.couponPlaceholder}
            disabled={isLoading}
            aria-invalid={Boolean(errors.code)}
            {...register("code")}
          />
          <Button type="submit" variant="outline" disabled={isLoading}>
            {CART_LABELS.applyCoupon}
          </Button>
        </div>
        {formError ? (
          <p className="text-destructive text-sm" role="alert">
            {formError}
          </p>
        ) : null}
      </div>
    </form>
  );
}

export { CouponForm };
