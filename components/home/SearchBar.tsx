"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import DestinationPanel from "./DestinationPanel";
import { DESTINATIONS } from "./destinations";
import { readRecent, saveRecent, type RecentSearch } from "./recentSearches";
import { useDismiss } from "./useDismiss";
import { DateInput, Divider, Panel, Segment, Step } from "./SearchControls";

type Field = "where" | "when" | "guest";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default function SearchBar() {
  const router = useRouter();
  const [active, setActive] = useState<Field | null>(null);
  const [area, setArea] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(0);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<RecentSearch[]>([]);
  const [stuck, setStuck] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  // Pin the bar to the top once it scrolls out of view (tablet and desktop).
  useEffect(() => {
    const onScroll = () => setStuck((anchorRef.current?.getBoundingClientRect().top ?? 0) < 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setActive(null), []);
  const ref = useDismiss<HTMLFormElement>(active !== null, close);
  const toggle = (field: Field) => setActive((current) => (current === field ? null : field));

  const openWhere = () => {
    setQuery("");
    setRecent(readRecent());
    setActive("where");
  };

  const selectArea = (name: string) => {
    setArea(name);
    setActive("when");
  };

  const selectRecent = (search: RecentSearch) => {
    const upcoming = search.checkIn >= new Date().toLocaleDateString("en-CA");
    setArea(search.area);
    setCheckIn(upcoming ? search.checkIn : "");
    setCheckOut(upcoming ? search.checkOut : "");
    setGuests(search.guests);
    close();
  };

  const onWhereKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const term = query.trim().toLowerCase();
    if (e.key !== "Enter" || !term) return;
    e.preventDefault();
    const match = DESTINATIONS.find((d) => d.name.toLowerCase().includes(term));
    if (match) selectArea(match.name);
  };

  const dates = checkIn
    ? `${formatDate(checkIn)}${checkOut ? ` – ${formatDate(checkOut)}` : ""}`
    : "";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", String(guests));
    saveRecent({ area, checkIn, checkOut, guests });
    close();
    router.push(`/apartments?${params}`);
  };

  return (
    // The outer div holds the space while the bar is pinned.
    <div ref={anchorRef} className="mt-7 h-[76px] md:mt-9 md:h-[88px]">
      <div className={stuck ? "relative z-40 md:fixed md:inset-x-0 md:top-0 md:z-50 md:border-b md:border-line md:bg-white md:px-10 md:py-[22px]" : "relative z-40"}>
        <form
          ref={ref}
          role="search"
          onSubmit={onSubmit}
          className="relative mx-auto flex h-[76px] max-w-[838px] items-center rounded-full border border-line bg-white pr-2 md:h-[88px] md:pr-2.5"
        >
          {active === "where" ? (
            <label className="min-w-0 flex-1 py-3 pl-6 md:pl-[40px]">
              <span className="block text-sm font-semibold md:text-[13px]">Where</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onWhereKeyDown}
                placeholder="Where in Zanzibar?"
                autoComplete="off"
                className="mt-1 block w-full bg-transparent text-base outline-none placeholder:text-sm placeholder:text-muted md:text-[15px] md:placeholder:text-[15px]"
              />
            </label>
          ) : (
            <Segment label="Where" open={false} onClick={openWhere}>
              {area || (
                <>
                  <span className="md:hidden">All of Zanzibar</span>
                  <span className="hidden md:inline">Anywhere in Zanzibar</span>
                </>
              )}
            </Segment>
          )}
          <Divider />
          <Segment label="When" open={active === "when"} onClick={() => toggle("when")}>
            {dates || "Add dates"}
          </Segment>
          <Divider className="hidden md:block" />
          <Segment label="Guest" open={active === "guest"} onClick={() => toggle("guest")} className="hidden md:block">
            {guests ? `${guests} guest${guests > 1 ? "s" : ""}` : "Add guests"}
          </Segment>

          <button
            type="submit"
            aria-label="Search apartments"
            className="grid size-[52px] shrink-0 place-items-center rounded-full bg-navy text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_rgba(51,67,79,0.28)] active:translate-y-0 md:size-[65px]"
          >
            <svg viewBox="0 0 24 24" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m17 17 4 4" />
            </svg>
          </button>

          {active === "where" && (
            <DestinationPanel query={query} recent={recent} onSelect={selectArea} onSelectRecent={selectRecent} />
          )}

          {active === "when" && (
            <Panel className="inset-x-0 mx-auto w-full max-w-sm">
              <div className="grid grid-cols-2 gap-3 p-2">
                <DateInput
                  label="Check in"
                  value={checkIn}
                  onChange={(value) => {
                    setCheckIn(value);
                    if (checkOut && value >= checkOut) setCheckOut("");
                  }}
                />
                <DateInput label="Check out" value={checkOut} min={checkIn} onChange={setCheckOut} />
              </div>
            </Panel>
          )}

          {active === "guest" && (
            <Panel className="right-0 w-64">
              <div className="flex items-center justify-between px-3 py-2">
                <span>Guests</span>
                <div className="flex items-center gap-3">
                  <Step label="Remove guest" disabled={guests === 0} onClick={() => setGuests((g) => g - 1)}>−</Step>
                  <output className="w-6 text-center">{guests}</output>
                  <Step label="Add guests" disabled={guests === 20} onClick={() => setGuests((g) => g + 1)}>+</Step>
                </div>
              </div>
            </Panel>
          )}
        </form>
      </div>
    </div>
  );
}
