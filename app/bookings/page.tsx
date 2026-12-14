import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/home/Navbar";
import SearchBar from "@/components/home/SearchBar";
import { SearchDockProvider } from "@/components/home/SearchDock";
import Footer from "@/components/home/Footer";
import "../search/search.css";
import { VILLA_PHOTOS, VILLAS as SEARCH_VILLAS } from "@/lib/search";
import { findVilla, VILLAS } from "./data";
import Amenities from "./ui/Amenities";
import BookingCard from "./ui/BookingCard";
import Description from "./ui/Description";
import LocationRules from "./ui/LocationRules";
import MobileBookingBar from "./ui/MobileBookingBar";
import VillaHeader from "./ui/VillaHeader";

type Params = { searchParams: Promise<{ villa?: string }> };

/** Finds the villa chosen on the search page, then fills in the detail view. */
function selectedVilla(id?: string) {
  const base = findVilla("lagoon-family-villa") ?? VILLAS[0];
  const match = SEARCH_VILLAS.find((v) => v.id === id);
  if (!base || !match) return base;

  const offset = SEARCH_VILLAS.indexOf(match) % VILLA_PHOTOS.length;
  const photos = [...VILLA_PHOTOS.slice(offset), ...VILLA_PHOTOS.slice(0, offset)];

  return {
    ...base,
    slug: match.id,
    name: match.name,
    area: match.area,
    location: `${match.area}, ${match.coast}. Exact address shared after booking`,
    coords: match.position,
    guests: match.guests,
    bedrooms: match.bedrooms,
    beds: match.beds,
    bathrooms: match.bathrooms,
    price: match.price,
    photos,
  };
}

export async function generateMetadata({ searchParams }: Params): Promise<Metadata> {
  const { villa } = await searchParams;
  const match = SEARCH_VILLAS.find((v) => v.id === villa);
  if (!match) {
    return {
      title: "Lagoon family Villa, Nungwi | SeeZenji",
      description: "A whitewashed villa set directly on the beach in Nungwi, Zanzibar.",
    };
  }
  return {
    title: `${match.name}, ${match.area} | SeeZenji`,
    description: `${match.bedrooms} bedroom villa in ${match.area}, Zanzibar. From $${match.price} a night.`,
  };
}

export default async function BookingPage({ searchParams }: Params) {
  const { villa: id } = await searchParams;
  const villa = selectedVilla(id);
  if (!villa) notFound();

  return (
    <SearchDockProvider>
      <Navbar />
      {/* The same search bar as the landing page, with the landing page look. */}
      <div className="mx-auto max-w-[1440px] px-[18px] pt-2 md:px-10 lg:px-[67px]">
        <SearchBar flush pinMobile={false} />
      </div>
      <main className="mx-auto max-w-[1136px] px-4 pb-12 pt-4 md:pt-8 md:pb-20">
        <VillaHeader
          title={`${villa.name}, ${villa.area}`}
          photos={villa.photos}
          guests={villa.guests}
          bedrooms={villa.bedrooms}
          beds={villa.beds}
          bathrooms={villa.bathrooms}
        />

        <div className="mt-5 flex flex-col lg:grid lg:grid-cols-[minmax(0,608px)_408px] lg:justify-between lg:gap-x-10">
          <div className="divide-y divide-line [&>*]:py-6 [&>*:first-child]:pt-0 md:[&>*]:py-9">
            <Description text={villa.description} more={villa.moreDescription} />

            <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
              {villa.highlights.map(({ title, text, Icon }) => (
                <li key={title} className="flex gap-4 md:block">
                  <Icon aria-hidden="true" className="size-6 shrink-0" />
                  <div>
                    <h2 className="text-[13px] font-semibold md:mt-5 md:text-sm">{title}</h2>
                    <p className="mt-1 text-[13px] leading-[1.6] text-muted md:text-sm">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Amenities slug={villa.slug} />
          </div>

          {/* Desktop only. Mobile and tablet use MobileBookingBar. */}
          <aside aria-label="Book this villa" className="hidden lg:block">
            <div className="lg:sticky lg:top-28">
              <BookingCard price={villa.price} maxGuests={villa.guests} />
            </div>
          </aside>

          <div className="border-t border-line pt-6 md:pt-10 lg:col-span-2">
            <LocationRules location={villa.location} coords={villa.coords} />
          </div>
        </div>
      </main>

      <MobileBookingBar price={villa.price} maxGuests={villa.guests} />
      <Footer />
    </SearchDockProvider>
  );
}
