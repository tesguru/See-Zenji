import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

type Collection = {
  slug: string;
  title: string;
  text: string;
  image: string;
  /** Colour of the middle layer behind the photo. */
  accent: string;
};

const COLLECTIONS: Collection[] = [
  { slug: "beachfront", title: "Beachfront villas", text: "Wake up just steps from the sea", image: "/images/zanzibar/north-coast.png", accent: "bg-[#a3bbfb]" },
  { slug: "private-pool", title: "Villas with private pools", text: "Make everyday a pool day", image: "/images/New%20Hero/Image%204.png", accent: "bg-[#d3c0f3]" },
  { slug: "romantic", title: "Romantic stays", text: "A little more privacy, little more time together", image: "/images/landing/villa-specialist.png", accent: "bg-[#f4a3b1]" },
  { slug: "family-friendly", title: "Family-friendly stays", text: "Room for everyone to feel at home", image: "/images/Image%204.png", accent: "bg-[#c0d99b]" },
  { slug: "group", title: "Group villas", text: "Bring your favourite people together", image: "/images/zanzibar/east-coast.png", accent: "bg-[#e2d0a2]" },
  { slug: "boutique", title: "Boutique stays", text: "Smaller stays with their own character", image: "/images/zanzibar/stone-town-west.png", accent: "bg-[#b3bfc4]" },
];

export default function ExploreCollection() {
  return (
    <section
      aria-labelledby="collection-heading"
      className="mx-auto max-w-[1440px] px-[18px] py-12 md:px-10 md:py-20 lg:px-[67px]"
    >
      <div className="flex items-center justify-between gap-3">
        <Reveal as="h2" className="text-[22px] font-semibold min-[375px]:text-2xl md:text-[32px]">
          <span id="collection-heading">
            Explore our <em>collection</em>
          </span>
        </Reveal>
        <Link
          href="/search"
          className="group flex shrink-0 items-center gap-2 text-sm transition-all duration-300 md:h-[52px] md:rounded-full md:bg-navy md:px-6 md:text-white md:hover:-translate-y-0.5 md:hover:bg-ink md:hover:shadow-[0_10px_24px_rgba(51,67,79,0.24)]"
        >
          Explore
          <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 text-muted transition-transform duration-300 group-hover:translate-x-1 md:text-current" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M0 6h14M9.5 1.5 14 6l-4.5 4.5" />
          </svg>
        </Link>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-8 md:gap-y-10 lg:grid-cols-3">
        {COLLECTIONS.map((item, i) => (
          <Reveal as="li" key={item.slug} delay={(i % 3) * 90}>
            <Link href={`/apartments`} className="group block">
              {/* Stacked-card effect: two layers peek out above the photo */}
              <div className="relative pt-3 md:pt-6">
                <span aria-hidden="true" className="absolute inset-x-5 top-0 h-12 rounded-t-[20px] bg-[#e6e7e8] md:inset-x-12 md:h-16 md:rounded-t-[32px]" />
                <span aria-hidden="true" className={`absolute inset-x-2.5 top-1.5 h-12 rounded-t-[20px] md:inset-x-5 md:top-3 md:h-16 md:rounded-t-[32px] ${item.accent}`} />
                <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#dcdbd7] md:rounded-[32px]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
              </div>
              <h3 className="mt-3 text-base font-semibold md:text-lg">{item.title}</h3>
              <p className="mt-2 text-xs leading-normal text-muted md:mt-1 md:text-sm">{item.text}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
