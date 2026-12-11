"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const back: Record<string, [string, string]> = {
  "/booking-start/guest": ["/bookings", "Back to villa"],
  "/booking-start/payment": ["/booking-start/guest", "Back to guest details"],
  "/booking-start/review": ["/booking-start/payment", "Back to payment"],
};

export function BackLink({ className }: { className: string }) {
  const entry = back[usePathname()];
  return entry ? <Link href={entry[0]} className={`back ${className}`}>← {entry[1]}</Link> : null;
}
