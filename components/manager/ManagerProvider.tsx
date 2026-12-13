"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { managerDataKey } from "@/lib/manager-auth";
import {
  ManagerBooking,
  ManagerCompany,
  ManagerNotification,
  ManagerProfile,
  ManagerProperty,
  ManagerState,
  NotificationPrefs,
  PropertyStatus,
  SeasonalRate,
  seedState,
  TeamMember,
} from "@/lib/manager";

type Ctx = {
  state: ManagerState;
  ready: boolean;
  notice: string | null;
  notify: (message: string) => void;
  addProperty: (input: NewPropertyInput) => ManagerProperty;
  updateProperty: (id: string, patch: Partial<ManagerProperty>) => void;
  setPropertyStatus: (id: string, status: PropertyStatus) => void;
  archiveProperty: (id: string, archived: boolean) => void;
  deleteProperty: (id: string) => void;
  connectPms: (providerId: string) => void;
  disconnectPms: (providerId: string) => void;
  syncPms: (providerId: string) => void;
  importPms: (providerId: string) => { imported: number; skipped: number };
  requestIntegration: (provider: string, note: string) => void;
  setBookingStatus: (id: string, status: ManagerBooking["status"]) => void;
  toggleBlocked: (propertyId: string, date: string) => void;
  addSeasonal: (rate: Omit<SeasonalRate, "id">) => void;
  removeSeasonal: (id: string) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  updateCompany: (patch: Partial<ManagerCompany>) => void;
  updateProfile: (patch: Partial<ManagerProfile>) => void;
  updatePrefs: (patch: Partial<NotificationPrefs>) => void;
  addTeamMember: (member: Omit<TeamMember, "id" | "status">) => void;
  removeTeamMember: (id: string) => void;
};

export type NewPropertyInput = {
  name: string;
  address: string;
  area: string;
  type: ManagerProperty["type"];
  description: string;
  amenities: string[];
  images: string[];
  nightlyPrice: number;
  bedrooms: number;
  baths: number;
  guests: number;
  source: ManagerProperty["source"];
  pmsProvider?: string;
  externalId?: string;
};

const ManagerContext = createContext<Ctx | null>(null);
const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
const nowIso = () => new Date().toISOString();

function notification(
  type: ManagerNotification["type"],
  title: string,
  body: string,
): ManagerNotification {
  return { id: uid("nt"), type, title, body, at: nowIso(), read: false };
}

export function ManagerProvider({ email, children }: { email: string; children: React.ReactNode }) {
  const [state, setState] = useState<ManagerState | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const key = managerDataKey(email);

  useEffect(() => {
    let loaded: ManagerState | null = null;
    try {
      const raw = localStorage.getItem(key);
      if (raw) loaded = { ...seedState(), ...(JSON.parse(raw) as ManagerState) };
    } catch {}
    setState(loaded ?? seedState());
  }, [key]);

  useEffect(() => {
    if (!state) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [state, key]);

  const notify = useCallback((message: string) => {
    setNotice(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), 3600);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const update = useCallback((fn: (prev: ManagerState) => ManagerState) => {
    setState((prev) => (prev ? fn(prev) : prev));
  }, []);

  const activity = (prev: ManagerState, type: ManagerNotification["type"], title: string, body: string) => ({
    ...prev,
    notifications: [notification(type, title, body), ...prev.notifications],
  });

  const addProperty: Ctx["addProperty"] = (input) => {
    const property: ManagerProperty = {
      ...input,
      id: uid("pr"),
      images: input.images.length > 0 ? input.images : ["/images/landing/discover-banner.png"],
      status: "draft",
      createdAt: nowIso().slice(0, 10),
    };
    update((prev) => ({
      ...prev,
      properties: [property, ...prev.properties],
      notifications: [
        notification(
          "approval",
          "Property saved as draft",
          `${property.name} is saved. Submit it for approval when it is ready.`,
        ),
        ...prev.notifications,
      ],
    }));
    return property;
  };

  const updateProperty: Ctx["updateProperty"] = (id, patch) => {
    update((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const setPropertyStatus: Ctx["setPropertyStatus"] = (id, status) => {
    update((prev) => {
      const property = prev.properties.find((p) => p.id === id);
      const messages: Record<PropertyStatus, [ManagerNotification["type"], string]> = {
        draft: ["approval", "Moved back to draft"],
        pending: ["approval", "Sent for approval"],
        approved: ["approval", "Property approved"],
        rejected: ["approval", "Property needs changes"],
        published: ["approval", "Property published"],
        unavailable: ["approval", "Property set to unavailable"],
      };
      const [type, title] = messages[status];
      return {
        ...prev,
        properties: prev.properties.map((p) => (p.id === id ? { ...p, status } : p)),
        notifications: [
          notification(
            type,
            title,
            `${property?.name ?? "Property"} is now ${status === "pending" ? "pending approval" : status}.`,
          ),
          ...prev.notifications,
        ],
      };
    });
  };

  const archiveProperty: Ctx["archiveProperty"] = (id, archived) => {
    update((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => (p.id === id ? { ...p, archived } : p)),
    }));
  };

  const deleteProperty: Ctx["deleteProperty"] = (id) => {
    update((prev) => ({
      ...prev,
      properties: prev.properties.filter((p) => p.id !== id),
      seasonal: prev.seasonal.filter((s) => s.propertyId !== id),
      blocked: Object.fromEntries(Object.entries(prev.blocked).filter(([pid]) => pid !== id)),
    }));
  };

  const connectPms: Ctx["connectPms"] = (providerId) => {
    update((prev) => ({
      ...prev,
      pms: prev.pms.map((c) =>
        c.providerId === providerId
          ? { ...c, status: "connected", syncStatus: "idle", lastSync: null }
          : c,
      ),
      notifications: [
        notification("sync", "PMS connected", `${providerId} is now linked to your account. Import your listings.`),
        ...prev.notifications,
      ],
    }));
  };

  const disconnectPms: Ctx["disconnectPms"] = (providerId) => {
    update((prev) => ({
      ...prev,
      pms: prev.pms.map((c) =>
        c.providerId === providerId ? { ...c, status: "disconnected", syncStatus: "idle" } : c,
      ),
    }));
  };

  const syncPms: Ctx["syncPms"] = (providerId) => {
    update((prev) => ({
      ...prev,
      pms: prev.pms.map((c) => (c.providerId === providerId ? { ...c, syncStatus: "syncing" } : c)),
    }));
    setTimeout(() => {
      update((prev) => {
        const conn = prev.pms.find((c) => c.providerId === providerId);
        if (!conn || conn.status !== "connected") return prev;
        return {
          ...prev,
          pms: prev.pms.map((c) =>
            c.providerId === providerId
              ? { ...c, syncStatus: "synced", lastSync: nowIso() }
              : c,
          ),
          notifications: [
            notification("sync", "Sync complete", `${providerId} synced listings, prices and availability.`),
            ...prev.notifications,
          ],
        };
      });
      notify("Sync complete. Listings, prices and availability are up to date.");
    }, 1600);
  };

  const importPms: Ctx["importPms"] = (providerId) => {
    let skipped = 0;
    const catalogue = (() => {
      return providerId === "guesty"
          ? [
              { name: "Nungwi Coral House", externalId: "GY-91002", price: 298, image: "/images/New%20Hero/Image%203.png" },
              { name: "Sunset Dhow Villas", externalId: "GY-88213", price: 420, image: "/images/New%20Hero/Image%201.png" },
              { name: "Matemwe Ocean Studio", externalId: "GY-91010", price: 260, image: "/images/New%20Hero/Image%205.png" },
            ]
          : providerId === "hostaway"
            ? [
                { name: "Paje Kite House", externalId: "HW-7710", price: 330, image: "/images/Image%203.png" },
                { name: "Matemwe Reef House", externalId: "HW-4412", price: 455, image: "/images/zanzibar/north-east-coast.png" },
              ]
            : [
                { name: "Stone Town Spice Suite", externalId: "LG-3310", price: 210, image: "/images/Image%201.png" },
              ];
    })();

    const created: ManagerProperty[] = [];
    for (const item of catalogue) {
      const duplicate = (state?.properties ?? []).some(
        (p) =>
          p.externalId === item.externalId ||
          p.name.toLowerCase() === item.name.toLowerCase(),
      );
      if (duplicate) {
        skipped += 1;
        continue;
      }
      created.push({
          id: uid("pr"),
          name: item.name,
          address: "Imported from PMS",
          area: "Zanzibar",
          type: "Villa",
          description: "Imported listing. Add photos, amenities and a full description before you submit it.",
          amenities: [],
          images: [item.image],
          nightlyPrice: item.price,
          bedrooms: 2,
          baths: 1,
          guests: 4,
          status: "pending",
          source: "pms",
          pmsProvider: providerId,
        externalId: item.externalId,
        createdAt: nowIso().slice(0, 10),
      });
    }

    const imported = created.length;
    const duplicatesNote = skipped > 0 ? ` ${skipped} duplicate listing${skipped === 1 ? " was" : "s were"} skipped.` : "";
    update((prev) => ({
      ...prev,
      properties: [...created, ...prev.properties],
      pms: prev.pms.map((c) =>
        c.providerId === providerId
          ? { ...c, propertyCount: c.propertyCount + imported, lastSync: nowIso(), syncStatus: "synced" }
          : c,
      ),
      notifications: [
        notification(
          "sync",
          "Import finished",
          `${imported} propert${imported === 1 ? "y" : "ies"} imported.${duplicatesNote}`,
        ),
        ...prev.notifications,
      ],
    }));
    return { imported, skipped };
  };

  const requestIntegration: Ctx["requestIntegration"] = (provider, note) => {
    update((prev) => ({
      ...prev,
      unsupportedRequests: [
        { id: uid("rq"), provider, note, at: nowIso(), status: "open" },
        ...prev.unsupportedRequests,
      ],
    }));
  };

  const setBookingStatus: Ctx["setBookingStatus"] = (id, status) => {
    update((prev) => {
      const booking = prev.bookings.find((b) => b.id === id);
      return {
        ...prev,
        bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
        notifications: [
          notification(
            "booking",
            `Booking ${status}`,
            `${booking?.guest ?? "Guest"} · ${booking?.id ?? ""} is now ${status}.`,
          ),
          ...prev.notifications,
        ],
      };
    });
  };

  const toggleBlocked: Ctx["toggleBlocked"] = (propertyId, day) => {
    update((prev) => {
      const list = prev.blocked[propertyId] ?? [];
      const next = list.includes(day) ? list.filter((d) => d !== day) : [...list, day];
      return { ...prev, blocked: { ...prev.blocked, [propertyId]: next } };
    });
  };

  const addSeasonal: Ctx["addSeasonal"] = (rate) => {
    update((prev) => ({ ...prev, seasonal: [{ ...rate, id: uid("sr") }, ...prev.seasonal] }));
  };

  const removeSeasonal: Ctx["removeSeasonal"] = (id) => {
    update((prev) => ({ ...prev, seasonal: prev.seasonal.filter((s) => s.id !== id) }));
  };

  const markRead: Ctx["markRead"] = (id) => {
    update((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllRead: Ctx["markAllRead"] = () => {
    update((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const updateCompany: Ctx["updateCompany"] = (patch) => {
    update((prev) => ({ ...prev, company: { ...prev.company, ...patch } }));
  };

  const updateProfile: Ctx["updateProfile"] = (patch) => {
    update((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const updatePrefs: Ctx["updatePrefs"] = (patch) => {
    update((prev) => ({ ...prev, prefs: { ...prev.prefs, ...patch } }));
  };

  const addTeamMember: Ctx["addTeamMember"] = (member) => {
    update((prev) => ({
      ...prev,
      team: [...prev.team, { ...member, id: uid("tm"), status: "invited" }],
    }));
  };

  const removeTeamMember: Ctx["removeTeamMember"] = (id) => {
    update((prev) => ({ ...prev, team: prev.team.filter((m) => m.id !== id) }));
  };

  if (!state) {
    return (
      <div className="pm-loading" role="status" aria-live="polite">
        <span className="pm-spinner" aria-hidden="true" />
        Loading your dashboard…
      </div>
    );
  }

  return (
    <ManagerContext.Provider
      value={{
        state,
        ready: true,
        notice,
        notify,
        addProperty,
        updateProperty,
        setPropertyStatus,
        archiveProperty,
        deleteProperty,
        connectPms,
        disconnectPms,
        syncPms,
        importPms,
        requestIntegration,
        setBookingStatus,
        toggleBlocked,
        addSeasonal,
        removeSeasonal,
        markRead,
        markAllRead,
        updateCompany,
        updateProfile,
        updatePrefs,
        addTeamMember,
        removeTeamMember,
      }}
    >
      {children}
    </ManagerContext.Provider>
  );
}

export function useManager() {
  const ctx = useContext(ManagerContext);
  if (!ctx) throw new Error("useManager must be used inside ManagerProvider");
  return ctx;
}
