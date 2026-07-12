import { APP_ROUTES } from "@/shared/constants/app";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

/** Home matches exactly; other routes match themselves and nested paths. */
export function isActiveNavHref(pathname: string, href: string) {
  if (href === APP_ROUTES.home) {
    return pathname === APP_ROUTES.home;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: APP_ROUTES.home,
    description: "Return to the storefront home page.",
  },
  {
    label: "Shop",
    href: APP_ROUTES.products,
    description: "Browse all products in the catalog.",
  },
  {
    label: "Categories",
    href: APP_ROUTES.categories,
    description: "Explore product categories across the store.",
  },
  {
    label: "About",
    href: APP_ROUTES.about,
    description: "Learn more about our company and values.",
  },
] as const;

export const FOOTER_LINK_GROUPS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: APP_ROUTES.products },
      { label: "Categories", href: APP_ROUTES.categories },
      { label: "New Arrivals", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: APP_ROUTES.about },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
] as const;
