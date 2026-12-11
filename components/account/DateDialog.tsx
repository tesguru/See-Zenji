"use client";
import { useState } from "react";
import { Sheet } from "@/components/auth/Sheet";
import { Stay, nights, rangeLabel, todayIso, daysBetween } from "@/lib/account";
import { formatDate } from "@/lib/booking";
import { Calendar, useIsMobile } from "./Calendar";

export function DateDialog({ stay, onClose, onRequest }: {
  stay: Stay; onClose: () => void; onRequest: (checkIn: string, checkOut: string) => void;
}) {
  const mobile = useIsMobile();
  const [s, setS] = useState(stay.checkIn);
  const [e, setE] = useState(stay.checkOut);
  const ready = !!s && !!e && daysBetween(s, e) > 0 && (s !== stay.checkIn || e !== stay.checkOut);
  const summary = s && e ? `${rangeLabel(s, e)} · ${daysBetween(s, e)} nights` : "Pick check-in and check-out";
  const cal = <Calendar start={s} end={e} min={todayIso()} mobile={mobile} onChange={(a, b) => { setS(a); setE(b); }} />;

  return (
    <Sheet label="Change dates" onClose={onClose} className="a-full">
      {mobile ? (
        <div className="dd-m">
          <div className="dd-top"><button type="button" className="link plain" onClick={onClose}>← Back</button>
            <button type="button" className="link" onClick={() => { setS(""); setE(""); }}>Clear dates</button></div>
          <div className="dd-scroll">{cal}</div>
          <div className="dd-foot"><span className="muted small">{summary}</span>
            <button type="button" className="primary inline" disabled={!ready} onClick={() => onRequest(s, e)}>Request date change</button></div>
        </div>
      ) : (
        <div className="dd">
          <h2>Change dates</h2>
          <p className="muted small">Currently {formatDate(stay.checkIn, { day: "numeric", month: "short" })} – {formatDate(stay.checkOut, { day: "numeric", month: "short" })} ({nights(stay)} nights). Pick a new check-in and check-out date. The host must approve it.</p>
          {cal}
          <div className="dd-foot"><span className="muted small">{summary}</span>
            <span><button type="button" className="pill big" onClick={onClose}>Cancel</button>
              <button type="button" className="coral" disabled={!ready} onClick={() => onRequest(s, e)}>Request change</button></span></div>
        </div>
      )}
    </Sheet>
  );
}
