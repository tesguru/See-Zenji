import type { IconType } from "react-icons";
import { LuMonitor, LuSnowflake, LuUtensils, LuWashingMachine, LuWifi } from "react-icons/lu";
import { PiGarage, PiSwimmingPool, PiTreePalm, PiUsers } from "react-icons/pi";

export type Feature = { title: string; text: string; Icon: IconType };
export type Amenity = { label: string; Icon: IconType };

export type VillaDetail = {
  slug: string;
  name: string;
  area: string;
  location: string;
  /** Approximate latitude and longitude of the area, for the map. */
  coords: [number, number];
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  price: number;
  description: string;
  moreDescription: string;
  /** Paths in /public. A blank string shows a placeholder. The first five fill the desktop grid. */
  photos: string[];
  highlights: Feature[];
  amenities: Amenity[];
  amenityCount: number;
};

// Sample data from the design: replace with data from your API.
export const VILLAS: VillaDetail[] = [
  {
    slug: "lagoon-family-villa",
    name: "Lagoon family Villa",
    area: "Nungwi",
    location: "Nungwi, North Zanzibar. Exact address shared after booking",
    coords: [-5.726, 39.298],
    guests: 12,
    bedrooms: 6,
    beds: 6,
    bathrooms: 4,
    price: 298,
    description:
      "A whitewashed villa set directly on the beach, with four airy suites opening onto shaded terraces and a private infinity pool. The garden gate leads straight onto the sand, where the water stays deep enough to swim at any tide.",
    moreDescription: "The rest of the villa description goes here.",
    photos: [
      "/images/hero/hero-1.png",
      "/images/hero/hero-2.png",
      "/images/hero/hero-3.png",
      "/images/hero/hero-4.png",
      "/images/hero/hero-5.png",
      "/images/landing/discover-banner.png",
      "/images/landing/villa-specialist.png",
      "/images/hero/hero-1.png",
      "/images/hero/hero-2.png",
      "/images/hero/hero-3.png",
      "/images/hero/hero-4.png",
      "/images/hero/hero-5.png",
    ],
    highlights: [
      { title: "Direct beach access", text: "Garden gate opens straight onto the sand", Icon: PiTreePalm },
      { title: "Private infinity pool", text: "Just for your group, with sun loungers", Icon: PiSwimmingPool },
      { title: "On-site local team", text: "Housekeeping and a host on call", Icon: PiUsers },
    ],
    amenities: [
      { label: "Fast wifi", Icon: LuWifi },
      { label: "Private pool", Icon: PiSwimmingPool },
      { label: "Air conditioning", Icon: LuSnowflake },
      { label: "Full kitchen", Icon: LuUtensils },
      { label: "Beachfront", Icon: PiTreePalm },
      { label: "Free parking", Icon: PiGarage },
      { label: "Smart TV", Icon: LuMonitor },
      { label: "Washer", Icon: LuWashingMachine },
    ],
    amenityCount: 21,
  },
];

export const findVilla = (slug: string) => VILLAS.find((villa) => villa.slug === slug);
