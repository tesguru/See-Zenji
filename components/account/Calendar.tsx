"use client";
import { useEffect, useState } from "react";

export const useIsMobile = () => {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 800px)");
    const f = () => setM(q.matches); f(); q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return m;
};

const pad = (n: number) => String(n).padStart(2, "0");

function Month({ year, month, start, end, min, onPick, week }: {
  year: number; month: number; start: string; end: string; min: string; onPick: (iso: string) => void; week?: boolean;
}) {
  const first = new Date(Date.UTC(year, month, 1));
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const label = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(first);
  return (
    <div className="cal-month">
      <h3>{label}</h3>
      {week && <div className="cal-week" aria-hidden>{"SMTWTFS".split("").map((d, j) => <span key={j}>{d}</span>)}</div>}
      <div className="cal-grid">
        {Array.from({ length: first.getUTCDay() }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const iso = `${year}-${pad(month + 1)}-${pad(i + 1)}`;
          const off = iso < min;
          const cls = iso === start || iso === end ? "sel" : start && end && iso > start && iso < end ? "mid" : "";
          return (
            <button key={iso} type="button" disabled={off} className={cls} aria-pressed={cls === "sel"}
              aria-label={new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`))}
              onClick={() => onPick(iso)}>{i + 1}</button>
          );
        })}
      </div>
    </div>
  );
}

export function Calendar({ start, end, min, mobile, onChange }: {
  start: string; end: string; min: string; mobile: boolean; onChange: (s: string, e: string) => void;
}) {
  const y0 = +min.slice(0, 4), m0 = +min.slice(5, 7) - 1;
  const [offset, setOffset] = useState(0);
  const [count, setCount] = useState(6);
  const at = (i: number) => { const d = new Date(Date.UTC(y0, m0 + i, 1)); return { year: d.getUTCFullYear(), month: d.getUTCMonth() }; };
  const pick = (iso: string) => {
    if (!start || (start && end)) onChange(iso, "");
    else if (iso > start) onChange(start, iso);
    else onChange(iso, "");
  };
  const props = { start, end, min, onPick: pick };

  if (mobile) {
    return (
      <div className="cal cal-list">
        <div className="cal-week" aria-hidden>{"SMTWTFS".split("").map((d, i) => <span key={i}>{d}</span>)}</div>
        {Array.from({ length: count }, (_, i) => <Month key={i} {...at(i)} {...props} />)}
        <button type="button" className="pill wide" onClick={() => setCount(count + 4)}>Load more</button>
      </div>
    );
  }
  return (
    <div className="cal">
      <div className="cal-two">
        <button type="button" className="cal-nav l" aria-label="Previous month" disabled={offset === 0} onClick={() => setOffset(offset - 1)}>‹</button>
        <button type="button" className="cal-nav r" aria-label="Next month" onClick={() => setOffset(offset + 1)}>›</button>
        {[0, 1].map((i) => (
          <Month key={offset + i} {...at(offset + i)} {...props} week />
        ))}
      </div>
    </div>
  );
}
