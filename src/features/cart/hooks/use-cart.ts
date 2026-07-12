"use client";

import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  CART_MUTATION_KEYS,
  CART_QUERY_KEYS,
  CART_QUERY_RETRY_COUNT,
  CART_QUERY_STALE_TIME_MS,
} from "@/features/cart/constants";
import { cartService } from "@/features/cart/services";
import type { CartMutationContext } from "@/features/cart/types";
import {
  cancelCartQueries,
  createCartWithItemAdded,
  createCartWithItemRemoved,
  createCartWithQuantityUpdated,
  createEmptyCart,
  getCartItemCount,
  getCartSnapshot,
  setCartSnapshot,
} from "@/features/cart/utils";
import { productService } from "@/features/products/services/product.service";
import type { Product } from "@/features/products/types";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseCartOptions = {
  enabled?: boolean;
};

type AddToCartVariables = {
  productId: string;
  quantity?: number;
  product?: Product;
};

type UpdateCartItemVariables = {
  itemId: string;
  quantity: number;
};

async function prepareCartOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<CartMutationContext> {
  await cancelCartQueries(queryClient);

  return {
    previousCart: getCartSnapshot(queryClient),
  };
}

export function useCart(options: UseCartOptions = {}) {
  return useQuery({
    queryKey: CART_QUERY_KEYS.detail(),
    queryFn: () => cartService.getCart(),
    enabled: options.enabled ?? true,
    staleTime: CART_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < CART_QUERY_RETRY_COUNT;
    },
  });
}

export function useCartCount(options: UseCartOptions = {}) {
  return useQuery({
    queryKey: CART_QUERY_KEYS.detail(),
    queryFn: () => cartService.getCart(),
    enabled: options.enabled ?? true,
    staleTime: CART_QUERY_STALE_TIME_MS,
    retry: CART_QUERY_RETRY_COUNT,
    select: getCartItemCount,
  });
}

export function useAddToCart(productId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: productId
      ? CART_MUTATION_KEYS.add(productId)
      : [...CART_QUERY_KEYS.all, "add"],
    mutationFn: async ({ productId: requestedProductId, quantity }: AddToCartVariables) =>
      cartService.addItem({
        productId: requestedProductId,
        quantity,
      }),
    onMutate: async (variables) => {
      const context = await prepareCartOptimisticUpdate(queryClient);
      let product = variables.product;

      if (!product) {
        const products = await productService.getProductsByIds([
          variables.productId,
        ]);
        product = products[0];
      }

      if (product) {
        const nextCart = createCartWithItemAdded(
          context.previousCart,
          product,
          variables.quantity ?? 1,
        );
        setCartSnapshot(queryClient, nextCart);
      }

      return context;
    },
    onSuccess: (cart) => {
      setCartSnapshot(queryClient, cart);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousCart) {
        setCartSnapshot(queryClient, context.previousCart);
      }
    },
  });
}

export function useUpdateCartItem(itemId?: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: itemId
      ? CART_MUTATION_KEYS.update(itemId)
      : [...CART_QUERY_KEYS.all, "update"],
    mutationFn: ({ itemId: requestedItemId, quantity }: UpdateCartItemVariables) =>
      cartService.updateQuantity({
        itemId: requestedItemId,
        quantity,
      }),
    onMutate: async (variables) => {
      const context = await prepareCartOptimisticUpdate(queryClient);
      const nextCart = createCartWithQuantityUpdated(
        context.previousCart,
        variables.itemId,
        variables.quantity,
      );

      setCartSnapshot(queryClient, nextCart);

      return context;
    },
    onSuccess: (cart) => {
      setCartSnapshot(queryClient, cart);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousCart) {
        setCartSnapshot(queryClient, context.previousCart);
      }
    },
  });

  const scopedPendingCount = useIsMutating({
    mutationKey: itemId
      ? CART_MUTATION_KEYS.update(itemId)
      : [...CART_QUERY_KEYS.all, "update"],
  });

  return {
    ...mutation,
    isPending:
      mutation.isPending || (itemId !== undefined && scopedPendingCount > 0),
  };
}

export function useRemoveCartItem(itemId?: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: itemId
      ? CART_MUTATION_KEYS.remove(itemId)
      : [...CART_QUERY_KEYS.all, "remove"],
    mutationFn: (requestedItemId: string) =>
      cartService.removeItem(requestedItemId),
    onMutate: async (requestedItemId) => {
      const context = await prepareCartOptimisticUpdate(queryClient);
      const nextCart = createCartWithItemRemoved(
        context.previousCart,
        requestedItemId,
      );

      setCartSnapshot(queryClient, nextCart);

      return context;
    },
    onSuccess: (cart) => {
      setCartSnapshot(queryClient, cart);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousCart) {
        setCartSnapshot(queryClient, context.previousCart);
      }
    },
  });

  const scopedPendingCount = useIsMutating({
    mutationKey: itemId
      ? CART_MUTATION_KEYS.remove(itemId)
      : [...CART_QUERY_KEYS.all, "remove"],
  });

  return {
    ...mutation,
    isPending:
      mutation.isPending || (itemId !== undefined && scopedPendingCount > 0),
  };
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: CART_MUTATION_KEYS.clear(),
    mutationFn: () => cartService.clearCart(),
    onMutate: async () => {
      const context = await prepareCartOptimisticUpdate(queryClient);
      const nextCart = createEmptyCart(context.previousCart);

      setCartSnapshot(queryClient, nextCart);

      return context;
    },
    onSuccess: (cart) => {
      setCartSnapshot(queryClient, cart);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousCart) {
        setCartSnapshot(queryClient, context.previousCart);
      }
    },
  });
}

export function useApplyCartCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: CART_MUTATION_KEYS.applyCoupon(),
    mutationFn: (code: string) => cartService.applyCoupon(code),
    onSuccess: (cart) => {
      setCartSnapshot(queryClient, cart);
    },
  });
}

export function useIsProductInCart(productId: string) {
  const { data: cart } = useCart();

  return cart?.items.some((item) => item.productId === productId) ?? false;
}

export type { AddToCartVariables, UpdateCartItemVariables };
