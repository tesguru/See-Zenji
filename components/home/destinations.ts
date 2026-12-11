export type Destination = {
  name: string;
  villas: number;
  /** e.g. "/destinations/nungwi.jpg" (file in /public). Blank shows the placeholder colour. */
  image?: string;
};

// Sample data: replace with data from your API.
export const DESTINATIONS: Destination[] = [
  "Nungwi",
  "Kendwa",
  "Paje",
  "Jambiani",
  "Stone town",
  "Matemwe",
  "Michamvi",
  "Kiwengwa",
].map((name) => ({ name, villas: 4 }));
