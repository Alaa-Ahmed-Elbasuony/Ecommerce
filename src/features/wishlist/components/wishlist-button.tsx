"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { Button } from "@/components/ui/button";
import { WishlistButtonLoading } from "@/features/wishlist/components/wishlist-button-loading";
import { WishlistIcon } from "@/features/wishlist/components/wishlist-icon";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { useToggleWishlist, useWishlist } from "@/features/wishlist/hooks";
import { getWishlistErrorMessage } from "@/features/wishlist/utils";
import { toast } from "@/hooks/use-toast";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { cn } from "@/lib/utils";

type WishlistButtonProps = {
  productId: string;
  className?: string;
  size?: "icon" | "icon-sm";
};

function WishlistButton({
  productId,
  className,
  size = "icon-sm",
}: WishlistButtonProps) {
  const router = useRouter();
  const isAuthenticated = authTokenManager.hasAccessToken();
  const { data: wishlist, isLoading, isError } = useWishlist({
    enabled: isAuthenticated,
  });
  const isWishlisted =
    wishlist?.items.some((item) => item.productId === productId) ?? false;
  const { mutate, isPending, error } = useToggleWishlist(productId);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();

      if (!isAuthenticated) {
        const params = new URLSearchParams({
          redirectTo: window.location.pathname + window.location.search,
        });
        router.push(`/login?${params.toString()}`);
        return;
      }

      mutate(undefined, {
        onSuccess: (result) => {
          toast.success(
            result.isWishlisted
              ? WISHLIST_LABELS.added
              : WISHLIST_LABELS.removed,
          );
        },
        onError: (mutationError) => {
          toast.error(getWishlistErrorMessage(mutationError));
        },
      });
    },
    [isAuthenticated, mutate, router],
  );

  if (isLoading && isAuthenticated) {
    return <WishlistButtonLoading className={className} />;
  }

  const label = isWishlisted ? WISHLIST_LABELS.remove : WISHLIST_LABELS.add;

  return (
    <div className="relative">
      <Button
        type="button"
        variant="secondary"
        size={size}
        aria-label={label}
        aria-pressed={isWishlisted}
        disabled={isPending}
        title={label}
        onClick={handleClick}
        className={cn(
          "bg-background/90 hover:bg-background shadow-sm backdrop-blur-sm",
          className,
        )}
      >
        <WishlistIcon isWishlisted={isWishlisted} />
        <span className="sr-only">{label}</span>
      </Button>
      {isError || error ? (
        <p className="sr-only" role="status">
          {getWishlistErrorMessage(error)}
        </p>
      ) : null}
    </div>
  );
}

export { WishlistButton };
