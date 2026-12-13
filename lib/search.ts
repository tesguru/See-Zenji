// MOCK inventory: replace with your API. Area counts match the filter design.
export const COASTS = [
  { coast: "North coast", areas: ["Nungwi", "Kendwa"] },
  { coast: "East coast", areas: ["Paje", "Jambiana", "Michamvi", "Matemwe"] },
  { coast: "Stone Town & West", areas: ["Stone Town"] },
];

export const AMENITY_GROUPS: [string, string[]][] = [
  ["Essentials", ["Fast Wi-Fi", "Air conditioning", "Full kitchen", "Washing machine", "Backup power", "Dedicated workspace"]],
  ["Outdoors", ["Private pool", "Beachfront", "Garden", "Sunset views", "Barbecue", "Roof terrace"]],
  ["Family & accessibility", ["Cot & high chair", "Pool fence or gate", "Bedroom on ground floor", "Step-free entrance"]],
  ["Booking options", ["Free cancellation", "Instant booking", "Weekly & monthly rates", "New on SeeZenji"]],
];

export type Villa = {
  id: string; name: string; area: string; coast: string; price: number; image: string;
  bedrooms: number; bathrooms: number; beds: number; guests: number;
  amenities: string[]; position: [number, number];
};

// Approximate area centres.
const CENTRES: Record<string, [number, number]> = {
  Nungwi: [-5.727, 39.298], Kendwa: [-5.757, 39.292], Matemwe: [-5.87, 39.352], Michamvi: [-6.145, 39.495],
  Paje: [-6.265, 39.533], Jambiana: [-6.32, 39.55], "Stone Town": [-6.163, 39.192],
};
const COUNTS: [string, number][] = [["Nungwi", 3], ["Kendwa", 4], ["Paje", 3], ["Jambiana", 3], ["Michamvi", 2], ["Matemwe", 3], ["Stone Town", 2]];
const NAMES = ["Lagoon family villa", "Coral house", "Dhow view villa", "Palm court villa", "Baraka beach house"];
const PRICES = [350, 298, 420, 275, 510, 190, 640, 385, 330, 455, 240, 365, 720, 310, 480, 260, 395, 560, 150, 345];
const ALL = AMENITY_GROUPS.flatMap(([, list]) => list).concat("Chef on request");

/** Real photos in /public/images, used in a rotation so every villa has a picture. */
export const VILLA_PHOTOS = [
  "/images/New%20Hero/Image%201.png",
  "/images/New%20Hero/Image%203.png",
  "/images/New%20Hero/Image%204.png",
  "/images/New%20Hero/Image%205.png",
  "/images/Image%201.png",
  "/images/Image%203.png",
  "/images/Image%204.png",
  "/images/Image%205.png",
  "/images/landing/discover-banner.png",
  "/images/landing/villa-specialist.png",
];

export const VILLAS: Villa[] = COUNTS.flatMap(([area, n]) => Array.from({ length: n }, (_, i) => [area, i] as const))
  .map(([area, i], index) => {
    const bedrooms = 1 + ((index * 3) % 5);
    const [lat, lng] = CENTRES[area];
    return {
      id: `villa-${index + 1}`,
      name: NAMES[index % NAMES.length],
      area,
      coast: COASTS.find((c) => c.areas.includes(area))!.coast,
      price: PRICES[index],
      image: VILLA_PHOTOS[index % VILLA_PHOTOS.length],
      bedrooms,
      bathrooms: Math.max(1, bedrooms - (index % 2)),
      beds: bedrooms + (index % 3),
      guests: bedrooms * 2,
      amenities: ALL.filter((_, a) => (index * 7 + a * 5) % 9 < 5),
      position: [lat + (i - 1) * 0.012, lng - (i % 2) * 0.014 - i * 0.003],
    };
  });

export const PRICE_MIN = Math.min(...PRICES);
export const PRICE_MAX = Math.max(...PRICES);

export type Filters = {
  min: number; max: number; areas: string[]; bedrooms: number; bathrooms: number; beds: number; amenities: string[];
};
export const noFilters: Filters = { min: PRICE_MIN, max: PRICE_MAX, areas: [], bedrooms: 0, bathrooms: 0, beds: 0, amenities: [] };

export type Query = { area: string; checkIn: string; checkOut: string; guests: number };
export const noQuery: Query = { area: "", checkIn: "", checkOut: "", guests: 0 };

// Dates are not filtered: there is no availability data yet.
export const search = (f: Filters, q: Query) =>
  VILLAS.filter((v) =>
    v.price >= f.min && v.price <= f.max &&
    (!f.areas.length || f.areas.includes(v.area)) &&
    (!q.area || v.area === q.area) &&
    v.guests >= q.guests &&
    v.bedrooms >= f.bedrooms && v.bathrooms >= f.bathrooms && v.beds >= f.beds &&
    f.amenities.every((a) => v.amenities.includes(a)),
  );
