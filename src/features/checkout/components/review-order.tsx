"use client";

import Image from "next/image";
import { useFormContext, useWatch } from "react-hook-form";

import { AddressCard } from "@/features/checkout/components/address-card";
import { CouponInput } from "@/features/checkout/components/coupon-input";
import {
  CHECKOUT_LABELS,
  PAYMENT_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import {
  normalizeCheckoutInput,
  resolveCheckoutFormValues,
} from "@/features/checkout/utils";
import { useCart } from "@/features/cart/hooks";
import { CART_LABELS } from "@/features/cart/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type ReviewOrderProps = {
  className?: string;
};

function ReviewOrder({ className }: ReviewOrderProps) {
  const { control } = useFormContext<CheckoutFormValues>();
  const values = useWatch({ control });
  const normalized = normalizeCheckoutInput(resolveCheckoutFormValues(values));
  const { data: cart } = useCart();

  const paymentMethod = PAYMENT_METHODS.find(
    (method) => method.id === normalized.paymentMethodId,
  );

  return (
    <section
      data-slot="review-order"
      className={cn("space-y-6", className)}
      aria-label={CHECKOUT_LABELS.reviewTitle}
    >
      <h2 className="text-lg font-semibold">{CHECKOUT_LABELS.reviewTitle}</h2>

      <AddressCard
        title={CHECKOUT_LABELS.shippingTitle}
        address={normalized.shippingAddress}
      />
      <AddressCard
        title={CHECKOUT_LABELS.billingTitle}
        address={normalized.billingAddress}
      />

      <div className="border-border bg-card space-y-2 rounded-xl border p-4 text-sm">
        <h3 className="font-semibold">{CHECKOUT_LABELS.paymentTitle}</h3>
        <p>{paymentMethod?.label ?? normalized.paymentMethodId}</p>
        {normalized.paymentMethodId === "card" ? (
          <p className="text-muted-foreground text-xs">
            Card ending in{" "}
            {normalized.paymentDetails.cardNumber.replace(/\D/g, "").slice(-4) ||
              "****"}
          </p>
        ) : null}
      </div>

      {cart && cart.items.length > 0 ? (
        <div className="border-border bg-card space-y-3 rounded-xl border p-4">
          <h3 className="text-sm font-semibold">Cart items</h3>
          <ul className="space-y-3">
            {cart.items.map((item) => (
              <li key={item.id} className="flex gap-3 text-sm">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={item.thumbnail}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="font-medium">{item.title}</p>
                  {item.color ? (
                    <p className="text-muted-foreground text-xs">
                      Color: {item.color}
                    </p>
                  ) : null}
                  {item.size ? (
                    <p className="text-muted-foreground text-xs">
                      Size: {item.size}
                    </p>
                  ) : null}
                  <p className="text-muted-foreground text-xs">
                    {CART_LABELS.quantityLabel}: {item.quantity}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium">
                    {formatPrice(item.totalPrice, cart.currency)}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {formatPrice(item.unitPrice, cart.currency)} each
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <dl className="border-border space-y-2 border-t pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{CART_LABELS.subtotal}</dt>
              <dd>{formatPrice(cart.subtotal, cart.currency)}</dd>
            </div>
            {cart.discount > 0 ? (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">{CART_LABELS.discount}</dt>
                <dd>-{formatPrice(cart.discount, cart.currency)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{CART_LABELS.shipping}</dt>
              <dd>{formatPrice(cart.shipping, cart.currency)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{CART_LABELS.tax}</dt>
              <dd>{formatPrice(cart.tax, cart.currency)}</dd>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold">
              <dt>{CHECKOUT_LABELS.grandTotal}</dt>
              <dd>{formatPrice(cart.total, cart.currency)}</dd>
            </div>
          </dl>
        </div>
      ) : null}

      <CouponInput />
    </section>
  );
}

export { ReviewOrder };
