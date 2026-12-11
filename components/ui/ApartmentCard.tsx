import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Users, ArrowRight } from "lucide-react";
import type { Apartment } from "@/lib/apartments";

export function ApartmentCard({ apartment }: { apartment: Apartment }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_1px_2px_rgba(26,46,37,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(26,46,37,0.08)]">
      <Link href={`/apartments/${apartment.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e4db]">
          <Image
            src={apartment.image}
            alt={`${apartment.name} in ${apartment.location}`}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-xs font-semibold tracking-wide text-ink shadow-sm backdrop-blur">
            {apartment.tag}
          </div>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-sm text-ink-muted">
              <MapPin size={14} className="text-palm" />
              {apartment.location}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
              <Link href={`/apartments/${apartment.slug}`} className="hover:text-palm">
                {apartment.name}
              </Link>
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-2xl font-semibold text-ink">
              ${apartment.pricePerNight}
            </p>
            <p className="text-xs text-ink-muted">per night</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble size={15} className="text-palm" /> {apartment.beds} bed{apartment.beds > 1 ? "s" : ""}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath size={15} className="text-palm" /> {apartment.baths} bath{apartment.baths > 1 ? "s" : ""}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={15} className="text-palm" /> {apartment.guests} guests
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Link
            href={`/apartments/${apartment.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-palm transition hover:gap-3"
          >
            View details <ArrowRight size={16} />
          </Link>
          <Link
            href={`/apply?apartment=${encodeURIComponent(apartment.name)}`}
            className="text-sm font-medium text-ink-muted underline decoration-[#d4cdc1] underline-offset-4 hover:text-ink"
          >
            Apply
          </Link>
        </div>
      </div>
    </article>
  );
}
