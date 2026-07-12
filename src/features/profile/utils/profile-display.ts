import type { ProfileApiResponse } from "@/features/profile/schemas";
import type { Profile } from "@/features/profile/types";

export function buildProfileFullName(firstName: string, lastName: string): string {
  return `${firstName.trim()} ${lastName.trim()}`.trim();
}

export function mapProfileApiResponseToProfile(
  validated: ProfileApiResponse,
): Profile {
  return {
    id: validated.id,
    firstName: validated.firstName,
    lastName: validated.lastName,
    fullName: buildProfileFullName(validated.firstName, validated.lastName),
    email: validated.email,
    phone: validated.phone,
    avatar: validated.avatar,
    dateOfBirth: validated.dateOfBirth,
    gender: validated.gender,
    createdAt: validated.createdAt,
    updatedAt: validated.updatedAt,
  };
}

export function formatProfileDate(value: string | null): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function getProfileInitials(profile: Pick<Profile, "firstName" | "lastName">): string {
  const firstInitial = profile.firstName.charAt(0).toUpperCase();
  const lastInitial = profile.lastName.charAt(0).toUpperCase();

  return `${firstInitial}${lastInitial}`;
}
