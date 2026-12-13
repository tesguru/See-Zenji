"use client";
import { PMS_CONNECTIONS } from "@/lib/admin";
import { PMS_PROVIDERS, shortTime } from "@/lib/manager";

const connections = PMS_CONNECTIONS;
const connected = connections.filter((c) => c.status === "connected");
const failing = connections.filter((c) => c.syncStatus === "failed");
const properties = connected.reduce((sum, c) => sum + c.properties, 0);

const SYNC_LABEL = {
  synced: "Synced",
  failed: "Sync failed",
  syncing: "Syncing",
  idle: "Not synced",
} as const;

export default function AdminIntegrations() {
  return (
    <>
      <div className="ad-intro">
        <h1>PMS integrations</h1>
        <p>
          {PMS_PROVIDERS.length} PMS providers · {connected.length} connected accounts · {properties} properties synced.
        </p>
      </div>

      <section className="ad-stats" aria-label="PMS totals">
        <div className="ad-stat">
          <span className="label">PMS providers</span>
          <b>{PMS_PROVIDERS.length}</b>
          <small>{PMS_PROVIDERS.filter((p) => p.capability === "full").length} full API · {PMS_PROVIDERS.filter((p) => p.capability === "partial").length} partial API</small>
        </div>
        <div className="ad-stat">
          <span className="label">Connected accounts</span>
          <b>{connected.length}</b>
          <small>{connections.length} accounts in total</small>
        </div>
        <div className="ad-stat">
          <span className="label">Synced properties</span>
          <b>{properties}</b>
          <small>Across all connected accounts</small>
        </div>
        <div className="ad-stat">
          <span className="label">Sync problems</span>
          <b>{failing.length}</b>
          <small>{failing.length === 1 ? "Account needs a check" : "Accounts need a check"}</small>
        </div>
      </section>

      <section className="ad-section" aria-labelledby="providers-heading">
        <div className="ad-section-head">
          <h2 id="providers-heading">Providers</h2>
          <p>Every provider that managers can connect.</p>
        </div>
        <div className="ad-pms">
          {PMS_PROVIDERS.map((provider) => {
            const rows = connections.filter((c) => c.providerId === provider.id);
            const live = rows.filter((c) => c.status === "connected");
            const count = live.reduce((sum, c) => sum + c.properties, 0);
            return (
              <article key={provider.id} className="ad-pms-card">
                <div className="ad-pms-head">
                  <h3>{provider.name}</h3>
                  <span className={`ad-chip ${provider.capability === "full" ? "confirmed" : "pending"}`}>
                    {provider.capability === "full" ? "Full API" : "Partial API"}
                  </span>
                </div>
                <p className="ad-pms-note">{provider.note}</p>
                <div className="ad-pms-meta">
                  <span><b>{live.length}</b> connected</span>
                  <span><b>{count}</b> properties</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ad-section" aria-labelledby="connections-heading">
        <div className="ad-section-head">
          <h2 id="connections-heading">Connected accounts</h2>
          <p>All manager accounts on each provider.</p>
        </div>
        <div className="ad-panel ad-scroll">
          <table className="ad-table">
            <thead>
              <tr>
                <th>Provider</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Properties</th>
                <th>Bookings</th>
                <th>Status</th>
                <th>Last sync</th>
              </tr>
            </thead>
            <tbody>
              {connections.map((row) => {
                const provider = PMS_PROVIDERS.find((p) => p.id === row.providerId);
                return (
                  <tr key={row.id}>
                    <td><b>{provider?.name ?? row.providerId}</b></td>
                    <td className="guest">
                      <b>{row.company}</b>
                      <span>Since {row.addedAt}</span>
                    </td>
                    <td className="sub">{row.contact}</td>
                    <td className="num">{row.properties}</td>
                    <td className="num">{row.bookings}</td>
                    <td>
                      <span className={`ad-chip ${row.status}`}>{row.status}</span>
                    </td>
                    <td className="sub">
                      <span className={`ad-chip ${row.syncStatus === "synced" ? "confirmed" : row.syncStatus === "failed" ? "cancelled" : "draft"}`}>
                        {SYNC_LABEL[row.syncStatus]}
                      </span>
                      <div>{row.lastSync ? shortTime(row.lastSync) : "Never"}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
