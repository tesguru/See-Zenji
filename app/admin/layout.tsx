"use client";
import { useEffect, useState } from "react";
import { AdminSession, readAdmin } from "@/lib/admin-auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(readAdmin());
    setReady(true);
  }, []);

  if (!ready) return null;
  if (!session) return <AdminLogin onDone={setSession} />;

  return (
    <AdminShell session={session} onSignOut={() => setSession(null)}>
      {children}
    </AdminShell>
  );
}
