import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";
import { site } from "@/lib/site";

// Contact details and social links: confirm these before going live.
const PHONE = site.phone;
const EMAIL = site.email;

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Browse apartments", href: "/apartments" },
      { label: "Discover Zanzibar", href: "/apartments" },
      { label: "Destinations", href: "/destinations" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our story", href: "/our-story" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Partners",
    links: [{ label: "Apply for a stay", href: "/apply" }],
  },
];

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FaFacebook },
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "LinkedIn", href: "#", Icon: FaLinkedin },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "X", href: "#", Icon: FaXTwitter },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Property manager", href: "/manager" },
  { label: "Admin", href: "/admin" },
];

const heading = "text-lg font-semibold";
const list = "mt-5 space-y-3 text-[15px]";
const linkClass = "hover:underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-linear-to-b from-white to-[#deecf3]">
      <div className="mx-auto max-w-[1440px] px-[18px] pt-12 md:px-10 lg:px-[67px] lg:pt-[68px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div>
            <Logo className="w-[160px] md:w-[205px]" />
            <p className="mt-4 max-w-[360px] text-[15px] leading-[1.55] lg:max-w-[310px]">
              Beautiful apartments and stays across Zanzibar, curated for comfort and easy booking.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:w-[712px] lg:gap-x-0">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className={heading}>{column.title}</h2>
                <ul className={list}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className={heading}>Contact Us</h2>
              <ul className={list}>
                <li>
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={linkClass}>
                    {PHONE}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <Link href="/#specialist-heading" className="underline underline-offset-4">
                    Send a message
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-slate-300 pt-7 text-[15px] lg:mt-[104px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <ul className="flex gap-7 lg:order-2 lg:gap-9">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="block text-[#8f969b] transition hover:text-navy">
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 lg:order-3 lg:justify-end">
            {LEGAL.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="lg:order-1">© {new Date().getFullYear()} SeeZenji. All rights reserved</p>
        </div>

        {/* Oversized logo. On desktop its lower part is cropped by the page edge. */}
        <div aria-hidden="true" className="mt-10 lg:mt-24 lg:px-11">
          <div className="overflow-hidden lg:aspect-[61/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/seezenji-logo-watermark.svg" alt="" width={3200} height={836} loading="lazy" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </footer>
  );
}
