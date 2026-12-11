import type { ReactNode } from "react";

type SegmentProps = {
  label: string;
  open: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
};

export function Segment({ label, open, onClick, className = "", children }: SegmentProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={`min-w-0 flex-1 rounded-full py-3 pl-6 text-left md:pl-[40px] ${className}`}
    >
      <span className="block text-sm font-semibold md:text-[13px]">{label}</span>
      <span className="mt-1 block truncate text-sm text-muted md:text-[15px]">{children}</span>
    </button>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`h-10 w-px shrink-0 bg-line ${className}`} />;
}

export function Panel({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`absolute top-full z-[80] mt-2 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-line ${className}`}>
      {children}
    </div>
  );
}

type DateInputProps = {
  label: string;
  value: string;
  min?: string;
  onChange: (value: string) => void;
};

export function DateInput({ label, value, min, onChange }: DateInputProps) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input
        type="date"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-line px-2 py-2 font-normal"
      />
    </label>
  );
}

type StepProps = {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function Step({ label, disabled, onClick, children }: StepProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="size-8 rounded-full border border-line disabled:cursor-default disabled:opacity-40"
    >
      {children}
    </button>
  );
}
