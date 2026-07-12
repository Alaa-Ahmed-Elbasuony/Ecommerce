import type { AddressLabel } from "@/features/address-book/types";

export const ADDRESS_BOOK_ROUTES = {
  addresses: "/account/addresses",
} as const;

export const ADDRESS_BOOK_QUERY_KEYS = {
  all: ["address-book"] as const,
  list: () => [...ADDRESS_BOOK_QUERY_KEYS.all, "list"] as const,
} as const;

export const ADDRESS_BOOK_MUTATION_KEYS = {
  create: () => [...ADDRESS_BOOK_QUERY_KEYS.all, "create"] as const,
  update: (id: string) =>
    [...ADDRESS_BOOK_QUERY_KEYS.all, "update", id] as const,
  delete: (id: string) =>
    [...ADDRESS_BOOK_QUERY_KEYS.all, "delete", id] as const,
  setDefaultShipping: (id: string) =>
    [...ADDRESS_BOOK_QUERY_KEYS.all, "set-default-shipping", id] as const,
  setDefaultBilling: (id: string) =>
    [...ADDRESS_BOOK_QUERY_KEYS.all, "set-default-billing", id] as const,
} as const;

export const ADDRESS_BOOK_QUERY_STALE_TIME_MS = 60_000;
export const ADDRESS_BOOK_QUERY_RETRY_COUNT = 2;

export const ADDRESS_BOOK_MOCK_STORAGE_KEY = "ecommerce:address-book";
export const ADDRESS_BOOK_MOCK_NETWORK_DELAY_MS = 350;

export const ADDRESS_LABEL_OPTIONS: ReadonlyArray<{
  value: AddressLabel;
  label: string;
}> = [
  { value: "home", label: "Home" },
  { value: "work", label: "Work" },
  { value: "other", label: "Other" },
] as const;

export const ADDRESS_BOOK_LABELS = {
  pageTitle: "Address Book",
  pageDescription:
    "Manage your saved shipping and billing addresses for faster checkout.",
  eyebrow: "Account",
  addAddress: "Add address",
  editAddress: "Edit address",
  deleteAddress: "Delete address",
  saveAddress: "Save address",
  savingAddress: "Saving address",
  cancel: "Cancel",
  close: "Close",
  loading: "Loading addresses",
  emptyTitle: "No saved addresses",
  emptyDescription:
    "Add an address to speed up checkout and keep your delivery details in one place.",
  errorTitle: "Unable to load addresses",
  retry: "Try again",
  deleteTitle: "Delete address",
  deleteDescription:
    "This address will be permanently removed from your account. This action cannot be undone.",
  confirmDelete: "Delete address",
  deleting: "Deleting",
  setDefaultShipping: "Set as default shipping",
  setDefaultBilling: "Set as default billing",
  defaultShipping: "Default shipping",
  defaultBilling: "Default billing",
  edit: "Edit",
  delete: "Delete",
  firstName: "First name",
  lastName: "Last name",
  phone: "Phone number",
  country: "Country",
  state: "State / region",
  city: "City",
  street: "Street address",
  building: "Building",
  apartment: "Apartment / suite",
  postalCode: "Postal code",
  label: "Label",
  addressCreated: "Address saved successfully.",
  addressUpdated: "Address updated successfully.",
  addressDeleted: "Address deleted successfully.",
  defaultShippingUpdated: "Default shipping address updated.",
  defaultBillingUpdated: "Default billing address updated.",
  addAddressModalTitle: "Add a new address",
  editAddressModalTitle: "Edit address",
  addressListLabel: "Saved addresses",
} as const;
