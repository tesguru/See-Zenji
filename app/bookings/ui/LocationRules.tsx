import Link from "next/link";

// Line icons drawn to match the villa page design.
function HouseRulesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <path d="m7.6 8.5 1.4 1.4 2.4-2.6" />
      <path d="M14 8.9h2.8" />
      <path d="m7.6 14.9 1.4 1.4 2.4-2.6" />
      <path d="M14 15.3h2.8" />
    </svg>
  );
}

function CancellationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="16" height="15.5" rx="4" />
      <path d="M8.5 2.5v4" />
      <path d="M15.5 2.5v4" />
      <path d="m9.5 10.5 5 5" />
      <path d="m14.5 10.5-5 5" />
    </svg>
  );
}

function PaymentsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.3 3.5h9.4a1.8 1.8 0 0 1 1.8 1.8v15.2l-2.17-1.45-2.16 1.45-2.17-1.45-2.16 1.45-2.17-1.45-2.17 1.45V5.3a1.8 1.8 0 0 1 1.8-1.8Z" />
      <path d="M8.5 8.5h7" />
      <path d="M8.5 12h4.5" />
    </svg>
  );
}

const INFO = [
  {
    title: "House rules",
    Icon: HouseRulesIcon,
    lines: ["Check in from 1:00 PM", "Checkout by 7:00 PM", "No parties or events"],
  },
  {
    title: "Cancellation",
    Icon: CancellationIcon,
    lines: ["Free cancellation until 3 days before arrival"],
    link: { label: "Read full policy", href: "/cancellation-policy" },
  },
  {
    title: "Payments",
    Icon: PaymentsIcon,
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
              <Icon />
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
