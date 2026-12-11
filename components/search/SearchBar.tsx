"use client";
import { useState } from "react";
import { COASTS, Query, noQuery } from "@/lib/search";
import { Dialog } from "./Dialog";

const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) =>
  new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

const nightsBetween = (a: string, b: string) => Math.round((+new Date(`${b}T00:00:00Z`) - +new Date(`${a}T00:00:00Z`)) / 86_400_000);

export function SearchBar({ query, onChange }: { query: Query; onChange: (q: Query) => void }) {
  const [draft, setDraft] = useState<Query | null>(null);
  const open = () => setDraft(query);
  const short = (d: string) => formatDate(d);
  const today = new Date().toLocaleDateString("en-CA");
  const badDates = !!draft && !!(draft.checkIn || draft.checkOut) &&
    !(draft.checkIn >= today && !!draft.checkOut && nightsBetween(draft.checkIn, draft.checkOut) > 0);

  return (
    <>
      <div className="s-bar" role="search">
        <button type="button" onClick={open}>
          {query.area || <><span className="wide">All of Zanzibar</span><span className="narrow">Where in Zanzibar?</span></>}
        </button>
        <button type="button" onClick={open}>
          {query.checkIn && query.checkOut ? `${short(query.checkIn)} – ${short(query.checkOut)}` : <><span className="wide">All dates</span><span className="narrow">Add dates</span></>}
        </button>
        <button type="button" onClick={open}>
          {query.guests ? `${query.guests} ${query.guests === 1 ? "guest" : "guests"}` : "Add guests"}
        </button>
        <button type="button" className="go" aria-label="Search" onClick={open}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        </button>
      </div>

      {draft && (
        <Dialog title="Find a villa" onClose={() => setDraft(null)} footer={
          <>
            <button type="button" className="s-text" onClick={() => setDraft(noQuery)}>Clear</button>
            <button type="button" className="s-solid" disabled={badDates} onClick={() => { onChange(draft); setDraft(null); }}>Search</button>
          </>
        }>
          <section className="s-form">
            <label>Where
              <select value={draft.area} onChange={(e) => setDraft({ ...draft, area: e.target.value })}>
                <option value="">All of Zanzibar</option>
                {COASTS.map((c) => (
                  <optgroup key={c.coast} label={c.coast}>{c.areas.map((a) => <option key={a}>{a}</option>)}</optgroup>
                ))}
              </select>
            </label>
            <label>Check in<input type="date" min={today} value={draft.checkIn} onChange={(e) => setDraft({ ...draft, checkIn: e.target.value })} /></label>
            <label>Check out<input type="date" min={draft.checkIn || today} value={draft.checkOut} onChange={(e) => setDraft({ ...draft, checkOut: e.target.value })} /></label>
            <label>Guests
              <select value={draft.guests} onChange={(e) => setDraft({ ...draft, guests: +e.target.value })}>
                <option value={0}>Any</option>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            {badDates && <p className="error" role="alert">Choose a future check-in and a later check-out.</p>}
          </section>
        </Dialog>
      )}
    </>
  );
}
