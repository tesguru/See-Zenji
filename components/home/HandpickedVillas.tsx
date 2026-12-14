"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type Villa = {
  id: number;
  name: string;
  bedrooms: number;
  guests: number;
  price: number;
  image: string;
};

const IMAGES = [
  "/images/New%20Hero/Image%201.png",
  "/images/New%20Hero/Image%203.png",
  "/images/New%20Hero/Image%204.png",
  "/images/New%20Hero/Image%205.png",
  "/images/Image%201.png",
  "/images/Image%203.png",
];

// Sample data from the design: replace with data from your API.
const VILLAS: Villa[] = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: "Lagoon family villa",
  bedrooms: 4,
  guests: 8,
  price: 350,
  image: IMAGES[i],
}));

const gutter = "px-[18px] md:px-10 lg:px-[67px]";

export default function HandpickedVillas() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [saved, setSaved] = useState<number[]>([]);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  /** Moves by one card plus the gap. */
  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const toggleSaved = (id: number) =>
    setSaved((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <section aria-labelledby="handpicked-heading" className="mx-auto max-w-[1512px] py-12 md:py-20">
      <div className={`flex items-center justify-between gap-4 ${gutter}`}>
        <div className="flex flex-1 items-center justify-between gap-3 md:justify-start md:gap-6">
          <Reveal as="h2" className="text-[22px] font-semibold md:text-[32px]">
            <span id="handpicked-heading">
              Our <em>handpicked</em> villas
            </span>
          </Reveal>
          <span aria-hidden="true" className="hidden h-[18px] w-px bg-slate-300 md:block" />
          <Link href="/search" className="flex shrink-0 items-center gap-2 text-sm md:text-base">
            See all
            <svg viewBox="0 0 16 12" className="w-3.5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
            </svg>
          </Link>
        </div>

        <div className="hidden gap-4 md:flex">
          <Arrow label="Previous villas" path="m7.5 1-6 6 6 6" disabled={edges.start} onClick={() => scroll(-1)} />
          <Arrow label="Next villas" path="m1.500 1 6 6-6 6" disabled={edges.end} onClick={() => scroll(1)} />
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={updateEdges}
        className={`mt-5 flex snap-x snap-mandatory scroll-px-[18px] gap-3 overflow-x-auto [scrollbar-width:none] md:mt-9 md:scroll-px-10 md:gap-4 lg:scroll-px-[67px] [&::-webkit-scrollbar]:hidden ${gutter}`}
      >
        {VILLAS.map((villa) => {
          const isSaved = saved.includes(villa.id);
          return (
            <Reveal
              as="li"
              key={villa.id}
              delay={Math.min(VILLAS.length - 1, VILLAS.indexOf(villa)) * 90}
              className="group w-[164px] shrink-0 snap-start md:w-[320px] lg:w-[424px]"
            >
              <Link
                href="/bookings"
                className="group relative block aspect-[10/9] overflow-hidden rounded-[20px] bg-[#dcdbd7] md:rounded-[26px]"
              >
                <Image
                  src={villa.image}
                  alt={villa.name}
                  fill
                  sizes="(min-width: 1024px) 424px, (min-width: 768px) 320px, 164px"
                  className="object-cover"
                />

                {/* Hover: navy card with the photo inside an arch. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-navy opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                >
                  <span className="absolute inset-x-[3%] top-[8%] bottom-0 overflow-hidden rounded-t-full">
                    <Image
                      src={villa.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 300px, 155px"
                      className="object-cover"
                    />
                  </span>
                </span>

                <span className="absolute top-4 left-4 hidden items-center gap-1.5 rounded-full bg-[#f7f2e8] px-3 py-1.5 text-xs font-medium text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                    <path d="M2.5 10.5 2 5l2.6 2.2L8 3.5l3.4 3.7L14 5l-.5 5.5z" />
                    <path d="M2.5 12.5h11" />
                  </svg>
                  Luxury
                </span>
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); toggleSaved(villa.id); }}
                  aria-pressed={isSaved}
                  aria-label={`Save ${villa.name}`}
                  className="absolute top-5 right-5 hidden size-8 place-items-center md:grid"
                >
                  <svg viewBox="0 0 28 26" className={`w-7 stroke-white ${isSaved ? "fill-rose-500" : "fill-black/50"}`} strokeWidth="1.5" aria-hidden="true">
                    <path d="M14 24.500C7 20 1.500 15 1.500 8.800 1.500 4.700 4.600 1.500 8.400 1.500c2.400 0 4.500 1.300 5.600 3.300 1.100-2 3.200-3.300 5.600-3.300 3.800 0 6.900 3.200 6.900 7.300C26.500 15 21 20 14 24.500Z" />
                  </svg>
                </button>
              </Link>

              <h3 className="mt-3 text-sm font-semibold md:mt-5 md:text-lg">{villa.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted md:mt-3 md:gap-3 md:text-base">
                {villa.bedrooms} bedrooms
                <span aria-hidden="true" className="size-0.5 rounded-full bg-current md:size-1.5 md:opacity-70" />
                {villa.guests} guests
              </p>
              <p className="mt-1 text-xs md:text-base md:text-muted">From ${villa.price}/night</p>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

function Arrow({ label, path, disabled, onClick }: {
  label: string;
  path: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full bg-[#e6e7e9] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dadcdf] hover:shadow-md disabled:cursor-default disabled:text-slate-400 disabled:hover:translate-y-0 disabled:hover:bg-[#e6e7e9] disabled:hover:shadow-none"
    >
      <svg viewBox="0 0 9 14" className="h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}
