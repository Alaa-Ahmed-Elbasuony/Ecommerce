import type { ProfileSectionId } from "@/features/profile/types";

export const PROFILE_ROUTES = {
  profile: "/profile",
} as const;

export const PROFILE_QUERY_KEYS = {
  all: ["profile"] as const,
  detail: () => [...PROFILE_QUERY_KEYS.all, "detail"] as const,
} as const;

export const PROFILE_MUTATION_KEYS = {
  update: () => [...PROFILE_QUERY_KEYS.all, "update"] as const,
  changePassword: () => [...PROFILE_QUERY_KEYS.all, "change-password"] as const,
  uploadAvatar: () => [...PROFILE_QUERY_KEYS.all, "upload-avatar"] as const,
  removeAvatar: () => [...PROFILE_QUERY_KEYS.all, "remove-avatar"] as const,
} as const;

export const PROFILE_QUERY_STALE_TIME_MS = 60_000;
export const PROFILE_QUERY_RETRY_COUNT = 2;

export const PROFILE_MOCK_STORAGE_KEY = "ecommerce:profile";
export const PROFILE_MOCK_NETWORK_DELAY_MS = 350;

export const PROFILE_AVATAR_MAX_SIZE_BYTES = 5 * 1024 * 1024;
export const PROFILE_AVATAR_ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const PROFILE_SECTIONS: ReadonlyArray<{
  id: ProfileSectionId;
  label: string;
  description: string;
}> = [
  {
    id: "overview",
    label: "Overview",
    description: "View your account summary and profile details.",
  },
  {
    id: "personal-information",
    label: "Personal information",
    description: "Update your name, contact details, and personal data.",
  },
  {
    id: "change-password",
    label: "Change password",
    description: "Update your password to keep your account secure.",
  },
  {
    id: "account-preferences",
    label: "Account preferences",
    description: "Manage language, theme, and communication preferences.",
  },
] as const;

export const PROFILE_GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
] as const;

export const PROFILE_LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "ar", label: "Arabic" },
  { value: "fr", label: "French" },
  { value: "es", label: "Spanish" },
] as const;

export const PROFILE_THEME_OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

export const PROFILE_LABELS = {
  pageTitle: "Your Profile",
  pageDescription:
    "Manage your personal information, security settings, and account preferences.",
  eyebrow: "Account",
  overviewTitle: "Profile overview",
  overviewDescription:
    "A quick summary of your account details and membership information.",
  personalInfoTitle: "Personal information",
  personalInfoDescription:
    "Keep your contact details up to date for order updates and account recovery.",
  editProfileTitle: "Edit profile",
  changePasswordTitle: "Change password",
  changePasswordDescription:
    "Choose a strong password that you do not use on other websites.",
  accountPreferencesTitle: "Account preferences",
  accountPreferencesDescription:
    "Customize your experience. Preference saving will be available in a future update.",
  avatarTitle: "Profile photo",
  avatarDescription: "Upload a photo to personalize your account.",
  memberSince: "Member since",
  lastUpdated: "Last updated",
  email: "Email",
  phone: "Phone",
  dateOfBirth: "Date of birth",
  gender: "Gender",
  firstName: "First name",
  lastName: "Last name",
  currentPassword: "Current password",
  newPassword: "New password",
  confirmPassword: "Confirm new password",
  preferredLanguage: "Preferred language",
  themePreference: "Theme preference",
  marketingPreferences: "Marketing preferences",
  emailPromotions: "Email promotions",
  smsNotifications: "SMS notifications",
  productUpdates: "Product updates",
  saveChanges: "Save changes",
  savingChanges: "Saving changes",
  updatePassword: "Update password",
  updatingPassword: "Updating password",
  uploadPhoto: "Upload photo",
  uploadingPhoto: "Uploading photo",
  removePhoto: "Remove photo",
  removingPhoto: "Removing photo",
  chooseFile: "Choose file",
  loading: "Loading profile",
  emptyTitle: "Profile unavailable",
  emptyDescription:
    "We could not find profile information for your account right now.",
  errorTitle: "Unable to load profile",
  retry: "Try again",
  passwordUpdated: "Your password has been updated successfully.",
  profileUpdated: "Your profile has been updated successfully.",
  avatarUpdated: "Your profile photo has been updated.",
  avatarRemoved: "Your profile photo has been removed.",
  comingSoon: "Coming soon",
  preferencesPlaceholder:
    "These preferences are displayed for architecture preview only. Persistence will be added in a future milestone.",
  navigationLabel: "Profile sections",
} as const;
