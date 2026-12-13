"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { isoDate, money, providerOf, shortDate } from "@/lib/manager";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TODAY = "2026-12-11";

export default function Availability() {
  const { state, toggleBlocked, addSeasonal, removeSeasonal, notify } = useManager();
  const [propertyId, setPropertyId] = useState(state.properties[0]?.id ?? "");
  const [cursor, setCursor] = useState({ year: 2026, month: 11 });
  const [rate, setRate] = useState({ label: "", from: "", to: "", price: "" });

  const property = state.properties.find((p) => p.id === propertyId);
  const blocked = state.blocked[propertyId] ?? [];
  const seasonal = state.seasonal.filter((s) => s.propertyId === propertyId);
  const bookings = state.bookings.filter(
    (b) => b.propertyId === propertyId && b.status !== "cancelled",
  );

  const priceFor = (day: string) =>
    seasonal.find((s) => day >= s.from && day <= s.to)?.price ?? property?.nightlyPrice ?? 0;

  const days = useMemo(() => {
    const first = new Date(Date.UTC(cursor.year, cursor.month, 1));
    const offset = first.getUTCDay();
    const total = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    const cells: { iso: string; label: number; inMonth: boolean }[] = [];
    for (let i = 0; i < offset; i += 1) {
      const d = new Date(Date.UTC(cursor.year, cursor.month, -offset + i + 1));
      cells.push({ iso: isoDate(d), label: d.getUTCDate(), inMonth: false });
    }
    for (let day = 1; day <= total; day += 1) {
      const d = new Date(Date.UTC(cursor.year, cursor.month, day));
      cells.push({ iso: isoDate(d), label: day, inMonth: true });
    }
    while (cells.length % 7 !== 0) {
      const d = new Date(Date.UTC(cursor.year, cursor.month, total + (cells.length % 7)));
      cells.push({ iso: isoDate(d), label: d.getUTCDate(), inMonth: false });
    }
    return cells;
  }, [cursor]);

  const bookedOn = (day: string) =>
    bookings.some((b) => day >= b.checkIn && day < b.checkOut);

  function moveMonth(delta: number) {
    setCursor((prev) => {
      const next = new Date(Date.UTC(prev.year, prev.month + delta, 1));
      return { year: next.getUTCFullYear(), month: next.getUTCMonth() };
    });
  }

  const provider = providerOf(property?.pmsProvider);
  const connection = state.pms.find((c) => c.providerId === property?.pmsProvider);

  return (
    <>
      <PageIntro
        title="Availability & pricing"
        description="Block dates and set seasonal prices for each property."
      />

      <div className="pm-filters">
        <label className="pm-field" style={{ minWidth: 240 }}>
          Property
          <select
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
          >
            {state.properties.filter((p) => !p.archived).map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        {property && (
          <span className="pm-hint" style={{ alignSelf: "flex-end", paddingBottom: 10 }}>
            Base price {money(property.nightlyPrice)} / night · {blocked.length} blocked dates
          </span>
        )}
      </div>

      {!property ? (
        <div className="pm-panel pm-panel-pad">
          <p className="pm-hint">Add a property first. Availability belongs to one property at a time.</p>
        </div>
      ) : (
        <>
          <section className="pm-panel pm-panel-pad">
            <div className="pm-cal-head">
              <h2>{MONTH_NAMES[cursor.month]} {cursor.year}</h2>
              <button type="button" className="pm-btn" onClick={() => moveMonth(-1)} aria-label="Previous month">
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <button type="button" className="pm-btn" onClick={() => moveMonth(1)} aria-label="Next month">
                <ChevronRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="pm-btn"
                onClick={() => setCursor({ year: 2026, month: 11 })}
              >
                Today
              </button>
              <div className="pm-cal-legend" style={{ marginLeft: "auto" }}>
                <span><i aria-hidden="true" /> Free</span>
                <span><i className="booked" aria-hidden="true" /> Booked</span>
                <span><i className="blocked" aria-hidden="true" /> Blocked</span>
              </div>
            </div>

            <div className="pm-cal" style={{ marginTop: 14 }}>
              {DOW.map((d) => (
                <span key={d} className="dow">{d}</span>
              ))}
              {days.map((day) => {
                const booked = bookedOn(day.iso);
                const isBlocked = blocked.includes(day.iso);
                const isPast = day.iso < TODAY;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    className={`pm-day${day.inMonth ? "" : " out"}${booked ? " booked" : isBlocked ? " blocked" : ""}`}
                    disabled={booked || isPast}
                    aria-label={`${day.iso}${booked ? ", booked" : isBlocked ? ", blocked" : ", free"}`}
                    title={booked ? "Booked by a guest" : isPast ? "Past date" : isBlocked ? "Tap to free this date" : "Tap to block this date"}
                    onClick={() => {
                      toggleBlocked(property.id, day.iso);
                      notify(isBlocked ? `${shortDate(day.iso)} is free again.` : `${shortDate(day.iso)} is blocked.`);
                    }}
                  >
                    <span>{day.label}</span>
                    {day.inMonth && <span className="price">{booked ? "Booked" : isBlocked ? "Blocked" : `$${priceFor(day.iso)}`}</span>}
                  </button>
                );
              })}
            </div>

            <div className="pm-form-actions" style={{ marginTop: 14 }}>
              <button
                type="button"
                className="pm-btn"
                disabled={blocked.length === 0}
                onClick={() => {
                  blocked.forEach((d) => toggleBlocked(property.id, d));
                  notify("All blocked dates are free again.");
                }}
              >
                Clear blocked dates
              </button>
            </div>

            {property.source === "pms" && connection && (
              <p className="pm-hint" style={{ marginTop: 12 }}>
                Synced with {provider?.name}:{" "}
                <span className={`pm-chip ${connection.syncStatus}`}>{connection.syncStatus}</span>{" "}
                Changes reach the booking site after a successful sync.
              </p>
            )}
          </section>

          <div className="pm-cols even">
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Seasonal pricing</h2>
                <p>{seasonal.length} periods</p>
              </div>
              {seasonal.length === 0 ? (
                <p className="pm-hint" style={{ padding: "24px 22px", textAlign: "center" }}>
                  No seasonal prices. Every night uses the base price.
                </p>
              ) : (
                <div className="pm-list">
                  {seasonal.map((item) => (
                    <div key={item.id} className="pm-list-item">
                      <div>
                        <b>{item.label}</b>
                        <p>{shortDate(item.from)} to {shortDate(item.to)} · {money(item.price)} / night</p>
                      </div>
                      <button
                        type="button"
                        className="pm-btn small danger"
                        style={{ marginLeft: "auto" }}
                        onClick={() => {
                          removeSeasonal(item.id);
                          notify("Seasonal price removed.");
                        }}
                        aria-label={`Remove ${item.label}`}
                      >
                        <Trash2 size={13} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Add a seasonal price</h2>
                <p>One period at a time</p>
              </div>
              <div className="pm-panel-pad">
                <form
                  className="pm-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const price = Number(rate.price);
                    if (!rate.label.trim() || !rate.from || !rate.to || !(price > 0)) {
                      notify("Add a label, two dates and a price above zero.");
                      return;
                    }
                    if (rate.from > rate.to) {
                      notify("The start date must come before the end date.");
                      return;
                    }
                    addSeasonal({
                      propertyId: property.id,
                      label: rate.label.trim(),
                      from: rate.from,
                      to: rate.to,
                      price,
                    });
                    notify("Seasonal price added.");
                    setRate({ label: "", from: "", to: "", price: "" });
                  }}
                >
                  <label className="pm-field">
                    Period name
                    <input value={rate.label} onChange={(e) => setRate({ ...rate, label: e.target.value })} placeholder="Festive season" />
                  </label>
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      From
                      <input type="date" value={rate.from} onChange={(e) => setRate({ ...rate, from: e.target.value })} />
                    </label>
                    <label className="pm-field">
                      To
                      <input type="date" value={rate.to} onChange={(e) => setRate({ ...rate, to: e.target.value })} />
                    </label>
                  </div>
                  <label className="pm-field">
                    Nightly price (USD)
                    <input type="number" min={1} value={rate.price} onChange={(e) => setRate({ ...rate, price: e.target.value })} placeholder="520" />
                  </label>
                  <div className="pm-form-actions">
                    <button type="submit" className="pm-btn primary">
                      <Plus size={14} aria-hidden="true" /> Add price
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>

          <section className="pm-panel">
            <div className="pm-panel-head">
              <h2>Booked dates</h2>
              <p>{bookings.length} bookings for this property</p>
            </div>
            {bookings.length === 0 ? (
              <p className="pm-hint" style={{ padding: "24px 22px", textAlign: "center" }}>
                No bookings yet for {property.name}.
              </p>
            ) : (
              <div className="pm-list">
                {bookings
                  .slice()
                  .sort((a, b) => a.checkIn.localeCompare(b.checkIn))
                  .map((b) => (
                    <div key={b.id} className="pm-list-item">
                      <div>
                        <b>{b.guest} · {b.id}</b>
                        <p>{shortDate(b.checkIn)} to {shortDate(b.checkOut)} · {b.guests} guests</p>
                      </div>
                      <span className={`pm-chip ${b.status}`} style={{ marginLeft: "auto" }}>{b.status}</span>
                    </div>
                  ))}
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}
