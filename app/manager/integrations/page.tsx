"use client";
import { useState } from "react";
import { PlugZap, RefreshCw, Send, ShieldCheck, Unplug } from "lucide-react";
import { PageIntro } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { PMS_PROVIDERS, shortTime } from "@/lib/manager";

export default function Integrations() {
  const {
    state,
    connectPms,
    disconnectPms,
    syncPms,
    importPms,
    requestIntegration,
    notify,
  } = useManager();

  const [provider, setProvider] = useState("");
  const [note, setNote] = useState("");

  return (
    <>
      <PageIntro
        title="PMS integration"
        description="Connect the property system you already use. Connections belong to your company account."
      />

      <div className="pm-note">
        <ShieldCheck size={15} aria-hidden="true" style={{ display: "inline", marginRight: 7, verticalAlign: -2 }} />
        Each provider gives a different level of API access. Full access syncs listings, prices,
        availability and bookings. Partial access imports listings only, so you complete the rest.
      </div>

      <section className="pm-providers">
        {PMS_PROVIDERS.map((item) => {
          const connection = state.pms.find((c) => c.providerId === item.id);
          const connected = connection?.status === "connected";
          const syncing = connection?.syncStatus === "syncing";
          const imported = state.properties.filter((p) => p.pmsProvider === item.id).length;

          return (
            <article key={item.id} className="pm-provider">
              <div>
                <div className="top">
                  <span className="mark" aria-hidden="true">{item.name[0]}</span>
                  <h3>{item.name}</h3>
                  <span className={`pm-chip ${item.capability === "full" ? "published" : "pending"}`}>
                    {item.capability === "full" ? "Full API" : "Partial API"}
                  </span>
                  <span className={`pm-chip ${connected ? "connected" : "draft"}`}>
                    {connected ? "Connected" : "Not connected"}
                  </span>
                </div>
                <p>{item.note}</p>
                <div className="meta">
                  <span>Sync: <b>{connected ? connection?.syncStatus : "—"}</b></span>
                  <span>Last sync: <b>{connection?.lastSync ? shortTime(connection.lastSync) : "Never"}</b></span>
                  <span>Imported listings: <b>{imported}</b></span>
                </div>
              </div>
              <div className="actions">
                {!connected ? (
                  <button
                    type="button"
                    className="pm-btn primary small"
                    onClick={() => {
                      connectPms(item.id);
                      notify(`${item.name} connected. You can import listings now.`);
                    }}
                  >
                    <PlugZap size={14} aria-hidden="true" /> Connect
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="pm-btn small"
                      disabled={syncing}
                      onClick={() => {
                        syncPms(item.id);
                        notify(`Syncing ${item.name}…`);
                      }}
                    >
                      <RefreshCw size={14} aria-hidden="true" /> {syncing ? "Syncing…" : "Sync now"}
                    </button>
                    <button
                      type="button"
                      className="pm-btn small"
                      onClick={() => {
                        const out = importPms(item.id);
                        notify(
                          out.imported > 0
                            ? `${out.imported} properties imported.${out.skipped > 0 ? ` ${out.skipped} duplicate${out.skipped === 1 ? "" : "s"} skipped.` : ""}`
                            : "No new listings. Duplicates were not created.",
                        );
                      }}
                    >
                      Import properties
                    </button>
                    <button
                      type="button"
                      className="pm-btn small danger"
                      onClick={() => {
                        disconnectPms(item.id);
                        notify(`${item.name} disconnected.`);
                      }}
                    >
                      <Unplug size={14} aria-hidden="true" /> Disconnect
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <div className="pm-cols even">
        <section className="pm-panel" id="request">
          <div className="pm-panel-head">
            <h2>Request another PMS</h2>
            <p>We add new providers as they become available.</p>
          </div>
          <div className="pm-panel-pad">
            <form
              className="pm-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!provider.trim()) return;
                requestIntegration(provider.trim(), note.trim());
                notify("Request sent. The SeeZenji team will review it.");
                setProvider("");
                setNote("");
              }}
            >
              <label className="pm-field">
                PMS provider name
                <input
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  placeholder="e.g. Beds24"
                  required
                />
              </label>
              <label className="pm-field">
                What do you need? (optional)
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tell us how you use this PMS and which data you need to sync."
                />
              </label>
              <div className="pm-form-actions">
                <button type="submit" className="pm-btn primary">
                  <Send size={14} aria-hidden="true" /> Send request
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Your requests</h2>
            <p>{state.unsupportedRequests.length} sent</p>
          </div>
          {state.unsupportedRequests.length === 0 ? (
            <p className="pm-hint" style={{ padding: "26px 22px", textAlign: "center" }}>
              No requests yet. Use the form to ask for a provider that is not in the list.
            </p>
          ) : (
            <div className="pm-list">
              {state.unsupportedRequests.map((request) => (
                <div key={request.id} className="pm-list-item">
                  <span className="icon warn" aria-hidden="true"><Send size={15} /></span>
                  <div>
                    <b>{request.provider}</b>
                    <p>{request.note || "No extra details."}</p>
                  </div>
                  <time dateTime={request.at}>{shortTime(request.at)}</time>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
