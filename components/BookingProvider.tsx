"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Booking, VILLA, initialBooking } from "@/lib/booking";

const KEY = "seezenji-booking";
type Ctx = { booking: Booking; update: (patch: Partial<Booking>) => void };
const BookingContext = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState(initialBooking);
  const [ready, setReady] = useState(false);

  // Restore after a refresh. Storage can be unavailable, so never depend on it.
  useEffect(() => {
    let next = initialBooking;
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) next = { ...initialBooking, ...JSON.parse(saved) };
    } catch {}
    // Dates and guests chosen on search or the villa card arrive in the URL.
    try {
      const p = new URLSearchParams(window.location.search);
      const checkIn = p.get("checkIn") ?? "";
      const checkOut = p.get("checkOut") ?? "";
      const guests = Number(p.get("guests"));
      const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
      if (isDate(checkIn) && isDate(checkOut) && checkOut > checkIn) {
        const adults = Number.isInteger(guests) && guests > 0 ? Math.min(guests, VILLA.maxGuests) : next.adults;
        next = { ...next, checkIn, checkOut, adults, children: 0, guestDone: false, payment: null, reference: null };
      }
    } catch {}
    setBooking(next);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(booking)); } catch {}
  }, [booking, ready]);

  const update = (patch: Partial<Booking>) => setBooking((b) => ({ ...b, ...patch }));

  return (
    <BookingContext.Provider value={{ booking, update }}>
      {ready ? children : null}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
