"use client";
import { useState } from "react";
import { Trash2, UserPlus } from "lucide-react";
import { PageIntro, Switch } from "@/components/manager/pm-ui";
import { useManager } from "@/components/manager/ManagerProvider";
import { NotificationPrefs, TeamMember } from "@/lib/manager";

type Tab = "company" | "profile" | "password" | "notifications" | "team";

const TABS: { id: Tab; label: string }[] = [
  { id: "company", label: "Company" },
  { id: "profile", label: "My profile" },
  { id: "password", label: "Password" },
  { id: "notifications", label: "Notifications" },
  { id: "team", label: "Team members" },
];

const PREF_ROWS: { key: keyof NotificationPrefs; title: string; text: string }[] = [
  { key: "newBooking", title: "New bookings", text: "A guest books one of your properties." },
  { key: "cancellation", title: "Cancellations", text: "A guest cancels a stay." },
  { key: "approvals", title: "Property approval", text: "A listing is approved, rejected or needs changes." },
  { key: "syncFailures", title: "PMS sync failures", text: "A sync stops or cannot reach the provider." },
  { key: "payments", title: "Payments and payouts", text: "A payment fails or a payout is sent." },
  { key: "announcements", title: "Platform announcements", text: "New tools and changes to SeeZenji." },
  { key: "emailDigest", title: "Weekly email summary", text: "One email each Monday with bookings and earnings." },
];

const ROLES: TeamMember["role"][] = ["Owner", "Manager", "Editor", "Viewer"];

export default function Settings() {
  const {
    state,
    updateCompany,
    updateProfile,
    updatePrefs,
    addTeamMember,
    removeTeamMember,
    notify,
  } = useManager();
  const [tab, setTab] = useState<Tab>("company");

  const [company, setCompany] = useState(state.company);
  const [profile, setProfile] = useState(state.profile);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [invite, setInvite] = useState<{ name: string; email: string; role: TeamMember["role"] }>({
    name: "",
    email: "",
    role: "Viewer",
  });

  return (
    <>
      <PageIntro
        title="Settings"
        description="Company details, your profile, password, notices and team access."
      />

      <div className="pm-settings-grid">
        <div className="pm-side-tabs" role="tablist" aria-label="Settings sections">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-current={tab === item.id}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {tab === "company" && (
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Company information</h2>
                <p>Shown on your listings and invoices.</p>
              </div>
              <div className="pm-panel-pad">
                <form
                  className="pm-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!company.name.trim() || !company.email.trim()) {
                      notify("Add the company name and email.");
                      return;
                    }
                    updateCompany(company);
                    notify("Company details saved.");
                  }}
                >
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      Company name
                      <input value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} required />
                    </label>
                    <label className="pm-field">
                      Registration number
                      <input value={company.registration} onChange={(e) => setCompany({ ...company, registration: e.target.value })} />
                    </label>
                  </div>
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      Contact email
                      <input type="email" value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} required />
                    </label>
                    <label className="pm-field">
                      Contact phone
                      <input value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} />
                    </label>
                  </div>
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      Address
                      <input value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} />
                    </label>
                    <label className="pm-field">
                      Area
                      <input value={company.area} onChange={(e) => setCompany({ ...company, area: e.target.value })} />
                    </label>
                  </div>
                  <label className="pm-field">
                    Website
                    <input value={company.website} onChange={(e) => setCompany({ ...company, website: e.target.value })} placeholder="https://" />
                  </label>
                  <div className="pm-form-actions">
                    <button type="submit" className="pm-btn primary">Save company</button>
                  </div>
                </form>
              </div>
            </section>
          )}

          {tab === "profile" && (
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Profile information</h2>
                <p>Your name and contact details.</p>
              </div>
              <div className="pm-panel-pad">
                <form
                  className="pm-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!profile.name.trim() || !profile.email.trim()) {
                      notify("Add your name and email.");
                      return;
                    }
                    updateProfile(profile);
                    notify("Profile saved.");
                  }}
                >
                  <label className="pm-field">
                    Full name
                    <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required />
                  </label>
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      Email address
                      <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} required />
                    </label>
                    <label className="pm-field">
                      Phone
                      <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                    </label>
                  </div>
                  <label className="pm-field">
                    Role
                    <input value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })} />
                  </label>
                  <p className="pm-hint">
                    The login email stays the same in this demo. Connect the API to change it safely.
                  </p>
                  <div className="pm-form-actions">
                    <button type="submit" className="pm-btn primary">Save profile</button>
                  </div>
                </form>
              </div>
            </section>
          )}

          {tab === "password" && (
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Change password</h2>
                <p>Use at least 8 characters.</p>
              </div>
              <div className="pm-panel-pad">
                <form
                  className="pm-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!passwords.current) return notify("Enter your current password.");
                    if (passwords.next.length < 8) return notify("The new password needs at least 8 characters.");
                    if (passwords.next !== passwords.confirm) return notify("The two new passwords do not match.");
                    setPasswords({ current: "", next: "", confirm: "" });
                    notify("Password changed. (Demo only, no server change.)");
                  }}
                >
                  <label className="pm-field">
                    Current password
                    <input
                      type="password"
                      autoComplete="current-password"
                      value={passwords.current}
                      onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                      required
                    />
                  </label>
                  <div className="pm-grid-2">
                    <label className="pm-field">
                      New password
                      <input
                        type="password"
                        autoComplete="new-password"
                        value={passwords.next}
                        onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                        required
                      />
                    </label>
                    <label className="pm-field">
                      Confirm new password
                      <input
                        type="password"
                        autoComplete="new-password"
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                        required
                      />
                    </label>
                  </div>
                  <p className="pm-hint">For this demo the check is local. Reset works from the login screen.</p>
                  <div className="pm-form-actions">
                    <button type="submit" className="pm-btn primary">Change password</button>
                  </div>
                </form>
              </div>
            </section>
          )}

          {tab === "notifications" && (
            <section className="pm-panel">
              <div className="pm-panel-head">
                <h2>Notification preferences</h2>
                <p>Saved as you change them.</p>
              </div>
              <div className="pm-panel-pad">
                {PREF_ROWS.map((row) => (
                  <div key={row.key} className="pm-inline">
                    <span className="txt">
                      <b>{row.title}</b>
                      <p>{row.text}</p>
                    </span>
                    <Switch
                      label={row.title}
                      checked={state.prefs[row.key]}
                      onChange={(next) => {
                        updatePrefs({ [row.key]: next });
                        notify(`${row.title} ${next ? "on" : "off"}.`);
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === "team" && (
            <>
              <section className="pm-panel">
                <div className="pm-panel-head">
                  <h2>Team members</h2>
                  <p>{state.team.length} people</p>
                </div>
                <div className="pm-list">
                  {state.team.map((member) => (
                    <div key={member.id} className="pm-list-item">
                      <span className="icon" aria-hidden="true">{member.name[0]}</span>
                      <div>
                        <b>{member.name}</b>
                        <p>{member.email}</p>
                      </div>
                      <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
                        <span className={`pm-chip ${member.status === "active" ? "published" : "pending"}`}>{member.role}</span>
                        <span className="pm-chip draft">{member.status}</span>
                        {member.role !== "Owner" && (
                          <button
                            type="button"
                            className="pm-btn small danger"
                            aria-label={`Remove ${member.name}`}
                            onClick={() => {
                              removeTeamMember(member.id);
                              notify(`${member.name} removed.`);
                            }}
                          >
                            <Trash2 size={13} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pm-panel">
                <div className="pm-panel-head">
                  <h2>Invite a team member</h2>
                  <p>Managers can edit; viewers can only look.</p>
                </div>
                <div className="pm-panel-pad">
                  <form
                    className="pm-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!invite.name.trim() || !invite.email.trim()) {
                        notify("Add a name and email for the invite.");
                        return;
                      }
                      addTeamMember(invite);
                      notify(`Invite sent to ${invite.email}.`);
                      setInvite({ name: "", email: "", role: "Viewer" });
                    }}
                  >
                    <div className="pm-grid-3">
                      <label className="pm-field">
                        Name
                        <input value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} placeholder="Ali Juma" required />
                      </label>
                      <label className="pm-field">
                        Email
                        <input type="email" value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="ali@company.co.tz" required />
                      </label>
                      <label className="pm-field">
                        Role
                        <select
                          value={invite.role}
                          onChange={(e) => setInvite({ ...invite, role: e.target.value as TeamMember["role"] })}
                        >
                          {ROLES.map((role) => (
                            <option key={role} value={role}>{role}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <div className="pm-form-actions">
                      <button type="submit" className="pm-btn primary">
                        <UserPlus size={14} aria-hidden="true" /> Send invite
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
