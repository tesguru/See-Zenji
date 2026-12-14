"use client";

import type { ReactNode } from "react";

export type GuestCounts = { adults: number; children: number; infants: number; pets: number };

export const EMPTY_GUESTS: GuestCounts = { adults: 0, children: 0, infants: 0, pets: 0 };

/** Infants do not count towards the guest limit. */
export const totalGuests = (guests: GuestCounts) => guests.adults + guests.children;

const LIMIT = 5;

const ROWS: { key: keyof GuestCounts; label: string; hint: string }[] = [
  { key: "adults", label: "Adults", hint: "Age 13+" },
  { key: "children", label: "Children", hint: "Age 1 – 12" },
  { key: "infants", label: "Infants", hint: "Under 1" },
  { key: "pets", label: "Pets", hint: "" },
];

type Props = {
  value: GuestCounts;
  onChange: (value: GuestCounts) => void;
  /** Shown on desktop only. Leave out on mobile: the sheet has its own button. */
  onDone?: () => void;
};

export default function GuestPicker({ value, onChange, onDone }: Props) {
  const count = totalGuests(value);
  const set = (key: keyof GuestCounts, delta: number) =>
    onChange({ ...value, [key]: Math.max(0, value[key] + delta) });
  const canAdd = (key: keyof GuestCounts) => (key === "infants" ? value.infants < LIMIT : count < LIMIT);

  return (
    <div className="p-2 md:p-3">
      <ul>
        {ROWS.map(({ key, label, hint }) => (
          <li key={key} className="flex items-center justify-between gap-3 border-b border-line/80 px-2 py-4 last:border-0">
            <span className="flex items-center gap-1.5 text-[15px] font-medium">
              {label}
              {hint && <span className="text-[13px] font-normal text-muted">({hint})</span>}
              {key === "pets" && (
                <span
                  title="Pets are not allowed"
                  aria-label="Pets are not allowed"
                  className="grid size-[18px] place-items-center rounded-full border border-line text-[11px] text-muted"
                >
                  i
                </span>
              )}
            </span>
            <span className="flex items-center gap-3">
              <Step label={`Remove ${label.toLowerCase()}`} disabled={value[key] === 0} onClick={() => set(key, -1)}>−</Step>
              <output className="w-4 text-center text-[15px]" aria-live="polite">{value[key]}</output>
              <Step label={`Add ${label.toLowerCase()}`} disabled={!canAdd(key)} onClick={() => set(key, 1)}>+</Step>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-end justify-between gap-3 px-2 pt-4">
        <p className="max-w-[220px] text-[12.5px] leading-snug text-muted">
          Add up to {LIMIT} guests (not including infants). Pets are not allowed.
        </p>
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="shrink-0 rounded-full bg-[#f2f3f4] px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[#e8eaeb]"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}

function Step({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-full bg-[#f0f1f2] text-lg leading-none transition-colors enabled:hover:bg-[#e4e6e7] disabled:cursor-default disabled:opacity-40"
    >
      {children}
    </button>
  );
}
