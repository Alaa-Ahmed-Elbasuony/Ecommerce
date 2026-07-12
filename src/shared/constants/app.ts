export const APP_ROUTES = {
  home: "/",
  products: "/products",
  categories: "/categories",
  about: "/about",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
} as const;

export const API_TIMEOUT_MS = 30_000;

export const QUERY_STALE_TIME_MS = 60_000;
export const QUERY_GC_TIME_MS = 5 * 60_000;
