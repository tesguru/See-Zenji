"use client";
import { useState } from "react";
import { PasswordField } from "@/components/auth/AuthModal";
import { Sheet } from "@/components/auth/Sheet";
import { useAuth } from "@/components/auth/AuthProvider";
import { PhoneField, Field, validPhone } from "@/components/Fields";
import { Method, Profile, Stay, download, receiptText, total, updateStore, useSaved, useStore } from "@/lib/account";
import { checkPassword, lookup, saveName, savePassword } from "@/lib/auth";
import { COUNTRIES, formatDate, money } from "@/lib/booking";
import { useEffect } from "react";

const TABS = ["Personal information", "Sign in & security", "Notifications", "Payment & receipts", "Help center"] as const;
type Tab = (typeof TABS)[number];

export default function ProfilePage() {
  const { user, notify, refresh } = useAuth();
  const [store] = useStore();
  const [saved] = useSaved();
  const [tab, setTab] = useState<Tab>("Personal information");
  if (!user) return null;
  const p: Profile = store.profiles[user.email] ?? { firstName: user.name, lastName: "", dialCode: "+234", phone: "", country: "" };
  const full = `${p.firstName} ${p.lastName}`.trim() || user.name;

  return (
    <>
      <h1 className="ac-h">Profile &amp; Settings</h1>
      <div className="who"><span className="ac-avatar">{full[0]}</span>
        <div><b>{full}</b><p className="muted small">{store.stays.length} {store.stays.length === 1 ? "booking" : "bookings"} • {saved.length} saved {saved.length === 1 ? "stay" : "stays"}</p></div></div>
      <div className="ac-tabs underline" role="tablist">
        {TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === "Personal information" && <Personal email={user.email} p={p} notify={notify} refresh={refresh} />}
      {tab === "Sign in & security" && <Security email={user.email} notify={notify} />}
      {tab === "Notifications" && <Notifications />}
      {tab === "Payment & receipts" && <Payments notify={notify} />}
      {tab === "Help center" && <Help />}
    </>
  );
}

function Personal({ email, p, notify, refresh }: { email: string; p: Profile; notify: (m: string) => void; refresh: () => void }) {
  const [edit, setEdit] = useState(false);
  const [d, setD] = useState(p);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (patch: Partial<Profile>) => setD({ ...d, ...patch });
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (!d.firstName.trim()) n.firstName = "Enter a first name";
    if (!d.lastName.trim()) n.lastName = "Enter a last name";
    if (d.phone && !validPhone(d.phone)) n.phone = "Enter a valid phone number";
    setErr(n);
    if (Object.keys(n).length) return;
    updateStore((s) => ({ ...s, profiles: { ...s.profiles, [email]: d } }));
    await saveName(email, d.firstName.trim()); refresh();
    setEdit(false); notify("Your changes have been saved");
  }
  return (
    <form className="ac-form" onSubmit={save} noValidate>
      <div className="end"><button type="button" className="link plain" hidden={edit} onClick={() => { setD(p); setEdit(true); }}>Edit</button></div>
      <div className="grid2">
        <Field label="First name" error={err.firstName}><input disabled={!edit} value={d.firstName} onChange={(e) => set({ firstName: e.target.value })} /></Field>
        <Field label="Last name" error={err.lastName}><input disabled={!edit} value={d.lastName} onChange={(e) => set({ lastName: e.target.value })} /></Field>
      </div>
      <div className="grid2 stack-m">
        <Field label="Email"><input disabled value={email} /></Field>
        <fieldset disabled={!edit} className="plain-set"><PhoneField dialCode={d.dialCode} phone={d.phone} error={err.phone} onDialCode={(v) => set({ dialCode: v })} onPhone={(v) => set({ phone: v })} /></fieldset>
      </div>
      <Field label="Country of residence">
        <select disabled={!edit} value={d.country} onChange={(e) => set({ country: e.target.value })}>
          <option value="">Select country</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      {edit && <p className="muted small">To change your email, contact support.</p>}
      {edit && <div className="end gap"><button type="button" className="pill big" onClick={() => { setEdit(false); setErr({}); }}>Cancel</button><button className="primary inline">Save changes</button></div>}
    </form>
  );
}

function Security({ email, notify }: { email: string; notify: (m: string) => void }) {
  const [store] = useStore();
  const [hasPw, setHasPw] = useState<boolean | null>(null);
  const [modal, setModal] = useState(false);
  useEffect(() => { lookup(email).then((r) => setHasPw(!!r?.hash)); }, [email, modal]);
  if (hasPw === null) return null;
  const { google, apple } = store.connected;
  const toggle = (k: "google" | "apple") => {
    if (store.connected[k] && !hasPw && !(k === "google" ? apple : google)) return notify("Create a password first so you can still sign in.");
    updateStore((s) => ({ ...s, connected: { ...s.connected, [k]: !s.connected[k] } }));
    notify(`${k === "google" ? "Google" : "Apple"} ${store.connected[k] ? "disconnected" : "connected"}`);
  };
  return (
    <>
      <div className="ac-card list">
        <div className="item"><div><b>{hasPw ? "Change password" : "Create password"}</b><p className="muted">{hasPw ? "Create a new password for your account" : "Add a password so you can log in without a code"}</p></div>
          <button type="button" className="pill" onClick={() => setModal(true)}>{hasPw ? "Change password" : "Create password"}</button></div>
        <div className="item"><div><b>Google</b><p className="muted">{google ? email : "Not connected"}</p></div><button type="button" className="pill" onClick={() => toggle("google")}>{google ? "Disconnect" : "Connect"}</button></div>
        <div className="item"><div><b>Apple</b><p className="muted">{apple ? email : "Not connected"}</p></div><button type="button" className="pill" onClick={() => toggle("apple")}>{apple ? "Disconnect" : "Connect"}</button></div>
      </div>
      {modal && <PasswordDialog email={email} change={hasPw} onClose={() => setModal(false)} onDone={() => { setModal(false); notify(hasPw ? "Your password has been changed" : "Your password has been created"); }} />}
    </>
  );
}

function PasswordDialog({ email, change, onClose, onDone }: { email: string; change: boolean; onClose: () => void; onDone: () => void }) {
  const [cur, setCur] = useState(""); const [a, setA] = useState(""); const [b, setB] = useState("");
  const [err, setErr] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (change && !(await checkPassword(email, cur))) n.cur = "Current password is incorrect";
    if (a.length < 8) n.a = "Use at least 8 characters";
    else if (change && a === cur) n.a = "Choose a different password";
    if (b !== a) n.b = "Passwords don’t match";
    setErr(n);
    if (Object.keys(n).length) return;
    setBusy(true); await savePassword(email, a); onDone();
  }
  return (
    <Sheet label={change ? "Change your password" : "Create your password"} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <div className="a-head"><h2>{change ? "Change your password" : "Create your password"}</h2><button type="button" className="a-x" aria-label="Close" onClick={onClose}>✕</button></div>
        {change && <PasswordField label="Current password" value={cur} onChange={setCur} error={err.cur} autoComplete="current-password" />}
        <PasswordField label={change ? "New password" : "Password"} value={a} onChange={setA} error={err.a} autoComplete="new-password" />
        <PasswordField label={change ? "Confirm new password" : "Re-enter password"} value={b} onChange={setB} error={err.b} autoComplete="new-password" />
        <button className="primary" disabled={busy}>{change ? "Change password" : "Create password"}</button>
      </form>
    </Sheet>
  );
}

function Notifications() {
  const [store] = useStore();
  const n = store.notifications;
  const rows: [keyof typeof n | null, string, string][] = [
    [null, "Bookings", "Confirmations and arrival details"], ["messages", "Messages", "From hosts and support"],
    ["alerts", "Villa alerts", "New villas that match"], ["offers", "Offers", "Seasonal deals"],
  ];
  return (
    <div className="ac-card list">
      {rows.map(([k, title, sub]) => (
        <div className="item" key={title}>
          <div><b>{title}</b><p className="muted">{sub}{k === null && " • Always on"}</p></div>
          <button type="button" role="switch" aria-label={title} aria-checked={k ? n[k] : true} disabled={k === null} className="switch"
            onClick={() => k && updateStore((s) => ({ ...s, notifications: { ...s.notifications, [k]: !s.notifications[k] } }))} />
        </div>
      ))}
    </div>
  );
}

function Payments({ notify }: { notify: (m: string) => void }) {
  const [store] = useStore();
  const [edit, setEdit] = useState<Method | "new" | null>(null);
  const tx = [...store.stays].sort((a, b) => b.checkIn.localeCompare(a.checkIn));
  const status = (s: Stay) => (s.status === "cancelled" ? ["Cancelled", "red"] : s.status === "pending" ? ["Pending", "yellow"] : ["Paid", "grey"]);
  return (
    <>
      <h2 className="ac-h2 first">Transactions</h2>
      <div className="ac-card list">
        {tx.map((s) => (
          <div className="item" key={s.id}>
            <div><b>{s.name}</b><p className="muted">{formatDate(s.checkIn)} • {s.method}</p></div>
            <div className="tx"><span>{s.status === "cancelled" ? "-" : money(total(s))}</span><span className={`badge-s ${status(s)[1]}`}>{status(s)[0]}</span>
              {s.status === "confirmed" && <button type="button" className="link plain" onClick={() => download(`demo-receipt-${s.id}.txt`, receiptText(s))}>Receipt</button>}</div>
          </div>
        ))}
      </div>
      <h2 className="ac-h2">Payment methods</h2>
      <div className="ac-card list">
        {store.methods.map((m) => (
          <div className="item" key={m.id}><div><b>{m.title}{m.kind === "mpesa" && ` • ${m.detail}`}</b><p className="muted">{m.kind === "mpesa" ? (m.isDefault ? "Default" : "Mobile money") : m.detail}{m.kind === "card" && m.isDefault ? " • Default" : ""}</p></div>
            <button type="button" className="link plain" onClick={() => setEdit(m)}>Edit</button></div>
        ))}
        <div className="end"><button type="button" className="pill" onClick={() => setEdit("new")}>Add payment method</button></div>
      </div>
      {edit && <MethodDialog m={edit} onClose={() => setEdit(null)} notify={notify} />}
    </>
  );
}

function MethodDialog({ m, onClose, notify }: { m: Method | "new"; onClose: () => void; notify: (s: string) => void }) {
  const [dial, setDial] = useState("+255"); const [phone, setPhone] = useState(""); const [err, setErr] = useState("");
  if (m === "new") {
    return (
      <Sheet label="Add payment method" onClose={onClose}>
        <form noValidate onSubmit={(e) => {
          e.preventDefault();
          if (!validPhone(phone)) return setErr("Enter a valid M-Pesa number");
          const digits = phone.replace(/\D/g, "");
          updateStore((s) => ({ ...s, methods: [...s.methods, { id: `m${Date.now()}`, kind: "mpesa", title: "M-Pesa", detail: `${dial} **** ${digits.slice(-3)}`, isDefault: s.methods.length === 0 }] }));
          onClose(); notify("Payment method added");
        }}>
          <div className="a-head"><h2>Add M-Pesa</h2><button type="button" className="a-x" aria-label="Close" onClick={onClose}>✕</button></div>
          <PhoneField label="M-Pesa phone number" dialCode={dial} phone={phone} error={err} onDialCode={setDial} onPhone={setPhone} />
          <p className="muted small">Cards are added securely when you book.</p>
          <button className="primary">Add</button>
        </form>
      </Sheet>
    );
  }
  const only = (fn: (ms: Method[]) => Method[]) => updateStore((s) => ({ ...s, methods: fn(s.methods) }));
  return (
    <Sheet label="Edit payment method" onClose={onClose}>
      <div className="cd">
        <div className="a-head"><h2>{m.title}</h2><button type="button" className="a-x" aria-label="Close" onClick={onClose}>✕</button></div>
        <p className="muted">{m.detail}</p>
        {!m.isDefault && <button type="button" className="primary" onClick={() => { only((ms) => ms.map((x) => ({ ...x, isDefault: x.id === m.id }))); onClose(); notify("Default payment method updated"); }}>Make default</button>}
        <button type="button" className="coral" onClick={() => { only((ms) => { const r = ms.filter((x) => x.id !== m.id); if (m.isDefault && r[0]) r[0].isDefault = true; return r; }); onClose(); notify("Payment method removed"); }}>Remove</button>
      </div>
    </Sheet>
  );
}

function Help() {
  const faq: [string, string][] = [
    ["How do I change my dates?", "Open the booking under My Bookings and choose Change dates. The host reviews the request and your current dates stay until they approve."],
    ["When am I charged?", "You are not charged until the host confirms your booking request."],
    ["How do I cancel?", "Open the booking and choose Cancel booking. Free cancellation applies until 7 days before check-in."],
  ];
  return (
    <div className="ac-card list">
      {faq.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p className="muted">{a}</p></details>)}
      <div className="item"><div><b>Still need help?</b><p className="muted">info@seezenji.com • + 901 324 565 898</p></div></div>
    </div>
  );
}
