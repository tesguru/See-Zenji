"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import DatePicker from "./DatePicker";
import DestinationPanel from "./DestinationPanel";
import GuestPicker, { EMPTY_GUESTS, totalGuests, type GuestCounts } from "./GuestPicker";
import { Divider, Panel, Segment } from "./SearchControls";
import { readRecent, saveRecent, type RecentSearch } from "./recentSearches";
import { useDismiss } from "./useDismiss";
import { useSearchDock } from "./SearchDock";

type Field = "where" | "when" | "guest";

const short = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const guestsLabel = (n: number) => (n ? `${n} guest${n === 1 ? "" : "s"}` : "Add guests");

type SearchValues = { area: string; checkIn: string; checkOut: string; guests: number };

export default function SearchBar({
  initial,
  onSubmit,
  flush = false,
  pinMobile = true,
  overlay = false,
}: {
  /** Values the bar starts with, for pages that already have a search. */
  initial?: Partial<SearchValues>;
  /** When given, the bar hands the values over instead of going to /search. */
  onSubmit?: (values: SearchValues) => void;
  /** Drop the top margin when the bar sits directly under the navbar. */
  flush?: boolean;
  /** False keeps the bar in the page flow on phones. */
  pinMobile?: boolean;
  /** True keeps the bar out of the page flow. It only shows when the navbar pill opens it. */
  overlay?: boolean;
} = {}) {
  const router = useRouter();
  const [active, setActive] = useState<Field | null>(null);
  const [area, setArea] = useState(initial?.area ?? "");
  const [checkIn, setCheckIn] = useState(initial?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initial?.checkOut ?? "");
  const [guests, setGuests] = useState<GuestCounts>({ ...EMPTY_GUESTS, adults: initial?.guests ?? 0 });
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<RecentSearch[]>([]);
  const [stuck, setStuck] = useState(false);
  const [navH, setNavH] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  // The navbar opens the bar; the bar reports its values back to the navbar.
  const dock = useSearchDock();
  const expanded = dock?.expanded ?? false;
  const navHidden = dock?.navHidden ?? false;
  const request = dock?.request;
  const dockCollapse = dock?.collapse;
  const clearRequest = dock?.clearRequest;
  const setDockSummary = dock?.setSummary;
  const setAnchorHidden = dock?.setAnchorHidden;

  const count = totalGuests(guests);
  // "Dec 24 – 28" when both dates are in one month, else "Dec 24 – Jan 2".
  const dates = !checkIn
    ? ""
    : !checkOut
      ? short(checkIn)
      : checkIn.slice(0, 7) === checkOut.slice(0, 7)
        ? `${short(checkIn)} – ${new Date(`${checkOut}T00:00:00`).getDate()}`
        : `${short(checkIn)} – ${short(checkOut)}`;

  // Small screens use a full-screen sheet instead of popovers.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Small screens have no compact navbar bar, so the bar pins itself there.
  // The navbar pill waits until this bar has fully slid behind the navbar.
  useEffect(() => {
    const onScroll = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      setStuck(rect.top < 0);
      setAnchorHidden?.(rect.bottom <= headerBottom + 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [setAnchorHidden]);

  // Keep the navbar's compact bar in sync with the chosen values.
  useEffect(() => {
    setDockSummary?.({ area, dates, count });
  }, [setDockSummary, area, dates, count]);

  // Open the field the navbar asked for.
  useEffect(() => {
    if (!request) return;
    if (request === "where") {
      setQuery("");
      setRecent(readRecent());
    }
    setActive(request);
    clearRequest?.();
  }, [request, clearRequest]);

  // The pinned bar sits below the sticky navbar, so follow its height.
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const sync = () => setNavH(header.getBoundingClientRect().height);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  // The sheet owns the screen: stop the page behind it from scrolling.
  useEffect(() => {
    if (!isMobile || !active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMobile, active]);

  const close = useCallback(() => {
    setActive(null);
    dockCollapse?.();
  }, [dockCollapse]);
  const ref = useDismiss<HTMLFormElement>(active !== null && !isMobile, close);

  useEffect(() => {
    if (!isMobile || !active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobile, active, close]);

  // On desktop, Escape also closes the open bar when no field panel is open.
  // (With a panel open, useDismiss below handles Escape.)
  useEffect(() => {
    if (!expanded || isMobile || active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded, isMobile, active, close]);

  // Clicking a field in the hero bar on desktop lifts the bar to the top of the screen
  // and hides the navbar, the same way the navbar pill does after you scroll.
  const toggle = (field: Field) => {
    if (active === field) {
      setActive(null);
      if (!isMobile) dockCollapse?.();
      return;
    }
    if (!isMobile && !expanded) dock?.expand();
    setActive(field);
  };

  const openWhere = () => {
    if (!isMobile && !expanded) dock?.expand();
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
    setGuests({ ...EMPTY_GUESTS, adults: search.guests });
    close();
  };

  const setDates = (from: string, to: string) => {
    setCheckIn(from);
    setCheckOut(to);
  };

  const back = () => {
    setActive((current) => (current === "guest" ? "when" : current === "when" ? "where" : null));
  };

  const submit = () => {
    const values = { area, checkIn, checkOut, guests: count };
    if (onSubmit) {
      onSubmit(values);
      close();
      return;
    }
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (count) params.set("guests", String(count));
    saveRecent({ area, checkIn, checkOut, guests: count });
    close();
    router.push(params.toString() ? `/search?${params}` : "/search");
  };

  const destinationPanel = (
    <DestinationPanel query={query} onChange={setQuery} recent={recent} onSelect={selectArea} onSelectRecent={selectRecent} />
  );
  const datePanel = <DatePicker checkIn={checkIn} checkOut={checkOut} onChange={setDates} onDone={isMobile ? undefined : close} />;
  const guestPanel = <GuestPicker value={guests} onChange={setGuests} onDone={isMobile ? undefined : close} />;
  const panels: Record<Field, ReactNode> = { where: destinationPanel, when: datePanel, guest: guestPanel };

  const pinned = expanded || (stuck && isMobile && pinMobile && !overlay);
  const barInset = pinned
    ? "fixed inset-x-0 z-40 border-b border-line bg-white/95 px-[18px] pt-2 pb-4 shadow-[0_16px_40px_rgba(29,33,37,0.10)] backdrop-blur md:px-10 md:pt-[18px] md:pb-7"
    : "relative z-40";

  // The mobile sheet must live at the page root. Inside the page it sits
  // under the sticky navbar, and the navbar covers its top part.
  // The outer div holds the space while the bar is open under the navbar.
  // An overlay bar holds no space: it only appears when the pill opens it.
  return (
    <>
    {expanded && !isMobile && (
      <div aria-hidden="true" onClick={close} className="fixed inset-0 z-30 bg-black/30" />
    )}
    <div ref={anchorRef} className={overlay ? "" : flush ? "h-[76px] md:h-[88px]" : "mt-7 h-[76px] md:mt-9 md:h-[88px]"}>
      <div
        className={`${barInset} ${pinned && isMobile ? "transition-[top] duration-300" : ""}`}
        style={pinned ? { top: expanded && !isMobile ? 0 : isMobile ? (navHidden ? 0 : navH) : navH } : undefined}
      >
        {(!overlay || expanded) && (
        <form
          ref={ref}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="relative mx-auto flex h-[76px] max-w-[838px] items-center rounded-full border border-line bg-white pr-2 md:h-[88px] md:pr-2.5"
        >
          <Segment label="Where" open={active === "where"} onClick={openWhere}>
            {area || (
              <>
                <span className="md:hidden">Where in Zanzibar?</span>
                <span className="hidden md:inline">Anywhere in Zanzibar</span>
              </>
            )}
          </Segment>
          <Divider />
          <Segment label="When" open={active === "when"} onClick={() => toggle("when")}>
            {dates || "Add dates"}
          </Segment>
          <Divider className="hidden md:block" />
          <Segment label="Guest" open={active === "guest"} onClick={() => toggle("guest")} className="hidden md:block">
            {guestsLabel(count)}
          </Segment>

          <button
            type="submit"
            aria-label="Search villas"
            className="grid size-[52px] shrink-0 place-items-center rounded-full bg-navy text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_rgba(51,67,79,0.28)] active:translate-y-0 md:size-[65px]"
          >
            <svg viewBox="0 0 24 24" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m17 17 4 4" />
            </svg>
          </button>

          {!isMobile && active === "where" && (
            <Panel className="left-1/2 w-[min(920px,calc(100vw-64px))] -translate-x-1/2 p-0">
              {destinationPanel}
            </Panel>
          )}
          {!isMobile && active === "when" && (
            <Panel className="left-1/2 w-[min(840px,calc(100vw-64px))] -translate-x-1/2 p-0">
              {datePanel}
            </Panel>
          )}
          {!isMobile && active === "guest" && (
            <Panel className="right-0 w-[340px] p-0">
              {guestPanel}
            </Panel>
          )}
        </form>
        )}
      </div>
    </div>

    {isMobile && active && mounted && createPortal((
        <div role="dialog" aria-modal="true" aria-label="Search villas" className="fixed inset-0 z-[100] flex flex-col bg-white md:hidden">
          <div className="flex items-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
            <button type="button" onClick={back} className="flex items-center gap-2 py-1 text-sm font-medium">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M20 12H5" />
                <path d="m11 6-6 6 6 6" />
              </svg>
              Back
            </button>
          </div>

          <div className="mx-4 mt-1 flex items-center rounded-full border border-line bg-white px-1.5 py-1.5 shadow-[0_2px_10px_rgb(0_0_0/0.05)]">
            {([
              { field: "where" as Field, label: area || "Where in Zanzibar?" },
              { field: "when" as Field, label: dates || "Add dates" },
              { field: "guest" as Field, label: guestsLabel(count) },
            ]).map(({ field, label }, i) => (
              <span key={field} className="flex min-w-0 flex-1 items-center">
                {i > 0 && <span aria-hidden="true" className="h-6 w-px shrink-0 bg-line" />}
                <button
                  type="button"
                  onClick={() => setActive(field)}
                  aria-pressed={active === field}
                  className={`min-w-0 flex-1 truncate rounded-full px-2.5 py-1.5 text-[13px] ${
                    active === field ? "bg-[#f3f4f5] font-semibold" : "font-medium"
                  }`}
                >
                  {label}
                </button>
              </span>
            ))}
          </div>

          <div className="mt-3 flex-1 overflow-y-auto overscroll-contain">{panels[active]}</div>

          <div className="border-t border-line px-4 py-4">
            <button
              type="button"
              onClick={submit}
              className="w-full rounded-full bg-navy py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-ink"
            >
              Search villas
            </button>
          </div>
        </div>
    ), document.body)}
    </>
  );
}

