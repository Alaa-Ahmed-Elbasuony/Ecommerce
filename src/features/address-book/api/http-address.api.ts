import type {
  AddressApiResponse,
  AddressListApiResponse,
  CreateAddressApiRequest,
  SetDefaultAddressApiRequest,
  UpdateAddressApiRequest,
} from "@/features/address-book/api/address-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { ADDRESS_BOOK_ENDPOINTS } from "@/shared/api/endpoints/address-book.endpoints";

export class HttpAddressApi {
  async getAddresses(signal?: AbortSignal): Promise<AddressListApiResponse> {
    return apiRequest<AddressListApiResponse>({
      method: "GET",
      url: ADDRESS_BOOK_ENDPOINTS.addresses,
      config: { signal },
    });
  }

  async createAddress(
    payload: CreateAddressApiRequest,
    signal?: AbortSignal,
  ): Promise<AddressApiResponse> {
    return apiRequest<AddressApiResponse>({
      method: "POST",
      url: ADDRESS_BOOK_ENDPOINTS.addresses,
      data: payload,
      config: { signal },
    });
  }

  async updateAddress(
    id: string,
    payload: UpdateAddressApiRequest,
    signal?: AbortSignal,
  ): Promise<AddressApiResponse> {
    return apiRequest<AddressApiResponse>({
      method: "PATCH",
      url: ADDRESS_BOOK_ENDPOINTS.addressById(id),
      data: payload,
      config: { signal },
    });
  }

  async deleteAddress(id: string, signal?: AbortSignal): Promise<void> {
    await apiRequest<void>({
      method: "DELETE",
      url: ADDRESS_BOOK_ENDPOINTS.addressById(id),
      config: { signal },
    });
  }

  async setDefaultAddress(
    id: string,
    payload: SetDefaultAddressApiRequest,
    signal?: AbortSignal,
  ): Promise<AddressApiResponse> {
    return apiRequest<AddressApiResponse>({
      method: "PATCH",
      url: ADDRESS_BOOK_ENDPOINTS.addressDefault(id),
      data: payload,
      config: { signal },
    });
  }
}
