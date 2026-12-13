// MOCK admin auth, stored in this browser only. Replace with a real backend
// (hashed passwords, rate limiting, two-factor login) before going live.
const KEY = "seezenji-admin-session";

export const ADMIN_EMAIL = "admin@seezenji.com";
export const ADMIN_PASSWORD = "seezenji123";

export type AdminSession = { email: string; name: string };

export const readAdmin = (): AdminSession | null => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null") as AdminSession | null;
  } catch {
    return null;
  }
};

export function signInAdmin(email: string, password: string): AdminSession | null {
  const ok =
    email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
  if (!ok) return null;
  const session: AdminSession = { email: ADMIN_EMAIL, name: "Admin" };
  try {
    localStorage.setItem(KEY, JSON.stringify(session));
  } catch {}
  return session;
}

export function signOutAdmin() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
