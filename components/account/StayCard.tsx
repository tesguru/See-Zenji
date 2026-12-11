import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Stay, group, guests, rangeLabel, shown, whenLabel } from "@/lib/account";

const LABEL = { confirmed: "Confirmed", pending: "Pending", cancelled: "Cancelled", ended: "Ended" };

export const Badge = ({ stay }: { stay: Stay }) => <span className={`badge-s ${shown(stay)}`}>{LABEL[shown(stay)]}</span>;

export function StayCard({ stay }: { stay: Stay }) {
  return (
    <Link href={`/account/bookings/${stay.id}`} className="stay-card">
      <img src={stay.image} alt="" />
      <div>
        <h3>{stay.name} <Badge stay={stay} /></h3>
        <p className="muted">{stay.location}</p>
        <p className="muted">{rangeLabel(stay.checkIn, stay.checkOut)} <i className="dot" /> {guests(stay)} guests</p>
        {group(stay) === "upcoming" && <p className="muted when"><Icon name="clock" />{whenLabel(stay)}</p>}
      </div>
    </Link>
  );
}
