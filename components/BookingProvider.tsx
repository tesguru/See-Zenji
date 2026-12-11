"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Booking, initialBooking } from "@/lib/booking";

const KEY = "seezenji-booking";
type Ctx = { booking: Booking; update: (patch: Partial<Booking>) => void };
const BookingContext = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState(initialBooking);
  const [ready, setReady] = useState(false);

  // Restore after a refresh. Storage can be unavailable, so never depend on it.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setBooking({ ...initialBooking, ...JSON.parse(saved) });
    } catch {}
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
