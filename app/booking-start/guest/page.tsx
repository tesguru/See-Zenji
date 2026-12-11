"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTRIES, Guest, VILLA } from "@/lib/booking";
import { useBooking } from "@/components/BookingProvider";
import { Field, PhoneField, validPhone } from "@/components/Fields";
import { BackLink } from "@/components/BookingFlowNav";
import { CompactSummary, GuestCounts, SidebarSummary } from "@/components/Summary";

export default function GuestStep() {
  const router = useRouter();
  const { booking, update } = useBooking();
  const [errors, setErrors] = useState<Partial<Record<keyof Guest | "party", string>>>({});
  const g = booking.guest;
  const set = <K extends keyof Guest>(k: K, v: Guest[K]) => update({ guest: { ...g, [k]: v } });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!g.firstName.trim()) next.firstName = "Enter a first name";
    if (!g.lastName.trim()) next.lastName = "Enter a last name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email)) next.email = "Enter a valid email";
    if (!validPhone(g.phone)) next.phone = "Enter a valid phone number";
    if (!g.country) next.country = "Select a country";
    if (booking.adults + booking.children > VILLA.maxGuests) next.party = `This villa sleeps up to ${VILLA.maxGuests}.`;
    setErrors(next);
    if (Object.keys(next).length) return;
    update({ guestDone: true });
    router.push("/booking-start/payment");
  }

  return (
    <main className="checkout">
      <div className="column">
        <BackLink className="desktop-only" />
        <h1>Confirm your booking</h1>
        <CompactSummary />
        <form className="card" onSubmit={submit} noValidate>
          <h2>Lead guest information</h2>
          <div className="grid2">
            <Field label="First name" error={errors.firstName}>
              <input autoComplete="given-name" placeholder="e.g. John" value={g.firstName} onChange={(e) => set("firstName", e.target.value)} />
            </Field>
            <Field label="Last name" error={errors.lastName}>
              <input autoComplete="family-name" placeholder="e.g. Doe" value={g.lastName} onChange={(e) => set("lastName", e.target.value)} />
            </Field>
          </div>
          <div className="grid-desktop">
            <Field label="Email" error={errors.email}>
              <input type="email" autoComplete="email" placeholder="name@example.com" value={g.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
            <PhoneField dialCode={g.dialCode} phone={g.phone} error={errors.phone}
              onDialCode={(v) => set("dialCode", v)} onPhone={(v) => set("phone", v)} />
          </div>
          <div className="grid2">
            <GuestCounts adults={booking.adults} kids={booking.children} onChange={update} />
          </div>
          {errors.party && <p className="error" role="alert">{errors.party}</p>}
          <Field label="Country of residence" error={errors.country}>
            <select value={g.country} onChange={(e) => set("country", e.target.value)}>
              <option value="" disabled>Select country</option>
              {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Special request or notes (optional)">
            <textarea rows={4} placeholder="Special arrangements, accessibility needs, or questions…" value={g.notes} onChange={(e) => set("notes", e.target.value)} />
          </Field>
          <label className="check">
            <input type="checkbox" checked={g.createAccount} onChange={(e) => set("createAccount", e.target.checked)} />
            <span><b>Create a SeeZenji account</b><br />Manage your booking and save villas. We’ll send you a link to set a password.</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={g.newsletter} onChange={(e) => set("newsletter", e.target.checked)} />
            <span>Send me new villas and island tips (you can unsubscribe anytime)</span>
          </label>
          <button className="primary">Continue</button>
        </form>
        <div className="card collapsed"><h2>Add payment details</h2></div>
      </div>
      <SidebarSummary />
    </main>
  );
}
