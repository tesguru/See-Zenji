"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const today = () => new Date().toLocaleDateString("en-CA"); // yyyy-mm-dd, local time
const display = (iso: string) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-US") : "Add date");

export default function BookingCard({ price, maxGuests }: { price: number; maxGuests: number }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [notice, setNotice] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return setNotice("Choose your check-in and check-out dates.");
    if (checkOut <= checkIn) return setNotice("Check-out must be after check-in.");
    window.location.href = "/booking-start/guest";
  };

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-[22px] shadow-[0_4px_30px_rgb(0_0_0/0.1)]">
      <p className="text-sm">
        <strong className="text-lg font-semibold">${price}</strong>/night, whole villa
      </p>

      <div className="mt-5 grid grid-cols-2 rounded-2xl border border-[#e3e7ea]">
        <DateField label="Check-in" value={checkIn} min={today()} onChange={setCheckIn} />
        <div className="border-l border-[#e3e7ea]">
          <DateField label="Check-out" value={checkOut} min={checkIn || today()} onChange={setCheckOut} />
        </div>
        <label className="relative col-span-2 block border-t border-[#e3e7ea] px-4 py-3">
          <span className="block text-xs text-[#6b747b]">Guest</span>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1 block w-full appearance-none bg-transparent text-[13px] font-medium"
          >
            {Array.from({ length: maxGuests }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i ? "guests" : "guest"}
              </option>
            ))}
          </select>
          <LuChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#6b747b]" />
        </label>
      </div>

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

/** Styled value with the native date picker laid invisibly on top. */
function DateField({ label, value, min, onChange }: {
  label: string;
  value: string;
  min: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative block px-4 py-3 focus-within:rounded-2xl focus-within:outline-2 focus-within:outline-[#33434f]">
      <span aria-hidden="true" className="block text-xs text-[#6b747b]">{label}</span>
      <span aria-hidden="true" className="mt-1 block text-[13px] font-medium">{display(value)}</span>
      <LuChevronDown aria-hidden="true" className="absolute top-1/2 right-4 -translate-y-1/2 text-[#6b747b]" />
      <input
        type="date"
        aria-label={label}
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => {
          try {
            e.currentTarget.showPicker();
          } catch {
            // Older browsers open their own picker.
          }
        }}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </label>
  );
}
