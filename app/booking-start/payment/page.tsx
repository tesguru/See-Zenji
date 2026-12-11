"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { VILLA, formatDate } from "@/lib/booking";
import { useBooking } from "@/components/BookingProvider";
import { Field, PhoneField, validPhone } from "@/components/Fields";
import { BackLink } from "@/components/BookingFlowNav";
import { Icon } from "@/components/Icon";
import { InfoLink } from "@/components/InfoLink";
import { CompactSummary, SidebarSummary } from "@/components/Summary";

const methods = [
  { id: "card", title: "Card", sub: "Visa, Mastercard", icon: "card" },
  { id: "mpesa", title: "Mobile money", sub: "M-Pesa", icon: "mobile" },
] as const;

function validExpiry(v: string) {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v);
  // Valid through the last day of the expiry month.
  return !!m && new Date(2000 + +m[2], +m[1], 1) > new Date();
}

export default function PaymentStep() {
  const router = useRouter();
  const { booking, update } = useBooking();
  const saved = booking.payment;
  const [method, setMethod] = useState<"card" | "mpesa">(saved?.method ?? "card");
  // Card number and CVV live only in component state.
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [mobile, setMobile] = useState(
    saved?.method === "mpesa"
      ? { dialCode: saved.dialCode, phone: saved.phone }
      : { dialCode: booking.guest.dialCode, phone: booking.guest.phone },
  );
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => { if (!booking.guestDone) router.replace("/booking-start/guest"); }, [booking.guestDone, router]);
  if (!booking.guestDone) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    const digits = card.number.replace(/\s/g, "");
    const brand = /^4(\d{12}|\d{15}|\d{18})$/.test(digits) ? "Visa"
      : /^(5[1-5]|2[2-7])\d{14}$/.test(digits) ? "Mastercard" : null;
    if (method === "card") {
      if (!brand) next.number = "Enter a Visa or Mastercard number";
      if (!validExpiry(card.expiry)) next.expiry = "Enter a future date (MM/YY)";
      if (!/^\d{3}$/.test(card.cvv)) next.cvv = "Enter 3 digits";
    } else if (!validPhone(mobile.phone)) next.phone = "Enter a valid M-Pesa number";
    if (!agreed) next.agreed = "Please accept to continue";
    setErrors(next);
    if (Object.keys(next).length) return;

    update({
      payment: method === "card"
        ? { method, brand: brand!, last4: digits.slice(-4), expiry: card.expiry }
        : { method, ...mobile },
    });
    router.push("/booking-start/review");
  }

  return (
    <main className="checkout">
      <div className="column">
        <BackLink className="desktop-only" />
        <h1>Confirm your booking</h1>
        <CompactSummary />
        <div className="card collapsed row">
          <h2>Guest information</h2>
          <button type="button" className="pill" onClick={() => router.push("/booking-start/guest")}>Edit</button>
        </div>
        <form className="card" onSubmit={submit} noValidate>
          <h2>Add payment details</h2>
          <fieldset className="methods">
            <legend className="sr-only">Payment method</legend>
            {methods.map((m) => (
              <label key={m.id} className={`method ${method === m.id ? "selected" : ""}`}>
                <Icon name={m.icon} />
                <span><b>{m.title}</b><br /><span className="muted">{m.sub}</span></span>
                <input type="radio" name="method" checked={method === m.id} onChange={() => { setMethod(m.id); setErrors({}); }} />
              </label>
            ))}
          </fieldset>

          {method === "card" ? (
            <>
              <Field label="Card number" error={errors.number}>
                <input inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" value={card.number}
                  onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})(?=.)/g, "$1 ") })} />
              </Field>
              <div className="grid2">
                <Field label="Expiry date" error={errors.expiry}>
                  <input inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry}
                    onChange={(e) => {
                      const d = e.target.value.replace(/\D/g, "").slice(0, 4);
                      setCard({ ...card, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d });
                    }} />
                </Field>
                <Field label="CVV" error={errors.cvv}>
                  <input inputMode="numeric" autoComplete="cc-csc" placeholder="000" value={card.cvv}
                    onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
                </Field>
              </div>
            </>
          ) : (
            <PhoneField label="M-Pesa phone number" {...mobile} error={errors.phone}
              onDialCode={(dialCode) => setMobile({ ...mobile, dialCode })}
              onPhone={(phone) => setMobile({ ...mobile, phone })} />
          )}

          <label className="check">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>
              I agree to the <InfoLink topic="cancellation">cancellation policy</InfoLink> (free cancellation until{" "}
              {formatDate(VILLA.freeCancellationUntil)}), the <InfoLink topic="rules">house rules</InfoLink> and SeeZenji{" "}
              <InfoLink topic="terms">terms</InfoLink>
            </span>
          </label>
          {errors.agreed && <p className="error" role="alert">{errors.agreed}</p>}
          <button className="primary">Review booking</button>
          <p className="center small muted">You won’t be charged yet</p>
        </form>
      </div>
      <SidebarSummary />
    </main>
  );
}
