export type ProfileGender =
  | "male"
  | "female"
  | "other"
  | "prefer_not_to_say";

export type Profile = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  avatar: string | null;
  dateOfBirth: string | null;
  gender: ProfileGender | null;
  createdAt: string;
  updatedAt: string;
};

export type UpdateProfileRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string | null;
  gender: ProfileGender | null;
};

export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type AvatarUploadRequest = {
  file: File;
};

export type ProfileMutationContext = {
  previousProfile: Profile | undefined;
  optimisticAvatarUrl?: string;
};

export type ProfileSectionId =
  | "overview"
  | "personal-information"
  | "change-password"
  | "account-preferences";

export type PreferredLanguage = "en" | "ar" | "fr" | "es";

export type ThemePreference = "system" | "light" | "dark";

export type MarketingPreferences = {
  emailPromotions: boolean;
  smsNotifications: boolean;
  productUpdates: boolean;
};

export type AccountPreferences = {
  preferredLanguage: PreferredLanguage;
  themePreference: ThemePreference;
  marketingPreferences: MarketingPreferences;
};
