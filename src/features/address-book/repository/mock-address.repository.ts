import {
  ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS,
  ADDRESS_BOOK_MOCK_STORAGE_KEY,
} from "@/features/address-book/constants";
import { MOCK_ADDRESSES_SEED } from "@/features/address-book/repository/mock-addresses.data";
import type { AddressRepository } from "@/features/address-book/repository/address.repository";
import type { AddressApiResponse } from "@/features/address-book/schemas";
import type {
  Address,
  CreateAddressRequest,
  UpdateAddressRequest,
} from "@/features/address-book/types";
import { mapAddressApiResponseToAddress } from "@/features/address-book/utils/address-display";
import { AddressBookBusinessError } from "@/features/address-book/utils/address-book-errors";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function readStoredAddresses(): AddressApiResponse[] {
  if (!isBrowserEnvironment()) {
    return MOCK_ADDRESSES_SEED.map((address) => ({ ...address }));
  }

  try {
    const raw = window.localStorage.getItem(ADDRESS_BOOK_MOCK_STORAGE_KEY);

    if (!raw) {
      return MOCK_ADDRESSES_SEED.map((address) => ({ ...address }));
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return MOCK_ADDRESSES_SEED.map((address) => ({ ...address }));
    }

    return parsed as AddressApiResponse[];
  } catch {
    return MOCK_ADDRESSES_SEED.map((address) => ({ ...address }));
  }
}

function writeStoredAddresses(addresses: AddressApiResponse[]): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(
    ADDRESS_BOOK_MOCK_STORAGE_KEY,
    JSON.stringify(addresses),
  );
}

function toAddress(apiAddress: AddressApiResponse): Address {
  return mapAddressApiResponseToAddress(apiAddress);
}

function toAddresses(apiAddresses: AddressApiResponse[]): Address[] {
  return apiAddresses.map(toAddress);
}

function normalizeApartment(value?: string): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function createApiAddress(
  input: CreateAddressRequest,
  id: string,
  existing: AddressApiResponse[],
): AddressApiResponse {
  const isFirstAddress = existing.length === 0;
  const isDefaultShipping = input.isDefaultShipping ?? isFirstAddress;
  const isDefaultBilling = input.isDefaultBilling ?? isFirstAddress;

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
    apartment: normalizeApartment(input.apartment),
    postalCode: input.postalCode,
    label: input.label,
    isDefaultShipping,
    isDefaultBilling,
  };
}

function applyDefaultFlags(
  addresses: AddressApiResponse[],
  nextAddress: AddressApiResponse,
): AddressApiResponse[] {
  return addresses.map((address) => {
    if (address.id === nextAddress.id) {
      return nextAddress;
    }

    return {
      ...address,
      isDefaultShipping: nextAddress.isDefaultShipping
        ? false
        : address.isDefaultShipping,
      isDefaultBilling: nextAddress.isDefaultBilling
        ? false
        : address.isDefaultBilling,
    };
  });
}

function findAddressOrThrow(
  addresses: AddressApiResponse[],
  id: string,
): AddressApiResponse {
  const address = addresses.find((item) => item.id === id);

  if (!address) {
    throw new AddressBookBusinessError(
      "address_not_found",
      "Address not found.",
    );
  }

  return address;
}

function promoteDefaultsAfterDelete(
  addresses: AddressApiResponse[],
): AddressApiResponse[] {
  if (addresses.length === 0) {
    return addresses;
  }

  const hasDefaultShipping = addresses.some((item) => item.isDefaultShipping);
  const hasDefaultBilling = addresses.some((item) => item.isDefaultBilling);

  return addresses.map((address, index) => ({
    ...address,
    isDefaultShipping: hasDefaultShipping
      ? address.isDefaultShipping
      : index === 0,
    isDefaultBilling: hasDefaultBilling ? address.isDefaultBilling : index === 0,
  }));
}

export class MockAddressRepository implements AddressRepository {
  async getAddresses(): Promise<Address[]> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);
    return toAddresses(readStoredAddresses());
  }

  async createAddress(input: CreateAddressRequest): Promise<Address> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);

    const current = readStoredAddresses();
    const id = `addr-${crypto.randomUUID()}`;
    const created = createApiAddress(input, id, current);
    const normalized = applyDefaultFlags(current, created);

    writeStoredAddresses([...normalized, created]);
    return toAddress(created);
  }

  async updateAddress(input: UpdateAddressRequest): Promise<Address> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);

    const current = readStoredAddresses();
    const existing = findAddressOrThrow(current, input.id);
    const updated: AddressApiResponse = {
      ...existing,
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
      country: input.country,
      state: input.state,
      city: input.city,
      street: input.street,
      building: input.building,
      apartment: normalizeApartment(input.apartment),
      postalCode: input.postalCode,
      label: input.label,
      isDefaultShipping: input.isDefaultShipping ?? existing.isDefaultShipping,
      isDefaultBilling: input.isDefaultBilling ?? existing.isDefaultBilling,
    };

    const next = current.map((address) => {
      if (address.id === updated.id) {
        return updated;
      }

      return {
        ...address,
        isDefaultShipping: updated.isDefaultShipping
          ? false
          : address.isDefaultShipping,
        isDefaultBilling: updated.isDefaultBilling
          ? false
          : address.isDefaultBilling,
      };
    });

    writeStoredAddresses(next);
    return toAddress(updated);
  }

  async deleteAddress(id: string): Promise<void> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);

    const current = readStoredAddresses();
    findAddressOrThrow(current, id);

    const remaining = promoteDefaultsAfterDelete(
      current.filter((address) => address.id !== id),
    );

    writeStoredAddresses(remaining);
  }

  async setDefaultShipping(id: string): Promise<Address> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);

    const current = readStoredAddresses();
    findAddressOrThrow(current, id);

    const next = current.map((address) => ({
      ...address,
      isDefaultShipping: address.id === id,
    }));

    writeStoredAddresses(next);
    return toAddress(findAddressOrThrow(next, id));
  }

  async setDefaultBilling(id: string): Promise<Address> {
    await mockNetworkDelay(ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS);

    const current = readStoredAddresses();
    findAddressOrThrow(current, id);

    const next = current.map((address) => ({
      ...address,
      isDefaultBilling: address.id === id,
    }));

    writeStoredAddresses(next);
    return toAddress(findAddressOrThrow(next, id));
  }
}

export function resetMockAddresses(): Address[] {
  const seed = MOCK_ADDRESSES_SEED.map((address) => ({ ...address }));
  writeStoredAddresses(seed);
  return toAddresses(seed);
}
