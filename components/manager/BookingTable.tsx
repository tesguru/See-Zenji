"use client";
import { ChevronRight } from "lucide-react";
import { ManagerBooking, money, nights, shortDate } from "@/lib/manager";
import { useManager } from "./ManagerProvider";

export function BookingTable({
  bookings,
  onSelect,
  emptyText = "No bookings match these filters.",
}: {
  bookings: ManagerBooking[];
  onSelect?: (booking: ManagerBooking) => void;
  emptyText?: string;
}) {
  const { state } = useManager();

  if (bookings.length === 0) {
    return <p className="pm-hint" style={{ padding: "26px 22px", textAlign: "center" }}>{emptyText}</p>;
  }

  return (
    <div className="pm-table-wrap">
      <table className="pm-table">
        <thead>
          <tr>
            <th>Ref</th>
            <th>Guest</th>
            <th>Property</th>
            <th>Check-in / out</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            {onSelect && <th aria-label="Actions" />}
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const property = state.properties.find((p) => p.id === b.propertyId);
            return (
              <tr key={b.id}>
                <td className="id">{b.id}</td>
                <td>
                  <b className="b">{b.guest}</b>
                  <br />
                  <span className="sub">{b.email}</span>
                </td>
                <td>
                  <b className="b">{property?.name ?? "Unknown property"}</b>
                  <br />
                  <span className="sub">{property?.area ?? "—"}</span>
                </td>
                <td>
                  {shortDate(b.checkIn)}
                  <br />
                  <span className="sub">to {shortDate(b.checkOut)} · {nights(b.checkIn, b.checkOut)} nights</span>
                </td>
                <td className="num">{money(b.amount)}</td>
                <td><span className={`pm-chip ${b.payment}`}>{b.payment}</span></td>
                <td><span className={`pm-chip ${b.status}`}>{b.status}</span></td>
                {onSelect && (
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="pm-btn small"
                        onClick={() => onSelect(b)}
                        aria-label={`View booking ${b.id}`}
                      >
                        View <ChevronRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
