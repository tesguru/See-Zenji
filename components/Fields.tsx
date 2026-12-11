import { DIAL_CODES } from "@/lib/booking";

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className={`field ${error ? "invalid" : ""}`}>
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

export function PhoneField(props: {
  dialCode: string; phone: string; error?: string;
  onDialCode: (v: string) => void; onPhone: (v: string) => void; label?: string;
}) {
  const label = props.label ?? "Phone (WhatsApp if possible)";
  return (
    <div className={`field ${props.error ? "invalid" : ""}`}>
      <span>{label}</span>
      <div className="phone">
        <select aria-label="Country code" value={props.dialCode} onChange={(e) => props.onDialCode(e.target.value)}>
          {DIAL_CODES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input aria-label={label} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="712 345 678"
          value={props.phone} onChange={(e) => props.onPhone(e.target.value)} />
      </div>
      {props.error && <small role="alert">{props.error}</small>}
    </div>
  );
}

export const validPhone = (v: string) => /^\d{7,12}$/.test(v.replace(/[\s-]/g, ""));
