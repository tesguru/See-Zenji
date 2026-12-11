export const site = {
  name: "SeeZenji",
  legalName: "SeeZenji",
  tagline: "Find your place in Zanzibar",
  description:
    "SeeZenji helps you discover, book, and apply for beautiful apartments and stays in Zanzibar. Explore verified homes, from Stone Town hideaways to beachfront retreats.",
  url: "https://seezenji.com",
  locale: "en_US",
  email: "hello@seezenji.com",
  phone: "+255 000 000 000",
  address: "Zanzibar, Tanzania",
  social: {
    instagram: "https://instagram.com/seezenji",
    facebook: "https://facebook.com/seezenji",
    x: "https://x.com/seezenji",
  },
  keywords: [
    "Zanzibar apartments",
    "Zanzibar stays",
    "apartments in Zanzibar",
    "Zanzibar rentals",
    "Zanzibar accommodation",
    "Stone Town apartments",
    "Zanzibar beachfront stays",
    "holiday apartments Zanzibar",
    "long stay Zanzibar",
    "apply for apartment Zanzibar",
    "SeeZenji",
    "places to stay in Zanzibar",
    "Zanzibar vacation rentals",
  ],
} as const;

export type Site = typeof site;
