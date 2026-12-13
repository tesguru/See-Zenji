// MOCK admin inventory. Replace with your API.

export type AdminProperty = {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
};

export type AdminVilla = {
  id: string;
  name: string;
  propertyId: string;
  area: string;
  bedrooms: number;
  baths: number;
  guests: number;
  price: number;
  image: string;
  status: "live" | "draft" | "paused";
};

export type AdminBooking = {
  id: string;
  guest: string;
  email: string;
  villaId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  status: "confirmed" | "pending" | "cancelled";
};

const img = {
  north: "/images/zanzibar/north-coast.png",
  east: "/images/zanzibar/east-coast.png",
  northEast: "/images/zanzibar/north-east-coast.png",
  stone: "/images/zanzibar/stone-town-west.png",
  hero1: "/images/New%20Hero/Image%201.png",
  hero3: "/images/New%20Hero/Image%203.png",
  hero4: "/images/New%20Hero/Image%204.png",
  hero5: "/images/New%20Hero/Image%205.png",
  plain1: "/images/Image%201.png",
  plain3: "/images/Image%203.png",
  plain4: "/images/Image%204.png",
  plain5: "/images/Image%205.png",
  banner: "/images/landing/discover-banner.png",
  specialist: "/images/landing/villa-specialist.png",
};

export const PROPERTIES: AdminProperty[] = [
  {
    id: "pr-nungwi",
    name: "Nungwi Beach Estate",
    location: "Nungwi, North coast",
    description: "Beachfront villas on the north tip of the island, steps from the sand.",
    image: img.north,
  },
  {
    id: "pr-paje",
    name: "Paje Palm Grove",
    location: "Paje, East coast",
    description: "Palm-shaded villas near the kitesurfing beach on the east coast.",
    image: img.east,
  },
  {
    id: "pr-stone-town",
    name: "Stone Town Heritage Houses",
    location: "Stone Town, West",
    description: "Restored Swahili houses inside the historic old town.",
    image: img.stone,
  },
  {
    id: "pr-matemwe",
    name: "Matemwe Ocean Villas",
    location: "Matemwe, North-east coast",
    description: "Quiet ocean-view villas close to Mnemba Atoll.",
    image: img.northEast,
  },
  {
    id: "pr-kendwa",
    name: "Kendwa Sunset Residence",
    location: "Kendwa, North coast",
    description: "Sunset apartments a short walk from Kendwa beach.",
    image: img.plain5,
  },
];

export const VILLAS: AdminVilla[] = [
  { id: "v-01", name: "Lagoon family villa", propertyId: "pr-nungwi", area: "Nungwi", bedrooms: 4, baths: 3, guests: 8, price: 350, image: img.hero1, status: "live" },
  { id: "v-02", name: "Nungwi coral house", propertyId: "pr-nungwi", area: "Nungwi", bedrooms: 3, baths: 2, guests: 6, price: 298, image: img.hero3, status: "live" },
  { id: "v-03", name: "Sunset dhow villa", propertyId: "pr-nungwi", area: "Nungwi", bedrooms: 2, baths: 2, guests: 4, price: 420, image: img.plain4, status: "paused" },
  { id: "v-04", name: "Paje palm villa", propertyId: "pr-paje", area: "Paje", bedrooms: 4, baths: 3, guests: 8, price: 385, image: img.hero4, status: "live" },
  { id: "v-05", name: "Kite beach house", propertyId: "pr-paje", area: "Paje", bedrooms: 3, baths: 2, guests: 6, price: 330, image: img.plain3, status: "live" },
  { id: "v-06", name: "Heritage loft", propertyId: "pr-stone-town", area: "Stone Town", bedrooms: 2, baths: 1, guests: 4, price: 240, image: img.plain1, status: "live" },
  { id: "v-07", name: "Spice lane apartment", propertyId: "pr-stone-town", area: "Stone Town", bedrooms: 1, baths: 1, guests: 2, price: 190, image: img.banner, status: "draft" },
  { id: "v-08", name: "Oceanview studio", propertyId: "pr-matemwe", area: "Matemwe", bedrooms: 1, baths: 1, guests: 2, price: 260, image: img.hero5, status: "live" },
  { id: "v-09", name: "Mnemba reef villa", propertyId: "pr-matemwe", area: "Matemwe", bedrooms: 3, baths: 2, guests: 6, price: 455, image: img.specialist, status: "live" },
  { id: "v-10", name: "Kendwa sunset apartment", propertyId: "pr-kendwa", area: "Kendwa", bedrooms: 2, baths: 1, guests: 4, price: 345, image: img.hero3, status: "live" },
];

export const BOOKINGS: AdminBooking[] = [
  { id: "SZ-2041", guest: "Amina Yusuf", email: "amina@example.com", villaId: "v-01", checkIn: "2026-12-21", checkOut: "2026-12-26", guests: 6, total: 1875, status: "confirmed" },
  { id: "SZ-2042", guest: "Daniel Mwita", email: "daniel@example.com", villaId: "v-02", checkIn: "2026-12-18", checkOut: "2026-12-23", guests: 4, total: 1550, status: "confirmed" },
  { id: "SZ-2043", guest: "Sophie Laurent", email: "sophie@example.com", villaId: "v-04", checkIn: "2027-01-12", checkOut: "2027-01-17", guests: 5, total: 2005, status: "pending" },
  { id: "SZ-2044", guest: "James Carter", email: "james@example.com", villaId: "v-08", checkIn: "2027-01-05", checkOut: "2027-01-09", guests: 2, total: 1090, status: "confirmed" },
  { id: "SZ-2045", guest: "Neema Komba", email: "neema@example.com", villaId: "v-06", checkIn: "2026-12-28", checkOut: "2026-12-31", guests: 3, total: 760, status: "confirmed" },
  { id: "SZ-2046", guest: "Lucas Meyer", email: "lucas@example.com", villaId: "v-09", checkIn: "2027-02-02", checkOut: "2027-02-08", guests: 6, total: 2880, status: "pending" },
  { id: "SZ-2047", guest: "Grace Otieno", email: "grace@example.com", villaId: "v-05", checkIn: "2026-11-20", checkOut: "2026-11-24", guests: 4, total: 1400, status: "cancelled" },
  { id: "SZ-2048", guest: "Ibrahim Said", email: "ibrahim@example.com", villaId: "v-10", checkIn: "2027-01-20", checkOut: "2027-01-25", guests: 4, total: 1815, status: "confirmed" },
];

export type AdminPmsConnection = {
  id: string;
  providerId: "guesty" | "hostaway" | "lodgify";
  company: string;
  contact: string;
  properties: number;
  bookings: number;
  status: "connected" | "disconnected";
  syncStatus: "synced" | "failed" | "syncing" | "idle";
  lastSync: string | null;
  addedAt: string;
};

export const PMS_CONNECTIONS: AdminPmsConnection[] = [
  { id: "pc-01", providerId: "guesty", company: "Zanzibar Collection Ltd", contact: "manager@seezenji.com", properties: 2, bookings: 6, status: "connected", syncStatus: "synced", lastSync: "2026-12-10T08:15:00", addedAt: "2026-08-04" },
  { id: "pc-02", providerId: "guesty", company: "Kendwa Sunset Group", contact: "stay@kendwasunset.co.tz", properties: 4, bookings: 11, status: "connected", syncStatus: "synced", lastSync: "2026-12-10T07:40:00", addedAt: "2026-06-19" },
  { id: "pc-03", providerId: "guesty", company: "East Coast Villas", contact: "hello@eastcoastvillas.co.tz", properties: 1, bookings: 2, status: "connected", syncStatus: "failed", lastSync: "2026-12-09T14:02:00", addedAt: "2026-10-27" },
  { id: "pc-04", providerId: "hostaway", company: "Matemwe Ocean Homes", contact: "book@matemweocean.com", properties: 1, bookings: 4, status: "connected", syncStatus: "failed", lastSync: "2026-12-09T16:20:00", addedAt: "2026-09-02" },
  { id: "pc-05", providerId: "hostaway", company: "Paje Kite Stays", contact: "info@pajekitestays.com", properties: 3, bookings: 8, status: "connected", syncStatus: "synced", lastSync: "2026-12-10T09:05:00", addedAt: "2026-05-14" },
  { id: "pc-06", providerId: "lodgify", company: "Stone Town Heritage", contact: "stay@stonetownheritage.co.tz", properties: 2, bookings: 3, status: "connected", syncStatus: "synced", lastSync: "2026-12-08T18:30:00", addedAt: "2026-11-11" },
  { id: "pc-07", providerId: "lodgify", company: "Spice Lane Suites", contact: "hello@spicelanesuites.com", properties: 0, bookings: 0, status: "disconnected", syncStatus: "idle", lastSync: null, addedAt: "2026-11-30" },
];

export const villasOf = (propertyId: string) => VILLAS.filter((v) => v.propertyId === propertyId);
export const villaName = (id: string) => VILLAS.find((v) => v.id === id)?.name ?? "Unknown villa";
export const propertyOf = (villaId: string) => {
  const villa = VILLAS.find((v) => v.id === villaId);
  return PROPERTIES.find((p) => p.id === villa?.propertyId)?.name ?? "—";
};
