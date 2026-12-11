"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Session, endSession, readSession, startSession } from "@/lib/auth";
import { AuthModal } from "./AuthModal";
import "./auth.css";

type Mode = "start" | "signin";
type Ctx = { user: Session | null; ready: boolean; open: (mode?: Mode) => void; signOut: () => void; refresh: () => void; notify: (message: string) => void };
const AuthContext = createContext<Ctx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Session | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => { setUser(readSession()); setReady(true); }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const open = useCallback((m: Mode = "start") => setMode(m), []);
  const signOut = () => { endSession(); setUser(null); setToast("You’ve been logged out"); if (location.pathname.startsWith("/account")) location.assign("/search"); };

  return (
    <AuthContext.Provider value={{ user, ready, open, signOut, refresh: () => setUser(readSession()), notify: setToast }}>
      {children}
      {mode && (
        <AuthModal initial={mode} onClose={() => setMode(null)}
          onDone={async (email, message) => { setUser(await startSession(email)); setMode(null); setToast(message ?? "You’re logged in"); }} />
      )}
      {toast && <div className="a-toast" role="status"><i aria-hidden>✓</i>{toast}</div>}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
