import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  PROFILE_LABELS,
  PROFILE_LANGUAGE_OPTIONS,
  PROFILE_THEME_OPTIONS,
} from "@/features/profile/constants";
import type { AccountPreferences } from "@/features/profile/types";

const DEFAULT_PREFERENCES: AccountPreferences = {
  preferredLanguage: "en",
  themePreference: "system",
  marketingPreferences: {
    emailPromotions: true,
    smsNotifications: false,
    productUpdates: true,
  },
};

function AccountPreferencesCard() {
  return (
    <section aria-label={PROFILE_LABELS.accountPreferencesTitle}>
      <div className="mb-4 flex items-center gap-2">
        <Badge variant="secondary">{PROFILE_LABELS.comingSoon}</Badge>
      </div>

      <p className="text-muted-foreground mb-6 text-sm">
        {PROFILE_LABELS.preferencesPlaceholder}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="preferred-language">
            {PROFILE_LABELS.preferredLanguage}
          </Label>
          <select
            id="preferred-language"
            disabled
            defaultValue={DEFAULT_PREFERENCES.preferredLanguage}
            className="border-input bg-muted text-muted-foreground flex h-9 w-full cursor-not-allowed rounded-lg border px-3 py-2 text-sm opacity-80"
          >
            {PROFILE_LANGUAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="theme-preference">
            {PROFILE_LABELS.themePreference}
          </Label>
          <select
            id="theme-preference"
            disabled
            defaultValue={DEFAULT_PREFERENCES.themePreference}
            className="border-input bg-muted text-muted-foreground flex h-9 w-full cursor-not-allowed rounded-lg border px-3 py-2 text-sm opacity-80"
          >
            {PROFILE_THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-6 space-y-3" disabled>
        <legend className="text-sm font-medium">
          {PROFILE_LABELS.marketingPreferences}
        </legend>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            defaultChecked={DEFAULT_PREFERENCES.marketingPreferences.emailPromotions}
            disabled
            className="size-4"
          />
          {PROFILE_LABELS.emailPromotions}
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            defaultChecked={DEFAULT_PREFERENCES.marketingPreferences.smsNotifications}
            disabled
            className="size-4"
          />
          {PROFILE_LABELS.smsNotifications}
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            defaultChecked={DEFAULT_PREFERENCES.marketingPreferences.productUpdates}
            disabled
            className="size-4"
          />
          {PROFILE_LABELS.productUpdates}
        </label>
      </fieldset>
    </section>
  );
}

export { AccountPreferencesCard };
