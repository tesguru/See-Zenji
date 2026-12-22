"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type Villa = {
  id: string;
  name: string;
  area: string;
  text: string;
  price: number;
  /** Five photos shown together for this item. */
  images: string[];
  tint: string;
};

const VILLAS: Villa[] = [
  {
    id: "villa-1",
    name: "Lagoon family villa",
    area: "Nungwi, North coast",
    text: "A whitewashed villa beside the lagoon with a fenced garden, made for families.",
    price: 350,
    images: [
      "/images/New%20Hero/Image%201.png",
      "/images/zanzibar/north-coast.png",
      "/images/New%20Hero/Image%203.png",
      "/images/New%20Hero/Image%205.png",
      "/images/Image%201.png",
    ],
    tint: "bg-[#b9cdd6]",
  },
  {
    id: "villa-2",
    name: "Coral house",
    area: "Paje, East coast",
    text: "Palm-shaded home a short walk from the kite beach in Paje.",
    price: 298,
    images: [
      "/images/New%20Hero/Image%203.png",
      "/images/zanzibar/east-coast.png",
      "/images/New%20Hero/Image%204.png",
      "/images/Image%203.png",
      "/images/New%20Hero/Image%201.png",
    ],
    tint: "bg-[#a9b8a0]",
  },
  {
    id: "villa-3",
    name: "Dhow view villa",
    area: "Matemwe, North-east coast",
    text: "Quiet ocean-view villa near Mnemba Atoll with a private pool.",
    price: 420,
    images: [
      "/images/New%20Hero/Image%204.png",
      "/images/zanzibar/north-east-coast.png",
      "/images/New%20Hero/Image%205.png",
      "/images/Image%204.png",
      "/images/New%20Hero/Image%203.png",
    ],
    tint: "bg-[#cfae85]",
  },
  {
    id: "villa-4",
    name: "Palm court villa",
    area: "Kendwa, North coast",
    text: "Sunset bungalow with a shaded courtyard, steps from Kendwa beach.",
    price: 275,
    images: [
      "/images/New%20Hero/Image%205.png",
      "/images/zanzibar/north-coast.png",
      "/images/New%20Hero/Image%201.png",
      "/images/Image%205.png",
      "/images/New%20Hero/Image%204.png",
    ],
    tint: "bg-[#a89c8f]",
  },
  {
    id: "villa-5",
    name: "Baraka beach house",
    area: "Jambiani, East coast",
    text: "Beachfront house on the quiet south-east coast with open sea views.",
    price: 510,
    images: [
      "/images/zanzibar/east-coast.png",
      "/images/Image%201.png",
      "/images/New%20Hero/Image%203.png",
      "/images/Image%203.png",
      "/images/New%20Hero/Image%204.png",
    ],
    tint: "bg-[#9db7c4]",
  },
  {
    id: "villa-6",
    name: "Stone Town spice house",
    area: "Stone Town, West",
    text: "Restored Swahili house with carved doors in the heart of Stone Town.",
    price: 240,
    images: [
      "/images/zanzibar/north-east-coast.png",
      "/images/New%20Hero/Image%204.png",
      "/images/Image%204.png",
      "/images/Image%201.png",
      "/images/zanzibar/stone-town-west.png",
    ],
    tint: "bg-[#a89c8f]",
  },
];

/** How much page scroll each extra item takes on desktop. */
const VH_PER_VILLA = 55;

/** The five photo slots shown on desktop: one big, four thin. */
const PHOTO_SLOTS = 5;
const SLOT_TINTS = ["bg-[#b9cdd6]", "bg-[#a9b8a0]", "bg-[#cfae85]", "bg-[#a89c8f]", "bg-[#9db7c4]"];

export default function ExploreZanzibar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  /** Which of the five photo slots is big. It stays the same when the item changes. */
  const [expandedSlot, setExpandedSlot] = useState(0);
  const [pinned, setPinned] = useState(false);
  /** True while the pointer is over the photos, so the automatic walk waits. */
  const [interrupted, setInterrupted] = useState(false);
  const current = VILLAS[active];

  // Desktop pins the section and turns page scroll into a walk through every item.
  // Small screens and reduced-motion visitors keep the normal stacked layout.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPinned(wide.matches && !reduce.matches);
    sync();
    wide.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  // Pinned mode: follow the page scroll and open one item after another.
  useEffect(() => {
    if (!pinned || interrupted) return;
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The last 100svh of pinned travel is when the next section slides over
      // this one. Finish the item walk before the cover starts.
      const total = section.offsetHeight - window.innerHeight * 2;
      const progress = total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0;
      const next = Math.min(VILLAS.length - 1, Math.floor(progress * VILLAS.length));
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, interrupted]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="explore-heading"
      className="relative bg-[#f0e3d0]"
      style={pinned ? { height: `calc(100svh + ${(VILLAS.length - 1) * VH_PER_VILLA}vh)` } : undefined}
    >
      {/* Leave room for the sticky navbar so the heading is never cut off. */}
      <div className={pinned ? "sticky top-0 flex h-[100svh] items-center overflow-hidden pt-[100px]" : ""}>
        <div className={`mx-auto w-full max-w-[1512px] px-[18px] md:px-10 lg:px-[70px] ${pinned ? "py-6" : "py-12 lg:py-[88px]"}`}>
          <Reveal as="h2" className="text-center text-2xl font-semibold md:text-[40px]">
            <span id="explore-heading">
              There’s <em>more</em> to Zanzibar
            </span>
          </Reveal>
          <Reveal as="p" delay={80} className="mx-auto mt-3 max-w-[470px] text-center text-sm leading-[1.6] text-[#555b60] md:text-[15px]">
            Beyond your stay, discover more villas and the places that make the island worth exploring.
          </Reveal>

          {/* Mobile and tablet: one hero-style carousel. Each photo is one villa. */}
          <div className={pinned ? "hidden" : "lg:hidden"}>
            <VillaCarousel />
          </div>

          {/* Desktop: details on the left, five photos of the same item on the right */}
          <div
            className={`hidden grid-cols-[376px_1fr] gap-10 lg:grid ${
              pinned ? "mt-8 h-[min(580px,calc(100svh-360px))]" : "mt-20 h-[580px]"
            }`}
          >
            <div className="relative pr-6">
              <div aria-live="polite">
                <VillaDetails villa={current} />
              </div>
              <div aria-hidden="true" className="absolute inset-y-0 right-0 w-0.5 bg-[#cfd0cd]">
                <div
                  className="w-full bg-navy transition-transform duration-500 motion-reduce:transition-none"
                  style={{ height: `${100 / VILLAS.length}%`, transform: `translateY(${active * 100}%)` }}
                />
              </div>
            </div>

            <div className="flex min-w-0 gap-2">
              {Array.from({ length: PHOTO_SLOTS }, (_, slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setExpandedSlot(slot)}
                  onMouseEnter={() => {
                    // Hovering a minimized photo pauses the automatic walk and opens it.
                    if (slot !== expandedSlot) {
                      setExpandedSlot(slot);
                      setInterrupted(true);
                    }
                  }}
                  onMouseLeave={() => setInterrupted(false)}
                  aria-pressed={slot === expandedSlot}
                  aria-label={`${current.name} photo ${slot + 1}`}
                  className={`relative overflow-hidden rounded-[32px] transition-[flex-grow,flex-basis] duration-500 ease-out motion-reduce:transition-none ${SLOT_TINTS[slot]} ${
                    slot === expandedSlot ? "min-w-0 grow basis-0" : "shrink-0 grow-0 basis-10"
                  }`}
                >
                  {/* Every item's photo for this slot sits ready, and fades in when the item changes. */}
                  {VILLAS.map((villa, i) => (
                    <Image
                      key={villa.id}
                      src={villa.images[slot]}
                      alt={i === active ? `${villa.name} photo ${slot + 1}` : ""}
                      fill
                      sizes={slot === expandedSlot ? "55vw" : "10vw"}
                      className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                        i === active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-500 ${
                      slot === expandedSlot ? "opacity-0" : "opacity-20"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VillaCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % VILLAS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = VILLAS[active];
  return (
    <div className="mt-8">
      <div
        className="flex h-[238px] gap-2 md:h-[333px]"
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setPaused(false);
        }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {VILLAS.map((villa, i) => {
          const selected = i === active;
          return (
            <button
              key={villa.id}
              type="button"
              onClick={() => setActive(i)}
              onPointerEnter={(e) => {
                // Mouse hover opens the photo. Touch opens it on tap instead.
                if (e.pointerType !== "touch" && !selected) setActive(i);
              }}
              aria-pressed={selected}
              aria-label={villa.name}
              className={`group relative overflow-hidden transition-[flex-grow,flex-basis,border-radius,opacity,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(29,33,37,0.12)] ${villa.tint} ${
                selected
                  ? "min-w-0 grow basis-0 rounded-[28px]"
                  : "shrink-0 grow-0 basis-5 rounded-[28px] md:basis-10"
              }`}
            >
              <Image
                src={villa.images[0]}
                alt={villa.name}
                fill
                sizes="(min-width: 768px) 60vw, 55vw"
                className={`object-cover transition-transform duration-[1200ms] ease-out ${
                  selected ? "scale-100" : "scale-[1.03] group-hover:scale-[1.05]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-500 ${
                  selected ? "opacity-0" : "opacity-15"
                }`}
              />
              {selected && (
                <span className="absolute top-4 left-4 rounded-full bg-black/80 px-3 py-1 text-sm whitespace-nowrap text-white md:top-5 md:left-5">
                  {villa.name}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <VillaDetails villa={current} />
      </div>
    </div>
  );
}

function VillaDetails({ villa }: { villa: Villa }) {
  return (
    <>
      <h3 className="mt-4 text-base font-semibold lg:mt-0 lg:text-2xl">{villa.name}</h3>
      <p className="mt-1 text-sm text-[#555b60] lg:text-[15px]">{villa.area}</p>
      <p className="mt-2 text-sm leading-[1.6] text-[#555b60] lg:text-base">{villa.text}</p>
      <p className="mt-3 text-sm font-medium lg:text-base">From ${villa.price}/night</p>
      <Link
        href={`/bookings?villa=${villa.id}`}
        className="group mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-navy px-6 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_rgba(51,67,79,0.28)] lg:mt-7 lg:h-14 lg:text-[15px]"
      >
        View villa
        <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
        </svg>
      </Link>
    </>
  );
}
