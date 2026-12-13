import Link from "next/link";
import { Villa } from "@/lib/search";

const TAGS = ["Private pool", "Beachfront"];

export function VillaCard({ villa, saved, onSave, active }: {
  villa: Villa; saved: boolean; onSave: () => void; active: boolean;
}) {
  const href = `/bookings?villa=${villa.id}`;
  return (
    <article className={`s-card ${active ? "active" : ""}`}>
      <div className="photo">
        <Link href={href} aria-label={`View ${villa.name}`}>
          <img src={villa.image} alt={`${villa.name}, ${villa.area}`} />
        </Link>
        <button type="button" aria-pressed={saved} aria-label={`Save ${villa.name}`} onClick={onSave}>♥</button>
      </div>
      <h3><Link href={href}>{villa.name}</Link></h3>
      <p>{villa.area} • {villa.coast}</p>
      <p>{villa.bedrooms} {villa.bedrooms === 1 ? "bedroom" : "bedrooms"} • {villa.guests} guests</p>
      <p className="tags">{TAGS.filter((t) => villa.amenities.includes(t)).map((t) => <span key={t}>{t}</span>)}</p>
      <p className="price">From <b>${villa.price} / night</b></p>
    </article>
  );
}
