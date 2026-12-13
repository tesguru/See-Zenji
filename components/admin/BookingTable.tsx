"use client";
import { AdminBooking, PROPERTIES, VILLAS, villaName } from "@/lib/admin";

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const date = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export const propertyNameOf = (villaId: string) =>
  PROPERTIES.find((p) => p.id === VILLAS.find((v) => v.id === villaId)?.propertyId)?.name ?? "—";

export function BookingTable({ bookings }: { bookings: AdminBooking[] }) {
  return (
    <div className="ad-panel ad-scroll">
      <table className="ad-table">
        <thead>
          <tr>
            <th>Ref</th>
            <th>Guest</th>
            <th>Villa</th>
            <th>Dates</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td className="id">{b.id}</td>
              <td className="guest">
                <b>{b.guest}</b>
                <span>{b.email}</span>
              </td>
              <td>
                {villaName(b.villaId)}
                <br />
                <span className="sub">{propertyNameOf(b.villaId)}</span>
              </td>
              <td>
                {date(b.checkIn)}
                <br />
                <span className="sub">to {date(b.checkOut)}</span>
              </td>
              <td>{b.guests}</td>
              <td className="num">{money(b.total)}</td>
              <td><span className={`ad-chip ${b.status}`}>{b.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
