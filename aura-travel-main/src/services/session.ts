export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export const AUTH_STORAGE_KEY = "aura_travel_current_user";

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadStoredUser(): AuthUser | null {
  if (!isBrowser()) {
    return null;
  }

  try {
    const rawUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!rawUser) {
      return null;
    }

    return JSON.parse(rawUser) as AuthUser;
  } catch {
    return null;
  }
}

export function saveStoredUser(user: AuthUser): void {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredUser(): void {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
