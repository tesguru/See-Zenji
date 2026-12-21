"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import HeartButton from "./HeartButton";
import Reveal from "./Reveal";
import { useSaved } from "@/lib/account";

type Villa = {
  id: string;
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
  id: `villa-${i + 1}`,
  name: "Lagoon family villa",
  bedrooms: 4,
  guests: 8,
  price: 350,
  image: IMAGES[i],
}));

/** How much page scroll each extra villa takes on desktop. */
const VH_PER_VILLA = 60;

const gutter = "px-[18px] md:px-10 lg:px-[67px]";

export default function HandpickedVillas() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [saved, toggleSaved] = useSaved();

  // Desktop pins the section and turns page scroll into sideways motion.
  // Small screens and reduced-motion visitors keep the normal swipe row.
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

  const updateEdges = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const start = viewport.scrollLeft <= 1;
    const end = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  // Pinned mode: follow the page scroll and slide the row from left to right.
  useEffect(() => {
    if (!pinned) return;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const total = section.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0;
      const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
      track.style.transform = `translate3d(${-progress * max}px, 0, 0)`;
      const start = progress <= 0.001;
      const end = progress >= 0.999;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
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
      track.style.transform = "";
    };
  }, [pinned]);

  // Swipe row mode: keep the arrows in step with the row position.
  useEffect(() => {
    if (pinned) return;
    const viewport = viewportRef.current;
    updateEdges();
    viewport?.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      viewport?.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [pinned, updateEdges]);

  const scroll = (direction: 1 | -1) => {
    if (pinned) {
      const section = sectionRef.current;
      if (!section) return;
      const total = section.offsetHeight - window.innerHeight;
      window.scrollBy({ top: direction * (total / Math.max(1, VILLAS.length - 1)), behavior: "smooth" });
      return;
    }
    const viewport = viewportRef.current;
    const card = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!viewport || !card) return;
    const gap = parseFloat(getComputedStyle(trackRef.current!).columnGap) || 0;
    viewport.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="handpicked-heading"
      className="mx-auto max-w-[1512px]"
      style={pinned ? { height: `calc(100svh + ${(VILLAS.length - 1) * VH_PER_VILLA}vh)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-6"
            : "py-12 md:py-20"
        }
      >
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

        <div
          ref={viewportRef}
          className={
            pinned
              ? "mt-5 overflow-hidden md:mt-9"
              : `mt-5 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:mt-9 md:scroll-px-10 lg:scroll-px-[67px] [&::-webkit-scrollbar]:hidden`
          }
        >
          <ul
            ref={trackRef}
            className={
              pinned
                ? `flex w-max gap-4 px-10 will-change-transform lg:px-[67px]`
                : `flex w-max gap-3 md:gap-4 ${gutter}`
            }
          >
            {VILLAS.map((villa) => {
              const isSaved = saved.includes(villa.id);
              return (
                <li
                  key={villa.id}
                  className={`group w-[164px] shrink-0 md:w-[320px] lg:w-[424px] ${pinned ? "" : "snap-start"}`}
                >
                  <Link
                    href={`/bookings?villa=${villa.id}`}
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
                    <HeartButton
                      saved={isSaved}
                      onToggle={() => toggleSaved(villa.id)}
                      label={`${isSaved ? "Remove" : "Save"} ${villa.name}`}
                      className="absolute top-3 right-3 z-10 grid size-8 place-items-center md:top-5 md:right-5"
                    />
                  </Link>

                  <h3 className="mt-3 text-sm font-semibold md:mt-5 md:text-lg">{villa.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted md:mt-3 md:gap-3 md:text-base">
                    {villa.bedrooms} bedrooms
                    <span aria-hidden="true" className="size-0.5 rounded-full bg-current md:size-1.5 md:opacity-70" />
                    {villa.guests} guests
                  </p>
                  <p className="mt-1 text-xs md:text-base md:text-muted">From ${villa.price}/night</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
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
