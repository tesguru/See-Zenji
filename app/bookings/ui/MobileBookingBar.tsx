"use client";

import { useState } from "react";
import BookingCard from "./BookingCard";
import Modal from "./Modal";

/** Fixed price bar for mobile and tablet. The button opens the date and guest form. */
export default function MobileBookingBar({ price, maxGuests, initialCheckIn, initialCheckOut, initialGuests }: {
  price: number; maxGuests: number;
  initialCheckIn?: string; initialCheckOut?: string; initialGuests?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {/* Room under the footer so the bar never covers it */}
      <style>{`@media (max-width: 1023px) { body { padding-bottom: calc(104px + env(safe-area-inset-bottom)); } }`}</style>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
        <div className="flex h-[103px] items-center justify-between gap-3 px-4 md:px-10">
          <div>
            <p className="text-base font-semibold">${price} / night</p>
            <p className="mt-0.5 text-xs text-muted">Whole villa</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="h-14 shrink-0 rounded-full bg-navy px-6 text-[15px] text-[#f0e3d0] transition hover:bg-ink"
          >
            Check availability
          </button>
        </div>
      </div>

      <Modal title="Book this villa" open={open} onClose={() => setOpen(false)}>
        <BookingCard price={price} maxGuests={maxGuests} initialCheckIn={initialCheckIn} initialCheckOut={initialCheckOut} initialGuests={initialGuests} />
      </Modal>
    </div>
  );
}
