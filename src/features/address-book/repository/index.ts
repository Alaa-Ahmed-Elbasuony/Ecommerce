import { MockAddressRepository } from "@/features/address-book/repository/mock-address.repository";
import {
  HttpAddressRepository,
  type AddressRepository,
} from "@/features/address-book/repository/address.repository";

export type AddressBookDataSource = "mock" | "http";

function resolveAddressBookDataSource(): AddressBookDataSource {
  const source = process.env.NEXT_PUBLIC_ADDRESS_BOOK_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createAddressRepository(): AddressRepository {
  const dataSource = resolveAddressBookDataSource();

  if (dataSource === "http") {
    return new HttpAddressRepository();
  }

  return new MockAddressRepository();
}

export const addressRepository = createAddressRepository();
