"use client";
import Link from "next/link";
import { BOOKINGS, PROPERTIES, VILLAS } from "@/lib/admin";
import { BookingTable, money } from "@/components/admin/BookingTable";

const confirmed = BOOKINGS.filter((b) => b.status === "confirmed");
const revenue = confirmed.reduce((sum, b) => sum + b.total, 0);
const recent = [...BOOKINGS].sort((a, b) => b.checkIn.localeCompare(a.checkIn)).slice(0, 5);

const STATUSES = ["confirmed", "pending", "cancelled"] as const;

const byProperty = PROPERTIES.map((property) => {
  const villas = VILLAS.filter((v) => v.propertyId === property.id).map((v) => v.id);
  const count = BOOKINGS.filter((b) => villas.includes(b.villaId)).length;
  return { name: property.name, count };
}).sort((a, b) => b.count - a.count);

const maxProperty = Math.max(...byProperty.map((p) => p.count), 1);

export default function AdminDashboard() {
  return (
    <>
      <div className="ad-intro">
        <h1>Dashboard</h1>
        <p>Analytics and the latest bookings.</p>
      </div>

      <section className="ad-stats" aria-label="Totals">
        <div className="ad-stat">
          <span className="label">Total bookings</span>
          <b>{BOOKINGS.length}</b>
          <small>{confirmed.length} confirmed · {BOOKINGS.filter((b) => b.status === "pending").length} pending</small>
        </div>
        <div className="ad-stat">
          <span className="label">Confirmed revenue</span>
          <b>{money(revenue)}</b>
          <small>From {confirmed.length} confirmed stays</small>
        </div>
        <div className="ad-stat">
          <span className="label">Total villas</span>
          <b>{VILLAS.length}</b>
          <small>{VILLAS.filter((v) => v.status === "live").length} live right now</small>
        </div>
        <div className="ad-stat">
          <span className="label">Total properties</span>
          <b>{PROPERTIES.length}</b>
          <small>Across {new Set(PROPERTIES.map((p) => p.location.split(",")[1]?.trim())).size} coasts</small>
        </div>
      </section>

      <div className="ad-cols">
        <section className="ad-panel ad-chart" aria-labelledby="status-heading">
          <div className="ad-chart-head">
            <h2 id="status-heading">Bookings by status</h2>
            <span>{BOOKINGS.length} total</span>
          </div>
          {STATUSES.map((status) => {
            const count = BOOKINGS.filter((b) => b.status === status).length;
            const pct = Math.round((count / BOOKINGS.length) * 100);
            return (
              <div key={status} className="ad-bar-row">
                <span className="ad-bar-label"><i className={`ad-dot ${status}`} />{status}</span>
                <span className="ad-bar"><i className={status} style={{ width: `${pct}%` }} /></span>
                <b>{count}</b>
              </div>
            );
          })}
        </section>

        <section className="ad-panel ad-chart" aria-labelledby="property-heading">
          <div className="ad-chart-head">
            <h2 id="property-heading">Bookings by property</h2>
            <span>{PROPERTIES.length} properties</span>
          </div>
          {byProperty.map((p) => (
            <div key={p.name} className="ad-bar-row">
              <span className="ad-bar-label">{p.name}</span>
              <span className="ad-bar"><i style={{ width: `${(p.count / maxProperty) * 100}%` }} /></span>
              <b>{p.count}</b>
            </div>
          ))}
        </section>
      </div>

      <section className="ad-section" aria-labelledby="recent-heading">
        <div className="ad-section-head">
          <h2 id="recent-heading">Recent bookings</h2>
          <Link href="/admin/bookings" className="ad-link">View all bookings →</Link>
        </div>
        <BookingTable bookings={recent} />
      </section>
    </>
  );
}
