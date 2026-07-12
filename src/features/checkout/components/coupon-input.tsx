"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { CART_LABELS } from "@/features/cart/constants";
import { useApplyCartCoupon } from "@/features/cart/hooks";
import { cartCouponCodeSchema } from "@/features/cart/schemas";
import { getCartErrorMessage } from "@/features/cart/utils";
import { toast } from "@/hooks/use-toast";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

const couponFormSchema = z.object({
  code: cartCouponCodeSchema,
});

type CouponFormValues = z.infer<typeof couponFormSchema>;

type CouponInputProps = {
  className?: string;
};

function CouponInput({ className }: CouponInputProps) {
  const applyCouponMutation = useApplyCartCoupon();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CouponFormValues>({
    resolver: zodResolver(couponFormSchema),
    defaultValues: { code: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await applyCouponMutation.mutateAsync(values.code);
      reset();
      toast.success(CHECKOUT_LABELS.couponApplied);
    } catch (error) {
      toast.error(CHECKOUT_LABELS.couponFailed, {
        description: getCartErrorMessage(error),
      });
    }
  });

  const isLoading = isSubmitting || applyCouponMutation.isPending;
  const formError = errors.code?.message;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-3", className)}
      aria-label="Coupon form"
    >
      <div className="space-y-2">
        <Label htmlFor="checkout-coupon-code">{CART_LABELS.couponLabel}</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="checkout-coupon-code"
            placeholder={CART_LABELS.couponPlaceholder}
            disabled={isLoading}
            aria-invalid={Boolean(formError)}
            className="h-10 flex-1 rounded-xl"
            {...register("code")}
          />
          <Button
            type="submit"
            variant="outline"
            disabled={isLoading}
            className="shrink-0"
          >
            {isLoading ? (
              <>
                <Spinner className="size-4" />
                Applying...
              </>
            ) : (
              CART_LABELS.applyCoupon
            )}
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

export { CouponInput };
