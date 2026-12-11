import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SearchNavbar from "@/components/SearchNavbar";
import Footer from "@/components/home/Footer";
import { findVilla, VILLAS } from "./data";
import Amenities from "./ui/Amenities";
import BookingCard from "./ui/BookingCard";
import Description from "./ui/Description";
import LocationRules from "./ui/LocationRules";
import MobileBookingBar from "./ui/MobileBookingBar";
import VillaHeader from "./ui/VillaHeader";
export const metadata: Metadata = {
  title: "Lagoon family Villa, Nungwi | SeeZenji",
  description: "A whitewashed villa set directly on the beach in Nungwi, Zanzibar.",
};

export default function BookingPage() {
  const villa = findVilla("lagoon-family-villa") ?? VILLAS[0];
  if (!villa) notFound();

  return (
    <>
      <SearchNavbar backHref="/search" backLabel="Back to search" />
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
    </>
  );
}
