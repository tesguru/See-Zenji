"use client";
import { PROPERTIES, VILLAS, villasOf } from "@/lib/admin";
import { money } from "@/components/admin/BookingTable";

export default function AdminProperties() {
  return (
    <>
      <div className="ad-intro">
        <h1>Properties &amp; villas</h1>
        <p>{PROPERTIES.length} properties · {VILLAS.length} villas under them.</p>
      </div>

      <div className="ad-props">
        {PROPERTIES.map((property) => {
          const villas = villasOf(property.id);
          return (
            <article key={property.id} className="ad-prop">
              <div className="ad-prop-top">
                <div className="photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={property.image} alt={property.name} loading="lazy" />
                </div>
                <div>
                  <h2>
                    {property.name}
                    <span className="ad-chip">{villas.length} {villas.length === 1 ? "villa" : "villas"}</span>
                  </h2>
                  <p>{property.location}</p>
                  <p className="ad-prop-text">{property.description}</p>
                  <div className="ad-prop-meta">
                    <span><b>{villas.filter((v) => v.status === "live").length}</b> live</span>
                    <span><b>{villas.reduce((sum, v) => sum + v.guests, 0)}</b> guest beds</span>
                    <span>From <b>{money(Math.min(...villas.map((v) => v.price)))}</b> / night</span>
                  </div>
                </div>
              </div>

              <div className="ad-villas">
                {villas.map((villa) => (
                  <div key={villa.id} className="ad-villa">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={villa.image} alt={villa.name} loading="lazy" />
                    <div>
                      <h3>{villa.name}</h3>
                      <p>{villa.area} · {villa.bedrooms} bedrooms · {villa.guests} guests</p>
                    </div>
                    <div className="side">
                      <b>{money(villa.price)} / night</b>
                      <span className={`ad-chip ${villa.status}`}>{villa.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
