import { HttpAddressApi } from "@/features/address-book/api/http-address.api";
import {
  addressApiResponseSchema,
  addressListApiResponseSchema,
  createAddressApiRequestSchema,
  setDefaultAddressRequestSchema,
  updateAddressApiRequestSchema,
} from "@/features/address-book/schemas";
import type {
  Address,
  CreateAddressRequest,
  UpdateAddressRequest,
} from "@/features/address-book/types";
import { mapAddressApiResponseToAddress } from "@/features/address-book/utils/address-display";

export interface AddressRepository {
  getAddresses(): Promise<Address[]>;
  createAddress(input: CreateAddressRequest): Promise<Address>;
  updateAddress(input: UpdateAddressRequest): Promise<Address>;
  deleteAddress(id: string): Promise<void>;
  setDefaultShipping(id: string): Promise<Address>;
  setDefaultBilling(id: string): Promise<Address>;
}

export class HttpAddressRepository implements AddressRepository {
  constructor(private readonly api: HttpAddressApi = new HttpAddressApi()) {}

  async getAddresses(): Promise<Address[]> {
    const response = await this.api.getAddresses();
    const validated = addressListApiResponseSchema.parse(response);
    return validated.addresses.map(mapAddressApiResponseToAddress);
  }

  async createAddress(input: CreateAddressRequest): Promise<Address> {
    const payload = createAddressApiRequestSchema.parse({
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
      country: input.country,
      state: input.state,
      city: input.city,
      street: input.street,
      building: input.building,
      apartment: input.apartment,
      postalCode: input.postalCode,
      label: input.label,
      isDefaultShipping: input.isDefaultShipping,
      isDefaultBilling: input.isDefaultBilling,
    });
    const response = await this.api.createAddress(payload);
    const validated = addressApiResponseSchema.parse(response);
    return mapAddressApiResponseToAddress(validated);
  }

  async updateAddress(input: UpdateAddressRequest): Promise<Address> {
    const payload = updateAddressApiRequestSchema.parse({
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
      country: input.country,
      state: input.state,
      city: input.city,
      street: input.street,
      building: input.building,
      apartment: input.apartment,
      postalCode: input.postalCode,
      label: input.label,
      isDefaultShipping: input.isDefaultShipping,
      isDefaultBilling: input.isDefaultBilling,
    });
    const response = await this.api.updateAddress(input.id, payload);
    const validated = addressApiResponseSchema.parse(response);
    return mapAddressApiResponseToAddress(validated);
  }

  async deleteAddress(id: string): Promise<void> {
    await this.api.deleteAddress(id);
  }

  async setDefaultShipping(id: string): Promise<Address> {
    const payload = setDefaultAddressRequestSchema.parse({ type: "shipping" });
    const response = await this.api.setDefaultAddress(id, payload);
    const validated = addressApiResponseSchema.parse(response);
    return mapAddressApiResponseToAddress(validated);
  }

  async setDefaultBilling(id: string): Promise<Address> {
    const payload = setDefaultAddressRequestSchema.parse({ type: "billing" });
    const response = await this.api.setDefaultAddress(id, payload);
    const validated = addressApiResponseSchema.parse(response);
    return mapAddressApiResponseToAddress(validated);
  }
}
