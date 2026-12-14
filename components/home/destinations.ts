import { VILLA_PHOTOS, VILLAS } from "@/lib/search";

export type Destination = {
  name: string;
  villas: number;
  /** Real photo from /public, used on the destination cards. */
  image: string;
};

// Areas must match the area names in lib/search.ts so the search filters work.
const AREAS = ["Nungwi", "Kendwa", "Matemwe", "Michamvi", "Paje", "Jambiana", "Stone Town"];
const PHOTO = [1, 4, 7, 2, 0, 6, 9];

export const DESTINATIONS: Destination[] = AREAS.map((name, i) => ({
  name,
  villas: VILLAS.filter((villa) => villa.area === name).length,
  image: VILLA_PHOTOS[PHOTO[i] % VILLA_PHOTOS.length],
}));
