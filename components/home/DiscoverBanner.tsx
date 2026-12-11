import Image from "next/image";
import Link from "next/link";

// Background photo: put the file in /public and set the path, e.g. "/banner.jpg".
const BANNER_SRC = "/images/landing/discover-banner.png";

export default function DiscoverBanner() {
  return (
    <section
      aria-labelledby="discover-heading"
      className="relative isolate flex h-[520px] items-end bg-[#8d867d] lg:h-[850px]"
    >
      {BANNER_SRC && <Image src={BANNER_SRC} alt="" fill sizes="100vw" className="-z-20 object-cover" />}
      {/* Darkens the photo so the white text stays readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/40" />

      <div className="mx-auto w-full max-w-[1440px] px-[18px] pb-10 md:px-10 md:pb-16 lg:px-[67px] lg:pb-[98px]">
        <h2
          id="discover-heading"
          className="max-w-[360px] text-[32px] leading-[1.22] font-medium text-white md:max-w-[440px] md:text-[40px]"
        >
          Let your stay be the beginning of <em>something more</em>
        </h2>
        <Link
          href="/apartments"
          className="mt-6 inline-flex h-[54px] items-center gap-2.5 rounded-full border border-white px-6 text-[15px] text-white transition hover:bg-white hover:text-ink"
        >
          Discover Zanzibar
          <svg viewBox="0 0 16 12" className="w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
