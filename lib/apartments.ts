export type Apartment = {
  slug: string;
  name: string;
  location: string;
  area: string;
  pricePerNight: number;
  currency: "USD";
  beds: number;
  baths: number;
  guests: number;
  tag: string;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
};

export const apartments: Apartment[] = [
  {
    slug: "coral-bay-beachfront-suite",
    name: "Coral Bay Beachfront Suite",
    location: "Nungwi, Zanzibar",
    area: "Nungwi",
    pricePerNight: 180,
    currency: "USD",
    beds: 2,
    baths: 2,
    guests: 4,
    tag: "Beachfront",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Wake up to turquoise water and white sand. Coral Bay is a bright, airy suite steps from Nungwi beach, with a private balcony, open-plan living, and everything you need for an easy island stay.",
    amenities: [
      "Ocean view",
      "Private balcony",
      "Wi‑Fi",
      "Air conditioning",
      "Kitchenette",
      "Daily housekeeping",
      "Beach access",
    ],
  },
  {
    slug: "stone-town-heritage-loft",
    name: "Stone Town Heritage Loft",
    location: "Stone Town, Zanzibar",
    area: "Stone Town",
    pricePerNight: 120,
    currency: "USD",
    beds: 1,
    baths: 1,
    guests: 2,
    tag: "City stay",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A character-filled loft in the heart of Stone Town. High ceilings, Swahili details, and a calm space to return to after wandering the spice markets and historic alleys.",
    amenities: [
      "Historic neighbourhood",
      "Wi‑Fi",
      "Air conditioning",
      "Workspace",
      "Kitchen",
      "Self check-in",
    ],
  },
  {
    slug: "paje-palm-garden-villa",
    name: "Paje Palm Garden Villa",
    location: "Paje, Zanzibar",
    area: "Paje",
    pricePerNight: 210,
    currency: "USD",
    beds: 3,
    baths: 2,
    guests: 6,
    tag: "Family",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A relaxed villa surrounded by palms on Zanzibar's east coast. Perfect for families or friends, with generous living space, a garden, and the island's best kitesurfing beach nearby.",
    amenities: [
      "Private garden",
      "Wi‑Fi",
      "Air conditioning",
      "Full kitchen",
      "Washer",
      "Free parking",
      "Near beach",
    ],
  },
  {
    slug: "kendwa-sunset-apartment",
    name: "Kendwa Sunset Apartment",
    location: "Kendwa, Zanzibar",
    area: "Kendwa",
    pricePerNight: 150,
    currency: "USD",
    beds: 2,
    baths: 1,
    guests: 4,
    tag: "Sunset views",
    image:
      "https://images.unsplash.com/photo-1615571022219-eb45cf7faa9d?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1615571022219-eb45cf7faa9d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Catch Kendwa's famous sunsets from your own balcony. This modern apartment blends comfort with island ease, a short walk from the beach and local restaurants.",
    amenities: [
      "Sunset balcony",
      "Wi‑Fi",
      "Air conditioning",
      "Kitchen",
      "Smart TV",
      "Beach access",
    ],
  },
  {
    slug: "fumba-mangrove-retreat",
    name: "Fumba Mangrove Retreat",
    location: "Fumba, Zanzibar",
    area: "Fumba",
    pricePerNight: 165,
    currency: "USD",
    beds: 2,
    baths: 2,
    guests: 4,
    tag: "Quiet escape",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A peaceful hideaway on Zanzibar's quieter south-west coast. Surrounded by mangroves and sea breeze, Fumba Retreat is made for slowing down and switching off.",
    amenities: [
      "Nature views",
      "Wi‑Fi",
      "Air conditioning",
      "Kitchen",
      "Terrace",
      "Free parking",
    ],
  },
  {
    slug: "matemwe-oceanview-studio",
    name: "Matemwe Oceanview Studio",
    location: "Matemwe, Zanzibar",
    area: "Matemwe",
    pricePerNight: 95,
    currency: "USD",
    beds: 1,
    baths: 1,
    guests: 2,
    tag: "Great value",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A cosy studio with a big ocean view. Ideal for solo travellers or couples looking for a simple, beautiful base near Mnemba Atoll's diving and snorkelling.",
    amenities: [
      "Ocean view",
      "Wi‑Fi",
      "Air conditioning",
      "Kitchenette",
      "Breakfast option",
      "Near dive spots",
    ],
  },
];

export function getApartmentBySlug(slug: string) {
  return apartments.find((a) => a.slug === slug);
}

export function getFeaturedApartments() {
  return apartments.filter((a) => a.featured);
}

export const areas = ["All", ...Array.from(new Set(apartments.map((a) => a.area)))];
