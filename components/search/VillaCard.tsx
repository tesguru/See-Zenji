import Link from "next/link";
import HeartButton from "@/components/home/HeartButton";
import { Query, Villa } from "@/lib/search";

const TAGS = ["Private pool", "Beachfront"];

export function VillaCard({ villa, saved, onSave, active, query }: {
  villa: Villa; saved: boolean; onSave: () => void; active: boolean; query?: Query;
}) {
  const params = new URLSearchParams({ villa: villa.id });
  if (query?.checkIn) params.set("checkIn", query.checkIn);
  if (query?.checkOut) params.set("checkOut", query.checkOut);
  if (query?.guests) params.set("guests", String(query.guests));
  const href = `/bookings?${params}`;
  return (
    <article className={`s-card ${active ? "active" : ""}`}>
      <div className="photo">
        <Link href={href} aria-label={`View ${villa.name}`}>
          <img src={villa.image} alt={`${villa.name}, ${villa.area}`} />
        </Link>
        <HeartButton
          saved={saved}
          onToggle={onSave}
          label={`${saved ? "Remove" : "Save"} ${villa.name}`}
          className="absolute top-3.5 right-3.5 z-10 grid size-8 place-items-center"
        />
      </div>
      <h3><Link href={href}>{villa.name}</Link></h3>
      <p>{villa.area} • {villa.coast}</p>
      <p>{villa.bedrooms} {villa.bedrooms === 1 ? "bedroom" : "bedrooms"} • {villa.guests} guests</p>
      <p className="tags">{TAGS.filter((t) => villa.amenities.includes(t)).map((t) => <span key={t}>{t}</span>)}</p>
      <p className="price">From <b>${villa.price} / night</b></p>
    </article>
  );
}
