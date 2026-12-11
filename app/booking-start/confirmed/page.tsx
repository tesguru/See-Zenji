"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { VILLA, formatDate, guestsLabel, longDate, money, price } from "@/lib/booking";
import { downloadCalendar, downloadReceipt } from "@/lib/downloads";
import { Icon } from "@/components/Icon";
import { useBooking } from "@/components/BookingProvider";

export default function Confirmed() {
  const router = useRouter();
  const { booking } = useBooking();
  const [copied, setCopied] = useState("Copy");

  useEffect(() => { if (!booking.reference) router.replace("/booking-start/guest"); }, [booking.reference, router]);
  if (!booking.reference) return null;

  // Add the host's number after wa.me/ once you have it.
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`Hi ${VILLA.host}, my booking reference is ${booking.reference}.`)}`;

  async function copy() {
    try { await navigator.clipboard.writeText(booking.reference!); setCopied("Copied"); }
    catch { setCopied("Copy failed"); }
  }

  return (
    <main className="confirmed">
      <section className="hero">
        <div>
          <div className="badge" aria-hidden>✓</div>
          <h1>Your booking is confirmed!</h1>
          <p>Your stay at <b>{VILLA.name}</b> is all set. We’ve sent a confirmation email with your booking details and payment receipt.</p>
          <p><b>Next steps</b></p>
          <ul>
            <li>Check-in: <b>{longDate(booking.checkIn)}</b>, from <b>{VILLA.checkInTime}</b></li>
            <li>Check-out: <b>{longDate(booking.checkOut)}</b>, by <b>{VILLA.checkOutTime}</b></li>
            <li>Your host will contact you before your stay with check-in details and key information.</li>
          </ul>
          <div className="reference">
            <span>Booking reference: <b>{booking.reference}</b></span>
            <button type="button" onClick={copy} aria-live="polite">{copied}</button>
          </div>
        </div>
        <div className="card stay">
          <img src={VILLA.image} alt="" />
          <h2>{VILLA.name}</h2>
          <p className="muted">{VILLA.location}</p>
          <hr />
          <div className="grid2">
            <div><p className="muted">Check in</p><b>{formatDate(booking.checkIn)}</b></div>
            <div><p className="muted">Check out</p><b>{formatDate(booking.checkOut)}</b></div>
            <div><p className="muted">Guests</p><b>{guestsLabel(booking)}</b></div>
            <div><p className="muted">Paid</p><b>{money(price(booking).total)}</b></div>
          </div>
        </div>
      </section>
      <section className="actions">
        <div className="card">
          <Icon name="host" /><h3>Meet your host</h3>
          <p>{VILLA.host} will message you on WhatsApp to welcome you and share directions.</p>
          <a className="primary" href={whatsapp} target="_blank" rel="noreferrer">Message {VILLA.host}</a>
        </div>
        <div className="card">
          <Icon name="calendar" /><h3>Save the dates</h3>
          <p>Add your stay, check-in time and host contact to your calendar.</p>
          <button type="button" className="secondary" onClick={() => downloadCalendar(booking)}>Add to calendar</button>
        </div>
        <div className="card">
          <Icon name="receipt" /><h3>Download receipt</h3>
          <p>Keep a copy of your payment receipt for your records or travel expense tracking.</p>
          <button type="button" className="secondary" onClick={() => downloadReceipt(booking)}>Download receipt</button>
        </div>
      </section>
    </main>
  );
}
