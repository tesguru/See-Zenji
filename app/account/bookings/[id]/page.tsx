"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Badge } from "@/components/account/StayCard";
import { CancelDialog } from "@/components/account/CancelDialog";
import { DateDialog } from "@/components/account/DateDialog";
import { Icon } from "@/components/Icon";
import { useAuth } from "@/components/auth/AuthProvider";
import { Stay, canCancelFree, download, freeUntil, group, nights, receiptText, total, updateStore, useStore } from "@/lib/account";
import { formatDate, money } from "@/lib/booking";

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const { notify } = useAuth();
  const [store] = useStore();
  const [modal, setModal] = useState<"dates" | "cancel" | null>(null);
  const stay = store.stays.find((s) => s.id === id);

  if (!stay) return <><Link href="/account/bookings" className="ac-back">← Back to My Bookings</Link><h1 className="ac-h">Booking not found</h1></>;

  const patch = (p: Partial<Stay>) => updateStore((s) => ({ ...s, stays: s.stays.map((x) => (x.id === id ? { ...x, ...p } : x)) }));
  const manage = group(stay) === "upcoming";
  const pending = stay.status === "pending";
  const wa = `https://wa.me/?text=${encodeURIComponent(`Hi, about booking ${stay.id} at ${stay.name}`)}`;

  return (
    <>
      <Link href="/account/bookings" className="ac-back">← Back to My Bookings</Link>
      <h1 className="ac-h tight">{stay.name} <Badge stay={stay} /></h1>
      <p className="muted">{stay.location}</p>
      <div className="ac-card flush">
        <img className="hero-img" src={stay.image} alt="" />
        <dl className="facts">
          <div><dt>Check in</dt><dd>{formatDate(stay.checkIn)}</dd></div>
          <div><dt>Check out</dt><dd>{formatDate(stay.checkOut)}</dd></div>
          <div><dt>Guests</dt><dd>{stay.adults} {stay.adults === 1 ? "adult" : "adults"}{stay.children ? `, ${stay.children} ${stay.children === 1 ? "child" : "children"}` : ""}</dd></div>
          <div><dt>{pending ? "Total" : "Paid"}</dt><dd>{money(total(stay))}</dd></div>
        </dl>
      </div>

      <h2 className="ac-h2">Payment details</h2>
      <div className="ac-card">
        <div className="row muted"><span>{nights(stay)} nights</span><span>{money(stay.subtotal)}</span></div>
        <div className="row muted"><span>Fees &amp; taxes</span><span>{money(stay.fees)}</span></div>
        <hr />
        <div className="row"><b>{pending ? `Pay with ${stay.method}` : `Paid with ${stay.method}`}</b><b>{money(total(stay))}</b></div>
        {pending && <p className="muted small">You won’t be charged until the host confirms.</p>}
        <hr />
        <div className="end"><button type="button" className="pill" onClick={() => download(`demo-receipt-${stay.id}.txt`, receiptText(stay))}>Download receipt</button></div>
      </div>

      {stay.status === "cancelled" && <div className="note red"><div><b>This booking was cancelled</b>{stay.cancelReason && <p>Reason: {stay.cancelReason}</p>}</div></div>}
      {pending && manage && <div className="note"><Icon name="clock" /><div><b>Awaiting confirmation</b><p>The host will review your request within 48 hours</p></div></div>}
      {stay.dateRequest && manage && (
        <div className="note"><Icon name="calendar" /><div><b>Date change requested</b><p>{formatDate(stay.dateRequest.checkIn)} – {formatDate(stay.dateRequest.checkOut)}. Your current dates stay until the host approves.</p></div></div>
      )}

      {manage && (
        <>
          <h2 className="ac-h2">Manage</h2>
          <div className="ac-card list">
            <div className="item"><div><b>Message host</b><p className="muted">Contact your host to ask questions or get more details about your stay</p></div>
              <a className="pill" href={wa} target="_blank" rel="noreferrer">Contact</a></div>
            <button type="button" className="item" onClick={() => setModal("dates")}><div><b>Change dates</b><p className="muted">Subject to availability</p></div><span aria-hidden>›</span></button>
            <button type="button" className="item" onClick={() => setModal("cancel")}><div><b>Cancel booking</b>
              <p className="muted">{canCancelFree(stay) ? `Free cancellation until ${formatDate(freeUntil(stay))}` : "50% charge applies"}</p></div><span aria-hidden>›</span></button>
          </div>
        </>
      )}

      {modal === "dates" && (
        <DateDialog stay={stay} onClose={() => setModal(null)}
          onRequest={(checkIn, checkOut) => { patch({ dateRequest: { checkIn, checkOut } }); setModal(null); notify("Your request for date change has been sent successfully."); }} />
      )}
      {modal === "cancel" && (
        <CancelDialog stay={stay} onClose={() => setModal(null)}
          onConfirm={(reason) => { patch({ status: "cancelled", cancelReason: reason || undefined, dateRequest: undefined }); setModal(null); notify(pending ? "Your request has been cancelled" : "Your booking has been cancelled"); }} />
      )}
    </>
  );
}
