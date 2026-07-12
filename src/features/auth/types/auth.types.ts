export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
};

export type AuthSession = AuthTokens & {
  user: AuthUser;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ResetPasswordRequest = {
  token: string;
  password: string;
  confirmPassword: string;
};

export type RefreshTokenRequest = {
  refreshToken?: string;
};

export type RefreshTokenResponse = {
  accessToken: string;
  expiresIn: number;
};

export type MessageResponse = {
  message: string;
};
