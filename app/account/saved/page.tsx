"use client";
import { useState } from "react";
import Link from "next/link";
import { useSaved, updateStore, useStore } from "@/lib/account";
import { VILLAS } from "@/lib/search";

export default function Saved() {
  const [store] = useStore();
  const [ids, toggle] = useSaved();
  const [tab, setTab] = useState("all");
  const saved = VILLAS.filter((v) => ids.includes(v.id));
  const col = store.collections.find((c) => c.id === tab);
  const list = col ? saved.filter((v) => col.ids.includes(v.id)) : saved;

  const toggleIn = (colId: string, villaId: string) =>
    updateStore((s) => ({
      ...s,
      collections: s.collections.map((c) =>
        c.id !== colId ? c : { ...c, ids: c.ids.includes(villaId) ? c.ids.filter((x) => x !== villaId) : [...c.ids, villaId] }),
    }));

  return (
    <>
      <h1 className="ac-h">Saved Stays</h1>
      <div className="ac-tabs pills" role="tablist">
        {[{ id: "all", name: "All saved" }, ...store.collections].map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={tab === c.id} onClick={() => setTab(c.id)}>{c.name}</button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="ac-empty">
          <p>{col ? "No villas in this collection yet. Add one from All saved." : "You haven’t saved any villas yet."}</p>
          {!col && <Link href="/search" className="primary inline">Browse villas</Link>}
        </div>
      ) : (
        <div className="saved-grid">
          {list.map((v) => (
            <article key={v.id} className="saved-card">
              <div className="photo">
                <img src={v.image} alt="" />
                {v.price >= 400 && <span className="lux">♛ Luxury</span>}
                <button type="button" aria-label={`Remove ${v.name} from saved`} aria-pressed onClick={() => toggle(v.id)}>♥</button>
              </div>
              <h3>{v.name}</h3>
              <p className="muted">{v.area} • {v.coast}</p>
              <p className="muted">${v.price} for 1 night</p>
              {!col && store.collections.length > 0 && (
                <select aria-label={`Add ${v.name} to a collection`} value="" onChange={(e) => e.target.value && toggleIn(e.target.value, v.id)}>
                  <option value="">Add to collection…</option>
                  {store.collections.map((c) => <option key={c.id} value={c.id}>{c.ids.includes(v.id) ? "✓ " : ""}{c.name}</option>)}
                </select>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
