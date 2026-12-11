import { Booking, VILLA, formatDate, guestsLabel, money, price } from "./booking";

function save(name: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Times are in Zanzibar (UTC+3), converted to UTC for the calendar file.
const stamp = (date: string, time: string) =>
  new Date(`${date}T${time}:00+03:00`).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function downloadCalendar(b: Booking) {
  save("seezenji-stay.ics", "text/calendar", [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SeeZenji//Booking//EN", "BEGIN:VEVENT",
    `UID:${b.reference}@seezenji`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART:${stamp(b.checkIn, "14:00")}`, `DTEND:${stamp(b.checkOut, "11:00")}`,
    `SUMMARY:Stay at ${VILLA.name}`, `LOCATION:${VILLA.location.replace(",", "\\,")}`,
    `DESCRIPTION:Booking ${b.reference}. Host: ${VILLA.host}.`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n"));
}

export function downloadReceipt(b: Booking) {
  save(`demo-receipt-${b.reference}.txt`, "text/plain", [
    "DEMO RECEIPT - NO PAYMENT WAS TAKEN", "",
    `Reference: ${b.reference}`, `Villa: ${VILLA.name}, ${VILLA.location}`,
    `Dates: ${formatDate(b.checkIn)} to ${formatDate(b.checkOut)}`, `Guests: ${guestsLabel(b)}`,
    `Total: ${money(price(b).total)}`,
  ].join("\n"));
}
