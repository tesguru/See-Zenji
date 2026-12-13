"use client";
import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { BookingTable } from "@/components/manager/BookingTable";
import { EmptyState, Modal, PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { BookingStatus, ManagerBooking, money, nights, shortDate } from "@/lib/manager";

type Filter = "all" | BookingStatus;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Confirmed" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

const PER_PAGE = 8;

export default function ManagerBookings() {
  const { state, setBookingStatus, notify } = useManager();
  const [filter, setFilter] = useState<Filter>("all");
  const [payment, setPayment] = useState("all");
  const [propertyId, setPropertyId] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ManagerBooking | null>(null);

  const filtered = state.bookings
    .filter((b) => filter === "all" || b.status === filter)
    .filter((b) => payment === "all" || b.payment === payment)
    .filter((b) => propertyId === "all" || b.propertyId === propertyId)
    .filter((b) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      const property = state.properties.find((p) => p.id === b.propertyId);
      return `${b.id} ${b.guest} ${b.email} ${property?.name ?? ""}`.toLowerCase().includes(q);
    })
    .sort((a, b) => b.checkIn.localeCompare(a.checkIn));

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PER_PAGE;
  const rows = filtered.slice(start, start + PER_PAGE);

  const count = (id: Filter) =>
    id === "all" ? state.bookings.length : state.bookings.filter((b) => b.status === id).length;

  const selectedProperty = selected
    ? state.properties.find((p) => p.id === selected.propertyId)
    : undefined;

  function resetFilters() {
    setFilter("all");
    setPayment("all");
    setPropertyId("all");
    setQuery("");
    setPage(1);
  }

  return (
    <>
      <PageIntro
        title="Bookings"
        description={`${state.bookings.length} bookings across your properties.`}
      >
        <button type="button" className="pm-btn" onClick={resetFilters}>Clear filters</button>
      </PageIntro>

      <div className="pm-tabs" role="tablist" aria-label="Booking status">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => {
              setFilter(item.id);
              setPage(1);
            }}
          >
            {item.label} ({count(item.id)})
          </button>
        ))}
      </div>

      <div className="pm-filters">
        <label className="pm-field grow">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Guest, email, booking ref"
          />
        </label>
        <label className="pm-field">
          Property
          <select
            value={propertyId}
            onChange={(e) => {
              setPropertyId(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All properties</option>
            {state.properties.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="pm-field">
          Payment
          <select
            value={payment}
            onChange={(e) => {
              setPayment(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
            <option value="failed">Failed</option>
          </select>
        </label>
      </div>

      <section className="pm-panel">
        {rows.length === 0 ? (
          <EmptyState
            icon={<CalendarCheck size={20} />}
            title="No bookings match these filters"
            text="Clear the filters to see all bookings, or change the status tab."
            action={<button type="button" className="pm-btn" onClick={resetFilters}>Clear filters</button>}
          />
        ) : (
          <>
            <BookingTable bookings={rows} onSelect={setSelected} />
            <div className="pm-pager">
              <p>
                Showing <b>{start + 1}–{Math.min(start + PER_PAGE, filtered.length)}</b> of{" "}
                <b>{filtered.length}</b> bookings
              </p>
              <div className="pm-pages">
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={current === 1}
                  onClick={() => setPage(current - 1)}
                >
                  ←
                </button>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Page ${n}`}
                    aria-current={n === current ? "page" : undefined}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Next page"
                  disabled={current === pageCount}
                  onClick={() => setPage(current + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {selected && (
        <Modal
          title={`Booking ${selected.id}`}
          subtitle={`${selectedProperty?.name ?? "Unknown property"} · ${selectedProperty?.area ?? ""}`}
          onClose={() => setSelected(null)}
        >
          <div className="pm-plan">
            <div className="item"><span>Check-in</span><b style={{ fontSize: "0.95rem" }}>{shortDate(selected.checkIn)}</b></div>
            <div className="item"><span>Check-out</span><b style={{ fontSize: "0.95rem" }}>{shortDate(selected.checkOut)}</b></div>
            <div className="item"><span>Nights</span><b>{nights(selected.checkIn, selected.checkOut)}</b></div>
          </div>

          <div style={{ marginTop: 14 }}>
            {[
              ["Guest", selected.guest],
              ["Email", selected.email],
              ["Phone", selected.phone],
              ["Guests", String(selected.guests)],
              ["Amount", money(selected.amount)],
              ["Payment", selected.payment],
              ["Status", selected.status],
              ["Booked on", shortDate(selected.createdAt)],
            ].map(([label, value]) => (
              <div key={label} className="pm-inline">
                <div className="txt">
                  <b>{label}</b>
                  <p style={{ textTransform: label === "Status" || label === "Payment" ? "capitalize" : undefined }}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pm-modal-foot" style={{ justifyContent: "space-between" }}>
            <button type="button" className="pm-btn" onClick={() => setSelected(null)}>Close</button>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {selected.status === "pending" && (
                <>
                  <button
                    type="button"
                    className="pm-btn danger"
                    onClick={() => {
                      setBookingStatus(selected.id, "cancelled");
                      notify(`Booking ${selected.id} cancelled.`);
                      setSelected(null);
                    }}
                  >
                    Cancel booking
                  </button>
                  <button
                    type="button"
                    className="pm-btn green"
                    onClick={() => {
                      setBookingStatus(selected.id, "confirmed");
                      notify(`Booking ${selected.id} confirmed.`);
                      setSelected(null);
                    }}
                  >
                    Confirm booking
                  </button>
                </>
              )}
              {selected.status === "confirmed" && (
                <button
                  type="button"
                  className="pm-btn primary"
                  onClick={() => {
                    setBookingStatus(selected.id, "completed");
                    notify(`Booking ${selected.id} marked completed.`);
                    setSelected(null);
                  }}
                >
                  Mark completed
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
