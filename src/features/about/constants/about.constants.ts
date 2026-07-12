export const ABOUT_ROUTES = {
  page: "/about",
} as const;

export const ABOUT_LABELS = {
  pageTitle: "About Us",
  pageDescription:
    "Learn about our mission, values, and the team behind our ecommerce platform.",
  errorTitle: "Unable to load about page",
  retry: "Try again",
  teamSocialLabel: (name: string, platform: string) =>
    `${name} on ${platform}`,
  timelineYearLabel: (year: string) => `Year ${year}`,
} as const;
