import type { Metadata } from "next";
import { BookingProvider } from "@/components/BookingProvider";
import BookingHeader from "@/components/BookingHeader";
import "./booking.css";

export const metadata: Metadata = { title: "Confirm your booking | SeeZenji" };

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingProvider>
      <div className="booking-flow">
        <BookingHeader />
        {children}
      </div>
    </BookingProvider>
  );
}
