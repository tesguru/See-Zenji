"use client";
import { useState } from "react";
import { Booking, VILLA, formatDate, guestsLabel, money, nightsBetween, nightsLabel, price } from "@/lib/booking";
import { useBooking } from "./BookingProvider";
import { Modal } from "./BookingModal";

export function Villa() {
  return (
    <div className="villa">
      <img src={VILLA.image} alt="" />
      <div><h2>{VILLA.name}</h2><p className="muted">{VILLA.location}</p></div>
    </div>
  );
}

export function PriceDetails() {
  const { booking } = useBooking();
  const p = price(booking);
  return (
    <div className="prices">
      <h3>Price details</h3>
      <div className="row muted"><span>{money(VILLA.nightlyRate)} × {nightsLabel(p.nights)}</span><span>{money(p.subtotal)}</span></div>
      <div className="row muted"><span>Tax</span><span>{money(p.tax)}</span></div>
      <hr />
      <div className="row total"><span>Total</span><span>{money(p.total)}</span></div>
    </div>
  );
}

function StayEditor({ kind, onClose }: { kind: "dates" | "guests"; onClose: () => void }) {
  const { booking, update } = useBooking();
  const [draft, setDraft] = useState<Booking>(booking);
  const today = new Date().toISOString().slice(0, 10);
  let error = "";
  if (kind === "dates" && !(draft.checkIn >= today && nightsBetween(draft.checkIn, draft.checkOut) > 0))
    error = "Choose a future check-in and a later check-out.";
  if (kind === "guests" && draft.adults + draft.children > VILLA.maxGuests)
    error = `This villa sleeps up to ${VILLA.maxGuests}.`;

  return (
    <Modal title={kind === "dates" ? "Change dates" : "Change guests"} onClose={onClose}>
      <div className="grid2">
        {kind === "dates" ? (
          (["checkIn", "checkOut"] as const).map((k) => (
            <label className="field" key={k}>
              <span>{k === "checkIn" ? "Check in" : "Check out"}</span>
              <input type="date" min={today} value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
            </label>
          ))
        ) : (
          <GuestCounts adults={draft.adults} kids={draft.children} onChange={(patch) => setDraft({ ...draft, ...patch })} />
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="button" className="primary" disabled={!!error}
        onClick={() => { update({ checkIn: draft.checkIn, checkOut: draft.checkOut, adults: draft.adults, children: draft.children }); onClose(); }}>
        Save
      </button>
    </Modal>
  );
}

export function GuestCounts({ adults, kids, onChange }: {
  adults: number; kids: number; onChange: (patch: { adults?: number; children?: number }) => void;
}) {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return (
    <>
      <label className="field"><span>Number of adults</span>
        <select value={adults} onChange={(e) => onChange({ adults: +e.target.value })}>
          {range(1, VILLA.maxGuests).map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field"><span>Number of children</span>
        <select value={kids} onChange={(e) => onChange({ children: +e.target.value })}>
          {range(0, VILLA.maxGuests - 1).map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
    </>
  );
}

export function useStayEditor() {
  const [kind, setKind] = useState<"dates" | "guests" | null>(null);
  return {
    edit: setKind,
    editor: kind ? <StayEditor kind={kind} onClose={() => setKind(null)} /> : null,
  };
}

export function SidebarSummary() {
  const { booking } = useBooking();
  const { edit, editor } = useStayEditor();
  return (
    <aside className="card summary desktop-only">
      <Villa />
      <div className="row line">
        <div><h3>Dates</h3><p className="muted">{formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}</p></div>
        <button type="button" className="pill" onClick={() => edit("dates")}>Change</button>
      </div>
      <div className="row line">
        <div><h3>Guests</h3><p className="muted">{guestsLabel(booking)}</p></div>
        <button type="button" className="pill" onClick={() => edit("guests")}>Change</button>
      </div>
      <PriceDetails />
      <hr />
      <p className="center small">Free cancellation until <b>{formatDate(VILLA.freeCancellationUntil)}</b></p>
      {editor}
    </aside>
  );
}

export function CompactSummary() {
  const { booking } = useBooking();
  const { edit, editor } = useStayEditor();
  return (
    <div className="card compact mobile-only">
      <img src={VILLA.image} alt="" />
      <div>
        <h3>{VILLA.name}</h3>
        <p className="muted">{VILLA.location}</p>
        <p>
          <button type="button" className="link plain" onClick={() => edit("dates")}>
            {formatDate(booking.checkIn, { day: "numeric", month: "short" })} – {formatDate(booking.checkOut)}
          </button>
          {" · "}
          <button type="button" className="link plain" onClick={() => edit("guests")}>{guestsLabel(booking)}</button>
        </p>
      </div>
      <div className="amount"><b>{money(price(booking).total)}</b><span className="muted">Total</span></div>
      {editor}
    </div>
  );
}
