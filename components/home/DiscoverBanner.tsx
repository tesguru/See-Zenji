"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

// Background photo: put the file in /public and set the path, e.g. "/banner.jpg".
const BANNER_SRC = "/images/landing/discover-banner.png";

export default function DiscoverBanner() {
  const photo = useRef<HTMLDivElement>(null);

  // Slow parallax: the photo moves a little as the section scrolls past.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = () => {
      frame = 0;
      const el = photo.current;
      if (!el) return;
      const rect = el.parentElement!.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      el.style.transform = `translate3d(0, ${(progress - 0.5) * -70}px, 0) scale(1.12)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };
    move();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      aria-labelledby="discover-heading"
      className="relative isolate flex h-[520px] items-end overflow-hidden bg-[#8d867d] lg:h-[850px]"
    >
      <div ref={photo} className="absolute inset-0 -z-20 will-change-transform">
        <Image src={BANNER_SRC} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      {/* Darkens the photo so the white text stays readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/40" />

      <div className="mx-auto w-full max-w-[1440px] px-[18px] pb-10 md:px-10 md:pb-16 lg:px-[67px] lg:pb-[98px]">
        <Reveal as="h2" className="max-w-[360px] text-[32px] leading-[1.22] font-medium text-white md:max-w-[440px] md:text-[40px]">
          <span id="discover-heading">
            Let your stay be the beginning of <em>something more</em>
          </span>
        </Reveal>
        <Reveal delay={120}>
          <Link
            href="/apartments"
            className="group mt-6 inline-flex h-[54px] items-center gap-2.5 rounded-full border border-white px-6 text-[15px] text-white transition hover:bg-white hover:text-ink"
          >
            Discover Zanzibar
            <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
