"use client";
import { useState } from "react";
import { VILLA, formatDate } from "@/lib/booking";
import { Modal } from "./BookingModal";

const content = {
  contact: { title: "Contact us", lines: ["Placeholder: add your support email, phone and WhatsApp here."] },
  cancellation: {
    title: "Cancellation policy",
    lines: [`Free cancellation until ${formatDate(VILLA.freeCancellationUntil)}.`, "Placeholder: add the full policy here."],
  },
  rules: {
    title: "House rules",
    lines: [`Check-in from ${VILLA.checkInTime}`, `Check-out by ${VILLA.checkOutTime}`, ...VILLA.houseRules],
  },
  terms: { title: "SeeZenji terms", lines: ["Placeholder: add your terms here."] },
};

export function InfoLink({ topic, children }: { topic: keyof typeof content; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { title, lines } = content[topic];
  return (
    <>
      <button type="button" className="link" onClick={(e) => { e.preventDefault(); setOpen(true); }}>{children}</button>
      {open && (
        <Modal title={title} onClose={() => setOpen(false)}>
          {lines.map((l) => <p key={l}>{l}</p>)}
        </Modal>
      )}
    </>
  );
}
