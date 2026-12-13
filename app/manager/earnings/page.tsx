"use client";
import { useState } from "react";
import { Wallet } from "lucide-react";
import { PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { money, shortDate } from "@/lib/manager";

const PER_PAGE = 8;

export default function Earnings() {
  const { state } = useManager();
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const paid = state.transactions.filter((t) => t.status === "paid");
  const pending = state.transactions.filter((t) => t.status === "pending");
  const refunded = state.transactions.filter((t) => t.status === "refunded" || t.status === "failed");
  const month = "2026-12";
  const monthTotal = paid.filter((t) => t.date.startsWith(month)).reduce((sum, t) => sum + t.amount, 0);

  const rows = state.transactions
    .filter((t) => status === "all" || t.status === status)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const pageCount = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PER_PAGE;
  const visible = rows.slice(start, start + PER_PAGE);

  const guestOf = (txId: string) => {
    const tx = state.transactions.find((t) => t.id === txId);
    const booking = state.bookings.find((b) => b.id === tx?.bookingId);
    return { booking, name: booking?.guest ?? "—" };
  };

  return (
    <>
      <PageIntro
        title="Payments & earnings"
        description="Money from your bookings, payouts and every transaction."
      />

      <section className="pm-stats">
        <div className="pm-stat">
          <span className="label">Total earnings</span>
          <b>{money(paid.reduce((sum, t) => sum + t.amount, 0))}</b>
          <small>All paid bookings</small>
        </div>
        <div className="pm-stat">
          <span className="label">Pending payouts</span>
          <b>{money(pending.reduce((sum, t) => sum + t.amount, 0))}</b>
          <small className="warn">{pending.length} payments not settled</small>
        </div>
        <div className="pm-stat">
          <span className="label">Completed payouts</span>
          <b>{money(paid.reduce((sum, t) => sum + t.amount, 0))}</b>
          <small>{paid.length} payouts settled</small>
        </div>
        <div className="pm-stat">
          <span className="label">December earnings</span>
          <b>{money(monthTotal)}</b>
          <small>Paid in this month</small>
        </div>
      </section>

      <div className="pm-cols">
        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Next payout</h2>
            <span className={`pm-chip pending`}>Scheduled</span>
          </div>
          <div className="pm-panel-pad">
            <div className="pm-plan">
              <div className="item"><span>Payout date</span><b style={{ fontSize: "1rem" }}>15 Dec 2026</b></div>
              <div className="item"><span>Amount</span><b style={{ fontSize: "1rem" }}>{money(pending.reduce((sum, t) => sum + t.amount, 0))}</b></div>
              <div className="item"><span>Method</span><b style={{ fontSize: "1rem" }}>Bank transfer</b></div>
            </div>
            <p className="pm-hint" style={{ marginTop: 12 }}>
              Payouts go out every second week after a guest checks in. Refunds and failed
              payments are removed before the payout.
            </p>
          </div>
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Adjustments</h2>
            <p>This month</p>
          </div>
          <div className="pm-panel-pad">
            <div className="pm-inline">
              <span className="txt">
                <b>Refunds and failed payments</b>
                <p>{refunded.length} transactions</p>
              </span>
              <b>{money(refunded.reduce((sum, t) => sum + t.amount, 0))}</b>
            </div>
            <div className="pm-inline">
              <span className="txt">
                <b>Service fee</b>
                <p>15% of paid bookings, already removed</p>
              </span>
              <b>{money(Math.round(paid.reduce((sum, t) => sum + t.amount, 0) * 0.15))}</b>
            </div>
            <div className="pm-inline">
              <span className="txt">
                <b>Net earnings</b>
                <p>After the service fee</p>
              </span>
              <b>{money(Math.round(paid.reduce((sum, t) => sum + t.amount, 0) * 0.85))}</b>
            </div>
          </div>
        </section>
      </div>

      <section className="pm-panel">
        <div className="pm-panel-head">
          <h2>Booking payment history</h2>
          <div className="pm-tabs" style={{ marginLeft: "auto" }}>
            {["all", "paid", "pending", "refunded", "failed"].map((item) => (
              <button
                key={item}
                type="button"
                aria-selected={status === item}
                onClick={() => {
                  setStatus(item);
                  setPage(1);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="pm-hint" style={{ padding: "30px 22px", textAlign: "center" }}>
            No transactions with this status.
          </p>
        ) : (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Booking</th>
                  <th>Guest</th>
                  <th>Date</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((tx) => {
                  const { booking, name } = guestOf(tx.id);
                  return (
                    <tr key={tx.id}>
                      <td className="id">{tx.id}</td>
                      <td className="id">{tx.bookingId}</td>
                      <td>
                        <b className="b">{name}</b>
                        <br />
                        <span className="sub">{booking?.email ?? ""}</span>
                      </td>
                      <td>{shortDate(tx.date)}</td>
                      <td>{tx.method}</td>
                      <td className="num">{money(tx.amount)}</td>
                      <td><span className={`pm-chip ${tx.status}`}>{tx.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="pm-pager">
          <p>
            Showing <b>{rows.length === 0 ? 0 : start + 1}–{Math.min(start + PER_PAGE, rows.length)}</b> of{" "}
            <b>{rows.length}</b> transactions
          </p>
          <div className="pm-pages">
            <button type="button" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)}>←</button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === current ? "page" : undefined}
                aria-label={`Page ${n}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={current === pageCount} onClick={() => setPage(current + 1)}>→</button>
          </div>
        </div>
      </section>

      <p className="pm-hint">
        <Wallet size={13} aria-hidden="true" style={{ display: "inline", verticalAlign: -2 }} />{" "}
        These are mock figures. Connect the payment backend to show live payouts.
      </p>
    </>
  );
}
