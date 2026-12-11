"use client";
import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import { Villa } from "@/lib/search";

function fit(map: Leaflet.Map, villas: Villa[]) {
  if (villas.length) map.fitBounds(villas.map((v) => v.position), { padding: [40, 40], maxZoom: 12, animate: false });
}

export function VillaMap({ villas, selected, onSelect }: {
  villas: Villa[]; selected: string | null; onSelect: (id: string) => void;
}) {
  const el = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<{ L: typeof Leaflet; map: Leaflet.Map; pins: Leaflet.LayerGroup } | null>(null);
  const select = useRef(onSelect);
  select.current = onSelect;
  const latest = useRef(villas);
  latest.current = villas;

  useEffect(() => {
    let instance: Leaflet.Map | undefined;
    let observer: ResizeObserver | undefined;
    let cancelled = false;
    // Leaflet needs `window`, so load it in the browser only.
    import("leaflet").then((mod) => {
      if (cancelled || !el.current) return;
      const L = (mod.default ?? mod) as typeof Leaflet;
      instance = L.map(el.current, { zoomControl: false }).setView([-6.1, 39.35], 9);
      L.control.zoom({ position: "topright" }).addTo(instance);
      // OpenStreetMap's public tiles are for light use. Use a tile provider in production.
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(instance);
      // The map starts hidden on mobile: refit when it first gets a size.
      let hidden = !el.current.clientWidth;
      observer = new ResizeObserver(() => {
        instance?.invalidateSize();
        if (hidden && el.current?.clientWidth) fit(instance!, latest.current);
        hidden = !el.current?.clientWidth;
      });
      observer.observe(el.current);
      setMap({ L, map: instance, pins: L.layerGroup().addTo(instance) });
    });
    return () => { cancelled = true; observer?.disconnect(); instance?.remove(); };
  }, []);

  // Refit only when the result set changes, not when a pin is selected.
  const ids = villas.map((v) => v.id).join();
  useEffect(() => {
    if (map && el.current?.clientWidth) fit(map.map, villas);
  }, [map, ids]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!map) return;
    const { L, pins } = map;
    pins.clearLayers();
    for (const v of villas) {
      const active = v.id === selected;
      L.marker(v.position, {
        title: `${v.name}, ${v.area}, $${v.price} per night`,
        zIndexOffset: active ? 1000 : 0,
        icon: L.divIcon({ className: `s-pin ${active ? "active" : ""}`, html: `<span>$${v.price}</span>`, iconSize: [0, 0] }),
      }).on("click", () => select.current(v.id)).addTo(pins);
    }
  }, [map, villas, selected]);

  return <div ref={el} className="s-leaflet" />;
}
