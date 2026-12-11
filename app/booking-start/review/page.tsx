"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { VILLA, formatDate, guestsLabel, money, nightsLabel, price } from "@/lib/booking";
import { useBooking } from "@/components/BookingProvider";
import { BackLink } from "@/components/BookingFlowNav";
import { InfoLink } from "@/components/InfoLink";
import { PriceDetails, Villa, useStayEditor } from "@/components/Summary";

export default function ReviewStep() {
  const router = useRouter();
  const { booking, update } = useBooking();
  const { edit, editor } = useStayEditor();
  const [paying, setPaying] = useState(false);
  const { guest, payment } = booking;
  const allowed = booking.guestDone && !!payment;

  useEffect(() => {
    if (!allowed) router.replace(booking.guestDone ? "/booking-start/payment" : "/booking-start/guest");
  }, [allowed, booking.guestDone, router]);
  if (!allowed || !payment) return null;

  const { total, nights } = price(booking);

  async function pay() {
    setPaying(true);
    // MOCK: replace with your payment provider, and confirm the amount server-side.
    await new Promise((r) => setTimeout(r, 900));
    const reference = "SZ-" + Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "X");
    update({ reference });
    router.push("/booking-start/confirmed");
  }

  return (
    <main className="checkout review">
      <div className="column">
        <BackLink className="desktop-only" />
        <h1>Review your booking</h1>
        <section className="card">
          <h2>Your stay</h2>
          <Villa />
          <div className="row">
            <div className="dates">
              <div><p className="muted">Check in</p><p>{formatDate(booking.checkIn)}</p></div>
              <div><p className="muted">Check out</p><p>{formatDate(booking.checkOut)}</p></div>
            </div>
            <button type="button" className="pill" onClick={() => edit("dates")}>Change</button>
          </div>
          <hr />
          <div className="row">
            <p>{nightsLabel(nights)}, {guestsLabel(booking)}</p>
            <button type="button" className="pill" onClick={() => edit("guests")}>Change</button>
          </div>
        </section>
        <section className="card">
          <div className="row"><h2>Guest details</h2><button type="button" className="pill" onClick={() => router.push("/booking-start/guest")}>Edit</button></div>
          <h3>{guest.firstName} {guest.lastName}</h3>
          <p className="muted">{guest.email}<br />{guest.dialCode} {guest.phone}</p>
          <hr />
          <p className="muted">Country of residence</p>
          <p>{guest.country}</p>
          {guest.notes && <><p className="muted">Notes</p><p>{guest.notes}</p></>}
        </section>
        <section className="card">
          <div className="row"><h2>House rules</h2><InfoLink topic="rules">View all house rules</InfoLink></div>
          {[`Check-in from ${VILLA.checkInTime}`, `Check-out by ${VILLA.checkOutTime}`, ...VILLA.houseRules].map((r) => <p key={r}>{r}</p>)}
        </section>
      </div>

      <aside className="card summary">
        <div className="desktop-only"><Villa /></div>
        <PriceDetails />
        <hr />
        <div className="row"><h3>Payment method</h3><button type="button" className="pill" onClick={() => router.push("/booking-start/payment")}>Change</button></div>
        {payment.method === "card" ? (
          <p>{payment.brand} **** {payment.last4}<br /><span className="muted">{payment.expiry}</span></p>
        ) : (
          <p>M-Pesa<br /><span className="muted">{payment.dialCode} {payment.phone}</span></p>
        )}
        <hr />
        <h3>Cancellation policy</h3>
        <p>Free cancellation until {formatDate(VILLA.freeCancellationUntil)}. <InfoLink topic="cancellation">See full policy</InfoLink></p>
        <div className="paybar">
          <button type="button" className="primary" disabled={paying} onClick={pay}>
            {paying ? "Processing…" : `Pay ${money(total)} and confirm booking`}
          </button>
        </div>
      </aside>
      {editor}
    </main>
  );
}
