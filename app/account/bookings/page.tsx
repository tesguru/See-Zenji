"use client";
import { useState } from "react";
import Link from "next/link";
import { StayCard } from "@/components/account/StayCard";
import { group, useStore } from "@/lib/account";

const TABS = [["upcoming", "Upcoming"], ["past", "Past"], ["cancelled", "Cancelled"]] as const;

export default function Bookings() {
  const [store] = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("upcoming");
  const sorted = [...store.stays].sort((a, b) => b.checkIn.localeCompare(a.checkIn));
  const list = sorted.filter((s) => group(s) === tab);
  return (
    <>
      <h1 className="ac-h">My Bookings</h1>
      <div className="ac-tabs pills" role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {label} ({sorted.filter((s) => group(s) === id).length})
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="ac-empty"><p>Nothing here yet.</p>{tab === "upcoming" && <Link href="/search" className="primary inline">Browse villas</Link>}</div>
      ) : (
        <div className="ac-list-stack">{list.map((s) => <StayCard key={s.id} stay={s} />)}</div>
      )}
    </>
  );
}
