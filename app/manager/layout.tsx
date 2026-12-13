"use client";
import { useEffect, useState } from "react";
import { ManagerSession, readManager } from "@/lib/manager-auth";
import { ManagerAuth } from "@/components/manager/ManagerAuth";
import { ManagerProvider } from "@/components/manager/ManagerProvider";
import { ManagerShell } from "@/components/manager/ManagerShell";

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<ManagerSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(readManager());
    setReady(true);
  }, []);

  if (!ready) return null;
  if (!session) return <ManagerAuth onDone={setSession} />;

  return (
    <ManagerProvider email={session.email}>
      <ManagerShell session={session} onSignOut={() => setSession(null)}>
        {children}
      </ManagerShell>
    </ManagerProvider>
  );
}
