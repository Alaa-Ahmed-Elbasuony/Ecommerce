export type AddressLabel = "home" | "work" | "other";

export type Address = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  street: string;
  building: string;
  apartment: string | null;
  postalCode: string;
  label: AddressLabel;
  isDefaultShipping: boolean;
  isDefaultBilling: boolean;
};

export type CreateAddressRequest = {
  firstName: string;
  lastName: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  street: string;
  building: string;
  apartment?: string;
  postalCode: string;
  label: AddressLabel;
  isDefaultShipping?: boolean;
  isDefaultBilling?: boolean;
};

export type UpdateAddressRequest = CreateAddressRequest & {
  id: string;
};

export type SetDefaultAddressType = "shipping" | "billing";

export type AddressMutationContext = {
  previousAddresses: Address[] | undefined;
};
