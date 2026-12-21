"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import DatePicker from "@/components/home/DatePicker";
import GuestPicker, { totalGuests, type GuestCounts } from "@/components/home/GuestPicker";
import Modal from "./Modal";

type Field = "checkIn" | "checkOut" | "guest";

const short = (iso: string) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Add date";

const guestsLabel = (n: number) => (n ? `${n} guest${n === 1 ? "" : "s"}` : "Add guests");

export default function BookingCard({ price, maxGuests, initialCheckIn = "", initialCheckOut = "", initialGuests = 2 }: {
  price: number; maxGuests: number;
  initialCheckIn?: string; initialCheckOut?: string; initialGuests?: number;
}) {
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState<GuestCounts>({
    adults: Math.min(Math.max(1, initialGuests), maxGuests),
    children: 0,
    infants: 0,
    pets: 0,
  });
  const [active, setActive] = useState<Field | null>(null);
  const [notice, setNotice] = useState("");

  const limit = Math.min(5, maxGuests);
  const count = totalGuests(guests);

  // Keep the total within the villa limit, the same way the search bar caps guests.
  const changeGuests = (next: GuestCounts) => {
    const fixed = { ...next };
    while (totalGuests(fixed) > limit) {
      if (fixed.children > 0) fixed.children -= 1;
      else if (fixed.adults > 0) fixed.adults -= 1;
      else break;
    }
    setGuests(fixed);
  };

  const toggle = (field: Field) => setActive((current) => (current === field ? null : field));

  const pickDates = (from: string, to: string) => {
    setCheckIn(from);
    setCheckOut(to);
    setNotice("");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return setNotice("Choose your check-in and check-out dates.");
    if (checkOut <= checkIn) return setNotice("Check-out must be after check-in.");
    const params = new URLSearchParams({ checkIn, checkOut, guests: String(count) });
    window.location.href = `/booking-start/guest?${params}`;
  };

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-[22px] shadow-[0_4px_30px_rgb(0_0_0/0.1)]">
      <p className="text-sm">
        <strong className="text-lg font-semibold">${price}</strong>/night, whole villa
      </p>

      <div className="mt-5 rounded-2xl border border-[#e3e7ea]">
        <div className="flex">
          <FieldButton label="Check-in" value={short(checkIn)} onClick={() => toggle("checkIn")} />
          <span aria-hidden="true" className="my-2 w-px shrink-0 bg-[#e3e7ea]" />
          <FieldButton label="Check-out" value={short(checkOut)} onClick={() => toggle("checkOut")} />
        </div>
        <div className="flex border-t border-[#e3e7ea]">
          <FieldButton label="Guest" value={guestsLabel(count)} onClick={() => toggle("guest")} />
        </div>
      </div>

      <Modal title="Select dates" open={active === "checkIn" || active === "checkOut"} onClose={() => setActive(null)} widthClass="w-[min(760px,calc(100vw-24px))]">
        <DatePicker checkIn={checkIn} checkOut={checkOut} onChange={pickDates} onDone={() => setActive(null)} />
      </Modal>
      <Modal title="Guests" open={active === "guest"} onClose={() => setActive(null)} widthClass="w-[min(460px,calc(100vw-24px))]">
        <GuestPicker value={guests} onChange={changeGuests} onDone={() => setActive(null)} />
      </Modal>

      <button type="submit" className="mt-[22px] h-[53px] w-full rounded-full bg-[#33434f] text-sm text-white transition hover:bg-[#1d2125]">
        Reserve
      </button>
      <p role="status" className="mt-3 text-center text-[13px] empty:hidden">
        {notice}
      </p>
      <p className="mt-5 mb-1 text-center text-xs text-[#6b747b]">You won’t be charged yet</p>
    </form>
  );
}

/** Same segment style as the search bar. Opens a picker instead of typing. */
function FieldButton({ label, value, onClick }: {
  label: string;
  value: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-[#f7f8f8]"
    >
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold tracking-wide text-muted uppercase">{label}</span>
        <span className="mt-0.5 block truncate text-sm font-medium">{value}</span>
      </span>
      <LuChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted" />
    </button>
  );
}
