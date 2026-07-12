import { addressRepository } from "@/features/address-book/repository";
import {
  createAddressRequestSchema,
  updateAddressRequestSchema,
} from "@/features/address-book/schemas";
import type {
  Address,
  CreateAddressRequest,
  UpdateAddressRequest,
} from "@/features/address-book/types";
import { AddressBookBusinessError } from "@/features/address-book/utils/address-book-errors";

export class AddressBookService {
  constructor(private readonly repository = addressRepository) {}

  async getAddresses(): Promise<Address[]> {
    try {
      return await this.repository.getAddresses();
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "load_failed",
        "Unable to load your addresses right now. Please try again.",
      );
    }
  }

  async createAddress(input: CreateAddressRequest): Promise<Address> {
    const validated = createAddressRequestSchema.parse(input);

    try {
      return await this.repository.createAddress({
        ...validated,
        apartment: validated.apartment,
      });
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "create_failed",
        "Unable to save your address right now. Please try again.",
      );
    }
  }

  async updateAddress(input: UpdateAddressRequest): Promise<Address> {
    const validated = updateAddressRequestSchema.parse(input);

    try {
      return await this.repository.updateAddress({
        ...validated,
        apartment: validated.apartment,
      });
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "update_failed",
        "Unable to update your address right now. Please try again.",
      );
    }
  }

  async deleteAddress(id: string): Promise<void> {
    if (!id.trim()) {
      throw new AddressBookBusinessError(
        "invalid_address",
        "A valid address id is required.",
      );
    }

    try {
      await this.repository.deleteAddress(id);
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "delete_failed",
        "Unable to delete your address right now. Please try again.",
      );
    }
  }

  async setDefaultShipping(id: string): Promise<Address> {
    if (!id.trim()) {
      throw new AddressBookBusinessError(
        "invalid_address",
        "A valid address id is required.",
      );
    }

    try {
      return await this.repository.setDefaultShipping(id);
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "default_update_failed",
        "Unable to update your default shipping address right now. Please try again.",
      );
    }
  }

  async setDefaultBilling(id: string): Promise<Address> {
    if (!id.trim()) {
      throw new AddressBookBusinessError(
        "invalid_address",
        "A valid address id is required.",
      );
    }

    try {
      return await this.repository.setDefaultBilling(id);
    } catch (error) {
      if (error instanceof AddressBookBusinessError) {
        throw error;
      }

      throw new AddressBookBusinessError(
        "default_update_failed",
        "Unable to update your default billing address right now. Please try again.",
      );
    }
  }
}

export const addressBookService = new AddressBookService();
