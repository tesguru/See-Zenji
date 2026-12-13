"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, CalendarCheck, LayoutDashboard, Plug } from "lucide-react";
import { AdminSession, signOutAdmin } from "@/lib/admin-auth";
import "./admin.css";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", Icon: CalendarCheck },
  { href: "/admin/properties", label: "Properties & villas", Icon: Building2 },
  { href: "/admin/integrations", label: "PMS integrations", Icon: Plug },
];

export function AdminShell({
  session,
  onSignOut,
  children,
}: {
  session: AdminSession;
  onSignOut: () => void;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const isActive = (href: string) => (href === "/admin" ? path === href : path.startsWith(href));

  return (
    <div className="ad">
      <aside className="ad-side">
        <div className="ad-brand">
          <Link href="/admin" className="ad-logo" aria-label="SeeZenji admin home">
            <Image
              src="/brand/seezenji-logo-white.png"
              alt="SeeZenji"
              width={800}
              height={220}
              priority
              sizes="160px"
              className="ad-logo-img"
            />
          </Link>
          <span className="ad-logo-tag">Admin console</span>
        </div>

        <nav className="ad-nav" aria-label="Admin">
          {NAV.map(({ href, label, Icon }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="ad-side-foot">
          <div className="ad-user">
            <span className="ad-avatar" aria-hidden="true">{session.name[0]}</span>
            <div>
              <b>{session.name}</b>
              <small>{session.email}</small>
            </div>
          </div>
          <Link href="/" className="ad-quiet">View site ↗</Link>
          <button
            type="button"
            className="ad-logout"
            onClick={() => {
              signOutAdmin();
              onSignOut();
            }}
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="ad-main">{children}</main>
    </div>
  );
}
