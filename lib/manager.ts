// MOCK data for the Property Manager dashboard.
// Shape is kept close to a Laravel API response so it can be swapped later.

export type PropertyStatus =
  | "draft"
  | "pending"
  | "approved"
  | "rejected"
  | "published"
  | "unavailable";

export type PropertySource = "manual" | "pms";

export type ManagerProperty = {
  id: string;
  name: string;
  address: string;
  area: string;
  type: "Villa" | "Apartment" | "Bungalow" | "Suite";
  description: string;
  amenities: string[];
  images: string[];
  nightlyPrice: number;
  bedrooms: number;
  baths: number;
  guests: number;
  status: PropertyStatus;
  source: PropertySource;
  pmsProvider?: string;
  externalId?: string;
  rejectionReason?: string;
  archived?: boolean;
  createdAt: string;
};

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type PaymentStatus = "paid" | "pending" | "refunded" | "failed";

export type ManagerBooking = {
  id: string;
  guest: string;
  email: string;
  phone: string;
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  amount: number;
  status: BookingStatus;
  payment: PaymentStatus;
  createdAt: string;
};

export type ManagerNotification = {
  id: string;
  type: "booking" | "cancellation" | "approval" | "sync" | "payment" | "system";
  title: string;
  body: string;
  at: string;
  read: boolean;
};

export type PmsCapability = "full" | "partial";

export type PmsProvider = {
  id: string;
  name: string;
  capability: PmsCapability;
  note: string;
};

export type PmsConnection = {
  providerId: string;
  status: "connected" | "disconnected";
  syncStatus: "idle" | "syncing" | "synced" | "failed";
  lastSync: string | null;
  propertyCount: number;
};

export type Transaction = {
  id: string;
  bookingId: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "refunded" | "failed";
  method: string;
};

export type SeasonalRate = {
  id: string;
  propertyId: string;
  label: string;
  from: string;
  to: string;
  price: number;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Manager" | "Editor" | "Viewer";
  status: "active" | "invited";
};

export type ManagerCompany = {
  name: string;
  registration: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  area: string;
};

export type ManagerProfile = {
  name: string;
  email: string;
  phone: string;
  role: string;
};

export type NotificationPrefs = {
  newBooking: boolean;
  cancellation: boolean;
  approvals: boolean;
  syncFailures: boolean;
  payments: boolean;
  announcements: boolean;
  emailDigest: boolean;
};

export type UnsupportedRequest = {
  id: string;
  provider: string;
  note: string;
  at: string;
  status: "open" | "reviewing";
};

export type ManagerState = {
  properties: ManagerProperty[];
  bookings: ManagerBooking[];
  transactions: Transaction[];
  notifications: ManagerNotification[];
  pms: PmsConnection[];
  unsupportedRequests: UnsupportedRequest[];
  blocked: Record<string, string[]>;
  seasonal: SeasonalRate[];
  company: ManagerCompany;
  profile: ManagerProfile;
  prefs: NotificationPrefs;
  team: TeamMember[];
};

export const STATUS_LABEL: Record<PropertyStatus, string> = {
  draft: "Draft",
  pending: "Pending approval",
  approved: "Approved",
  rejected: "Rejected",
  published: "Published",
  unavailable: "Unavailable",
};

export const PROPERTY_TYPES: ManagerProperty["type"][] = ["Villa", "Apartment", "Bungalow", "Suite"];

export const AMENITIES = [
  "Wi-Fi",
  "Air conditioning",
  "Private pool",
  "Beach access",
  "Kitchen",
  "Free parking",
  "Breakfast",
  "Airport transfer",
  "Housekeeping",
  "Workspace",
];

export const PMS_PROVIDERS: PmsProvider[] = [
  { id: "guesty", name: "Guesty", capability: "full", note: "Full API access. Properties, pricing, availability and bookings." },
  { id: "hostaway", name: "Hostaway", capability: "full", note: "Full API access. Two-way sync for listings and calendar." },
  { id: "lodgify", name: "Lodgify", capability: "partial", note: "Limited API. We import listings, you complete images and pricing." },
];

const img = {
  hero1: "/images/New%20Hero/Image%201.png",
  hero3: "/images/New%20Hero/Image%203.png",
  hero4: "/images/New%20Hero/Image%204.png",
  hero5: "/images/New%20Hero/Image%205.png",
  north: "/images/zanzibar/north-coast.png",
  east: "/images/zanzibar/east-coast.png",
  northEast: "/images/zanzibar/north-east-coast.png",
  stone: "/images/zanzibar/stone-town-west.png",
  plain1: "/images/Image%201.png",
  plain3: "/images/Image%203.png",
  plain4: "/images/Image%204.png",
  plain5: "/images/Image%205.png",
  banner: "/images/landing/discover-banner.png",
  specialist: "/images/landing/villa-specialist.png",
};

export const FALLBACK_IMAGE = img.banner;

export function seedState(): ManagerState {
  return {
    properties: [
      {
        id: "pr-sunset",
        name: "Sunset Dhow Villas",
        address: "Nungwi Beach Road 12",
        area: "Nungwi, North coast",
        type: "Villa",
        description: "Three beachfront villas on the north tip of the island. Sunset views from every terrace.",
        amenities: ["Wi-Fi", "Private pool", "Beach access", "Breakfast", "Air conditioning"],
        images: [img.hero1, img.north, img.plain4],
        nightlyPrice: 420,
        bedrooms: 3,
        baths: 2,
        guests: 6,
        status: "published",
        source: "pms",
        pmsProvider: "guesty",
        externalId: "GY-88213",
        createdAt: "2026-08-04",
      },
      {
        id: "pr-palm",
        name: "Paje Palm Grove",
        address: "Paje Main Road 8",
        area: "Paje, East coast",
        type: "Bungalow",
        description: "Palm-shaded bungalows a short walk from the kitesurfing beach.",
        amenities: ["Wi-Fi", "Kitchen", "Free parking", "Housekeeping"],
        images: [img.east, img.hero4],
        nightlyPrice: 330,
        bedrooms: 2,
        baths: 2,
        guests: 4,
        status: "published",
        source: "manual",
        createdAt: "2026-09-11",
      },
      {
        id: "pr-reef",
        name: "Matemwe Reef House",
        address: "Matemwe Coast Lane 3",
        area: "Matemwe, North-east coast",
        type: "Villa",
        description: "Quiet ocean-view house close to Mnemba Atoll. Reef trips leave from the beach.",
        amenities: ["Wi-Fi", "Air conditioning", "Private pool", "Airport transfer"],
        images: [img.northEast, img.hero5],
        nightlyPrice: 455,
        bedrooms: 3,
        baths: 2,
        guests: 6,
        status: "approved",
        source: "pms",
        pmsProvider: "hostaway",
        externalId: "HW-4412",
        createdAt: "2026-10-02",
      },
      {
        id: "pr-heritage",
        name: "Stone Town Heritage Loft",
        address: "Kenyatta Road 44",
        area: "Stone Town, West",
        type: "Apartment",
        description: "Restored Swahili house with carved doors and a shaded courtyard.",
        amenities: ["Wi-Fi", "Kitchen", "Workspace", "Housekeeping"],
        images: [img.stone, img.plain1],
        nightlyPrice: 240,
        bedrooms: 2,
        baths: 1,
        guests: 4,
        status: "pending",
        source: "manual",
        createdAt: "2026-11-19",
      },
      {
        id: "pr-kendwa",
        name: "Kendwa Beach Bungalows",
        address: "Kendwa Beach 21",
        area: "Kendwa, North coast",
        type: "Bungalow",
        description: "Simple sunset bungalows a short walk from Kendwa beach.",
        amenities: ["Wi-Fi", "Beach access", "Free parking"],
        images: [img.plain5],
        nightlyPrice: 285,
        bedrooms: 2,
        baths: 1,
        guests: 4,
        status: "draft",
        source: "manual",
        createdAt: "2026-12-06",
      },
      {
        id: "pr-lagoon",
        name: "Lagoon Family Villa",
        address: "Nungwi Lagoon 5",
        area: "Nungwi, North coast",
        type: "Villa",
        description: "Large family villa beside the lagoon with a fenced garden.",
        amenities: ["Wi-Fi", "Kitchen", "Private pool", "Air conditioning", "Airport transfer"],
        images: [img.hero3, img.hero1],
        nightlyPrice: 350,
        bedrooms: 4,
        baths: 3,
        guests: 8,
        status: "unavailable",
        source: "pms",
        pmsProvider: "guesty",
        externalId: "GY-88240",
        createdAt: "2026-07-21",
      },
      {
        id: "pr-spice",
        name: "Spice Lane Residence",
        address: "Spice Lane 9",
        area: "Stone Town, West",
        type: "Suite",
        description: "City-centre suite above the old spice market.",
        amenities: ["Wi-Fi", "Workspace", "Breakfast"],
        images: [img.plain3],
        nightlyPrice: 190,
        bedrooms: 1,
        baths: 1,
        guests: 2,
        status: "rejected",
        source: "manual",
        rejectionReason: "Photos do not match the address. Add clear photos of the entrance and the room.",
        createdAt: "2026-11-28",
      },
    ],
    bookings: [
      { id: "MB-4101", guest: "Amina Yusuf", email: "amina@example.com", phone: "+255 777 100 201", propertyId: "pr-sunset", checkIn: "2026-12-21", checkOut: "2026-12-26", guests: 6, amount: 1875, status: "confirmed", payment: "paid", createdAt: "2026-12-01" },
      { id: "MB-4102", guest: "Daniel Mwita", email: "daniel@example.com", phone: "+255 777 100 202", propertyId: "pr-sunset", checkIn: "2026-12-18", checkOut: "2026-12-23", guests: 4, amount: 1550, status: "confirmed", payment: "paid", createdAt: "2026-11-29" },
      { id: "MB-4103", guest: "Sophie Laurent", email: "sophie@example.com", phone: "+33 6 12 44 88 10", propertyId: "pr-palm", checkIn: "2027-01-12", checkOut: "2027-01-17", guests: 3, amount: 2005, status: "pending", payment: "pending", createdAt: "2026-12-08" },
      { id: "MB-4104", guest: "James Carter", email: "james@example.com", phone: "+44 7700 900 321", propertyId: "pr-reef", checkIn: "2027-01-05", checkOut: "2027-01-09", guests: 2, amount: 1090, status: "confirmed", payment: "paid", createdAt: "2026-12-03" },
      { id: "MB-4105", guest: "Neema Komba", email: "neema@example.com", phone: "+255 777 100 205", propertyId: "pr-heritage", checkIn: "2026-12-28", checkOut: "2026-12-31", guests: 3, amount: 760, status: "pending", payment: "pending", createdAt: "2026-12-09" },
      { id: "MB-4106", guest: "Lucas Meyer", email: "lucas@example.com", phone: "+49 151 234 6677", propertyId: "pr-reef", checkIn: "2027-02-02", checkOut: "2027-02-08", guests: 5, amount: 2880, status: "pending", payment: "pending", createdAt: "2026-12-10" },
      { id: "MB-4107", guest: "Grace Otieno", email: "grace@example.com", phone: "+254 711 220 331", propertyId: "pr-palm", checkIn: "2026-11-20", checkOut: "2026-11-24", guests: 4, amount: 1400, status: "cancelled", payment: "refunded", createdAt: "2026-11-02" },
      { id: "MB-4108", guest: "Ibrahim Said", email: "ibrahim@example.com", phone: "+255 777 100 208", propertyId: "pr-sunset", checkIn: "2027-01-20", checkOut: "2027-01-25", guests: 4, amount: 1815, status: "confirmed", payment: "paid", createdAt: "2026-12-05" },
      { id: "MB-4109", guest: "Hannah Schmidt", email: "hannah@example.com", phone: "+49 160 554 2211", propertyId: "pr-lagoon", checkIn: "2026-10-03", checkOut: "2026-10-10", guests: 7, amount: 2450, status: "completed", payment: "paid", createdAt: "2026-09-14" },
      { id: "MB-4110", guest: "Peter Okonkwo", email: "peter@example.com", phone: "+234 803 221 8890", propertyId: "pr-heritage", checkIn: "2026-09-15", checkOut: "2026-09-19", guests: 2, amount: 960, status: "completed", payment: "paid", createdAt: "2026-08-30" },
      { id: "MB-4111", guest: "Chloe Dubois", email: "chloe@example.com", phone: "+33 6 88 22 11 44", propertyId: "pr-lagoon", checkIn: "2026-12-29", checkOut: "2027-01-03", guests: 8, amount: 2100, status: "confirmed", payment: "paid", createdAt: "2026-12-07" },
      { id: "MB-4112", guest: "Samuel Njoroge", email: "samuel@example.com", phone: "+254 722 334 556", propertyId: "pr-palm", checkIn: "2026-08-08", checkOut: "2026-08-12", guests: 4, amount: 1320, status: "completed", payment: "paid", createdAt: "2026-07-22" },
      { id: "MB-4113", guest: "Mia Andersen", email: "mia@example.com", phone: "+45 22 44 66 88", propertyId: "pr-reef", checkIn: "2026-12-14", checkOut: "2026-12-17", guests: 4, amount: 1365, status: "confirmed", payment: "paid", createdAt: "2026-12-02" },
      { id: "MB-4114", guest: "Tariq Hassan", email: "tariq@example.com", phone: "+971 50 223 8899", propertyId: "pr-sunset", checkIn: "2026-11-01", checkOut: "2026-11-05", guests: 5, amount: 1680, status: "cancelled", payment: "failed", createdAt: "2026-10-18" },
    ],
    transactions: [
      { id: "TX-9001", bookingId: "MB-4101", date: "2026-12-01", amount: 1875, status: "paid", method: "Card" },
      { id: "TX-9002", bookingId: "MB-4102", date: "2026-11-29", amount: 1550, status: "paid", method: "Card" },
      { id: "TX-9003", bookingId: "MB-4104", date: "2026-12-03", amount: 1090, status: "paid", method: "Bank transfer" },
      { id: "TX-9004", bookingId: "MB-4108", date: "2026-12-05", amount: 1815, status: "paid", method: "Card" },
      { id: "TX-9005", bookingId: "MB-4111", date: "2026-12-07", amount: 2100, status: "paid", method: "Card" },
      { id: "TX-9006", bookingId: "MB-4113", date: "2026-12-02", amount: 1365, status: "paid", method: "Mobile money" },
      { id: "TX-9007", bookingId: "MB-4103", date: "2026-12-08", amount: 2005, status: "pending", method: "Card" },
      { id: "TX-9008", bookingId: "MB-4106", date: "2026-12-10", amount: 2880, status: "pending", method: "Card" },
      { id: "TX-9009", bookingId: "MB-4107", date: "2026-11-21", amount: 1400, status: "refunded", method: "Card" },
      { id: "TX-9010", bookingId: "MB-4114", date: "2026-11-01", amount: 1680, status: "failed", method: "Card" },
    ],
    notifications: [
      { id: "nt-1", type: "booking", title: "New booking · MB-4106", body: "Lucas Meyer booked Matemwe Reef House for 6 nights.", at: "2026-12-10T09:12:00", read: false },
      { id: "nt-2", type: "approval", title: "Property approved", body: "Matemwe Reef House passed review. Publish it to show it on the site.", at: "2026-12-09T16:40:00", read: false },
      { id: "nt-3", type: "sync", title: "Guesty sync failed", body: "Availability sync stopped at 14:02. Check the connection and retry.", at: "2026-12-09T14:02:00", read: false },
      { id: "nt-4", type: "payment", title: "Payout completed", body: "$3,465 was sent to your bank account.", at: "2026-12-08T11:20:00", read: true },
      { id: "nt-5", type: "cancellation", title: "Booking cancelled · MB-4107", body: "Grace Otieno cancelled. A refund is in progress.", at: "2026-11-21T08:05:00", read: true },
      { id: "nt-6", type: "system", title: "New pricing tool", body: "You can now set seasonal prices for each property.", at: "2026-11-18T10:00:00", read: true },
    ],
    pms: [
      { providerId: "guesty", status: "connected", syncStatus: "synced", lastSync: "2026-12-10T08:15:00", propertyCount: 2 },
      { providerId: "hostaway", status: "connected", syncStatus: "failed", lastSync: "2026-12-09T14:02:00", propertyCount: 1 },
      { providerId: "lodgify", status: "disconnected", syncStatus: "idle", lastSync: null, propertyCount: 0 },
    ],
    unsupportedRequests: [],
    blocked: {
      "pr-sunset": ["2027-01-01", "2027-01-02", "2027-01-03"],
      "pr-reef": ["2026-12-24", "2026-12-25", "2026-12-26"],
    },
    seasonal: [
      { id: "sr-1", propertyId: "pr-sunset", label: "Festive season", from: "2026-12-20", to: "2027-01-05", price: 520 },
      { id: "sr-2", propertyId: "pr-palm", label: "High season", from: "2027-01-10", to: "2027-02-28", price: 395 },
    ],
    company: {
      name: "Zanzibar Collection Ltd",
      registration: "TZ-2024-118820",
      email: "hello@zanzibarcollection.co.tz",
      phone: "+255 777 100 200",
      website: "https://zanzibarcollection.co.tz",
      address: "Kenyatta Road 44, Stone Town",
      area: "Zanzibar, Tanzania",
    },
    profile: {
      name: "Salma Abdalla",
      email: "manager@seezenji.com",
      phone: "+255 777 100 200",
      role: "Operations manager",
    },
    prefs: {
      newBooking: true,
      cancellation: true,
      approvals: true,
      syncFailures: true,
      payments: true,
      announcements: false,
      emailDigest: true,
    },
    team: [
      { id: "tm-1", name: "Salma Abdalla", email: "manager@seezenji.com", role: "Owner", status: "active" },
      { id: "tm-2", name: "Ali Juma", email: "ali@zanzibarcollection.co.tz", role: "Manager", status: "active" },
      { id: "tm-3", name: "Fatma Said", email: "fatma@zanzibarcollection.co.tz", role: "Viewer", status: "invited" },
    ],
  };
}

export const providerOf = (id?: string) => PMS_PROVIDERS.find((p) => p.id === id);

export const propertyNameOf = (properties: ManagerProperty[], id: string) =>
  properties.find((p) => p.id === id)?.name ?? "Unknown property";

export const isLive = (p: ManagerProperty) =>
  p.status === "published" && !p.archived;

export const paidTotal = (tx: Transaction[]) =>
  tx.filter((t) => t.status === "paid").reduce((sum, t) => sum + t.amount, 0);

export const pendingTotal = (tx: Transaction[]) =>
  tx.filter((t) => t.status === "pending").reduce((sum, t) => sum + t.amount, 0);

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso.slice(0, 10)}T00:00:00Z`),
  );

export const shortTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(
    new Date(iso),
  );

export const nights = (checkIn: string, checkOut: string) =>
  Math.max(1, Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000));

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const todaysIso = () => "2026-12-11";
