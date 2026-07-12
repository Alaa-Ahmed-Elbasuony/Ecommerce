export type AddressBookBusinessErrorCode =
  | "invalid_address"
  | "address_not_found"
  | "create_failed"
  | "update_failed"
  | "delete_failed"
  | "default_update_failed"
  | "load_failed";

export class AddressBookBusinessError extends Error {
  readonly code: AddressBookBusinessErrorCode;

  constructor(code: AddressBookBusinessErrorCode, message: string) {
    super(message);
    this.name = "AddressBookBusinessError";
    this.code = code;
  }
}

export function isAddressBookBusinessError(
  error: unknown,
): error is AddressBookBusinessError {
  return error instanceof AddressBookBusinessError;
}

export function isAddressNotFoundError(
  error: unknown,
): error is AddressBookBusinessError {
  return isAddressBookBusinessError(error) && error.code === "address_not_found";
}
