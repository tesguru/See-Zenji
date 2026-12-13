"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Reveal from "./Reveal";

type Area = {
  slug: string;
  name: string;
  text: string;
  /** e.g. "/areas/north.jpg" (file in /public). Blank shows the placeholder colour. */
  image?: string;
  tint: string;
};

const AREAS: Area[] = [
  {
    slug: "north-coast",
    name: "North coast",
    text: "Discover Nungwi and Kendwa, with beautiful beaches and laid back island villas",
    image: "/images/zanzibar/north-coast.png",
    tint: "bg-[#b9cdd6]",
  },
  {
    slug: "east-coast",
    name: "East coast",
    text: "Explore Paje and Jambiani, known for open beaches and a relaxed sea rhythm",
    image: "/images/zanzibar/east-coast.png",
    tint: "bg-[#a9b8a0]",
  },
  {
    slug: "north-east-coast",
    name: "North-east coast",
    text: "Find quiet escapes around Matemwe and Kiwengwa, with ocean views and beachfront villas",
    image: "/images/zanzibar/north-east-coast.png",
    tint: "bg-[#cfae85]",
  },
  {
    slug: "stone-town-west",
    name: "Stone town & west",
    text: "Stay close to historical streets, local culture and the island’s rich heritage",
    image: "/images/zanzibar/stone-town-west.png",
    tint: "bg-[#a89c8f]",
  },
];

export default function ExploreZanzibar() {
  const [active, setActive] = useState(0);
  const current = AREAS[active];

  return (
    <section aria-labelledby="explore-heading" className="bg-[#f0e3d0] lg:sticky lg:top-0 lg:z-0">
      <div className="mx-auto max-w-[1512px] px-[18px] py-12 md:px-10 lg:px-[70px] lg:py-[88px]">
        <Reveal as="h2" className="text-center text-2xl font-semibold md:text-[40px]">
          <span id="explore-heading">
            There’s <em>more</em> to Zanzibar
          </span>
        </Reveal>
        <Reveal as="p" delay={80} className="mx-auto mt-3 max-w-[470px] text-center text-sm leading-[1.6] text-[#555b60] md:text-[15px]">
          Beyond your stay, discover the places, landscapes and local experiences that make the island
          worth exploring.
        </Reveal>

        {/* Mobile and tablet: one card per area */}
        <ul className="mt-8 grid gap-12 md:grid-cols-2 md:gap-x-6 lg:hidden">
          {AREAS.map((area, i) => (
            <Reveal as="li" key={area.slug} delay={i * 80}>
              <div className={`relative aspect-[3/2] overflow-hidden rounded-3xl ${area.tint}`}>
                <AreaImage area={area} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <AreaDetails area={area} />
            </Reveal>
          ))}
        </ul>

        {/* Desktop: details on the left, expanding panels on the right */}
        <div className="mt-20 hidden h-[580px] grid-cols-[376px_1fr] gap-10 lg:grid">
          <div className="relative pr-6">
            <div aria-live="polite">
              <AreaDetails area={current} />
            </div>
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-0.5 bg-[#cfd0cd]">
              <div
                className="w-full bg-navy transition-transform duration-500 motion-reduce:transition-none"
                style={{ height: `${100 / AREAS.length}%`, transform: `translateY(${active * 100}%)` }}
              />
            </div>
          </div>

          <div className="flex min-w-0 gap-2">
            {AREAS.map((area, i) => (
              <button
                key={area.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={area.name}
                className={`relative overflow-hidden rounded-[32px] transition-[flex-grow,flex-basis] duration-500 ease-out motion-reduce:transition-none ${area.tint} ${
                  i === active ? "min-w-0 grow basis-0" : "shrink-0 grow-0 basis-10"
                }`}
              >
                <AreaImage area={area} sizes="55vw" />
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-black transition-opacity duration-500 ${i === active ? "opacity-0" : "opacity-20"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AreaImage({ area, sizes }: { area: Area; sizes: string }) {
  if (!area.image) return null;
  return <Image src={area.image} alt="" fill sizes={sizes} className="object-cover" />;
}

function AreaDetails({ area }: { area: Area }) {
  return (
    <>
      <h3 className="mt-4 text-base font-semibold lg:mt-0 lg:text-2xl">{area.name}</h3>
      <p className="mt-2 text-sm leading-[1.6] text-[#555b60] lg:text-base">{area.text}</p>
      <Link
        href={`/apartments?area=${encodeURIComponent(area.name)}`}
        className="group mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-navy px-6 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_rgba(51,67,79,0.28)] lg:mt-7 lg:h-14 lg:text-[15px]"
      >
        Show villas
        <svg viewBox="0 0 16 12" className="w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
        </svg>
      </Link>
    </>
  );
}
