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
  image: string;
  tint: string;
};

const VILLAS: Villa[] = [
  {
    id: "villa-1",
    name: "Lagoon family villa",
    area: "Nungwi, North coast",
    text: "A whitewashed villa beside the lagoon with a fenced garden, made for families.",
    price: 350,
    image: "/images/New%20Hero/Image%201.png",
    tint: "bg-[#b9cdd6]",
  },
  {
    id: "villa-2",
    name: "Coral house",
    area: "Paje, East coast",
    text: "Palm-shaded home a short walk from the kite beach in Paje.",
    price: 298,
    image: "/images/New%20Hero/Image%203.png",
    tint: "bg-[#a9b8a0]",
  },
  {
    id: "villa-3",
    name: "Dhow view villa",
    area: "Matemwe, North-east coast",
    text: "Quiet ocean-view villa near Mnemba Atoll with a private pool.",
    price: 420,
    image: "/images/New%20Hero/Image%204.png",
    tint: "bg-[#cfae85]",
  },
  {
    id: "villa-4",
    name: "Palm court villa",
    area: "Kendwa, North coast",
    text: "Sunset bungalow with a shaded courtyard, steps from Kendwa beach.",
    price: 275,
    image: "/images/New%20Hero/Image%205.png",
    tint: "bg-[#a89c8f]",
  },
  {
    id: "villa-5",
    name: "Baraka beach house",
    area: "Jambiani, East coast",
    text: "Beachfront house on the quiet south-east coast with open sea views.",
    price: 510,
    image: "/images/Image%201.png",
    tint: "bg-[#9db7c4]",
  },
  {
    id: "villa-6",
    name: "Stone Town spice house",
    area: "Stone Town, West",
    text: "Restored Swahili house with carved doors in the heart of Stone Town.",
    price: 240,
    image: "/images/zanzibar/stone-town-west.png",
    tint: "bg-[#a89c8f]",
  },
];

/** How much page scroll each extra villa takes on desktop. */
const VH_PER_VILLA = 55;

export default function ExploreZanzibar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const current = VILLAS[active];

  // Desktop pins the section and turns page scroll into a walk through every villa.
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

  // Pinned mode: follow the page scroll and open one villa after another.
  useEffect(() => {
    if (!pinned) return;
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const total = section.offsetHeight - window.innerHeight;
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
  }, [pinned]);

  // Clicking a panel brings the page to the matching stop on desktop.
  const openVilla = (index: number) => {
    const section = sectionRef.current;
    if (pinned && section) {
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + total * ((index + 0.5) / VILLAS.length), behavior: "smooth" });
    }
    setActive(index);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="explore-heading"
      className="relative bg-[#f0e3d0]"
      style={pinned ? { height: `calc(100svh + ${(VILLAS.length - 1) * VH_PER_VILLA}vh)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-[100svh] items-center overflow-hidden" : ""}>
        <div className={`mx-auto w-full max-w-[1512px] px-[18px] md:px-10 lg:px-[70px] ${pinned ? "py-6" : "py-12 lg:py-[88px]"}`}>
          <Reveal as="h2" className="text-center text-2xl font-semibold md:text-[40px]">
            <span id="explore-heading">
              There’s <em>more</em> to Zanzibar
            </span>
          </Reveal>
          <Reveal as="p" delay={80} className="mx-auto mt-3 max-w-[470px] text-center text-sm leading-[1.6] text-[#555b60] md:text-[15px]">
            Beyond your stay, discover more villas and the places that make the island worth exploring.
          </Reveal>

          {/* Mobile and tablet: one card per villa */}
          <ul className={`mt-8 grid gap-12 md:grid-cols-2 md:gap-x-6 ${pinned ? "hidden" : "lg:hidden"}`}>
            {VILLAS.map((villa, i) => (
              <Reveal as="li" key={villa.id} delay={i * 80}>
                <div className={`relative aspect-[3/2] overflow-hidden rounded-3xl ${villa.tint}`}>
                  <Image src={villa.image} alt={villa.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <VillaDetails villa={villa} />
              </Reveal>
            ))}
          </ul>

          {/* Desktop: details on the left, expanding villa panels on the right */}
          <div
            className={`hidden grid-cols-[376px_1fr] gap-10 lg:grid ${
              pinned ? "mt-8 h-[min(580px,calc(100svh-290px))]" : "mt-20 h-[580px]"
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
              {VILLAS.map((villa, i) => (
                <button
                  key={villa.id}
                  type="button"
                  onClick={() => openVilla(i)}
                  aria-pressed={i === active}
                  aria-label={villa.name}
                  className={`relative overflow-hidden rounded-[32px] transition-[flex-grow,flex-basis] duration-500 ease-out motion-reduce:transition-none ${villa.tint} ${
                    i === active ? "min-w-0 grow basis-0" : "shrink-0 grow-0 basis-10"
                  }`}
                >
                  <Image src={villa.image} alt="" fill sizes="55vw" className="object-cover" />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 bg-black transition-opacity duration-500 ${i === active ? "opacity-0" : "opacity-20"}`}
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
        <svg viewBox="0 0 16 12" className="w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
        </svg>
      </Link>
    </>
  );
}
