import Image from "next/image";
import { DESTINATIONS } from "./destinations";
import { formatRange, type RecentSearch } from "./recentSearches";

type Props = {
  query: string;
  recent: RecentSearch[];
  onSelect: (area: string) => void;
  onSelectRecent: (search: RecentSearch) => void;
};

export default function DestinationPanel({ query, recent, onSelect, onSelectRecent }: Props) {
  const term = query.trim().toLowerCase();
  const matches = DESTINATIONS.filter((d) => d.name.toLowerCase().includes(term));
  // While typing, show only matching destinations.
  const showRecent = !term && recent.length > 0;

  return (
    <div className="absolute top-full left-0 z-[80] mt-3 max-h-[min(505px,60dvh)] w-full overflow-y-auto overscroll-contain rounded-[32px] bg-white shadow-[0_8px_40px_rgb(0_0_0/0.14)] [scrollbar-width:thin] lg:w-[900px]">
      <div className="p-5 md:p-[30px]">
        {showRecent && (
          <section aria-label="Recent searches" className="mb-7 border-b border-line pb-7">
            <h2 className="text-[15px] text-muted">Recent searches</h2>
            <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {recent.map((search) => {
                const details = [
                  formatRange(search.checkIn, search.checkOut),
                  search.guests ? `${search.guests} ${search.guests > 1 ? "guests" : "guest"}` : "",
                ].filter(Boolean);
                return (
                  <li key={search.area}>
                    <Card
                      title={search.area || "Anywhere in Zanzibar"}
                      image={DESTINATIONS.find((d) => d.name === search.area)?.image}
                      onClick={() => onSelectRecent(search)}
                    >
                      {details.map((detail, i) => (
                        <span key={detail} className="flex items-center gap-1.5 whitespace-nowrap">
                          {i > 0 && <span aria-hidden="true" className="hidden size-1 rounded-full bg-slate-300 md:block" />}
                          {detail}
                        </span>
                      ))}
                    </Card>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section aria-label="Our destinations">
          <h2 className="text-[15px] text-muted">Our destinations</h2>
          {matches.length ? (
            <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {matches.map((destination) => (
                <li key={destination.name}>
                  <Card title={destination.name} image={destination.image} onClick={() => onSelect(destination.name)}>
                    {destination.villas} villas
                  </Card>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm">No destinations match “{query.trim()}”.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function Card({ title, image, onClick, children }: {
  title: string;
  image?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className="group block w-full text-left">
      <span className="relative block aspect-[3/2] overflow-hidden rounded-[20px] bg-[#dcdbd7] transition group-hover:brightness-95">
        {image && <Image src={image} alt="" fill sizes="200px" className="object-cover" />}
      </span>
      <span className="mt-3 block text-[15px] font-semibold">{title}</span>
      <span className="mt-1 flex flex-wrap gap-x-1.5 text-[13px] text-muted">{children}</span>
    </button>
  );
}
