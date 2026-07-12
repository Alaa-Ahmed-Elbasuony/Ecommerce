"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { AUTH_ROUTES } from "@/features/auth/constants";
import { cn } from "@/lib/utils";

const CartButton = dynamic(
  () =>
    import("@/features/cart/components/mini-cart").then(
      (module) => module.CartButton,
    ),
  {
    ssr: false,
    loading: () => (
      <span
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "opacity-60")}
        aria-hidden
      />
    ),
  },
);

const WishlistHeaderLink = dynamic(
  () =>
    import("@/features/wishlist/components/wishlist-header-link").then(
      (module) => module.WishlistHeaderLink,
    ),
  {
    ssr: false,
    loading: () => (
      <span
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "opacity-60")}
        aria-hidden
      />
    ),
  },
);

type HeaderActionsProps = {
  className?: string;
};

function HeaderActions({ className }: HeaderActionsProps) {
  return (
    <div
      className={cn("flex items-center gap-1", className)}
      aria-label="Header actions"
    >
      <WishlistHeaderLink />
      <CartButton className="hidden sm:inline-flex" />
      <Link
        href={AUTH_ROUTES.login}
        aria-label="Sign in"
        title="Sign in"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "hidden sm:inline-flex",
        )}
      >
        <UserRound aria-hidden />
      </Link>
    </div>
  );
}

export { HeaderActions };
