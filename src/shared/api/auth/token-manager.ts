type TokenState = {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
};

const initialState: TokenState = {
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
};

class AuthTokenManager {
  private state: TokenState = { ...initialState };

  setTokens(accessToken: string, expiresIn: number, refreshToken?: string | null) {
    this.state.accessToken = accessToken;
    this.state.expiresAt = Date.now() + expiresIn * 1000;

    if (refreshToken !== undefined) {
      this.state.refreshToken = refreshToken;
    }
  }

  getAccessToken(): string | null {
    return this.state.accessToken;
  }

  getRefreshToken(): string | null {
    return this.state.refreshToken;
  }

  getExpiresAt(): number | null {
    return this.state.expiresAt;
  }

  hasAccessToken(): boolean {
    return this.state.accessToken !== null;
  }

  clear() {
    this.state = { ...initialState };
  }
}

export const authTokenManager = new AuthTokenManager();
