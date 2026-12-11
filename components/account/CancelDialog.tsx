"use client";
import { useState } from "react";
import { Sheet } from "@/components/auth/Sheet";
import { Stay, guests, policyText } from "@/lib/account";
import { formatDate } from "@/lib/booking";

const REASONS = ["Change of plans", "Found another accommodation", "Travel dates changed", "Price or budget", "Other reasons"];

export function CancelDialog({ stay, onClose, onConfirm }: { stay: Stay; onClose: () => void; onConfirm: (reason: string) => void }) {
  const [reason, setReason] = useState("");
  const [other, setOther] = useState("");
  const req = stay.status === "pending";
  return (
    <Sheet label="Cancel booking" onClose={onClose}>
      <div className="cd">
        <div className="a-head"><h2>{req ? "Cancel booking request?" : "Cancel this booking?"}</h2><button type="button" className="a-x" aria-label="Close" onClick={onClose}>✕</button></div>
        <div className="mini"><img src={stay.image} alt="" /><div><b>{stay.name}</b><p className="muted">{stay.location}</p>
          <p className="muted">{formatDate(stay.checkIn, { day: "numeric", month: "short" })} - {formatDate(stay.checkOut)} · {guests(stay)} guests</p></div></div>
        <label className="field"><span>Reason for cancellation (optional)</span>
          <select value={reason} onChange={(e) => setReason(e.target.value)}>
            <option value="">Select a reason</option>{REASONS.map((r) => <option key={r}>{r}</option>)}
          </select></label>
        {reason === "Other reasons" && (
          <label className="field"><span>Other reason (optional)</span>
            <textarea rows={3} placeholder="Tell us a little more about why you’re cancelling…" value={other} onChange={(e) => setOther(e.target.value)} /></label>
        )}
        <p className="muted small">{policyText(stay)}</p>
        <div className="cd-actions">
          <button type="button" className="pill big" onClick={onClose}>{req ? "Keep request" : "Keep booking"}</button>
          <button type="button" className="coral" onClick={() => onConfirm(reason === "Other reasons" && other ? other : reason)}>{req ? "Cancel request" : "Cancel booking"}</button>
        </div>
      </div>
    </Sheet>
  );
}
