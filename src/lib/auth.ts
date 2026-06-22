export const ADMIN_COOKIE = "kupuma_admin_session";

const FALLBACK_PASSWORD = "kupuma-admin-2026";
const SESSION_VALUE = "kupuma-authenticated-session-v1";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || FALLBACK_PASSWORD;
}

export function isValidPassword(password: string): boolean {
  return password.length > 0 && password === getAdminPassword();
}

export function getSessionValue(): string {
  return SESSION_VALUE;
}
