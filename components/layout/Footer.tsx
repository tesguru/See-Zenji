import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/site";

const explore = [
  { href: "/apartments", label: "Apartments" },
  { href: "/about", label: "About SeeZenji" },
  { href: "/apply", label: "Apply for a stay" },
  { href: "/contact", label: "Contact" },
];

const areas = ["Stone Town", "Nungwi", "Paje", "Kendwa"].map((label) => ({
  href: `/apartments?area=${encodeURIComponent(label)}`,
  label,
}));

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#f3efe8]">
      <div className="container-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-palm">
                <Image
                  src="/brand/seezenji-logo-white.png"
                  alt="SeeZenji logo"
                  width={28}
                  height={28}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-ink">
                SeeZenji
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-ink-muted">
              Beautiful apartments and stays across Zanzibar. Find a place that
              feels like yours — for a holiday, a season, or a new beginning.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.instagram}
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted transition hover:text-palm"
              >
                <Instagram size={18} />
              </a>
              <a
                href={site.social.facebook}
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted transition hover:text-palm"
              >
                <Facebook size={18} />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-muted transition hover:text-palm"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-ink-muted transition hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Popular areas
            </h3>
            <ul className="mt-5 space-y-3">
              {areas.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-ink-muted transition hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4 text-[15px] text-ink-muted">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-palm" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-palm" />
                <a href={`mailto:${site.email}`} className="hover:text-ink">
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-6 rounded-2xl border border-line bg-white/70 p-4 text-sm leading-6 text-ink-muted">
              Looking for a long stay or a special request?{" "}
              <Link href="/apply" className="font-semibold text-palm hover:underline">
                Send an application
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-palm" />
            Made for Zanzibar stays.
          </p>
        </div>
      </div>
    </footer>
  );
}
