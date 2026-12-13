"use client";
import { useState } from "react";
import Link from "next/link";
import { ADMIN_EMAIL, ADMIN_PASSWORD, AdminSession, signInAdmin } from "@/lib/admin-auth";
import "./admin.css";

export function AdminLogin({ onDone }: { onDone: (session: AdminSession) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const session = signInAdmin(email, password);
    setBusy(false);
    if (!session) {
      setError("Email or password is not correct.");
      return;
    }
    setError("");
    onDone(session);
  }

  return (
    <div className="ad ad-login">
      <div className="ad-login-card">
        <div className="ad-login-brand">See<em>Zenji</em></div>
        <span className="ad-login-tag">Admin</span>
        <h1>Sign in to admin</h1>
        <p className="lead">Manage bookings, villas and properties.</p>

        <form className="ad-form" onSubmit={submit} noValidate>
          <label className="ad-field">
            Email address
            <input
              type="email"
              autoComplete="username"
              placeholder="admin@seezenji.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="ad-field">
            Password
            <input
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <p className="ad-error" role="alert">{error}</p>}
          <button type="submit" className="ad-submit" disabled={busy}>
            {busy ? "Checking…" : "Sign in"}
          </button>
        </form>

        <p className="ad-demo">
          Demo login: <code>{ADMIN_EMAIL}</code> with password <code>{ADMIN_PASSWORD}</code>.
        </p>
        <Link href="/" className="ad-back">← Back to SeeZenji</Link>
      </div>
    </div>
  );
}
