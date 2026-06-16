import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from "@/types/auth";

const ACCESS_TOKEN_KEY = "accessToken";

async function parseJsonResponse(response: Response) {
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "请求失败");
  }

  return result.data;
}

async function requestAuth<TPayload>(path: string, payload: TPayload) {
  const response = await fetch(path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseJsonResponse(response) as Promise<AuthResponse>;
}

export function getStoredAccessToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setStoredAccessToken(accessToken: string) {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
}

export function clearStoredAccessToken() {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
}

export async function login(payload: LoginPayload) {
  const result = await requestAuth("/api/auth/login", payload);
  setStoredAccessToken(result.accessToken);
  return result;
}

export async function register(payload: RegisterPayload) {
  const result = await requestAuth("/api/auth/register", payload);
  setStoredAccessToken(result.accessToken);
  return result;
}

export async function getMe() {
  const accessToken = getStoredAccessToken();

  if (!accessToken) {
    return null;
  }

  const response = await fetch("/api/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return parseJsonResponse(response) as Promise<AuthUser>;
}

export async function logout() {
  const accessToken = getStoredAccessToken();

  if (accessToken) {
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  clearStoredAccessToken();
}
