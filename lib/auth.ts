// MOCK auth, stored in this browser only. Replace with a real backend
// (hashed passwords, emailed one-time codes, rate limiting, OAuth).
type Rec = { name: string; hash: string | null };
const USERS = "seezenji-users";
const SESSION = "seezenji-session";
export const DEMO_CODE = "123456";

export type Session = { email: string; name: string };

const norm = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
export const nameFromEmail = (e: string) => {
  const n = norm(e).split("@")[0].replace(/[._-]+/g, " ").trim();
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : "there";
};
export const maskEmail = (e: string) => {
  const [u, d] = norm(e).split("@");
  return u.length > 2 ? `${u[0]}**${u[u.length - 1]}@${d}` : `${u[0]}**@${d}`;
};

async function sha(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`seezenji:${s}`));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) ?? "") as T; } catch { return fallback; }
};
const write = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };

async function users(): Promise<Record<string, Rec>> {
  const all = read<Record<string, Rec> | null>(USERS, null);
  if (all) return all;
  // Demo accounts so every flow can be tried: alex has a password, sam signs in by code.
  const seed = {
    "alex@seezenji.com": { name: "Alex", hash: await sha("password123") },
    "sam@seezenji.com": { name: "Sam", hash: null },
  };
  write(USERS, seed);
  return seed;
}

export const lookup = async (email: string) => (await users())[norm(email)] ?? null;

export async function checkPassword(email: string, pw: string) {
  const u = await lookup(email);
  return !!u?.hash && u.hash === (await sha(pw));
}

export async function savePassword(email: string, pw: string) {
  const all = await users();
  const key = norm(email);
  all[key] = { name: all[key]?.name ?? nameFromEmail(email), hash: await sha(pw) };
  write(USERS, all);
}

export async function startSession(email: string): Promise<Session> {
  const u = await lookup(email);
  const s = { email: norm(email), name: u?.name ?? nameFromEmail(email) };
  write(SESSION, s);
  return s;
}
export const readSession = () => read<Session | null>(SESSION, null);
export const endSession = () => { try { localStorage.removeItem(SESSION); } catch {} };

export async function saveName(email: string, name: string) {
  const all = await users();
  const key = norm(email);
  if (all[key]) { all[key] = { ...all[key], name }; write(USERS, all); }
  write(SESSION, { email: key, name });
}
