import { useSyncExternalStore } from "react";
import { formatDate, money } from "./booking";

// MOCK account data kept in this browser. Replace with your API.
export type Stay = {
  id: string; name: string; location: string; image: string;
  checkIn: string; checkOut: string; adults: number; children: number;
  status: "confirmed" | "pending" | "cancelled";
  subtotal: number; fees: number; method: string;
  dateRequest?: { checkIn: string; checkOut: string }; cancelReason?: string;
};
export type Profile = { firstName: string; lastName: string; dialCode: string; phone: string; country: string };
export type Method = { id: string; kind: "mpesa" | "card"; title: string; detail: string; isDefault: boolean };
export type Collection = { id: string; name: string; ids: string[] };
export type Store = {
  stays: Stay[]; profiles: Record<string, Profile>; methods: Method[];
  notifications: { messages: boolean; alerts: boolean; offers: boolean };
  connected: { google: boolean; apple: boolean }; collections: Collection[];
};

const img = "/images/New%20Hero/Image%203.png";
export const SEED: Store = {
  stays: [
    { id: "SZ-LAG001", name: "Lagoon family Villa", location: "Nungwi, North coast", image: img, checkIn: "2026-12-21", checkOut: "2026-12-26", adults: 4, children: 2, status: "confirmed", subtotal: 1028, fees: 75, method: "M-Pesa" },
    { id: "SZ-BCH002", name: "Beachfront Villa", location: "Nungwi, North coast", image: img, checkIn: "2027-01-12", checkOut: "2027-01-17", adults: 2, children: 3, status: "pending", subtotal: 1028, fees: 75, method: "M-Pesa" },
    { id: "SZ-KIT003", name: "Kite-side beach villa", location: "Paje, East coast", image: img, checkIn: "2026-09-20", checkOut: "2026-09-25", adults: 2, children: 0, status: "confirmed", subtotal: 3200, fees: 288, method: "Card" },
    { id: "SZ-BCH004", name: "Beachfront villa", location: "Nungwi, North coast", image: img, checkIn: "2026-11-27", checkOut: "2026-12-02", adults: 4, children: 0, status: "cancelled", subtotal: 2300, fees: 188, method: "M-Pesa" },
  ],
  profiles: { "alex@seezenji.com": { firstName: "Alex", lastName: "Laurrieux", dialCode: "+234", phone: "712 345 678", country: "Tanzania" } },
  methods: [
    { id: "m1", kind: "mpesa", title: "M-Pesa", detail: "+255 **** 678", isDefault: true },
    { id: "m2", kind: "card", title: "Visa ending 8907", detail: "Expires 02/27", isDefault: false },
  ],
  notifications: { messages: true, alerts: false, offers: false },
  connected: { google: true, apple: false },
  collections: [{ id: "c1", name: "Family trip - Dec", ids: [] }, { id: "c2", name: "Honeymoon ideas", ids: [] }],
};

// ---- tiny localStorage store usable with useSyncExternalStore
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb); window.addEventListener("storage", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); };
};
const KEY = "seezenji-account";
let cache: { raw: string | null; data: Store } | null = null;
function read(): Store {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch {}
  if (cache && cache.raw === raw) return cache.data;
  let data = SEED;
  if (raw) { try { data = { ...SEED, ...JSON.parse(raw) }; } catch {} }
  cache = { raw, data };
  return data;
}
export function updateStore(fn: (s: Store) => Store) {
  const next = fn(structuredClone(read()));
  let raw: string | null = null;
  try { raw = JSON.stringify(next); localStorage.setItem(KEY, raw); } catch {}
  cache = { raw, data: next };
  listeners.forEach((l) => l());
}
export const useStore = () => [useSyncExternalStore(subscribe, read, () => SEED), updateStore] as const;
export const addStay = (stay: Stay) => updateStore((s) => ({ ...s, stays: [stay, ...s.stays.filter((x) => x.id !== stay.id)] }));

// Saved villas share the key used by the search page.
const SAVED = "seezenji-saved";
const NONE: string[] = [];
let sc: { raw: string | null; ids: string[] } | null = null;
function readSaved(): string[] {
  let raw: string | null = null;
  try { raw = localStorage.getItem(SAVED); } catch {}
  if (sc && sc.raw === raw) return sc.ids;
  let ids = NONE;
  try { if (raw) ids = JSON.parse(raw); } catch {}
  sc = { raw, ids };
  return ids;
}
export function useSaved() {
  const ids = useSyncExternalStore(subscribe, readSaved, () => NONE);
  const toggle = (id: string) => {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    let raw: string | null = null;
    try { raw = JSON.stringify(next); localStorage.setItem(SAVED, raw); } catch {}
    sc = { raw, ids: next };
    listeners.forEach((l) => l());
  };
  return [ids, toggle] as const;
}

// ---- helpers
export const todayIso = () => new Date().toLocaleDateString("en-CA");
export const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
};
export const daysBetween = (a: string, b: string) => Math.round((+new Date(`${b}T00:00:00Z`) - +new Date(`${a}T00:00:00Z`)) / 86_400_000);
export type Shown = "confirmed" | "pending" | "cancelled" | "ended";
export const shown = (s: Stay): Shown => (s.status !== "cancelled" && s.checkOut < todayIso() ? "ended" : s.status);
export const group = (s: Stay) => (s.status === "cancelled" ? "cancelled" : s.checkOut < todayIso() ? "past" : "upcoming");
export const guests = (s: Stay) => s.adults + s.children;
export const total = (s: Stay) => s.subtotal + s.fees;
export const nights = (s: Stay) => daysBetween(s.checkIn, s.checkOut);
export const freeUntil = (s: Stay) => addDays(s.checkIn, -7);
export const canCancelFree = (s: Stay) => todayIso() <= freeUntil(s);
export const policyText = (s: Stay) =>
  canCancelFree(s)
    ? `Free cancellation until ${formatDate(freeUntil(s))}. After this date, a 50% charge applies.`
    : "Free cancellation has ended. A 50% charge applies.";
export function whenLabel(s: Stay) {
  const d = daysBetween(todayIso(), s.checkIn);
  return d > 1 ? `In ${d} days` : d === 1 ? "Tomorrow" : d === 0 ? "Today" : "Stay in progress";
}
const wd = (iso: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const day = (iso: string) => +iso.slice(8, 10);
export function rangeLabel(a: string, b: string) {
  const mon = (i: string) => formatDate(i, { month: "short" });
  if (a.slice(0, 7) === b.slice(0, 7)) return `${wd(a)} ${day(a)} - ${wd(b)} ${day(b)} ${mon(b)} ${b.slice(0, 4)}`;
  return `${wd(a)} ${day(a)} ${mon(a)} - ${wd(b)} ${day(b)} ${mon(b)} ${b.slice(0, 4)}`;
}
export const receiptText = (s: Stay) => [
  "DEMO RECEIPT - NO PAYMENT WAS TAKEN", "", `Booking: ${s.id}`, `Villa: ${s.name}, ${s.location}`,
  `Dates: ${formatDate(s.checkIn)} to ${formatDate(s.checkOut)}`,
  `${nights(s)} nights: ${money(s.subtotal)}`, `Fees & taxes: ${money(s.fees)}`, `Total: ${money(total(s))}`, `Method: ${s.method}`,
].join("\n");
export function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
