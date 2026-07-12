import { z } from "zod";

import type { AddressLabel } from "@/features/address-book/types";

export const addressLabelSchema = z.enum(
  ["home", "work", "other"] satisfies ReadonlyArray<AddressLabel>,
);

export const addressFirstNameSchema = z
  .string()
  .trim()
  .min(2, "First name must be at least 2 characters.")
  .max(50, "First name must be at most 50 characters.");

export const addressLastNameSchema = z
  .string()
  .trim()
  .min(2, "Last name must be at least 2 characters.")
  .max(50, "Last name must be at most 50 characters.");

export const addressPhoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number.")
  .max(20, "Phone number is too long.")
  .regex(/^[+\d\s()-]+$/, "Enter a valid phone number.");

export const addressCountrySchema = z
  .string()
  .trim()
  .min(2, "Country is required.")
  .max(80, "Country is too long.");

export const addressStateSchema = z
  .string()
  .trim()
  .min(2, "State or region is required.")
  .max(80, "State or region is too long.");

export const addressCitySchema = z
  .string()
  .trim()
  .min(2, "City is required.")
  .max(80, "City is too long.");

export const addressStreetSchema = z
  .string()
  .trim()
  .min(3, "Street address is required.")
  .max(120, "Street address is too long.");

export const addressBuildingSchema = z
  .string()
  .trim()
  .min(1, "Building is required.")
  .max(80, "Building is too long.");

export const addressApartmentSchema = z
  .string()
  .trim()
  .max(80, "Apartment is too long.")
  .optional()
  .or(z.literal(""));

export const addressPostalCodeSchema = z
  .string()
  .trim()
  .min(3, "Postal code is required.")
  .max(20, "Postal code is too long.")
  .regex(/^[A-Za-z0-9\s-]+$/, "Enter a valid postal code.");

export const addressFormSchema = z.object({
  firstName: addressFirstNameSchema,
  lastName: addressLastNameSchema,
  phone: addressPhoneSchema,
  country: addressCountrySchema,
  state: addressStateSchema,
  city: addressCitySchema,
  street: addressStreetSchema,
  building: addressBuildingSchema,
  apartment: addressApartmentSchema,
  postalCode: addressPostalCodeSchema,
  label: addressLabelSchema,
});

export const createAddressRequestSchema = addressFormSchema.extend({
  isDefaultShipping: z.boolean().optional(),
  isDefaultBilling: z.boolean().optional(),
});

export const updateAddressRequestSchema = createAddressRequestSchema.extend({
  id: z.string().min(1, "Address id is required."),
});

export const setDefaultAddressRequestSchema = z.object({
  type: z.enum(["shipping", "billing"]),
});

export const addressApiResponseSchema = z.object({
  id: z.string().min(1),
  firstName: addressFirstNameSchema,
  lastName: addressLastNameSchema,
  phone: addressPhoneSchema,
  country: addressCountrySchema,
  state: addressStateSchema,
  city: addressCitySchema,
  street: addressStreetSchema,
  building: addressBuildingSchema,
  apartment: z.string().nullable(),
  postalCode: addressPostalCodeSchema,
  label: addressLabelSchema,
  isDefaultShipping: z.boolean(),
  isDefaultBilling: z.boolean(),
});

export const addressListApiResponseSchema = z.object({
  addresses: z.array(addressApiResponseSchema),
});

export const createAddressApiRequestSchema = addressFormSchema.extend({
  isDefaultShipping: z.boolean().optional(),
  isDefaultBilling: z.boolean().optional(),
});

export const updateAddressApiRequestSchema = createAddressApiRequestSchema;

export type AddressFormValues = z.infer<typeof addressFormSchema>;
export type AddressApiResponse = z.infer<typeof addressApiResponseSchema>;
export type AddressListApiResponse = z.infer<typeof addressListApiResponseSchema>;
export type CreateAddressApiRequest = z.infer<typeof createAddressApiRequestSchema>;
export type UpdateAddressApiRequest = z.infer<typeof updateAddressApiRequestSchema>;
export type SetDefaultAddressApiRequest = z.infer<
  typeof setDefaultAddressRequestSchema
>;
