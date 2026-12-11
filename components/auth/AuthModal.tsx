"use client";
import { useEffect, useId, useRef, useState } from "react";
import { DEMO_CODE, checkPassword, lookup, maskEmail, nameFromEmail, savePassword, validEmail } from "@/lib/auth";
import { Sheet } from "./Sheet";

type Step = "start" | "password" | "code" | "signin" | "reset" | "verify" | "setpw";
type Purpose = "login" | "verify" | "reset";

export function PasswordField({ label, value, onChange, error, autoComplete }: {
  label: string; value: string; onChange: (v: string) => void; error?: string; autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  const id = useId();
  return (
    <div className={`field ${error ? "invalid" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="a-pw">
        <input id={id} type={show ? "text" : "password"} autoComplete={autoComplete} placeholder="••••••••" value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      </div>
      {error && <small role="alert">{error}</small>}
    </div>
  );
}

function CodeInput({ value, onChange, bad }: { value: string; onChange: (v: string) => void; bad: boolean }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => { refs.current[0]?.focus(); }, []);
  const go = (i: number) => refs.current[Math.max(0, Math.min(5, i))]?.focus();
  return (
    <div className={`a-code ${bad ? "bad" : ""}`} role="group" aria-label="6-digit verification code">
      {Array.from({ length: 6 }, (_, i) => (
        <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1}`} maxLength={6} value={value[i] ?? ""}
          onFocus={() => value.length < i && go(value.length)}
          onChange={(e) => {
            const d = e.target.value.replace(/\D/g, "");
            if (!d) return onChange(value.slice(0, i) + value.slice(i + 1));
            onChange((value.slice(0, i) + d + value.slice(i + d.length)).slice(0, 6));
            go(i + d.length);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[i] && i > 0) { e.preventDefault(); onChange(value.slice(0, i - 1) + value.slice(i)); go(i - 1); }
          }} />
      ))}
    </div>
  );
}

export function AuthModal({ initial, onClose, onDone }: {
  initial: Step; onClose: () => void; onDone: (email: string, message?: string) => void;
}) {
  const [stack, setStack] = useState<Step[]>([initial]);
  const step = stack[stack.length - 1];
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [code, setCode] = useState("");
  const [purpose, setPurpose] = useState<Purpose>("verify");
  const [name, setName] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const push = (s: Step) => { setErr({}); setNote(""); setStack((st) => [...st, s]); };
  const back = () => { setErr({}); setNote(""); setPw(""); setCode(""); setStack((st) => st.slice(0, -1)); };
  const fail = (k: string, m: string) => { setErr({ [k]: m }); setBusy(false); };
  const sendCode = (p: Purpose) => { setPurpose(p); setCode(""); push(p === "login" ? "code" : "verify"); };

  async function start(e: React.FormEvent) {
    e.preventDefault();
    if (!validEmail(email)) return fail("email", "Enter a valid email");
    setBusy(true);
    const rec = await lookup(email);
    setBusy(false);
    setName(rec?.name ?? nameFromEmail(email));
    if (!rec) sendCode("verify");
    else if (rec.hash) push("password");
    else sendCode("login");
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (!pw) return fail("pw", "Enter your password");
    setBusy(true);
    if (!(await checkPassword(email, pw))) return fail("pw", "Email or password is incorrect");
    onDone(email);
  }

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!validEmail(email)) return fail("email", "Enter a valid email");
    return login(e);
  }

  async function reset(e: React.FormEvent) {
    e.preventDefault();
    if (!validEmail(email)) return fail("email", "Enter a valid email");
    sendCode("reset");
  }

  function verify(e: React.FormEvent) {
    e.preventDefault();
    if (code.length < 6) return fail("code", "Enter the 6-digit code");
    if (code !== DEMO_CODE) return fail("code", "That code isn’t right. Try again.");
    if (purpose === "login") return onDone(email);
    setPw(""); setPw2(""); push("setpw");
  }

  async function setPassword(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return fail("pw", "Use at least 8 characters");
    if (pw !== pw2) return fail("pw2", "Passwords don’t match");
    setBusy(true);
    await savePassword(email, pw);
    onDone(email, purpose === "reset" ? "Your password has been changed" : "Your email has been verified successfully!");
  }

  const Back = <button type="button" className="a-back" aria-label="Back" onClick={back}>←</button>;
  const Email = (autoFocus = false) => (
    <label className={`field ${err.email ? "invalid" : ""}`}>
      <span>Email{step === "start" ? " address" : ""}</span>
      <input type="email" autoComplete="email" autoFocus={autoFocus} placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      {err.email && <small role="alert">{err.email}</small>}
    </label>
  );
  const Go = (label: string) => <button className="primary" disabled={busy}>{busy ? "Please wait…" : label}</button>;

  return (
    <Sheet label="Account" onClose={onClose}>
      {step === "start" && (
        <form onSubmit={start} noValidate>
          <div className="a-head"><h2>Sign in or create an account</h2><button type="button" className="a-x" aria-label="Close" onClick={onClose}>✕</button></div>
          <p className="a-muted">Continue with</p>
          <div className="a-social">
            <button type="button" onClick={() => setNote("Google sign-in isn’t connected yet. Use your email.")}><b className="g">G</b> Google</button>
            <button type="button" onClick={() => setNote("Apple sign-in isn’t connected yet. Use your email.")}><b></b> Apple</button>
          </div>
          {note && <p className="a-note" role="status">{note}</p>}
          <div className="a-or"><span>or</span></div>
          {Email(true)}
          {Go("Continue")}
        </form>
      )}

      {step === "password" && (
        <form onSubmit={login} noValidate>
          {Back}
          <div className="a-avatar" aria-hidden>{name[0]}</div>
          <h2 className="a-title">Welcome back, {name}</h2>
          <p className="a-sub">Enter your password to log in</p>
          <PasswordField label="Password" value={pw} onChange={setPw} error={err.pw} autoComplete="current-password" />
          {Go("Log in")}
          <p className="a-links"><button type="button" className="link" onClick={() => push("reset")}>Forgot password?</button>
            <button type="button" className="link" onClick={() => sendCode("login")}>Email me a code instead</button></p>
        </form>
      )}

      {step === "code" && (
        <form onSubmit={verify} noValidate>
          {Back}
          <div className="a-avatar" aria-hidden>{name[0]}</div>
          <h2 className="a-title">Welcome back, {name}</h2>
          <p className="a-sub">We just sent a verification code to {maskEmail(email)}</p>
          <CodeInput value={code} onChange={setCode} bad={!!err.code} />
          {err.code && <p className="error center" role="alert">{err.code}</p>}
          <Resend onResend={() => { setCode(""); setNote("We sent a new code."); }} note={note} />
          {Go("Log in")}
          <p className="a-links"><button type="button" className="link" onClick={() => { setStack(["start"]); setCode(""); setEmail(""); }}>Use a different email</button></p>
        </form>
      )}

      {step === "verify" && (
        <form onSubmit={verify} noValidate>
          {Back}
          <h2 className="a-title">Verify your email</h2>
          <p className="a-sub">We just sent a verification code to {email.trim()}</p>
          <CodeInput value={code} onChange={setCode} bad={!!err.code} />
          {err.code && <p className="error center" role="alert">{err.code}</p>}
          <Resend onResend={() => { setCode(""); setNote("We sent a new code."); }} note={note} />
          {Go("Verify email")}
        </form>
      )}

      {step === "signin" && (
        <form onSubmit={signIn} noValidate>
          {Back}
          <h2 className="a-title">Sign in to your account</h2>
          {Email(true)}
          <PasswordField label="Password" value={pw} onChange={setPw} error={err.pw} autoComplete="current-password" />
          <p className="a-right"><button type="button" className="link" onClick={() => push("reset")}>Forgot password?</button></p>
          {Go("Sign in")}
        </form>
      )}

      {step === "reset" && (
        <form onSubmit={reset} noValidate>
          {Back}
          <h2 className="a-title">Reset your password</h2>
          <p className="a-sub">Enter your email address to change your password</p>
          {Email(true)}
          {Go("Continue")}
        </form>
      )}

      {step === "setpw" && (
        <form onSubmit={setPassword} noValidate>
          {Back}
          <h2 className="a-title">Set your password</h2>
          <PasswordField label="Password" value={pw} onChange={setPw} error={err.pw} autoComplete="new-password" />
          <PasswordField label="Re-enter password" value={pw2} onChange={setPw2} error={err.pw2} autoComplete="new-password" />
          {Go(purpose === "reset" ? "Change password" : "Create account")}
        </form>
      )}

      {(step === "code" || step === "verify") && (
        <p className="a-demo">Demo only: no email is sent. Use code <b>{DEMO_CODE}</b>.</p>
      )}
    </Sheet>
  );
}

function Resend({ onResend, note }: { onResend: () => void; note: string }) {
  return (
    <p className="a-resend" aria-live="polite">
      {note || <>Didn’t get a code? <button type="button" className="link" onClick={onResend}>Resend</button></>}
    </p>
  );
}
