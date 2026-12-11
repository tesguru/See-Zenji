"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { Sheet } from "./Sheet";

// Placeholder destinations: replace "#" with real pages.
const LINKS = [["Villas", "/search"], ["Areas", "#"]];
const MORE = [["Help center", "#"], ["List your villa", "#"]];

export function AccountMenu() {
  const { user, open, signOut } = useAuth();
  const [sheet, setSheet] = useState(false);
  const details = useRef<HTMLDetailsElement>(null);
  const act = (fn: () => void) => () => { if (details.current) details.current.open = false; setSheet(false); fn(); };

  const actions = user ? (
    <>
      <p className="a-who">Hi, {user.name}</p>
      {[["/account", "Home"], ["/account/bookings", "My Bookings"], ["/account/saved", "Saved villas"], ["/account/profile", "Profile & Settings"]].map(([h, t]) => (
        <Link key={h} href={h} className="a-item">{t}</Link>
      ))}
      <button type="button" onClick={act(signOut)}>Log out</button>
    </>
  ) : (
    <>
      <button type="button" onClick={act(() => open("signin"))}>Sign in</button>
      <button type="button" onClick={act(() => open("start"))}>Create an account</button>
    </>
  );

  return (
    <>
      <details ref={details} className="s-account desktop-menu">
        <summary>{user ? user.name : "Account"} ▾</summary>
        <div>{actions}</div>
      </details>
      <button type="button" className="a-burger" aria-label="Menu" onClick={() => setSheet(true)}>☰</button>
      {sheet && (
        <Sheet label="Menu" onClose={() => setSheet(false)}>
          <nav className="a-menu">
            {LINKS.map(([t, h]) => <a key={t} href={h}>{t}</a>)}
            <hr />
            {MORE.map(([t, h]) => <a key={t} href={h}>{t}</a>)}
            <hr />
            {actions}
          </nav>
        </Sheet>
      )}
    </>
  );
}
