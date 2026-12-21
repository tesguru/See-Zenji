"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { useDismiss } from "./useDismiss";
import { useSearchDock, type DockField } from "./SearchDock";
import { useAuth } from "@/components/auth/AuthProvider";

const NAV_LINKS = [
  { label: "Villas", href: "/search" },
  { label: "Areas", href: "/search" },
  { label: "List Your Villa", href: "/list-your-villa" },
];

export default function Navbar({ alwaysPill = false }: { alwaysPill?: boolean } = {}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const dock = useSearchDock();

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Once the page moves, the bar swaps its links for the compact search bar.
  // On phones the landing navbar also slides away while scrolling down, so
  // only the pinned search bar stays on top. Scrolling up brings it back.
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 8);
      if (!isHome || !isMobile) {
        setHidden(false);
        lastY = y;
        return;
      }
      const diff = y - lastY;
      if (y <= 72) setHidden(false);
      else if (diff > 4) setHidden(true);
      else if (diff < -4) setHidden(false);
      if (Math.abs(diff) > 4) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome, isMobile]);

  const setNavHidden = dock?.setNavHidden;
  useEffect(() => {
    setNavHidden?.(isMobile && hidden);
  }, [setNavHidden, isMobile, hidden]);

  const headerBg = isHome && !scrolled ? "bg-[#deecf3]" : "bg-white";

  const expanded = dock?.expanded ?? false;
  const heroHidden = dock?.anchorHidden ?? false;

  // On the landing page the pill waits until the hero search has scrolled away.
  // Pages without a hero keep the pill in the navbar at all times.
  const searchGone = alwaysPill || (isHome ? heroHidden : scrolled);

  // Back at the top, the wide bar belongs to the hero again.
  const collapse = dock?.collapse;
  useEffect(() => {
    if (!searchGone) collapse?.();
  }, [searchGone, collapse]);

  // While the big bar is open under the navbar, it replaces the pill.
  const showSearch = Boolean(dock) && searchGone && !expanded;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,transform] duration-300 ${headerBg} ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        // The big search bar takes the top of the screen on desktop, so the navbar steps aside.
        expanded ? "md:invisible md:pointer-events-none" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-[18px] pt-4 transition-[padding] duration-300 md:px-10 md:pt-8 lg:px-[67px] lg:pt-6 ${
          scrolled || showSearch ? "pb-5" : "pb-0"
        }`}
      >
        <Logo />

        {showSearch && dock ? (
          <>
            <div className="hidden min-w-0 flex-1 justify-center md:flex">
              <CompactSearch onField={dock.expand} summary={dock.summary} />
            </div>
            <div className="hidden shrink-0 md:block">
              <AccountMenu />
            </div>
          </>
        ) : (
          // Links sit with the Account pill on the right, as on the landing page design.
          <div className="hidden flex-1 items-center justify-end gap-16 md:flex">
            <nav aria-label="Main" className="flex gap-12">
              {NAV_LINKS.map((link) => (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className="whitespace-nowrap text-[15px] text-ink transition-colors duration-200 hover:text-navy/70"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <AccountMenu />
          </div>
        )}

        <MobileMenu />
      </div>
    </header>
  );
}

function CompactSearch({
  summary,
  onField,
}: {
  summary: { area: string; dates: string; count: number };
  onField: (field?: DockField) => void;
}) {
  const guests = summary.count ? `${summary.count} guest${summary.count === 1 ? "" : "s"}` : "Add guest";

  return (
    <div className="flex h-[48px] w-full max-w-[560px] items-center overflow-hidden rounded-full border border-line bg-white pr-1.5 pl-1">
      <CompactSegment label={summary.area || "All of Zanzibar"} onClick={() => onField("where")} />
      <span aria-hidden="true" className="h-4 w-px shrink-0 bg-line" />
      <CompactSegment label={summary.dates || "All dates"} onClick={() => onField("when")} />
      <span aria-hidden="true" className="h-4 w-px shrink-0 bg-line" />
      <CompactSegment label={guests} onClick={() => onField("guest")} />
      <button
        type="button"
        onClick={() => onField()}
        aria-label="Open the search bar"
        className="ml-1 grid size-8 shrink-0 place-items-center rounded-full bg-navy text-white transition-colors duration-200 hover:bg-ink"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m17 17 4 4" />
        </svg>
      </button>
    </div>
  );
}

function CompactSegment({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-w-0 flex-1 truncate rounded-full px-3.5 py-2 text-[13px] whitespace-nowrap text-ink transition-colors duration-200 hover:bg-[#f1f2f3]"
    >
      {label}
    </button>
  );
}

function AccountMenu() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss<HTMLDivElement>(open, close);
  const { user, open: openAuth, signOut } = useAuth();

  const accountLinks = user
    ? [
        { label: "My account", href: "/account" },
        { label: "My bookings", href: "/account/bookings" },
        { label: "Saved villas", href: "/account/saved" },
        { label: "Profile & settings", href: "/account/profile" },
      ]
    : [];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex h-[49px] min-w-[114px] items-center justify-center gap-3 rounded-full bg-white px-4 ring-1 ring-line/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(29,33,37,0.08)]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="9.5" r="3.2" />
          <path d="M5.8 19c1.4-2.4 3.6-3.5 6.2-3.5s4.8 1.1 6.2 3.5" />
        </svg>
        {user ? user.name : "Account"}
        <svg viewBox="0 0 12 8" className={`w-3 text-muted transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m1 1.5 5 5 5-5" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full right-0 z-30 mt-2 w-56 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">
          {user ? (
            <>
              {accountLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={close} className="block rounded-xl px-4 py-2.5 hover:bg-slate-100">
                  {link.label}
                </Link>
              ))}
              <button type="button" onClick={() => { close(); signOut(); }} className="block w-full rounded-xl px-4 py-2.5 text-left hover:bg-slate-100">Log out</button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => { close(); openAuth("signin"); }} className="block w-full rounded-xl px-4 py-2.5 text-left hover:bg-slate-100">Sign in</button>
              <button type="button" onClick={() => { close(); openAuth("start"); }} className="block w-full rounded-xl px-4 py-2.5 text-left hover:bg-slate-100">Create an account</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
