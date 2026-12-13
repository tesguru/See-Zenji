"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CloudDownload, FileText, PenLine, PlugZap } from "lucide-react";
import { PageIntro, StepNote } from "@/components/manager/pm-ui";
import { PropertyForm } from "@/components/manager/PropertyForm";
import { useManager } from "@/components/manager/ManagerProvider";
import { PMS_PROVIDERS, providerOf } from "@/lib/manager";

type Method = "full" | "partial" | "manual";

const METHODS: { id: Method; title: string; text: string; tag: string; Icon: typeof PlugZap }[] = [
  {
    id: "full",
    title: "Full PMS integration",
    text: "Your PMS has full API access. Import listings, prices, photos and availability.",
    tag: "Fastest",
    Icon: PlugZap,
  },
  {
    id: "partial",
    title: "Partial PMS integration",
    text: "Your PMS has limited API access. We import what exists, you add the rest.",
    tag: "Mixed",
    Icon: CloudDownload,
  },
  {
    id: "manual",
    title: "Manual onboarding",
    text: "No PMS, or no API. Enter the details and upload photos yourself.",
    tag: "Full control",
    Icon: FileText,
  },
];

export default function NewProperty() {
  const { state, addProperty, connectPms, importPms, notify } = useManager();
  const router = useRouter();
  const [method, setMethod] = useState<Method | null>(null);
  const [providerId, setProviderId] = useState("guesty");
  const [result, setResult] = useState<{ imported: number; skipped: number } | null>(null);

  const connection = state.pms.find((c) => c.providerId === providerId);
  const provider = providerOf(providerId);
  const imported = state.properties.filter((p) => p.source === "pms" && p.pmsProvider === providerId);

  return (
    <>
      <PageIntro
        title="Add a property"
        description="Choose how you want to bring this property into SeeZenji."
      >
        <Link href="/manager/properties" className="pm-btn">
          <ArrowLeft size={15} aria-hidden="true" /> Back to properties
        </Link>
      </PageIntro>

      <div className="pm-steps" aria-label="Onboarding method">
        <b>1. Pick a method</b>
        <i aria-hidden="true" />
        <span>2. {method === "manual" ? "Property details" : "Provider and import"}</span>
        <i aria-hidden="true" />
        <span>3. Done</span>
      </div>

      <section className="pm-panel pm-panel-pad">
        <div className="pm-methods" role="group" aria-label="Onboarding methods">
          {METHODS.map(({ id, title, text, tag, Icon }) => (
            <button
              key={id}
              type="button"
              className="pm-method"
              aria-pressed={method === id}
              onClick={() => {
                setMethod(id);
                setResult(null);
              }}
            >
              <span className="ic" aria-hidden="true"><Icon size={18} /></span>
              <em>{tag}</em>
              <b>{title}</b>
              <p>{text}</p>
            </button>
          ))}
        </div>
      </section>

      {method === "manual" && (
        <section className="pm-panel pm-panel-pad">
          <div className="pm-sub" style={{ marginBottom: 16 }}>
            <h3>Property details</h3>
            <span>Saved as a draft. Submit it for approval when it is ready.</span>
          </div>
          <PropertyForm
            submitLabel="Save property"
            onSubmit={(values) => {
              const property = addProperty({ ...values, source: "manual" });
              notify(`${property.name} saved as a draft.`);
              router.push(`/manager/properties/${property.id}`);
            }}
            footer={
              <Link href="/manager/properties" className="pm-btn">Cancel</Link>
            }
          />
        </section>
      )}

      {(method === "full" || method === "partial") && (
        <>
          <section className="pm-panel pm-panel-pad">
            <div className="pm-sub" style={{ marginBottom: 12 }}>
              <h3>Select your PMS provider</h3>
              <span>{method === "full" ? "Full API access" : "Limited API access"}</span>
            </div>
            <div className="pm-providers">
              {PMS_PROVIDERS.map((item) => {
                const conn = state.pms.find((c) => c.providerId === item.id);
                return (
                  <div key={item.id} className="pm-provider">
                    <div>
                      <div className="top">
                        <span className="mark" aria-hidden="true">{item.name[0]}</span>
                        <h3>{item.name}</h3>
                        <span className={`pm-chip ${item.capability === "full" ? "published" : "pending"}`}>
                          {item.capability === "full" ? "Full API" : "Partial API"}
                        </span>
                        {conn?.status === "connected" && <span className="pm-chip connected">Connected</span>}
                      </div>
                      <p>{item.note}</p>
                    </div>
                    <div className="actions">
                      <button
                        type="button"
                        className={`pm-btn small${providerId === item.id ? " primary" : ""}`}
                        onClick={() => {
                          setProviderId(item.id);
                          setResult(null);
                        }}
                      >
                        {providerId === item.id ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {method === "partial" && (
              <p className="pm-note" style={{ marginTop: 14 }}>
                {provider?.name ?? "This PMS"} gives limited data. After the import, add the missing
                photos, prices and amenities before you submit the property for approval.
              </p>
            )}
          </section>

          <section className="pm-panel pm-panel-pad">
            <div className="pm-sub" style={{ marginBottom: 12 }}>
              <h3>Connect and import</h3>
              <span>{provider?.name}</span>
            </div>

            {connection?.status !== "connected" ? (
              <>
                <p className="pm-hint">
                  Authorise SeeZenji to read your listings from {provider?.name}. We never change
                  your PMS data without a sync.
                </p>
                <div className="pm-form-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="pm-btn primary"
                    onClick={() => {
                      connectPms(providerId);
                      notify(`${provider?.name} connected. You can import now.`);
                    }}
                  >
                    <PlugZap size={15} aria-hidden="true" /> Connect {provider?.name}
                  </button>
                </div>
              </>
            ) : (
              <>
                <StepNote done>
                  {provider?.name} is connected. Last sync:{" "}
                  {connection.lastSync ? new Date(connection.lastSync).toLocaleString("en-GB") : "not yet"}.
                </StepNote>
                <div className="pm-form-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="pm-btn green"
                    onClick={() => {
                      const out = importPms(providerId);
                      setResult(out);
                      notify(
                        out.imported > 0
                          ? `${out.imported} properties imported.${out.skipped > 0 ? ` ${out.skipped} duplicate${out.skipped === 1 ? "" : "s"} skipped.` : ""}`
                          : "No new properties. Every listing is already in your account.",
                      );
                    }}
                  >
                    <CloudDownload size={15} aria-hidden="true" /> Import existing listings
                  </button>
                  <Link href="/manager/integrations" className="pm-btn">Open PMS settings</Link>
                </div>
              </>
            )}

            {result && (
              <div style={{ marginTop: 16 }}>
                {result.imported > 0 ? (
                  <StepNote done>
                    {result.imported} propert{result.imported === 1 ? "y" : "ies"} imported and sent for
                    approval.{result.skipped > 0 ? ` ${result.skipped} duplicate listing${result.skipped === 1 ? " was" : "s were"} skipped.` : ""}
                  </StepNote>
                ) : (
                  <p className="pm-note">
                    No new listings to import. All {provider?.name} listings are already in your
                    account, so no duplicates were created.
                  </p>
                )}
                <div className="pm-form-actions">
                  <Link href="/manager/properties" className="pm-btn primary">Go to my properties</Link>
                  {imported.length > 0 && (
                    <Link href={`/manager/properties/${imported[0].id}`} className="pm-btn">
                      Complete the first import <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </section>

          {imported.length > 0 && (
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Imported from {provider?.name}</h2>
                <p>{imported.length} listings</p>
              </div>
              <div className="pm-list">
                {imported.map((property) => (
                  <div key={property.id} className="pm-list-item">
                    <span className="icon" aria-hidden="true"><CheckCircle2 size={15} /></span>
                    <div>
                      <b>{property.name}</b>
                      <p>{property.externalId} · {property.area}</p>
                    </div>
                    <Link href={`/manager/properties/${property.id}`} className="pm-link">Open →</Link>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="pm-panel pm-panel-pad">
            <div className="pm-sub" style={{ marginBottom: 8 }}>
              <h3>Need another way?</h3>
            </div>
            <p className="pm-hint">
              If your PMS is not in the list, add the property by hand, or request an integration.
            </p>
            <div className="pm-form-actions" style={{ marginTop: 12 }}>
              <button type="button" className="pm-btn" onClick={() => setMethod("manual")}>
                <PenLine size={15} aria-hidden="true" /> Enter details by hand
              </button>
              <Link href="/manager/integrations#request" className="pm-btn">
                Request a PMS integration
              </Link>
            </div>
          </section>
        </>
      )}

      {method === null && (
        <p className="pm-hint">
          Pick one method above. You can change the method later for each property.
        </p>
      )}
    </>
  );
}
