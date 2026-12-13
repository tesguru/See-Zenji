"use client";
import { Check, Eye, X } from "lucide-react";
import { useEffect } from "react";

/** Page heading with an optional action area. */
export function PageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="pm-intro">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="pm-intro-actions">{children}</div>}
    </div>
  );
}

/** Centred modal with Escape and click-outside close. */
export function Modal({
  title,
  subtitle,
  onClose,
  children,
  wide,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="pm-modal-back"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`pm-modal${wide ? " wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="pm-modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="pm-empty">
      <span className="ic" aria-hidden="true">{icon ?? <Eye size={20} />}</span>
      <b>{title}</b>
      <p>{text}</p>
      {action}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="pm-switch"
      onClick={() => onChange(!checked)}
    />
  );
}

export function StepNote({ done, children }: { done?: boolean; children: React.ReactNode }) {
  return (
    <p className={`pm-note`} style={done ? { color: "#2c7a55", background: "#eef8f2", borderColor: "#cfe9db" } : undefined}>
      <Check size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} />
      {children}
    </p>
  );
}
