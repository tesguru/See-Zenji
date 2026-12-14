"use client";

import { useMemo, useState } from "react";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type Props = {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
  /** Shown on desktop only. Leave out on mobile: the sheet has its own button. */
  onDone?: () => void;
};

export default function DatePicker({ checkIn, checkOut, onChange, onDone }: Props) {
  // How many months forward from the current month the first column shows.
  const [offset, setOffset] = useState(0);
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const months = useMemo(() => {
    const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const second = new Date(today.getFullYear(), today.getMonth() + offset + 1, 1);
    return [first, second];
  }, [offset, today]);

  const pick = (day: string) => {
    if (!checkIn || checkOut || day <= checkIn) return onChange(day, "");
    onChange(checkIn, day);
  };

  const arrow =
    "grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-[#f1f2f3] disabled:cursor-default disabled:text-slate-300 disabled:hover:bg-transparent";

  return (
    <div className="px-5 py-5 md:px-9 md:py-6">
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            disabled={offset === 0}
            onClick={() => setOffset((n) => Math.max(0, n - 1))}
            className={`${arrow} pointer-events-auto`}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setOffset((n) => Math.min(10, n + 1))}
            className={`${arrow} pointer-events-auto`}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-20">
          {months.map((month) => {
            // Sunday first: blank cells until the real weekday of day 1.
            const firstDay = month.getDay();
            const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
            const cells: (number | null)[] = [
              ...Array.from({ length: firstDay }, () => null),
              ...Array.from({ length: dayCount }, (_, i) => i + 1),
            ];
            return (
              <section key={toIso(month)} aria-label={month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}>
                <h2 className="mb-5 text-center text-[17px] font-semibold">
                  {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </h2>

                <div className="grid grid-cols-7 justify-items-center text-center text-[13px] text-muted">
                  {WEEK.map((letter, i) => (
                    <span key={`${letter}-${i}`} className="grid size-10 place-items-center">
                      {letter}
                    </span>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-7 justify-items-center gap-y-1">
                  {cells.map((day, i) => {
                    if (!day) return <span key={`blank-${i}`} aria-hidden="true" />;
                    const date = new Date(month.getFullYear(), month.getMonth(), day);
                    const value = toIso(date);
                    const past = date < today;
                    const edge = value === checkIn || value === checkOut;
                    const between = Boolean(checkIn && checkOut) && value > checkIn && value < checkOut;
                    return (
                      <button
                        key={value}
                        type="button"
                        disabled={past}
                        aria-pressed={edge}
                        aria-label={date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                        onClick={() => pick(value)}
                        className={`grid size-10 place-items-center rounded-full text-[15px] transition-colors ${
                          edge
                            ? "bg-navy font-semibold text-white hover:bg-ink"
                            : between
                              ? "bg-navy/10 text-navy"
                              : past
                                ? "cursor-default text-[#b9bfc3]"
                                : "hover:bg-[#f1f2f3]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-5">
        <button type="button" onClick={() => onChange("", "")} className="text-sm underline underline-offset-4">
          Clear dates
        </button>
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-full bg-[#eceef0] px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-[#e2e5e8]"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}
