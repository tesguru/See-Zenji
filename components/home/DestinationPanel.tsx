"use client";

import Image from "next/image";
import { DESTINATIONS } from "./destinations";
import { formatRange, type RecentSearch } from "./recentSearches";

type Props = {
  query: string;
  onChange: (value: string) => void;
  recent: RecentSearch[];
  onSelect: (area: string) => void;
  onSelectRecent: (search: RecentSearch) => void;
};

const TINTS = ["bg-[#fdece7]", "bg-[#e8eefc]"];

export default function DestinationPanel({ query, onChange, recent, onSelect, onSelectRecent }: Props) {
  const term = query.trim().toLowerCase();
  const matches = DESTINATIONS.filter((d) => d.name.toLowerCase().includes(term));
  const showRecent = !term && recent.length > 0;

  return (
    <div className="max-h-[min(560px,72dvh)] overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] md:p-6">
      <label className="relative block">
        <span className="sr-only">Search destinations</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m16.5 16.5 4 4" />
        </svg>
        <input
          autoFocus
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search destinations…"
          autoComplete="off"
          className="h-12 w-full rounded-2xl border border-line bg-[#f3f4f5] pr-4 pl-12 text-sm outline-none placeholder:text-muted focus:border-navy/30 focus:bg-white md:h-14 md:text-[15px]"
        />
      </label>

      {showRecent && (
        <section aria-label="Recent searches" className="mt-5">
          <h2 className="text-[13px] text-muted md:text-[14px]">Recent searches</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {recent.map((search, i) => (
              <li key={search.area || "anywhere"}>
                <button type="button" onClick={() => onSelectRecent(search)} className="group block w-full text-left">
                  <span className={`grid h-[104px] place-items-center rounded-[20px] ${TINTS[i % TINTS.length]}`}>
                    <PinIcon className={i % TINTS.length === 0 ? "text-[#e78a72]" : "text-[#4c6bd6]"} />
                  </span>
                  <span className="mt-2.5 block truncate text-sm font-semibold">{search.area || "Anywhere in Zanzibar"}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-muted">
                    {[formatRange(search.checkIn, search.checkOut), search.guests ? `${search.guests} ${search.guests === 1 ? "guest" : "guests"}` : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="Our destinations" className={showRecent ? "mt-6 border-t border-line pt-5" : "mt-5"}>
        <h2 className="text-[13px] text-muted md:text-[14px]">Our destinations</h2>
        {matches.length ? (
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-4">
            {matches.map((destination) => (
              <li key={destination.name}>
                <button type="button" onClick={() => onSelect(destination.name)} className="group block w-full text-left">
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-[18px] bg-[#dcdbd7] transition group-hover:brightness-95">
                    <Image src={destination.image} alt="" fill sizes="(min-width: 768px) 200px, 44vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-2.5 block truncate text-sm font-semibold">{destination.name}</span>
                  <span className="mt-0.5 block text-[13px] text-muted">{destination.villas} villas</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted">No destinations match “{query.trim()}”.</p>
        )}
      </section>
    </div>
  );
}

function PinIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}
