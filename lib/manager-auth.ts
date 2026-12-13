// MOCK property manager auth. Accounts and sessions live in this browser only.
// Replace with a Laravel API (hashed passwords, tokens, rate limits) before launch.

const SESSION_KEY = "seezenji-manager-session";
const ACCOUNTS_KEY = "seezenji-manager-accounts";

export type ManagerSession = {
  email: string;
  name: string;
  company: string;
};

type Account = {
  email: string;
  password: string;
  name: string;
  company: string;
  phone: string;
};

export const DEMO_ACCOUNT = {
  email: "manager@seezenji.com",
  password: "manager123",
  name: "Salma Abdalla",
  company: "Zanzibar Collection Ltd",
  phone: "+255 777 100 200",
};

function readAccounts(): Account[] {
  try {
    const stored = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]") as Account[];
    if (stored.length > 0) return stored;
  } catch {}
  const seed = [DEMO_ACCOUNT];
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(seed));
  } catch {}
  return seed;
}

function writeAccounts(accounts: Account[]) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {}
}

export const readManager = (): ManagerSession | null => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null") as ManagerSession | null;
  } catch {
    return null;
  }
};

function saveSession(account: Account): ManagerSession {
  const session: ManagerSession = {
    email: account.email,
    name: account.name,
    company: account.company,
  };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {}
  return session;
}

export function signInManager(email: string, password: string): ManagerSession | null {
  const account = readAccounts().find(
    (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password,
  );
  return account ? saveSession(account) : null;
}

export function registerManager(input: {
  name: string;
  email: string;
  company: string;
  phone: string;
  password: string;
}): { session?: ManagerSession; error?: string } {
  const accounts = readAccounts();
  const email = input.email.trim().toLowerCase();
  if (accounts.some((a) => a.email.toLowerCase() === email)) {
    return { error: "An account already uses this email. Log in instead." };
  }
  const account: Account = {
    email,
    password: input.password,
    name: input.name.trim(),
    company: input.company.trim(),
    phone: input.phone.trim(),
  };
  writeAccounts([...accounts, account]);
  return { session: saveSession(account) };
}

export function resetManagerPassword(email: string, password: string): { ok: boolean; error?: string } {
  const accounts = readAccounts();
  const index = accounts.findIndex((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (index === -1) return { ok: false, error: "No account uses this email." };
  accounts[index] = { ...accounts[index], password };
  writeAccounts(accounts);
  return { ok: true };
}

export function signOutManager() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {}
}

// Each account keeps its own property data, so managers only ever see their
// own organisation's listings.
export const managerDataKey = (email: string) => `seezenji-manager-data:${email.toLowerCase()}`;
