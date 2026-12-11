import Link from "next/link";
import { LuCalendarX, LuListChecks, LuReceipt } from "react-icons/lu";

const INFO = [
  {
    title: "House rules",
    Icon: LuListChecks,
    lines: ["Check in from 1:00 PM", "Checkout by 7:00 PM", "No parties or events"],
  },
  {
    title: "Cancellation",
    Icon: LuCalendarX,
    lines: ["Free cancellation until 3 days before arrival"],
    link: { label: "Read full policy", href: "/cancellation-policy" },
  },
  {
    title: "Payments",
    Icon: LuReceipt,
    lines: ["Paid securely through SeeZenji", "Card and mobile money accepted"],
  },
];

/** Area map without a pin: the exact address is shared after booking. */
function mapUrl([lat, lon]: [number, number]) {
  const bbox = [lon - 0.12, lat - 0.05, lon + 0.12, lat + 0.05].map((n) => n.toFixed(4)).join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
}

export default function LocationRules({ location, coords }: { location: string; coords: [number, number] }) {
  return (
    <>
      <section aria-labelledby="location-heading">
        <h2 id="location-heading" className="text-base font-semibold md:text-lg">
          Location
        </h2>
        <p className="mt-2 text-[13px] leading-[1.6] text-[#6b747b] md:text-sm">{location}</p>
        <div className="mt-6 h-[214px] overflow-hidden rounded-3xl bg-[#ece9e2] md:mt-8 md:h-[400px] md:rounded-[28px]">
          <iframe title={`Map of ${location}`} src={mapUrl(coords)} loading="lazy" className="size-full border-0" />
        </div>
      </section>

      <section aria-labelledby="know-heading" className="mt-8 md:mt-12">
        <h2 id="know-heading" className="text-base font-semibold md:text-lg">
          Good to know
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {INFO.map(({ title, Icon, lines, link }) => (
            <li key={title} className="rounded-[28px] border border-[#e3e7ea] p-5 md:rounded-[32px]">
              <Icon aria-hidden="true" className="size-6" />
              <h3 className="mt-6 text-base font-semibold md:mt-5">{title}</h3>
              <div className="mt-2 text-[13px] leading-[1.6] text-[#6b747b] md:text-sm">
                {lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {link && (
                  <Link href={link.href} className="text-[#1d2125] underline underline-offset-4">
                    {link.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
