"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Building2,
  CalendarCheck,
  CalendarDays,
  LayoutDashboard,
  PlugZap,
  Settings,
  Wallet,
} from "lucide-react";
import { ManagerSession, signOutManager } from "@/lib/manager-auth";
import { useManager } from "./ManagerProvider";
import "./manager.css";

const NAV = [
  { href: "/manager", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/manager/properties", label: "My properties", Icon: Building2 },
  { href: "/manager/integrations", label: "PMS integration", Icon: PlugZap },
  { href: "/manager/bookings", label: "Bookings", Icon: CalendarCheck },
  { href: "/manager/availability", label: "Availability & pricing", Icon: CalendarDays },
  { href: "/manager/earnings", label: "Payments & earnings", Icon: Wallet },
  { href: "/manager/analytics", label: "Analytics", Icon: BarChart3 },
  { href: "/manager/notifications", label: "Notifications", Icon: Bell },
  { href: "/manager/settings", label: "Settings", Icon: Settings },
];

export function ManagerShell({
  session,
  onSignOut,
  children,
}: {
  session: ManagerSession;
  onSignOut: () => void;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const { state, notice } = useManager();
  const unread = state.notifications.filter((n) => !n.read).length;
  const isActive = (href: string) =>
    href === "/manager" ? path === href : path.startsWith(href);

  return (
    <div className="pm">
      <aside className="pm-side">
        <div className="pm-brand">
          <Link href="/manager" className="pm-logo" aria-label="SeeZenji manager home">
            <Image
              src="/brand/seezenji-logo-white.png"
              alt="SeeZenji"
              width={800}
              height={220}
              priority
              sizes="160px"
              className="pm-logo-img"
            />
          </Link>
          <span className="pm-logo-tag">Manager console</span>
          <span className="pm-org">
            <Building2 size={13} aria-hidden="true" />
            <b>{state.company.name}</b>
          </span>
        </div>

        <nav className="pm-nav" aria-label="Property manager">
          {NAV.map(({ href, label, Icon }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
              {href === "/manager/notifications" && unread > 0 && (
                <span className="pm-badge">{unread}</span>
              )}
            </Link>
          ))}
        </nav>

        <div className="pm-side-foot">
          <div className="pm-user">
            <span className="pm-avatar" aria-hidden="true">{state.profile.name[0]}</span>
            <div>
              <b>{state.profile.name}</b>
              <small>{state.profile.email}</small>
            </div>
          </div>
          <div className="row">
            <Link href="/" className="pm-quiet">View site ↗</Link>
            <button
              type="button"
              className="pm-logout"
              onClick={() => {
                signOutManager();
                onSignOut();
              }}
            >
              Log out
            </button>
          </div>
        </div>
      </aside>

      <main className="pm-main">
        {children}
        {notice && (
          <div className="pm-toast" role="status" aria-live="polite">
            <span aria-hidden="true">✓</span>
            {notice}
          </div>
        )}
      </main>
    </div>
  );
}
