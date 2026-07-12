"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { WishlistBadge } from "@/features/wishlist/components/wishlist-badge";
import { WISHLIST_ROUTES } from "@/features/wishlist/constants";
import { cn } from "@/lib/utils";

type WishlistHeaderLinkProps = {
  className?: string;
};

function WishlistHeaderLink({ className }: WishlistHeaderLinkProps) {
  return (
    <Link
      href={WISHLIST_ROUTES.list}
      aria-label="Wishlist"
      title="Wishlist"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "relative hidden sm:inline-flex",
        className,
      )}
    >
      <Heart aria-hidden />
      <WishlistBadge className="absolute -top-1 -right-1" />
    </Link>
  );
}

export { WishlistHeaderLink };
