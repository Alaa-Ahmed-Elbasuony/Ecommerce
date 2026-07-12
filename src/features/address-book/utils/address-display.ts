import type { AddressApiResponse } from "@/features/address-book/schemas";
import type { Address, AddressLabel } from "@/features/address-book/types";
import { ADDRESS_LABEL_OPTIONS } from "@/features/address-book/constants";
import type { AddressFormValues } from "@/features/address-book/schemas";

export function mapAddressApiResponseToAddress(
  validated: AddressApiResponse,
): Address {
  return {
    id: validated.id,
    firstName: validated.firstName,
    lastName: validated.lastName,
    phone: validated.phone,
    country: validated.country,
    state: validated.state,
    city: validated.city,
    street: validated.street,
    building: validated.building,
    apartment: validated.apartment,
    postalCode: validated.postalCode,
    label: validated.label,
    isDefaultShipping: validated.isDefaultShipping,
    isDefaultBilling: validated.isDefaultBilling,
  };
}

export function buildAddressFullName(address: Pick<Address, "firstName" | "lastName">): string {
  return `${address.firstName.trim()} ${address.lastName.trim()}`.trim();
}

export function formatAddressLabel(label: AddressLabel): string {
  const option = ADDRESS_LABEL_OPTIONS.find((item) => item.value === label);
  return option?.label ?? label;
}

export function formatAddressLines(address: Address): string[] {
  const lines = [
    buildAddressFullName(address),
    address.phone,
    address.street,
    address.building,
  ];

  if (address.apartment) {
    lines.push(address.apartment);
  }

  lines.push(
    `${address.city}, ${address.state} ${address.postalCode}`,
    address.country,
  );

  return lines;
}

export function mapAddressToFormValues(address: Address): AddressFormValues {
  return {
    firstName: address.firstName,
    lastName: address.lastName,
    phone: address.phone,
    country: address.country,
    state: address.state,
    city: address.city,
    street: address.street,
    building: address.building,
    apartment: address.apartment ?? "",
    postalCode: address.postalCode,
    label: address.label,
  };
}
