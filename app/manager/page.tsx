"use client";
import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowUpRight, Bell, Building2, CalendarCheck, CalendarDays, Clock, Wallet } from "lucide-react";
import { BookingTable } from "@/components/manager/BookingTable";
import { PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { shortTime, todaysIso } from "@/lib/manager";

export default function ManagerDashboard() {
  const { state } = useManager();
  const [now] = useState(todaysIso());

  const properties = state.properties.filter((p) => !p.archived);
  const active = properties.filter((p) => p.status === "published").length;
  const pendingProps = properties.filter((p) => p.status === "pending").length;
  const upcoming = state.bookings
    .filter((b) => b.checkIn >= now && (b.status === "confirmed" || b.status === "pending"))
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  const pendingBookings = state.bookings.filter((b) => b.status === "pending").length;
  const month = now.slice(0, 7);
  const monthEarnings = state.transactions
    .filter((t) => t.status === "paid" && t.date.startsWith(month))
    .reduce((sum, t) => sum + t.amount, 0);
  const failedSync = state.pms.filter((c) => c.status === "connected" && c.syncStatus === "failed");
  const activities = [...state.notifications]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 6);

  const stats = [
    { label: "Total properties", value: properties.length, note: `${new Set(properties.map((p) => p.area)).size} areas`, Icon: Building2 },
    { label: "Active properties", value: active, note: "Published and live", Icon: Building2 },
    { label: "Pending approval", value: pendingProps, note: pendingProps > 0 ? "Waiting for review" : "Nothing waiting", Icon: Clock, warn: pendingProps > 0 },
    { label: "Total bookings", value: state.bookings.length, note: `${state.bookings.filter((b) => b.status === "completed").length} completed`, Icon: CalendarCheck },
    { label: "Upcoming bookings", value: upcoming.length, note: "Check-in from today", Icon: CalendarDays },
    { label: "Pending bookings", value: pendingBookings, note: "Need your action", Icon: Clock, warn: pendingBookings > 0 },
    { label: "Earnings this month", value: `$${monthEarnings.toLocaleString("en-US")}`, note: "Paid bookings, December", Icon: Wallet },
    { label: "Unread notices", value: state.notifications.filter((n) => !n.read).length, note: "Bookings, sync and payouts", Icon: Bell, warn: state.notifications.some((n) => !n.read) },
  ];

  return (
    <>
      <PageIntro title="Dashboard" description={`${state.company.name} · your properties, bookings and earnings at a glance.`}>
        <Link href="/manager/properties/new" className="pm-btn primary">+ Add property</Link>
      </PageIntro>

      {failedSync.length > 0 && (
        <div className="pm-note" role="status">
          <AlertTriangle size={15} aria-hidden="true" style={{ display: "inline", marginRight: 7, verticalAlign: -2 }} />
          {failedSync.map((c) => c.providerId).join(", ")} did not finish the last sync.
          Prices and availability may be out of date.{" "}
          <Link href="/manager/integrations" className="pm-link">Open PMS integration →</Link>
        </div>
      )}

      <section className="pm-stats" aria-label="Key totals">
        {stats.map(({ label, value, note, warn }) => (
          <div key={label} className="pm-stat">
            <span className="label">{label}</span>
            <b>{value}</b>
            <small className={warn ? "warn" : undefined}>{note}</small>
          </div>
        ))}
      </section>

      <div className="pm-cols">
        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Upcoming stays</h2>
            <p>{upcoming.length} to come</p>
            <Link href="/manager/bookings" className="pm-link">All bookings →</Link>
          </div>
          <BookingTable bookings={upcoming.slice(0, 5)} />
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Recent activity</h2>
            <Link href="/manager/notifications" className="pm-link">All →</Link>
          </div>
          <div className="pm-list">
            {activities.map((item) => (
              <div key={item.id} className={`pm-list-item${item.read ? "" : " unread"}`}>
                <span className={`icon ${item.type === "sync" ? "warn" : item.type === "approval" ? "info" : ""}`} aria-hidden="true">
                  {item.type === "payment" ? <Wallet size={15} /> : item.type === "booking" ? <CalendarCheck size={15} /> : <Bell size={15} />}
                </span>
                <div>
                  <b>{item.title}</b>
                  <p>{item.body}</p>
                </div>
                <time dateTime={item.at}>{shortTime(item.at)}</time>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="pm-section">
        <div className="pm-section-head">
          <h2>Quick actions</h2>
        </div>
        <div className="pm-cols even">
          <Link href="/manager/integrations" className="pm-panel pm-panel-pad" style={{ textDecoration: "none" }}>
            <div className="pm-sub">
              <h3>Connect a PMS</h3>
              <span><ArrowUpRight size={13} aria-hidden="true" /></span>
            </div>
            <p className="pm-hint" style={{ marginTop: 6 }}>
              Import listings from Guesty, Hostaway or Lodgify. Duplicate listings are skipped.
            </p>
          </Link>
          <Link href="/manager/availability" className="pm-panel pm-panel-pad" style={{ textDecoration: "none" }}>
            <div className="pm-sub">
              <h3>Update availability</h3>
              <span><ArrowUpRight size={13} aria-hidden="true" /></span>
            </div>
            <p className="pm-hint" style={{ marginTop: 6 }}>
              Block dates and set seasonal prices. Changes sync to the booking site.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
