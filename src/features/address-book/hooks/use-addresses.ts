"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { authTokenManager } from "@/shared/api/auth/token-manager";
import {
  ADDRESS_BOOK_MUTATION_KEYS,
  ADDRESS_BOOK_QUERY_KEYS,
  ADDRESS_BOOK_QUERY_RETRY_COUNT,
  ADDRESS_BOOK_QUERY_STALE_TIME_MS,
} from "@/features/address-book/constants";
import { addressBookService } from "@/features/address-book/services";
import type {
  AddressMutationContext,
  CreateAddressRequest,
  UpdateAddressRequest,
} from "@/features/address-book/types";
import {
  cancelAddressBookQueries,
  createAddressWithAdded,
  createAddressWithDefaultBilling,
  createAddressWithDefaultShipping,
  createAddressWithRemoved,
  createAddressWithUpdated,
  createOptimisticAddress,
  getAddressesSnapshot,
  mergeAddressUpdate,
  setAddressesSnapshot,
} from "@/features/address-book/utils";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseAddressesOptions = {
  enabled?: boolean;
};

async function prepareAddressBookOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<AddressMutationContext> {
  await cancelAddressBookQueries(queryClient);

  return {
    previousAddresses: getAddressesSnapshot(queryClient),
  };
}

export function useAddresses(options: UseAddressesOptions = {}) {
  const { enabled = authTokenManager.hasAccessToken() } = options;

  return useQuery({
    queryKey: ADDRESS_BOOK_QUERY_KEYS.list(),
    queryFn: () => addressBookService.getAddresses(),
    enabled,
    staleTime: ADDRESS_BOOK_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < ADDRESS_BOOK_QUERY_RETRY_COUNT;
    },
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ADDRESS_BOOK_MUTATION_KEYS.create(),
    mutationFn: (input: CreateAddressRequest) =>
      addressBookService.createAddress(input),
    onMutate: async (input) => {
      const context = await prepareAddressBookOptimisticUpdate(queryClient);
      const optimisticId = `temp-${crypto.randomUUID()}`;
      const optimisticAddress = createOptimisticAddress(
        input,
        optimisticId,
        context.previousAddresses?.length ?? 0,
      );
      const nextAddresses = createAddressWithAdded(
        context.previousAddresses,
        optimisticAddress,
      );
      let normalized = nextAddresses;

      if (optimisticAddress.isDefaultShipping) {
        normalized = createAddressWithDefaultShipping(normalized, optimisticId);
      }

      if (optimisticAddress.isDefaultBilling) {
        normalized = createAddressWithDefaultBilling(normalized, optimisticId);
      }

      setAddressesSnapshot(queryClient, normalized);

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousAddresses) {
        setAddressesSnapshot(queryClient, context.previousAddresses);
      }
    },
    onSuccess: (address) => {
      const current = getAddressesSnapshot(queryClient) ?? [];
      const withoutTemp = current.filter((item) => !item.id.startsWith("temp-"));
      let next = createAddressWithAdded(withoutTemp, address);

      if (address.isDefaultShipping) {
        next = createAddressWithDefaultShipping(next, address.id);
      }
      if (address.isDefaultBilling) {
        next = createAddressWithDefaultBilling(next, address.id);
      }

      setAddressesSnapshot(queryClient, next);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ADDRESS_BOOK_QUERY_KEYS.all,
      });
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ADDRESS_BOOK_MUTATION_KEYS.update("address"),
    mutationFn: (input: UpdateAddressRequest) =>
      addressBookService.updateAddress(input),
    onMutate: async (input) => {
      const context = await prepareAddressBookOptimisticUpdate(queryClient);
      const current = context.previousAddresses?.find(
        (address) => address.id === input.id,
      );
      const optimisticAddress = mergeAddressUpdate(current, {
        firstName: input.firstName,
        lastName: input.lastName,
        phone: input.phone,
        country: input.country,
        state: input.state,
        city: input.city,
        street: input.street,
        building: input.building,
        apartment: input.apartment?.trim() ? input.apartment.trim() : null,
        postalCode: input.postalCode,
        label: input.label,
      });

      if (optimisticAddress) {
        setAddressesSnapshot(
          queryClient,
          createAddressWithUpdated(context.previousAddresses, optimisticAddress),
        );
      }

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousAddresses) {
        setAddressesSnapshot(queryClient, context.previousAddresses);
      }
    },
    onSuccess: (address) => {
      let next = createAddressWithUpdated(
        getAddressesSnapshot(queryClient),
        address,
      );

      if (address.isDefaultShipping) {
        next = createAddressWithDefaultShipping(next, address.id);
      }
      if (address.isDefaultBilling) {
        next = createAddressWithDefaultBilling(next, address.id);
      }

      setAddressesSnapshot(queryClient, next);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ADDRESS_BOOK_QUERY_KEYS.all,
      });
    },
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ADDRESS_BOOK_MUTATION_KEYS.delete("address"),
    mutationFn: (id: string) => addressBookService.deleteAddress(id),
    onMutate: async (id) => {
      const context = await prepareAddressBookOptimisticUpdate(queryClient);
      setAddressesSnapshot(
        queryClient,
        createAddressWithRemoved(context.previousAddresses, id),
      );

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousAddresses) {
        setAddressesSnapshot(queryClient, context.previousAddresses);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ADDRESS_BOOK_QUERY_KEYS.all,
      });
    },
  });
}

export function useSetDefaultShipping() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ADDRESS_BOOK_MUTATION_KEYS.setDefaultShipping("address"),
    mutationFn: (id: string) => addressBookService.setDefaultShipping(id),
    onMutate: async (id) => {
      const context = await prepareAddressBookOptimisticUpdate(queryClient);
      setAddressesSnapshot(
        queryClient,
        createAddressWithDefaultShipping(context.previousAddresses, id),
      );

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousAddresses) {
        setAddressesSnapshot(queryClient, context.previousAddresses);
      }
    },
    onSuccess: (address) => {
      setAddressesSnapshot(
        queryClient,
        createAddressWithDefaultShipping(
          getAddressesSnapshot(queryClient),
          address.id,
        ),
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ADDRESS_BOOK_QUERY_KEYS.all,
      });
    },
  });
}

export function useSetDefaultBilling() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ADDRESS_BOOK_MUTATION_KEYS.setDefaultBilling("address"),
    mutationFn: (id: string) => addressBookService.setDefaultBilling(id),
    onMutate: async (id) => {
      const context = await prepareAddressBookOptimisticUpdate(queryClient);
      setAddressesSnapshot(
        queryClient,
        createAddressWithDefaultBilling(context.previousAddresses, id),
      );

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousAddresses) {
        setAddressesSnapshot(queryClient, context.previousAddresses);
      }
    },
    onSuccess: (address) => {
      setAddressesSnapshot(
        queryClient,
        createAddressWithDefaultBilling(
          getAddressesSnapshot(queryClient),
          address.id,
        ),
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ADDRESS_BOOK_QUERY_KEYS.all,
      });
    },
  });
}
