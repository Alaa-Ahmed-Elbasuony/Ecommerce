import type { QueryClient } from "@tanstack/react-query";

import { ADDRESS_BOOK_QUERY_KEYS } from "@/features/address-book/constants";
import type { Address, CreateAddressRequest } from "@/features/address-book/types";

export function getAddressesSnapshot(
  queryClient: QueryClient,
): Address[] | undefined {
  return queryClient.getQueryData<Address[]>(ADDRESS_BOOK_QUERY_KEYS.list());
}

export function setAddressesSnapshot(
  queryClient: QueryClient,
  addresses: Address[] | undefined,
): void {
  queryClient.setQueryData(ADDRESS_BOOK_QUERY_KEYS.list(), addresses);
}

export async function cancelAddressBookQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({ queryKey: ADDRESS_BOOK_QUERY_KEYS.all });
}

export function createAddressWithAdded(
  current: Address[] | undefined,
  address: Address,
): Address[] {
  return [...(current ?? []), address];
}

export function createAddressWithUpdated(
  current: Address[] | undefined,
  address: Address,
): Address[] {
  return (current ?? []).map((item) => (item.id === address.id ? address : item));
}

export function createAddressWithRemoved(
  current: Address[] | undefined,
  addressId: string,
): Address[] {
  return (current ?? []).filter((item) => item.id !== addressId);
}

export function createAddressWithDefaultShipping(
  current: Address[] | undefined,
  addressId: string,
): Address[] {
  return (current ?? []).map((item) => ({
    ...item,
    isDefaultShipping: item.id === addressId,
  }));
}

export function createAddressWithDefaultBilling(
  current: Address[] | undefined,
  addressId: string,
): Address[] {
  return (current ?? []).map((item) => ({
    ...item,
    isDefaultBilling: item.id === addressId,
  }));
}

export function createOptimisticAddress(
  input: CreateAddressRequest,
  id: string,
  existingCount = 0,
): Address {
  const isFirstAddress = existingCount === 0;

  return {
    id,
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
    isDefaultShipping: input.isDefaultShipping ?? isFirstAddress,
    isDefaultBilling: input.isDefaultBilling ?? isFirstAddress,
  };
}

export function mergeAddressUpdate(
  current: Address | undefined,
  updates: Partial<Address>,
): Address | undefined {
  if (!current) {
    return current;
  }

  return {
    ...current,
    ...updates,
    apartment:
      updates.apartment !== undefined
        ? updates.apartment
        : current.apartment,
  };
}
