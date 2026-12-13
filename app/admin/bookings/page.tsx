"use client";
import { useState } from "react";
import { BOOKINGS } from "@/lib/admin";
import { BookingTable, money } from "@/components/admin/BookingTable";

const order = { confirmed: 0, pending: 1, cancelled: 2 } as const;
const bookings = [...BOOKINGS].sort(
  (a, b) => order[a.status] - order[b.status] || b.checkIn.localeCompare(a.checkIn),
);
const confirmed = BOOKINGS.filter((b) => b.status === "confirmed");
const revenue = confirmed.reduce((sum, b) => sum + b.total, 0);

const PER_PAGE = 6;
const pageCount = Math.max(1, Math.ceil(bookings.length / PER_PAGE));

export default function AdminBookings() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * PER_PAGE;
  const rows = bookings.slice(start, start + PER_PAGE);

  return (
    <>
      <div className="ad-intro">
        <h1>Bookings</h1>
        <p>All {BOOKINGS.length} bookings · {money(revenue)} confirmed revenue.</p>
      </div>

      <section className="ad-section" aria-labelledby="all-bookings">
        <div className="ad-section-head">
          <h2 id="all-bookings">Booking list</h2>
          <p>Newest first, grouped by status.</p>
        </div>

        <BookingTable bookings={rows} />

        <div className="ad-pager">
          <p>
            Showing <b>{start + 1}–{Math.min(start + PER_PAGE, bookings.length)}</b> of <b>{bookings.length}</b> bookings
          </p>
          <div className="ad-pages">
            <button
              type="button"
              className="arrow"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ←
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className="arrow"
              aria-label="Next page"
              disabled={page === pageCount}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
