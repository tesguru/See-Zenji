"use client";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { StayCard } from "@/components/account/StayCard";
import { group, useStore } from "@/lib/account";

export default function AccountHome() {
  const { user } = useAuth();
  const [store] = useStore();
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const upcoming = store.stays.filter((s) => group(s) === "upcoming").sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  return (
    <>
      <p className="ac-hello">{hello}, <b>{user?.name}</b> 👋</p>
      <h1 className="ac-h">Your upcoming stays</h1>
      {upcoming.length === 0 ? (
        <div className="ac-empty"><p>No upcoming stays yet.</p><Link href="/search" className="primary inline">Browse villas</Link></div>
      ) : (
        <div className="ac-list-stack">{upcoming.map((s) => <StayCard key={s.id} stay={s} />)}</div>
      )}
    </>
  );
}
