"use client";
import { useState } from "react";
import Link from "next/link";
import { Bell, CalendarCheck, CheckCheck, CircleAlert, ShieldCheck, Wallet } from "lucide-react";
import { EmptyState, PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { shortTime } from "@/lib/manager";

const LABELS: Record<string, string> = {
  booking: "Booking",
  cancellation: "Cancellation",
  approval: "Property review",
  sync: "PMS sync",
  payment: "Payment",
  system: "Platform",
};

export default function Notifications() {
  const { state, markRead, markAllRead, notify } = useManager();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const list = [...state.notifications]
    .sort((a, b) => b.at.localeCompare(a.at))
    .filter((n) => filter === "all" || !n.read);
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <>
      <PageIntro title="Notifications" description="Bookings, reviews, sync problems and payouts.">
        <button
          type="button"
          className="pm-btn"
          disabled={unread === 0}
          onClick={() => {
            markAllRead();
            notify("All notifications marked as read.");
          }}
        >
          <CheckCheck size={15} aria-hidden="true" /> Mark all read
        </button>
      </PageIntro>

      <div className="pm-tabs" role="tablist" aria-label="Notification filter">
        <button type="button" role="tab" aria-selected={filter === "all"} onClick={() => setFilter("all")}>
          All ({state.notifications.length})
        </button>
        <button type="button" role="tab" aria-selected={filter === "unread"} onClick={() => setFilter("unread")}>
          Unread ({unread})
        </button>
      </div>

      <section className="pm-panel">
        {list.length === 0 ? (
          <EmptyState
            icon={<Bell size={20} />}
            title="Nothing new"
            text="You have read every notification. New bookings and sync results appear here."
          />
        ) : (
          <div className="pm-list">
            {list.map((item) => (
              <div key={item.id} className={`pm-list-item${item.read ? "" : " unread"}`}>
                <span
                  className={`icon ${item.type === "sync" || item.type === "cancellation" ? "warn" : item.type === "approval" ? "info" : ""}`}
                  aria-hidden="true"
                >
                  {item.type === "payment" ? <Wallet size={15} /> : item.type === "booking" ? <CalendarCheck size={15} /> : item.type === "sync" ? <CircleAlert size={15} /> : item.type === "approval" ? <ShieldCheck size={15} /> : <Bell size={15} />}
                </span>
                <div>
                  <b>{item.title}</b>
                  <p>{LABELS[item.type]} · {item.body}</p>
                  {!item.read && (
                    <button
                      type="button"
                      className="pm-link"
                      style={{ border: 0, background: "none", padding: 0, marginTop: 4 }}
                      onClick={() => markRead(item.id)}
                    >
                      Mark as read
                    </button>
                  )}
                </div>
                <time dateTime={item.at}>{shortTime(item.at)}</time>
              </div>
            ))}
          </div>
        )}
      </section>

      <p className="pm-hint">
        Choose which notices you get in <Link href="/manager/settings" className="pm-link">Settings → Notifications</Link>.
      </p>
    </>
  );
}
