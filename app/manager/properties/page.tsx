"use client";
import Link from "next/link";
import { useState } from "react";
import { Building2, Plus } from "lucide-react";
import { EmptyState, PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { PropertyStatus, STATUS_LABEL, money } from "@/lib/manager";

type Filter = "all" | PropertyStatus | "archived";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "published", label: "Published" },
  { id: "pending", label: "Pending" },
  { id: "draft", label: "Draft" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "unavailable", label: "Unavailable" },
  { id: "archived", label: "Archived" },
];

export default function ManagerProperties() {
  const { state } = useManager();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const list = state.properties
    .filter((p) => {
      if (filter === "archived") return p.archived;
      if (p.archived) return false;
      return filter === "all" || p.status === filter;
    })
    .filter((p) => {
      const q = query.trim().toLowerCase();
      return !q || `${p.name} ${p.area} ${p.address}`.toLowerCase().includes(q);
    });

  const count = (id: Filter) => {
    if (id === "archived") return state.properties.filter((p) => p.archived).length;
    if (id === "all") return state.properties.filter((p) => !p.archived).length;
    return state.properties.filter((p) => !p.archived && p.status === id).length;
  };

  return (
    <>
      <PageIntro title="My properties" description="Every listing belongs to your company. Add, edit and track approval.">
        <Link href="/manager/properties/new" className="pm-btn primary">
          <Plus size={15} aria-hidden="true" /> Add property
        </Link>
      </PageIntro>

      <div className="pm-tabs" role="tablist" aria-label="Property status">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label} ({count(item.id)})
          </button>
        ))}
      </div>

      <div className="pm-filters">
        <label className="pm-field grow">
          Search properties
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, area or address"
          />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="pm-panel">
          <EmptyState
            icon={<Building2 size={20} />}
            title={state.properties.length === 0 ? "No properties yet" : "No properties in this view"}
            text={
              state.properties.length === 0
                ? "Add your first property by hand, or connect a PMS and import your listings."
                : "Change the filter or search text to see other properties."
            }
            action={
              <Link href="/manager/properties/new" className="pm-btn primary">+ Add property</Link>
            }
          />
        </div>
      ) : (
        <div className="pm-props">
          {list.map((property) => (
            <article key={property.id} className="pm-prop-card">
              <div className="photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={property.images[0]} alt={property.name} loading="lazy" />
                <span className={`pm-chip ${property.archived ? "archived" : property.status}`}>
                  {property.archived ? "Archived" : STATUS_LABEL[property.status]}
                </span>
                <span className="src">{property.source === "pms" ? property.pmsProvider ?? "PMS" : "Manual"}</span>
              </div>
              <div className="body">
                <h3>{property.name}</h3>
                <span className="area">{property.area} · {property.type}</span>
                <div className="meta">
                  <span>{property.bedrooms} bed</span>
                  <span>{property.baths} bath</span>
                  <span>{property.guests} guests</span>
                </div>
                <div className="foot">
                  <b>{money(property.nightlyPrice)}</b>
                  <span className="pm-hint">/ night</span>
                  <Link href={`/manager/properties/${property.id}`} className="pm-btn small">Manage</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
