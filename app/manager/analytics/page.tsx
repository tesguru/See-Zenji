"use client";
import { PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { money, todaysIso } from "@/lib/manager";

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec 26", "Jan 27", "Feb 27"];

export default function Analytics() {
  const { state } = useManager();
  const now = todaysIso();

  const counted = state.bookings.filter((b) => b.status !== "cancelled");
  const revenue = counted.reduce((sum, b) => sum + b.amount, 0);
  const average = counted.length > 0 ? Math.round(revenue / counted.length) : 0;

  const monthly = [
    { key: "2026-07", label: "Jul" },
    { key: "2026-08", label: "Aug" },
    { key: "2026-09", label: "Sep" },
    { key: "2026-10", label: "Oct" },
    { key: "2026-11", label: "Nov" },
    { key: "2026-12", label: "Dec" },
    { key: "2027-01", label: "Jan" },
    { key: "2027-02", label: "Feb" },
  ].map(({ key, label }) => {
    const items = counted.filter((b) => b.checkIn.startsWith(key));
    return {
      label,
      count: items.length,
      revenue: items.reduce((sum, b) => sum + b.amount, 0),
    };
  });

  const maxRevenue = Math.max(...monthly.map((m) => m.revenue), 1);
  const maxCount = Math.max(...monthly.map((m) => m.count), 1);

  // Occupancy for the 90 days that start today.
  const windowStart = Date.parse(now);
  const windowEnd = windowStart + 90 * 86_400_000;
  const properties = state.properties.filter((p) => !p.archived);

  const occupancy = properties.map((property) => {
    let days = 0;
    for (const booking of state.bookings) {
      if (booking.propertyId !== property.id || booking.status === "cancelled") continue;
      const start = Math.max(Date.parse(booking.checkIn), windowStart);
      const end = Math.min(Date.parse(booking.checkOut), windowEnd);
      if (end > start) days += Math.round((end - start) / 86_400_000);
    }
    return {
      property,
      days,
      pct: Math.min(100, Math.round((days / 90) * 100)),
      bookings: state.bookings.filter((b) => b.propertyId === property.id && b.status !== "cancelled").length,
    };
  });

  const ranked = [...occupancy].sort((a, b) => b.bookings - a.bookings);

  return (
    <>
      <PageIntro
        title="Analytics"
        description="How your properties perform over time. Figures use mock bookings."
      />

      <section className="pm-stats">
        <div className="pm-stat">
          <span className="label">Total bookings</span>
          <b>{state.bookings.length}</b>
          <small>{state.bookings.filter((b) => b.status === "completed").length} completed</small>
        </div>
        <div className="pm-stat">
          <span className="label">Booking revenue</span>
          <b>{money(revenue)}</b>
          <small>Confirmed and completed</small>
        </div>
        <div className="pm-stat">
          <span className="label">Average booking</span>
          <b>{money(average)}</b>
          <small>Per stay</small>
        </div>
        <div className="pm-stat">
          <span className="label">Average occupancy</span>
          <b>
            {occupancy.length > 0
              ? `${Math.round(occupancy.reduce((sum, o) => sum + o.pct, 0) / occupancy.length)}%`
              : "0%"}
          </b>
          <small>Next 90 days</small>
        </div>
      </section>

      <div className="pm-cols even">
        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Revenue trend</h2>
            <p>By check-in month</p>
          </div>
          <div className="pm-panel-pad">
            <div className="pm-chart-bars" role="img" aria-label="Revenue by month">
              {monthly.map((month) => (
                <div key={month.label} className="col">
                  <b>{month.revenue > 0 ? `$${Math.round(month.revenue / 1000)}k` : ""}</b>
                  <i style={{ height: `${Math.max(4, (month.revenue / maxRevenue) * 100)}%`, opacity: month.revenue === 0 ? 0.25 : 1 }} />
                  <span>{month.label}</span>
                </div>
              ))}
            </div>
            <div className="pm-legend" style={{ marginTop: 10 }}>
              <span><i style={{ background: "#4f9c74" }} />Booking revenue in USD</span>
            </div>
          </div>
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Bookings over time</h2>
            <p>Count per month</p>
          </div>
          <div className="pm-panel-pad">
            <div className="pm-chart-bars" role="img" aria-label="Bookings by month">
              {monthly.map((month) => (
                <div key={month.label} className="col">
                  <b>{month.count > 0 ? month.count : ""}</b>
                  <i
                    style={{
                      height: `${Math.max(4, (month.count / maxCount) * 100)}%`,
                      background: "linear-gradient(180deg, #7fb6cd, #3f7f99)",
                      opacity: month.count === 0 ? 0.25 : 1,
                    }}
                  />
                  <span>{month.label}</span>
                </div>
              ))}
            </div>
            <div className="pm-legend" style={{ marginTop: 10 }}>
              <span><i style={{ background: "#3f7f99" }} />Bookings that start in the month</span>
            </div>
          </div>
        </section>
      </div>

      <div className="pm-cols">
        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Occupancy by property</h2>
            <p>Next 90 days from {now}</p>
          </div>
          <div className="pm-panel-pad" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {occupancy.map(({ property, pct }) => (
              <div key={property.id} className="pm-bar-row">
                <span className="lbl">{property.name}</span>
                <span className="pm-bar"><i style={{ width: `${pct}%` }} /></span>
                <b>{pct}%</b>
              </div>
            ))}
          </div>
          <p className="pm-hint" style={{ padding: "0 22px 18px" }}>
            Occupancy counts booked nights in the next 90 days, up to 100%.
          </p>
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Most-booked properties</h2>
            <p>All time</p>
          </div>
          <div className="pm-list">
            {ranked.map(({ property, bookings, pct }, index) => (
              <div key={property.id} className="pm-list-item">
                <span className="icon" aria-hidden="true">{index + 1}</span>
                <div>
                  <b>{property.name}</b>
                  <p>{property.area} · {pct}% occupancy next 90 days</p>
                </div>
                <b style={{ marginLeft: "auto" }}>{bookings}</b>
              </div>
            ))}
          </div>
          {ranked.length === 0 && (
            <p className="pm-hint" style={{ padding: "24px 22px", textAlign: "center" }}>
              Add a property to see performance.
            </p>
          )}
        </section>
      </div>

      <p className="pm-hint">Charts use the bookings in your account. Connect the API for live data.</p>
    </>
  );
}
