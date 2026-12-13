// Single source of truth for the villa and the price. Swap for API data later.
export const VILLA = {
  name: "Lagoon family Villa",
  location: "Nungwi, North coast",
  image: "/images/New%20Hero/Image%201.png",
  nightlyRate: 255,
  taxRate: 0.01,
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  freeCancellationUntil: "2026-12-21",
  host: "Janet",
  maxGuests: 8,
  houseRules: ["No parties or events", "No smoking indoors", "Pets are not allowed"],
};

export const DIAL_CODES = ["+234", "+255", "+254", "+27", "+44", "+1"];
export const COUNTRIES = ["Nigeria", "Tanzania", "Kenya", "South Africa", "United Kingdom", "United States", "Other"];

export type Guest = {
  firstName: string; lastName: string; email: string; dialCode: string; phone: string;
  country: string; notes: string; createAccount: boolean; newsletter: boolean;
};

// Only safe-to-keep card data is stored: never the full number or CVV.
export type Payment =
  | { method: "card"; brand: "Visa" | "Mastercard"; last4: string; expiry: string }
  | { method: "mpesa"; dialCode: string; phone: string };

export type Booking = {
  checkIn: string; checkOut: string; adults: number; children: number;
  guest: Guest; guestDone: boolean; payment: Payment | null; reference: string | null;
};

export const initialBooking: Booking = {
  checkIn: "2027-01-12", checkOut: "2027-01-17", adults: 1, children: 0,
  guest: {
    firstName: "", lastName: "", email: "", dialCode: "+234", phone: "",
    country: "", notes: "", createAccount: true, newsletter: false,
  },
  guestDone: false, payment: null, reference: null,
};

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const nightsBetween = (a: string, b: string) => Math.round((+utc(b) - +utc(a)) / 86_400_000);

export function price(b: Booking) {
  const nights = nightsBetween(b.checkIn, b.checkOut);
  const subtotal = nights * VILLA.nightlyRate;
  const tax = Math.round(subtotal * VILLA.taxRate * 100) / 100;
  return { nights, subtotal, tax, total: subtotal + tax };
}

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2,
  }).format(n);

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(utc(iso));

export const longDate = (iso: string) => formatDate(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export const guestsLabel = (b: Booking) =>
  plural(b.adults, "adult", "adults") + (b.children ? `, ${plural(b.children, "child", "children")}` : "");
export const nightsLabel = (n: number) => plural(n, "night", "nights");
