"use client";
import { useState } from "react";
import { AMENITY_GROUPS, COASTS, Filters, PRICE_MAX, PRICE_MIN, Query, VILLAS, noFilters, search } from "@/lib/search";
import { Dialog } from "./Dialog";

const BINS = 11;
const width = (PRICE_MAX - PRICE_MIN) / BINS;
const counts = Array.from({ length: BINS }, (_, i) =>
  VILLAS.filter((v) => Math.min(BINS - 1, Math.floor((v.price - PRICE_MIN) / width)) === i).length);
const tallest = Math.max(...counts);

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function FilterDialog({ filters, query, onApply, onClose }: {
  filters: Filters; query: Query; onApply: (f: Filters) => void; onClose: () => void;
}) {
  const [d, setD] = useState(filters);
  const set = (patch: Partial<Filters>) => setD((prev) => ({ ...prev, ...patch }));
  const total = search(d, query).length;
  const pct = (v: number) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  return (
    <Dialog title="Filters" onClose={onClose} footer={
      <>
        <button type="button" className="s-text" onClick={() => setD(noFilters)}>Clear filters</button>
        <button type="button" className="s-solid" onClick={() => { onApply(d); onClose(); }}>
          Show {total} {total === 1 ? "villa" : "villas"}
        </button>
      </>
    }>
      <section>
        <h3>Price per night</h3>
        <div className="s-histogram" aria-hidden>
          {counts.map((c, i) => {
            const from = PRICE_MIN + i * width;
            return <span key={i} className={from + width > d.min && from <= d.max ? "on" : ""} style={{ height: `${10 + (c / tallest) * 90}%` }} />;
          })}
        </div>
        <div className="s-range">
          <i style={{ left: `${pct(d.min)}%`, right: `${100 - pct(d.max)}%` }} />
          <input type="range" aria-label="Minimum price" min={PRICE_MIN} max={PRICE_MAX} step={5} value={d.min}
            onChange={(e) => set({ min: Math.min(+e.target.value, d.max) })} />
          <input type="range" aria-label="Maximum price" min={PRICE_MIN} max={PRICE_MAX} step={5} value={d.max}
            onChange={(e) => set({ max: Math.max(+e.target.value, d.min) })} />
        </div>
        <div className="s-between">
          <div className="s-amount"><small>Minimum</small>${d.min}</div>
          <div className="s-amount"><small>Maximum</small>${d.max}</div>
        </div>
      </section>

      <section>
        <h3>Coast &amp; area</h3>
        {COASTS.map(({ coast, areas }) => (
          <div key={coast}>
            <p className="s-coast">{coast}</p>
            <div className="s-wrap">
              {areas.map((a) => (
                <button type="button" key={a} className="s-chip" aria-pressed={d.areas.includes(a)} onClick={() => set({ areas: toggle(d.areas, a) })}>
                  {a} <span>{VILLAS.filter((v) => v.area === a).length}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section>
        <h3>Rooms</h3>
        {(["bedrooms", "bathrooms", "beds"] as const).map((k) => (
          <div className="s-between" key={k}>
            <span className="s-cap">{k}</span>
            <div className="s-stepper">
              <button type="button" aria-label={`Fewer ${k}`} disabled={d[k] === 0} onClick={() => set({ [k]: d[k] - 1 })}>−</button>
              <output>{d[k] ? `${d[k]}+` : "Any"}</output>
              <button type="button" aria-label={`More ${k}`} disabled={d[k] === 8} onClick={() => set({ [k]: d[k] + 1 })}>+</button>
            </div>
          </div>
        ))}
      </section>

      {AMENITY_GROUPS.map(([title, list]) => (
        <section key={title}>
          <h3>{title}</h3>
          <div className="s-checks">
            {list.map((a) => (
              <label key={a}>
                <input type="checkbox" checked={d.amenities.includes(a)} onChange={() => set({ amenities: toggle(d.amenities, a) })} /> {a}
              </label>
            ))}
          </div>
        </section>
      ))}
    </Dialog>
  );
}
