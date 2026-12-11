"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { LuCircleHelp, LuClipboardPlus } from "react-icons/lu";
import { useAuth } from "@/components/auth/AuthProvider";

/** Hamburger button and bottom sheet, shown below the md breakpoint. */
export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const close = () => dialogRef.current?.close();
  const { user, open: openAuth, signOut } = useAuth();

  const open = () => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
  };

  // Close the sheet if the screen grows to desktop size while it is open.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const groups = [
    [
      { label: "Villas", href: "/search" },
      { label: "Areas", href: "/search" },
    ],
    [
      { label: "Help center", href: "/account/profile", Icon: LuCircleHelp },
      { label: "List your villa", href: "/list-your-villa", Icon: LuClipboardPlus },
    ],
    user
      ? [
          { label: "My account", href: "/account" },
          { label: "My bookings", href: "/account/bookings" },
          { label: "Saved villas", href: "/account/saved" },
          { label: "Profile & settings", href: "/account/profile" },
        ]
      : [
          { label: "Sign in", action: () => openAuth("signin") as void },
          { label: "Create an account", action: () => openAuth("start") as void },
        ],
  ] as const;

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="grid size-11 place-items-center rounded-full bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(29,33,37,0.08)]"
      >
        <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label="Menu"
        // A tap outside the sheet lands on the dialog element itself.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="sheet fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-[32px] bg-white p-0 text-ink shadow-[0_-8px_30px_rgb(0_0_0/0.12)] outline-none backdrop:bg-transparent"
      >
        <div className="px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
          {/* Drag handle: tap it or swipe down to close */}
          <button
            type="button"
            onClick={close}
            onTouchStart={(e) => (touchStart.current = e.touches[0].clientY)}
            onTouchEnd={(e) => e.changedTouches[0].clientY - touchStart.current > 40 && close()}
            aria-label="Close menu"
            className="flex h-8 w-full touch-none items-center justify-center"
          >
            <span className="h-1 w-10 rounded-full bg-[#929699]" />
          </button>

          <nav aria-label="Mobile">
            {groups.map((group, i) => (
              <ul key={i} className="border-b border-line py-2 last:border-b-0">
                {group.map((item) => (
                  <li key={item.label}>
                    {"href" in item ? (
                      <Link href={item.href} onClick={close} className="flex h-11 items-center gap-3.5 text-[15px]">
                        {"Icon" in item && item.Icon && <item.Icon className="size-[18px]" aria-hidden="true" />}
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          close();
                          item.action();
                        }}
                        className="flex h-11 w-full items-center gap-3.5 text-left text-[15px]"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
                {i === groups.length - 1 && user && (
                  <li>
                    <button type="button" onClick={() => { close(); signOut(); }} className="flex h-11 w-full items-center gap-3.5 text-left text-[15px]">
                      Log out
                    </button>
                  </li>
                )}
              </ul>
            ))}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
