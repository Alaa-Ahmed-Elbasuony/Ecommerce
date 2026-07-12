export const AUTH_SESSION_COOKIE = "refreshToken" as const;

export const AUTH_ROUTES = {
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
} as const;

export const GUEST_ONLY_ROUTES = [
  AUTH_ROUTES.login,
  AUTH_ROUTES.register,
  AUTH_ROUTES.forgotPassword,
] as const;

export const PROTECTED_ROUTE_PREFIXES = [
  "/account",
  "/profile",
  "/wishlist",
  "/orders",
  "/recently-viewed",
] as const;

export const AUTH_QUERY_KEYS = {
  all: ["auth"] as const,
  currentUser: () => [...AUTH_QUERY_KEYS.all, "current-user"] as const,
} as const;
