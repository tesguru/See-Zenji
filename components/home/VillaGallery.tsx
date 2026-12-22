"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Villa = {
  name: string;
  image: string;
  tint: string;
};

const VILLAS: Villa[] = [
  { name: "Villa Bluu", image: "/images/New%20Hero/Image%201.png", tint: "bg-[#b9cdd6]" },
  { name: "Villa 2", image: "/images/New%20Hero/Image%203.png", tint: "bg-[#9db7c4]" },
  { name: "Villa 3", image: "/images/New%20Hero/Image%204.png", tint: "bg-[#8fc4e8]" },
  { name: "Villa 4", image: "/images/New%20Hero/Image%205.png", tint: "bg-[#3d4a52]" },
];

export default function VillaGallery() {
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

  return (
    <section
      aria-label="Featured villas"
      className="mt-[40px] flex h-[238px] gap-2 md:mt-[69px] md:h-[333px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {VILLAS.map((villa, i) => {
        const selected = i === active;
        return (
          <button
            key={villa.name}
            type="button"
            onClick={() => setActive(i)}
            onMouseEnter={() => {
              // Hovering a minimized photo pauses the automatic walk and opens it.
              if (!selected) setActive(i);
            }}
            aria-pressed={selected}
            aria-label={villa.name}
            className={`group relative overflow-hidden transition-[flex-grow,flex-basis,border-radius,opacity,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(29,33,37,0.12)] ${villa.tint} ${
              selected
                ? "min-w-0 grow basis-0 rounded-[28px]"
                : "shrink-0 grow-0 basis-7 rounded-[28px] md:basis-[57px]"
            } ${i === 4 ? "hidden md:block" : ""}`}
          >
            <Image
              src={villa.image}
              alt={villa.name}
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 75vw, 70vw"
              className={`object-cover transition-transform duration-[1200ms] ease-out ${
                selected ? "scale-100" : "scale-[1.03] group-hover:scale-[1.05]"
              }`}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                selected ? "bg-black/0" : "bg-black/15"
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
    </section>
  );
}
