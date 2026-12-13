"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Archive, ExternalLink, Trash2 } from "lucide-react";
import { EmptyState, Modal, PageIntro } from "@/components/manager/pm-ui";
import { PropertyForm } from "@/components/manager/PropertyForm";
import { useManager } from "@/components/manager/ManagerProvider";
import { STATUS_LABEL, money, providerOf, shortDate } from "@/lib/manager";

export default function ManageProperty() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, updateProperty, setPropertyStatus, archiveProperty, deleteProperty, syncPms, notify } = useManager();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [tab, setTab] = useState<"details" | "edit">("details");

  const property = state.properties.find((p) => p.id === id);

  if (!property) {
    return (
      <>
        <PageIntro title="Property not found" description="This listing is not in your account." />
        <div className="pm-panel">
          <EmptyState
            title="This property does not exist"
            text="It may have been deleted. Go back to your property list."
            action={<Link href="/manager/properties" className="pm-btn primary">Back to properties</Link>}
          />
        </div>
      </>
    );
  }

  const provider = providerOf(property.pmsProvider);
  const connection = state.pms.find((c) => c.providerId === property.pmsProvider);
  const bookings = state.bookings.filter((b) => b.propertyId === property.id);
  const income = bookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((sum, b) => sum + b.amount, 0);

  const canPublish = property.status === "approved";
  const canSubmit = property.status === "draft" || property.status === "rejected" || property.status === "unavailable";

  return (
    <>
      <PageIntro title={property.name} description={`${property.area} · ${property.type} · added ${shortDate(property.createdAt)}`}>
        <Link href="/manager/properties" className="pm-btn">
          <ArrowLeft size={15} aria-hidden="true" /> All properties
        </Link>
        {property.status === "published" && (
          <Link href="/apartments" className="pm-btn" target="_blank">
            View on site <ExternalLink size={14} aria-hidden="true" />
          </Link>
        )}
      </PageIntro>

      <section className="pm-panel pm-panel-pad">
        <div className="pm-sub">
          <h3>Listing status</h3>
          <span className={`pm-chip ${property.archived ? "archived" : property.status}`}>
            {property.archived ? "Archived" : STATUS_LABEL[property.status]}
          </span>
          <span className="pm-hint">
            {property.source === "pms"
              ? `Imported from ${provider?.name ?? "PMS"} (${property.externalId ?? "no ref"})`
              : "Added by hand"}
          </span>
        </div>

        {property.status === "pending" && (
          <p className="pm-note" style={{ marginTop: 12 }}>
            This property is waiting for the SeeZenji team to review it. You cannot publish it
            until it is approved.
          </p>
        )}
        {property.status === "rejected" && property.rejectionReason && (
          <p className="pm-error" style={{ marginTop: 10 }}>
            Review note: {property.rejectionReason}
          </p>
        )}
        {property.status === "published" && (
          <p className="pm-ok" style={{ marginTop: 10 }}>
            This property is live on the public booking website.
          </p>
        )}

        <div className="pm-form-actions" style={{ marginTop: 14 }}>
          {canSubmit && (
            <button
              type="button"
              className="pm-btn primary"
              onClick={() => {
                setPropertyStatus(property.id, "pending");
                notify("Property sent for approval.");
              }}
            >
              Submit for approval
            </button>
          )}
          {canPublish && (
            <button
              type="button"
              className="pm-btn green"
              onClick={() => {
                setPropertyStatus(property.id, "published");
                notify("Property published. Guests can book it now.");
              }}
            >
              Publish listing
            </button>
          )}
          {property.status === "published" && (
            <button
              type="button"
              className="pm-btn"
              onClick={() => {
                setPropertyStatus(property.id, "approved");
                notify("Property removed from the public site.");
              }}
            >
              Unpublish
            </button>
          )}
          {property.status !== "unavailable" && property.status !== "published" && (
            <button
              type="button"
              className="pm-btn"
              onClick={() => {
                setPropertyStatus(property.id, "unavailable");
                notify("Property marked unavailable.");
              }}
            >
              Mark unavailable
            </button>
          )}
          <button
            type="button"
            className="pm-btn"
            onClick={() => {
              archiveProperty(property.id, !property.archived);
              notify(property.archived ? "Property restored." : "Property archived.");
            }}
          >
            <Archive size={14} aria-hidden="true" /> {property.archived ? "Restore" : "Archive"}
          </button>
          <button type="button" className="pm-btn danger" onClick={() => setConfirmDelete(true)}>
            <Trash2 size={14} aria-hidden="true" /> Delete
          </button>
        </div>

        {property.source === "pms" && connection && (
          <p className="pm-hint" style={{ marginTop: 12 }}>
            Sync status: <span className={`pm-chip ${connection.syncStatus}`}>{connection.syncStatus}</span>{" "}
            {connection.syncStatus === "failed" ? (
              <button
                type="button"
                className="pm-link"
                style={{ border: 0, background: "none", padding: 0 }}
                onClick={() => {
                  syncPms(connection.providerId);
                  notify(`Retrying the ${provider?.name} sync…`);
                }}
              >
                Retry sync
              </button>
            ) : (
              "Prices and availability here also go to the booking site after a sync."
            )}
          </p>
        )}
      </section>

      <div className="pm-cols even">
        <section className="pm-panel">
          <div className="photo" style={{ height: 210, overflow: "hidden", background: "#e4e9ea" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={property.images[0]} alt={property.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div className="pm-panel-pad">
            <div className="pm-sub">
              <h3>{property.name}</h3>
              <span>{property.type}</span>
            </div>
            <p className="pm-hint" style={{ marginTop: 4 }}>{property.address}, {property.area}</p>
            <div className="pm-plan" style={{ marginTop: 12 }}>
              <div className="item"><span>Nightly price</span><b>{money(property.nightlyPrice)}</b></div>
              <div className="item"><span>Bedrooms</span><b>{property.bedrooms}</b></div>
              <div className="item"><span>Guests</span><b>{property.guests}</b></div>
              <div className="item"><span>Bookings</span><b>{bookings.length}</b></div>
            </div>
            <p className="pm-hint" style={{ marginTop: 12 }}>
              {bookings.length} bookings · {money(income)} booked income.
            </p>
            <p style={{ marginTop: 12, fontSize: "0.85rem", lineHeight: 1.6, color: "#41525a" }}>
              {property.description || "No description yet."}
            </p>
            <div className="pm-thumbs" style={{ marginTop: 12 }}>
              {property.images.slice(1).map((src, index) => (
                <span key={`${src.slice(0, 16)}-${index}`} style={{ borderRadius: 10, overflow: "hidden", display: "block" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${property.name} photo ${index + 2}`} style={{ width: 74, height: 58, objectFit: "cover", display: "block" }} />
                </span>
              ))}
            </div>
            <div className="pm-hint" style={{ marginTop: 12 }}>
              Amenities: {property.amenities.length > 0 ? property.amenities.join(", ") : "none added"}
            </div>
          </div>
        </section>

        <section className="pm-panel">
          <div className="pm-panel-head">
            <h2>Property details</h2>
            <div className="pm-tabs" style={{ marginLeft: "auto" }}>
              <button type="button" aria-selected={tab === "details"} onClick={() => setTab("details")}>
                Details
              </button>
              <button type="button" aria-selected={tab === "edit"} onClick={() => setTab("edit")}>
                Edit
              </button>
            </div>
          </div>
          <div className="pm-panel-pad">
            {tab === "details" ? (
              <div>
                {[
                  ["Name", property.name],
                  ["Type", property.type],
                  ["Address", property.address],
                  ["Area", property.area],
                  ["Nightly price", money(property.nightlyPrice)],
                  ["Bedrooms", String(property.bedrooms)],
                  ["Bathrooms", String(property.baths)],
                  ["Max guests", String(property.guests)],
                  ["Photos", String(property.images.length)],
                  ["Amenities", property.amenities.length > 0 ? property.amenities.join(", ") : "None"],
                  ["Source", property.source === "pms" ? `PMS · ${provider?.name}` : "Manual"],
                ].map(([label, value]) => (
                  <div key={label} className="pm-inline">
                    <div className="txt">
                      <b>{label}</b>
                      <p>{value}</p>
                    </div>
                  </div>
                ))}
                <div className="pm-form-actions" style={{ marginTop: 16 }}>
                  <button type="button" className="pm-btn primary" onClick={() => setTab("edit")}>
                    Edit property
                  </button>
                  <Link href={`/manager/availability`} className="pm-btn">Set availability</Link>
                </div>
              </div>
            ) : (
              <PropertyForm
                submitLabel="Save changes"
                initial={{
                  name: property.name,
                  address: property.address,
                  area: property.area,
                  type: property.type,
                  description: property.description,
                  amenities: property.amenities,
                  images: property.images,
                  nightlyPrice: property.nightlyPrice,
                  bedrooms: property.bedrooms,
                  baths: property.baths,
                  guests: property.guests,
                }}
                onSubmit={(values) => {
                  updateProperty(property.id, values);
                  notify("Property details saved.");
                  setTab("details");
                }}
                footer={
                  <button type="button" className="pm-btn" onClick={() => setTab("details")}>
                    Discard
                  </button>
                }
              />
            )}
          </div>
        </section>
      </div>

      {confirmDelete && (
        <Modal
          title="Delete this property?"
          subtitle={property.name}
          onClose={() => setConfirmDelete(false)}
        >
          <p className="pm-hint">
            The listing, its calendar rules and seasonal prices are removed from your account.
            This cannot be undone. Archive it instead if you only want to hide it.
          </p>
          <div className="pm-modal-foot">
            <button type="button" className="pm-btn" onClick={() => setConfirmDelete(false)}>
              Keep property
            </button>
            <button
              type="button"
              className="pm-btn danger"
              onClick={() => {
                deleteProperty(property.id);
                notify("Property deleted.");
                router.push("/manager/properties");
              }}
            >
              Delete property
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
