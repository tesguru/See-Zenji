"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import {
  DEMO_ACCOUNT,
  ManagerSession,
  registerManager,
  resetManagerPassword,
  signInManager,
} from "@/lib/manager-auth";
import "./manager.css";

type Tab = "login" | "register" | "reset";

export function ManagerAuth({ onDone }: { onDone: (session: ManagerSession) => void }) {
  const [tab, setTab] = useState<Tab>("login");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  function changeTab(next: Tab) {
    setTab(next);
    setError("");
    setDone("");
    setPassword("");
    setConfirm("");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setDone("");

    if (tab === "reset") {
      if (password.length < 8) return setError("Use at least 8 characters for the new password.");
      if (password !== confirm) return setError("The two passwords do not match.");
      setBusy(true);
      const result = resetManagerPassword(email, password);
      setBusy(false);
      if (!result.ok) return setError(result.error ?? "Could not reset the password.");
      setDone("Password changed. You can log in with the new password.");
      setPassword("");
      setConfirm("");
      return;
    }

    if (tab === "register") {
      if (!name.trim() || !company.trim() || !email.trim()) {
        return setError("Add your name, company name and email address.");
      }
      if (password.length < 8) return setError("Use at least 8 characters for the password.");
      if (password !== confirm) return setError("The two passwords do not match.");
      setBusy(true);
      const result = registerManager({ name, email, company, phone, password });
      setBusy(false);
      if (result.error) return setError(result.error);
      if (result.session) onDone(result.session);
      return;
    }

    setBusy(true);
    const session = signInManager(email, password);
    setBusy(false);
    if (!session) return setError("Email or password is not correct.");
    onDone(session);
  }

  return (
    <div className="pm-auth">
      <div className="pm-auth-hero">
        <div>
          <div className="brand">See<em>Zenji</em></div>
          <div className="tag">Property manager dashboard</div>
        </div>
        <h1>Run every property from one place.</h1>
        <p>
          Connect your PMS or add listings by hand. Manage prices, availability and bookings,
          then follow your earnings.
        </p>
        <ul>
          {[
            "One account for many properties",
            "Guesty, Hostaway and Lodgify sync",
            "Bookings, calendar and payouts in one view",
            "Approval status on every listing",
          ].map((item) => (
            <li key={item}>
              <Check size={15} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="pm-auth-side">
        <div className="pm-auth-card">
          <h2>
            {tab === "login" ? "Welcome back" : tab === "register" ? "Create your account" : "Reset password"}
          </h2>
          <p>
            {tab === "login"
              ? "Log in to manage your properties and bookings."
              : tab === "register"
                ? "Register your company. You can add your properties next."
                : "Enter your email and choose a new password."}
          </p>

          <div className="pm-auth-tabs" role="tablist" aria-label="Account options">
            <button type="button" role="tab" aria-selected={tab === "login"} onClick={() => changeTab("login")}>
              Log in
            </button>
            <button type="button" role="tab" aria-selected={tab === "register"} onClick={() => changeTab("register")}>
              Register
            </button>
            <button type="button" role="tab" aria-selected={tab === "reset"} onClick={() => changeTab("reset")}>
              Reset
            </button>
          </div>

          <form className="pm-form" onSubmit={submit} noValidate>
            {tab === "register" && (
              <>
                <label className="pm-field">
                  Your name
                  <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Salma Abdalla" required />
                </label>
                <label className="pm-field">
                  Company name
                  <input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" placeholder="Zanzibar Collection Ltd" required />
                </label>
                <label className="pm-field">
                  Phone
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+255 777 100 200" />
                </label>
              </>
            )}

            <label className="pm-field">
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                placeholder="manager@seezenji.com"
                required
              />
            </label>

            <label className="pm-field">
              {tab === "reset" ? "New password" : "Password"}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={tab === "login" ? "current-password" : "new-password"}
                placeholder="At least 8 characters"
                required
              />
            </label>

            {tab !== "login" && (
              <label className="pm-field">
                Confirm password
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Type it again"
                  required
                />
              </label>
            )}

            {error && <p className="pm-error" role="alert">{error}</p>}
            {done && <p className="pm-ok" role="status">{done}</p>}

            <button type="submit" className="pm-btn primary" disabled={busy} style={{ height: 46, justifyContent: "center" }}>
              <ShieldCheck size={16} aria-hidden="true" />
              {busy
                ? "Please wait…"
                : tab === "login"
                  ? "Log in"
                  : tab === "register"
                    ? "Create account"
                    : "Set new password"}
            </button>
          </form>

          {tab === "login" && (
            <p className="pm-auth-demo">
              Demo: <code>{DEMO_ACCOUNT.email}</code> · password <code>{DEMO_ACCOUNT.password}</code>
            </p>
          )}

          <div className="pm-auth-foot">
            <Link href="/">← Back to SeeZenji</Link>
            <Link href="/admin">Admin console</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
