"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Footer } from "@/components/search/SearchFooter";
import { Icon } from "@/components/Icon";
import "./account.css";

const NAV = [
  ["/account", "Home", "home"], ["/account/bookings", "My Bookings", "bag"],
  ["/account/saved", "Saved villas", "heart"], ["/account/profile", "Profile & Settings", "user"],
] as const;

export function AccountShell({ children }: { children: React.ReactNode }) {
  const { user, ready, open, signOut } = useAuth();
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const asked = useRef(false);

  useEffect(() => {
    if (ready && !user && !asked.current) { asked.current = true; open("start"); }
  }, [ready, user, open]);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [path]);

  const active = (href: string) => (href === "/account" ? path === href : path.startsWith(href));

  return (
    <div className="ac">
      <header className="ac-header">
        <Link href="/search" className="logo">SeeZenji</Link>
        <a href="#" className="ac-list">List your villa</a>
        {user && (
          <details ref={menu} className="ac-account">
            <summary aria-label="Account menu"><span className="ac-avatar sm">{user.name[0]}</span><span className="ac-name">Account ▾</span></summary>
            <div>
              {NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
              <button type="button" onClick={signOut}>Log out</button>
            </div>
          </details>
        )}
      </header>
      {!ready ? null : !user ? (
        <main className="ac-gate">
          <h1>Sign in to see your account</h1>
          <p className="muted">Your bookings, saved villas and settings live here.</p>
          <button type="button" className="primary" onClick={() => open("start")}>Sign in or create an account</button>
        </main>
      ) : (
        <div className="ac-body">
          <nav className="ac-nav" aria-label="Account">
            {NAV.map(([href, label, icon]) => (
              <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}><Icon name={icon} />{label}</Link>
            ))}
          </nav>
          <main className="ac-main">{children}</main>
        </div>
      )}
      <Footer />
    </div>
  );
}
