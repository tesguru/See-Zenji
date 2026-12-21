"use client";
import { useEffect, useMemo, useState } from "react";
import { Filters, Query, noFilters, noQuery, search } from "@/lib/search";
import { FilterDialog } from "@/components/search/FilterDialog";
import Footer from "@/components/home/Footer";
import { VillaCard } from "@/components/search/VillaCard";
import { VillaMap } from "@/components/search/VillaMap";
import Navbar from "@/components/home/Navbar";
import SearchBar from "@/components/home/SearchBar";
import { SearchDockProvider } from "@/components/home/SearchDock";
import "./search.css";

const QUICK = ["Private pool", "Beachfront", "3+ bedrooms", "Sunset views", "Chef on request", "New on SeeZenji"];
const PAGE = 8;
const SAVED_KEY = "seezenji-saved";

export default function SearchPage() {
  const [filters, setFilters] = useState<Filters>(noFilters);
  const [query, setQuery] = useState<Query>(noQuery);
  const [dialog, setDialog] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]")); } catch {}
  }, []);

  // The landing search bar sends area, dates and guests in the URL.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const next = {
      area: p.get("area") ?? "",
      checkIn: p.get("checkIn") ?? "",
      checkOut: p.get("checkOut") ?? "",
      guests: Number(p.get("guests")) || 0,
    };
    if (next.area || next.checkIn || next.checkOut || next.guests) setQuery(next);
  }, []);

  const results = useMemo(() => search(filters, query), [filters, query]);
  useEffect(() => { setShown(PAGE); }, [results]);
  const current = results.find((v) => v.id === selected) ?? results[0];

  const save = (id: string) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch {}
  };

  const isOn = (c: string) => (c === "3+ bedrooms" ? filters.bedrooms >= 3 : filters.amenities.includes(c));
  const quick = (c: string) =>
    setFilters(c === "3+ bedrooms"
      ? { ...filters, bedrooms: isOn(c) ? 0 : 3 }
      : { ...filters, amenities: isOn(c) ? filters.amenities.filter((a) => a !== c) : [...filters.amenities, c] });

  const where = query.area || "Zanzibar";
  const reset = () => { setFilters(noFilters); setQuery(noQuery); };

  // The navbar search bar keeps the page in shape and the URL in step.
  const apply = (next: Query) => {
    setQuery(next);
    const params = new URLSearchParams();
    if (next.area) params.set("area", next.area);
    if (next.checkIn) params.set("checkIn", next.checkIn);
    if (next.checkOut) params.set("checkOut", next.checkOut);
    if (next.guests) params.set("guests", String(next.guests));
    window.history.replaceState(null, "", params.toString() ? `/search?${params}` : "/search");
  };

  return (
    <SearchDockProvider>
    <div className={`s-page ${expanded ? "expanded" : ""}`}>
      <Navbar alwaysPill />

      {/* No hero search here. The bar only opens when the navbar pill is tapped. */}
      <SearchBar
        key={`${query.area}|${query.checkIn}|${query.checkOut}|${query.guests}`}
        initial={query}
        onSubmit={apply}
        flush
        overlay
      />

      <nav className="s-chips" aria-label="Filters">
        <button type="button" className="s-chip" onClick={() => setDialog(true)}>⚙ All filters</button>
        <span className="divider" />
        {QUICK.map((c) => <button type="button" key={c} className="s-chip" aria-pressed={isOn(c)} onClick={() => quick(c)}>{c}</button>)}
      </nav>

      <main className="s-main">
        <div className="s-list">
          <p className="s-count" aria-live="polite">{results.length} {results.length === 1 ? "villa" : "villas"} across {where}</p>
          {results.length === 0 && (
            <div className="s-empty">
              <p>No villas match these filters.</p>
              <button type="button" className="s-solid" onClick={reset}>Clear filters</button>
            </div>
          )}
          <div className="s-grid">
            {results.slice(0, shown).map((v) => (
              <VillaCard key={v.id} villa={v} query={query} saved={saved.includes(v.id)} onSave={() => save(v.id)} active={v.id === selected} />
            ))}
          </div>
          {shown < results.length && <button type="button" className="s-chip s-more" onClick={() => setShown(shown + PAGE)}>Show more villas</button>}
        </div>

        <div className="s-map">
          <VillaMap villas={results} selected={expanded ? current?.id ?? null : selected} onSelect={setSelected} />
          <button type="button" className="s-expand" aria-label={expanded ? "Collapse map" : "Expand map"} onClick={() => setExpanded(!expanded)}>
            {expanded ? "⤡" : "⤢"}
          </button>
          {current && (expanded || selected) && (
            <div className="s-preview">
              <img src={current.image} alt="" />
              <div>
                <h3>{current.name}</h3>
                <p>{current.area} · {current.coast}</p>
                <p>{current.bedrooms} bedrooms · {current.guests} guests</p>
                <b>From ${current.price} / night</b>
              </div>
            </div>
          )}
        </div>
      </main>

      <button type="button" className="s-toggle s-solid" onClick={() => { setExpanded(!expanded); window.scrollTo(0, 0); }}>
        {expanded ? "☰ List" : "▦ Map"}
      </button>
      <Footer />
      {dialog && <FilterDialog filters={filters} query={query} onApply={setFilters} onClose={() => setDialog(false)} />}
    </div>
    </SearchDockProvider>
  );
}
