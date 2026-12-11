"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { useDismiss } from "./useDismiss";
import { useAuth } from "@/components/auth/AuthProvider";

const NAV_LINKS = [
  { label: "Villas", href: "/search" },
  { label: "Areas", href: "/search" },
  { label: "List Your Villa", href: "/list-your-villa" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss<HTMLDivElement>(open, close);
  const { user, open: openAuth, signOut } = useAuth();

  const pathname = usePathname();
  const isHome = pathname === "/";
  const headerBg = isHome ? "bg-[#deecf3]" : "bg-white";

  const accountLinks = user
    ? [
        { label: "My account", href: "/account" },
        { label: "My bookings", href: "/account/bookings" },
        { label: "Saved villas", href: "/account/saved" },
        { label: "Profile & settings", href: "/account/profile" },
      ]
    : [];

  return (
    <header className={headerBg}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-[18px] pt-8 md:px-10 lg:px-[67px] lg:pt-6">
        <Logo />

        <MobileMenu />

        <div className="hidden items-center gap-12 md:flex">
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

          <div ref={ref} className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="flex h-[49px] min-w-[114px] items-center justify-center gap-3 rounded-full bg-white px-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(29,33,37,0.08)]"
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
        </div>
      </div>
    </header>
  );
}