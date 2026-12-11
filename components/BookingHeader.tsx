"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/home/Logo";
import { InfoLink } from "@/components/InfoLink";

const back: Record<string, [string, string]> = {
  "/booking-start/guest": ["/bookings", "Back to villa"],
  "/booking-start/payment": ["/booking-start/guest", "Back to guest details"],
  "/booking-start/review": ["/booking-start/payment", "Back to payment"],
};

export function BackLink({ className }: { className: string }) {
  const entry = back[usePathname()];
  return entry ? <Link href={entry[0]} className={`back ${className}`}>← {entry[1]}</Link> : null;
}

export default function BookingHeader() {
  const confirmed = usePathname() === "/booking-start/confirmed";
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-[18px] py-5 md:px-10 lg:px-[70px]">
      <div className="flex items-center gap-4">
        <Logo />
        {!confirmed && <BackLink className="mobile-only text-sm text-muted hover:text-ink md:hidden" />}
      </div>
      <div className="text-sm text-muted">
        Need help? <InfoLink topic="contact">Contact us</InfoLink>
      </div>
    </header>
  );
}
